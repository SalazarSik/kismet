const root=self.registration.scope,key='bir-omur:install:'+root
// Refresh artwork on identity changes while preserving the verified offline game.
const identity='__IDENTITY__'
const local=['./','manifest.webmanifest','kismet-180.png','kismet-192.png','kismet-512.png']
const url=s=>new URL(s,root).href
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(key)
 await Promise.all(local.map(async name=>{
  const address=url(name)
  if(name==='./'&&await cache.match(address))return
  const response=await fetch(address,{cache:'no-store',credentials:'same-origin',redirect:'error'})
  if(!response.ok||response.url!==address)throw Error('Erişim sağlanamadı')
  if(name==='./'&&!(await response.clone().text()).includes('biromur_kadikoy_2'))throw Error('Oyun bulunamadı')
  await cache.put(address,response)
 }))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(root))return
 let u=new URL(req.url)
 if(u.searchParams.has('indir')||u.searchParams.has('giris'))return
 u.search=''
 if(u.href===url('index.html'))u.href=root
 if(!local.some(name=>u.href===url(name)))return
 event.respondWith((async()=>{const cache=await caches.open(key);return (await cache.match(u.href))||fetch(req)})())
})
