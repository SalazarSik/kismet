// Inserted in 5.7 suite.js. Preserve card, work, household and venture policies.
function qaInit60(r){
 const a=r.audit60={
  play:games.map((title,n)=>({n,title,rounds:0,wins:0,score:0,peak:0,pace:[0,0,0,0],fixedSeconds:0,inputSeconds:0})),
  master:0,relief:0,bonusXP:0,bonusCash:0,gameCash:0,
  awardXP:0,awardCash:0,claimBatches:0,dates:0,joint:0,plans:0,outings:0,anniversaries:0,
  proposals:0,accepted:0,losses:0,coupleTurns:0,pointUses:0,lowEnergyWork:0,unemployed:0,monthsPaid:0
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
 qaRun.audit60.pointUses++
}
function qaClaim60(r){
 const available=available60()
 if(!available.length||g.dead||g.locked||g.school52||g.event)return
 const a=r.audit60,before=g.money,ids=available.map(t=>t[0])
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
 const label=special?'Yıl dönümünü kutla':'Birlikte vakit geçir'
 // Ordinary low cost visit: a conversation, or an anniversary memory.
 const key=(special?'gift60:':'visit60:')+j
 if(once(key)||!qaRoute60(j,label,items=>items[0]))return false
 if(!once(key))throw Error('outing')
 qaRun.audit60.outings++
 if(special)qaRun.audit60.anniversaries++
 return true
}
function qaFamily(){
 const j=1,a=qaRun.audit60
 if(g.rel[j]<90)qaOuting60(j,false)
 if(g.partner<0){
  const n=visits60(j).length
  // First available date option, once per season. Only use the first school friend.
  if(n<3&&!dateLock60(j)&&qaRoute60(j,'Buluşma planla',items=>items[0])){
   const visits=visits60(j)
   if(visits.length!==n+1||visits.at(-1)[0]!==g.turn)throw Error('date')
   a.dates++;a.firstDate??=g.turn
  }
  if(!confessionLock60(j)&&qaPick(()=>meet(j),'Hislerini açıkla')){
   if(g.partner!==j||visits60(j).length!==3||g.turn<2)throw Error('unearned partner')
   a.partnerAt??=g.turn
  }
 }
 if(g.partner!==j)return
 if(!g.married&&qaPick(()=>meet(j),'Evlenme teklif et')){
  a.proposals++
  if(g.married){a.accepted++;a.marriedAt??=g.turn}
 }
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
 const r=qaRun,a=r.audit60,t=a.play[n],p=practice60(n),base=qaMode.rate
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
 if(!t.masterAt&&after.level===3)t.masterAt=g.turn
 if(after.pace<p.pace)a.relief++
 a.bonusCash+=gross-noPractice;a.gameCash+=gross;a.bonusXP+=score?p.xp:0
}
function qaBefore60(r){
 const a=r.audit60
 if(g.partner>=0)a.coupleTurns++
 if(g.job<0&&!g.retired&&qaMode.job!=null)a.unemployed++
 if(g.job>=0&&!once('shift')&&g.energy<18)a.lowEnergyWork++
 if(g.job>=0&&once('shift'))a.monthsPaid+=3
 if(g.turn===48)a.rank30=g.rank
}
function qaAfter60(r,partner){
 if(partner>=0&&g.partner<0)r.audit60.losses++
}
function qaFinish60(r){
 const a=r.audit60,m=g.medals60
 a.grants=m.grants.slice();a.badges=m.open.slice()
 if(new Set(a.grants).size!==a.grants.length||a.grants.some(id=>!a.badges.includes(id)))throw Error('medals')
 a.master=a.play.filter(t=>t.masterAt!=null).length
 a.plans=jointPlans60.filter((p,k)=>plan60(k)?.step===3).length
 a.finalPartner=g.partner>=0;a.finalMarried=g.married
 a.distinctGames=a.play.filter(t=>t.rounds).length
 a.play=a.play.filter(t=>t.rounds)
 a.districts=m.areas.length
 if(a.accepted&&a.dates<3)throw Error('relationship')
}
