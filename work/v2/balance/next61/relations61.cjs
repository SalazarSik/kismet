// Replay 6.0's UI checks with known positive draws, then exercise both kinds
// of refusal, boundaries, reconciliation, separation and a real save reload.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const html=process.argv[2]?path.resolve(process.argv[2]):path.join(__dirname,'Kismet.html')
let code=fs.readFileSync(path.join(__dirname,'../next60/relations.cjs'),'utf8')
const change=(a,b)=>{assert.ok(code.includes(a),a);code=code.replace(a,b)}
change("require('./browser.cjs')","require('../next60/browser.cjs')")
change('const live=process.argv[2]?url(process.argv[2]):null','const live=url(html)')
change("const chooseDate=async()=>{","const chooseDate=async()=>{await p.evaluate(()=>{Math.random=()=>.01})")
change('p.evaluate(()=>openLife(1))','p.evaluate(()=>{openLife(1);Math.random=()=>.01})')
change(' assert.deepEqual(errors,[])',String.raw`
 await p.evaluate(()=>{
  g.partner=-1;g.married=false;g.bonds61={};g.court60={};g.energy=100;g.used=[];g.event=null
  g.rel[1]=85;g.money=40000;Math.random=()=>.9999;commit();meet(1)
 })
 const before=await p.evaluate(()=>bondProfile61(1))
 await tap('.date60');await p.locator('.dateChoice60').last().tap()
 await tap('#pane button.wide')
 assert.deepEqual(await p.evaluate(()=>[visits60(1).length,g.money,g.energy,g.bonds61[1].last,!!dateLock60(1)]),[0,40000,98,'dateNo',true])
 await p.reload();await p.evaluate(()=>{openLife(1);meet(1)})
 assert.deepEqual(await p.evaluate(()=>bondProfile61(1)),before)
 assert.ok(await p.locator('.date60').isDisabled())
 await pageShot('notNow')
 for(let n=0;n<3;n++){
  await advance();await open(1)
  await p.evaluate(()=>{Math.random=()=>.01})
  await tap('.date60')
  await p.locator('.dateChoice60').nth(before.dates[n]%3).tap()
  await tap('#pane button.wide')
 }
 const baseline=await p.evaluate(()=>JSON.stringify(g))
 // Roll between the yes threshold and a final no.
 await p.evaluate(()=>{
  const odds=clamp(Math.round(1.38*spark61(1)-22),94)
  Math.random=()=>.01*(odds+.1);meet(1)
 })
 await tap('.confess60');await tap('#pane button.wide')
 assert.deepEqual(await p.evaluate(()=>[g.partner,g.bonds61[1].last,g.bonds61[1].pause-g.turn]),[-1,'later',2])
 await advance();await open(1);assert.ok(await p.locator('.confess60').isDisabled())
 await advance();await open(1);assert.equal(await p.locator('.confess60').isDisabled(),false)
 await p.evaluate(()=>{Math.random=()=>.9999})
 await tap('.confess60');await tap('#pane button.wide')
 await advance();await open(1);await pageShot('friends')
 assert.equal(await p.locator('.date60,.confess60').count(),0)
 assert.equal(await p.evaluate(()=>!!dateLock60(1)&&!!confessionLock60(1)&&g.partner<0),true)
 await p.evaluate(raw=>{g=upgrade(JSON.parse(raw));Math.random=()=>0;commit();meet(1)},baseline)
 await tap('.confess60');await tap('#pane button.wide')
 assert.equal(await p.evaluate(()=>g.partner),1)
 for(let n=0;n<2;n++){
  if(n)await advance()
  await p.evaluate(()=>{Math.random=()=>.9999;meet(1)})
  await click('Evlenme teklif et');await tap('#pane button.wide')
 }
 await open(1);await pageShot('repair')
 await p.evaluate(()=>{Math.random=()=>0})
 await tap('.repair61');await tap('#pane button.wide')
 assert.equal(await p.evaluate(()=>bondRead61(1).tension),0)
 await advance();await open(1);await click('Evlenme teklif et');await tap('#pane button.wide')
 assert.equal(await p.evaluate(()=>g.married),true)
 const history=await p.evaluate(()=>{
  const rows=[]
  for(let n=0;n<7&&g.partner>=0;n++){
   g.used=[];g.event=null;g.energy=100;g.heart=100;advance()
   rows.push([g.partner,bondRead61(1).tension])
  }
  return rows
 })
 assert.ok(history.some(([j,n])=>j===1&&n>=2))
 assert.equal(history.at(-1)[0],-1)
 assert.deepEqual(await p.evaluate(()=>[g.married,g.partner,g.bonds61[1].friends,g.bonds61[1].last,visits60(1).length]),[false,-1,true,'breakup',0])
 assert.deepEqual(errors,[])
`)
new Function('require','__dirname','html',code)(require,__dirname,html)
