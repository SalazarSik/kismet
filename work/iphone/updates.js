const currentBuild='__ID__',currentLabel='__LABEL__',appRoot=new URL('./',location.href).href,appCache='bir-omur:install:'+appRoot
let offered=null,downloading=false,lastChecked=0
async function versionRequest(){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000)
 try{
 const res=await fetch(new URL('surum.json?t='+Date.now(),appRoot),{cache:'no-store',redirect:'error',credentials:'same-origin',signal:controller.signal})
 if(!res.ok)throw Error()
 const v=await res.json()
 if(!/^[0-9a-f]{64}$/.test(v.sha)||!/^\d+\.\d+\.\d+$/.test(v.label)||!Number.isSafeInteger(v.bytes)||v.bytes<10000||v.bytes>75000000||!/^[0-9a-f]{16}$/.test(v.build))throw Error()
 return v
 }finally{clearTimeout(timer)}
}
function offer(v){
 offered=v&&v.build!==currentBuild?v:null
 showUpdateLink();let old=$('releaseNotice');if(old)old.remove()
 if(!offered)return
 let el=document.createElement('button');el.id='releaseNotice';el.className='btn wide'
 el.innerHTML=i('download')+' Yeni sürüm '+v.label+' · Güncellemeyi indir'
 el.addEventListener('click',()=>installVersion(v))
 $('profile').closest('main').prepend(el)
}
async function autoCheck(){
 if(downloading||Date.now()-lastChecked<45000||!navigator.onLine)return
 lastChecked=Date.now()
 try{offer(await versionRequest())}catch{}
}
function updateCenter(){
 modal('Güncellemeler','<div class="panel col">'+pair('Yüklü sürüm',currentLabel)+'<div id="versionStatus">Yeni sürüm aranıyor…</div></div><div id="versionActions" class="col"></div>',g?settings:null)
 const area=$('versionStatus'),actions=$('versionActions')
 versionRequest().then(v=>{
 if(!area.isConnected)return
 offer(v)
 if(!offered){area.textContent='Oyun güncel.';return}
 area.textContent='Sürüm '+v.label+' hazır. İndirme boyutu '+(v.bytes/1e6).toFixed(1).replace('.',',')+' MB. Güncellemeden önce bu cihazdaki kaydın yedeklenecek.'
 actions.innerHTML=btn(i('download')+' Güncellemeyi indir',()=>installVersion(v))
 }).catch(()=>{
 if(!area.isConnected)return
 area.textContent='Sürüm bilgisi alınamadı. Mevcut oyununu oynamaya devam edebilirsin.'
 actions.innerHTML=btn('Yeniden dene',updateCenter)+(navigator.onLine?btn('Oturumu yenile',()=>location.assign(appRoot+'?giris=1'),'btn light'):'')
 })
}
async function installVersion(v){
 if(downloading)return
 downloading=true
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),90000)
 modal('Sürüm '+v.label,'<div class="panel col"><b id="updateProgress">Oyun indiriliyor…</b><progress id="bytes" max="'+v.bytes+'" value="0" style="width:100%;accent-color:#0c756e"></progress></div><small>İndirme tamamlanana kadar oyunu açık tut. Kontrolün ardından oyun kendiliğinden yeniden açılacak.</small>'+btn('Vazgeç',()=>controller.abort(),'btn light'))
 const area=$('updateProgress'),meter=$('bytes')
 const abort=()=>controller.abort()
 pop.addEventListener('close',abort,{once:true})
 try{
 if(!navigator.serviceWorker.controller)throw Error('Oyun henüz çevrimdışı kullanıma hazır değil. Biraz sonra yeniden dene.')
 const response=await fetch(appRoot+'oyun.bin?indir='+v.build,{redirect:'error',cache:'no-store',credentials:'same-origin',signal:controller.signal})
 if(!response.ok)throw Error()
 const reader=response.body.getReader(),buf=new Uint8Array(v.bytes)
 let size=0
 for(;;){
 const {done,value}=await reader.read()
 if(done)break
 buf.set(value,size);size+=value.length;meter.value=size
 area.textContent='İndiriliyor · %'+Math.floor(100*size/v.bytes)
 }
 area.textContent='Dosya doğrulanıyor…'
 const checksum=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buf))).map(x=>x.toString(16).padStart(2,'0')).join('')
 if(size!==v.bytes||checksum!==v.sha)throw Error('Dosya doğrulanamadı. Mevcut sürüm korundu.')
 if(!area.isConnected||controller.signal.aborted)throw Error()
 const cached=await caches.open(appCache)
 if(g&&!canSave)throw Error('Otomatik kaydını denetle. Oyun güncellenmedi.')
 for(const n of slotIds){const k=keyFor(n),previous=localStorage.getItem(k);if(previous)localStorage.setItem(k+'.onceki',previous)}
 if(!area.isConnected||controller.signal.aborted)throw Error()
 area.textContent='Oyun güncelleniyor…'
 await cached.put(appRoot,new Response(buf,{headers:{'Content-Type':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}}))
 location.replace(appRoot)
 }catch(e){
 if(area.isConnected&&pop.open)modal('Güncelleme tamamlanmadı','<p>'+(e.name==='AbortError'?'İndirme durdu.':e.message.startsWith('Dosya')||e.message.startsWith('Otomatik')||e.message.startsWith('Oyun ')?esc(e.message):'Bağlantını ve oturumunu kontrol et. Yüklü sürüm korunuyor.')+'</p>'+btn('Güncellemeleri aç',updateCenter)+btn('Oyuna dön',closePage,'btn light'))
 }finally{
 clearTimeout(timer);downloading=false;pop.removeEventListener('close',abort)
 }
}
function restoreLast(){
 const last=localStorage.getItem(saveKey+'.onceki')
 if(!last||!valid(JSON.parse(last)))return
 modal('Güncelleme öncesi kayıt','<p>Son güncellemeden sonra yaptığın ilerleme değişecek. Önceki kayda dönmek istiyor musun?</p>'+btn('Önceki kaydı aç',()=>{g=upgrade(JSON.parse(last));commit();closePage()})+btn('Vazgeç',settings,'btn light'),settings)
}
function hasLast(){try{return !!localStorage.getItem(saveKey+'.onceki')}catch{return false}}
// An explicit version link can load the release past the older offline shell.
// Keep the same origin and cache key as the in-game installer.
async function syncLinkedRelease(){
 const cache=await caches.open(appCache)
 const old=await cache.match(appRoot)
 if(!old||(await old.text()).includes("const currentBuild='"+currentBuild+"'"))return
 const v=await versionRequest()
 if(v.build!==currentBuild)return
 const file=await fetch(appRoot+'oyun.bin?indir='+v.build,{cache:'no-store',redirect:'error'})
 if(!file.ok)throw Error()
 const buf=await file.arrayBuffer()
 const checksum=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buf))).map(x=>x.toString(16).padStart(2,'0')).join('')
 if(buf.byteLength!==v.bytes||checksum!==v.sha)throw Error()
 for(const n of slotIds){
 const k=keyFor(n),previous=localStorage.getItem(k)
 if(previous)localStorage.setItem(k+'.onceki',previous)
 }
 await cache.put(appRoot,new Response(buf,{headers:{'Content-Type':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}}))
}
function setupUpdates(){
 if(new URL(location.href).searchParams.get('v')===currentLabel)syncLinkedRelease().catch(()=>notify('Çevrimdışı sürüm yenilenemedi. İnternet bağlantını kontrol et.'))
 if(location.search.includes('giris='))history.replaceState({},'',appRoot)
 if(new URL(location.href).searchParams.has('guncelle')&&!creating)updateCenter()
 else autoCheck()
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)autoCheck()})
 window.addEventListener('online',()=>{lastChecked=0;autoCheck()})
}
