// Offline, disposable browser saves. Use real map/preview callbacks and pointer events.
'use strict'
const assert=require('node:assert/strict'),path=require('node:path')
const {chromium,webkit}=require('playwright-core')
const launch=require('../next60/browser.cjs')
const url=require('node:url').pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,'Kismet.html'))).href
async function inspect(engine,width,height){
 const browser=await engine.launch(launch(engine))
 try{
  const page=await browser.newPage({viewport:{width,height},offline:true,isMobile:true,hasTouch:true,reducedMotion:'reduce'})
  page.setDefaultTimeout(8500)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const ev=(fn,arg)=>page.evaluate(fn,arg)
  const tap=selector=>page.locator(selector).first().tap()
  const pin='[data-site="pitch"]'
  const shot=async name=>{
   const overflow=await ev(()=>Math.max(0,...[pop,...pop.querySelectorAll('#pane,.pitchHud64')].map(el=>Math.max(el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight))))
   assert.ok(overflow<=2,name+' overflow '+overflow)
   await page.screenshot({path:path.join(__dirname,engine.name()+'-'+width+'-pitch-'+name+'.png')})
  }
  const open=async()=>{
   await tap(pin)
   await page.locator('#pane .pick').filter({hasText:'Halı saha maçı'}).tap()
   assert.equal(await ev(()=>g.energy),100)
   if(width===390)await shot('preview')
   await tap('#popup.activity .btn.wide')
   await page.waitForSelector('#pitchGoal64')
   assert.deepEqual(await ev(()=>[g.energy,g.money,once('local64:pitch'),document.querySelectorAll('[data-site="pitch"]').length]),[86,100000,true,0])
  }
  const canvas=()=>page.locator('#pitchField64').boundingBox()
  const phase=()=>ev(()=>$('pitchHint64')?.dataset.state||'end')
  const tick=ms=>ev(ms=>{for(;ms>0;ms-=10)if(window.nextPitchFrame(Math.min(ms,10)/1000))break},ms)
  const meter=()=>page.locator('#pitchPower64').getAttribute('aria-valuenow').then(Number)
  const aim=async(u,power,hold=false)=>{
   const box=await page.locator('#pitchGoal64').boundingBox(),field=await canvas()
   assert.ok(box.width>=80&&box.height>=80&&box.y+box.height<height)
   const sx=box.x+box.width/2,sy=box.y+box.height/2
   const gw=Math.min(field.width*.825,field.height*.96)
   await page.mouse.move(sx,sy)
   await page.mouse.down()
   await page.mouse.move(sx+(u-.5)*gw*.76,sy-power*Math.min(280,field.height*.4),{steps:4})
   if(!hold)await page.mouse.up()
  }
  await page.goto(url)
  await tap('.newLife');await tap('.a18')
  for(let k=0;k<5;k++)await page.locator('.creator .btn').last().tap()
  const control=()=>ev(()=>{
   sound=false
   // Control only frame time. The production draw, touch, pause and score code still runs.
   window.realPitchLoop=frameLoop
   frameLoop=(fn,off)=>{window.nextPitchFrame=fn;stopGame=off}
  })
  const prepare=async(wins)=>{
   await ev(wins=>{
    Object.assign(g,{event:null,used:[],turn:8,job:-1,vehicle:-1,here:9,residence:0,house:0,study:0,bg:0,
     energy:100,money:100000,mood:54,heart:61,skill:75,level:18,xp:0,strong:wins===12?4:1,weak:3,goalDone:true,cardTier:0})
    if(wins)g.pitch64=wins
    else delete g.pitch64
    mapFilter='';commit();closePage()
   },wins)
   assert.equal(await page.locator(pin).count(),1)
  }
  for(const [wins,sequence,tier] of [[0,'101',0],[2,'000',1],[6,'100',2],[12,'111',3]]){
   if(!await ev(()=>!!window.realPitchLoop))await control()
   await prepare(wins)
   const history=await ev(()=>JSON.stringify([g.training60,g.records]))
   await open()
   assert.equal(await ev(()=>pitchLevel64()),tier)
   if(!wins){
    await shot('start')
    const f=await canvas()
    await page.touchscreen.tap(width*.5,f.y+f.height*.46)
    await tap('#pitchGoal64')
    await aim(.5,.03)
    assert.equal(await phase(),'aim')
    assert.equal(await meter(),0)
    await ev(()=>$('pitchGoal64').addEventListener('pointerdown',e=>window.heldPointer=e.pointerId,{once:true}))
    await aim(.16,.49,true)
    await tick(25)
    assert.equal(await phase(),'drag')
    assert.ok(Math.abs(await meter()-49)<=1)
    await ev(()=>{const b=$('pitchGoal64');b.dispatchEvent(new PointerEvent('pointercancel',{pointerId:window.heldPointer}))})
    await page.mouse.up()
    assert.equal(await phase(),'aim')
    assert.equal(await meter(),0)
    await tap('#pitchPause64')
    await tick(500)
    assert.equal(await phase(),'aim')
    await shot('pause')
    await tap('#pitchResume64')
   }
   for(let k=0;k<3;k++){
    // Aim inside the predicted keeper position for a save or into open space for a goal.
    const age=(k+1)*.168+(wins?0:.025)
    const center=.5+.342*Math.sin(age*[1.83,2.24,2.72,3.1][tier]+.68+2.16*k+.45*Math.sin(age*1.71))
    const scored=sequence[k]==='1'
    const corner=center<.5?.86:.14
    if(!wins&&!k){
     await aim(corner,.66,true)
     assert.equal(await phase(),'drag');assert.ok(Math.abs(await meter()-66)<=1)
     await tick(15);await shot('aim')
     await page.mouse.up()
    }else await aim(scored?corner:center,.66)
    assert.equal(await phase(),'kick')
    if(!wins&&!k){
     await aim(.5,.96)
     assert.ok(Math.abs(await meter()-66)<=1)
     await tick(170)
     await shot('kick')
     await ev(()=>{
      Object.defineProperty(document,'hidden',{value:true,configurable:true})
      document.dispatchEvent(new Event('visibilitychange'))
      delete document.hidden
      document.dispatchEvent(new Event('visibilitychange'))
     })
     assert.ok(await page.locator('#pitchShade64').isVisible())
     await tick(1500)
     assert.equal(await phase(),'kick')
     await tap('#pitchResume64')
     await tick(330)
    }else await tick(500)
    assert.equal(await phase(),scored?'goal':'save')
    if(!wins&&k<2)await shot(scored?'goal':'save')
    await tick(800)
    assert.equal(await phase(),k<2?'aim':'end')
   }
   const goals=sequence.split('1').length-1
   assert.deepEqual(await ev(()=>[pitchWins64(),g.energy,g.money,g.heart,g.mood,g.xp,JSON.stringify([g.training60,g.records])]),
    [wins+Number(goals>=2),86,100000,63+goals,56+2*goals+(goals>=2?2:0),8+3*goals+(wins===12?3:0),history])
   const msg=await page.locator('#popup').innerText()
   assert.ok(msg.includes('Halı saha maçı')&&msg.includes(goals+'/3 gol'),msg)
   if(!wins){
    await shot('result')
    await page.reload();await tap('.resume')
    assert.deepEqual(await ev(()=>[g.pitch64,once('local64:pitch'),listAt62(9).some(t=>t.t==='Halı saha maçı')]),[1,true,false])
    assert.equal(await ev(()=>{advance();return listAt62(9).filter(t=>t.t==='Halı saha maçı').length}),1)
   }
  }
  // Missing the target is distinct from a save. Test forward drag and aim independently.
  await prepare(1);await open()
  for(const [n,[u,power,expect]] of [[.78,.22,'short'],[.78,.96,'high'],[1.09,.63,'wide']].entries()){
   await aim(u,power)
   assert.equal(await phase(),'kick')
   await tick(650);assert.equal(await phase(),expect)
   assert.ok(Math.abs(await meter()-power*100)<=1)
   if(n===1)await shot('high')
   await tick(850)
  }
  assert.equal(await phase(),'end')
  assert.equal(await ev(()=>g.pitch64),1)
  await prepare(1);await open()
  await aim(.015,.66);await tick(600);assert.equal(await phase(),'post')
  await tick(720)
  await page.focus('#pitchGoal64');await page.keyboard.press('ArrowRight')
  assert.equal(await phase(),'drag')
  await page.keyboard.press('ArrowUp');assert.equal(await meter(),64)
  await page.keyboard.press('Enter');assert.equal(await phase(),'kick')
  await tick(1300);assert.equal(await phase(),'aim')
  if(engine===chromium){
   // Real touchscreen gesture, including pointer capture outside the initial ball.
   const cdp=await page.context().newCDPSession(page)
   const {x,y,width:w,height:h}=await page.locator('#pitchGoal64').boundingBox()
   const touch=async(type,dx=0,dy=0)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+w/2+dx,y:y+h/2+dy}]})
   await touch('touchStart');await touch('touchMove',-32,-47)
   await page.waitForFunction(()=>$('pitchHint64').dataset.state==='drag')
   await touch('touchEnd')
   assert.equal(await phase(),'kick')
   await cdp.detach()
  }
  // Reload mid-match, then try a new round using the real animation clock.
  await page.reload();await tap('.resume')
  assert.deepEqual(await ev(()=>[g.energy,once('local64:pitch')]),[86,true])
  await prepare(1)
  await open()
  await aim(.85,.72)
  await page.waitForFunction(()=>$('pitchShot64')?.textContent==='Şut 2/3')
  await page.locator('#pane .head .plain').last().tap()
  assert.deepEqual(await ev(()=>[pitchWins64(),g.energy,g.xp,g.mood,g.heart,once('local64:pitch'),!!stopGame]),[1,86,0,54,61,true,false])
  assert.deepEqual(errors,[])
  console.log(engine.name(),width,height,'drag, power, 4 misses, 4 tiers, 0–3 goals, pause, reload, exit OK')
 }finally{await browser.close()}
}
;(async()=>{
 await inspect(chromium,320,568)
 await inspect(webkit,390,844)
 await inspect(chromium,700,330)
})().catch(e=>{console.error(e);process.exitCode=1})
