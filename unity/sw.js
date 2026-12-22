// Hashed Unity filenames distinguish builds even if the marketing version stays the same.
// Increment shellRevision when changing only the surrounding HTML or static assets.
const shellRevision = 8;
const version = "0.7.8";
const root = self.registration.scope;
const prefix = "kismet-unity:" + root + "|";
const buildFiles = [
  "15e8981c5dfc234a3e162d7c42fb5f3f.loader.js", "bcf51f50cacee8f749cb977f8af9c287.framework.js", "c8241fc2d2e953871c44b3635b37d4e4.data", "78f16050c860a925231069234524ba03.wasm",
];
const cacheName = prefix + shellRevision + "|" + version + "|" + buildFiles.join("|");
const urls = [
  "index.html", "manifest.webmanifest", "kismet.svg", "istanbul.webp",
  "kismet-180.png", "kismet-192.png", "kismet-512.png",
  ...buildFiles.map(name => "Build/" + name)
].map(file => new URL(file, root).href);

async function cacheFile(cache, url) {
  const response = await fetch(url, {cache: "no-cache"});
  if (!response.ok || (url !== urls[0] && response.headers.get("content-type")?.includes("text/html"))) {
    throw Error("Dosya indirilemedi " + url);
  }
  if (url === urls[0]) {
    const html = await response.clone().text();
    if (!html.includes('productVersion: "' + version + '"') ||
        !buildFiles.every(name => html.includes(name))) throw Error("Farklı oyun sürümü");
  }
  await cache.put(url, response);
}

// WebKit can retain the registration but evict some or all of its Cache Storage.
// Refill only missing files of this build. Never touch player storage or discard
// working responses when the network is unavailable.
let repairing;
async function repairMissingFiles() {
  const cache = await caches.open(cacheName);
  const saved = new Set((await cache.keys()).map(request => request.url));
  const missing = urls.filter(url => !saved.has(url));
  if (!missing.length) return;
  await Promise.allSettled(missing.map(url => cacheFile(cache, url)));
}

self.addEventListener("install", event => event.waitUntil((async () => {
  // A partial download must never replace the active build.
  const cache = await caches.open(cacheName);
  const windows = await self.clients.matchAll({type: "window", includeUncontrolled: true});
  let count = 0;
  const files = await Promise.allSettled(urls.map(async url => {
    await cacheFile(cache, url);
    const ratio = ++count / urls.length;
    for (const client of windows) {
      if (client.url.startsWith(root)) client.postMessage({type: "kismet-install", version, ratio});
    }
  }));
  if (files.some(file => file.status === "rejected")) {
    await caches.delete(cacheName);
    throw Error("Oyun dosyaları eksik.");
  }
})()));

self.addEventListener("message", event => {
  if(event.data==="kismet-version") event.source?.postMessage({type:"kismet-version", version});
  if(event.data==="kismet-activate") event.waitUntil(self.skipWaiting());
});
self.addEventListener("activate", event => event.waitUntil((async () => {
  await self.clients.claim();
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
  }
})()));

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  url.search = "";
  const key = url.href === root ? urls[0] : url.href;
  if (!urls.includes(key)) return;
  if (key === urls[0] && !repairing) {
    repairing = repairMissingFiles().catch(() => {}).finally(() => { repairing = null; });
    event.waitUntil(repairing);
  }
  event.respondWith((async () => {
    // A local test build can change while the game server keeps running.
    // Recheck the shell on refresh, retaining the last installation offline.
    if ((url.hostname === "localhost" || url.hostname === "127.0.0.1") &&
        (key === urls[0] || !url.pathname.includes("/Build/"))) {
      try {
        const live = await fetch(event.request, {cache: "no-store"});
        if (live.ok) return live;
      } catch { /* The test server is offline. */ }
    }
    try {
      const cache = await caches.open(cacheName);
      const hit = await cache.match(key);
      if (hit) return hit;
      if (repairing) {
        await repairing;
        const restored = await cache.match(key);
        if (restored) return restored;
      }
    } catch { /* Storage may be unavailable in a private session. */ }
    return fetch(event.request);
  })());
});
