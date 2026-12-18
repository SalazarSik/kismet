// Exercise the full 6.1 journey, then the 6.2 relationship stories, on a separate snapshot.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const parent=fs.readFileSync(path.join(__dirname,'../next61/relations61.cjs'),'utf8')
const marker=' assert.deepEqual(errors,[])'
const at=parent.lastIndexOf(marker)
assert.ok(at>0)
const tests=String.raw`
 // New choices should work on a legacy 6.1 save with no extra relationship data.
 const married62=await p.evaluate(()=>{
  Object.assign(g,{partner:1,turn:40,loyal:18,married:true,spouseWork:2,child:-1,used:[],energy:100,
   heart:90,mood:90,event:null,bonds61:{},rel:g.rel.map(()=>92)})
  // This branch explicitly checks a two-step repair. Random faces also
  // randomize jealousy, which can legitimately require a third step.
  Object.assign(g.circle.faces[1],{hair:2,brow:1,eye:0,addon:0,hairColor:0})
  delete g.pair62;commit();meet(2)
  return JSON.stringify(g)
 })
 const restore62=async (raw,roll,j=1)=>p.evaluate(([raw,roll,j])=>{
  g=upgrade(JSON.parse(raw));Math.random=()=>roll;commit();meet(j)
 },[raw,roll,j])
 const hit62=async sel=>{await tap(sel);await tap('#pane button.wide')}
 const season62=roll=>p.evaluate(roll=>{
  Math.random=()=>roll
  const notes=[]
  g.turn++;bondSeason61(notes);g.energy=100;g.used=[];g.event=choosePair62()||null
  commit()
  if(g.event)reply()
  return notes
 },roll)
 await pageShot('secret')
 await p.evaluate(()=>{Math.random=()=>.9999})
 await hit62('.secret62')
 assert.deepEqual(await p.evaluate(()=>[pairRead62().count,g.energy,bondRead61(2).last]),[0,98,'affairNo'])
 await open(2);assert.equal(await p.locator('.secret62').count(),0)
 await restore62(married62,.01,2)
 await hit62('.secret62')
 assert.deepEqual(await p.evaluate(()=>[pairRead62().count,pairRead62().secret,g.energy,!!affairLock62(2)]),[1,2,91,true])
 await p.reload();await p.evaluate(()=>{openLife(1);meet(1)})
 assert.equal(await p.evaluate(()=>pairRead62().secret),2)
 const hidden62=await p.evaluate(()=>JSON.stringify(g))
 await pageShot('hidden')
 await season62(.001)
 assert.equal(await p.evaluate(()=>g.event),'couple62')
 await pageShot('found')
 const exposed62=await p.evaluate(()=>JSON.stringify(g))
 // Reload must keep the confrontation instead of rerolling its discovery.
 await p.reload();await p.evaluate(()=>{openLife(1);Math.random=()=>.999})
 await click('Gerçeği anlat')
 assert.deepEqual(await p.evaluate(()=>[g.partner,pairRead62().repair,pairRead62().secret,!!childWait62(1)]),[1,2,-1,true])
 await open(1);await pageShot('trust')
 assert.ok(await p.locator('.repair61').isDisabled())
 assert.match(await p.locator('.repair61').innerText(),/3 deneme kaldı/)
 for(let k=1;k>=0;k--){
  await season62(.001);await open(1);await hit62('.repair61')
  assert.equal(await p.evaluate(()=>pairRead62().repair),k)
 }
 assert.equal(await p.evaluate(()=>bondRead61(1).tension),0)
 await restore62(exposed62,.001);await p.evaluate(()=>reply())
 await click('İnkâr et')
 assert.deepEqual(await p.evaluate(()=>[g.partner,g.married,!!g.pair62]),[-1,false,false])
 await restore62(hidden62,.999)
 await hit62('.secret62')
 assert.equal(await p.evaluate(()=>pairRead62().repair),2)
 for(let n=0;n<4;n++)await season62(.999)
 assert.equal(await p.evaluate(()=>g.partner),-1)
 await restore62(hidden62,.999)
 const audit62=await p.evaluate(()=>{
  const scores=[],notes=[]
  for(let step=0;step<4;step++){
   g.turn++;used('met1');bondSeason61(notes);scores.push(discovery62(1,pairRead62()))
   if(pairRead62().exposed)throw Error('A quiet story should stay private')
  }
  if(notes.filter(t=>t.includes('sır olarak kaldı')).length!==1)throw Error('No private outcome in diary')
  return scores
 })
 assert.ok(audit62[0]>audit62[1]&&audit62[1]>=audit62[2]&&audit62[3]===0)
 await restore62(married62,.25)
 const scenes62=new Set()
 for(let k=0;k<4;k++){
  scenes62.add(await p.evaluate(()=>{
   g.turn=Math.max(g.turn,pairRead62().next);g.event=choosePair62()
   const id=eventInfo().title;reply();return id
  }))
  await pageShot('story'+k)
  await p.locator('#pane .pick').first().tap()
  const state=await p.evaluate(()=>pairRead62())
  assert.ok(state.pact&&state.topic===k+1)
  await open(1);await hit62('.pact62')
  assert.equal(await p.evaluate(()=>pairRead62().pact),0)
 }
 assert.equal(scenes62.size,4)
 // Include the real scheduler, budget, mandatory events and mobile sheet.
 // A previously queued contact can have priority over this conversation.
 for(const raw of [married62,hidden62]){
  await restore62(raw,.001)
  await p.evaluate(()=>{g.pending.unshift([g.turn+1,'rain']);g.money=-5000})
  for(let n=0;n<12;n++){
   const transition=await p.evaluate(()=>{
    if(!g.event){used('met1');advance()}
    return [g.event,!!pairRead62().exposed,seasonOptions(eventInfo()).filter(c=>!choiceLock(c)).length]
   })
   assert.ok(transition[2]>=2,JSON.stringify(transition))
   if(!n)assert.notEqual(transition[0],'couple62')
   if(transition[0]==='couple62'){
    assert.equal(transition[1],raw===hidden62)
    break
   }
   await p.locator('#pane .pick:enabled').first().tap()
   await p.locator('#pane button.btn').last().tap()
  }
  assert.equal(await p.evaluate(()=>g.event),'couple62')
  await pageShot(raw===hidden62?'queued-found':'queued-story')
  const count=await p.locator('#pane .pick:enabled').count()
  assert.equal(count,raw===hidden62?2:3)
  await p.locator('#pane .pick:enabled').first().tap()
  assert.ok(await p.evaluate(()=>g.event!=='couple62'&&g.log[0][3]?.choice))
 }
 // Vary personality while holding the rest fixed. Force a non-terminal pool of rolls.
 const cases62=await p.evaluate(raw=>{
  const results=[],types=new Set(),risks=[]
  for(const name of friendPool){
   g=upgrade(JSON.parse(raw));g.circle.names[0]=name;syncCircle()
   const profile=bondProfile61(1)
   risks.push(discovery62(1,pairRead62()))
   types.add(profile.type)
   Math.random=()=>.32
   results.push(response62(1,true).reaction)
  }
  return [types.size,new Set(risks).size,new Set(results).size]
 },hidden62)
 assert.ok(cases62.every(n=>n>1),JSON.stringify(cases62))
`
new Function('require','__dirname',parent.slice(0,at)+tests+parent.slice(at))(require,__dirname)
