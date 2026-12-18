// Tier 1 also covers saves and background gifts from before the equipment catalogue.
const kit={
 rod:{title:'Olta',about:'İskelede balık tutma etkinliğini açar. Her balık için taban ücretin artar.',models:[['Shimora Reef',4200,150,450],['Shimora Tide',16800,230,720],['Shimora Deep',52000,320,1150]]},
 shoes:{title:'Koşu ayakkabısı',about:'Çeviklik isteyen seçimlerde ve iş başvurularında avantaj sağlar. Spor eğitmenliği için geçerlidir.',models:[['Nivo Air',3500,0],['Nivo Swift',14800,0],['Nivo Apex',46500,0]]},
 pc:{title:'Bilgisayar',about:'Mantık isteyen seçimlerde avantaj sağlar. Grafiker ve geliştirici ilanlarının ekipman şartını karşılar.',models:[['Lenova Core',17500,350],['Lenova Pixel',52500,500],['Lenova Nova',145000,750]]}
}
function gearRank(id){
 if(!has(id))return 0
 const n=g.gear?.[id]
 return n===2||n===3?n:1
}
function gearService(id){return kit[id].models[gearRank(id)-1]?.[2]||0}
function fishValue(rank=gearRank('rod')){return kit.rod.models[Math.max(0,rank-1)][3]}
function gearBonus(id,n){
 return id==='rod'?tl(fishValue(n))+' / balık':(id==='pc'?'Mantık':'Çeviklik')+' +'+n
}
function kitArt(id,n){
 const color=['#19867d','#3168cc','#8545c5'][n-1]
 const path=id==='pc'?'<rect x="10" y="8" width="44" height="30" rx="4" fill="#233655"/><path fill="currentColor" d="M13 11h38v24H13z"/><path d="M13 31l15-10 10 5 13-12v21H13" fill="#fff" opacity=".35"/><path d="M10 38h44l6 7H4z" fill="#7c97b2"/><path d="M5 45h54" stroke="#283456" stroke-width="3"/>':
 id==='shoes'?'<path fill="#193353" d="M5 35l3-20q12 9 19-5l15 15q6 4 12 4 7 1 7 10l-4 4q-13 4-52 0Z"/><path fill="currentColor" d="M5 35l3-16q12 8 20-5l14 12q6 4 12 4 5 1 6 6-13 7-55 0Z"/><path d="M11 31q3-8 8-7l4 6q11-4 25-1-13 0-25 6-3 1-5-6Z" fill="#fff"/><path d="M31 16l-4 4m8 0-4 4m8 0-3 2" stroke="#cfefff" stroke-width="2" stroke-linecap="round"/><path d="M4 35q13-1 26 2 15 3 30-3v5q-12 6-56 2Z" fill="white"/><rect x="8" y="37" width="14" height="3" rx="1.5" fill="currentColor"/>':
 '<path fill="none" stroke="currentColor" stroke-width="4" d="M7 44Q33 6 54 9"/><circle cx="23" cy="34" r="8" fill="#183859"/><circle cx="23" cy="34" r="4" fill="currentColor"/><path d="M54 9v25q0 13-9 5" fill="none" stroke="#203b58" stroke-width="2"/><rect x="50" y="21" rx="4" width="8" height="13" fill="#ff7554"/>'
 return '<svg class="kitArt" viewBox="0 0 64 52" style="color:'+color+';background:'+color+'16" aria-hidden="true">'+path+'</svg>'
}
function gearShelf(id){
 const {title,about,models}=kit[id],owned=gearRank(id)
 return fold(kitArt(id,owned||1),title,owned?models[owned-1][0]:'','<section class="gearShelf">'+models.map(([model,price,service],j)=>{
  const n=j+1,label=model+' · '+title,bonus=gearBonus(id,n)
  const gate=owned>=n?(owned===n?'Sende var':'Daha iyi bir modelin var'):id==='pc'&&g.level<3?'Seviye 3 gerekli.':''
  const lock=gate||(need(0,price)?'Nakit yetersiz.':''),cardLock=gate||cardBlock(price)
  const body='<div class="kitName">'+kitArt(id,n)+'<span><small>Seviye '+n+'</small>'+model+'</span></div>'+pair('Yeni bonus',bonus)+(owned?pair('Mevcut bonus',gearBonus(id,owned)):'')+pair('Fiyat',tl(price))+pair('Aylık bakım',tl(service))+'<small>'+about+(owned?' Yeni model eskisinin yerini alır. Bonuslar birikmez.':'')+'</small>'
  function buy(card=false){
   if(gate||gearRank(id)>=n||(card?cardBlock(price):need(0,price)))return
   if(card)chargeCard(model,price)
   if(!has(id))g.items.push(id)
   g.gear={...g.gear,[id]:n}
   result(model,title+' · '+bonus+(card?' · Karta '+tl(price)+' yansıdı.':''),{money:card?0:-price,mood:5},5,0,()=>market(4),'Ekipmana dön')
  }
  return option(kitArt(id,n),'<span class="kitTitle" aria-label="'+label+'">'+model+'</span>','Sv. '+n+' · '+bonus+'<br><b>'+tl(price)+'</b>',()=>detail(label,body+(gate?'':cardCheckout(model,price,()=>buy(true))),lock,()=>buy(),owned?'Yükselt · Nakit':'Satın al · Nakit'),cardLock?lock:'','inspect')
 }).join('')+'</section>','gearFold')
}
function deliveryMark(){
 return '<span class="bagMark"><svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true"><path d="M9 17h30l3 23H6z" fill="white"/><path d="M16 19v-4a8 8 0 0 1 16 0v4" stroke="white" stroke-width="4" fill="none"/><path d="M17 26q7 11 14 0" stroke="#df1857" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg></span>'
}
function deliveryPanel(k,price,just=false){
 const b=g.cafes[k],p=cafePlan(k),live=!!b.delivery
 const banner='<div class="bagHero"><div class="row">'+deliveryMark()+'<div><strong>YemekÇantası</strong><small>'+cafeName(k)+' · Restoran paneli</small></div></div><div class="between"><b>'+(live?'Siparişe açık':b.slump?'Yeni teklif':'Beklemede')+'</b><span>'+(b.slump?b.slump+' mevsim kaldı':'Cadde açık')+'</span></div></div>'
 const summary='<div class="bagBox"><small>Şubeden sana kalan · bu ay</small><strong>'+tl(p.net)+'</strong>'+pair('Ciro',tl(p.sales))+(live?pair('Platform kesintisi · %4,5',tl(Math.round(p.sales*.045))):'')+pair('Ortak payı',tl(p.share))+'</div>'
 if(live)return banner+(just?'<b>Sözleşme başladı · −'+tl(price)+' · −6 enerji</b>':'')+
 '<div class="bagBox">'+pair('Sipariş talebi',deliveryLabels[b.orders])+pair('Normal aya göre ciro kaybı','%'+deliveryLoss(k,b))+'</div>'+summary+'<small>Talep sabit. Cadde açıldığında sözleşme biter.</small>'
 if(!b.slump)return banner+summary+'<div class="bagBox"><b>Geçici paket servisi</b><p>Metro inşaatı caddeni kapattığında burada bir teklif bulacaksın. O zamana kadar müşteri bağlılığını ve ekip moralini yüksek tutmak yoğun talep şansını artırır.</p>'+pair('Kurulum',tl(price))+pair('Komisyon','%4,5')+'</div>'
 const rows=[1,2,3].map(level=>{
  const net=cafePlan(k,{...b,delivery:1,orders:level}).net
  return '<div class="between"><span>'+deliveryLabels[level]+'</span><b class="'+(net<0?'bad':'good')+'">'+tl(net)+'</b></div>'
 }).join('')
 return banner+'<div class="bagBox"><b>Metro inşaatı · Ciro −%53</b>'+pair('Servissiz aylık sonuç',tl(p.net))+'</div>'+
 '<div class="bagBox"><b>Talebe göre aylık kazancın</b>'+rows+'<small>%4,5 komisyon ve giderler dahil. Kurulum hariç.</small></div>'+
 '<small>Talep imzadan sonra netleşir. Cadde açılana kadar sabit.</small>'+pair('Tek seferlik kurulum',tl(price)+' · 6 enerji')
}
