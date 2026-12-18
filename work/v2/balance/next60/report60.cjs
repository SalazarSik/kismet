// node sim60.cjs season; node sim60.cjs month; node sim60.cjs ledger; node sim60.cjs tuned; node report60.cjs
'use strict'
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict')
process.chdir(__dirname)
const set=Object.fromEntries(['season','month','tuned','ledger'].map(n=>[n,require('./'+n+'60.json')]))
const digest=crypto.createHash('sha256').update(fs.readFileSync('../next59/Kismet.html')).digest('hex')
const archive=require('../next59/free59.json').rows
const key=r=>r.tag+'-'+r.b
const baseline=set.season.rows
for(const [n,b] of Object.entries(set)){
 assert.equal(b.sha,digest)
 assert.equal(b.rows.length,n==='tuned'?72:333)
 assert.equal(b.rows.length,new Set(b.rows.map(key)).size)
}
for(const [i,r] of baseline.entries()){
 const l=structuredClone(set.ledger.rows[i])
 assert.equal(l.snapshots60.ledgerMonths,r.turn*3)
 l.snapshots60.ledgerMonths=0
 assert.deepEqual(l,r,key(r))
}
const all=set.month.rows.filter((r,i)=>!r.dead&&!baseline[i].dead).map(key)
const focus=set.tuned.rows.filter(r=>!r.dead&&all.includes(key(r))).map(key)
const avg=(a,f)=>a.reduce((v,r)=>v+f(r),0)/a.length
const med=(a,f)=>{const b=a.map(f).sort((x,y)=>x-y);return b.length?(b[b.length>>1]+b[(b.length-1)>>1])/2:null}
const count=(a,f)=>a.filter(f).length
const sum=(a,f)=>a.reduce((v,r)=>v+f(r),0)
const round=x=>x==null?null:Math.round(x*100)/100
const sec=r=>5*r.turn+14*r.decisions+7*((r.actions||0)+r.applications+r.games)+(r.gameSecs||0)+5*r.trips
const schoolSecs=r=>r.stages.reduce((a,v,i)=>a+4*16+[2,6,5][i]*14+v.bell*12+v.questions*8+v.visits*7+v.marks*4+v.taps*1.8,0)
const life=r=>schoolSecs(r)+120+sec(r)+7
function metrics(s,keys){
 const a=s.rows.filter(r=>keys.includes(key(r))),n=s.years
 const rr=a.filter(r=>r.rank1!=null),degrees=a.filter(r=>r.degree!=null)
 assert.equal(a.length,keys.length)
 const fields={n:a.length,turns:a[0].turn,meanNet:avg(a,r=>r.wealth),medianNet:med(a,r=>r.wealth),medianCash:med(a,r=>r.money),
  meanMinutes:avg(a,r=>sec(r)/60),medianMinutes:med(a,r=>sec(r)/60),meanMinutesManualLedger:avg(a,r=>(sec(r)+10*r.turn)/60),
  negative:count(a,r=>r.negative),lowShare:100*sum(a,r=>r.low)/sum(a,r=>r.turn),
  events:avg(a,r=>r.decisions),games:avg(a,r=>r.games),otherActions:avg(a,r=>r.actions||0),
  shifts:avg(a,r=>r.shifts),paidMonths:avg(a,r=>r.shifts*12/n),trips:avg(a,r=>r.trips),recovery:avg(a,r=>r.snapshots60.recovery),
  income:avg(a,r=>r.snapshots60.workPay),commuting:avg(a,r=>r.snapshots60.commute),
  meanLevel:avg(a,r=>r.level),health:avg(a,r=>r.heart),firstRankN:rr.length,
  firstRankMonths:med(rr,r=>r.rank1*12/n),top:count(a,r=>r.rank3!=null),firms:count(a,r=>r.startedFirm!=null),
  firstDegreeMonths:degrees.length?Math.min(...degrees.map(r=>r.degree*12/n)):null,
  degrees:degrees.length,meanFirstYearEnergy:avg(a,r=>r.snapshots60.firstYear.recovery),firstGames:avg(a,r=>r.snapshots60.firstYear.games)}
 return Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,round(v)]))
}
const report={
 version:'5.9.0',sha256:digest,verifiedQuarterlyReconciliations:sum(baseline,r=>r.turn),lives:333,
 design:'Matched school traces to the 30th birthday before actions at age 30. Neutral shop. Shared survivors used for monetary/time comparisons. Game UI bypassed and scores sampled. Not player telemetry.',
 adultDeathCounts:Object.fromEntries(Object.entries(set).map(([k,b])=>[k,count(b.rows,r=>r.dead)])),
 sameSurvivors:Object.fromEntries(['season','month','ledger'].map(k=>[k,metrics(set[k],all)])),
 focusedSurvivors:Object.fromEntries(Object.keys(set).map(k=>[k,metrics(set[k],focus)])),
 estimatedLifetimeMinutes:{oldCohort:round(avg(archive,r=>life(r)/60)),oldCohortWithTwoExtraClicks:round(avg(archive,r=>(life(r)+r.turn*10)/60))},
 fares:Object.fromEntries(['season','month'].map(k=>[k,set[k].transit])),
 byPlan:{}
}
for(const tag of Object.keys(set.season.plans)){
 const tags=all.filter(k=>k.startsWith(tag+'-'))
 if(tags.length)report.byPlan[tag]={season:metrics(set.season,tags),month:metrics(set.month,tags)}
}
fs.writeFileSync('turns60.json',JSON.stringify(report,null,2)+'\n')
console.log(report.sameSurvivors.season,report.sameSurvivors.month,report.focusedSurvivors.season,report.focusedSurvivors.month,report.focusedSurvivors.tuned,report.estimatedLifetimeMinutes)
if(fs.existsSync('./view60.cjs'))fs.writeFileSync('turns60.html',require('./view60.cjs')(report))
