// Exercise the production story pools and save migrations in an offline, isolated browser.
'use strict'
const path=require('node:path'),assert=require('node:assert/strict')
const {webkit}=require('playwright-core')
const launch=require('../next60/browser.cjs')
const url=require('node:url').pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,'Kismet.html'))).href
async function run(){
 const browser=await webkit.launch(launch(webkit))
 try{
  const page=await browser.newPage({offline:true,isMobile:true,hasTouch:true,viewport:{width:390,height:844},reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(url)
  await page.locator('.newLife').tap();await page.locator('.a18').tap()
  for(let j=0;j<5;j++)await page.locator('.creator .btn').last().tap()
  const report=await page.evaluate(()=>{
   sound=false
   const check=(ok,msg)=>{if(!ok)throw Error(msg)}
   const entries=localScenes64.flat().filter(s=>s.id!=='pitch')
   const base=structuredClone(g)
   delete base.tales65
   g=upgrade(base)
   check(!Object.keys(g.tales65).length,'old save')
   const counts=Object.entries(taleCounts65).filter(([key])=>key.startsWith('city')||entries.some(s=>s.id===key))
   check(counts.length===entries.length+city.length,'missing story pool')
   const names=new Set(),questions=new Set()
   for(g.turn=0;g.turn<4;g.turn++){
    const story=contactStory('contact:1:2')
    questions.add(story.text)
    check(story.choices.length===3&&story.choices.every(c=>c.label&&c.msg),'missing interview')
    rememberTale65(story.tale65)
   }
   check(questions.size===4,'same interview')
   let episodes=0,results=0,visits=0
   for(const [key,n] of counts){
    const local=entries.find(s=>s.id===key),d=local?-1:Number(key.slice(4))
    check(n>=5&&Number.isInteger(n),key+' pool short')
    const prompts=new Set(),texts=new Set(),cycle=new Set()
    let prior=-1
    for(let t=0;t<340;t++){
     g.turn=t
     const before=JSON.stringify(g.tales65[key])
     const sheet=local?episode65(local):null
     const tale=sheet?sheet.tale:tale65(key,n)
     check(tale.index===tale65(key,n).index&&JSON.stringify(g.tales65[key])===before,key+' preview redraw')
     check(tale.index!==prior,key+' consecutive replay')
     if(t%n===0)cycle.clear()
     check(!cycle.has(tale.index),key+' early repeat')
     cycle.add(tale.index);prior=tale.index
     if(t<n){
      const [prompt,msg]=sheet?[sheet.prompt,'']:boroughStories65[d][tale.index]
      check(typeof prompt==='string'&&prompt&&!prompts.has(prompt),key+' missing/duplicate prompt')
      prompts.add(prompt)
      const options=sheet?sheet.options:[['',{},msg]]
      if(sheet){
       check(JSON.stringify(options.map(o=>o[1]))===JSON.stringify(local.options.map(o=>o[1])),key+' reward drift')
       check(typeof sheet.title==='string'&&sheet.title.length>0,key+' missing activity title')
       if(key==='metro')names.add(sheet.title)
       if(key==='mosque')check(options[0][0]==='Namaz kıl'&&options[1][0]==='Sohbete katıl','mosque choices')
      }
      for(const [label,,text] of options){
       check(options.length===1||typeof label==='string'&&label.length>0,key+' empty label')
       check(typeof text==='string'&&text.length>0&&!texts.has(text),key+' missing/duplicate result')
       texts.add(text);results++
      }
      episodes++
     }
     rememberTale65(tale)
     if(t%11===0)restoreTales65(g,false)
     visits++
    }
   }
   check(names.size===13,'metro variety')
   restoreTales65(g,true)
   check(!Object.keys(g.tales65).length,'heir inherited history')
   g=upgrade(base)
   Object.assign(g,{event:null,used:[],energy:100,money:80000,here:7,residence:0,job:-1,goalDone:true})
   closePage();commit()
   return {pools:counts.length,episodes,results,visits,metro:names.size,interviews:questions.size}
  })
  // Play, restore and skip multiple seasons. Both types of venues must save their own history.
  const first=await page.evaluate(()=>{
   const m=localScenes64[7].find(s=>s.id==='metro')
   const next=episode65(m)
   document.querySelector('[data-site="metro"]').click()
   pop.querySelector('.pick').click()
   if(!pop.textContent.includes(next.prompt))throw Error('metro preview')
   pop.querySelector('.choice64').click()
   if(!g.log[0][2].includes(next.options[0][2]))throw Error('metro result')
   closePage()
   const b=tale65('city7',8)
   document.querySelector('[data-site="borough"]').click()
   pop.querySelector('.pick').click()
   pop.querySelector('.btn.wide').click()
   if(!g.log[0][2].includes(boroughStories65[7][b.index][1]))throw Error('main result')
   return [next.tale.index,b.index]
  })
  await page.reload();await page.locator('.resume').tap()
  const restored=await page.evaluate(()=>{
   const saved=[g.tales65.metro[0],g.tales65.city7[0]]
   g.turn+=16;g.used=[]
   return {saved,after:[episode65(localScenes64[7][0]).tale.index,tale65('city7',8).index]}
  })
  assert.deepEqual(restored.saved,first)
  assert.ok(restored.after.every((n,k)=>n!==first[k]))
  const checks=await page.evaluate(()=>{
   const check=(ok,label)=>{if(!ok)throw Error(label)}
   const copy=structuredClone(g)
   Object.assign(g,{guide54:false,turn:42,offset59:0,energy:100,job:0,money:50000,child:0,partner:2,married:true})
   const mechanics=c=>JSON.stringify([c.e,c.le,c.j,c.n,c.block,c.topic,String(c.f)])
   let eventsTested=0,choices=0
   for(const [key,pool] of Object.entries(turnStories65)){
    const weather=key.startsWith('weather')
    g.turn=40+(weather?Number(key.at(-1)):0)
    const id=g.event=weather?'weather':key
    const base=adaptStory(events()[id]),prompts=new Set()
    const used=base.choices.map(()=>new Set())
    for(let i=0;i<=pool.length;i++){
     if(parents65[key])g.follow65=i
     else g.tales65['event'+key]=Array.from({length:pool.length+1},(_,j)=>j).filter(j=>j!==i)
     const e=eventInfo()
     check(e.text&&!prompts.has(e.text)&&e.choices.length===base.choices.length&&e.text===eventInfo().text,key+' question '+i)
     prompts.add(e.text)
     check(parents65[key]?!e.tale65:e.tale65.index===i,key+' draw '+i)
     for(const [k,c] of e.choices.entries()){
      const b=base.choices[k],tag=key+' #'+i+' choice '+k
      check(c.label&&c.msg&&(!b.loss||c.loss)&&!used[k].has(c.msg),tag+' missing or repeated result')
      check(mechanics(c)===mechanics(b),tag+' values')
      check(choiceEthics(id,c.ethicLabel65||c.label)===choiceEthics(id,b.label),tag+' ethics')
      used[k].add(c.msg)
      choices++
     }
     eventsTested++
    }
    delete g.follow65
   }
   g.tales65={}
   for(let w=0;w<5;w++){
    g.event='challenge';g.weak=w
    const questions=new Set()
    for(let attempt=0;attempt<4;attempt++){
     const e=eventInfo()
     questions.add(e.text)
     check(e.choices.length===3&&e.choices[0].loss&&e.choices.every(c=>c.label&&c.msg),'challenge '+w)
     rememberTale65(e.tale65)
    }
    check(questions.size===4,'challenge replay '+w)
   }
   for(const work of [0,2]){
    g.event='household';g.spouseWork=work
    const questions=new Set()
    for(let j=0;j<5;j++){
     const e=eventInfo()
     questions.add(e.text)
     check(e.choices.every((c,k)=>mechanics(c)===mechanics(familyDecision().choices[k])),'spouse')
     rememberTale65(e.tale65)
    }
    check(questions.size===5,'spouse replay')
   }
   for(let j=0;j<jobs.length;j++){
    const questions=new Set()
    for(let i=0;i<5;i++){
     const draw=interviewDraw65(j),row=interviewPrompt(j)
     check(row?.length===4&&row.every(Boolean),'interview '+j)
     questions.add(row[0]);rememberTale65(draw)
    }
    check(questions.size===5,'interview replay '+j)
   }
   for(const [k,n] of phoneCounts65.entries()){
    const rows=phoneScenes[k][4],texts=new Set([phoneScenes[k][3]])
    for(const [,text,...options] of phoneVariants65[k]){
     check(options.length===rows.length&&options.every(([a,b])=>a&&b),'phone replies '+k)
     texts.add(text)
    }
    check(texts.size===n,'phone repetition '+k)
   }
   for(const [title,[key,...scenes]] of Object.entries(actionScenes65)){
    if(title==='Uzun yürüyüş')mark('ada')
    const seen=new Set()
    for(let t=0;t<=scenes.length;t++){
     const before=JSON.stringify(g.tales65)
     const [prompt,outcome,finish]=action65(title,'base','base')
     check(prompt&&outcome&&!seen.has(outcome)&&before===JSON.stringify(g.tales65),title+' duplicate')
     seen.add(outcome);finish()
    }
   }
   for(const [k,count] of Object.entries(taleCounts65)){
    delete g.tales65[k]
    for(let t=0;t<2;t++){
     const seen=new Set()
     for(let i=0;i<count;i++){
      g.turn+=4
      const tale=tale65(k,count)
      check(!seen.has(tale.index)&&g.tales65[k]?.at(-1)!==tale.index,k+' rerun')
      seen.add(tale.index);rememberTale65(tale)
      restoreTales65(g,false)
      check(g.tales65[k]?.at(-1)===tale.index,k+' lost')
     }
    }
   }
   g=copy
   closePage()
   Object.assign(g,{guide54:false,turn:8,energy:100,money:50000,event:'camera',tales65:{eventcamera:[0,1,2,3]},pending:[]})
   commit();reply()
   const expected=eventInfo().choices[0].msg
   pop.querySelector('.pick').click()
   check(g.pending[0]?.[2]===4&&g.tales65.eventcamera.at(-1)===4&&pop.textContent.includes(expected),'delayed outcome')
   g.turn=10
   g.tales65.eventcamera=[2]
   g.event=chooseEvent()
   check(g.event==='thanks'&&g.follow65===4,'wrong follow-up scheduled')
   commit()
   return {eventsTested,choices,jobs:jobs.length,pools:Object.keys(taleCounts65).length}
  })
  await page.reload();await page.locator('.resume').tap()
  await page.evaluate(()=>{
   if(eventInfo().text!==turnStories65.thanks[3][1])throw Error('lost continuation on reload')
   pop.querySelector('.pick').click()
   if(g.follow65!=null)throw Error('continuation retained')
   g.pending=[[11,'thanks']];g.turn=11;g.event=chooseEvent()
   if(eventInfo().title!==events().thanks.title)throw Error('legacy follow-up')
   g.event=null
  })
  console.log('Full story history, mechanics and delayed scene',checks)
  // Show one real preview per changed venue. Check all variants at each renewed stop on a phone.
  for(const id of ['garage','mosque','trolley','metro']){
   for(let j=0;j<(id==='metro'?13:5);j++){
    await page.evaluate(({id,j})=>{
     closePage()
     const d=localScenes64.findIndex(row=>row.some(s=>s.id===id))
     Object.assign(g,{here:d,turn:9,job:-1,energy:100,money:80000,used:[],event:null,tales65:{}})
     const base=localScenes64[d].find(s=>s.id===id)
     while(episode65(base).tale.index!==j&&g.turn<30)g.turn++
     const story=episode65(base)
     if(story.tale.index!==j)throw Error(id+' missing seasonal variant '+j)
     mapFilter='';render()
     document.querySelector('[data-site="'+id+'"]').click()
     pop.querySelector('.pick').click()
     if(!pop.textContent.includes(story.prompt)||pop.scrollWidth>pop.clientWidth+2)throw Error(id+' preview '+j)
    },{id,j})
    await page.screenshot({path:path.join(__dirname,'visit-'+id+'-'+j+'.jpg'),type:'jpeg',quality:87,animations:'disabled'})
    if(j===(id==='metro'?4:0))await page.screenshot({path:path.join(__dirname,'visit-'+id+'.png'),animations:'disabled'})
   }
  }
  await page.evaluate(()=>{
   closePage()
   Object.assign(g,{strong:0,turn:1,event:'talent'});render()
   reply()
   if(!pop.textContent.includes('Sokak röportajı')||pop.querySelectorAll('.pick').length!==3)throw Error('street interview choices')
  })
  await page.screenshot({path:path.join(__dirname,'visit-interview.png'),animations:'disabled'})
  // Exercise two adult lives with opposite preferences. Keep health and cash
  // available to reach late chapters. This is a narrative test, not a balance run.
  const lives=await page.evaluate(()=>{
   const base=structuredClone(g),random=Math.random,summary=[]
   let seed=65432
   Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
   try{
    const firstLines=new Set(),endings=new Set()
    for(let j=0;j<25;j++)for(const branch of ['a','b']){
     const ending=yearsEvent('years:'+j+':'+branch)
     for(const choice of ending.choices){
      if(!choice.label||!choice.msg||firstLines.has(choice.label)||endings.has(choice.msg))throw Error('repeated ending '+j+branch)
      firstLines.add(choice.label);endings.add(choice.msg)
     }
    }
    for(const side of [0,1]){
     g=structuredClone(base)
     Object.assign(g,{turn:0,event:null,guide54:false,used:[],pending:[],recent:[],tales65:{},job:-1,lastCall:0,partner:side?2:-1,married:!!side,spouseSince:0,spouseWork:side,child:-1,weak:side,strong:side})
     const seen={},topics=new Set()
     let episodes=0,branches=0
     while(!g.dead&&g.turn<341){
      g.money=1000000;g.energy=100;g.heart=100
      if(g.turn===20&&side)g.child=20
      advance()
      let depth=0
      while(g.event&&!g.dead){
       if(++depth>3)throw Error('stalled event '+g.event)
       const story=eventInfo(),id=g.event,draw=story.tale65
       if(!story.text||!story.title||/undefined|\[object Object\]/.test(story.title+story.text))throw Error('empty story '+id)
       if(!pop.querySelector('.pick'))reply()
       if(!pop.textContent.includes(story.title))throw Error('missing story '+id)
       const options=seasonOptions(story),rows=pop.querySelectorAll('.pick')
       const open=options.map((choice,i)=>!choiceLock(choice)?i:-1).filter(i=>i>=0)
       if(!open.length||rows.length!==options.length)throw Error('no choice '+id)
       const pick=open[side?open.length-1:0]
       rows[pick].click()
       if(g.event===id||!g.log.some(row=>row[3]?.title===story.title&&row[3].choice===options[pick].label&&row[2]))throw Error('missing decision '+id)
       if(draw){
        if(g.tales65[draw.key].at(-1)!==draw.index||seen[draw.key]===draw.index)throw Error('history '+draw.key)
        seen[draw.key]=draw.index
       }
       topics.add(id.startsWith('contact:')?'phone':id.split(':')[0])
       if(/^years:\d+:[ab]$/.test(id))branches++
       episodes++
       closePage()
      }
     }
     if(!g.dead||g.turn<216||!branches||!topics.has('phone'))throw Error('short run '+g.turn+' '+episodes)
     summary.push({age:age(),episodes,branches,pools:Object.keys(seen).length})
    }
   }finally{Math.random=random}
   return summary
  })
  console.log('Adult story runs',lives)
  assert.deepEqual(errors,[])
  console.log('Story rotation, choices, migration, reload, long break',report)
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
