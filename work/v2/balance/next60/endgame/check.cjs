// Optional integrity check after school-pairs.cjs and all six run.cjs commands.
'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto')
const {time59,time60}=require('./timing.cjs')
process.chdir(__dirname)
const school=require('./school-rows.json')
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f+'/Kismet.html')).digest('hex')
const hashes={59:hash('../../next59'),60:hash('..')}
const sets=['free59','paid59','free60','paid60','fixed60','noClaims60']
const source=Object.fromEntries(sets.map(n=>[n,require('./'+n+'.json')]))
const mean=(a,f)=>a.reduce((s,r)=>s+f(r),0)/a.length
const med=(a,f)=>{const b=a.map(f).sort((a,b)=>a-b);return (b[b.length>>1]+b[(b.length-1)>>1])/2}
const count=(a,f)=>a.filter(f).length
const output={}
for(const [name,{sha,version,owned,rows,plans}] of Object.entries(source)){
 const old=version==='59',paid=name.startsWith('paid'),times='time'+version
 const historical=require('../../next59/'+(paid?'paid59':'free59')+'.json').rows
 const expected=(old?school.old:school.fresh).rows
 assert.equal(sha,hashes[version])
 assert.deepEqual(owned,paid?['coach','invest']:[])
 assert.equal(rows.length,333)
 assert.equal(new Set(rows.map(r=>r.tag+'-'+r.b)).size,333)
 for(const [i,r] of rows.entries()){
  const a=historical[i]
  for(const k of ['seed','b','k','tag','initialGoal','picks','summer','memories','stars'])assert.deepEqual(r[k],a[k],name+' #'+i+' '+k)
  for(const [k,v] of Object.entries(expected[i])){
   if(old&&(k==='schoolTime60'||k==='schoolAudit60'))continue
   assert.deepEqual(r[k],v,name+' #'+i+' '+k)
  }
  assert.ok(r.dead&&r.turn<=340&&r.turn>0&&r.life===18+Math.floor(r.turn/4))
  assert.ok(r.strong===r.gift&&r.weak===r.flaw)
  assert.deepEqual(r[times],old?time59(r):time60(r))
  assert.ok(r[times][0].total<r[times][1].total&&r[times][1].total<r[times][2].total)
  if(old){
   const {audit59,time59,...rest}=r,{audit59:prior,...origin}=a
   assert.deepEqual(rest,origin)
   for(const [k,v] of Object.entries(audit59))assert.deepEqual(v,prior[k])
  }else{
   const x=r.audit60
   if(name==='noClaims60'){
    assert.ok(!x.claimBatches&&!x.grants.length&&!x.awardXP&&!x.awardCash)
   }else assert.ok(x.grants.includes('school')&&x.claimBatches>0&&x.awardXP>=20)
   if(x.marriedAt!=null)assert.ok(x.partnerAt>=2&&x.marriedAt>=x.partnerAt&&x.dates>=3)
   if(r.child!=null)assert.ok(x.marriedAt<=r.child&&r.married!=null)
   assert.ok(x.play.every(t=>t.rounds===t.pace.reduce((a,b)=>a+b,0)&&t.rounds>=t.wins&&((t.wins>=10)===(t.masterAt!=null))))
   assert.ok(x.bonusCash>=0&&x.bonusXP>=0&&x.gameCash>=x.bonusCash)
   assert.ok(x.plans<=4&&x.plans*3<=x.joint)
  }
 }
 const workers=rows.filter(r=>r.games),founders=rows.filter(r=>r.audit59.found!=null),family=rows.filter(r=>plans[r.tag].family)
 output[name]={
  age:mean(rows,r=>18+r.turn/4),minutes:mean(rows,r=>r[times][1].total),school:mean(rows,r=>r[times][1].school),
  comparable:mean(rows,r=>r[times][1].comparable),avgWealth:mean(rows,r=>r.wealth),medWealth:med(rows,r=>r.wealth),
  rank3:count(rows,r=>r.rank3!=null),firstFound:founders.length,bankrupt:count(rows,r=>r.bankrupt),reset:count(rows,r=>r.resets),
  child:count(family,r=>r.child!=null),married:count(family,r=>r.married!=null),players:workers.length,games:mean(workers,r=>r.games),
  mastery:old?null:count(workers,r=>r.audit60.master),bonus:old?null:mean(workers,r=>r.audit60.bonusCash),grants:old?null:mean(rows,r=>r.audit60.grants.length)
 }
}
console.log(JSON.stringify(output,null,2))
