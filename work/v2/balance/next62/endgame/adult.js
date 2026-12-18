// Inserted in 5.7 suite.js. Preserve card, work, household and venture policies.
function qaInit62(r){
 const a=r.audit62={
  play:games.map((title,n)=>({n,title,rounds:0,wins:0,score:0,peak:0,pace:[0,0,0,0],fixedSeconds:0,inputSeconds:0})),
  master:0,legend:0,relief:0,bonusXP:0,bonusCash:0,gameCash:0,
  awardXP:0,awardCash:0,claimBatches:0,dates:0,joint:0,plans:0,outings:0,anniversaries:0,
  dateAttempts:0,dateRejects:0,dateLocks:0,confessions:0,confessionRejects:0,confessionLocks:0,
  relationships:0,reasons:{},romance:[],marriageRejects:0,marriageTurns:0,longestCouple:0,longestMarriage:0,
  reconciled:0,unavailableOutings:0,proposals:0,accepted:0,losses:0,coupleTurns:0,pointUses:0,lowEnergyWork:0,unemployed:0,monthsPaid:0,
  preferred:0,peakTension:0,tenseTurns:0,tensionTurns:[0,0,0,0,0],reconcileEligible:0
 }
 qaInitTravel62(r)
 qaInitHousing62(r)
 if(qaMode.family){
  const {label,fit,dates,jealousy,priority}=qaRead62(()=>bondProfile61(1))
  a.profile={label,fit,dates,jealousy,priority}
  qaInitPair62(r)
  a.initialSpark=qaRead62(()=>spark61(1))
  if(io.neglect)a.neglect={events:0,calls:0,household:0,other:0,metTurns:0,contact:[]}
 }
 if(!g.medals60||!g.medals60.open.includes('school'))throw Error('graduation medal')
}
function qaSpendPoint60(v){
 // Call the actual skill-increase button. The empty icon is the plus sign in the headless stub.
 const before=g.abilities[v]
 qaButtons=[];skillPage()
 const candidates=qaButtons.filter(b=>b.c==='square')
 const hit=candidates[v]
 if(!hit||hit.dis||g.points<1)throw Error('unavailable skill')
 hit.f()
 if(g.abilities[v]!==before+1)throw Error('skill')
 qaRun.audit62.pointUses++
}
function qaClaim60(r){
 const available=available60()
 if(!available.length||g.dead||g.locked||g.school52||g.event)return
 const a=r.audit62,before=g.money,ids=available.map(t=>t[0])
 // Same IDs invoked by the claim-all button. No event, modal or prison interruption.
 const cash=available.reduce((s,t)=>s+(t[8]||0),0),xp=available.reduce((s,t)=>s+t[7],0)
 collect60(ids,0)
 if(!ids.every(id=>g.medals60.grants.includes(id))||g.money!==before+cash)throw Error('award settlement')
 a.awardCash+=cash;a.awardXP+=xp;a.claimBatches++
 r.actions=(r.actions||0)+1
}
function qaRoute60(j,label,pick){
 const button=qaList(()=>meet(j)).find(b=>b.t.startsWith(label))
 if(!button)return false
 const choices=qaList(button.f)
 const action=pick(choices)
 if(!action)return false
 action.f();qaRun.actions=(qaRun.actions||0)+1
 return true
}
function qaOuting60(j,special){
 if(j===1&&qaNeglect62())return false
 const label=special?'Yıl dönümünü kutla':'Birlikte vakit geçir'
 // Ordinary low cost visit: a conversation, or an anniversary memory.
 const key=(special?'gift60:':'visit60:')+j
 if(once(key)||!qaRoute60(j,label,items=>items[0]))return false
 if(!once(key))throw Error('outing')
 qaRun.audit62.outings++
 if(special)qaRun.audit62.anniversaries++
 return true
}
function qaNeglect62(){
 return io.neglect&&qaRun.audit62.marriedAt!=null
}
function qaNeglectEvent62(scene,reply){
 // Keep the ordinary seasonal response, even if it spends time with the spouse.
 const a=qaRun.audit62
 if(!qaNeglect62()||!g.married)return reply()
 const x=a.neglect,key=g.event,seen=once('met1')
 const call=key.startsWith('contact:1:'),home=key==='household'
 x.events++
 reply()
 const met=!seen&&once('met1')
 if(!call&&!home&&scene.person!==1&&!met)return
 x[call?'calls':home?'household':'other']++
 x.contact.push({turn:g.turn,key,met})
}
// Follow the first friend through adulthood. Never switch targets to manufacture
// a success. Retain 6.0's first affordable option, attempts only when unlocked.
function qaRead62(read){
 const rnd=Math.random
 Math.random=()=>{throw Error('Unexpected randomness in a test observer')}
 try{return read()}finally{Math.random=rnd}
}
function qaRelationship62(j,a,kind,reason,details={}){
 const state=g.bonds61?.[j]
 a.romance.push({turn:g.turn,kind,reason,spark:qaRead62(()=>spark61(j)),bond:g.rel[j],tension:state?.tension||0,...details})
 if(['dateNo','later','friends'].includes(reason))a.reasons[reason]=(a.reasons[reason]||0)+1
 if(state?.friends)a.friendsAt??=g.turn
}
function qaFamily(){
 const j=1,a=qaRun.audit62
 if(qaNeglect62())return
 qaKeepPromise62(j)
 if(g.rel[j]<90&&!qaOuting60(j,false))a.unavailableOutings++
 if(g.partner<0){
  const n=visits60(j).length
  if(n<3){
   const pref=a.profile.dates[n]%3
   let choice=-1
   if(dateLock60(j))a.dateLocks++
   else if(qaRoute60(j,'Buluşma planla',items=>{
    const route=io.effort&&items.find(t=>t.t===datePlaces60[n*3+pref][1])||items[0]
    if(route)choice=datePlaces60.findIndex(p=>p[1]===route.t)-3*n
    return route
   })){
    const visits=visits60(j),reason=g.bonds61?.[j]?.last
    if(choice<0||choice>2)throw Error('unknown date option '+choice)
    if(choice===pref)a.preferred++
    a.dateAttempts++;a.firstTry??=g.turn
    if(visits.length===n+1&&visits.at(-1)[0]===g.turn&&reason==='dateYes'){
     a.dates++;a.firstDate??=g.turn
    }else if(visits.length===n&&['dateNo','friends'].includes(reason))a.dateRejects++
    else throw Error('date '+reason)
    qaRelationship62(j,a,'date',reason,{choice,pref,index:n})
   }
  }
  if(visits60(j).length===3){
   if(confessionLock60(j))a.confessionLocks++
   else if(qaPick(()=>meet(j),'Hislerini açıkla')){
    const reason=g.bonds61?.[j]?.last
    a.confessions++
    if(g.partner===j&&reason==='couple'){
     if(g.turn<2)throw Error('premature partner')
     a.partnerAt??=g.turn;a.relationships++
    }else if(g.partner===-1&&['later','friends'].includes(reason))a.confessionRejects++
    else throw Error('confession '+reason)
    qaRelationship62(j,a,'confess',reason)
   }
  }
 }
 if(g.partner!==j)return
 if(!reconcileLock61(j)){
  a.reconcileEligible++
  if((io.effort||io.cheat&&a.cheat?.response)&&qaPick(()=>meet(j),'Arayı düzelt')){
   a.reconciled++
   qaRelationship62(j,a,'reconcile','try')
  }
 }
 if(!g.married&&qaPick(()=>meet(j),'Evlenme teklif et')){
  a.proposals++
  if(g.married){a.accepted++;a.marriedAt??=g.turn}
  else a.marriageRejects++
  qaRelationship62(j,a,'proposal',g.married?'yes':'no')
 }
 if(qaNeglect62())return
 if(g.married&&g.child<0&&g.level>=6&&g.house>=2)qaPick(()=>meet(j),'Aileni büyüt')
 // New relationship activities: one step after the core household actions if energy permits.
 if(g.energy>=30&&anniversary60())qaOuting60(j,true)
 if(g.energy>=30){
  const k=jointPlans60.findIndex((p,k)=>!jointLock60(j,k))
  if(k>=0&&qaRoute60(j,'Ortak hayaller',items=>items.find(t=>t.t===jointPlans60[k].title))){
   if(!once('plan60'))throw Error('joint step')
   a.joint++
  }
 }
}
function qaScore(n){
 const r=qaRun,a=r.audit62,t=a.play[n],p=practice60(n),base=qaMode.rate
 if(!base||!once('game'+n))throw Error('unplanned input '+n)
 const limit=scoreLimit[n],chance=Math.min(.98,Math.max(.05,base+.12*(1-Math.exp(-t.rounds/24))+.035*(1-p.pace)))
 const outcomes=Array.from({length:limit},()=>qaScores())
 let score=0,time=0,hand=0
 if(n===3&&!io.fixed){
  // Per-obstacle chance is calibrated against the old expected total, then play
  // until a third collision or the end of the 24 obstacles, whichever is earlier.
  let lo=0,hi=1
  for(let loop=0;loop<16;loop++){
   const q=(lo+hi)/2
   let alive=[1,0,0],expected=0
   for(let i=0;i<limit;i++){
    expected+=q*(alive[0]+alive[1]+alive[2])
    alive=alive.map((x,j)=>x*q+(alive[j-1]||0)*(1-q))
   }
   if(expected<limit*chance)lo=q;else hi=q
  }
  let hits=0
  for(const u of outcomes){if(u<lo)score++;else if(++hits>=3)break}
 }else score=outcomes.filter(v=>v<(io.fixed?base:chance)).length
 if(n===0){
  // Usually the coffee timer expires. For a perfect run, model early completion.
  const seconds=roundSeconds60(0)
  if(score===limit)hand=.85*seconds;else time=seconds
 }else if(n===1){
  // Adult memory: three 600 ms countdown ticks, five playback intervals (3..7
  // symbols), 340 ms start and 1200 ms transition, 0.4 seconds per input.
  time=1.8+5*(.34+1.2)+25*[.75,.65,.59,.53][p.pace]
  hand=.4*25*(.5+.5*score/limit)
 }else if(n===3){
  const steps=Math.min(limit,score+3)
  time=(1.76/tempo60(3))+(steps-1)*(1.13+.17/tempo60(3))
 }else if(n===8){
  // Five customers. A wrong response can be a mistake or a timeout.
  hand=score*4+(5-score)*2.5;time=(5-score)*.5*roundSeconds60(8)
 }else throw Error('unmodeled minigame '+n)
 const prev=g.money,gross=runPay(n,score)
 const noPractice=Math.floor(score*unitPay(n)*(g.strong===3?1.25:1))
 const win=Number(score>=target(n))
 t.rounds++;t.wins+=win;t.score+=score;t.peak=Math.max(t.peak,score)
 t.pace[p.pace]++;t.fixedSeconds+=time;t.inputSeconds+=hand
 r.gameSecs=(r.gameSecs||0)+[25,18,19,28,14,21,29,26,25,20][n]
 r.games++;r.wins+=win
 finish(n,score)
 const after=practice60(n)
 if(g.money-prev!==gross||after.wins!==t.wins||after.level<p.level||after.pace>after.level)throw Error('game result '+n)
 if(after.level!==bands60.filter(n=>t.wins>=n).length-1||after.pace>3)throw Error('progression '+n)
 if(after.level>=3&&t.masterAt==null){
  t.masterAt=g.turn;t.masterRound=t.rounds;t.masterWins=t.wins
  a.masterAt??=g.turn;a.masterAge??=age()
 }
 if(after.level>=4&&t.legendAt==null){
  t.legendAt=g.turn;t.legendRound=t.rounds;t.legendWins=t.wins
  a.legendAt??=g.turn;a.legendAge??=age()
 }
 if(after.level>=4&&t.masterAt==null)throw Error('skipped mastery')
 t.level=after.level
 t.bonusCash=(t.bonusCash||0)+gross-noPractice
 t.bonusXP=(t.bonusXP||0)+(score?p.xp:0)
 t.easy=(t.easy||0)+Number(p.pace<Math.min(p.level,3))
 if(after.pace<p.pace)a.relief++
 a.bonusCash+=gross-noPractice;a.gameCash+=gross;a.bonusXP+=score?p.xp:0
}
function qaCouple62(a){
 if(a.previousCouple&&g.partner<0){
  a.losses++;a.firstLoss??=g.turn
  if(a.previousMarriage)a.divorces=(a.divorces||0)+1
  qaRelationship62(1,a,'separation',a.previousMarriage?'married':'together')
 }
 a.previousCouple=g.partner>=0
 a.previousMarriage=!!g.married
}
function qaBefore62(r){
 const a=r.audit62
 qaBeforeTravel62(r)
 qaBeforeHousing62(r)
 if(qaMode.family)qaObservePair62(r)
 qaCouple62(a)
 a.currentCouple=g.partner>=0?(a.currentCouple||0)+1:0
 a.currentMarriage=g.married?(a.currentMarriage||0)+1:0
 a.longestCouple=Math.max(a.longestCouple,a.currentCouple)
 a.longestMarriage=Math.max(a.longestMarriage,a.currentMarriage)
 if(g.partner>=0){
  a.coupleTurns++
  const tension=g.bonds61?.[g.partner]?.tension||0
  a.peakTension=Math.max(a.peakTension,tension)
  a.tensionTurns[tension]++
  if(tension>=2)a.tenseTurns++
 }
 if(g.married)a.marriageTurns++
 if(g.married&&qaNeglect62()&&g.turn>a.marriedAt&&once('met1')){
  if(!a.neglect.contact.some(v=>v.met&&v.turn===g.turn))throw Error('voluntary contact after marriage')
  a.neglect.metTurns++
 }
 if(g.job<0&&!g.retired&&qaMode.job!=null)a.unemployed++
 if(g.job>=0&&!once('shift')&&g.energy<18)a.lowEnergyWork++
 if(g.job>=0&&once('shift'))a.monthsPaid+=3
 if(g.turn===48)a.rank30=g.rank
}
function qaAfter62(r){
 qaAfterHousing62(r)
 qaCouple62(r.audit62)
 if(g.partner>=0)r.audit62.peakTension=Math.max(r.audit62.peakTension,g.bonds61?.[g.partner]?.tension||0)
}
function qaFinish62(r){
 const a=r.audit62,m=g.medals60
 qaFinishTravel62(r)
 qaFinishHousing62(r)
 a.grants=m.grants.slice();a.badges=m.open.slice()
 if(new Set(a.grants).size!==a.grants.length||a.grants.some(id=>!a.badges.includes(id)))throw Error('medals')
 if(qaMode.family){
  a.finalSpark=qaRead62(()=>spark61(1))
  a.finalBond=g.rel[1]
  a.finalFriends=!!g.bonds61?.[1]?.friends
 }
 delete a.previousCouple;delete a.previousMarriage
 a.legend=a.play.filter(t=>t.legendAt!=null).length
 a.master=a.play.filter(t=>t.masterAt!=null).length
 a.plans=jointPlans60.filter((p,k)=>plan60(k)?.step===3).length
 a.finalPartner=g.partner>=0;a.finalMarried=g.married
 a.distinctGames=a.play.filter(t=>t.rounds).length
 a.play=a.play.filter(t=>t.rounds)
 a.districts=m.areas.length
 if(a.accepted&&a.dates<3)throw Error('relationship')
}
