'use strict'
const assert=require('node:assert/strict'),path=require('node:path')
const {chromium,webkit}=require('playwright-core')
const launch=require('../next60/browser.cjs')
const app=process.argv[2]?path.resolve(process.argv[2]):path.join(__dirname,'Kismet.html')
async function test(engine,width){
 const b=await engine.launch(launch(engine))
 try{
 const p=await b.newPage({offline:true,isMobile:true,hasTouch:true,reducedMotion:'reduce',viewport:{width,height:width===320?568:844}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(8500)
 const ev=(f,arg)=>p.evaluate(f,arg)
 const tap=s=>p.locator(s).first().tap()
 const shot=async name=>{
  const overflow=await ev(()=>Math.max(0,...[...document.querySelectorAll('dialog[open],.metroAtlas,.tools62,.routeList62,#found62')].map(el=>el.scrollWidth-el.clientWidth)))
  assert.ok(overflow<3,name+' overflow '+overflow)
  await p.screenshot({path:path.join(__dirname,engine.name()+'-'+width+'-atlas-'+name+'.png')})
 }
 await p.goto(require('node:url').pathToFileURL(app).href)
 await tap('.newLife');await tap('.a18')
 for(let n=0;n<5;n++)await p.locator('.creator .btn').last().tap()
 const checked=await ev(()=>{
  Object.assign(g,{event:null,used:[],training60:[],level:8,job:-1,goalDone:true,money:100000,energy:100,turn:24,here:0,residence:0})
  const count={jobs:0,places:0}
  for(let j=-1;j<jobs.length;j++){
   g.job=j
   const all=city.flatMap((_,d)=>listAt62(d).map(x=>x.t))
   if(new Set(all).size!==all.length)throw Error('duplicate '+j+' '+all.filter((t,n)=>all.indexOf(t)!==n))
   if(j>=0&&!all.includes(acts[jobs[j].game]))throw Error('work '+j)
   count.jobs++
  }
  g.job=-1
  for(let d=0;d<city.length;d++){
   g.here=d
   const title=city[d][6]
   if(!listAt62(d).find(x=>x.t===title))throw Error(title)
   for(const [label,open,cats,names] of around(d)){
    open()
    if(!pop.querySelector('.pick,.panel,.btn'))throw Error('empty '+label)
    count.places++
   }
   g.used=['act:'+title+(Object.keys(city[d][9]).find(k=>k.startsWith('rel'))||'')]
   if(listAt62(d).find(x=>x.t===title))throw Error('repeat '+title)
   g.used=[]
  }
  g.here=0;g.job=0;g.training60[0]={wins:75,level61:4,pace:3};commit();closePage()
  return count
 })
 await shot('local')
 await tap('#nav [aria-label="Harita"]')
 assert.equal(await p.locator('[data-town]').count(),18)
 await shot('city')
 const overlap=await ev(()=>{
  const pins=[...document.querySelectorAll('[data-town]')],bad=[]
  pins.forEach((p,j)=>{
   const a=p.getBoundingClientRect()
   pins.slice(0,j).forEach(q=>{
    const b=q.getBoundingClientRect()
    if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)bad.push([p.textContent,q.textContent])
   })
  })
  return bad
 })
 assert.deepEqual(overlap,[])
 await tap('[data-town="4"]');await shot('quote')
 assert.match(await p.locator('#quote').innerText(),/Kütüphanede çalış/)
 await tap('.find62')
 await shot('search')
 await p.locator('#search62').fill('kosu')
 await tap('.result62:visible')
 await shot('route')
 const cost=await ev(()=>[...fareTo(8),g.energy,g.money])
 assert.match(await p.locator('#quote').innerText(),/Park koşusu/)
 await tap('.goQuote');await p.waitForSelector('#popup.venue')
 assert.deepEqual(await ev(()=>[g.here,g.energy,g.money]),[8,cost[2]-cost[0],cost[3]-cost[1]])
 assert.doesNotMatch(await p.locator('#pane').innerText(),/etkinliğine katıl/)
 await ev(()=>{g.here=0;mapFilter='';commit();closePage()})
 await tap('.marker[aria-label^="İş yerim"]')
 await shot('job')
 assert.equal(await p.locator('.pick .legend62').count(),1)
 await tap('.pick:has(.legend62)');await tap('#popup .btn.wide')
 await p.waitForSelector('.playing #title .legend62')
 await shot('legend')
 await ev(()=>finish(0,6))
 assert.ok(await ev(()=>once('shift')&&once('game0')&&!listAt62(0).some(x=>x.t===acts[0]||x.t==='Vardiyayı tamamla')))
 await ev(()=>{g.used=[];g.job=-1;g.here=10;g.bg=0;closePage();render()})
 const labels=()=>p.locator('#labels .marker').evaluateAll(all=>all.map(x=>x.getAttribute('aria-label')))
 const esenyurt=await labels()
 assert.match(esenyurt[0],/^Pazar/)
 await tap('.marker[aria-label^="Pazar"]');await tap('.pick');await tap('.btn.wide')
 assert.deepEqual(await labels(),esenyurt.slice(1))
 await ev(()=>{g.used=[];render()})
 assert.deepEqual(await labels(),esenyurt)
 const fare=await ev(()=>{
  Object.assign(g,{energy:100,money:-100,job:0,heart:75,here:2,used:[],busDue:0})
  const result=[transit(8).advanceFare]
  g.heart=74
  const walk=transit(8)
  cityMap();depart(8);closePage();cityMap()
  const work=transit(0)
  depart(0);closePage()
  result.push(walk.advanceFare,work.advanceFare,g.busDue,g.money,transit(8).advanceFare)
  commit()
  return result
 })
 assert.ok(fare[0]===0&&fare[1]>0&&fare[2]>0&&fare[3]===fare[1]+fare[2]&&fare[4]===-100&&fare[5]===0,'two separate advances '+fare)
 await p.reload();await tap('.resume')
 assert.equal(await ev(()=>g.busDue),fare[3])
 assert.deepEqual(errors,[])
 console.log(engine.name(),width,checked)
 }finally{await b.close()}
}
;(async()=>{for(const [engine,w] of [[chromium,320],[webkit,390]])await test(engine,w)})().catch(e=>{console.error(e);process.exitCode=1})
