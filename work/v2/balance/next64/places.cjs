// node balance/next64/places.cjs [Kismet.html]
// Disposable offline saves. Exercise actual map, venue, preview and settlement
// callbacks, leaving the separately tested football minigame to pitch.cjs.
'use strict'
const assert=require('node:assert/strict')
const {resolve,join}=require('node:path')
const {pathToFileURL}=require('node:url')
const {chromium,webkit}=require('playwright-core')
const headless=require('../next60/browser.cjs')
const file=process.argv.slice(2).find(v=>!v.startsWith('--'))
const url=pathToFileURL(file?resolve(file):join(__dirname,'Kismet.html')).href

function prepare(){
 sound=false
 Object.assign(g,{event:null,used:[],turn:8,job:-1,vehicle:-1,here:0,residence:0,house:0,study:0,bg:0,
  energy:100,money:100000,mood:50,heart:80,skill:70,level:20,xp:0,strong:2,weak:3,goalDone:true,cardTier:0})
 // The pictured meetings involve friends. Make accidental credit to a parent observable.
 g.circle.mother=g.circle.father=0
 g.rel[1]=g.rel[2]=45
 commit();closePage()
 const entries=localScenes64.flatMap((list,d)=>list.map(t=>episode65(t)).map(({id,label,cat,title,en,price=0})=>({d,id,label,cat,title,en,price})))
 const scenes=entries.filter(s=>s.title!=='Halı saha maçı')
 const test=(v,message)=>{if(!v)throw Error(message)}
 test(localScenes64.length===18&&city.length===18,'district count')
 test(scenes.length>0&&new Set(entries.map(x=>x.id)).size===entries.length,'scene IDs')
 const key=s=>'local64:'+s.id
 const all=(sel,el=document)=>[...el.querySelectorAll(sel)]
 const state=()=>JSON.stringify([g.turn,g.here,g.money,g.energy,g.skill,g.heart,g.mood,g.level,g.xp,g.points,g.rel,
  g.flags,g.used,g.log,stamps63(),g.tickets63,g.tales65])
 function itinerary(s){
  const found=[]
  for(let d=0;d<city.length;d++)for(const r of listAt62(d))if(r.t===s.title)found.push(r)
  return found
 }
 const checkCatalog=complete=>{
  const rows=city.flatMap((_,d)=>listAt62(d))
  for(const s of scenes){
   const matches=rows.filter(r=>r.t===s.title)
   test(matches.length===(complete?0:1),s.title+' catalog '+matches.length)
   if(complete)continue
   const r=matches[0]
   test(r.d===s.d&&r.cat===s.cat&&r.label===s.label,s.title+' district/category mismatch')
   for(const cat of Object.keys(categories)){
    const filtered=listAt62(s.d,cat).filter(r=>r.t===s.title)
    test(filtered.length===Number(cat===s.cat),s.title+' filter '+cat)
   }
  }
 }
 function reset(s,save,energy=100,money=100000){
  closePage();g=structuredClone(save)
  Object.assign(g,{here:s.d,energy,money})
  mapFilter='';commit()
 }
 const findMarker=s=>all('#labels [data-site]').find(b=>b.dataset.site===String(s.id))
 const findPick=s=>all('#popup .pick').find(b=>b.textContent.includes(s.title))
 function filter(k){
  const chip=all('#filterBar button').find(b=>b.textContent.trim()===categories[k][1])
  test(chip,'missing filter '+k)
  if(mapFilter!==k)chip.click()
  test(mapFilter===k,'inactive filter '+k)
 }
 function open(s){
  filter(s.cat)
  const pin=findMarker(s)
  test(pin&&!pin.disabled,'hidden venue '+s.label)
  pin.click()
  const row=findPick(s)
  test(row,'missing option '+s.title)
  const groups=all('#popup .group h3')
  test(groups.length===1&&groups[0].textContent.trim()===categories[s.cat][1],s.title+' unrelated category')
  return row
 }
 function actions(){
  const choices=all('#popup.activity .choice64')
  return choices.length?choices:all('#popup.activity .btn.wide')
 }
 function preview(s){
  test(pop.open&&pop.classList.contains('activity')&&pop.textContent.includes(s.title),s.title+' preview')
  const t=pop.textContent.replace(/\s+/g,'')
  if(s.en)test(t.includes('−'+fmt(s.en)),s.title+' energy cost')
  if(s.price)test(t.includes(('−'+tl(s.price)).replace(/\s+/g,'')),s.title+' price')
  const buttons=actions()
  test(buttons.length&&buttons.every(b=>!b.disabled),s.title+' disabled confirmation')
  const overflow=[pop,...buttons].filter(b=>b.scrollWidth>b.clientWidth+2)
  test(!overflow.length,s.title+' overflow '+overflow.map(b=>b.className).join(','))
  return buttons
 }
 function blocked(s,save,energy,money){
  reset(s,save,energy,money)
  const before=state(),pick=open(s)
  if(!pick.disabled){
   pick.click()
   const buttons=actions()
   test(buttons.length&&buttons.every(b=>b.disabled),s.title+' enabled while underfunded '+energy+'/'+money)
   for(const b of buttons)b.click()
  }
  test(before===state(),s.title+' blocked action changed the save')
 }
 function verify(s,before,callback,j=0){
  test(once(key(s))&&g.used.filter(v=>v===key(s)).length===1,s.title+' single-use marker')
  test(g.turn===before.turn&&g.energy===before.energy-s.en,s.title+' energy settlement')
  const chapter=episode65(localScenes64[s.d].find(v=>v.id===s.id),before)
  const option=chapter.options[j]
  test(g.tales65[s.id].at(-1)===chapter.tale.index,s.title+' story history')
  test(g.money===before.money+(option[1].money??-s.price),s.title+' cash settlement')
  for(const stat of ['heart','skill','mood']){
   test(g[stat]===clamp(before[stat]+(option[1][stat]||0)),s.title+' effect '+stat)
  }
  for(const id of [0,5])test(!alive(id)&&g.rel[id]===before.rel[id],s.title+' credited a deceased parent')
  for(const id of [1,2])test(g.rel[id]===clamp(before.rel[id]+(option[1]['rel'+id]||0)),s.title+' friend '+id)
  if(['bull','tea','terminal'].includes(s.id)||s.id==='pavilion'&&option[0].includes('Arkadaş')){
   test([1,2].some(id=>g.rel[id]>before.rel[id]),s.title+' no friendship gain')
  }
  test(pop.textContent.includes(option[2]),s.title+' wrong outcome for '+option[0])
  test(stamps63().length===0&&g.tickets63===0,s.title+' bonus awarded a discovery')
  test(g.log.length&&g.log[0][2]!==before.log[0]?.[2],s.title+' result missing')
  test(!itinerary(s).length,s.title+' appeared again before season change')
  const saved=JSON.parse(localStorage.getItem(keyFor(activeSlot)))
  test(saved.used.includes(key(s))&&saved.money===g.money&&saved.energy===g.energy,s.title+' persistence')
  const settled=state()
  if(callback)callback()
  test(settled===state(),s.title+' stale confirmation replayed')
 }
 function probe(s){
  const save=structuredClone(g)
  if(s.en>0)blocked(s,save,s.en-1,100000)
  if(s.price>0)blocked(s,save,100,s.price-1)
  reset(s,save)
  const base=structuredClone(g),start=state()
  const cats=around().find(r=>r[3].includes(s.title))[2]
  const other=['earn','care','learn','social','fun','dark'].find(c=>!cats.includes(c))
  if(other){
   filter(other)
   const hidden=findMarker(s)
   test(!hidden||hidden.disabled&&hidden.classList.contains('fog'),s.title+' off-filter venue active')
  }
  open(s).click()
  const buttons=preview(s),n=buttons.length
  test(start===state(),s.title+' charged on preview')
  const back=pop.querySelector('[aria-label="Geri"]')
  test(back,s.title+' no back control')
  back.click()
  test(findPick(s)&&state()===start&&mapFilter===s.cat,s.title+' failed to restore venue')
  // A confirmation retained from a different district cannot spend resources.
  const old=ui[buttons[0].dataset.f]
  g.here=(s.d+1)%city.length
  const outside=state()
  old()
  test(state()===outside,s.title+' settled from another district')
  g.here=s.d
  // Each alternative is settled independently in a clone of the same save.
  for(let j=1;j<n;j++){
   reset(s,base);open(s).click()
   const b=preview(s)[j],cb=ui[b.dataset.f]
   b.click();verify(s,base,cb,j)
  }
  reset(s,base)
  filter(s.cat)
  const pin=findMarker(s)
  test(pin?.getAttribute('aria-label')?.includes(s.label),s.title+' venue accessible name')
  qaPlaces64.start=start;qaPlaces64.base=base
  return {site:pin.dataset.site,choices:n}
 }
 window.qaPlaces64={probe,preview,state,findPick,actions,verify,checkCatalog,scenes}
 checkCatalog(false)
 return scenes
}

