'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
const risk=r=>r.tag==='skip'||r.tag==='care'
function summarize(rows){
 const sum=f=>rows.reduce((n,r)=>n+f(r),0),avg=f=>Number((sum(f)/rows.length).toFixed(3))
 const modern=!!rows[0]?.audit62,travel=r=>r.audit62.travel
 return {n:rows.length,healthDeaths:sum(r=>Number(r.healthDeath)),age:avg(r=>18+r.turn/4),
  minutes:avg(r=>(r.time62||r.time61)[1].total),wealth:avg(r=>r.wealth),
  shifts:sum(r=>r.shifts),meanShifts:avg(r=>r.shifts),jobsLost:sum(r=>r.fired),debtResets:sum(r=>r.resets),
  trips:sum(r=>r.trips),cashBlocked:sum(r=>r.cashBlock),energyBlocked:sum(r=>r.energyBlock),workBlocked:sum(r=>r.workBlocked),
  meanFares:avg(r=>r.fares),meanEnergy:modern?avg(r=>travel(r).energy):null,
  meanAdvance:modern?avg(r=>travel(r).advance):null,meanTotalFare:modern?avg(r=>r.fares+travel(r).advance):null,
  walks:modern?sum(r=>travel(r).activities['Uzun yürüyüş']||0):null,
  checkups:modern?sum(r=>travel(r).activities['Sağlık kontrolü']||0):null,
  parkAdvances:modern?sum(r=>travel(r).parkAdvances||0):null}
}
function cuts(rows){
 return {all:summarize(rows),skip:summarize(rows.filter(r=>r.tag==='skip')),care:summarize(rows.filter(r=>r.tag==='care')),
   atRisk:summarize(rows.filter(risk)),rest:summarize(rows.filter(r=>!risk(r)))}
}
// Archive only the first integrated build before the park fare advance existed.
if(require.main===module){
 const {sha,rows}=require('./free62.json')
 assert.equal(sha,'84bb1f48af98e6acf84fb0b59abd4a86eda62740bac380b80845dc8e4b624095')
 assert.equal(rows.length,333)
 const data={sha,variant:'pilot',summary:cuts(rows),rows:rows.filter(risk)}
 assert.equal(data.rows.length,18)
 fs.writeFileSync(__dirname+'/pilot62.json',JSON.stringify(data),{flag:'wx'})
}
module.exports={cuts}
