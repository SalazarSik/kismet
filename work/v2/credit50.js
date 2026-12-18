// Score is assessed once per statement, after cash settlement and before seasonal flags reset.
function scoreStep(delta,reason,notes){
 const old=g.creditScore
 g.creditScore=clamp(old+delta)
 if(old===g.creditScore)return
 const diff=g.creditScore-old
 g.creditNote=reason+' · '+(diff>0?'+':'')+diff
 if(diff<0)notes.push('Kredi notun '+g.creditScore+' oldu. '+reason+'.')
}
function scoreStatement(plan,notes){
 if(g.money< -90000)return scoreStep(-15,'Borç yapılandırması',notes)
 const full=once('bankClosed')&&!g.cardDebt
 const due=plan.card.total||plan.payment||g.term
 if(g.money<0&&due)return scoreStep(-10,'Ödeme için bakiye yetmedi',notes)
 if(full||due)return scoreStep(full?4:2,full?'Borç kapandı':'Düzenli ödeme',notes)
 if(g.creditScore<60&&g.money>=0&&!g.arrears)return scoreStep(1,'Dengeli bütçe',notes)
}
function scoreBand(){
 const n=g.creditScore
 return n>=85?['Çok iyi',1.25,-4]:n>=70?['İyi',1.1,-2]:n>=50?['Orta',1,0]:n>=30?['Düşük',.65,6]:['Riskli',.4,12]
}
function creditLine(){
 const [label]=scoreBand()
 return fold('star','Kredi notu · '+g.creditScore+'/100','', '<b>'+label+'</b>'+(g.creditNote?'<small>'+esc(g.creditNote)+'</small>':'')+bar(g.creditScore,g.creditScore<50?'#bd3c53':'#08857b')+
 pair('Düzenli ödeme','+2')+pair('Borç kapatma','+4')+pair('Yetersiz bakiye','−10')+pair('Yapılandırma','−15')+
 '<small>Borçsuz ve artıda +1 / mevsim · En fazla 60. Not, limit ve faizi etkiler.</small>','scoreLine')
}
function creditCapacity(){
 const regular=Math.max(0,takeHome()+g.pension+Math.min(Math.max(0,branchIncome()),Math.max(0,cardIncome()-takeHome()-g.pension)))
 const limit=Math.floor((regular*3+Math.max(0,netAssets())*.075)*scoreBand()[1]/5000)*5000
 return {regular,limit:Math.min(750000,limit)}
}
const cashOffers=[10000,25000,50000,100000,200000,350000,500000,750000]
function loanPlan(sum,months){
 const {regular,limit}=creditCapacity()
 const rate={6:8,12:16,24:32,36:48}[months]+scoreBand()[2]
 const payment=Math.ceil(sum*(100+rate)/(100*months)),total=payment*months
 const ceiling=Math.max(0,Math.floor((regular-expense())*.6))
 const block=!cashOffers.includes(sum)||![6,12,24,36].includes(months)?'Geçersiz kredi planı.':debtTotal()?'Önce mevcut borcunu kapat.':!g.pension&&(g.job<0||!g.worked)?'İlk vardiyanı tamamladığında krediye başvurabilirsin.':sum>limit?'Gelirin, varlığın ve kredi notun bu tutara yetmiyor.':payment>ceiling?'Aylık taksit sınırın '+tl(ceiling)+'.':''
 return {payment,total,block,limit,rate}
}
function payCardPrincipal(amount){
 g.money-=amount;g.cardDebt-=amount;g.cardPaid=g.cardDebt?g.cardPaid+amount:0
 if(!g.cardDebt)used('bankClosed')
 bankMove('Kart ödemesi',-amount)
}
function tierPerk(){return g.cardTier===4?4:g.cardTier===3?2:0}
function cashReward(price){return Math.floor(price*tierPerk()/100)}
function memberInvites(){
 if(!tierPerk())return ''
 const events=[
  ['film','Karaköy’de ilk gösterim','Yağmur yüzünden film yarıda kaldı. Yönetmen sahneye çıkıp alternatif sonu anlatmaya başladı.',
   ['Son sahneyi birlikte yaz','Önerdiğin vapur sahnesini salondakiler alkışladı.',{skill:5,mood:6}],
   ['Fuayede ekibe katıl','Ses ekibiyle gecenin kalanını eski film şarkıları söyleyerek geçirdin.',{mood:14}]],
  ['pier','Yalıda gece konseri','Elektrikler kesilince sahne karardı. Piyanist dinleyicilerden yardım istiyor.',
   ['Ritmi sen tut','Bahçedeki herkes masalara vurarak sana eşlik etti.',{mood:20}],
   ['Konseri kayda al','Kıyıdaki dalgaları da kayda kattın. Piyanist bu versiyonu albümüne seçti.',{skill:8,mood:8}]]
 ]
 const list=events.slice(0,g.cardTier-2).map(([id,title,text,...opts])=>{
  const key='invite50'+id
  if(flag(key))return ''
  return option('star',title,spend(8),()=>modal(title,'<p>'+text+'</p>'+opts.map(([choice,msg,bonus])=>option('sparkles',choice,'',()=>{
   if(flag(key)||need(8))return
   mark(key);result(title,msg,{...bonus,energy:-8},12,0,()=>bank(),'Bankaya dön')
  },need(8))).join(''),()=>bank()),need(8))
 }).join('')
 return fold('sparkles','Kart ayrıcalıkları'+(list?noticeDot66('Yeni davet'):''),'',
 '<div class="between"><b>%'+tierPerk()+' iade · %'+tierPerk()*10+' ulaşım indirimi</b>'+infoButton('Kart avantajları','<p>Sarı Site ve günlük harcamalar iadeye dahil.</p><p>Mutfak, bakım ve iş giderleri mevsim sonunda hesaplanır. Kahve, sağlık ve gece eğlencesinde iade anlıktır. Yol indirimi otomatiktir.</p>')+'</div>'+list,'perkList')
}