async function fromFinder(page,s){
 const quote=await page.evaluate(d=>{
  const {bill,en}=transit(d)
  return {d,money:g.money-bill,energy:g.energy-en,used:g.used.slice(),xp:g.xp}
 },s.d)
 await page.locator('#nav [aria-label="Harita"]').tap()
 await page.locator('.find62').tap()
 await page.locator('#search62').fill(s.title)
 const found=page.locator('.result62:visible').filter({hasText:s.title})
 assert.equal(await found.count(),1,s.title+' duplicate route')
 await found.tap()
 const fee=await page.locator('#quote .localCost63').innerText()
 assert.ok(fee.includes('−'+s.en),s.title+' no activity energy before travel')
 if(s.price)assert.ok(fee.includes('−'+s.price),s.title+' no activity price before travel')
 await page.locator('.goQuote').tap()
 await page.locator('#popup.venue').waitFor()
 assert.equal(await page.locator('#popup .pick').filter({hasText:s.title}).count(),1,s.title+' wrong destination')
 assert.deepEqual(await page.evaluate(()=>({d:g.here,money:g.money,energy:g.energy,used:g.used,xp:g.xp})),quote)
 assert.equal(await page.evaluate(()=>mapFilter),'','finder changed the map filter')
 await page.evaluate(()=>closePage())
}

