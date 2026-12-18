// Test probes live inside the game script. They never call storage or networking.
let fareDemo60
function qaInit60(r){
 if(!fareDemo60)fareDemo60=qaFares60()
 r.snapshots60={workPay:0,recovery:0,commute:0,monthlyCash:0,ledgerMonths:0}
}
function qaLedger60(p,changes){
 const start=g.money
 let accrued=0
 for(let m=1;m<=3;m++){
  const firm=Math.floor(p.firm.cost*m/3)
  const adjustment=m===3?p.daily-p.payment-p.card.total-g.busDue:0
  g.money+=p.earned-p.base-(firm-accrued)+adjustment
  accrued=firm
  qaRun.snapshots60.ledgerMonths++
 }
 if(g.money!==start+p.cash)throw Error('monthly reconciliation')
 adjust(changes)
}
function qaStep60(r){
 const p=monthlyPlan(),n=12/io.years,x=r.snapshots60
 x.workPay+=earnedPay()*n
 x.commute+=p.items['Semtler arası ulaşım']*n
 x.recovery+=Math.min(100-g.energy,recovery())
 x.monthlyCash+=p.cash
 if(g.turn===io.years-1)x.firstYear={pay:x.workPay,games:r.games,shifts:r.shifts,low:r.low,extra:r.extra,actions:r.actions,decisions:r.decisions,recovery:x.recovery}
}
function qaEnd60(r){
 r.heart=g.heart
 if(io.mode==='ledger'&&r.snapshots60.ledgerMonths!==g.turn*3)throw Error('missing month')
}
function qaFares60(){
 const original=g
 const run=(kind,condition)=>{
  g=JSON.parse(JSON.stringify(original))
  const j=condition==='staff'?3:0,d=routesByJob[j]
  const home=kind==='local'?d:city.findIndex((s,k)=>k!==d&&(s[3]===city[d][3])===(kind==='same'))
  Object.assign(g,{here:home,residence:home,vehicle:-1,items:[],used:[],money:5000,study:condition==='student'?1:0,cardTier:0,turn:condition==='older'?io.years*47:0,job:j})
  const before=transit(d),cost=commuting(j),name=passName()
  const click=qaList(()=>passCenter()).find(b=>b.t.endsWith('abonman'))
  if(click)click.f()
  const pass=5000-g.money
  if(!covered(j)||commuting(j)||transit(d).bill||transit(d).en!==before.en)throw Error('pass')
  return {condition,kind,name,offered:!!click,pass,monthFare:cost,singleFare:kind==='local'?0:before.bill,tripEnergy:kind==='local'?0:before.en}
 }
 const result=[run('local','standard'),run('same','standard'),run('cross','standard'),run('cross','student'),run('cross','staff'),run('cross','older')]
 g=original
 return result
}
