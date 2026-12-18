const path=require('node:path'),assert=require('node:assert/strict')
process.chdir(__dirname)
const launchOptions=require('./browser.cjs')
const {chromium,webkit}=require('playwright-core')
async function run(b,engine,width,height) {
 const p=await b.newPage({isMobile:true,hasTouch:true,offline:true,viewport:{width,height},reducedMotion:'reduce'})
 p.setDefaultTimeout(5000)
 const errors=[];p.on('pageerror',e=>{errors.push(e.message); console.log(e.stack)})
 const tap=sel=>p.locator(sel).first().tap()
 const hit=t=>p.locator('#pane button:visible').filter({hasText:t}).first().tap()
 const ev=(f,arg)=>p.evaluate(f,arg)
 const shot=async name=>{
  await p.screenshot({path:engine+width+name+'.png'})
  const [over,h]=await ev(()=>[pop.scrollWidth-pop.clientWidth,pop.scrollHeight-pop.clientHeight])
  assert.ok(over<4,name+' X '+over)
  if(['ticket','ticketOwned','basket','memory'].includes(name)&&h>3)console.log(width,name,'overflow',h)
 }
 try{
 await p.goto(require('node:url').pathToFileURL(path.resolve('Kismet.html')).href)
 await tap('.newLife'); await tap('.a18')
 for(let j=0;j<5;j++)await p.locator('.creator .btn').last().tap()
 await ev(()=>{Object.assign(g,{event:null,turn:7,money:1210000,energy:85,job:0,rank:2,worked:4,convictions:1,married:true,partner:1,spouseSince:0,rel:[55,98,30,15,0,30],used:[]});commit();character()})
 await shot('profile')
 await hit('Başarımlar'); await shot('ach')
 const ready=await ev(()=>available60().map(a=>a[0]))
 for(const key of ['job','million','jail','wedding'])assert.ok(ready.includes(key))
 assert.ok(!ready.includes('anniversary'))
 await tap('.stage0 .get60')
 const one=await ev(()=>g.medals60.grants[0])
 const prev=await ev(()=>[g.money,g.level,g.xp])
 await ev(id=>collect60([id],0),one)
 assert.deepEqual(await ev(()=>[g.money,g.level,g.xp]),prev)
 await hit('Tümünü al')
 await ev(()=>{Object.assign(g,{money:90000,job:-1,rank:0,turn:20});commit()})
 await p.reload();await tap('.resume')
 assert.ok(await ev(()=>g.medals60.grants.includes('million')&&g.medals60.open.includes('anniversary')))
 await ev(()=>{listJobs()})
 assert.equal(await p.locator('.vacancy').count(),28)
 assert.ok(await ev(()=>[...pop.querySelectorAll('.vacancy .jobPic')].every(el=>el.querySelector('svg [fill]'))))
 await shot('jobs')
 await p.locator('.vacancy').last().scrollIntoViewIfNeeded()
 const y=await ev(()=>pop.scrollTop)
 await p.locator('.vacancy').last().tap();await tap('#popup .head button')
 assert.ok(await ev(()=>pop.scrollTop)>=y-50,'list position')
 await ev(()=>market())
 assert.equal(await p.locator('.pager').count(),0)
 await ev(()=>{g.log.push(...Array.from({length:490},()=>[date(),age(),'Günlük kaydı']));diary()})
 assert.ok(await p.locator('.peek').count()>=490)
 await ev(()=>{g.log=g.log.slice(0,3);g.job=0;g.used=['shift'];g.firm=null;g.study=0;g.energy=88;commit();nextPage()})
 await tap('.statement60 >> xpath=../..//summary');await shot('budget')
 await ev(()=>passCenter())
 await shot('pass');await hit('Mevsimlik abonman'); await hit('Abonmanı başlat')
 assert.ok(await ev(()=>once('pass')&&g.money===89460))
 await ev(()=>{underworld()}); await shot('under')
 assert.ok(!(await ev(()=>pop.innerText)).includes('Sicil ve vicdan'))
 await hit('Arka Oda');await hit('Hi-Lo');await hit('Oyna');await hit('Yüksek')
 await hit('Tekrar dene');await hit('Düşük');await hit('Bahsi değiştir');await hit('+50');await hit('Oyna');await hit('Düşük')
 assert.deepEqual(await ev(()=>[g.energy,g.heat]),[83,6])
 await hit('Masadan ayrıl');await hit('Rulet');await hit('Oyna');await hit('Siyah')
 await hit('Tekrar dene');await hit('Yeşil');await hit('Bahsi değiştir');await hit('+50');await hit('Oyna');await hit('Kırmızı');await hit('Masadan ayrıl')
 assert.deepEqual(await ev(()=>[g.energy,g.heat]),[75,12])
 const money=await ev(()=>{lottery();return g.money})
 await shot('ticket')
 const d=await ev(()=>$('ticketNum60').textContent)
 await tap('.digit60')
 assert.notEqual(await ev(()=>$('ticketNum60').textContent),d)
 await hit('Rastgele');await tap('.drawBuy60');await shot('ticketOwned')
 const picked=await ev(()=>[g.money,g.ticket])
 assert.equal(picked[0],money-350)
 await ev(()=>{lottery();monthlyHooks([]);g.event='family';reply()})
 assert.equal(await p.locator('.lotResult60').count(),1)
 await shot('ticketResult')
 await ev(()=>{g.event=null;g.here=14;g.used=[];g.energy=100;commit();gamePage(9,'')})
 await shot('hoopEntry');await hit('Başla')
 await p.waitForSelector('#court');await shot('basket')
 const c=await p.locator('#court').boundingBox(),x=c.x+c.width/2,bottom=c.y+c.height*462/540
 await p.mouse.move(x,bottom);await p.mouse.down();await p.mouse.move(x,bottom-c.height*158/540,{steps:6});await p.mouse.up()
 await p.waitForFunction(()=>$('score').textContent==='1 basket')
 await ev(()=>{closePage();memory()});await shot('memory')
 assert.equal(await p.locator('.count60').count(),1)
 await p.waitForFunction(()=>!pop.querySelector('.count60')&&$('status').textContent.startsWith('Tur'))
 const ladder=await ev(()=>{
  closePage();g.training60=[];g.records=games.map(()=>0)
  return games.map((_,n)=>{
   const base=maxPay(n)
   for(let i=0;i<10;i++){noteGame60(n,scoreLimit[n]);g.records[n]=scoreLimit[n]}
   const power=practice60(n),high=maxPay(n)
   noteGame60(n,0);noteGame60(n,0)
   const easy=practice60(n)
   const still=maxPay(n)
   noteGame60(n,scoreLimit[n]);noteGame60(n,scoreLimit[n])
   return [power.level,power.pace,power.bonus,easy.level,easy.pace,pace60(n),!base||high>base,high===still]
  })
 })
 assert.equal(ladder.length,10);ladder.forEach(vals=>assert.deepEqual(vals,[3,3,40,3,2,3,true,true]))
 await ev(()=>{commit();gamePage(9,'')});await shot('expert')
 // Advance the court frame loop on a known clock; capture the actual painted ellipse and aim for it.
 const moving=await ev(()=>{
  const raf=window.requestAnimationFrame,base=performance.now(),orig=CanvasRenderingContext2D.prototype.ellipse,now=performance.now.bind(performance)
  let t=0,frame,ring,guide
  performance.now=()=>base+t
  window.requestAnimationFrame=fn=>{frame=fn;return 5454654}
  CanvasRenderingContext2D.prototype.ellipse=function(a,b,w,h,...rest){
   if(w===27&&b===170)ring=a
   if(w===21&&b===170)guide=a
   return orig.call(this,a,b,w,h,...rest)
  }
  try{
   const tick=steps=>{for(let i=0;i<steps;i++)frame(base+(t+=25))}
   hoops();tick(1)
   const first=ring;tick(27);const second=ring
   const court=$('court'),r=court.getBoundingClientRect()
   court.setPointerCapture=()=>{}
   const pos=(a,b)=>({pointerId:2,clientX:r.left+a/360*r.width,clientY:r.top+b/540*r.height})
   const start=pos(180,462);court.onpointerdown(start);tick(1)
   const point=pos(180+(guide-180)/1.32,462-292/1.85)
   court.onpointermove(point);court.onpointerup(point);tick(44)
   return [Math.abs(first-second)>15,Number.isFinite(guide),$('score').textContent]
  }finally{
   closePage();window.requestAnimationFrame=raf;performance.now=now;CanvasRenderingContext2D.prototype.ellipse=orig
  }
 })
 assert.deepEqual(moving,[true,true,'1 basket'])
 for(let n=0;n<10;n++){
  await ev(j=>[coffee,memory,()=>arcade(2),()=>arcade(3),route,kitchen,beat,pigment,cashier,hoops][j](),n)
  await p.waitForSelector('#popup.playing')
  await ev(()=>closePage())
 }
 await ev(()=>{g.job=0;g.here=routesByJob[0];g.turn++;g.used=[];g.energy=100;commit();gamePage(0,'')})
 const total=await ev(()=>[g.money,maxPay(0)])
 await hit('Başla');await ev(()=>finish(0,8))
 assert.equal(await ev(()=>g.money),total[0]+total[1]);await shot('coffeeresult')
 await p.reload();await tap('.resume')
 assert.equal(await ev(()=>pace60(0)),3)
 assert.deepEqual(errors,[])
 console.log(engine,width,'OK')
 }catch(e){console.error((await p.locator('#pane').innerText().catch(()=>'' )).slice(0,450));await p.screenshot({path:engine+width+'error.png'});throw e}
 finally{await p.close()}
}
;(async()=>{for(const engine of [webkit,chromium]){
 const b=await engine.launch(launchOptions(engine))
 try{for(const [w,h] of process.argv.includes('--full')?[[390,844],[320,568],[430,932]]:[[390,844]])await run(b,engine.name(),w,h)}finally{await b.close()}
}})().catch(e=>{console.error(e);process.exitCode=1})
