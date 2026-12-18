// Validate the 12 matched 6.2 strategies and the two new discovery policies.
'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
process.chdir(__dirname)
const prev='../../next62/endgame/'
const {time62}=require(prev+'timing.cjs')
const {cuts}=require(prev+'risk62.cjs')
const as62=r=>({...r,audit62:r.audit63,time62:r.time63})
const time63=r=>time62(as62(r))
const read=f=>fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n')
// Reuse the previous crosschecks and calculations. The old pilot is an
// archival comparison; the new paired data uses the released 6.2 build.
const legacy=read(prev+'check.cjs')
const boundary=legacy.indexOf("const {cuts}=require('./risk62.cjs')")
assert.ok(boundary>0)
let source=legacy.slice(0,boundary).replace(/6[12]\b/g,n=>String(+n+1))
function patch(from,to){
 const k=source.indexOf(from)
 assert.ok(k>=0&&source.indexOf(from,k+1)<0,'fixture marker '+from)
 source=source.slice(0,k)+to+source.slice(k+from.length)
}
patch("const {time63}=require('./timing.cjs')",'')
source=source.replaceAll('next62/school-rows.json','next61/school-rows.json')
patch("'roomIdle','travel']\nconst sets","'roomIdle','travel','seek','plain']\nconst sets")
patch("'roomIdle','travel'].includes(mode)","'roomIdle','travel','plain'].includes(mode)")
patch("const same=['effort','neglect','rentRetry'].includes(mode)","const same=stress&&mode!=='plain'")
patch("const base=stress&&!same?'free':mode","const base=['seek','plain'].includes(mode)?'free':mode")
patch('assert.equal(current.sha,hashes[63])','assert.equal(current.sha,hashes[63]);assert.equal(current.priorSha,hashes[62])')
patch('assert.equal(t.legendAt!=null,t.wins>=75)','checkLegend63(t)')
patch('if(t.wins>=75)assert.ok(t.legendWins===75&&t.legendAt>t.masterAt)','if(t.legendAt!=null)assert.ok(t.legendWins>=75&&t.legendAt>t.masterAt)')
patch("const compare=mode==='roomIdle'?", "const compare=mode==='plain'?sets.seek63.filter(r=>plans[r.tag].family):mode==='seek'?sets.free63:mode==='roomIdle'?")
patch('const t=a.travel,h=a.housing','checkReward63(r,mode);const t=a.travel,h=a.housing')
source+='\n'+read('metrics.js')+'\nreturn output'
const output=new Function('require','__dirname','time63','cuts','as62',source)(require,__dirname,time63,cuts,as62)
const campus=require('./campus63.json')
assert.equal(campus.sha,output.hashes[63])
assert.equal(campus.priorSha,output.hashes[62])
assert.equal(campus.variant,'campus')
const study=group=>group.rows.filter(r=>r.tag==='study')
const cohort=[study(require('./free63.json')),study(require('./seek63.json')),study(campus)]
const signature=r=>[r.seed,r.b,r.picks,r.schoolTime60,r.gift,r.flaw]
output.campus=cohort.map(rows=>{
 assert.equal(rows.length,9)
 assert.deepEqual(rows.map(signature),cohort[0].map(signature))
 for(const r of rows){
  assert.ok(r.dead&&r.turn<=340)
  assert.deepEqual(time63(r),r.time63)
 }
 return {n:rows.length,graduates:rows.filter(r=>r.degree!=null).length,
  completed:rows.filter(r=>r.audit63.reward.stamps===18).length,
  denied:rows.filter(r=>r.audit63.travel.deniedPurpose.campus>0).length}
})
output.runs+=campus.rows.length
fs.writeFileSync('summary63.json',JSON.stringify(output,null,2)+'\n')
console.table(Object.fromEntries(Object.entries(output.sets).map(([k,v])=>[k,{n:v.n,wealth:v.meanWealth,legend:v.legend.n,age:v.legend.medianAge,minutes:v.minutes,unique:output.reward[k].meanUnique}])))
