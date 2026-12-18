// Injected only into the headless replay. Ordinary 6.2 policies do not select
// borough actions, except for the cost-free, rotating travel scenario.
function qaInitPassport63(r){
 if(stamps63().length||(g.tickets63||0)!==0)throw Error('starting passport')
 r.audit62.reward={stops:[],stamps:0,xp:0,travelSavings:0,energySavings:0,ticketsUsed:0,
  discounted:0,energyDiscounts:0,waiting:0,spent:0,earned:0,effort:0,seekFare:0,seekEnergy:0}
}
const qaActualStamp63=stamp63
stamp63=d=>{
 const x=qaRun.audit62.reward
 if(g.here!==d||!city[d])throw Error('incorrect borough')
 const seen=x.stops.some(t=>t.d===d)
 const award=io.plain?null:qaActualStamp63(d)
 if(seen){
  if(award)throw Error('repeated stamp')
  return award
 }
 const n=x.stops.length+1
 if(x.stops.at(-1)?.turn===g.turn)throw Error('second discovery')
 const xp=5+(n===3?25:n===18?100:0)
 if(!io.plain&&(!award||award.xp!==xp||award.d!==d||award.count!==n||!stamps63().includes(d)))throw Error('stamp award '+n)
 const price=localPrice[d],pay=city[d][9].money||0,en=localEffort[d]
 x.stops.push({d,turn:g.turn,price,pay,en,xp:award?.xp||0})
 x.spent+=price;x.earned+=pay;x.effort+=en;x.xp+=award?.xp||0
 return award
}
function qaTravelReceipt63(r,d,q,priorTickets){
 const x=r.audit62.reward,saved=q.saved63||0,reduced=q.energySaved63||0
 if(saved<0||reduced<0||q.en<2||reduced>2)throw Error('invalid fare reduction')
 if((g.tickets63||0)!==priorTickets-Number(!!q.ticket63))throw Error('incorrect ticket balance')
 if(q.ticket63){
  if(!priorTickets||q.bill||q.advanceFare||!saved||covered(g.job))throw Error('ticket used on covered trip')
  x.ticketsUsed++
 }else if(saved)x.discounted++
 if(reduced)x.energyDiscounts++
 x.travelSavings+=saved;x.energySavings+=reduced
}
function qaSeek63(r){
 const a=r.audit62,x=a.reward
 if(x.stops.length===city.length)return
 // Keep a 15-energy reserve to avoid the fatigue penalty. Never finance a
 // discretionary outing with a work or medical fare advance.
 for(let i=0;i<city.length;i++){
  const d=(r.b+g.turn+i)%city.length
  if(x.stops.some(t=>t.d===d))continue
  const title=city[d][6],price=localPrice[d],effort=localEffort[d]
  if(!pending62(title)||blockedAt62(title,d))continue
  const [en,bill]=fareTo(d)
  if(need(en+effort+15,bill+price)||g.here!==d&&transit(d).advanceFare)continue
  const back=io.campusReturn&&g.study&&d!==4
  if(back&&need(en+effort+15+11,bill+price+125))continue
  if(!around(d).some(v=>v[1]===borough&&v[3].includes(title)))continue
  const cash=g.money,energy=g.energy,completed=x.stops.length
  if(!qaTravel(d,'seek')||!qaPick(borough,title))throw Error('unavailable borough action '+title)
  if(pending62(title)||x.stops.length!==completed+1||x.stops.at(-1).d!==d)throw Error('no completion '+title)
  if(g.money!==cash-bill-price+(city[d][9].money||0)||g.energy!==energy-en-effort)throw Error('incorrect borough settlement '+title)
  x.seekFare+=bill;x.seekEnergy+=en
  if(back&&!qaTravel(4,'campusReturn'))throw Error('return budget failed')
  return
 }
 x.waiting++
}
function qaFinishPassport63(r){
 const x=r.audit62.reward,actual=stamps63()
 x.stamps=actual.length;x.unique=x.stops.length;x.remaining=g.tickets63||0
 if(x.stamps!==(io.plain?0:x.unique)||actual.some(d=>!x.stops.some(t=>t.d===d)))throw Error('stamp total')
 if(x.xp!==x.stamps*5+(x.stamps>=3?25:0)+(x.stamps===18?100:0))throw Error('passport xp')
 if(x.remaining+x.ticketsUsed!==(x.stamps>=3?3:0))throw Error('ticket total')
 if(x.stamps<6&&x.energySavings||x.stamps<12&&x.discounted)throw Error('early discount')
 if(!io.explore&&!io.seek&&x.unique)throw Error('unexpected local activity')
}
// Independent rolling-window check. Only rounds begun at Usta or Efsane count.
function qaObserveRank63(t,n,p,after,score){
 const mark=[7,5,6,23,3,5,40,4,5,9][n],needed=[5,4,5,5,6,4,5,5,4,5][n]
 if(mark63[n]!==mark||need63[n]!==needed||span63!==12)throw Error('quality policy')
 const active=p.level>=3,pass=active&&score>=mark
 t.qualityScore=mark;t.qualityNeeded=needed;t.qualityRounds=(t.qualityRounds||0)+Number(active)
 t.qualityPass=(t.qualityPass||0)+Number(pass)
 const history=(t.qualityHistory||'')+(active?Number(pass):'')
 t.qualityHistory=history.slice(-12)
 t.qualityStars=t.qualityHistory.split('1').length-1
 t.qualityBest=Math.max(t.qualityBest||0,t.qualityStars)
 if(t.qualityHistory!==after.form63||t.qualityStars!==after.stars63)throw Error('quality window '+n+' '+t.rounds)
 const normal=Number(t.wins>=3)+Number(t.wins>=12)+Number(t.wins>=30)
 const qualified=t.wins>=75&&t.qualityStars>=needed
 if(after.level!==Math.max(p.level,normal,qualified?4:0))throw Error('incorrect rank '+n+' '+t.rounds)
 if(t.wins>=75){
  t.eligibleAt??=g.turn;t.eligibleStars??=t.qualityStars
  t.bestEligible=Math.max(t.bestEligible||0,t.qualityStars)
 }
 if(p.level<4&&after.level===4){
  t.legendStars=t.qualityStars;t.legendForm=t.qualityHistory
 }
}
