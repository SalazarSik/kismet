const houses=['Aile evi','Paylaşımlı daire','Kiralık daire','Çatı katı','Deniz manzaralı daire','Bahçeli villa']
// Save slots refer to vehicle indices. Keep the original six in their original order.
const motors=[
 ['Blanka Celeste 26',0,12400,250,1,0,0,'#30d5bd','Moda','city'],
 ['Velora Strada 28',0,24500,330,2,1,2,'#ed7054','Fenerbahçe','road'],
 ['Yamori R110',1,74000,1200,3,3,4,'#ec593e','Hasanpaşa','street'],
 ['Hondo Viva 150',1,112000,1750,4,5,6,'#3599cc','Koşuyolu','scooter'],
 ['Renova Clioza',2,328000,3900,5,7,7,'#e39c21','Bostancı','hatch'],
 ['Volten GTR',2,670000,6200,7,12,9,'#397bc1','Suadiye','coupe'],
 ['Beldera Nova 24',0,4800,120,1,0,0,'#bc7651','Rasimpaşa','basket'],
 ['Beldera Fold',0,8900,180,1,0,1,'#7055bb','Yeldeğirmeni','mini'],
 ['Blanka Monte 29',0,17900,280,2,0,2,'#24c8ab','Fikirtepe','trail'],
 ['Velora Ion E',0,42000,510,3,2,4,'#39a276','Göztepe','electric'],
 ['Vespero 50',1,35500,690,2,1,3,'#dfaa19','Caferağa','scooter'],
 ['Hondo Paket 90',1,52900,890,2,2,4,'#249e9a','Osmanağa','cargo'],
 ['Yamori MT250',1,166000,2150,5,6,7,'#9560c4','Erenköy','street'],
 ['Kavaro Terra 500',1,269000,2890,6,8,9,'#265e89','Caddebostan','tour'],
 ['Tofaz Doğanay',2,128000,2350,3,3,4,'#75a571','Hasanpaşa','classic'],
 ['Fiora Picca',2,192000,2800,4,4,5,'#ee775b','Merdivenköy','mini'],
 ['Renova Luma',2,259000,3450,4,6,6,'#419ca5','Feneryolu','sedan'],
 ['Volten Variant',2,435000,4600,6,8,8,'#54819a','Kozyatağı','wagon'],
 ['Tora E1',2,556000,3650,7,10,8,'#9165c2','Moda','electric'],
 ['Roverra Peak',2,925000,7800,8,15,10,'#57856c','Acıbadem','suv'],
 ['Meridian S600',2,1380000,9350,10,19,11,'#344c79','Fenerbahçe','sedan'],
 ['Ferrosa Veloce',2,2480000,12800,12,24,12,'#d13c53','Suadiye','sport']
]
const motorType=['Bisiklet','Motosiklet','Otomobil']
function vehicle(){return motors[g.vehicle]}
const vehicleCost=()=>vehicle()?.[3]||0
const routeSaving=()=>vehicle()?.[6]||0
function carBody(style,c){
 // Roofline, windshield, hood, tail and ride height share the same wheel anchors.
 const [rear,front,roof,nose,tail,lift=0]=({
 classic:[28,68,18,82,12],mini:[28,63,16,80,18],sedan:[36,68,17,88,9],
 hatch:[23,65,15,85,12],wagon:[19,72,13,87,8],electric:[35,67,19,90,10],
 coupe:[42,69,20,89,8],suv:[20,75,12,90,7,4],sport:[43,67,25,90,6]
 })[style]
 const sporty=style==='sport'||style==='coupe',h=sporty?39:34-lift,end=style==='mini'?110:117
 return '<path d="M'+tail+' 58V'+(h+2)+'L'+(tail+6)+' '+h+'L'+rear+' '+roof+'H'+front+'L'+nose+' '+h+'L'+(end-4)+' '+(h+4)+'L'+end+' '+(h+10)+'V58H111a16 16 0 0 0-32 0H43a16 16 0 0 0-32 0Z" fill="'+c+'"/>'+
 '<path d="M'+(tail+12)+' '+h+'L'+(rear+3)+' '+(roof+4)+'H'+(front-2)+'L'+(nose-6)+' '+h+'Z" fill="#25435b"/>'+
 '<path d="M'+(rear+front)/2+' '+(roof+3)+'V'+h+'" stroke="'+c+'" stroke-width="3"/><path d="M47 50H76M51 39h5M'+(tail+2)+' '+(h+6)+'h5" stroke="#ffffffbb" stroke-width="3"/><path d="M'+(end-9)+' '+(h+7)+'h5" stroke="#ffefac" stroke-width="4"/>'+
 (style==='suv'||style==='wagon'?'<path d="M26 12V8H65V12" fill="none"/>':style==='sport'?'<path d="M12 38V31H5H21" fill="none"/>':style==='electric'?'<path d="M66 37L58 46H63L60 54L70 43H64Z" fill="#b4ffda" stroke="none"/>':'')
}
function vehicleArt(j){
 const [,type,,,,,,c,,style]=motors[j],bike=type===0
 const wheel=x=>'<circle cx="'+x+'" cy="57" r="'+(bike?16:13)+'" fill="'+(bike?'none':'#344255')+'" stroke="#213b51" stroke-width="'+(style==='trail'?6:4)+'"/><circle cx="'+x+'" cy="57" r="5" fill="#d4dee1"/>'
 const shield=['scooter','tour'].includes(style),cargo=['cargo','tour'].includes(style)
 const frame=bike?'<path d="M27 57L49 32H84L58 57H27M58 57L45 25M95 57L80 19" stroke="'+c+'" fill="none" stroke-width="5"/><path d="M37 24h15M77 18h12M54 60h8" stroke="#344255" stroke-width="4"/>'+
 (style==='basket'?'<path d="M86 24H106L102 36H90Z" fill="#e5aa60"/>':style==='electric'?'<path d="M60 51L74 37" stroke-width="9"/>':style==='road'||j===0?'<path d="M85 18Q103 15 95 29H90" stroke-width="4" fill="none"/>':style==='mini'?'<path d="M30 52L54 43" stroke="#7851b9" stroke-width="7"/>':style==='trail'?'<path d="M27 57L48 30L58 57M70 38L79 55" stroke="'+c+'" stroke-width="5" fill="none"/><path d="M30 57L47 32" stroke="#30394c" stroke-width="3"/>':''):
 '<path d="M26 57l17-17 31-3 10-14 11 34" fill="none" stroke="#364357" stroke-width="6"/><path d="'+(shield?'M16 34H47L55 50H71L76 22H88L79 58H46Z':'M14 33l22 3 24 6q8-18 26-11L69 58H46Z')+'" fill="'+c+'"/><path d="M30 35l26 3m28-11-5-7h-8" stroke="#213b51" stroke-width="5" fill="none"/><circle cx="90" cy="29" r="6" fill="#f9b538"/>'+
 (cargo?'<rect x="10" y="13" width="27" height="20" rx="4" fill="'+c+'"/><path d="M11 19H36"/>':'')
 return '<svg viewBox="0 0 124 82" width="106" height="74" aria-hidden="true"><rect width="124" height="82" rx="11" fill="#e9f0f2"/><text x="7" y="13" font-size="9" font-weight="950" letter-spacing="1" fill="#274059">'+motors[j][0].split(' ')[0].toLocaleUpperCase('tr-TR')+'</text><circle cx="95" cy="19" r="12" fill="#fff8ce"/><ellipse cx="62" cy="71" rx="55" ry="4" fill="#c0cfd6"/><g stroke-linejoin="round" stroke-linecap="round" stroke="#213b51" stroke-width="2">'+wheel(27)+wheel(95)+(type===2?carBody(style,c):frame)+'</g></svg>'
}
const spIcon='<span class="spLogo" aria-hidden="true">SS</span>'
function marketLink(){return option(spIcon,'Sarı Site','Emlak, araçlar ve ekipman',()=>market())}
function vehicleCard(j){
 const [model,type,cost,upkeep,l,w,,,hood]=motors[j]
 const info=g.vehicle===j?'Garajında':g.level<l||g.worked<w?'Sv. '+l+(w?' · '+w*3+' ay deneyim':''):'Bakım ve kullanım '+tl(upkeep)+'/ay'
 return btn(vehicleArt(j)+'<span class="fill"><small>'+motorType[type]+' · '+hood+'</small><strong>'+model+'</strong><b>'+tl(cost)+'</b><small>'+info+'</small></span>'+i('chevron-right',17),()=>listing(j),'listing')
}
const vehicleSale=price=>Math.floor(price*Math.max(.4,.82-.016*(g.turn-g.purchased)))
const houseSale=j=>j>=3?Math.floor(housePrices[j]*factor(g.residence)*.9):0
const housePrices=[0,17500,51000,2150000,4850000,10300000]
const housingBoost=j=>[0,0,2,2,4,6][j]
function housing(){market(3)}
function propertyArt(j){
 const color=['#f8bb67','#89c7b0','#f6b15c','#f29373','#89afec','#f2c07f'][j],floors=[2,3,4,2,3,2][j],villa=j===5
 const x=villa?16:30,y=66-floors*13
 return '<svg width="106" height="74" viewBox="0 0 124 82" aria-hidden="true"><rect width="124" height="82" rx="11" fill="#dbf0ff"/><circle cx="97" cy="16" r="10" fill="#ffda78"/><path d="M0 58Q50 50 124 58V71Q124 82 113 82H11Q0 82 0 71Z" fill="'+(j>=4?'#79d5dc':'#a6d6b1')+'"/><ellipse cx="62" cy="69" rx="55" ry="6" fill="#4f7e79" opacity=".32"/><g stroke="#33445c" stroke-linejoin="round" stroke-width="2"><path d="M108 66V45"/><ellipse cx="108" cy="46" rx="7" ry="13" fill="#50ac7c"/><path fill="'+color+'" d="M'+x+' '+y+'H92V67H'+x+'Z"/><path d="M'+(x-5)+' '+y+'L'+(x+11)+' '+(y-11)+'H78L97 '+y+'Z" fill="#c65b52"/>'+
 Array.from({length:floors},(_,i)=>[x+7,x+Math.floor((92-x)/2)-5,75].map((a,k)=>'<rect x="'+a+'" y="'+(y+4+i*13)+'" width="10" height="'+(i===floors-1&&k===1?10:7)+'" fill="'+(i===floors-1&&k===1?'#945a44':'#fcf5de')+'"/>').join('')).join('')+'</g></svg>'
}
function propertyCard(j,d,monthly=false){
 const here=g.house===j&&d===g.residence,price=Math.round(housePrices[j]*factor(d)),fee=housingFee(j,d),own=j>=3
 const sale=here?0:houseSale(g.house),due=price-sale
 const move=payment=>{
  g.items=g.items.filter(it=>it!=='renovation');g.house=j;g.here=g.residence=d;mapFilter=''
  result('Yeni adresin',info+' adresine taşındın.'+(sale?' Önceki evin '+tl(sale)+' karşılığında satıldı.':''),{money:-payment,mood:j?12:-4},0,0)
 }
 const lock=here?'Burada yaşıyorsun.':due>g.money&&due>0?tl(due-g.money)+' daha biriktirmen gerekiyor.':''
 const info=town(d)+' · '+['Aile evi','Kiralık oda','Kiralık 1+1','Satılık 1+1','Satılık 3+1','Satılık 5+1'][j]
 return btn(propertyArt(j)+'<span class="fill"><small>'+info+'</small><strong>'+houses[j]+'</strong><b>'+(monthly?tl(fee)+' / ay':here?'Şu anki evin':price?tl(price)+(own?'':' ilk ödeme'):'İlk ödeme yok')+'</b><small>'+(monthly?tl(price)+' ilk ödeme':tl(fee)+' / ay')+(sale?' · Takaslı':'')+'</small></span>'+i('chevron-right',17),()=>detail(houses[j],
 '<div class="listingHero">'+propertyArt(j)+'<div><small>'+info+'</small><b>'+tl(price)+'</b><small>'+(own?'Satış fiyatı':'İlk ödeme')+'</small></div></div>'+
 (sale?pair('Evini satarsan (%90)',tl(sale))+'<p>Taşındığında '+houses[g.house]+' satılır. Yenileme yeni eve taşınmaz.</p>':'')+
 '<div class="metrics">'+metric('home','Konut / ay',tl(fee))+metric('city','Ulaşım / ay',tl(commuting(g.job,d)))+'</div>'+((j===1||j===2)?'<small>'+(g.married?spouseStatus()+'. Tek başına '+tl(Math.round(tariffs[j]*factor(d)))+' ödersin.':'Eşinin katkısı çalışma durumuna bağlıdır.')+'</small>':'')+
 '<small>'+(j>=2?'Her mevsim +'+housingBoost(j)+' mutluluk.':j?'Masrafları ev arkadaşınla paylaşırsın.':'Çalışmıyorsan emekliliğe kadar konut giderin yok.')+'</small>'+
 (here?'':paymentPreview(due,fee-costs()['Konut ve faturalar']+commuting(g.job,d)-commuting(g.job),'home',own?move:null)+(lock?'':pair('Kalan bakiye',tl(g.money-due)))+'<div class="tags">'+impact({money:sale?-due:0,mood:j?12:-4})+'</div>'),lock,()=>{
 if(!here&&(due<=0||g.money>=due))move(due)
 },sale?'Evini sat ve taşın':own?'Satın al':'Taşın'),'listing estate')
}

