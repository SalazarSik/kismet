// Only replace rendering, storage and physical game input. Button callbacks still execute game code.
if(io.scenario==='control'&&io.args[3]==='schoolActive')contractRisk57=()=>0
const matchMedia=()=>({matches:true})
let qaButtons=[],qaRand,qaScores,qaRun,qaMode
function qaCapture(t,f,dis,c){qaButtons.push({t,f,dis,c});return ''}
option=(k,t,d,f,lock)=>qaCapture(t,f,!!lock,'choice')
detail=(t,body,block,run)=>{if(!block)run()}
modal=save=mapChips=tone=()=>{}
render=()=>syncCircle()
cityButtons=avatar=i=impact=eventPortrait=diaryEntry=infoButton=propertyArt=vehicleArt=()=>''
discover=()=>rememberLeads()
function qaList(open){qaButtons=[];open();return qaButtons.filter(x=>!x.dis)}
function qaPick(open,text){const b=qaList(open).find(b=>typeof text==='string'?b.t.startsWith(text):text(b.t));if(b){qaRun.actions=(qaRun.actions||0)+1;b.f()}return !!b}
function qaSeed(n){return ()=>{n=(n+0x6D2B79F5)|0;let x=Math.imul(n^(n>>>15),1|n);x^=x+Math.imul(x^(x>>>7),61|x);return ((x^(x>>>14))>>>0)/4294967296}}
const realVerdict=verdict,realDemand=deliveryDemand,realAgreement=partnerAgrees
verdict=(j,...args)=>{
 const t=realVerdict(j,...args)
 if(t){
  if(t!==sentenceTerm(j,g.convictions))throw Error('term')
  if(!g.convictions){qaRun.firstTerm=t;qaRun.firstCrime=j}
  qaRun.lastTerm=t
 }
 return t
}
deliveryDemand=(k,b)=>{
 const n=realDemand(k,b)
 qaRun['orders'+n]=(qaRun['orders'+n]||0)+1
 return n
}
partnerAgrees=topic=>{
 const yes=realAgreement(topic)
 const field=(g.event==='household'?'event':'talk')+(yes?'Yes':'No')
 qaRun[field]=(qaRun[field]||0)+1
 return yes
}
function qaResolve(){
 let cnt=0
 while(g.event){
  const list=qaList(reply).filter(b=>b.c==='choice')
  if(!list.length||++cnt>5)throw Error('event '+g.event)
  const k=g.event.startsWith('pitch:')&&qaMode.projects?0:Math.floor(qaRand()*list.length)
  const title=eventInfo().title
  if(g.event.startsWith('life57:')){
   if(age()<40||list.length!==2||(qaRun.chapters||=[]).includes(g.event))throw Error('chapter '+g.event)
   qaRun.chapters.push(g.event)
  }
  qaRun.titles.add(title)
  if(g.turn>=88){qaRun.after++;if(!qaRun.before.has(title))qaRun.newTitles.add(title)}else qaRun.before.add(title)
  if(g.event==='challenge')qaRun.challenges=(qaRun.challenges||0)+1
  qaRun.decisions++;list[k].f()
  if(progress55())qaRun.firstStep??=g.turn
  if(flag('overcome'))qaRun.overcomeAt??=g.turn
 }
}
function qaTravel(d){
 if(g.here===d)return true
 let {bill,en}=transit(d)
 depart(d)
 if(g.here===d){qaRun.fares+=bill;qaRun.trips++;return true}
 if(g.energy<en)qaRun.energyBlock++
 else if(bill>0&&g.money<bill)qaRun.cashBlock++
 else throw Error('transit')
 return false
}
function qaStart(j){
 if(applicationLock(j))return
 const b=qaList(()=>interview(j)).filter(b=>b.c==='choice').at(-1)
 if(!b)throw Error('interview')
 b.f();qaRun.applications++
 if(g.job===j){qaRun.start??=g.turn;if(j===17)qaRun.tech??=g.turn}
}
function qaScore(n){
 let s=0
 for(let k=0;k<(scoreLimit[n]||10);k++)s+=qaScores()<qaMode.rate
 qaRun.gameSecs=(qaRun.gameSecs||0)+[25,18,19,28,14,21,29,26,25,20][n];qaRun.games++;if(s>=target(n))qaRun.wins++
 finish(n,s)
}
coffee=()=>qaScore(0);memory=()=>qaScore(1);arcade=qaScore;cashier=()=>qaScore(8)
if(['jobs','founders','managed52'].includes(io.args[3])){route=()=>qaScore(4);kitchen=()=>qaScore(5);beat=()=>qaScore(6);pigment=()=>qaScore(7)}
function qaPoints(){
 while(g.points>0){
  const a=g.abilities,j=qaMode.academic&&g.abilities[4]<5?4:jobs[g.job]?.s??1
  const v=a[j]<8?j:a.indexOf(Math.min(...a))
  if(a[v]>=10)break
  a[v]++;g.points--;checkGoal();commit()
 }
}
function qaCare(){
 let near=k=>amenities[g.here].includes(k)
 if(g.here===g.residence&&g.energy<100&&(g.energy<76||g.heart<85||g.mood<65))qaPick(home,'Dinlen')
 if(near(6)&&(g.energy<35||g.mood<46))qaPick(cafe,'Kahve molası')
 if(g.heart<=74){
  if(near(3)&&g.money>5000)qaPick(shop,'Sağlık kontrolü')
  else if(near(5)||g.energy>=30&&qaTravel(0))qaPick(park,'Uzun yürüyüş')
 }
 if(g.mood<44)qaPick(()=>meet(1),'Birlikte vakit geçir')
}
function qaStudy(){
 if(!g.degree&&!g.study&&g.money>=tuition53()&&(amenities[g.here].includes(1)||qaTravel(4)))qaPick(campus,'Üniversiteye kaydol')
 if(qaMode.safe&&(!g.study||g.stampsStudy>=Math.ceil(g.study/2)||g.energy<42))return
 if (g.study&&g.stampsStudy<8&&(amenities[g.here].includes(1)||qaTravel(4)))qaPick(campus,'Kütüphanede çalış')
 if(io.scenario==='studentJob'&&g.study&&amenities[g.here].includes(1)){
  if(qaPick(campus,'Ders asistanlığı')||qaPick(campus,'Kütüphane nöbeti'))qaRun.gigs55=(qaRun.gigs55||0)+1
 }
}
function qaFamily(){
 const who=()=>meet(1)
 if(g.rel[1]<90)qaPick(who,'Birlikte vakit geçir')
 if(g.partner<0&&g.rel[1]>=65)qaPick(who,'Hislerini açıkla')
 if(g.partner===1&&!g.married)qaPick(who,'Evlenme teklif et')
 if(g.married&&g.child<0&&g.level>=6&&g.house>=2)qaPick(who,'Aileni büyüt')
}
function qaBuy(j,d){if(g.money+houseSale(g.house)>=Math.round(housePrices[j]*factor(d)))qaPick(()=>propertyCard(j,d),'')}
function qaActivities(p){
 if(p.idle)return
 qaPoints()
 if(p.study&&p.delay&&!g.degree)qaStudy()
 if(p.job!=null&&!g.retired){
  if(g.job>=0&&age()>=60&&p.retire!==false)qaPick(career,'Emekli ol')
  if(!g.retired&&(!p.delay||!g.study)){
   if(g.job<0)qaStart(p.job)
   if(p.academic&&g.degree&&g.job!==4){
    if(g.records[1]<4&&g.energy>=55&&(amenities[g.here].includes(1)||qaTravel(4)))gamePage(1,'')
    qaStart(4)
    if(g.job===4)qaRun.prof??=g.turn
   }
   if(p.tech&&g.job!==17){
    if(policy==='base'&&!has('pc')&&g.level>=3&&g.money>=17500)qaPick(goods,t=>t.includes('Bilgisayar'))
    if(g.skill<50&&g.here===g.residence)qaPick(home,'Kendi başına çalış')
    qaStart(17)
   }
   if(g.job>=0&&(!(p.skip||p.coast&&g.rank===3)||g.miss===2)){
    const d=routesByJob[g.job],n=jobs[g.job].game
    if(qaTravel(d)){
     if(p.rate&&!once('game'+n)&&!gameLock(n)&&!need(playCost(n)))gamePage(n,'')
     if(!once('shift'))qaPick(shiftOptions,'Vardiyayı tamamla')
     if(p.extra&&g.energy>=(p.safe?41:26))qaPick(cafe,'Ek vardiya al')
    }else if(g.money<transit(d).bill&&transit(d).bill>0)qaRun.workBlocked++
   }
   qaPoints()
   if(g.job>=0&&g.rank<3&&promotion(g.job,g.rank).every(x=>x[1]))qaPick(career,'Terfi ·')
  }
 }
 if(p.study&&!p.delay&&!g.degree)qaStudy()
 if(p.dark){
  if (!p.light&&g.shadow>0&&!has('seal'))qaPick(blackMarket,'Kaçak madde')
  if(!p.light&&g.shadow>=3&&!has('mask'))qaPick(blackMarket,'Ruhsatsız silah')
  if(!g.suspended&&(!p.steady||g.heat<=12)){const b=qaList(underworld).filter(b=>['Şüpheli teslimat','Kaçak madde ağı','Silah kaçakçılığı','Çete hesaplaşması'].includes(b.t)).at(-1)
   if(b){const m=g.money;b.f();qaRun.darkCash+=g.money-m;qaRun.darkAttempts++
    if(g.money<m){if(m-g.money>460000)qaRun.seizures=(qaRun.seizures||0)+1;qaRun.losses=(qaRun.losses||0)+1;qaRun.cost=(qaRun.cost||0)+m-g.money}
   }}
 }
 if(g.locked)return
 if(p.projects){
  const j=circuits.findIndex((c,j)=>projectOpen(j)&&g.trips[j]<3)
  if(j>=0){const leg=circuits[j][2][g.trips[j]];if(qaTravel(leg[0]))qaPick(project,leg[1])}
 }
 if(p.rent&&g.house===0&&qaRun.rent==null){qaBuy(2,p.rent-1);if(g.house===2)qaRun.rent=g.turn}
 if(p.own&&g.house<3)qaBuy(3,p.own-1)
 if(p.car&&g.vehicle<0&&g.money>=motors[4][2]){listing(4);if(g.vehicle===4)qaRun.car=g.turn}
 if(p.expansion&&g.rank===3&&g.job===0){
  const next=cafeBranches.find(([key])=>!flag(key))
  if(next&&g.money>=next[2]){
   const balance=g.cardDebt
   if(policy==='early'&&g.cardDebt&&g.money>=next[2]+g.cardDebt){
    qaRun.branchPayment=g.cardDebt;cardPayment(g.cardDebt)
   }
   if(debtTotal()&&(typeof payCardPrincipal!=='function'||g.money<next[2]+balance||g.term||g.arrears)){
    qaRun.hold??=[];qaRun.hold.push({turn:g.turn,debt:debtTotal(),card:g.cardDebt,extra:g.money-next[2]})
   }
   qaPick(business,next[1])
   if(flag(next[0])){(qaRun.opened??=[]).push(g.turn);if(balance)qaRun.branchPayment=balance}
  }
 }
 if(p.director||p.hands)g.cafes.forEach((b,k)=>{
  if(!b)return
  const open=()=>manageCafe(k)
  if(b.menu!==cafeAreas[k][5])qaPick(open,menuNames[cafeAreas[k][5]])
  if(p.director&&b.crew!==2)qaPick(open,crewNames[2])
  if(p.hands){
   if(p.adapt&&b.slump&&!b.delivery)qaPick(open,'Paket servise geç')
   if(b.fault){if(g.energy>=42)qaPick(open,'Onarımı ekiple yönet');else qaPick(open,'Servis çağır')}
   if(b.condition<63)qaPick(open,'Ekipman bakımı')
   if((b.loyalty<84||b.morale<62)&&g.energy>=32)qaPick(open,'Şubede çalış')
   if(b.morale<48)qaPick(open,'Ekibe prim ver')
  }
 })
 if(p.luxury&&(!p.expansion||flag('fifthCafe'))){
  if(g.vehicle<0&&g.money>=motors.at(-1)[2]){listing(motors.length-1);if(g.vehicle>=0)qaRun.sport=g.turn}
  if(g.vehicle>=0&&g.house<5){qaBuy(5,6);if(g.house===5)qaRun.villa=g.turn}
 }
 if(p.family)qaFamily()
 if(p.chat&&g.married&&g.talkUntil<=g.turn){
  if([0,4,1].includes(g.spouseWork))qaPick(familyTable,'Birlikte ilanlara bak')
  else if(g.thriftUntil<=g.turn)qaPick(familyTable,'Ev bütçesini gözden geçir')
 }
 if(!p.noCare)qaCare()
 qaPoints()
}
const qaPlans={
 ...(['jobs','founders','managed52'].includes(io.args[3])?Object.fromEntries(jobs.map((q,j)=>['job'+j,{job:j,rate:.55,controlled:true}])):{}),
 ...(true?{
 expand:{job:0,rate:.55,luxury:true,expansion:true},
 managed:{job:0,rate:.55,luxury:true,expansion:true,director:true},
 hands:{job:0,rate:.55,luxury:true,expansion:true,hands:true},
 adapt:{job:0,rate:.55,luxury:true,expansion:true,hands:true,adapt:true},chat:{job:0,rate:.55,rent:1,family:true,chat:true},
 steady:{dark:true,steady:true},light:{dark:true,light:true}
 }:{}),
 rich:{job:0,rate:.55,tech:true,luxury:true},richCafe:{job:0,rate:.55,luxury:true},academic:{job:0,rate:.55,study:true,safe:true,academic:true},extraCare:{job:0,rate:.55,extra:true},limitCare:{job:0,rate:.55,extra:true,safe:true},
 safe:{job:0,rate:.55,study:true,safe:true},limit:{job:0,rate:.55,extra:true,safe:true,noCare:true},coast:{job:0,rate:.55,coast:true},car:{job:0,rate:.55,car:true},basicCar:{job:0,car:true},
 idle:{idle:true},care:{},shift:{job:0},skip:{job:0,skip:true},ignore:{job:0,noCare:true},
 weak:{job:0,rate:.2},cafe:{job:0,rate:.55},expert:{job:0,rate:.9},hustle:{job:0,rate:.55,extra:true,noCare:true},
 park:{job:19,rate:.55},cashier:{job:5,rate:.55},rent:{job:0,rate:.55,rent:1,family:true},budget:{job:0,rate:.55,rent:11,family:true},
 buy:{job:0,rate:.55,own:11,family:true},study:{job:0,study:true,delay:true,rate:.55},both:{job:0,study:true,rate:.55},
 tech:{job:0,tech:true,rate:.55},projects:{job:0,tech:true,projects:true,rate:.55},dark:{dark:true},late:{job:0,rate:.55,retire:false}
}
const run52=io.args[3],child52=['school','schoolActive'].includes(run52),policy=({school:'both',schoolActive:'active',managed52:'founders'})[run52]||run52||'base'
const withCard=['card','both','smart','oldBoth','early','minimum','jobs','founders','active','growth','perks'].includes(policy),withLoan=['loan','both','smart','oldBoth','early','minimum','jobs','founders','active','growth','perks'].includes(policy)
notify=()=>{}
function qaFinances(p){
 const r=qaRun
 // First 3 years: one buffer loan if cash falls below 60k. Largest eligible amount up to 25k.
 if(withLoan&&!r.loan&&g.turn<(p.controlled?36:12)&&g.worked&&g.money<60000){
  for(const amount of [25000,10000]){
   const plan=loanPlan(amount,12)
   if(plan.block)continue
   const cash=g.money
   if(!qaPick(()=>loanDesk(amount,12),'Kredi çek')||g.money!==cash+amount)throw Error('loan')
   r.loan=amount;r.loanFee=plan.total-amount;r.loanTurn=g.turn;break
  }
 }
 // One shared wish list, same triggers and order in every shopping policy.
 if(policy==='growth'&&!r.bigLoan&&g.turn>=68&&g.turn<168&&!debtTotal()){
  for(const sum of [...cashOffers].reverse()){
   if(sum<200000)break
   const plan=loanPlan(sum,36)
   if(plan.block)continue
   if(!qaPick(()=>loanDesk(sum,36),'Kredi çek'))throw Error('large loan')
   r.bigLoan=sum;r.bigCost=plan.total-sum;r.loanRating=g.creditScore;break
  }
 }
 if(g.turn<2||io.scenario==='noShop')return
 const targets=[['shoes',1,1],['bed',1,3],['shoes',2,6],['shoes',3,12]]
 if(p.tech)targets.push(['pc',1,3],['pc',2,8],['pc',3,15])
 for(const [id,n,lvl] of targets){
  if(policy==='perks'&&n===3&&g.cardTier<3&&age()<45)continue
  const bed=id==='bed'
  if(g.level<lvl||(bed?has(id):gearRank(id)>=n))continue
  const [name,cost]=bed?['Yatella Flex',12000]:kit[id].models[n-1]
  const useCard=withCard&&!cardBlock(cost)
  if(!useCard&&g.money<cost)continue
  const offer=qaList(goods).find(b=>b.t.includes(name))
  if(!offer)throw Error('missing '+name)
  const cash=g.money,debt=g.cardDebt
  if(useCard){
   // Open checkout without clicking the cash button. Then invoke the real card confirmation.
   const saved=detail;detail=()=>{}
   const button=qaList(offer.f).find(b=>b.t.includes('Kartla öde'))
   detail=saved
   if(!button)throw Error('checkout')
   button.f()
   r.onCard+=cost;r.rewards=(r.rewards||0)+g.money-cash
  }else offer.f()
  if(!(bed?has(id):gearRank(id)===n)||g.cardDebt-debt!==(useCard?cost:0)||cash-g.money!==(useCard?(typeof cashReward==='function'?-cashReward(cost):0):cost))throw Error('invalid purchase '+name)
  r.goodsCost+=cost
 }
 if(policy==='perks'&&tierPerk()&&g.energy>=30){
  const invite=qaList(memberInvites).find(b=>b.c==='choice')
  if(invite){
   const choice=qaList(invite.f).filter(b=>b.c==='choice')[g.cardTier===3?0:1]
   choice.f();r.invites=(r.invites||0)+1
  }
 }
 if(policy==='smart'&&g.cardDebt&&g.money>=g.cardDebt+10000){
  cardPayment(g.cardDebt);if(g.cardDebt)throw Error('payment')
 }
}
function qaVenture(r){
 const j=g.job
 if(j>0&&g.energy>=32&&once('shift')&&g.rank>=g.portfolio[j]&&g.portfolio[j]<3){
  qaPick(()=>tradeDesk(j),'Portföye ekle')
 }
 if(j>0&&g.rank>=2&&!g.firm&&g.portfolio[j]>=2&&g.money>=firmPrice(j)+60000){
  qaPick(()=>tradeDesk(j),ventures[j][0]+' kur')
  if(g.firm)r.startedFirm=g.turn
 }
 if(!g.firm)return
 const f=g.firm
 if(run52==='managed52'){
  const lean=market52().crisis&&g.energy>=37
  if(!!f.lean!==lean)qaPick(firmDesk,lean?'Küçük ekibe geç':'Tam ekibe dön')
  if(f.loss>startupBook().limit*.65&&g.money>firmPrice(f.id))qaPick(firmDesk,'Sermaye ekle')
 }
 if(f.level<3&&g.money>=firmPrice(f.id)*f.level*.35+60000)qaPick(firmDesk,'Kapasiteyi artır')
 if(g.energy<26)return
 const k=run52==='managed52'&&market52().crisis?0:f.wins>=2&&f.rep<40&&g.energy>=30?2:g.energy>=38&&!firmOffer(1).lock&&firmOffer(1).market!==1&&g.turn%3!==0?1:0
 if(firmOffer(k).lock)return
 const old=g.money
 firmJob(k)
 r.actions=(r.actions||0)+1
 r.gigs=(r.gigs||0)+1
 if(k===1&&g.money<old)r.loss=(r.loss||0)+1
}
function qaLife(tag,b,k){
 const seed=123456+100*k+b,p=qaMode=qaPlans[tag]
 Math.random=qaSeed(seed);qaRand=qaSeed(seed+1000000);qaScores=qaSeed(seed+2000000)
 const r=qaRun={tag,b,k,seed,decisions:0,applications:0,trips:0,fares:0,cashBlock:0,energyBlock:0,workBlocked:0,games:0,wins:0,shifts:0,employed:0,missCash:0,fired:0,resets:0,negative:0,low:0,unhappy:0,energy:0,darkCash:0,darkAttempts:0,streak:0,topRank:0}
 draft={appearance:look(),name:'Test Deniz',face:0,bg:b,strong:(k+b)%5,weak:Math.floor(k/5)%5,goal:(k+2*b)%5,abilities:[3,3,3,3,3]}
 Object.assign(r,{before:new Set(),titles:new Set(),after:0,newTitles:new Set(),firstLow:0,extra:0})
 if(!child52)throw Error('6+ only')
 if(io.scenario==='working')p.delay=false
 const trace=io.traces[tag+'-'+b],style=io.scenario
 if(trace.seed!==seed||trace.k!==k||draft.goal!==trace.goal)throw Error('identity')
 const legacy=io.scenario==='control'?io.legacy.find(x=>x.b===b&&x.tag===tag):null
 Object.assign(draft,{fromSix:true,growing54:true,goal:0,strong:0,weak:3,abilities:[2,2,2,2,2]})
 startLife()
 if(g.turn||g.money||g.study||youthAge(g)!==6||String(trace.circle)!==String(g.circle.names))throw Error('child')
 const book=g.school52,c=campusState(book)
 const extra=qaSeed(seed+6000000+Object.keys(qaPlans).indexOf(tag)*441)
 const summer=Number(extra()<.5)
 const habits55=qaSeed(seed+7000000+Object.keys(qaPlans).indexOf(tag)*441)
 r.memories=[];r.stages=Array.from({length:3},()=>({bell:0,visits:0,questions:0,marks:0,taps:0}))
 const courses={rush:[],books:['lesson','book'],social:['club','food'],yard:['yard','club'],memory:['bell','yard'],solo:['yard'],noBell:null}
 Object.assign(r,{questions:0,visits:0,social:0,answered:0,primaryVisits:0,primaryBell:0,marks:0,examHits:0,summer,origin:origins54[b][0],initialGoal:trace.goal})
 for(let yr=0;yr<12;yr++){
  const st=r.stages[Math.floor(yr/4)]
  if(youthAge(g)!==yr+6)throw Error('wrong year')
  for(let step=0;c.page!=='story';step++){
   if(step>60)throw Error('school loop')
   if(c.page==='map'){
    const pool=trace.visits.filter(([year,t])=>year===yr&&t===c.t)
    let entries=pool.map(([,,key,n])=>[key,n])
    if(style==='free'||style==='varied'){
     entries=[]
     const rate=style==='free'?.88:[.15,.4,.65,.88,1][(b+Object.keys(qaPlans).indexOf(tag))%5]
     while(entries.length<slots54(book)&&extra()<rate){
      const options=Object.keys(places53).filter(key=>!(key==='bell'&&book.played!==null)&&!entries.some(x=>x[0]===key)&&places53[key][2]<=c.cash-entries.reduce((a,[k])=>a+places53[k][2],0))
      const key=options[Math.floor(extra()*options.length)]
      entries.push([key,Number(extra()<(key==='bell'?.74:.5))])
     }
    }
    if(style==='noBell')entries=entries.filter(([key])=>key!=='bell')
    if(courses[style]){
     entries=courses[style].filter(key=>key!=='bell'||!c.t).map(key=>[key,key==='bell'?Number(extra()<.74):Number(extra()<.5)])
    }
    for(const [key,n] of entries.slice(0,slots54(book))){
     if(!visit53(book,key,n))throw Error('visit '+key)
     st[key==='bell'?'bell':'visits']++
     if(key==='bell'){r.bell=(r.bell||0)+1;if(yr<4)r.primaryBell++}
     else{r.visits++;if(yr<4)r.primaryVisits++}
    }
    quiz53(book)
   }else if(c.page==='hunt'){
    if(style!=='rush'){
     const {board,order}=hunt56(book)
     if(new Set(board).size!==16||new Set(order).size!==16)throw Error('board')
     for(const key of order){if(!find56(book,key))throw Error('token');st.taps++}
    }
    endHunt56(book)
   }else if(c.page==='habit'){
    const choice=Math.floor(habits55()*3)
    r.memories.push(choice);remember55(book,choice)
   }else if(c.page==='summer'){
    chooseSummer54(book,summer)
   }else if(c.page==='social'){
    social53(book,trace.social[yr]);r.social++
   }else if(c.page==='quiz'&&!c.feedback){
    const q=question53(book,c.answers.length)
    const term=c.exam?2:c.t
    const qn=slot56(book,c.answers.length)
    const hit=trace.hits.find(([y,t,j])=>yr===y&&term===t&&qn===j)[3]
    answer53(book,hit?q.right:(q.right+1)%3)
    r.questions++;st.questions++;if(hit)r.answered++;if(hit&&c.exam)r.examHits++
   }else{if(c.page==='marks'){r.marks++;st.marks++}continue53(book)}
  }
  classChoice(trace.picks[yr])
  if(yr!==11)newYear53(book)
  if(g.turn!==0||book.picks.length!==yr+1)throw Error('school clock')
 }
 if(c.grades.length!==20||r.questions!==32||r.social!==7||r.marks!==2||c.summer!==summer||String(book.picks)!==String(trace.picks)||c.habits.reduce((a,b)=>a+b,0)!==36)throw Error('school totals')
 if(['paired','control'].includes(style)&&String(book.bells)!==String(trace.bells))throw Error('star mismatch')
 Object.assign(r,{school:schoolBonuses(book),grade:avg53(c),grant:grant53(c),exam:c.score,habits:c.habits,prep:c.prep,stars:schoolTotals(book).stars,picks:book.picks,primaryGrades:c.grades.slice(0,4),club:book.picks[4],field:book.picks[8]})
 if(r.memories.length!==5)throw Error('memories')
 if(style==='probe')return {...r,...growth54(book)}
 const click=(open,title)=>{const btn=qaList(open).find(x=>x.t.startsWith(title));if(!btn)throw Error('button '+title);btn.f()}
 click(graduation54,goals[trace.goal][0]);click(graduation54,'İstanbul’a geç');click(reply,'Başlayalım')
 if(g.school52||g.turn||g.guide54||g.goal!==trace.goal||!g.yearbook52||!valid(g)||age()!==18)throw Error('graduation')
 if(style==='control'){g.strong=legacy.strong;g.weak=legacy.weak}
 Object.assign(r,{startMoney:g.money,skill18:g.skill,abilities18:g.abilities.slice(),gift:g.strong,flaw:g.weak,final18:g.rel.slice(1,3)})
 if(p.controlled){
  // Separate controlled cohort, qualified and employed at age 24. No changes to the original 333.
  const j=p.job,q=jobs[j]
  Object.assign(g,{turn:24,job:j,rank:0,level:8,worked:8,tenure:0,skill:75,study:0,degree:true,money:50000,perf:45,energy:90,heart:90,mood:80,abilities:[5,5,5,5,5]})
  if(q.req==='network')g.rel[1]=80
  else if(q.req&&q.req!=='degree'&&!has(q.req))g.items.push(q.req)
  g.records[q.game]=Math.max(q.score,g.records[q.game])
  if(policy==='founders'&&j===0){p.expansion=true;p.hands=true;p.adapt=true}
  r.career=q.titles[0]
 }
 Object.assign(r,{loan:0,loanFee:0,onCard:0,cardFees:0,goodsCost:0,cardTurns:0,peakCard:0,peakTier:0,tierAt:[],blockedByDebt:0})
 let streak=0
 while(!g.dead){
  if(g.turn>=340)throw Error('timeout')
  if([8,16,28,48,88,168,208].includes(g.turn)){r['m'+age()]=g.money;r['net'+age()]=g.money-debtTotal();r['l'+age()]=g.level;r['h'+age()]=g.heart;r['s'+age()]=g.study;r['r'+age()]=g.rank}
  if(!g.locked){
   qaResolve()
   if(policy!=='base')qaFinances(p)
   if(p.expansion&&g.rank===3&&g.job===0&&debtTotal()&&typeof payCardPrincipal==='undefined'){
    const next=cafeBranches.find(([key])=>!flag(key));if(next&&g.money>=next[2])r.blockedByDebt++
   }
   qaActivities(p)
   if(style==='control'&&run52==='school'&&!g.locked){
    if(g.job>=0&&g.rank===2&&once('shift')&&mastery57()<24&&g.energy>=35&&!p.rate){
      if(qaPick(career,'Ekibe eğitim ver'))r.training=(r.training||0)+1
    }
    if(g.chapters57&&g.energy>=27)qaPick(chapterPanel57,t=>paths57.some(d=>d[3]===t))
   }
   if(!g.locked&&['founders','active'].includes(policy))qaVenture(r)
  }
  if(g.cardDebt){r.cardFees+=cardPlan().fee;r.cardTurns++;r.peakCard=Math.max(r.peakCard,g.cardDebt)}
  if(typeof netAssets==='function'&&g.turn===48)r.wealth30=netAssets()
  if(g.locked){r.lockedTurns=(r.lockedTurns||0)+1;r.longest=Math.max(r.longest||0,g.locked)}
  if(g.married){
    r.initialJob??=g.spouseWork
    r.noSpousePay=(r.noSpousePay||0)+Number(!partnerPercent())
    r.marriageTurns=(r.marriageTurns||0)+1
  }
  r.talks=(r.talkNo||0)+(r.talkYes||0)
  if(g.cafes.some(b=>b&&b.slump))r.disruption=(r.disruption||0)+1
  if(g.cafes.some(b=>b&&b.delivery))r.delivery=(r.delivery||0)+1
  if(g.suspended)r.banned=(r.banned||0)+1
  if(g.house===2)r.quartersRent=(r.quartersRent||0)+1
  if(hasCafes())r.peakShops=Math.max(r.peakShops||0,g.cafes.filter(Boolean).length)
  if(once('extra'))r.extra++
  if(g.study)r.enrolled??=g.turn
  if(g.turn<16&&g.energy<15)r.firstLow++
  if(g.turn===47)Object.assign(r,{fired30:r.fired,blocks30:r.workBlocked,shifts30:r.shifts,resets30:r.resets})
  if(g.job>=0){r.employed++;if(once('shift'))r.shifts++;else r.missCash+=earnedPay()*3}
  if(g.rank>r.topRank){r.topRank=g.rank;r['rank'+g.rank]=g.turn}
  if(g.job===17&&g.rank===3)r.topTech??=g.turn
  if(g.job===4&&g.rank===3)r.topProf??=g.turn
  if(g.retired)r.retired??=g.turn
  if(g.money>=1e6)r.million??=g.turn
  if(g.married)r.married??=g.turn
  if(g.house>=3)r.owned??=g.turn
  if(g.abilities.every(v=>v===10))r.max??=g.turn
  if(g.goalDone)r.goal??=g.turn
  if(g.mood<20)r.unhappy++
  if(g.energy<15)r.low++
  r.energy+=g.energy
  if(g.busDue)r.advances=(r.advances||0)+1
  if((g.firm||hasCafes())&&market52().crisis)r.crises=(r.crises||0)+1
  r.daily=(r.daily||0)+monthlyPlan().daily
  const j=g.job,t=g.turn
  advance()
  while(r.peakTier<g.cardTier)r.tierAt[r.peakTier++]=g.turn
  if(g.turn!==t+1||!Number.isSafeInteger(g.money)||g.energy<0||g.energy>100)throw Error('invalid turn')
  if(j>=0&&g.job<0)r.fired++
  if(g.degree)r.degree??=g.turn
  r.drawdown=Math.max(r.drawdown||0,(r.high||0)-(g.money-debtTotal()))
  r.high=Math.max(r.high||0,g.money-debtTotal())
  if(g.money<0){r.negative++;r.streak=Math.max(++streak,r.streak);r.debt??=g.turn}else streak=0
  if(g.log[0][2].includes('yapılandırdın')){r.resets++;r.reset??=g.turn}
  if(g.money>=1e6)r.million??=g.turn
 }
 if((r.lockedTurns||0)!==g.served)throw Error('prison time')
 if(g.chapters57)for(const a of g.chapters57.filter(Boolean)){
  if(a.n>4||a.end!=null&&(a.mid==null||a.n!==4))throw Error('invalid chapter')
 }
 r.completed=(g.chapters57||[]).filter(a=>a?.end!=null).length
 r.opened57=(g.chapters57||[]).filter(Boolean).length
 r.paths57=g.chapters57||[]
 r.echo=Number(flag('echo57'))
 if(r.overcomeAt!=null&&r.overcomeAt<29)throw Error('premature')
 if(!valid(g)||!g.dead||g.turn<1||g.turn>340)throw Error('invalid end')
 Object.assign(r,{dead:g.dead,credits:g.stampsStudy,expired:!!g.expired55,attended:g.attended55,progress:progress55(),overcame:flag('overcome'),endGoal:!!g.goalDone,lastJob:g.job,life:age()})
 r.titles=r.titles.size;r.before=r.before.size;r.newTitles=r.newTitles.size
 return Object.assign(r,{bankrupt:g.failures52,wages:g.wages52,firmLevel:g.firm?.level,firmNet:g.firm?.net,score:g.creditScore,wealth:netAssets(),turn:g.turn,healthDeath:!g.heart,level:g.level,money:g.money,liability:debtTotal(),sentences:g.convictions,served:g.served,closed:g.closedCafes,badSeasons:g.cafeLosses,caught:g.caught,branches:cafeBranches.filter(([key])=>flag(key)).length,child:g.child>=0?g.child:null,worked:g.worked,study:g.study,projects:g.trips.filter(x=>x===3).length,shadow:g.shadow,pension:g.pension,weak:g.weak,strong:g.strong})
}
const qaN=Number(io.args[0]||1),qaData=[]
for(let tag of (io.args[1]||Object.keys(qaPlans).join(',')).split(',')){
 let begin=Date.now()
 for(let b=0;b<bg.length;b++)for(let k=0;k<qaN;k++)qaData.push(qaLife(tag,b,k))
 let rows=qaData.filter(r=>r.tag===tag)
 console.log(tag,Date.now()-begin,...['turn','shifts','resets','games','topRank','projects','money'].map(x=>Math.round(rows.reduce((s,r)=>s+r[x],0)/rows.length*10)/10))
}
io.fs.writeFileSync(io.args[2]||'sample.json',JSON.stringify({sha:io.sha,style:io.scenario,mode:run52,bg:bg.map(b=>b.title),plans:qaPlans,rows:qaData}))
