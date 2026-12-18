// Stable area IDs also identify the property location in a saved life.
// title, map coordinates, coast (east), cost multiplier, destination, local activity
const city=[
 ['Kadıköy',70,74,true,1,'Bahariye','Sokak sahnesi','Açık mikrofonda bir şarkı söyle.','Pasajın camlarında kendi sesin yankılandı. Son vapurdan inenler de nakarata katıldı.',{mood:8,skill:4},'fun'],
 ['Beşiktaş',49,45,false,1.24,'Kulüp','Stand-up gecesi','Mahalleden bir anını anlat.','İlk şakana sadece garson güldü. Onu anlatmaya başlayınca bütün salon koptu.',{mood:12,rel2:6},'social'],
 ['Levent',40,27,false,1.48,'Plazalar','Şirket sunumu','Bir ekibin sunum dosyasını düzenle.','Grafikte ters okunan bir ekseni düzelttin. Toplantı bitmeden ücretin hesabına geldi.',{money:2350,skill:3},'earn'],
 ['Beyoğlu',29,55,false,1.15,'Galata','Kısa film seti','Bir dönem filminde figüran ol.','Sana verilen ceket üç beden büyüktü. Yönetmen yürüyüşünü çok beğendi, iki sahnede daha oynadın.',{money:1850,mood:6},'earn'],
 ['Üsküdar',75,48,true,.92,'Sofra','Mahalle sofrası','Komşuların tariflerini derle.','Aynı yemeğin üç ayrı adı, üç ayrı yolculuğu çıktı. İlk sayfayı birlikte yazdınız.',{rel1:9,skill:4},'social'],
 ['Pendik',85,89,true,.68,'Tersane','Ustalık atölyesi','Bir ustayla maket tekne yap.','Teknenin ilk denemede yana yatmasına gülüştünüz. İkinci turda suyun üstünde dümdüz ilerledi.',{skill:7,mood:3},'learn'],
 ['Bebek',70,29,false,1.92,'Koy','Yelken dersi','Koyda başlangıç dersine katıl.','Rüzgâr kesilince beklemeyi öğrendin. Kıyıya döndüğünde dümeni tek başına tutuyordun.',{heart:11,mood:10},'care'],
 ['Maslak',55,10,false,1.34,'Teknopark','Fikir maratonu','Bir gece boyunca prototip geliştir.','Boş kütüphane masalarını gösteren uygulamanı ilk deneyen jüri üyesi oldu.',{skill:8,energy:-19},'learn'],
 ['Sultangazi',23,12,false,.53,'Koru','Doğa rotası','Bir grupla orman parkurunu yürü.','Kuş seslerini kaydedip dönüş yolunda dinlediniz. Kaydın sonunda kendi kahkahanı duydun.',{heart:13,mood:7},'care'],
 ['Başakşehir',15,34,false,.78,'Sanayi','Tasarım atölyesi','Atölyede ürününü sergile.','Katlanır sehpanın ayağı takıldı. Yan masadaki usta bir menteşe uzattı, siparişini birlikte kutladınız.',{skill:5,money:1350},'earn']
]
const hometownByStory=[0,8,4,9,3,5,1,0,7]
const routesByJob=[0,10,3,7,4,11,1,3,8,13,2,15,17,5,16,9,3,7,6,14]
const town=n=>city[n][0]
const localId=()=>Number.isInteger(g.home59)&&city[g.home59]?g.home59:hometownByStory[g.bg]
const factor=d=>city[d][4]
function cityState(s,fresh=false){
 restoreTales65(s,fresh)
 restoreDiscovery63(s,fresh)
 const origin=hometownByStory[s.bg] 
 const index=(n,fallback)=>Number.isInteger(n)&&city[n]?n:fallback
 s.residence=index(s.residence,fresh?origin:0)
 s.here=index(s.here,s.residence)
 s.trips=circuits.map((_,j)=>Number.isInteger(s.trips?.[j])?clamp(s.trips[j],3):0)
 s.pitchAfter=circuits.map((_,j)=>Number.isInteger(s.pitchAfter?.[j])?clamp(s.pitchAfter[j],360):0)
 numberContact(s)
 if(!fresh&&s.used.includes('hired')&&s.used.includes('shift')&&!s.used.includes('played')&&!s.used.includes('act:Vardiyayı tamamla'))s.used=s.used.filter(k=>k!=='shift')
 if(!fresh)recoverProjectHistory(s)
 const number=(k,cap=100,min=0,start=0)=>s[k]=Number.isInteger(s[k])?Math.max(min,Math.min(cap,s[k])):start
 number('spouseWork',4,0,s.married?2:0);number('spouseSince',340);number('reviewAt',350,0,s.turn+4);number('thriftUntil',350);number('talkUntil',350);number('childPlan',350)
 number('chainRun',chainTerms.target);number('chainLeft',chainTerms.duration)
 if(s.chainRun<chainTerms.target)s.chainLeft=0
 number('locked',12);number('convictions',350);number('served',340)
 if(s.locked&&!s.dead){
  s.event='custody'
  const c=s.caseInfo||{}
  s.caseInfo={j:clamp(c.j|0,3),fine:clamp(c.fine|0,500000),seized:Number.isSafeInteger(c.seized)?Math.max(0,c.seized):0}
 }else if(s.event==='custody')s.event=null
 number('caught',350);number('darkBalance',500000000,-500000000);normalizeCafes(s)
 number('failures52',350);number('reopen52',355);number('wages52',1000000000);normalizeSchool(s);initCollege55(s);initTrade(s);number('playMs',100000000000)
 number('creditScore',100,0,60)
 s.creditNote=typeof s.creditNote==='string'?s.creditNote.slice(0,50):''
 number('cardTier',cardLevels.length-1,0,fresh?0:-1)
 number('cardDebt',1000000);number('cardPaid',1000000)
 s.bankMoves=Array.isArray(s.bankMoves)?s.bankMoves.filter(r=>Array.isArray(r)&&typeof r[0]==='string'&&typeof r[1]==='string'&&Number.isSafeInteger(r[2])).slice(0,20):[]
 number('arrears',100000000);number('term',40);number('installment',1000000);number('earned',1000000);number('busDue',500);number('fatigue',3)
 if(!s.term||!s.installment)s.term=s.installment=0
 number('ethic',100,-100);number('heat');number('shadow',500);number('suspended',4);number('stall',6)
 number('pitch64',360);number('archive',3,0,s.flags.includes('album')?3:0);number('ticket',999,-1,-1);number('lottoTurn',360,-1,-1)
 if(!Array.isArray(s.matches))s.matches=[]
 if(s.spark68)s.spark68=sparkProfile68(s.spark68)
 s.matches=s.matches.filter(m=>m&&(friendPool.includes(m.name)||isSparkName68(m.name))&&Number.isInteger(m.born)&&Math.abs(m.born)<=100&&Number.isInteger(m.area)&&city[m.area]&&m.face&&typeof m.face==='object').slice(0,12).map(m=>({...m,gender:cleanGender68(m.gender),face:cleanLook({appearance:m.face,face:1})}))
 if(s.candidate&&(!Number.isInteger(s.candidate.born)||18+Math.floor(s.turn/4)+s.candidate.born<18||Math.abs(s.candidate.born)>100))delete s.candidate
 s.rel=s.rel.slice(0,6+s.matches.length)
 while(s.rel.length<6+s.matches.length)s.rel.push(40)
 if(s.partner>=s.rel.length){s.partner=-1;s.married=false}
 return s
}
function mapFoot(){
 $('mapfoot').innerHTML=btn(i('map-pin',15)+town(g.here)+i('chevron-right',14),cityMap,'location')
}
function originRows62(){
 const rows=[
 ['Mahalle sineması','Beyaz perdeyi eski arkadaşlarınla kur.','Son sandalyeyi getiren bakkal çocukluğundaki filmin afişini de bulmuş.',{mood:12,rel1:8}],
 ['Ev bütçesine destek','Mahalleden sipariş topla.','Eski aile tariflerini komşulara yetiştirdin.',{money:1900,mood:6}],
 ['Bursiyer ağı','Yeni öğrencilere yol göster.','Bir öğrenci ilk bursunu aldığını sana yazdı.',{skill:6,mood:8}],
 null,
 ['Eski ekiple buluş','Çarşıda dayanışma tezgâhı aç.','Bir zamanlar sana el uzatan ustanın dükkânı için ilk kirayı topladınız.',{rel1:12,mood:12}],
 ['Sabah mezadı','Açık artırmayı yönet.','İlk kasayı sırtladığında iskelede henüz gün ağarmamıştı.',{money:2250,heart:3}],
 ['Kendi besten','Grubunla yeni bir şarkı kaydet.','Ev kaydınız gece radyosunda çaldı.',{money:1350,rel2:9}],
 ['Nadir kitap günü','Yıpranmış ciltleri onar.','Kapak kâğıdının altında unutulmuş bir şiir buldun.',{skill:5,money:1200}],
 ['Yeni komşular','Şehre yeni taşınanlara rehber ol.','İlk kez taşınmadan bir mahalle dolusu yeni insanla tanıştın.',{mood:8,skill:5}]]
 return rows[g.bg]
}
function originActivity(){
 if(g.bg===3)return storeActivity()
 const [t,d,msg,e]=originRows62()
 return mapAct62('home',t,d,13,0,msg,e)
}
function storeActivity(){
 const sales=1600+g.stall*650
 return '<div class="panel">'+pair('Aile dükkânı','Sv. '+(g.stall+1))+'<small>Her geliştirme satış gelirini 650 ₺ artırır.</small></div>'+
 mapAct62('shop','Kepengi aç','Eski müşterilere servis ver.',17,0,'Eski bir müşterin tezgâhtaki çocukluk fotoğrafını tanıdı. Günün satışını kasaya işledin.',{money:sales,skill:3})+
 (g.stall>=6?'':mapAct62('star','Dükkânı geliştir','Yeni raflarla kapasiteyi artır. Bir sonraki satışta +650 ₺.',9,5500+g.stall*2250,'Vitrini yeniledin. Dükkânın daha fazla müşteriye hazır.',{},()=>g.stall++,g.stall===6?'Dükkân son seviyede.':''))
}
