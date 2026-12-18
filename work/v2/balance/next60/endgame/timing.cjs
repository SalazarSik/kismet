'use strict'
// Normal, fast and slow budgets match 5.7 lives/stats.cjs. Seconds before aggregation.
const presets=[[3,6,4,.8,3,60,4,2],[5,14,7,1,5,120,8,4],[9,26,12,1.25,8,240,14,7]]
function times(r,modern){
 return presets.map(([turn,evt,act,mult,trip,intro,q,grades],index)=>{
  const taps=[.85,1.8,3][index]
  const previous=r.stages.map((v,i)=>4*(evt+2)+[2,6,5][i]*evt+v.bell*12*mult+v.questions*q+v.visits*act+v.marks*grades+v.taps*taps)
  const [primary,middle,high]=previous
  const school=modern?r.schoolTime60[index]:{primary,middle,high,school:primary+middle+high}
  const legacy=(r.gameSecs||0)*mult
  const gameSeconds=modern?r.audit60.play.reduce((s,g)=>s+g.fixedSeconds+g.inputSeconds*mult,0):legacy
  const season=turn*r.turn,events=evt*r.decisions,actions=act*((r.actions||0)+r.applications+r.games),travel=trip*r.trips
  const adult=season+events+actions+gameSeconds+travel
  const total=school.school+intro+adult+(r.dead?act:0)
  const values={...school,adult,total,season,events,actions,travel,creation:intro,comparable:total-gameSeconds+legacy}
  return {...Object.fromEntries(Object.entries(values).map(([k,s])=>[k,s/60])),gameSeconds}
 })
}
module.exports={time59:r=>times(r,false),time60:r=>times(r,true)}