function listing(j){
 const [model,type,price,monthly,l,w,save]=motors[j],own=g.vehicle===j
 const value=vehicleSale(price)
 const buyVehicle=amount=>{
  g.vehicle=own?-1:j;g.purchased=g.turn;g.items=g.items.filter(x=>x!=='bike')
  if(!own)g.items.push('bike')
  result(own?'Aracını sattın':'Aracın hazır',model+(own?' satıldı. Aylık giderin azaldı.':' garajına eklendi. Aylık giderin '+tl(monthly)+'.'),{money:own?value:-amount},0,0)
 }
 const lock=own?(g.job===1?'Kurye olarak çalışırken aracını satamazsın.':''):vehicle()?'Önce garajındaki aracı sat.':g.level<l||g.worked<w?'Seviye '+l+' ve '+w*3+' ay çalışma deneyimi gerekir.':need(0,price)
 detail(model,'<div class="listingHero">'+vehicleArt(j)+'<div><small>'+motorType[type]+'</small><b>'+tl(own?value:price)+'</b><small>'+(own?'Satış teklifi':'Satın alma')+'</small></div></div>'+
 '<div class="metrics">'+metric('money','Gider / ay',tl(monthly))+metric('energy','Kurye tasarrufu',save?save+' enerji':'Yok')+'</div>'+
 '<small>Kurye ilanına uygun · İkinci el değeri düşer.</small>'+paymentPreview(price,own?-monthly:monthly,'car',!vehicle()&&g.level>=l&&g.worked>=w?buyVehicle:null),lock,()=>buyVehicle(price),own?'Teklifi kabul et ve sat':'Satın al')
}
function goods(){
 return Object.keys(kit).map(gearShelf).join('')+fold('home','Ev ve yaşam','Yatak, kedi ve ev yenileme',[
 ['bed','Ortopedik yatak',12000,'Her mevsim 10 enerji daha yenilenir.','home'],['cat','Kedi sahiplen',0,'Aylık gider 800 ₺. Her mevsim +3 mutluluk.','heart']
 ].map(([id,t,c,d,k])=>{
 const gate=has(id)?'Zaten sende.':id==='bed'&&g.level<3?'Seviye 3 gerekli.':id==='cat'&&!flag('fed')?'Önce iskelede kedileri besle.':''
 const label=gearLabel(id,t),lock=gate||(need(0,c)?'Nakit yetersiz.':'')
 function receive(card=false){
  if(gate||has(id)||(card?cardBlock(c):need(0,c)))return
  if(card)chargeCard('Yatella Flex',c)
  g.items.push(id);if(id==='cat')g.catStart=g.turn
  result(label,id==='cat'?'Bir kediye yuva oldun.':t+' aldın. '+d+(card?' Karta '+tl(c)+' yansıdı.':''),{money:card?0:-c,mood:5},5,0)
 }
 return option(k,label,spend(0,c),()=>detail(label,'<p>'+d+'</p><div class="tags">'+impact({money:-c,mood:5})+'</div>'+
  (c&&!gate?cardCheckout('Yatella Flex',c,()=>receive(true)):''),lock,()=>receive(),id==='cat'?'Sahiplen':'Satın al · Nakit'),!gate&&c&&!cardBlock(c)?'':lock,'inspect')
 }).join('')+improvements())
}
function shop(){venue('Çarşı',{earn:()=>gameOption(8),care:()=>act('heart','Sağlık kontrolü','Muayeneye git ve sağlığını toparla.',0,2200,'Kontrolden sonra kendine daha iyi bakmaya başladın.',{heart:28}),fun:()=>option('star','Büyük planlar','Tatil ve dil eğitimi',extras)})}

function gearLabel(id,t){
 const label=kit[id]?kit[id].models[gearRank(id)-1]?.[0]:({bed:'Yatella Flex',studio:'Sonara Studio'})[id]
 return label?label+' · '+t:t
}
