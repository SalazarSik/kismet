// Extra validations and paired statistics. Evaluated after the frozen 6.2
// helper declarations within check.cjs, sharing the same timing/metric rules.
function checkLegend63(t){
 const eligible=t.wins>=75,qualified=t.legendAt!=null
 assert.equal(t.eligibleAt!=null,eligible)
 assert.equal(qualified,eligible&&t.bestEligible>=t.qualityNeeded)
 assert.ok(t.qualityRounds>=t.qualityPass&&t.qualityRounds<=t.rounds)
 assert.equal(t.qualityHistory.length,Math.min(12,t.qualityRounds))
 assert.equal(t.qualityStars,t.qualityHistory.split('1').length-1)
 assert.equal(t.level===4,qualified)
 if(qualified){
  assert.equal(t.legendStars,t.legendForm.split('1').length-1)
  assert.ok(t.legendStars>=t.qualityNeeded&&t.eligibleAt<=t.legendAt)
 }
}
function checkReward63(r,mode){
 const a=audit(r),x=a.reward
 const ids=x.stops.map(s=>s.d),turns=x.stops.map(s=>s.turn)
 assert.equal(new Set(ids).size,x.unique)
 assert.equal(turns.length,x.unique)
 assert.ok(ids.every(d=>Number.isSafeInteger(d)&&d>=0&&d<18))
 assert.ok(turns.every((t,i)=>t>=0&&t<r.turn&&(!i||t>turns[i-1])))
 assert.equal(x.stamps,mode==='plain'?0:x.unique)
 assert.equal(x.xp,sum(x.stops,s=>s.xp))
 assert.equal(x.xp,x.stamps*5+(x.stamps>=3?25:0)+(x.stamps>=18?100:0))
 assert.equal(x.ticketsUsed+x.remaining,x.stamps>=3?3:0)
 assert.equal(x.effort,sum(x.stops,s=>s.en))
 assert.equal(x.spent,sum(x.stops,s=>s.price))
 assert.equal(x.earned,sum(x.stops,s=>s.pay))
 if(mode==='travel')assert.deepEqual(ids.slice().sort((u,v)=>u-v),Object.keys(a.explore.areas).map(Number))
 if(mode==='plain')assert.equal(x.travelSavings+x.energySavings+x.discounted,0)
 if(mode==='seek'||mode==='plain'){
  assert.ok(x.waiting+x.unique<=r.turn)
  assert.ok(x.seekFare<=a.travel.paid&&x.seekEnergy<=a.travel.energy)
 }
}
function rewardStats(rows){
 const modern=!!rows[0].audit63
 const x=rows.map(r=>audit(r).reward||{unique:Object.keys(audit(r).explore?.areas||{}).length})
 const milestones={}
 for(const n of [3,6,12,18]){
  const reached=x.filter(a=>a.unique>=n)
  milestones[n]={n:reached.length,stamped:count(x,a=>a.stamps>=n),
   medianTurn:modern?med(reached,a=>a.stops[n-1].turn):null,
   medianAge:modern?med(reached,a=>18+Math.floor(a.stops[n-1].turn/4)):null}
 }
 const result={n:rows.length,unique:counts(x.map(a=>a.unique)),meanUnique:mean(x,a=>a.unique),
  meanVisited:mean(rows,r=>audit(r).travel.distinctAreas),meanActive:mean(rows,r=>audit(r).travel.activeAreas),
  milestones,completed:count(x,a=>a.unique===18)}
 if(!modern)return result
 return {...result,incompleteByPlan:counts(rows.filter(r=>audit(r).reward.unique<18).map(r=>r.tag)),
  meanStamps:mean(x,a=>a.stamps),meanXP:mean(x,a=>a.xp),totalXP:sum(x,a=>a.xp),
  ticketsUsed:sum(x,a=>a.ticketsUsed),ticketsLeft:sum(x,a=>a.remaining),discounted:sum(x,a=>a.discounted),
  meanSaved:mean(x,a=>a.travelSavings),meanEnergySaved:mean(x,a=>a.energySavings),
  meanActivityPrice:mean(x,a=>a.spent),meanActivityIncome:mean(x,a=>a.earned),meanActivityEnergy:mean(x,a=>a.effort),
  meanSeekingFare:mean(x,a=>a.seekFare),meanSeekingEnergy:mean(x,a=>a.seekEnergy),
  delays:sum(x,a=>a.waiting),stops:counts(x.flatMap(a=>a.stops.map(s=>s.d)))}
}
function legendStats(rows){
 const games=rows.flatMap(r=>audit(r).play),byGame={}
 for(const id of [...new Set(games.map(t=>t.n))].sort((x,y)=>x-y)){
  const list=games.filter(t=>t.n===id),eligible=list.filter(t=>t.wins>=75),legends=list.filter(t=>t.legendAt!=null)
  const modern=!!rows[0].audit63
  byGame[id]={title:list[0].title,n:list.length,eligible:eligible.length,legend:legends.length,
   below75:list.length-eligible.length,waiting:eligible.length-legends.length,
   medianAge:med(legends,t=>18+Math.floor(t.legendAt/4)),
   ...(modern?{target:list[0].qualityScore,needed:list[0].qualityNeeded,
    immediate:count(legends,t=>t.legendAt===t.eligibleAt),
    medianDelay:med(legends,t=>t.legendAt-t.eligibleAt),medianStarsAt75:med(eligible,t=>t.eligibleStars),
    medianPeakAfter75:med(eligible,t=>t.bestEligible),medianStarsAtLegend:med(legends,t=>t.legendStars),
    qualityRounds:sum(list,t=>t.qualityRounds),qualityPass:sum(list,t=>t.qualityPass),
    qualityPct:rate(sum(list,t=>t.qualityPass),sum(list,t=>t.qualityRounds))}:{})}
 }
 const players=rows.filter(r=>r.games>0),eligible=players.filter(r=>audit(r).play.some(t=>t.wins>=75))
 return {players:players.length,eligible:eligible.length,legend:count(players,r=>audit(r).legend),
  waiting:count(eligible,r=>!audit(r).legend),below75:players.length-eligible.length,byGame}
}
function contrasts(before,after){
 assert.deepEqual(after.map(key),before.map(key))
 const pairs=after.map((y,i)=>[before[i],y])
 for(const [x,y] of pairs){
  assert.equal(x.seed,y.seed)
  assert.deepEqual(x.picks,y.picks)
  assert.deepEqual(x.schoolTime60,y.schoolTime60)
 }
 const delta=(f,cohort=pairs)=>{
  const values=cohort.map(([x,y])=>f(y)-f(x))
  assert.ok(values.every(Number.isFinite))
  return {n:values.length,mean:mean(values,v=>v),median:med(values,v=>v),up:count(values,v=>v>0),same:count(values,v=>v===0),down:count(values,v=>v<0)}
 }
 const achieved=pairs.filter(([x,y])=>audit(x).legend&&audit(y).legend)
 const reached30=pairs.filter(([x,y])=>x.wealth30!=null&&y.wealth30!=null)
 const matching=pairs.filter(([x,y])=>JSON.stringify(audit(x).reward?.stops.map(t=>[t.d,t.turn])||[])===JSON.stringify(audit(y).reward?.stops.map(t=>[t.d,t.turn])||[]))
 return {n:pairs.length,wealth:delta(r=>r.wealth),life:delta(r=>18+r.turn/4),minutes:delta(r=>normal(r).total),
  wealth30:delta(r=>r.wealth30,reached30),
  actions:delta(r=>r.actions||0),trips:delta(r=>r.trips),totalFares:delta(r=>r.fares+audit(r).travel.advance),
  travelEnergy:delta(r=>audit(r).travel.energy),shifts:delta(r=>r.shifts),games:delta(r=>r.games),
  resets:delta(r=>r.resets),highRank:delta(r=>Number(r.rank3!=null)),married:delta(r=>Number(r.married!=null)),
  legend:delta(r=>Number(!!audit(r).legend)),bothLegend:achieved.length,
  medianLegendDelay:med(achieved,([x,y])=>first(y,'legendAt')-first(x,'legendAt')),
  sameRoute:matching.length,sameRouteFare:delta(r=>r.fares+audit(r).travel.advance,matching),
  sameRouteEnergy:delta(r=>audit(r).travel.energy,matching)}
}
output.reward={};output.legend={};output.contrast={}
const rawBefore={}
for(const mode of modes){
 const id=mode+'63',current=sets[id]
 output.reward[id]=rewardStats(current)
 output.legend[id]=legendStats(current)
 if(mode==='seek'||mode==='plain')continue
 const base=mode+'62',before=rawBefore[base]=require('../../next62/endgame/'+base+'.json').rows
 output.reward[base]=rewardStats(before)
 output.legend[base]=legendStats(before)
 output.contrast[id]=contrasts(before,current)
 output.travel[base]=travelStats(before)
 const familyKeys=new Set(sets.travel63.map(key)),fam=before.filter(r=>familyKeys.has(key(r)))
 output.couple[base]=coupleStats(fam)
 output.housing[base]=housingStats(fam)
}
const keysPlain=new Set(sets.plain63.map(key)),matchedSeek=sets.seek63.filter(r=>keysPlain.has(key(r)))
output.contrast.seekVsFree=contrasts(sets.free63,sets.seek63)
output.contrast.seekVs62=contrasts(rawBefore.free62,sets.seek63)
output.contrast.seekVsPlain=contrasts(sets.plain63,matchedSeek)
output.control={plain:{...metrics(sets.plain63),reward:rewardStats(sets.plain63),travel:travelStats(sets.plain63)},
 seek:{...metrics(matchedSeek),reward:rewardStats(matchedSeek),travel:travelStats(matchedSeek)}}
output.risk={free62:cuts(rawBefore.free62),free63:cuts(sets.free63.map(as62)),seek63:cuts(sets.seek63.map(as62))}
output.runs=sum(modes,m=>sets[m+'63'].length)
