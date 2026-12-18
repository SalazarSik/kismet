// Offline smoke in disposable mobile views. No production saves or network access.
'use strict'
const path=require('node:path'),assert=require('node:assert/strict')
const {chromium,webkit}=require('playwright-core')
const launch=require('../next60/browser.cjs')
const app=process.argv[2]?path.resolve(process.argv[2]):path.resolve(__dirname,'Kismet.html')
async function inspect(browser,engine,width){
 const page=await browser.newPage({offline:true,isMobile:true,hasTouch:true,viewport:{width,height:width===320?568:844},reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(15000)
 const ev=(fn,arg)=>page.evaluate(fn,arg)
 const tap=sel=>page.locator(sel).first().tap()
 const pick=label=>page.locator('#popup button').filter({hasText:label}).first().tap()
 const shot=async name=>{
  const gap=await ev(()=>Math.max(pop.scrollWidth-pop.clientWidth,...[...document.querySelectorAll('.rentTerms62,.rentHome62,.rentSpeaker62,.rentWarn62')].map(el=>el.scrollWidth-el.clientWidth)))
  assert.ok(gap<=2,name+' overflow '+gap)
  await page.screenshot({path:path.join(__dirname,engine+'-'+width+'-rent-'+name+'.png')})
 }
 await page.goto(require('node:url').pathToFileURL(app).href)
 await tap('.newLife')
 await tap('.a18')
 for(let i=0;i<5;i++)await page.locator('.creator .btn').last().tap()
 const metrics=await ev(()=>{
  const check=(ok,msg)=>{if(!ok)throw Error(msg)}
  Object.assign(g,{event:null,used:[],level:10,goalDone:true,job:-1,money:500000,turn:8,house:0,spouseWork:0,married:false,partner:-1,energy:100})
  g.circle.mother=71;g.circle.father=0;g.rel[0]=80
  syncCircle()
  const original=structuredClone(g)
  let quotes=0,evictions=0,rescues=0
  const restore=()=>{g=structuredClone(original);syncCircle()}
  for(let job of [-1,0,2])for(let spouse of [-1,0,1,2,3,4])for(let from of [0,1,2,3])for(let j of [0,1,2,3])for(let d=0;d<city.length;d++){
   Object.assign(g,{job,married:spouse>=0,partner:spouse>=0?2:-1,spouseWork:Math.max(0,spouse),house:from,residence:0})
   if(from===1||from===2)g.lease62={j:from,d:0,deposit:4321}
   else delete g.lease62
   const q=housingQuote62(j,d)
   if(q.here)continue
   const before=expense()
   check(q.due===q.price-houseSale(g.house),'net due')
   check(q.price>=q.deposit&&q.deposit>=0,'deposit within upfront')
   g.house=j;g.residence=d
   check(expense()-before===q.delta,'forecast '+[job,spouse,from,j,d,q.delta,expense()-before])
   quotes++
  }
  restore()
  for(let j of [1,2])for(let d=0;d<city.length;d++){
   const q=housingQuote62(j,d)
   const worth=netAssets()
   completeMove62(q,q.due)
   check(netAssets()===worth-q.moving,'net assets')
   check(deposit62()===q.deposit&&g.money===original.money-q.due,'paid')
   const moved=structuredClone(g)
   const parsed=readSlot(activeSlot)
   check(parsed.lease62.deposit===q.deposit&&parsed.residence===d,'saved')
   g.married=true;g.partner=2;g.spouseWork=2
   check(deposit62()===q.deposit,'deposit fixed after marriage')
   const leaving=housingQuote62(0,localId())
   completeMove62(leaving,leaving.due)
   check(g.money===original.money-q.moving&&!g.lease62&&!deposit62(),'refund once')
   g=structuredClone(moved)
   g.money=-90000-q.deposit;let notes=[]
   rollover(notes)
   check(g.money===-90000&&g.house===j&&!deposit62()&&!g.arrears,'avoided eviction');rescues++
   g.money--;rollover(notes)
   check(g.house===0&&g.money-g.arrears===-90001&&!g.lease62,'single use');evictions++
   g=structuredClone(moved);g.money=-90001-q.deposit;rollover([])
   check(g.house===0&&g.money-g.arrears===-90001&&!g.lease62,'liability after deposit');evictions++
   g=structuredClone(moved);delete g.lease62;g=upgrade(g)
   check(!deposit62()&&houseSale(j)===0&&!housingQuote62(0,localId()).refund,'legacy')
   g.lease62={j,d,deposit:1000000,mate:9000,trust:-10}
   check(!deposit62()&&lease62().trust===68&&friendPool[lease62().mate],'invalid lease')
   restore()
  }
  const first=housingQuote62(2,0)
  completeMove62(first,first.due)
  const second=housingQuote62(1,5)
  completeMove62(second,second.due)
  check(g.money===original.money-first.moving-second.price&&deposit62()===second.deposit,'roll deposit into next rental')
  g.money=2500000
  const buy=housingQuote62(3,0)
  completeMove62(buy,buy.due)
  check(g.money===2500000-buy.price+second.deposit&&!g.lease62,'rent to owner')
  restore()
  g.money=18000;commit();market(3,false,0,false,true)
  return {quotes,rescues,evictions}
 })
 assert.equal(await page.locator('.estate').count(),1)
 await tap('.estate')
 await shot('contract')
 await tap('.rentTerms62 .infoDot')
 await page.waitForSelector('dialog.tipBox')
 await tap('dialog.tipBox .btn')
 await tap('.activity .btn.wide')
 assert.deepEqual(await ev(()=>[g.house,g.money,deposit62()]),[1,500,9200])
 await ev(()=>{Math.random=()=>0;wallet()})
 await pick('Kira ve ev düzeni')
 await shot('home')
 await pick('Ailenden destek iste')
 await tap('.activity .btn.wide')
 assert.deepEqual(await ev(()=>[g.money,g.rentAid62-g.turn,g.energy]),[9700,8,96])
 await pick('Evime dön')
 await pick('Ev işlerini paylaş')
 await tap('.activity .btn.wide')
 assert.deepEqual(await ev(()=>[lease62().trust,g.energy]),[94,91])
 await ev(()=>{
  g.used=[];g.lease62.trust=41;rentQuarter62([])
  rentHub62()
 })
 assert.deepEqual(await ev(()=>[lease62().vacant,housingFee(1,0)]),[true,17300])
 await shot('vacant')
 await pick('Ev arkadaşı bul')
 await tap('.activity .btn.wide')
 assert.deepEqual(await ev(()=>[lease62().vacant,housingFee(1,0),lease62().trust]),[false,9200,68])
 await ev(()=>{g.money=-150000;nextPage()})
 await shot('risk')
 await tap('.rentWarn62')
 await pick('Aile evine dön')
 await tap('.estate')
 await tap('.activity .btn.wide')
 assert.deepEqual(await ev(()=>[g.money,g.house,deposit62()]),[-140800,0,0])
 await ev(()=>{
  Object.assign(g,{married:true,partner:1,job:0,money:30000,spouseWork:2,energy:100,used:[]})
  g.rel[1]=95;Math.random=()=>.999;commit();market(3,false,0,false,true)
 })
 await pick('Kiralık 1+1')
 await tap('.activity .btn.wide')
 await shot('discuss')
 await pick('Bütçeyi göster')
 assert.deepEqual(await ev(()=>[g.house,g.money,deposit62(),g.energy,once('rentTalk62')]),[0,30000,0,97,true])
 await ev(()=>market(3,false,0))
 await pick('Kiralık 1+1')
 assert.ok(await page.locator('.activity .btn.wide').isDisabled())
 const odds=await ev(()=>{
  g.used=[];g.turn++;Math.random=()=>0
  const q=housingQuote62(2,0)
  const healthy=rentOpinion62(q).odds
  pairWrite62({repair:1})
  const conflict=rentOpinion62(q).odds
  pairWrite62({repair:0})
  market(3,false,0)
  return [healthy,conflict]
 })
 assert.ok(odds[0]>odds[1])
 await pick('Kiralık 1+1')
 await tap('.activity .btn.wide')
 await pick('Bir günü hayal et')
 assert.deepEqual(await ev(()=>[g.house,g.money,deposit62(),g.energy,housingFee(2,0)]),[2,4500,17300,92,8650])
 await ev(()=>{
  g.rentAid62=0;Math.random=()=>.999;rentHub62()
  pop.querySelector('.pick').click()
  pop.querySelector('.btn.wide').click()
 })
 assert.deepEqual(await ev(()=>[g.money,g.rentAid62-g.turn]),[4500,4])
 await ev(()=>{g.circle.mother=0;rentHub62()})
 assert.doesNotMatch(await page.locator('#popup').innerText(),/Ailenden destek/)
 assert.deepEqual(errors,[])
 console.log(engine,width,metrics,'OK')
 await page.close()
}
;(async()=>{
 for(const [engine,width] of [[webkit,390],[chromium,320]]){
  const browser=await engine.launch(launch(engine))
  try{await inspect(browser,engine.name(),width)}finally{await browser.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1})