async function testScreen(engine,width,height){
 const browser=await engine.launch(headless(engine))
 try{
  const page=await browser.newPage({viewport:{width,height},offline:true,hasTouch:true,isMobile:true,reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',err=>errors.push(err.message))
  page.setDefaultTimeout(9000)
  const hit=sel=>page.locator(sel).tap()
  await page.goto(url)
  await hit('.newLife');await hit('.a18')
  for(let n=0;n<5;n++)await page.locator('.creator .btn').last().tap()
  const scenes=await page.evaluate(prepare)
  await fromFinder(page,scenes.find(s=>s.d!==0))
  let outcomes=0
  for(const s of scenes){
   try{
    const data=await page.evaluate(s=>qaPlaces64.probe(s),s)
    await page.locator('#labels [data-site="'+data.site+'"]').tap()
    await page.locator('#popup .pick').filter({hasText:s.title}).tap()
    const selector=await page.evaluate(s=>{
     const q=qaPlaces64
     if(q.state()!==q.start)throw Error('changed state on entry')
     const b=q.preview(s)[0]
     q.stale=ui[b.dataset.f]
     if(typeof q.stale!=='function')throw Error('missing confirmation callback')
     return '#popup.activity button[data-f="'+b.dataset.f+'"]'
    },s)
    if(s.label==='Tiyatro'&&process.argv.includes('--shot')){
     await page.screenshot({path:join(__dirname,'places-theatre-'+engine.name()+'-'+width+'.png'),animations:'disabled'})
    }
    await hit(selector)
    await page.evaluate(s=>qaPlaces64.verify(s,qaPlaces64.base,qaPlaces64.stale),s)
    outcomes+=data.choices
   }catch(error){throw new Error(engine.name()+' '+s.d+' '+s.title+' '+error.stack)}
  }
  await page.evaluate(()=>qaPlaces64.checkCatalog(true))
  await page.reload();await hit('.resume')
  const results=await page.evaluate(scenes=>{
   const pending=()=>city.flatMap((_,d)=>around(d).filter(row=>scenes.some(s=>s.id===row[5])).map(row=>[d,row[5]]))
   const before={missing:scenes.filter(s=>!once('local64:'+s.id)),visible:pending().length,stamps:stamps63().length}
   closePage()
   const turn=g.turn
   advance()
   return {before,advanced:g.turn===turn+1,remaining:scenes.filter(s=>once('local64:'+s.id)),visible:pending().sort()}
  },scenes)
  assert.deepEqual(results,{before:{missing:[],visible:0,stamps:0},advanced:true,remaining:[],visible:scenes.map(s=>[s.d,s.id]).sort()})
  assert.deepEqual(errors,[])
  console.log(engine.name(),width,scenes.length,'scenes',outcomes,'outcomes',scenes.filter(s=>s.price>0).length,'paid; catalog, filter, preview, locks, replay, save, season OK')
 }finally{await browser.close()}
}
;(async()=>{for(const profile of [[webkit,390,844],[chromium,320,568]])await testScreen(...profile)})()
 .catch(err=>{console.error(err);process.exitCode=1})
