// One game season is one statement period. Only monthlyPlan moves cash at close.
// Tier thresholds use settled earnings and the same resale values as the profile.
const cardLevels=[
 {name:'Klasik',limit:6000,income:0,wealth:0,rate:6},
 {name:'Gümüş',limit:20000,income:15000,wealth:25000,rate:5.5},
 {name:'Altın',limit:55000,income:24000,wealth:250000,rate:5},
 {name:'Platin',limit:100000,income:42500,wealth:1800000,rate:4.5},
 {name:'Siyah',limit:180000,income:72000,wealth:6500000,rate:4}
]
function netAssets(){
 const v=vehicle()
 return g.money+houseSale(g.house)+(v?vehicleSale(v[2]):0)+cafeValue()+firmSale()-debtTotal()
}
function cardIncome(){
 const rows=g.history.slice(0,4)
 return rows.length?Math.floor(rows.reduce((sum,row)=>sum+(row[1]||0),0)/(rows.length*3)):0
}
function reviewCard(notes){
 const old=g.cardTier=Math.max(0,g.cardTier||0)
 if(g.arrears||old===cardLevels.length-1)return
 const income=cardIncome(),wealth=netAssets()
 for(const [j,tier] of cardLevels.entries()){
  if(j>old&&income>=tier.income&&wealth>=tier.wealth)g.cardTier=j
 }
 if(notes&&old<g.cardTier)notes.push('İskele '+currentCard().name+' kartına geçtin. Yeni limitin '+tl(cardLimit())+'.')
}
function currentCard(){return cardLevels[g.cardTier]||cardLevels[0]}
function cardLimit(){return currentCard().limit}
function cardRate(tier=currentCard()){return '%'+String(tier.rate).replace('.',',')}
function cardLadder(){
 const next=cardLevels[g.cardTier+1],income=cardIncome(),wealth=netAssets()
 const progress=(title,v,target)=>'<div class="tierMetric"><div class="between">'+title+'<b>'+tl(v)+'</b></div>'+bar(100*v/target,'#08857b')+'<small>'+(v>=target?'Tamamlandı':tl(target-v)+' kaldı')+'</small></div>'
 const list=cardLevels.map((t,j)=>'<div class="tierRow"><span class="tierSwatch tier'+j+'">'+(j<=g.cardTier?i('check',17):i('lock-keyhole',15))+'</span><div class="fill"><b>'+t.name+'</b><small>'+tl(t.limit)+' · '+cardRate(t)+' faiz</small></div></div>').join('')
 return fold('trophy',next?next.name+' kart hedefi':'En üst seviyedesin',next?tl(next.limit)+' limit · '+cardRate(next)+' faiz':'Siyah kart', (next?progress('Aylık gelir',income,next.income)+progress('Net varlık',wealth,next.wealth)+'<small>Terfi için iki hedefi tamamla ve yapılandırmayı kapat. Gelir son 4 mevsimin ortalaması.</small>':'')+list,'tierLadder')
}
function cardRoomLeft(){return Math.max(0,cardLimit()-g.cardDebt)}
function cardBlock(price){
 return g.arrears?'Önce yapılandırılmış borcu kapat.':price>cardRoomLeft()?'Kart limiti yetersiz.':''
}
function cardPlan(balance=g.cardDebt,paid=g.cardPaid){
 const min=Math.max(0,Math.ceil((balance+paid)/4)-paid)
 const fee=Math.ceil((balance-min)*currentCard().rate/100)
 return {min,fee,total:min+fee}
}
function bankMove(title,value){
 g.bankMoves.unshift([date(),title,value])
 g.bankMoves.length=Math.min(20,g.bankMoves.length)
}
function chargeCard(name,price){
 g.cardDebt+=price
 bankMove('Kartla alım · '+name,-price)
 const reward=cashReward(price)
 if(reward){g.money+=reward;bankMove('Nakit iade',reward)}
}
function settleCard(p,notes){
 if(p.total){
  g.cardDebt-=p.min
  if(p.min)bankMove('Kart asgarisi',-p.min)
  if(p.fee)bankMove('Kart faizi',-p.fee)
  notes.push('Kart için '+tl(p.total)+' kesildi. Kalan borç '+tl(g.cardDebt)+'.')
 }
 g.cardPaid=0
}
function cardBill(p){
 return pair('Asgari ödeme',tl(p.min))+pair('Faiz · '+cardRate(),tl(p.fee))+pair('Mevsim sonu kesintisi',tl(p.total))
}
function cardCheckout(name,price,buy){
 const reason=cardBlock(price)
 if(reason)return '<small class="cardUnavailable">'+i('credit-card',18)+reason+'</small>'
 return btn(i('credit-card',21)+'Kartla öde',()=>{
  const due=g.cardDebt+price
  detail('Kartla öde',pair(name,tl(price))+(cashReward(price)?pair('Nakit iade',tl(cashReward(price))):'')+pair('Yeni kart borcu',tl(due))+pair('Kalan limit',tl(cardRoomLeft()-price))+
   '<h3>Erken ödeme yapmazsan</h3>'+cardBill(cardPlan(due))+'<small>Asgari ödemeden sonra kalan borca '+cardRate()+' faiz işler.</small>',cardBlock(price),buy,'Onayla · '+tl(price))
 },'btn light cardCheckout')
}
function cardPayment(amount){
 const left=g.cardDebt-amount
 detail('Kart borcunu öde',pair('Ödeme',tl(amount))+pair('Kalan nakit',tl(g.money-amount))+pair('Kalan kart borcu',tl(left))+
  cardBill(cardPlan(left,g.cardPaid+amount)),need(0,amount),()=>{
   if(amount<=0||amount>g.money||amount>g.cardDebt)return bank()
   payCardPrincipal(amount)
   log('Kredi kartına '+tl(amount)+' ödedin.')
   commit();bank();notify('Ödeme tamam · '+tl(amount))
  },'Öde · '+tl(amount),()=>bank())
}
function bankLink(){
 return btn('<span class="bankBadge">'+i('landmark',24)+'</span><span class="fill">İskele Bank<small>'+(g.cardDebt?'Kart borcu · '+tl(g.cardDebt):currentCard().name+' kart · '+tl(cardLimit()))+'</small></span>'+i('chevron-right',19),()=>bank(),'bankLink')
}
function bankCard(){
 const p=cardPlan(),debt=g.cardDebt,limit=cardLimit(),room=cardRoomLeft()
 const choices=[[p.min,'Asgari'],[Math.min(Math.ceil(debt/2),g.money),'Kısmi'],[debt,'Tümü']]
 const pay=choices.filter(([n],j)=>n>0&&(j!==1||n!==p.min&&n!==debt)&&(j!==0||n!==debt))
 return '<div class="bankPlastic tier'+g.cardTier+'"><div class="between"><b>'+i('landmark',20)+' İskele</b><span class="tierName">'+currentCard().name+'</span><span class="bankChip"></span></div>'+
  '<small>Kullanılabilir limit</small><strong>'+tl(room)+'</strong>'+bar(100*room/limit,'#52f1c9')+
  '<div class="between"><span>Borç '+tl(debt)+'</span><span>Limit '+tl(limit)+'</span></div></div>'+
  '<div class="between"><h3>Kredi kartı</h3>'+infoButton('Kart nasıl çalışır?', '<p>Gelirin ve net varlığın arttıkça kartın yükselir. Kazandığın seviyeyi korursun.</p><p>Her mevsim borcun %25’i otomatik ödenir. Önceden yaptığın ödemeler bu tutardan düşer. Kalan borca '+cardRate()+' faiz uygulanır ve nakitten kesilir. Nakit yetmezse bakiyen eksiye düşer.</p>')+'</div>'+
  (debt?cardBill(p)+'<div class="bankChoices">'+pay.map(([n,t])=>btn(t+'<strong>'+tl(n)+'</strong>',()=>cardPayment(n),'payPart',n>g.money)).join('')+'</div>'+
   (g.money<1?'<small>Ödeme için nakdin yok.</small>':''):
   '<small>Kart borcun yok. Sarı Site’de ekipman alırken kartını kullanabilirsin.</small>')+
  memberInvites()+cardLadder()+(g.arrears?'<small class="bad">Kartın yapılandırma bitene kadar alışverişe kapalı.</small>':option('shopping-bag','Sarı Site','Ekipman',()=>market(4)))
}
function loanDesk(sum,months){
 if(g.term||g.arrears)return '<h3>Geri ödeme planın</h3>'+
  (g.term?pair('Kalan borç',tl(g.term*3*g.installment))+pair('Kalan vade',g.term*3+' ay')+pair('Mevsimlik taksit',tl(g.installment*3))+
   (g.money<g.term*3*g.installment?'<small>Erken kapatma için '+tl(g.term*3*g.installment-g.money)+' daha gerekli.</small>':''):'')+
  (g.arrears?pair('Yapılandırılmış borç',tl(g.arrears))+pair('Bu mevsim',tl(monthlyPlan().payment)):'')+
  repaymentTools()+'<small>Yeni kredi için önce mevcut borcunu kapat.</small>'
 const {payment,total,block,limit,rate}=loanPlan(sum,months)
 const choices=(list,current,label,run)=>'<div class="bankChoices">'+list.map(n=>btn(label(n),()=>run(n),n===current?'selected':'')).join('')+'</div>'
 const terms=pair('Aylık taksit',tl(payment))+pair('Mevsimlik kesinti',tl(payment*3))+pair('Toplam faiz · %'+rate,tl(total-sum))+pair('Toplam geri ödeme',tl(total))
 return '<div class="between"><h3>İhtiyaç kredisi</h3>'+infoButton('Kredi koşulları','<p>İlk vardiyandan sonra başvurabilirsin. Limitini düzenli gelir, net varlık ve kredi notun belirler. Taksit, aylık giderlerden sonra kalan gelirin %60’ını aşamaz.</p><p>Her mevsim üç taksit ödersin. İşsiz kalırsan kesintiler sürer. Erken kapatırken kalan taksitlerin tamamını ödersin.</p>')+'</div>'+
  pair('Kredi limiti',tl(limit))+'<div class="bankChoices loanGrid">'+cashOffers.map(n=>btn(fmt(n),()=>bank(1,n,months),(n===sum?'selected':'')+(n>limit?' aboveLimit':''))).join('')+'</div>'+
  choices([6,12,24,36],months,n=>n+' ay',n=>bank(1,sum,n))+
  terms+(block?'<div class="reason">'+block+'</div>':'')+
  btn('Kredi çek · '+tl(sum),()=>detail('Kredi onayı',pair('Hesabına geçecek',tl(sum))+pair('Vade',months+' ay')+terms+
  '<small>İşten ayrılsan da her mevsim üç taksit kesilir.</small>',block,()=>{
   if(loanPlan(sum,months).block)return bank(1,sum,months)
   g.money+=sum;g.term=months/3;g.installment=payment;g.cashLoan=true
   bankMove('İhtiyaç kredisi',sum);log(months+' ay vadeli '+tl(sum)+' kredi çektin.')
   commit();bank(1);notify('Hesabına '+tl(sum)+' geçti.')
  },'Krediyi onayla',()=>bank(1,sum,months)),'btn wide',!!block)
}
function bank(tab=0,sum=10000,months=12){
 const moves=()=>g.bankMoves.length?'<div class="bankList">' + '<small>Son 20 işlem · Kartla alımlar limitten düşer.</small>'+g.bankMoves.map(([when,title,value])=>'<div class="between"><div>'+esc(title)+'<small>'+esc(when)+'</small></div>'+signed(value,tl(Math.abs(value)))+'</div>').join('')+'</div>':'<small>Henüz kart veya kredi işlemin yok.</small>'
 modal('İskele Bank','<div class="bankCash">'+i('banknote',21)+' Nakit <strong>'+tl(g.money)+'</strong></div>'+
 '<div class="bankTabs">'+['Kartım','Kredi','Hareketler'].map((t,j)=>btn(t,()=>bank(j),tab===j?'selected':'')).join('')+'</div>'+
 (tab===0?bankCard():tab===1?creditLine()+loanDesk(sum,months):moves()),wallet,'bankSheet')
}
