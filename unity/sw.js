// Hashed Unity filenames distinguish builds even if the marketing version stays the same.
// Increment shellRevision when changing only the surrounding HTML or static assets.
const shellRevision = 6;
const root = self.registration.scope;
const prefix = "kismet-unity:" + root + "|";
const buildFiles = [
  "bf368907c1872190853873fee09a03f6.loader.js", "3097e76f7aee37efef2975e4676b07b3.framework.js", "7ebfa9bb55e20b50c533a9a71f687000.data", "d9e5fe6968dfd2ff8c95fa80bedd901f.wasm",
];
const cacheName = prefix + shellRevision + "|0.6.0|" + buildFiles.join("|");
const urls = [
  "index.html", "manifest.webmanifest", "kismet.svg", "istanbul.webp",
  "kismet-180.png", "kismet-192.png", "kismet-512.png",
  ...buildFiles.map(name => "Build/" + name)
].map(file => new URL(file, root).href);

self.addEventListener("install", event => event.waitUntil((async () => {
  // A partial download must never replace the active build.
  const cache = await caches.open(cacheName);
  const windows = await self.clients.matchAll({type: "window", includeUncontrolled: true});
  let count = 0;
  const files = await Promise.allSettled(urls.map(async url => {
    const response = await fetch(url, {cache: "no-cache"});
    if (!response.ok || (!url.endsWith("/index.html") && response.headers.get("content-type")?.includes("text/html"))) {
      throw Error("Dosya indirilemedi " + url);
    }
    await cache.put(url, response);
    const ratio = ++count / urls.length;
    for (const client of windows) {
      if (client.url.startsWith(root)) client.postMessage({type: "kismet-install", ratio});
    }
  }));
  if (files.some(file => file.status === "rejected")) {
    await caches.delete(cacheName);
    throw Error("Oyun dosyaları eksik.");
  }
})()));

self.addEventListener("message", event => {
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
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return (await cache.match(key)) || fetch(event.request);
  })());
});
