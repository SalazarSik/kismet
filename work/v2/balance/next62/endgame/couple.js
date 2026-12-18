// First disclosure only. Both stress runs use the same couple and courtship,
// then the same inputs until the disclosure dialog presents a real decision.
function qaInitPair62(r){
 const a=r.audit62
 a.pair={events:0,titles:{},trustSum:0,turns:0,minTrust:100,repairTurns:0,maxScars:0,promises:0,kept:0,expired:0}
 if(io.cheat)a.cheat={attempts:0,accepted:0,rejected:0,approaches:0,locks:0,history:[]}
}
function qaObservePair62(r){
 const a=r.audit62.pair
 if(g.partner!==1)return
 const p=qaRead62(()=>pairRead62())
 if(!(p.trust>=0&&p.trust<=100))throw Error('trust range')
 a.turns++;a.trustSum+=p.trust;a.lastTrust=p.trust
 a.minTrust=Math.min(a.minTrust,p.trust)
 a.maxScars=Math.max(a.maxScars,p.scars||0)
 if(p.repair>0)a.repairTurns++
 if(p.pact&&g.turn+1>=p.due)a.expired++
}
function qaKeepPromise62(j){
 if(qaNeglect62()||g.partner!==j)return
 const p=qaRead62(()=>pairRead62())
 if(p.pact&&qaPick(()=>meet(j),pactLabels62[p.pact])){
  if(pairRead62().pact)throw Error('pending promise')
  qaRun.audit62.pair.kept++
 }
}
function qaInfidelity62(){
 if(!io.cheat||g.partner!==1||!g.married)return
 const x=qaRun.audit62.cheat
 if(x.response||x.rejected)return
 if(g.rel[2]<45&&qaOuting60(2,false))x.approaches++
 if(affairLock62(2)){x.locks++;return}
 if(!qaPick(()=>meet(2),'Gizli buluşma'))throw Error('affair action missing')
 const p=qaRead62(()=>pairRead62()),s=g.bonds61[2]?.last
 x.attempts++;x.firstAttempt??=g.turn
 if(s==='affairYes'&&p.secret===2){x.accepted++;x.firstSuccess??=g.turn}
 else if(s==='affairNo')x.rejected++
 else throw Error('affair result '+s)
 x.history.push({turn:g.turn,state:s,trust:p.trust})
}
function qaEvent62(scene,list,k){
 const id=g.event,r=qaRun,a=r.audit62
 if(id==='couple62'){
  if(!a.pair)throw Error('partner outside family plan')
  a.pair.events++;qaBump62(a.pair.titles,scene.title)
  if(qaRead62(()=>pairRead62()).exposed){
   if(!io.cheat||a.cheat.response||list.length<2)throw Error('unexpected exposure')
   a.cheat.exposedAt=g.turn
   k=io.deny?1:0
  }
 }
 const reply=list[k].f
 if(io.neglect)qaNeglectEvent62(scene,reply)
 else reply()
 if(id==='couple62'&&g.partner===1&&qaRead62(()=>pairRead62()).pact)a.pair.promises++
 if(a.cheat?.exposedAt===g.turn&&!a.cheat.response)throw Error('exposure unanswered')
}
const qaRealResponse62=response62
response62=(j,honest,voluntary=false)=>{
 const result=qaRealResponse62(j,honest,voluntary)
 const x=qaRun.audit62.cheat
 if(!x||x.response||honest===io.deny||voluntary||j!==1)throw Error('unexpected response')
 if(!['split','distance','repair'].includes(result.reaction))throw Error('unknown response')
 x.response=result.reaction
 x.honest=honest
 return result
}
