// Run on an assembled page in a fresh, offline browser context, never the user's saves.
'use strict'
const path=require('node:path'),assert=require('node:assert/strict')
const {chromium,webkit}=require('playwright-core')
const launch=require('../next60/browser.cjs')
const app=process.argv[2]?path.resolve(process.argv[2]):path.resolve(__dirname,'Kismet.html')
async function inspect(browser,engine,width){
 const page=await browser.newPage({offline:true,isMobile:true,hasTouch:true,viewport:{width,height:width===320?568:844},reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(6000)
 const ev=(fn,arg)=>page.evaluate(fn,arg)
 const tap=sel=>page.locator(sel).first().tap()
 const shot=async name=>{
  const widthError=await ev(()=>Math.max(pop.scrollWidth-pop.clientWidth,...[...document.querySelectorAll('.training60, .training60 .between, .tipBox')].map(el=>el.scrollWidth-el.clientWidth)))
  assert.ok(widthError<=2,name+' overflow '+widthError)
  await page.screenshot({path:path.join(__dirname,engine+'-'+width+'-mastery-'+name+'.png')})
 }
 await page.goto(require('node:url').pathToFileURL(app).href)
 await tap('.newLife')
 await tap('.a18')
 for(let i=0;i<5;i++)await page.locator('.creator .btn').last().tap()
 const metrics=await ev(()=>{
  const check=(ok,why)=>{if(!ok)throw Error(why)}
  Object.assign(g,{event:null,used:[],training60:[],level:30,job:-1,strong:0,goalDone:true,money:100000,turn:24,xp:0})
  const rates=[0,12,25,40,45],counts={games:0,wins:0,payouts:0,legacy:0}
  for(let j=0;j<games.length;j++){
   counts.games++
   const cap=scoreLimit[j]
   for(let t=1;t<=78;t++){
    noteGame60(j,cap)
    g.records[j]=cap
    const expected=t>=75?4:t>=30?3:t>=12?2:t>=3?1:0
    const p=practice60(j)
    check(p.wins===t&&p.level===expected&&p.pace===Math.min(3,expected)&&p.bonus===rates[expected]&&p.xp===4*expected,'ladder '+j+' '+t)
    check(Number.isFinite(tempo60(j))&&!/undefined|NaN/.test(playGuide60(j)),'physics '+j)
    counts.wins++
    if(![1,3,12,30,75].includes(t))continue
    for(const strong of [0,3]){
     g.strong=strong
     for(const album of [false,true]){
      g.flags=album?['album']:[]
      for(let score=0;score<=cap;score++){
       const tips=j===5?plateTip*score:0
       const expectedCash=Math.floor((unitPay(j)*score+tips)*(strong===3?125:100)*(j===7&&album?125:100)*(100+rates[expected])/1000000)
       check(runPay(j,score,tips)===expectedCash,'payout '+j+' '+score)
       if(score===cap)check(maxPay(j)===expectedCash,'maximum '+j)
       counts.payouts++
      }
     }
    }
   }
   const before=maxPay(j)
   for(let k=0;k<6;k++)noteGame60(j,0)
   check(pace60(j)===0&&practice60(j).level===4&&maxPay(j)===before&&practice60(j).wins===78,'relief '+j)
   for(let k=0;k<6;k++)noteGame60(j,cap)
   check(pace60(j)===3&&practice60(j).level===4,'recovery '+j)
   for(const [wins,level] of [[0,0],[2,1],[4,1],[5,2],[9,2],[10,3],[24,3],[75,4]]){
    g.training60[j]={wins,pace:Math.min(level,3),streak:0}
    check(practice60(j).level===level,'old rank '+wins)
    noteGame60(j,0);noteGame60(j,0)
    check(practice60(j).wins===wins&&practice60(j).level===level,'old floor '+wins)
    counts.legacy++
   }
  }
  g.training60=[];g.flags=[];g.strong=0
  for(const [wins,level] of [[2,0],[11,1],[29,2],[74,3],[75,4]]){
   for(const score of [0,1,7]){
    g.training60[0]={wins,level61:level,pace:0}
    g.xp=0
    const was=g.money
    finish(0,score)
    check(g.money-was===Math.floor(390*score*(100+rates[level])/100),'paid prior bonus '+wins)
    check(g.xp===8+4*score+(score?level*4:0),'xp '+wins+' score '+score)
    check(practice60(0).wins===wins+Number(score>=3),'wins count')
    check(!!pop.querySelector('.unlock61')===(score>=3&&wins===74),'unlock effect')
   }
  }
  g.medals60={areas:[],grants:[],open:[]}
  g.training60=[{wins:29,level61:2,pace:2}]
  trackMedals60()
  check(!g.medals60.open.includes('pro'),'early Usta')
  noteGame60(0,8);trackMedals60()
  check(g.medals60.open.includes('pro'),'Usta unlocked')
  g.xp=0
  collect60(['pro'],6);collect60(['pro'],6)
  check(g.xp===25&&g.medals60.grants.filter(id=>id==='pro').length===1,'single badge payout')
  g.medals60={areas:[],grants:[],open:[]}
  g.training60=[{wins:10,pace:3}]
  trackMedals60()
  check(g.medals60.open.includes('pro'),'legacy Usta')
  noteGame60(0,0)
  commit()
  return counts
 })
 assert.deepEqual([metrics.games,metrics.wins,metrics.legacy],[10,780,80])
 await page.reload();await tap('.resume')
 assert.deepEqual(await ev(()=>[practice60(0).wins,practice60(0).level,practice60(0).pace]),[10,3,3])
 await ev(()=>gamePage(0,''))
 await shot('old')
 await tap('.brief .infoDot')
 assert.match(await page.locator('.tipBox').innerText(),/Çırak 3 · Kalfa 12 · Usta 30 · Efsane 75/)
 await shot('guide')
 await page.locator('.tipBox .btn').tap()
 await ev(()=>{g.training60[0]={wins:74,level61:3,pace:3};gamePage(0,'')})
 await shot('next')
 await ev(()=>finish(0,8))
 assert.equal(await page.locator('.unlock61').count(),1)
 await shot('unlocked')
 await page.reload();await tap('.resume')
 await ev(()=>gamePage(0,''))
 assert.match(await page.locator('.legend61').innerText(),/\+%45 kazanç · \+16 DP/)
 assert.doesNotMatch(await page.locator('.legend61').innerText(),/Kolaylaştırıldı/)
 await shot('legend')
 await ev(()=>{noteGame60(0,0);noteGame60(0,0);gamePage(0,'')})
 assert.match(await page.locator('.legend61').innerText(),/Kolaylaştırıldı/)
 await shot('ease')
 await ev(()=>{for(let n=0;n<games.length;n++)g.training60[n]={level61:4,pace:3,wins:75}})
 for(let n=0;n<10;n++){
  await ev(j=>[coffee,memory,()=>arcade(2),()=>arcade(3),route,kitchen,beat,pigment,cashier,hoops][j](),n)
  await page.waitForSelector('#popup.playing')
  await ev(()=>closePage())
 }
 assert.deepEqual(errors,[])
 await page.close()
 console.log(engine,width,metrics,'OK')
}
;(async()=>{
 for(const [engine,width] of [[webkit,390],[chromium,320]]){
  const browser=await engine.launch(launch(engine))
  try{await inspect(browser,engine.name(),width)}finally{await browser.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1})
