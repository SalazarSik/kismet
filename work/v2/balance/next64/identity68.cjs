// Offline WebKit. Use only a fresh browser context and synthetic saves.
'use strict'
const path=require('node:path'),assert=require('node:assert/strict')
const local=path.resolve(__dirname,'../../browsers')
if(!process.env.PLAYWRIGHT_BROWSERS_PATH&&require('node:fs').existsSync(local))process.env.PLAYWRIGHT_BROWSERS_PATH=local
const {webkit}=require('playwright-core')
const url=require('node:url').pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,'Kismet.html'))).href
async function check(browser,years,width,height){
 const p=await browser.newPage({offline:true,isMobile:true,hasTouch:true,viewport:{width,height},reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(6000)
 const tap=sel=>p.locator(sel).first().tap()
 const ev=f=>p.evaluate(f)
 const labels=async sel=>(await p.locator(sel).allTextContents()).map(text=>text.trim())
 const selected=()=>labels('[data-gender68][aria-pressed="true"]')
 const resume=async()=>{await p.reload();await tap('.resume')}
 const fits=async()=>{
  assert.equal(await ev(()=>pop.scrollWidth<=pop.clientWidth+1&&
   [...pop.querySelectorAll('[data-gender68],.profileGender68')].every(b=>b.scrollWidth<=b.clientWidth+1&&b.offsetHeight>=44)),true)
  const widths=await p.locator('[data-gender68]').evaluateAll(bs=>bs.map(b=>b.offsetWidth))
  if(widths.length)assert.ok(widths.length===3&&Math.max(...widths)-Math.min(...widths)<=1)
 }
 try{
  await p.goto(url)
  await tap('.newLife');await tap('.a'+years)
  const woman=years===6?'Kız':'Kadın'
  assert.deepEqual(await labels('[data-gender68]'),[woman,'Erkek','Diğer'])
  await fits()
  assert.equal(await ev(()=>[...pop.querySelectorAll('#name,[data-gender68]')].every(b=>{
   const r=b.getBoundingClientRect()
   return b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
  })),true)
  assert.deepEqual(await selected(),[])
  await p.locator('#name').fill('Deniz Gün')
  if(years===6)await tap('.photo54')
  await tap('.palette button:nth-child(3)')
  if(years===6)await tap('.fitting54 .btn.fill')
  const appearance=await ev(()=>draft.appearance)
  assert.equal(appearance.hair,2)
  await tap('[data-gender68="man"]');await tap('[data-gender68="man"]')
  assert.deepEqual(await selected(),[])
  await tap('[data-gender68="woman"]')
  if(years===6)await tap('.originGrid button:nth-child(2)')
  assert.deepEqual(await selected(),[woman])
  assert.deepEqual(await ev(()=>[draft.name,draft.appearance]),['Deniz Gün',appearance])
  if(years===6){
   await tap('.child54 .btn.fill')
   await resume()
   assert.deepEqual(await ev(()=>[!!g.school52,g.gender]),[true,'woman'])
   // Skip the twelve intervening years, use the actual graduation and save handlers.
   await ev(()=>{Object.assign(g.school52,{picks:Array(12).fill(0),bells:Array(12).fill(0),result:true});graduation54()})
   await tap('.grad54 .btn.wide')
   assert.equal(await ev(()=>!!g.school52),false)
  }else{
   for(let n=0;n<5;n++)await p.locator('.creator .btn').last().tap()
  }
  assert.deepEqual(await ev(()=>[g.gender,g.appearance,readSlot(activeSlot).gender]),['woman',appearance,'woman'])
  await ev(()=>{delete g.guide54;g.event=null;commit();character(2)})
  await fits()
  assert.deepEqual(await labels('.profileGender68 span'),['Kadın'])
  await tap('.profileGender68')
  await tap('[data-gender68="other"]')
  await tap('.identity68 [aria-label="Geri"]')
  assert.equal(await ev(()=>g.gender),'woman')
  assert.equal(await p.locator('.subTabs .active').textContent(),'Varlıklar')
  await tap('.profileGender68')
  await tap('[data-gender68="other"]');await tap('.identity68 .btn')
  await resume()
  assert.deepEqual(await ev(()=>[g.gender,g.appearance]),['other',appearance])
  if(years===18){
   const legacy=await ev(()=>{
    const s=JSON.parse(localStorage.getItem(saveKey));delete s.gender
    if(!valid(s)||upgrade({...s,gender:'<bad>'}).gender!=='')throw Error('Legacy validation failed')
    const raw=JSON.stringify(s);localStorage.setItem(saveKey,raw);return raw
   })
   await resume()
   assert.equal(await ev(()=>localStorage.getItem(saveKey)),legacy)
   assert.deepEqual(await ev(()=>[g.gender,g.appearance]),['',appearance])
   await ev(()=>character())
   await tap('.profileGender68')
   assert.deepEqual(await selected(),[])
   await tap('[data-gender68="man"]');await tap('.identity68 .btn')
   assert.equal(await ev(()=>readSlot(activeSlot).gender),'man')
   const parent=await ev(()=>{
    updateBag58(b=>b.owned.push('dynasty'))
    const m=sparkPool68.find(p=>!friendPool.includes(p.name))
    Object.assign(g,{dead:true,child:90,turn:204,event:null,heart:0,married:true,partner:6})
    g.matches=[{...m,born:0,area:0,face:look()}];g.rel[6]=95
    save();ending()
    return m.name
   })
   await tap('.heir59');await fits()
   assert.deepEqual(await selected(),[])
   await p.locator('#heirName59').fill('Güneş Gün')
   await tap('[data-gender68="other"]');await tap('.prepare59')
   await tap('.dynasty59 [aria-label="Geri"]')
   assert.deepEqual(await selected(),['Diğer'])
   assert.equal(await p.locator('#heirName59').inputValue(),'Güneş Gün')
   await tap('.prepare59');await tap('.accept59');await resume()
   assert.deepEqual(await ev(()=>[g.name,g.gender,family59().at(-1).gender]),['Güneş Gün','other','man'])
   assert.equal(await ev(()=>parentLabel59(5)),parent)
  }
  assert.deepEqual(errors,[])
  console.log('WebKit',width+'x'+height,years+' years: identity, portrait and saves OK')
 }finally{await p.close()}
}
;(async()=>{
 const browser=await webkit.launch({headless:true})
 try{
  await check(browser,6,390,844)
  await check(browser,18,320,568)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
