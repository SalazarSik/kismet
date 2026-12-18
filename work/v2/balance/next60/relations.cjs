// Run with an assembled version as argv[2], or use an in-memory 5.9 regression fixture.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const url=f=>require('node:url').pathToFileURL(path.resolve(f)).href
const live=process.argv[2]?url(process.argv[2]):null
process.chdir(__dirname)
const launchOptions=require('./browser.cjs')
const {chromium,webkit}=require('playwright-core')
const read=f=>fs.readFileSync(f,'utf8')
const fixture='relations-tmp-'+process.pid+'.html'
if(!live){
 let src=read('../next59/Kismet.html')
 function part(first,last,f){
  const a=src.indexOf(first),b=src.indexOf(last,a)
  assert(a>0&&b>a)
  src=src.slice(0,a)+(f?read('../../'+f+'.js'):'')+'\n'+src.slice(b)
 }
 part('function meet(j){','function later(')
 part('const friendPool=','const categories=','circle')
 part('function numberContact(s)','function housingFee(j,d)','contacts')
 src=src.replace('g.married=false;g.partner=-1;','forgetCourt60(g.partner);g.married=false;g.partner=-1;')
 src=src.replace('</style>',()=>read('../../relations60.css')+'</style>').replace('init()\n</script>',()=>read('../../relations60.js')+'\ninit()\n</script>')
 fs.writeFileSync(fixture,src)
}
async function check(browser,engine,width){
 const p=await browser.newPage({offline:true,viewport:{width,height:width===320?568:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
 p.setDefaultTimeout(5500)
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)})
 const tap=s=>p.locator(s).first().tap()
 const click=t=>p.locator('#pane button').filter({hasText:t}).first().tap()
 const pageShot=async name=>{
  const file=engine+'-'+width+'-social-'+name+'.png'
  const over=await p.evaluate(()=>[pop.scrollWidth-pop.clientWidth,[...document.querySelectorAll('#pane button')].filter(el=>el.offsetWidth>0&&el.scrollWidth>el.clientWidth+2).map(el=>el.textContent)])
  if(engine==='webkit'&&width===390||width===320||over[0]>2||over[1].length>0)await p.screenshot({path:file})
  assert.ok(over[0]<3&&!over[1].length,file+' '+JSON.stringify(over))
 }
 const advance=()=>p.evaluate(()=>{g.turn++;g.used=[];g.energy=100;commit()})
 const peoplePage=()=>p.evaluate(()=>people())
 const open=j=>p.evaluate(n=>meet(n),j)
 const chooseDate=async()=>{
  await tap('.date60');await tap('.dateChoice60');await tap('#pane button.wide')
 }
 await p.goto(live||url(fixture))
 await p.getByRole('button',{name:'Yeni hayat'}).tap()
 await p.locator('.a18').tap()
 for(let j=0;j<5;j++)await p.locator('.creator .btn').last().tap()
 await p.evaluate(()=>{
  Object.assign(g,{event:null,turn:4,level:8,house:2,money:100000,energy:100})
  g.rel[1]=99;g.circle.names[0]='Yağmur';g.circle.names[1]='Öykü'
  g.circle.mother=61;g.circle.father=57;g.rel[0]=75;g.rel[5]=60
  g.matches=[{name:'İlke',area:4,born:3,face:randomPortrait(),bio:2}]
  g.rel.push(45);commit();people()
 })
 assert.equal(await p.locator('.kinGrid').getByText(/yaş|yıl|aydır/).count(),0)
 await pageShot('people')
 await tap('.contact60-1')
 await pageShot('friend')
 assert.match(await p.locator('.personHero').innerText(),/19 yaş/)
 assert.equal(await p.locator('.confess60').isDisabled(),true)
 await p.evaluate(()=>{g.energy=0;meet(1)})
 await tap('.date60')
 assert.equal(await p.locator('.dateChoice60:disabled').count(),3)
 await p.evaluate(()=>{g.energy=100;meet(1)})
 await chooseDate()
 await open(1)
 assert.equal(await p.locator('.date60').isDisabled(),true)
 assert.equal(await p.locator('.confess60').isDisabled(),true)
 assert.deepEqual(await p.evaluate(()=>[g.partner,visits60(1).length,rememberDate60(1,4)]),[-1,1,false])
 await p.reload()
 await p.evaluate(()=>openLife(1))
 assert.equal(await p.evaluate(()=>visits60(1).length),1)
 await advance()
 await p.evaluate(()=>{
  g.event='contact:1:'+phoneScenes.findIndex(row=>row[0]==='court')
  save();reply()
 })
 await click('Buluş · 2/3')
 assert.equal(await p.evaluate(()=>visits60(1).length),2)
 await open(1)
 assert.equal(await p.locator('.confess60').isDisabled(),true)
 await advance()
 await open(1)
 await tap('.date60')
 await pageShot('thirdDate')
 await tap('.dateChoice60')
 await tap('#pane button.wide')
 await p.evaluate(()=>{g.rel[1]=64;meet(1)})
 assert.equal(await p.locator('.confess60').isDisabled(),true)
 await p.evaluate(()=>{g.rel[1]=99;meet(1)})
 await tap('.confess60');await tap('#pane button.wide')
 assert.equal(await p.evaluate(()=>g.partner),1)
 await open(1)
 await pageShot('partner')
 await tap('.joint60')
 await pageShot('dreams')
 for(let t=0;t<3;t++){
  if(t){await advance();await open(1);await tap('.joint60')}
  await tap('.planChoice60');await tap('#pane button.wide')
  assert.deepEqual(await p.evaluate(()=>[plan60(0).step,!!jointLock60(1,0)]),[t+1,true])
 }
 await p.evaluate(()=>{Math.random=()=>.01;meet(1)})
 await click('Evlenme teklif et');await tap('#pane button.wide')
 assert.equal(await p.evaluate(()=>g.married),true)
 await open(1)
 await pageShot('spouse')
 await tap('.personHero .infoDot')
 assert.match(await p.locator('.tipBox').innerText(),/Çay bahçesi/)
 await p.locator('.tipBox .btn').tap()
 await click('Aileni büyüt');await tap('#pane button.wide')
 assert.equal(await p.evaluate(()=>g.child===g.turn),true)
 await open(4)
 assert.equal(await p.locator('.date60').count(),0)
 await click('Birlikte vakit geçir');await click('Masal uydur');await tap('#pane button.wide')
 await open(1)
 await click('Yolları ayır');await click('Ayrıl')
 assert.deepEqual(await p.evaluate(()=>[g.partner,visits60(1).length]),[-1,0])
 for(let t=0;t<3;t++){
  await advance()
  await open(6)
  if(!t)await pageShot('match')
  await chooseDate();await open(6)
  assert.equal(await p.locator('.confess60').isDisabled(),t<2)
 }
 await tap('.confess60');await tap('#pane button.wide')
 assert.equal(await p.evaluate(()=>g.partner),6)
 await peoplePage()
 await pageShot('family')
 assert.equal(await p.locator('.contact60-6').count(),1)
 await p.evaluate(()=>{g.used=[];g.rel[g.partner]=15;advance()})
 assert.deepEqual(await p.evaluate(()=>[g.partner,visits60(6).length]),[-1,0])
 await p.evaluate(()=>{g.event=null;g.energy=100;Math.random=()=>.1;commit();dating()})
 await click('Beğen')
 await click('Tanış')
 assert.equal(await p.locator('.confess60').isDisabled(),true)
 assert.equal(await p.evaluate(()=>g.matches.length),2)
 await chooseDate()
 assert.equal(await p.evaluate(()=>visits60(7).length),1)
 await p.evaluate(()=>{delete g.court60;g.married=true;g.partner=1;g.loyal=0;save();openLife(1);meet(1)})
 assert.equal(await p.locator('.date60').count(),0)
 await click('Eşinle konuş')
 assert.match(await p.locator('.personHero').innerText(),/Katkı/)
 assert.deepEqual(errors,[])
 console.log(engine,width,'OK')
 await p.close()
}
;(async()=>{
 try{
  for(const [name,b] of [['chromium',chromium],['webkit',webkit]]){
   const browser=await b.launch(launchOptions(b))
   try{await check(browser,name,name==='chromium'?320:390)}
   finally{await browser.close()}
  }
 }finally{if(!live)fs.unlinkSync(fixture)}
})().catch(e=>{console.error(e);process.exitCode=1})
