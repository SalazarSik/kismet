// Check navigation in isolated offline contexts. Only detail panels carry counters.
'use strict'
const path=require('node:path'),assert=require('node:assert/strict')
const {webkit,chromium}=require('playwright-core')
const launch=require('../next60/browser.cjs')
const url=require('node:url').pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,'Kismet.html'))).href
async function menuCheck(engine,width,height){
 const browser=await engine.launch(launch(engine))
 try{
  const page=await browser.newPage({offline:true,isMobile:true,hasTouch:true,viewport:{width,height},reducedMotion:'reduce'})
  const errors=[]
  page.setDefaultTimeout(6000)
  page.on('pageerror',err=>errors.push(err.message))
  await page.goto(url)
  const ev=(f,arg)=>page.evaluate(f,arg)
  const tap=sel=>page.locator(sel).first().tap()
  const text=selector=>page.locator(selector).first().innerText()
  const shot=name=>page.screenshot({path:path.join(__dirname,'menu66-'+width+'-'+name+'.png'),animations:'disabled'})
  assert.equal((await text('.library')).trim(),'Kayıtlarım')
  const glyph=async sel=>page.locator(sel).first().evaluate(s=>s.innerHTML)
  const iconMarkup=k=>ev(key=>{const node=document.createElement('div');node.innerHTML=i(key);return node.firstElementChild.innerHTML},k)
  const bag=await glyph('.shopEntry58>svg')
  assert.ok(bag&&bag===await iconMarkup('store67'))
  await shot('start')
  await tap('.shopEntry58')
  assert.equal(await glyph('.bar58>svg'),bag)
  assert.equal(await glyph('.main58 svg'),await iconMarkup('chest67'))
  await shot('plus')
  await tap('.badge58')
  assert.equal(await glyph('.pedestal58>svg'),bag)
  await tap('.purchase58 .exit58')
  await tap('.hero58')
  assert.equal(await glyph('.pedestal58 svg'),await iconMarkup('chest67'))
  await tap('.purchase58 .exit58')
  await tap('.dots58 button:nth-child(2)')
  assert.equal(await glyph('.main58 svg'),await iconMarkup('gift67'))
  await shot('starter')
  await tap('.tabs58 button:nth-child(2)')
  await shot('products')
  await tap('.item58-dynasty')
  assert.equal(await glyph('.pedestal58 svg'),await iconMarkup('crown67'))
  await shot('dynasty')
  await ev(()=>{closePage()})
  await tap('.newLife');await tap('.a18')
  for(let j=0;j<5;j++)await page.locator('.creator .btn').last().tap()
  await ev(()=>{
   sound=false
   Object.assign(g,{event:null,points:1,turn:22,used:[],level:8,money:2200000,here:0,job:0,partner:1,married:true,spouseWork:2,loyal:4,heart:80,energy:60,skill:60,goalDone:false})
   closePage();commit();character()
  })
  const fits=async name=>assert.deepEqual(await ev(()=>{
   const overflow=[...pop.querySelectorAll('button:not(.hero58),summary,.pitch58,.copy58,.ribbon58,.cost58')].filter(b=>b.clientWidth&&b.scrollWidth>b.clientWidth+2).map(b=>b.textContent)
   if(pop.scrollWidth>pop.clientWidth+1)overflow.push('sheet')
   return overflow
  }),[],name)
  const labels='.profileLinks .pick'
  assert.deepEqual((await page.locator(labels).allTextContents()).map(t=>t.trim()),['Başarımlar','Mağaza','Projelerim'])
  assert.equal(await page.locator('.profileLinks .pick:first-child .noticeDot66').count(),1)
  assert.equal(await page.locator('.profileLinks .pick:nth-child(2) .noticeDot66').count(),1)
  assert.equal(await page.locator('.profilePage .subTabs .noticeDot66').count(),1)
  assert.equal(await page.locator('.profileLinks small,.profilePage .peek summary small').count(),0)
  assert.equal(await glyph('.profileLinks .pick:nth-child(2)>svg'),bag)
  await fits('profile');await shot('profile')
  await tap(labels)
  assert.match(await text('.vault60'),/\d+\s*\/\s*\d+/)
  await tap('.vault60 .get60')
  await ev(()=>{for(let i=0;i<4&&available60().length;i++)collect60(available60().map(r=>r[0]),0);character()})
  assert.equal(await page.locator('.profileLinks .pick:first-child .noticeDot66').count(),0)
  await ev(()=>{claim58('gift');character()})
  assert.equal(await page.locator('.profileLinks .noticeDot66').count(),0)
  await tap('.profilePage .subTabs button:nth-child(2)')
  for(let n=0;n<10&&await ev(()=>g.points);n++)await tap('.profilePage button[aria-label$="artır"]:enabled')
  assert.equal(await page.locator('.profilePage .subTabs .noticeDot66').count(),0)
  assert.equal(await page.locator('#nav.medalReady60').count(),0)
  await page.reload();await tap('.resume')
  await ev(()=>character())
  assert.equal(await page.locator('.profilePage .noticeDot66').count(),0)
  const pages=['assets','settings','wallet','career','people','season','goal','market','projects','school','bank','store']
  for(const name of pages){
   await ev(n=>{
    closePage()
    const handlers={assets:()=>character(2),settings,wallet,career:openCareers,people,season:nextPage,goal:roadmap,market:()=>market(),projects:myProjects,
     school:()=>{g.here=4;campus()},bank,store:()=>demoShelf()}
    handlers[n]()
   },name)
   if(name==='settings')assert.equal(await glyph('.settings66 .stack>.pick:first-child>svg:first-child'),bag)
   if(name==='store'){
    await shot('store')
    assert.equal(await glyph('.bar58>svg'),bag)
    const audit=await ev(()=>{
     const seen=new Set()
     for(const tab of [0,1,2]){
      demoShelf(tab)
      for(const node of pop.querySelectorAll('.sprite58')){
       const svg=node.querySelector('svg')
       if(!svg||!svg.childElementCount||getComputedStyle(node).backgroundImage!=='none'||svg.getBoundingClientRect().width<20)throw Error('invalid product icon')
       seen.add(svg.innerHTML)
      }
     }
     return [seen.size,productArt67.length,productArt67.every(k=>!!art[k])]
    })
    assert.deepEqual(audit,[10,10,true])
   }
   await fits(name)
   if(['career','settings','assets','people','wallet'].includes(name))await shot(name)
   if(name==='settings')assert.equal(await page.locator('#popup .stack>.pick small,.settings66 summary small').count(),0)
   if(name==='season')assert.match(await text('.shiftWarn'),/Maaş/i)
  }
  await ev(()=>{closePage();g.energy=10;bag58.gift=0;bag58.boost=0;nextPage()})
  assert.equal(await page.locator('.turnSheet .pick.notice66 .noticeDot66').count(),1)
  await ev(()=>{
   closePage()
   g.points=1
   g.seen=['keep']
   g.energy=100;g.xp=0
   result('Deneme','İlk sonuç',{},0)
   if(!pop.querySelector('.peek .noticeDot66')||pop.innerText.includes('Beceri puanı dağıt'))throw Error('repeated reminder')
   pop.querySelector('.peek summary').click()
   if(!pop.querySelector('.peekBody b'))throw Error('missing unlocks')
   result('Deneme','Yeni seviye',{},xpNeed())
   if(!pop.innerText.includes('Beceri puanı dağıt'))throw Error('missing new skill')
  })
  await ev(()=>{closePage();showHome()})
  await tap('.library')
  assert.match(await text('#title'),/1\s*\/\s*5/)
  assert.deepEqual(errors,[])
  console.log(engine.name(),width,'menu labels, dots, rewards, reload, skill points, gift, compact layouts, detail counts OK')
 }finally{await browser.close()}
}
;(async()=>{await menuCheck(webkit,390,844);await menuCheck(chromium,320,568)})().catch(e=>{console.error(e);process.exitCode=1})
