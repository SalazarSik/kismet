// Balancing parameters are for Kısmet's fictional economy.
function darkTerms(j){
 return {risk:[14,22,31,38][j]+Math.round(g.heat*.19),fine:[9500,42000,142000,460000][j],pause:[1,2,2,3][j],heat:[12,18,22,28][j]}
}
// Area, ordinary sales, rent, standard payroll, seasonal demand (%), preferred menu.
const cafeAreas=[
 [4,48000,10500,15500,[4,12,0,-5],0],
 [1,66000,15500,19500,[8,-6,12,0],1],
 [7,84000,22000,24000,[6,-9,9,4],2],
 [6,96000,26500,26500,[6,17,0,-10],2]
]
const cafeMarket=[['Normal talep',0],['Yeni rakip',-25],['Sokakta tadilat',-46],['Semt festivali',24],['Yeni ofisler',14],['Tedarik zammı',0],['Ekipten biri ayrıldı',-7]]
const crewNames=['Küçük ekip','Tam kadro','Şube müdürü']
const menuNames=['Ekonomik','Klasik','Özel seri']
// One demand draw per closure. Viewing a forecast or reopening the save cannot reroll it.
const deliveryLabels=['Kapalı','Zayıf','Normal','Yoğun']
function deliveryRate(k,orders){
 return orders===1?.51:Math.min(.94,[.83,.78,.68,.65][k]+(orders===3?.09:0))
}
function deliveryDemand(k,b){
 const weak=48+(k>=2?6:0)-.12*b.loyalty-.06*b.morale
 const strong=8+.09*b.loyalty+.05*b.morale
 const draw=b.orderRoll/100+edge56('delivery')
 return draw<weak?1:draw>=100-strong?3:2
}
const deliveryLoss=(k,b)=>Math.round(100*(1-deliveryRate(k,b.orders)))
const cafeName=k=>town(cafeAreas[k][0])
function freshCafe(k){return {slump:0,delivery:0,orders:0,orderRoll:0,fault:0,crew:1,menu:1,condition:94,morale:74,loyalty:65,market:0,streak:0,total:0,last:null,opened:g?.turn||0}}
function normalizeCafes(s){
 s.cafes=cafeBranches.map(([key],k)=>{
  if(!s.flags.includes(key))return null
  const src=s.cafes?.[k],dest=freshCafe(k)
  dest.opened=s.turn
  if(src)for(const [field,limit,min=0] of [['capital59',cafeBranches[k][2]],['slump',5],['delivery',1],['orders',3],['orderRoll',9999],['fault',2],['crew',2],['menu',2],['condition',100],['morale',100],['loyalty',100],['market',6],['streak',3],['opened',s.turn],['total',200000000,-200000000],['last',1000000,-1000000]]){
    if(Number.isSafeInteger(src[field]))dest[field]=Math.min(limit,Math.max(min,src[field]))
  }
  if(!dest.slump){dest.delivery=dest.orders=dest.orderRoll=0}
  else if(dest.delivery){if(!dest.orders)dest.orders=2}
  else if(!Number.isInteger(src?.orderRoll))dest.orderRoll=((s.turn+dest.slump)*7919+dest.opened*997+k*3539)%10000
  return dest
 })
 for(const key of ['closedCafes','cafeLosses'])if(!Number.isSafeInteger(s[key])||s[key]<0)s[key]=0
}
const hasCafes=()=>g.cafes.some(Boolean)
// Four owner-managed locations qualify for a single performance contract.
const partnerCut=[0,40,50,55],chainTerms={target:15,trial:9,discount:30,duration:64}
function ownerChain(shops=g.cafes){
 return shops.length===4&&shops.every(b=>b&&b.crew!==2)
}
function chainDelta(shops=g.cafes){
 if(!ownerChain(shops))return 0
 if(g.chainRun<chainTerms.target)return chainTerms.trial
 return g.chainLeft>0?-chainTerms.discount:0
}
function settleChain(active,positive,notes){
 if(g.chainRun===chainTerms.target){
  if(g.chainLeft&&!--g.chainLeft)notes.push('Ortaklık indirimin bitti. Standart paylar geri geldi.')
  return
 }
 if(!active||!positive){
  if(g.chainRun)notes.push('Dört şubedeki kâr serin sona erdi. Yeni bir seri başlatabilirsin.')
  g.chainRun=0
  return
 }
 if(++g.chainRun===chainTerms.target){
  g.chainLeft=chainTerms.duration
  notes.push('Ortaklık hedefi tamamlandı! Gelecek mevsimden itibaren '+chainTerms.duration/4+' yıl boyunca ortakların kâr payı '+chainTerms.discount+' puan düşecek.')
 }
}
function cafePlan(k,b=g.cafes[k],delta=chainDelta()){
 const [,base,rent,wage,seasons,fit]=cafeAreas[k]
 const pay=Math.round(wage*[.77,1,1.33][b.crew])
 const market=cafeMarket[b.market],cycle=market52()
 const demand=100+seasons[calendarSeason59()]+market[1]+(b.loyalty-65)*.38+(b.morale-70)*.21-Math.max(0,70-b.condition)*.62
 const menu=fit===b.menu?1.06:(b.menu===2&&b.loyalty<75?.82:b.menu===0?.96:1)
 const volume=Math.min([94,128,155][b.crew],Math.max(25,demand))
 const sales=Math.round(base*volume*menu*(1-(1-cycle.demand)*.65)*(b.slump?(b.delivery?deliveryRate(k,b.orders):.47):1)*(b.fault?.48:1)/100)
 const stock=Math.round(sales*([.335,.30,.285][b.menu]+(b.market===5?.105:0)+cycle.extra*.35+(b.slump&&b.delivery?.045:0)))
 const profit=sales-stock-rent-pay,cut=k?partnerCut[k]+delta:0,share=Math.round(Math.max(0,profit)*cut/100)
 return {sales,stock,rent,pay,share,cut,net:profit-share}
}
const shopShare=()=>g.cafes.reduce((v,b,k)=>v+(b?cafePlan(k,b).net:0),0)
const exitPrice=k=>Math.floor(cafeBranches[k][2]*(.26+g.cafes[k].loyalty*.003+g.cafes[k].condition*.002))
const cafeValue=()=>g.cafes.reduce((v,b,k)=>v+(b?exitPrice(k):0),0)
function dropCafe(k){
 g.cafes[k]=null
 g.flags=g.flags.filter(key=>key!==cafeBranches[k][0])
}
function closeCafeBooks(notes){
 if(!hasCafes())return
 // Book the same rates as the budget even if a location closes mid-loop.
 const active=ownerChain(),delta=chainDelta()
 let balance=0,positive=true
 g.cafes.forEach((b,k)=>{
  if(!b)return
  const {net}=cafePlan(k,b,delta),fit=cafeAreas[k][5]
  if(net<=0)positive=false
  b.last=net*3;b.total+=b.last;balance+=b.last
  b.streak=net<0?b.streak+1:0
  if(net<0)g.cafeLosses++
  if(b.streak>=4){
   const value=Math.round((b.capital59||cafeBranches[k][2])*.2)
   g.money+=value;g.closedCafes++;dropCafe(k)
   notes.push(cafeName(k)+' şuben dört mevsim üst üste zarar edip kapandı. Demirbaş satışı +'+tl(value)+'.')
   return
  }
  const manager=b.crew===2
  b.condition=clamp(b.condition-(manager?2:5)-(b.market===3?3:0))
  if(manager&&b.condition<66)b.condition=85
  b.morale=clamp(b.morale+[ -9,-2,4 ][b.crew]-(b.market===6?14:0)+(net>0?1:-2))
  b.loyalty=clamp(b.loyalty+(b.menu===fit?3:-1)+(b.morale>=65?2:b.morale<40?-5:0)+(b.condition<45?-6:0))
  if(b.slump){
   b.slump--
   if(!b.slump){b.delivery=b.orders=b.orderRoll=0;notes.push(cafeName(k)+' · Cadde yeniden açıldı.')}
  }else if(Math.random()<(manager?.0008:.00125)){
   const draw=Math.random()*3
   b.slump=3+Math.floor(draw);b.delivery=b.orders=0
   b.orderRoll=Math.floor((draw%1)*10000)
   notes.push(cafeName(k)+' · Metro inşaatı başladı. '+b.slump+' mevsim sürecek. YemekÇantası teklifini incele.')
  }
  const r=Math.random()
  b.market=r<.44?0:r<.57?1:r<.64?2:r<.74?3:r<.84?4:r<.94?5:6
  if(!b.fault&&Math.random()<(manager?.004:.011)){
   b.fault=1+Math.floor(Math.random()*2)
   notes.push(cafeName(k)+' · '+cafeFault[b.fault]+'. Şubelerim ekranından çözebilirsin.')
  }
  if(b.streak>=2)notes.push(cafeName(k)+' · '+b.streak+'/4 zarar. Şubelerim ekranında müdahale et.')
 })
 settleChain(active,positive,notes)
 notes.push('Şubelerin dönem sonucu '+tl(balance)+' · bütçeye dahil.')
}
function cafeLink(){
 if(!hasCafes())return ''
 const danger=g.cafes.filter(b=>b&&(b.slump||b.fault||b.streak>=2||b.condition<45||b.morale<40)).length
 return option('cafe','Şubelerim',g.cafes.filter(Boolean).length+' şube · '+tl(shopShare())+' / ay'+(danger?' · ⚠ '+danger+' riskli':''),cafeBoard)
}
function chainPanel(shops=g.cafes,preview=false){
 const {target,trial,discount,duration}=chainTerms
 const full=shops.every(Boolean),active=ownerChain(shops),delta=chainDelta(shops),won=g.chainRun===target
 if(!full&&!g.chainLeft&&!g.chainRun)return ''
 if(won&&!g.chainLeft)return '<small>Ortaklık indirimi sona erdi. Standart paylar geçerli.</small>'
 const counts=won?g.chainLeft+' mevsim kaldı':g.chainRun+' / '+target+' mevsim'
 const rates=partnerCut.slice(1).map(n=>'%'+(n+delta)).join(' · ')
 const change=shops.reduce((sum,b,k)=>sum+(b?cafePlan(k,b,delta).net-cafePlan(k,b,0).net:0),0)
 const short=active?(won?'İndirimli ortak payı':'Ortaklık hedefi'):'Standart ortak payı'
 const note=active?(won?'Ortakların payı '+discount+' puan düştü.':'Dört şubeyi de üst üste '+target+' mevsim kârda tut.'):'Dört açık şubeyi de müdürsüz yönetmen gerekiyor.'
 const gain=active?'<b class="'+(change<0?'bad':'good')+'">'+(change>0?'+':'')+tl(change)+' / ay</b>':''
 return '<div class="chainCard"><div class="between"><b>'+short+'</b><small>'+counts+'</small></div>'+
 bar(100*(won?g.chainLeft/duration:g.chainRun/target),won?'#118568':'#7360c3')+
 '<small>'+note+'</small><details'+(preview?' open':'')+'><summary>Ortak payları '+gain+'</summary>'+
 '<small>Beşiktaş · Maslak · Bebek</small><b>'+rates+'</b><small>Üsküdar tamamen senin.'+(active?' Fark, standart paylara göre aylık net gelirindeki değişimdir.':'')+'</small>'+
 (won?'<small>Tek indirim · Şube azalırsa veya müdür atanırsa indirim durur, süre işler.</small>':
 '<small>Dört şubeyi müdürsüz yönetirken ortaklar hedefe kadar '+trial+' puan fazla pay alır. Hedefi tutturursan ertesi mevsimden itibaren '+duration/4+' yıl boyunca standarttan '+discount+' puan az alırlar.</small><small>Seri için 4 şubeyi kârda tut ve kendin yönet. Zararda pay yok.</small>')+'</details></div>'
}
function expansion(){
 if(g.rank!==3||g.job!==0)return ''
 const k=cafeBranches.findIndex(([key])=>!flag(key))
 if(k===-1)return ''
 const [key,title]=cafeBranches[k],cost=cafePrice59(k),label=cafeName(k)
 const due=g.cardDebt
 const lock=once('branch')?'Bir mevsimde bir şube açabilirsin.':g.term||g.arrears?'Önce kredi ve yapılandırılmış borcunu kapat.':due&&g.money<cost+due?'Kartı da kapatmak için '+tl(cost+due-g.money)+' daha gerekli.':need(0,cost)
 const shops=g.cafes.slice()
 shops[k]=freshCafe(k)
 const estimate=cafePlan(k,shops[k],chainDelta(shops))
 return option('cafe',title,label+' · '+tl(cost),()=>detail(label+' · Yeni şube',
 (enabled58('invest')?pair('Yatırımcı katkısı',tl(cafeBranches[k][2]-cost)):'')+pair('Açılış yatırımı',tl(cost))+(due?pair('Kart borcu',tl(due))+pair('Toplam ödeme',tl(cost+due))+pair('Kalan nakit',tl(g.money-cost-due)):'')+pair('Kârdan ortağın payı','%'+estimate.cut)+(partnerCut[k]?'<small>Ortak yalnız kârdan pay alır.</small>':'')+pair('Bu mevsim aylık sonuç',tl(estimate.net))+(shops.every(Boolean)?chainPanel(shops,true):'')+pair('Semtin tercihi',menuNames[cafeAreas[k][5]])+
 '<small>Tam kadro · Klasik menü · Üst üste 4 zararda kapanır.</small>',lock,()=>{
  if(g.job!==0||g.rank!==3||once('branch')||g.term||g.arrears||g.cardDebt!==due||g.money<cost+due||flag(key))return
  if(due)payCardPrincipal(due)
  mark(key);g.cafes[k]={...freshCafe(k),capital59:cost};used('branch')
  result('Yeni şube',(due?tl(due)+' kart borcunu kapattın. ':'')+label+' şubesinde ilk sipariş alındı.',{money:-cost,mood:10},0,0,cafeBoard,'Şubelerim')
 },due?'Kartı kapat ve şubeyi aç':'Şubeyi aç'),lock,'inspect')
}
function business(){return cafeLink()+expansion()}
function cafeBoard(){
 const cards=g.cafes.map((b,k)=>{
  if(!b)return ''
  const q=cafePlan(k,b)
  return btn('<div class="between"><strong>'+cafeName(k)+'</strong><b class="'+(q.net<0?'bad':'good')+'">'+tl(q.net)+' / ay</b></div>'+
  '<small>'+(b.slump?'İnşaat · '+b.slump+' mevsim':cafeFault[b.fault]||cafeMarket[b.market][0])+' · '+crewNames[b.crew]+'</small>'+cafeGauges(b)+
  (b.streak?'<b class="bad">Üst üste zarar '+b.streak+'/4</b>':'')+
  '',()=>manageCafe(k),'cafeTile')
 }).join('')
 modal('Şubelerim',bulletin52()+'<div class="cafeStrip"><small>Bu mevsim · net</small><strong>'+tl(shopShare()*3)+'</strong></div>'+chainPanel()+cards+expansion()+
 fold('journal','Kapanan şubeler',String(g.closedCafes),'<small>Üst üste 4 zarar şubeyi kapatır. Demirbaşlar yatırımın %20’sine satılır.</small>'),wallet)
}
function cafeGauges(b){
 return '<div class="cafeGauges">'+[['Ekip',b.morale],['Müşteri',b.loyalty],['Ekipman',b.condition]].map(([t,v])=>'<div>'+t+' '+v+'<span><em style="width:'+v+'%;background:'+(v<45?'#bd4653':'#198376')+'"></em></span></div>').join('')+'</div>'
}
function manageCafe(k){
 const b=g.cafes[k]
 if(!b)return cafeBoard()
 const p=cafePlan(k),again=()=>manageCafe(k),name=cafeName(k)
 const change=(key,labels)=>'<div class="cafeSwitch">'+labels.map((label,v)=>btn(label,()=>{b[key]=v;commit();again()},b[key]===v?'chosen':'',b[key]===v)).join('')+'</div>'
 const ops=cafeOps(k).map(o=>{
  const lock=once(o.key)?'Bu mevsim yapıldı.':need(o.en,o.price)
  return option(o.icon,o.title,spend(o.en,o.price),()=>detail(o.title,'<p>'+o.desc+'</p>'+spend(o.en,o.price)+riskHint(-o.en),lock,()=>{
   if(once(o.key)||need(o.en,o.price))return
   used(o.key);o.act();result(name,o.desc,{energy:-o.en,money:-o.price},0,0,again,'Şubeye dön')
  }),lock,'inspect')
 }).join('')
 const value=exitPrice(k)
 modal(name+' · Yönetim',
 bulletin52()+'<div class="cafeStrip"><small>'+(b.slump?'Cadde kapalı':cafeMarket[b.market][0])+' · '+(b.streak?'Zarar '+b.streak+'/4':'Bu mevsim')+'</small><strong>'+tl(p.net)+' / ay</strong><small>Şu ana kadarki işletme sonucu '+tl(b.total)+'</small></div>'+
 cafeGauges(b)+'<details><summary>Aylık hesap</summary>'+pair('Geçen mevsim',b.last==null?'—':tl(b.last))+pair('Ciro',tl(p.sales))+pair('Malzeme ve komisyon',tl(p.stock))+pair('Ortak payı · %'+p.cut,tl(p.share))+pair('Kira',tl(p.rent))+pair('Personel',tl(p.pay))+pair('Açılış yatırımı',tl(b.capital59||cafeBranches[k][2]))+pair('Yatırım sonrası toplam',tl(b.total-(b.capital59||cafeBranches[k][2])))+'</details>'+
 slumpPanel(k)+faultChoices(k)+'<div class="between"><b>Ekip</b>'+infoButton('Ekip ve menü','<p>Küçük ekip daha az sipariş alır ve daha çabuk yorulur. Müdürün maaşına rutin bakım ve ekip yönetimi dahil.</p><p>Son seçimlerin mevsim sonunda uygulanır.</p>')+'</div>'+change('crew',crewNames)+(g.cafes.every(Boolean)?'<small>Ortak payı %'+p.cut+(ownerChain()?'':' · Müdür var')+'</small>':'')+
 '<b>Menü · semtin tercihi '+menuNames[cafeAreas[k][5]]+'</b>'+change('menu',menuNames)+
 ops+
 btn('Şubeyi devret · '+tl(value),()=>detail('Şubeyi devret','<p>'+name+' kapanacak. Bu dönemden gelir veya gider yazılmayacak.</p>'+pair('Devir bedeli',tl(value)),'',()=>{
  dropCafe(k);used('branch');result('Devir tamamlandı',name+' şubesini devrettin.',{money:value},0,0,wallet,'Cüzdan')
 },'Devret'),'btn light'),cafeBoard)
}
const cafeFault=['','Su baskını','Soğutucu arızası']
function slumpPanel(k){
 const b=g.cafes[k],price=48000+k*16000,live=!!b.delivery,offer=b.slump&&!live
 const lock=offer?need(6,price):''
 const line=live?deliveryLabels[b.orders]+' talep · '+b.slump+' mevsim':offer?'Cadde kapalı · '+b.slump+' mevsim'+spend(6,price):'Paket servis · Cadde açık'
 return option(deliveryMark(),offer?'Paket servise geç':'YemekÇantası',(offer?'YemekÇantası · ':'')+line,()=>{
  const page=deliveryPanel(k,price)
  if(!offer)return modal('YemekÇantası',page+btn('Şubeye dön',()=>manageCafe(k),'btn wide'),()=>manageCafe(k),'parcel')
  detail('YemekÇantası',page+traitNote56(edge56('delivery'))+riskHint(-6),lock,()=>{
   if(!b.slump||b.delivery||need(6,price))return
   b.orders=deliveryDemand(k,b);b.delivery=1
   adjust({money:-price,energy:-6})
   log('YemekÇantası · '+cafeName(k)+' · '+deliveryLabels[b.orders]+' talep. Kurulum −'+tl(price)+' · −6 enerji.')
   commit()
   modal('YemekÇantası',deliveryPanel(k,price,true)+btn('Şubeye dön',()=>manageCafe(k),'btn wide'),()=>manageCafe(k),'parcel')
  },'Sözleşmeyi onayla',()=>manageCafe(k))
 },lock,'inspect parcelLink')
}
function cafeWarning(){
 if(!g.cafes.some(b=>b&&(b.fault||b.slump||b.streak>=2)))return ''
 return btn('Şubede zarar riski · Yönet',cafeBoard,'btn light')
}
function faultChoices(k){
 const b=g.cafes[k]
 if(!b.fault)return ''
 const fee=68000+14000*k
 const repair=(title,en,price)=>{
  const lock=need(en,price)
  return option('work',title,spend(en,price),()=>detail(title,'<p>Satış kapasitesi bu mevsim normale döner.</p>'+spend(en,price)+riskHint(-en),lock,()=>{
   if(!b.fault||need(en,price))return
   b.fault=0;b.condition=Math.max(b.condition,75)
   result('Sorun giderildi','Şube tekrar tam kapasiteyle çalışıyor.',{energy:-en,money:-price},0,0,()=>manageCafe(k),'Şubeye dön')
  }),lock,'inspect')
 }
 return '<b class="bad">'+cafeFault[b.fault]+' · Ciro −%52</b><small>Büyük onarım senin kararın. Üst üste 4 zararda kapanır.</small>'+repair('Servis çağır',0,fee)+repair('Onarımı ekiple yönet',21,Math.floor(fee*.4))
}
function cafeOps(k){
 const b=g.cafes[k],add=(v,x)=>b[v]=clamp(b[v]+x)
 return [
 {icon:'work',key:'service'+k,title:'Ekipman bakımı',price:16000+k*3000,en:3,desc:'Ekipman +55. Yıpranma azaldıkça daha çok sipariş yetişir.',act:()=>add('condition',55)},
 {icon:'people',key:'morale'+k,title:'Ekibe prim ver',price:9500+k*2500,en:0,desc:'Ekip morali +32. Morali yüksek ekip müşteriyi geri getirir.',act:()=>add('morale',32)},
 {icon:'cafe',key:'visit'+k,title:'Şubede çalış',price:0,en:11,desc:'Ekip morali +12 ve müşteri bağlılığı +10.',act:()=>{add('morale',12);add('loyalty',10)}}
 ]
}
