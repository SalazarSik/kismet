// Reconstruct 6.2's matched scores in memory. No fixture or snapshot is written.
// This isolates candidate rank rules on identical inputs, not a new economic run.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const folder=path.resolve(__dirname,'../next62/endgame')
const base=require('node:module').createRequire(path.join(folder,'run.cjs'))
const read=f=>fs.readFileSync(path.join(folder,f),'utf8')
const archived=base('./free62.json')
const source=read('run.cjs').split("const file=mode+'62.json'")[0]
 .replace("read('adult.js')","read('adult.js').replace(' finish(n,score)',' ;(t.trace??=[]).push([g.turn,score,p.level]);finish(n,score)')")
assert.ok(!source.includes('fs.writeFileSync(file,')&&source.includes('t.trace'))
const cwd=process.cwd()
let result
try{
 result=new Function('require','__dirname','process',source+'\nreturn {sha,...result}')(base,folder,{chdir:process.chdir,argv:['node','run.cjs','free']})
}finally{process.chdir(cwd)}
assert.equal(result.sha,archived.sha)
assert.equal(result.rows.length,333)
const rows=result.rows.map((r,i)=>{
 const games=r.audit62.play.map(t=>{
  const trace=t.trace
  delete t.trace
  assert.equal(trace.length,t.rounds)
  return {n:t.n,trace}
 })
 assert.deepEqual(r.audit62.play,archived.rows[i].audit62.play)
 return {tag:r.tag,rate:result.plans[r.tag].rate,games}
}).filter(r=>r.games.length)
assert.equal(rows.length,252)
const goals=[3,2,2,4,1,2,12,2,3,6]
const mark=[7,5,6,23,3,5,40,4,5,9],need=[5,4,5,5,6,4,5,5,4,5]
const median=list=>(list[list.length>>1]+list[(list.length-1)>>1])/2
function outcome(wins,stars){
 const groups={all:[]}
 for(const r of rows){
  const played=r.games.reduce((a,b)=>a.trace.length>b.trace.length?a:b)
  const group=r.rate===.2?'beginner':r.rate===.9?'expert':['coffee','memory',,'park',,,,,'cashier'][played.n]
  let at=Infinity
  for(const {n,trace} of r.games){
   let form=[],total=0
   for(const [turn,score,level] of trace){
    total+=Number(score>=goals[n])
    if(level>=3){
     form.push(score>=mark[n])
     if(form.length>12)form.shift()
    }
    if(total>=wins&&(!stars||form.filter(Boolean).length>=stars[n])){
     at=Math.min(at,18+Math.floor(turn/4))
     break
    }
   }
  }
  ;(groups[group]??=[]).push(at)
  groups.all.push(at)
 }
 return Object.fromEntries(Object.entries(groups).map(([key,list])=>{
  const unlocked=list.filter(Number.isFinite).sort((a,b)=>a-b)
  return [key,{players:list.length,unlocked:unlocked.length,medianAge:unlocked.length?median(unlocked):null}]
 }))
}
const options={legacy:outcome(75),wins100:outcome(100),wins125:outcome(125),wins150:outcome(150),
 quality:outcome(75,need),harderCoffee:outcome(75,[6,...need.slice(1)])}
assert.equal(options.legacy.all.unlocked,251)
assert.equal(options.quality.all.unlocked,130)
console.table(Object.fromEntries(Object.entries(options).map(([key,v])=>[key,v.all])))
console.table(options.quality)
