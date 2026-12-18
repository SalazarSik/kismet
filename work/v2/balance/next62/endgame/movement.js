// Movement and menu observers: use game quotes and menu callbacks. No random draws.
function qaBump62(obj,k,amount=1){obj[k]=(obj[k]||0)+amount}
function qaInitTravel62(r){
 r.audit62.travel={start:g.here,areas:{[g.here]:1},seasons:{},actions:{},purpose:{},activities:{},transport:{},
  requested:0,already:0,energy:0,paid:0,advance:0,denied:0,workBlocked:0,activityDenied:0,reasons:{},unavailable:{},
  parkAdvances:0,workAdvances:0,twoAdvances:0,settled:0,deniedPurpose:{},out:0,earned:0,base:0,commuting:0}
 if(io.explore)r.audit62.explore={areas:{},successful:0,missed:0,activityEnergy:0,bonus:0,travelEnergy:0,paid:0}
 qaSeasonal62.clear()
}
const qaSeasonal62=new Set()
function qaTravel(d,why){
 const r=qaRun,a=r.audit62.travel
 if(!city[d])throw Error('unknown location '+d)
 a.requested++
 if(g.here===d){a.already++;return true}
 const {bill,en,mode,advanceFare=0,fareKey}=transit(d)
 const {money,energy,here,busDue}=g
 if(advanceFare&&once(fareKey))throw Error('duplicate fare advance')
 depart(d)
 if(g.here===d){
  if(money-g.money!==bill||energy-g.energy!==en||g.busDue!==busDue+advanceFare)throw Error('travel receipt')
  if(advanceFare){
   if(!once(fareKey))throw Error('unused fare key')
   if(fareKey==='workFare62')a.workAdvances++
   else if(fareKey==='parkFare62'&&d===8&&g.heart<=74)a.parkAdvances++
   else throw Error('unknown fare advance')
  }
  r.fares+=bill;r.trips++;a.energy+=en;a.paid+=bill;a.advance+=advanceFare
  qaBump62(a.areas,d);qaBump62(a.transport,mode);qaBump62(a.purpose,why)
  return true
 }
 if(g.money!==money||g.energy!==energy||g.here!==here||g.busDue!==busDue)throw Error('blocked travel charged')
 if(g.energy<en)r.energyBlock++
 else if(bill>0&&g.money<bill)r.cashBlock++
 else throw Error('unexplained travel lock')
 a.denied++
 qaBump62(a.deniedPurpose,why)
 if(why==='work')a.workBlocked++
 return false
}
function qaBlocked62(name,lock){
 const a=qaRun.audit62.travel
 a.activityDenied++
 const reason=String(lock||'')
 qaBump62(a.reasons,/enerji/i.test(reason)?'energy':/bakiye|para|₺/i.test(reason)?'cash':/mevsim/i.test(reason)?'season':'other')
 qaBump62(a.unavailable,name)
 return false
}
function qaPerformed62(name){
 const a=qaRun.audit62.travel
 if(qaSeasonal62.has(name))throw Error('duplicate activity '+g.turn+' '+name)
 qaSeasonal62.add(name)
 qaBump62(a.actions,g.here)
 qaBump62(a.activities,name)
}
function qaMapList62(open,title){
 const access=open===blackMarket?underworld:open
 const row=around(g.here).find(t=>t[1]===access)
 if(!row||title&&!row[3].includes(title)){qaButtons=[];return []}
 if(open===blackMarket){
  const buy=qaList(underworld).find(b=>b.t==='Karaborsa')
  if(!buy)return []
  return qaList(buy.f)
 }
 return qaList(row[1])
}
function qaPick(open,text){
 const match=t=>typeof text==='string'?t.startsWith(text):text(t)
 const onMap=qaRun.audit62&&[campus,home,shop,cafe,park,jobDesk,project,blackMarket,borough].includes(open)
 const b=(onMap?qaMapList62(open,open===blackMarket?'Karaborsa':text):qaList(open)).find(b=>match(b.t))
 if(!b){
  if(onMap)qaBlocked62(text,qaButtons.find(b=>match(b.t))?.dis)
  return false
 }
 if(onMap)qaPerformed62(b.t)
 qaRun.actions=(qaRun.actions||0)+1
 b.f()
 return true
}
function qaGame62(n,duty){
 const name=acts[n],before=qaRun.games
 if(g.here!==(duty?routesByJob[g.job]:defaultGameTown(n)))throw Error('wrong venue for '+n)
 const b=qaMapList62(duty?jobDesk:campus,name).find(x=>x.t.startsWith((duty?'İş görevi · ':'')+name))
 if(!b)return qaBlocked62(name,qaButtons.find(x=>x.t.includes(name))?.dis)
 if(once('game'+n)||gameLock(n)||need(playCost(n)))throw Error('unavailable game '+n)
 b.f()
 if(qaRun.games!==before+1||!once('game'+n))throw Error('game not started '+n)
 qaPerformed62(name)
 return true
}
function qaBeforeTravel62(r){
 const a=r.audit62.travel
 qaBump62(a.seasons,g.here)
 qaSeasonal62.clear()
}
function qaBudget62(r,plan){
 const t=r.audit62.travel
 r.daily=(r.daily||0)+plan.daily
 t.base+=plan.base*3;t.out+=plan.out;t.earned+=plan.earned*3;t.commuting+=plan.items['Semtler arası ulaşım']*3
 if(once('workFare62')&&once('parkFare62'))t.twoAdvances++
 t.settled+=g.busDue
}
function qaExplore62(){
 // After routine obligations, seek one unlocked local activity per quarter.
 // Rotate by season and origin. Skip paid attractions. A normal trip may cost money.
 const x=qaRun.audit62.explore
 for(let n=0;n<city.length;n++){
  const d=(qaRun.b+g.turn+n)%city.length,title=city[d][6],effort=localEffort[d]
  if(localPrice[d]||!pending62(title)||blockedAt62(title,d))continue
  const [cost,fare]=fareTo(d)
  if(need(effort+cost,fare))continue
  if(!around(d).some(t=>t[1]===borough&&t[3].includes(title)))continue
  const travel=qaRun.audit62.travel,prior=travel.paid+travel.advance
  if(!qaTravel(d,'explore'))throw Error('route preview failed')
  const {money,energy}=g
  if(!qaPick(borough,title)||pending62(title)||energy-g.energy!==effort||g.money<money)throw Error('activity not settled '+title)
  qaBump62(x.areas,d)
  x.successful++;x.bonus+=g.money-money;x.activityEnergy+=effort
  x.travelEnergy+=cost;x.paid+=travel.paid+travel.advance-prior
  return
 }
 x.missed++
}
function qaCare(){
 if(g.here===g.residence&&g.energy<100&&(g.energy<76||g.heart<85||g.mood<65))qaPick(home,'Dinlen')
 if(g.here===1&&(g.energy<35||g.mood<46))qaPick(cafe,'Kahve molası')
 if(g.heart<=74){
  if(g.money>5000){if(qaTravel(2,'health'))qaPick(shop,'Sağlık kontrolü')}
  else if(g.here===8||g.energy>=30&&qaTravel(8,'park'))qaPick(park,'Uzun yürüyüş')
 }
 if(g.mood<44)qaOuting60(1,false)
}
function qaFinishTravel62(r){
 const a=r.audit62.travel
 a.distinctAreas=Object.keys(a.areas).length
 a.activeAreas=Object.keys(a.actions).length
 if(a.advance!==a.settled||!Number.isFinite(a.commuting))throw Error('seasonal fare mismatch')
 if(a.requested!==r.trips+a.already+a.denied||a.paid!==r.fares||r.energyBlock+r.cashBlock!==a.denied)throw Error('travel totals')
}
