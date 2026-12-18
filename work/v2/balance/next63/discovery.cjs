// Offline end-to-end checks. Only the disposable browser context gets synthetic saves.
'use strict'
const assert=require('node:assert/strict')
const {join,resolve}=require('node:path')
const {pathToFileURL}=require('node:url')
const {chromium,webkit}=require('playwright-core')
const headless=require('../next60/browser.cjs')
const url=pathToFileURL(process.argv[2]?resolve(process.argv[2]):join(__dirname,'Kismet.html')).href

async function journey(engine,width,height){
 const browser=await engine.launch(headless(engine))
 try{
  const page=await browser.newPage({viewport:{width,height},offline:true,isMobile:true,hasTouch:true,reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',err=>errors.push(err.message))
  page.setDefaultTimeout(15000)
  const get=selector=>page.locator(selector)
  const hit=selector=>get(selector).tap()
  const run=(fn,param)=>page.evaluate(fn,param)
  const exit=()=>run(()=>closePage())
  const openMap=()=>hit('#nav [aria-label="Harita"]')
  const confirm='#popup.activity .btn.wide'
  const stats=()=>run(()=>[...stamps63()].sort((a,b)=>a-b))
  const saved=()=>run(()=>({stamps:stamps63(),rides:g.tickets63||0,level:g.level,xp:g.xp,money:g.money,energy:g.energy,job:g.job,house:g.house}))
  const reload=async()=>{
   const current=await saved()
   await page.reload()
   await hit('.resume')
   assert.deepEqual(await saved(),current,'changes on reload')
  }
  const snap=async tag=>{
   const issues=await run(()=>{
    const boxes=Array.from(pop.querySelectorAll('.tools62,.mapCaption,.metroAtlas,.goal63,.mapStamp63,.stampResult63,.goQuote,.route62'))
    return [pop,...boxes].filter(el=>el.scrollWidth>el.clientWidth+2).map(el=>el.className+' '+(el.scrollWidth-el.clientWidth)+'px')
   })
   assert.deepEqual(issues,[],tag+' horizontal overflow')
   await page.screenshot({path:join(__dirname,engine.name()+'-'+width+'-discover-'+tag+'.png')})
  }
  await page.goto(url)
  await hit('.newLife')
  await hit('.a18')
  for(let n=0;n<5;n++)await get('.creator .btn').last().tap()
  const areas=await run(()=>{
   Object.assign(g,{event:null,used:[],turn:8,here:2,residence:2,house:0,job:-1,bg:0,study:0,
    level:30,xp:0,goalDone:true,strong:0,energy:100,money:100000,vehicle:-1,cardTier:0})
   commit();closePage()
   return city.map(([district,,,,,label,activity])=>({district,label,activity}))
  })
  assert.equal(areas.length,18)
  assert.deepEqual(await stats(),[])
  // A pre-6.3 save may show every district visited, with proof of an old activity.
  // Existing medals and project eligibility stay intact. No free stamps or tickets.
  await run(()=>{
   const old=structuredClone(g)
   delete old.stamps63;delete old.tickets63
   old.medals60.areas=city.map((_,n)=>n)
   old.used=['act:'+city[11][6]]
   old.log.unshift([date(),age(),city[11][8]])
   localStorage.setItem(keyFor(activeSlot),JSON.stringify(old))
  })
  await page.reload();await hit('.resume')
  assert.deepEqual(await run(()=>[stamps63(),g.tickets63||0,g.medals60.areas.length,flag(preparationKey(11))]),[[],0,18,true])
  const upgrades=await run(()=>{
   const sample=(stamps63,tickets63)=>{
    const s=upgrade({...structuredClone(g),stamps63,tickets63})
    return [s.stamps63,s.tickets63]
   }
   return [sample([0,-1,0,'5',2,18,2.2],80),sample([8,7,4],100),sample([0,1,2],-1),sample(null,3)]
  })
  assert.deepEqual(upgrades,[[[0,2],0],[[8,7,4],3],[[0,1,2],0],[[],0]])
  await run(()=>{g.used=[];commit();market(3,false,0)})
  await get('.estate').filter({hasText:'Paylaşımlı daire'}).tap()
  await hit(confirm)
  assert.deepEqual(await run(()=>[g.residence,g.here,stamps63()]),[0,0,[]])
  await exit()

  // A hometown option at the same venue is not the signature activity.
  assert.equal(await get('#labels .stampPin63').count(),1)
  await snap('neighborhood')
  await get('#filterBar button').filter({hasText:'Mahallem'}).tap()
  assert.equal(await get('#labels .stampPin63').count(),0)
  await hit('#labels .marker[aria-label^="Bahariye"]')
  assert.doesNotMatch(await get('#popup').innerText(),/Sokak sahnesi/)
  await get('.venue .pick').filter({hasText:'Mahalle sineması'}).tap()
  await hit(confirm)
  assert.deepEqual(await stats(),[])
  await exit()
  await get('#filterBar .active').tap()
  await hit('#labels .marker[aria-label^="Bahariye"]')
  await get('.venue .pick').filter({hasText:'Sokak sahnesi'}).tap()
  assert.equal(await get('.activity .stampTag63').count(),1)
  await exit()
  assert.deepEqual(await stats(),[],'opening preview awarded a stamp')
  await run(()=>{g.energy=0;render()})
  await hit('#labels .marker[aria-label^="Bahariye"]')
  await get('.venue .pick').filter({hasText:'Sokak sahnesi'}).tap()
  assert.ok(await get(confirm).isDisabled(),'zero energy action')
  await exit()
  assert.deepEqual(await stats(),[])

  // Check atlas hit targets with both home and job shortcuts present.
  await run(()=>{Object.assign(g,{energy:100,job:0});commit()})
  await openMap()
  await snap('atlas')
  assert.equal(await get('button[data-town]').count(),18)
  const unreachable=await run(()=>Array.from(pop.querySelectorAll('[data-town]')).flatMap(el=>{
   const {x,y,width,height}=el.getBoundingClientRect()
   const target=document.elementFromPoint(x+width/2,y+height/2)
   return el.contains(target)?[]:[el.innerText]
  }))
  assert.deepEqual(unreachable,[],'unreachable town pins')
  await hit('.passport63')
  assert.equal(await get('.mapStamp63[data-district]').count(),18)
  assert.equal(await get('.mapStamp63.earned63').count(),0)
  assert.equal(await get('.goal63').count(),4)
  await snap('start')
  await hit('.passHeader63 .infoDot')
  assert.match(await get('dialog.tipBox').innerText(),/100 DP/)
  await hit('dialog.tipBox .btn.wide')
  await hit('.mapStamp63[data-district="14"]')
  assert.ok((await get('#quote').innerText()).includes(areas[14].activity))
  await snap('destination')
  await hit('.goQuote')
  await page.waitForSelector('#popup.venue')
  assert.deepEqual(await run(()=>[g.here,stamps63()]),[14,[]],'transit')
  assert.ok(await get('#popup .pick').count()>=2,'basketball branch')
  await get('.venue .pick').filter({hasText:areas[14].activity}).tap()
  await snap('preview')
  await hit(confirm)
  await snap('first')
  assert.equal(await get('.stampResult63').count(),1)
  await hit('.stampResult63')
  assert.ok(await get('[data-district="14"]').isDisabled(),'same season tile should be inactive')
  assert.deepEqual(await stats(),[14])
  await exit()
  await reload()
  await run(()=>{g.energy=100;g.job=-1;commit()})

  // Finder route must open the exact venue even when a category is selected.
  await get('#filterBar button').filter({hasText:'Eğitim'}).tap()
  await openMap()
  await hit('.find62')
  await get('#search62').fill('ustalik atolyesi')
  await hit('.result62:visible')
  await hit('.goQuote')
  await page.waitForSelector('#popup.venue')
  assert.deepEqual(await run(()=>[g.here,stamps63()]),[5,[14]])
  await get('.venue .pick').filter({hasText:areas[5].activity}).tap()
  await hit(confirm)
  assert.deepEqual(await stats(),[5,14])
  assert.ok(await run(()=>flag(preparationKey(5))))
  await exit()
  await run(()=>filterBy(''))
  await openMap()
  await hit('[data-town="0"]')
  await hit('.goQuote')
  await page.waitForSelector('#popup[open]',{state:'detached'})
  await hit('#labels .marker[aria-label^="Bahariye"]')
  await get('.venue .pick').filter({hasText:areas[0].activity}).tap()
  const before=await saved()
  await hit(confirm)
  assert.equal((await saved()).xp-before.xp,45,'3rd stamp XP')
  assert.equal((await saved()).rides,3)
  await snap('tickets')
  await exit()
  await reload()

  // No ticket is spent by viewing quotes, blocked departures or free travel.
  const covered=await run(()=>{
   const out=[]
   const loop=()=>{
    const cash=g.money,query=transit(2)
    cityMap();depart(2);closePage();cityMap();depart(0);closePage()
    out.push([g.here,g.tickets63,g.money-cash,query.bill,!!query.ticket63])
    g.energy=100
   }
   g.energy=0;depart(2);g.energy=100
   used('pass');loop();g.used=g.used.filter(k=>k!=='pass')
   g.job=3;loop();g.job=-1
   const turn=g.turn;g.turn=4*(65-18);loop();g.turn=turn
   cityMap();selectTown(1);selectTown(2);closePage();commit()
   return out
  })
  assert.deepEqual(covered,Array.from({length:3},()=>[0,3,0,0,false]))
  await hit('#labels .marker[aria-label^="İskele"]')
  await get('.venue .pick').filter({hasText:'Vapurla karşıya geç'}).tap()
  assert.match(await get('#popup').innerText(),/Keşif bileti/)
  const boarding=await saved()
  await hit(confirm)
  await page.waitForSelector('#popup[open]',{state:'detached'})
  assert.deepEqual(await run(()=>[g.here,g.tickets63,g.money,g.energy,stamps63().length]),[1,2,boarding.money,boarding.energy-5,3])

  // The remainder runs via real DOM handlers. Skip animations by closing transit.
  // Simulate a season boundary every three towns. Never call the award function directly.
  const route=[1,2,3,4,6,7,8,9,10,11,12,13,15,16,17]
  for(const [offset,d] of route.entries()){
   const count=offset+4
   const state=await run(d=>{
    const click=(selector,label='')=>{
     const el=Array.from(document.querySelectorAll(selector)).find(x=>!x.disabled&&x.innerText.includes(label))
     if(!el)throw Error('missing '+selector+' '+label+' in '+town(d))
     el.click()
     return el
    }
    const [,,,,,place,title]=city[d]
    const old=stamps63().length
    if(old%3===0){g.turn++;g.used=[];commit()}
    g.energy=100
    if(d!==g.here){
     const {bill,en,ticket63}=transit(d),previous=g.money,rides=g.tickets63
     click('#nav [aria-label="Harita"]')
     click('[data-town="'+d+'"]')
     if(!$('quote').innerText.includes(title))throw Error('not in atlas '+title)
     const departBtn=click('#quote .goQuote')
     departBtn.click()
     if(g.here!==d||g.money!==previous-bill||g.energy!==100-en||g.tickets63!==rides-Number(!!ticket63))throw Error('fare settlement '+town(d))
     closePage()
    }
    if(stamps63().length!==old)throw Error('stamp from transit')
    if(!document.querySelector('#labels .stampPin63'))throw Error('missing local stamp marker '+title)
    const xp=()=>300*(g.level-30)+g.xp
    const prior=xp()
    click('#labels .marker',place)
    click('#popup.venue .pick',title)
    if(stamps63().length!==old)throw Error('stamp from preview')
    const button=pop.querySelector('.btn.wide')
    const stale=ui[button.dataset.f]
    button.click();button.click();stale()
    if(!pop.querySelector('.stampResult63'))throw Error('missing result '+title)
    const target=g.here===1?0:1,t=transit(target),ship=transit(target,true)
    return {
     stamps:stamps63().length,has:stamps63().includes(d),xp:xp()-prior,tickets:g.tickets63,
     stillHere:listAt62(d).some(row=>row.t===title),log:g.log[0][2],
     fare:ship.bill,saved:ship.saved63,energy:ship.en,reduction:t.energySaved63
    }
   },d)
   assert.ok(state.has&&state.stamps===count&&!state.stillHere,areas[d].activity+' stamp')
   assert.ok(state.log.includes(areas[d].district+' damgası'),state.log)
   assert.equal(state.xp,count===18?120:20,'first reward '+count)
   assert.equal(state.tickets,Math.max(0,6-count),'remaining tickets '+count)
   assert.equal(state.reduction,count>=18?2:count>=6?1:0,'travel energy '+count)
   assert.equal(state.energy,5-state.reduction,'ferry energy '+count)
   assert.equal(state.fare,state.tickets?0:count>=12?64:85,'single fare '+count)
   assert.equal(state.saved,85-state.fare,'fare reduction '+count)
   if([6,12,18].includes(count))await snap('reward-'+count)
   await exit()
   if(count===12){
    await openMap();await hit('.passport63')
    assert.equal(await get('.earned63.mapStamp63').count(),count)
    await snap('progress')
    await exit()
    await reload()
   }
  }
  assert.deepEqual(await stats(),areas.map((a,d)=>d))
  assert.ok(await run(()=>flag(preparationKey(11))&&flag(preparationKey(5))))
  await reload()
  await openMap()
  await snap('completed-atlas')
  await hit('.passport63')
  assert.equal(await get('.earned63.mapStamp63').count(),18)
  assert.equal(await get('.goal63.earned63').count(),4)
  await snap('complete')
  await hit('.book63 [aria-label="Geri"]')
  await hit('.tools62 .cardLink')
  await get('#popup .pick').filter({hasText:'İstanbul defteri'}).tap()
  assert.equal(await get('.mapStamp63').count(),18)
  await exit()

  // Cooldown expired. Replaying even the final activity must pay ordinary XP only.
  await run(()=>{g.turn++;g.used=[];g.energy=100;commit()})
  const again=await saved()
  assert.equal(await get('#labels .stampPin63').count(),0)
  await hit('#labels .marker[aria-label^="Aydos"]')
  await get('.venue .pick').filter({hasText:areas[17].activity}).tap()
  assert.equal(await get('.activity .stampTag63').count(),0)
  await hit(confirm)
  assert.equal(await get('.stampResult63').count(),0)
  const after=await saved()
  assert.equal((after.level-again.level)*300+after.xp-again.xp,15)
  assert.deepEqual(after.stamps,again.stamps)
  assert.equal(after.rides,0)
  await exit()
  await reload()

  // Membership, commuting, credit-card and low-balance paths stay separate.
  const fares=await run(()=>{
   g.vehicle=21;g.here=7
   const low=transit(2)
   g.vehicle=-1;g.here=2;g.job=0;g.money=-50;g.heart=60
   const normalMonthly=commuting(0,2)
   const walk=transit(8)
   cityMap();depart(8);closePage()
   const work=transit(0)
   cityMap();depart(0);closePage()
   const due=g.busDue
   const advances=[transit(8).advanceFare,transit(0).advanceFare]
   g.cardTier=4;g.study=1
   const stacked=transit(1)
   g.cardTier=0;g.study=0
   return {floor:low.en,monthly:normalMonthly,walk:walk.advanceFare,work:work.advanceFare,
    due,advances,stacked:stacked.bill,cash:g.money}
  })
  assert.deepEqual(fares,{floor:2,monthly:1050,walk:49,work:94,due:143,advances:[0,0],stacked:29,cash:-50})
  assert.deepEqual(errors,[])
  console.log(engine.name(),width,'18/18, milestones, repeats, saves, passes, advances OK')
 }finally{await browser.close()}
}
;(async()=>{
 for(const screen of [[webkit,390,844],[chromium,320,568]])await journey(...screen)
})().catch(err=>{console.error(err);process.exitCode=1})
