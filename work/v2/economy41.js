// Current settlement is distinct from the full-shift offer shown in job listings.
const earnedPay=()=>g.earned||(once('shift')?takeHome():0)
const productBonus=()=>[3,17].includes(g.job)&&g.rank===3&&once('played')?4500:0
const paidIncome=()=>earnedPay()+productBonus()+(g.earned?0:g.pension)+(scholar55()?3000:0)+branchIncome()
const cafeBranches=[['secondCafe','İkinci şubeyi aç',900000,7200],['thirdCafe','Üçüncü şubeyi aç',1300000,10500],['fourthCafe','Dördüncü şubeyi aç',1700000,13200],['fifthCafe','Beşinci şubeyi aç',2200000,14600]]

const branchIncome=()=>shopShare()+(flag('annuity')&&age()>=60?2500:0)
const debtTotal=()=>g.cardDebt+g.arrears+g.installment*g.term*3
function monthlyPlan(){
 const earned=paidIncome(),items=costs(g.job,g.rank,true),base=Object.values(items).reduce((n,v)=>n+v,0),margin=earned-base
 const card=cardPlan(),firm=startupBook()
 const payment=Math.min(g.arrears,Math.floor(Math.max(0,margin*3-firm.cost-card.total-g.busDue+Math.min(0,g.money))*.4))
 const daily=cashReward(3*(items['Mutfak ve temel ihtiyaçlar']+items['Telefon ve kişisel bakım']+items['İş ve gündelik giderler']))
 const out=base*3+firm.cost+payment+g.busDue+card.total-daily
 return {firm,daily,card,earned,items,base,payment,out,cash:earned*3-out}
}
function settleLoans(plan,notes){
 if(plan.daily)bankMove('Günlük gider iadesi',plan.daily)
 closeStartup52(plan,notes)
 scoreStatement(plan,notes)
 closeCafeBooks(notes)
 if(g.busDue)notes.push('Bilet avansı için '+tl(g.busDue)+' kesildi.')
 if(plan.payment)notes.push('Borç ödemesi '+tl(plan.payment)+'.')
 settleCard(plan.card,notes)
 if(plan.payment)bankMove('Borç ödemesi',-plan.payment)
 if(g.term)bankMove('Kredi taksiti · 3 ay',-3*g.installment)
 g.arrears-=plan.payment
 if(g.term&&!--g.term){g.installment=0;g.cashLoan=false;notes.push('Son taksiti ödedin.')}
 g.busDue=g.earned=0
}
function rollover(notes){
 if(isRent62())rentQuarter62(notes)
 if(g.money>=-90000)return
 const first=!g.arrears
 if(isRent62()){delete g.lease62;g.house=0;g.residence=localId();notes.push('Kira borcu yüzünden aile evine döndün.')}
 // Preserve the entire liability. Outstanding principal stays visible even when cash recovers.
 g.arrears+=-g.money-12000;g.money=-12000
 if(first){g.mood=clamp(g.mood-8);notes.push('Borçlarını yapılandırdın. Artan bütçenin %40’ı geri ödemeye ayrılacak.')}
 notes.push('Faizsiz ödeme planında '+tl(g.arrears)+' borç kaldı.')
}
function spouseCosts66(){
 return g.married?'<small>'+spouseStatus()+(g.thriftUntil>g.turn?' · Tasarruf '+(g.thriftUntil-g.turn)+' mevsim':'')+'</small>':''
}
function debtLine(includeSpouse=true){
 return (g.cardDebt?pair('Kart borcu',tl(g.cardDebt)):'')+(g.arrears?pair('Yapılandırılmış borç',tl(g.arrears)):'')+(g.term?pair('Kalan taksitler',g.term*3+' × '+tl(g.installment)):'')+(g.busDue?pair('Bilet avansı',tl(g.busDue)):'')+(includeSpouse?spouseCosts66():'')+(hasCafes()?pair('Şubeler · net',tl(shopShare())+' / ay'):'')+(flag('annuity')?pair('60 yaşından itibaren','2.500 ₺ / ay'):'')
}
function repaymentTools(){
 const pay=Math.min(g.money,g.arrears)
 return (pay>0?option('work','Borcu azalt',tl(pay),()=>detail('Erken ödeme',pair('Kalan nakit',tl(g.money-pay))+pair('Kalan borç',tl(g.arrears-pay)),'',()=>{bankMove('Borç ödemesi',-pay);g.arrears-=pay;if(!g.arrears)used('bankClosed');result('Borç ödemesi','Bekleyen borcunu azalttın.',{money:-pay},0,0)},'Öde')):'')+
 (g.term&&g.money>=g.term*3*g.installment?option('work','Taksitleri kapat',tl(3*g.term*g.installment),()=>detail('Taksitleri kapat',pair('Ödeme',tl(3*g.term*g.installment)),'',()=>{const sum=3*g.term*g.installment;used('bankClosed');bankMove('Kredi kapama',-sum);g.term=g.installment=0;g.cashLoan=false;result('Ödeme tamam','Kalan taksitleri kapattın.',{money:-sum},0,0)},'Öde')):'')
}
function financeTools(){
 return debtLine(false)+rentLink62()+familyLink()+cafeLink()+tradeLink()+repaymentTools()+
 (g.vehicle>=0?option('work','Aracını sat',tl(vehicleSale(motors[g.vehicle][2])),()=>listing(g.vehicle)):'')+
 (g.house>=3?option('home','Evi sat ve aile evine dön',tl(houseSale(g.house)),()=>{modal('Ev satışı',propertyCard(0,localId()),wallet)}):'')
}
function paymentPreview(price,monthly,kind,accept){
 const forecast=income()-expense()-monthly
 const line=n=>'<b class="'+(n<0?'bad':'good')+'">'+(n<0?'':'+')+tl(n)+'</b>'
 const info=pair('Tam vardiya · aylık fark',line(forecast))
 if(!accept||price<=0)return info
 const homeLoan=kind==='home',months=homeLoan?120:36,down=Math.ceil(price*(homeLoan?.35:.4))
 const rate=Math.ceil((price-down)*(homeLoan?1.25:1.12)/months)
 const lock=debtTotal()?'Önce mevcut borcunu kapat.':g.job<0||g.worked<4?'En az 12 ay deneyim ve aktif iş gerekli.':g.money<down?'Peşinat için bakiye yetersiz.':rate>forecast*.75?'Aylık bütçen taksit için yetersiz.':''
 return info+btn('Kredili al · '+tl(rate)+' / ay',()=>detail('Taksit planı',pair('Peşinat',tl(down))+pair('Taksit',months+' × '+tl(rate))+pair('Toplam ödeme',tl(down+months*rate))+pair('Taksit sonrası aylık fark',line(forecast-rate))+'<small>Satışta taksitler sürer. Erken ödeme cüzdanda.</small>',lock,()=>{g.installment=rate;g.term=months/3;accept(down)},'Krediyi onayla'),'btn light')
}
function budget(){
 const p=monthlyPlan(),end=g.money+p.cash
 const row=(k,v)=>'<div class="flowRow60"><span>'+k+'</span><b>'+tl(v)+'</b><b>'+tl(v*3)+'</b></div>'
 const streams=[['Maaş',earnedPay()],['Ürün primi',productBonus()],['Emekli maaşı',g.earned?0:g.pension],['Burs',scholar55()?3000:0],['Şubeler',shopShare()],['Ek gelir',branchIncome()-shopShare()]]
 const entries=[['Personel',p.firm.pay],['İşletme',p.firm.overhead],['Kart asgarisi',p.card.min],['Kart faizi',p.card.fee],['Borç ödemesi',p.payment],['Yol avansı',g.busDue],['Gider iadesi',-p.daily]].filter(([,v])=>v)
 const breakdown='<div class="statement60"><div class="flowRow60"><b>Düzenli</b><b>1 ay</b><b>1 tur</b></div>'+
  streams.filter(([,v])=>v).map(([k,v])=>row(k,v)).join('')+
  Object.entries(p.items).filter(([,v])=>v).map(([k,v])=>row(k,-v)).join('')+row('Fark',p.earned-p.base)+'</div>'+
  (entries.length?'<h3>Tur sonunda bir kez</h3>'+entries.map(([k,v])=>pair(k,tl(-v))).join(''):'')+
  pair('Bu tur',tl(p.cash))+'<small>Çekiliş ve borç yapılandırması hariç.</small>'
 return (g.firm||hasCafes()?bulletin52():'')+(g.firm&&p.firm.remaining<=0?'<div class="shock52">İlerlersen işletmen iflas edecek.</div>':'')+(g.job>=0&&!once('shift')?'<div class="shiftWarn">'+i('triangle-alert',18)+'Vardiya eksik. Maaş alamazsın.</div>':'')+
 '<div class="cashSummary"><div class="between"><small>Tur sonu · 3 ay</small><span>'+signed(p.cash,tl(Math.abs(p.cash)))+'</span></div><strong>'+tl(end)+'</strong><small>Şu an '+tl(g.money)+'</small><div class="cashFlow"><div><small>Gelir</small><b>'+tl(p.earned*3)+'</b></div><div><small>Gider</small><b>'+tl(p.out)+'</b></div></div></div>'+
 rentRisk62(end)+fold('journal','Hesap dökümü','',breakdown+spouseCosts66())
}
const xpNeed=()=>100+Math.min(200,Math.max(0,g.level-9)*10)
function requiredQuarters(j,r){
 const tier=[3,4,11,17,20,21,22,23,27].includes(j)?2:[0,1,5,9,15,18,19,25].includes(j)?0:1
 return [[9,18,27],[12,21,30],[15,24,36]][tier][r]
}
const progressUnits=()=>2*g.tenure+Math.min(g.practiced,g.tenure)
const fatigueLoss=(energy=g.energy)=>energy>=15?0:Math.min(3,1+g.fatigue)
function healthLoss(en=g.energy,mood=g.mood){
 return fatigueLoss(en)+(mood<20?2:0)+(age()>=65?3:age()>=45?2:1)
}
function riskHint(delta,mood=0){
 if(delta>=0||g.energy+delta<0||g.energy+delta>=15)return ''
 return '<small class="bad">Kalan enerji '+(g.energy+delta)+' · Böyle bitirirsen sağlık −'+healthLoss(g.energy+delta,g.mood+mood)+'</small>'
}

