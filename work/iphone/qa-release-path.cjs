// node work/iphone/qa-release-path.cjs [optional path to an unpacked future PWA]
// No outbound traffic. Temporary headless contexts, loopback origins and downloads only.
// PWA_59, PWA_60 and CHROME_EXECUTABLE may override paths. Set QA_ENGINE to one engine to isolate it.
'use strict'
const fs=require('node:fs'),path=require('node:path'),http=require('node:http')
const assert=require('node:assert/strict'),crypto=require('node:crypto')
const here=__dirname,outputs=path.resolve(here,'../../outputs')
const localBrowsers=path.resolve(here,'../v2/browsers')
if(!process.env.PLAYWRIGHT_BROWSERS_PATH&&fs.existsSync(localBrowsers))process.env.PLAYWRIGHT_BROWSERS_PATH=localBrowsers
const {webkit,chromium}=require('playwright-core')
const sum=b=>crypto.createHash('sha256').update(b).digest('hex')
const media={'index.html':'text/html; charset=utf-8','sw.js':'application/javascript','oyun.bin':'application/octet-stream','surum.json':'application/json','manifest.webmanifest':'application/manifest+json','kismet-180.png':'image/png','kismet-192.png':'image/png','kismet-512.png':'image/png'}
function release(dir,expected){
 const files=Object.fromEntries(Object.keys(media).map(f=>[f,fs.readFileSync(path.join(dir,f))]))
 const meta=JSON.parse(files['surum.json']),manifest=JSON.parse(files['manifest.webmanifest'])
 if(expected)assert.equal(meta.label,expected)
 assert.equal(files['oyun.bin'].length,meta.bytes)
 assert.equal(sum(files['index.html']),meta.sha)
 assert.ok(files['index.html'].equals(files['oyun.bin']))
 assert.equal(manifest.display,'standalone')
 for(const k of ['scope','start_url','id'])assert.equal(manifest[k],'./')
 return {meta,files}
}
const v59=release(process.env.PWA_59||path.join(outputs,'Kismet-5.9.0'),'5.9.0')
const v60=release(process.env.PWA_60||path.join(outputs,'Kismet-6.0.0-PWA'),'6.0.0')
const preview=process.argv[2]?release(path.resolve(process.argv[2])):null
const fixtures=[]
async function host(version,prefix='/kismet/'){
 const state={version,corrupt:false,downloads:0,rejected:[],offline:false}
 // GitHub Pages-like static responses. No Netlify-specific _headers behavior.
 const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://127.0.0.1')
  const file=u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length)||'index.html':''
  if(state.offline||!Object.hasOwn(media,file)){
   if(!state.offline&&u.pathname!=='/favicon.ico')state.rejected.push(u.pathname)
   res.writeHead(404).end();return
  }
  let buf=state.version.files[file]
  if(file==='oyun.bin'){
   state.downloads++
   if(state.corrupt){buf=Buffer.from(buf);buf[900]^=1}
  }
  res.writeHead(200,{'Content-Type':media[file],'Cache-Control':'no-store','Content-Length':buf.length})
  res.end(buf)
 })
 await new Promise((ok,fail)=>{server.once('error',fail);server.listen(0,'127.0.0.1',ok)})
 fixtures.push(server)
 const origin='http://127.0.0.1:'+server.address().port
 return Object.assign(state,{origin,url:origin+prefix})
}
async function ready(page,host,version){
 await page.waitForFunction(label=>typeof currentLabel==='string'&&currentLabel===label&&!!navigator.serviceWorker.controller,version.meta.label)
 await page.locator('.version').waitFor({state:'attached'})
 assert.equal(await page.evaluate(()=>navigator.standalone===true&&window.installHelp===false),true)
 const status=await page.evaluate(async()=>{
  const root=new URL('./',location.href).href,reg=await navigator.serviceWorker.ready,hit=await caches.match(root)
  if(!hit)throw Error('No offline document')
  const sha=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await hit.arrayBuffer()))).map(x=>x.toString(16).padStart(2,'0')).join('')
  return {root,scope:reg.scope,build:currentBuild,sha}
 })
 assert.deepEqual(status,{root:host.url,scope:host.url,build:version.meta.build,sha:version.meta.sha})
}
async function oldSave(page,site){
 await page.goto(site.url);await ready(page,site,v59)
 await page.locator('.newLife').tap()
 await page.locator('.a18').tap()
 await page.locator('#name').fill('Eylül Güç')
 for(let j=0;j<5;j++)await page.locator('.creator .btn').last().tap()
 // Synthetic progress only in this throwaway browser. Save/export via actual game.
 const raw=await page.evaluate(()=>{
  if(!g||g.name!=='Eylül Güç')throw Error('creator')
  Object.assign(g,{event:null,turn:39,job:0,rank:2,level:9,money:183555,worked:25,partner:1,married:true,loyal:7,spouseSince:19,child:30,cardDebt:850,creditScore:82})
  g.rel[1]=91;g.rel[4]=83;g.records[0]=6
  log('İlk işim ve ailem');commit();showHome()
  if(!canSave||!updateBag58(b=>{b.owned=['coach'];b.boost=2}))throw Error('fixture write')
  return localStorage.getItem(keyFor(1))
 })
 await page.locator('.library').tap()
 await page.locator('.slotMore').first().tap()
 const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:/Yedek indir/}).tap()])
 const data=fs.readFileSync(await download.path())
 assert.equal(data.toString('utf8'),raw)
 return {file:{name:download.suggestedFilename(),mimeType:'application/json',buffer:data},raw}
}
async function importSave(p,site,version,fixture){
 await p.goto(site.url);await ready(p,site,version)
 assert.equal(await p.evaluate(()=>readSlot(1)===null&&!owned58('coach')),true)
 await p.getByRole('button',{name:'Kayıt yükle',exact:true}).tap()
 const [chooser]=await Promise.all([p.waitForEvent('filechooser'),p.getByRole('button',{name:'Dosya seç',exact:true}).tap()])
 await chooser.setFiles(fixture.file)
 await p.waitForFunction(()=>g?.name==='Eylül Güç'&&canSave)
 assert.equal(await p.evaluate(()=>!owned58('coach')&&g.cardDebt===850&&g.records[0]===6&&g.child===30),true)
 return p.evaluate(()=>{
  showHome()
  // Five nonidentical legacy saves exercise every slot and the separate shop.
  const base=JSON.parse(localStorage.getItem(keyFor(1)))
  for(const n of slotIds.slice(1)){
   const item={...base,name:'Yedek '+n,money:base.money+n,turn:base.turn+n}
   if(!valid(item))throw Error('invalid fixture')
   localStorage.setItem(keyFor(n),JSON.stringify(item))
  }
  if(!updateBag58(b=>{b.owned=['invest'];b.time=3}))throw Error('store')
  showHome()
  return {slots:slotIds.map(n=>localStorage.getItem(keyFor(n))),store:localStorage.getItem(shopKey58)}
 })
}
async function verify(p,snap,backup){
 const result=await p.evaluate(({snap,backup})=>{
  const matches=slotIds.map((n,i)=>{
   const key=keyFor(n),raw=snap.slots[i],s=readSlot(n),ref=JSON.parse(raw)
   return localStorage.getItem(key)===raw&&localStorage.getItem(key+'.onceki')===(backup?raw:null)&&
    !s.broken&&['name','money','turn','level','job','rank','partner','married','child','cardDebt','creditScore'].every(k=>ref[k]===s[k])&&
    s.records[0]===6&&s.rel[1]===91
  })
  return {matches,store:localStorage.getItem(shopKey58)===snap.store}
 },{snap,backup})
 assert.deepEqual(result,{matches:[true,true,true,true,true],store:true})
}
async function update(p,site,from,to,snap){
 site.version=to;site.corrupt=true
 await p.locator('.version').tap()
 const install=()=>p.locator('#versionActions').getByRole('button',{name:'Güncellemeyi indir'}).tap()
 await install()
 await p.getByText('Güncelleme tamamlanmadı',{exact:true}).waitFor()
 await p.getByText(/Dosya doğrulanamadı/).waitFor()
 assert.equal(site.downloads,1)
 await verify(p,snap,false)
 await ready(p,site,from)
 site.corrupt=false
 await p.getByText('Güncellemeleri aç',{exact:true}).tap()
 await Promise.all([p.waitForNavigation({waitUntil:'domcontentloaded'}),install()])
 await ready(p,site,to)
 await verify(p,snap,true)
 assert.equal(site.downloads,2)
 await p.locator('.version').tap()
 await p.locator('#versionStatus').getByText('Oyun güncel.',{exact:true}).waitFor()
}
async function restart(ctx,p,site,snap,backup){
 await p.close()
 site.offline=true
 await ctx.setOffline(true)
 const cold=await ctx.newPage()
 try{
  await cold.goto(site.url);await ready(cold,site,site.version)
  await verify(cold,snap,backup)
  await cold.locator('.resume').tap()
  await cold.waitForFunction(()=>g?.name==='Eylül Güç')
  assert.equal(await cold.evaluate(()=>g.money===183555&&g.turn===39&&g.job===0&&g.married&&g.child===30&&g.cardDebt===850&&g.records[0]===6&&owned58('invest')&&bag58.time===3),true)
 }finally{await cold.close();site.offline=false;await ctx.setOffline(false)}
}
async function exercise(engine){
 const old=await host(v59,'/'),previous=await host(v59),fresh=await host(v60)
 const chrome=process.env.CHROME_EXECUTABLE||'C:/Program Files/Google/Chrome/Application/chrome.exe'
 const browser=await engine.launch({headless:true,...(engine===chromium&&fs.existsSync(chrome)?{executablePath:chrome}:{})})
 const errors=[]
 try{
  const ctx=await browser.newContext({acceptDownloads:true,isMobile:true,viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce',serviceWorkers:'allow'})
  // Exercise the launcher branch used when opening from the iOS home screen.
  // This models the flag only. Storage and the service worker are real browser APIs.
  await ctx.addInitScript(()=>Object.defineProperty(navigator,'standalone',{value:true,configurable:true}))
  ctx.setDefaultTimeout(10000)
  ctx.on('page',p=>{p.on('pageerror',e=>errors.push(e.message));p.on('dialog',async d=>{errors.push(d.message());await d.dismiss()})})
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1:)/,r=>{errors.push('external request');return r.abort()})
  const source=await ctx.newPage(),fixture=await oldSave(source,old)
  const dest=await ctx.newPage(),slots=await importSave(dest,previous,v59,fixture)
  await update(dest,previous,v59,v60,slots)
  await restart(ctx,dest,previous,slots,true)
  const direct=await ctx.newPage(),imported=await importSave(direct,fresh,v60,fixture)
  if(preview)await update(direct,fresh,v60,preview,imported)
  if(await direct.evaluate(()=>typeof hasUpdate66==='function')){
   const notifications=await direct.evaluate(()=>{
    const initial=g
    g=readSlot(1);g.event=null
    renderCity(calendarSeason59());settings()
    const state=()=>[...document.querySelectorAll('.updateSettings66,.menuFoot .version,.updateLink66')].map(b=>b.classList.contains('pending66'))
    offer({build:'other',label:'9.9.9'})
    const ready=state()
    if($('releaseNotice')||$('pane').innerText.includes('9.9.9'))throw Error('duplicate update prompt')
    offer({build:currentBuild})
    const cleared=state()
    pop.close();g=initial
    return {ready,cleared}
   })
   assert.deepEqual(notifications,{ready:[true,true,true],cleared:[false,false,false]})
  }
  await restart(ctx,direct,fresh,imported,!!preview)
  assert.equal(await source.evaluate(()=>localStorage.getItem(keyFor(1))),fixture.raw)
  for(const s of [old,previous,fresh])assert.deepEqual(s.rejected,[])
  assert.deepEqual(errors,[])
  console.log(engine.name(),'PASS: JSON cross-origin transfer → /kismet/, 5.9.0 → 6.0.0'+(preview?' → '+preview.meta.label:'')+', SHA rejection/retry, five saves + backups, same-origin shop, offline restart')
 }catch(e){if(errors.length)console.error(errors);throw e}
 finally{await browser.close()}
}
;(async()=>{
 const engines=[webkit,chromium].filter(e=>!process.env.QA_ENGINE||process.env.QA_ENGINE===e.name())
 assert.ok(engines.length)
 for(const engine of engines)await exercise(engine)
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>{for(const s of fixtures){s.close();s.closeAllConnections()}})
