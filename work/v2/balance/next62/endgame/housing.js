// Existing tenants still seek a one-bedroom apartment. The housing sensitivity
// starts with a room, then seeks the apartment when adoption is otherwise viable.
let qaLeaseBefore62
function qaInitHousing62(r){
 const a=r.audit62
 a.leases=[];a.evictions=[];a.leaseCash=[]
 a.housing={insufficient:0,deposits:0,depositRollovers:0,refunded:0,used:0,covered:0,spent:0,
  offers:0,discussions:0,declined:0,moves:0,shared:0,upgrades:0,tenantTurns:0,sharedTurns:0,
  vacancies:0,vacantTurns:0,roommateActions:0,helpRequests:0,helpAccepted:0,aid:0}
}
function qaBuy(j,d){
 const r=qaRun,a=r.audit62,h=a.housing
 const q=housingQuote62(j,d),cash=g.money,prev=g.house,oldDeposit=deposit62()
 if(q.due>0&&cash<q.due){h.insufficient++;return false}
 h.offers++
 const rent=j===1||j===2
 if(!qaPick(()=>propertyCard(j,d),''))return false
 if(rent&&g.married&&g.house!==j){
  const answer=qaButtons.find(b=>b.t.startsWith('Bütçe')&&!b.dis)
  if(!answer)return false
  answer.f();r.actions++;h.discussions++
  if(g.house!==j){h.declined++;return false}
 }
 if(g.house!==j||g.residence!==d)throw Error('move not resolved '+j+' '+d)
 if(cash-g.money!==q.due)throw Error('unexpected housing payment '+q.due+' vs '+(cash-g.money))
 h.moves++;h.spent+=q.due
 if(oldDeposit>0){h.refunded+=oldDeposit;h.depositRollovers++}
 if(rent){
  if(deposit62()!==q.deposit)throw Error('deposit mismatch')
  r.rent??=g.turn
  a.leases.push(g.turn);a.leaseCash.push({cash,price:q.due,deposit:q.deposit,j,d})
  h.deposits+=q.deposit
  if(j===1)h.shared++
  if(prev===1&&j===2)h.upgrades++
 }
 qaBump62(a.travel.areas,g.here)
 return true
}
function qaLease62(p){
 if(!p.rent||qaNeglect62())return
 const d=p.rent-1,r=qaRun,h=r.audit62.housing
 if(g.house===0&&(io.rentRetry||io.housing||r.rent==null))qaBuy(io.housing?1:2,d)
 else if(io.housing&&g.house===1&&g.married&&g.level>=6&&g.child<0)qaBuy(2,d)
 if(!io.housing||![1,2].includes(g.house))return
 if(!io.roomIdle&&g.house===1&&(g.lease62.vacant||g.lease62.trust<50)&&qaPick(roommateAction62,''))h.roommateActions++
 const cash=g.money
 if(qaPick(familyHelp62,'')){
  h.helpRequests++
  if(g.money>cash){h.helpAccepted++;h.aid+=g.money-cash}
 }
}
function qaBeforeHousing62(r){
 const h=r.audit62.housing
 qaLeaseBefore62=null
 if(![1,2].includes(g.house))return
 const vacant=!!g.lease62?.vacant
 qaLeaseBefore62={house:g.house,vacant,deposit:deposit62()}
 h.tenantTurns++
 if(g.house===1)h.sharedTurns++
 if(vacant)h.vacantTurns++
}
function qaAfterHousing62(r){
 if(!qaLeaseBefore62)return
 const {house,vacant,deposit}=qaLeaseBefore62,a=r.audit62,h=a.housing
 if(g.house===0)a.evictions.push(g.turn)
 if(house===1&&!vacant&&g.lease62?.vacant)h.vacancies++
 if(deposit>0&&!deposit62()){
  h.used+=deposit
  if(g.house===house)h.covered++
 }
}
function qaFinishHousing62(r){
 const h=r.audit62.housing
 h.atEnd=deposit62()
 if(h.deposits!==h.atEnd+h.refunded+h.used)throw Error('deposit reconciliation')
}
