// Area indices are part of the save format. Keep the original ten in order.
city.push(
 ['Esenyurt',14,47,false,.43,'Pazar','Sabah tezgâhı','Pazarcıyla birlikte tezgâh kur.','Yağmur bastırınca bütün sıra tek bir tentenin altına sığdınız. İlk yevmiyeni eve götürdün.',{money:2200,heart:-2},'earn'],
 ['Bağcılar',26,59,false,.60,'Tekstil','Desen çıkar','Kumaş parçalarından yeni bir desen oluştur.','Deneme baskısındaki hafif kayma desene derinlik kattı. Usta parçayı numune defterine ekledi.',{skill:6,money:1250},'learn'],
 ['Fatih',40,68,false,.79,'Kapalıçarşı','Hanlarda çıraklık','Bir cilt ustasının yanında gün geçir.','Eski seyahat defterinin sayfalarını diktin. Sahibi sana ilk sayfadaki tren yolculuğunu anlattı.',{skill:5,money:1650},'earn'],
 ['Sarıyer',78,8,false,1.68,'Balık pazarı','Mezatta çalış','Balıkçıların sabah satışını kayda al.','Defterde unutulan küçük tekneyi sen fark ettin. Reis günün sonunda kasadan payını ayırdı.',{money:2700,skill:3},'earn'],
 ['Gaziosmanpaşa',23,26,false,.57,'Saha','Üçlük turnuvası','Akşam mahalle takımına katıl.','Parkın ışıkları sönerken attığın son üçlüğü sadece iki takım gördü. Rövanşı yarına bıraktınız.',{mood:9,heart:9},'care'],
 ['Nişantaşı',43,36,false,1.73,'Moda evi','Vitrin düzenle','Yeni koleksiyon için bir vitrin tasarla.','Son mankene kendi atkını bağladın. İlk müşteri vitrindeki atkıyı sordu.',{money:3200,skill:2},'earn'],
 ['Bakırköy',16,77,false,1.38,'Marina','Gün batımı turu','Marinadan kalkan küçük bir tekneye bin.','Kaptan motoru durdurdu. Şehrin uğultusu kesilince uzaktan gelen sokak müziğini duydun.',{mood:17,heart:5},'fun'],
 ['Sultanbeyli',85,65,true,.49,'Aydos','Kale yürüyüşü','Ormanda bir patika izle.','Sabah sisi çekilince tepeden iki yakayı birden gördün. Dönüşte çam kokusunu üstünde taşıyordun.',{heart:14,mood:5},'care']
)
const localPrice=[0,0,0,0,0,0,1400,0,0,0,0,0,0,0,0,0,850,0]
const localEffort=[14,14,15,16,12,15,14,19,14,14,17,16,15,19,16,18,9,14]
// Three different stops per project. Rewards and progress are both persisted by act().
const circuits=[
 ['İlk koleksiyon','Özel sipariş',[
 [11,'Kumaş seç','Atölyenin artan kumaşlarından üç parçalık bir koleksiyon planla.','Kalan kumaşlar bir cekete yetiyor. Başakşehir’deki atölye kalıbını bekliyor.'],
 [9,'Numune diktir','Ceketini ilk kez bir modelin üstünde dene.','Cebi ters dikmişler. İçine bir not koyduğunda kimsenin görmemesi hoşuna gitti. Nişantaşı’na bir randevu aldın.'],
 [15,'Butik sunumu','İlk koleksiyonunu alıcılara göster.','İç cebin siparişin asıl nedeni oldu. Butik her ceketin içine bir şiir koymak istiyor.',15500]]],
 ['Son vapur','Gösterim geliri',[
 [0,'Vapur seslerini kaydet','Bir kısa film için Kadıköy iskelesinde ses topla.','Kayıtta vapurun düdüğüyle başlayan bir ıslık var. Üsküdar’dan ayrılan bir yolcu melodiyi tamamlamış.'],
 [4,'Kıyı çekimi','Kız Kulesi önünde son sahneyi çek.','Kamera kapanırken kadraja koşan iki kardeş filmin sonunu değiştirdi. Galata’da bir salon filmi gösterecek.'],
 [3,'İlk gösterim','Beyoğlu’nda ilk gösterimi düzenle.','Jenerik akarken seyirciler o ıslığa eşlik etti. Salon ikinci seansı da açtı.',13000]]],
 ['Denize dönüş','Tekne bakımı',[
 [5,'Tekneyi onar','Tersanede eski bir gezi teknesini elden geçir.','Kıçtaki boyanın altında teknenin eski adı belirdi. Sarıyer’deki ilk kaptan hâlâ limandaymış.'],
 [13,'Kaptanla deneme turu','Eski kaptanla birlikte tekneyi dene.','Kaptan yıllar önce kullandığı dümeni hemen tanıdı. Bebek’teki kulübe telefon açtı.'],
 [6,'Kulübe teslim et','Tekneyi Bebek koyuna götür.','Tekne bu yaz yelken öğrencilerine eşlik edecek. Kulüp sana bakım işlerini de teklif etti.',17600]]],
 ['Semt turnuvası','Antrenörlük',[
 [14,'Takımı topla','Mahalle sahasında takım seçmeleri yap.','En son gelen çocuk potanın altını kimseye bırakmadı. Ekip kondisyon için ormanda buluşacak.'],
 [8,'Takım kampı','Kent Ormanı parkurunda takımı çalıştır.','Sonuncuyu bekleyen ekibin tümü birlikte bitişe girdi. Beşiktaş’taki turnuvaya hazırsınız.'],
 [1,'Finale çık','Akatlar’da takımını finale çıkar.','İlk yarıyı geride kapattınız. Son saniyede gelen basketle tribün ayağa kalktı.',13100]]],
 ['İlk girişim','Ürün danışmanlığı',[
 [10,'Pazar araştırması','Esnafa gün sonunda elde kalan ürünleri sor.','Üç tezgâhta bir günlük satıştan fazla ürün kalmış. Maslak’taki bir ekip fikrini denemeye hazır.'],
 [7,'Prototip geliştir','Artan ürünleri listeleyen ilk sürümü hazırla.','Esnafın istediği tek özellik büyük bir sesli sipariş düğmesiymiş. Levent’te bir alıcı buldun.'],
 [2,'Yatırımcıya sun','Çalışan örneği yatırım komitesine göster.','Sunumun ortasında ilk gerçek sipariş geldi. Toplantı bitmeden pilot sözleşme hazırdı.',19000]]],
 ['Kayıp manzara','Fotoğraf baskısı',[
 [17,'Panorama çek','Aydos’tan şehrin panoramasını çek.','Fotoğrafın kenarındaki su kemerini Fatih’te bir sahaf tanıdı. Eski bir gravürü varmış.'],
 [12,'Gravürü karşılaştır','Sahafta aynı manzaranın eski hâlini incele.','Çizimdeki boş arazinin bugün neresi olduğunu anlayınca iki görüntüyü yan yana bastın.'],
 [16,'Sahil sergisi','Bakırköy sahilinde fotoğraflarını sergile.','Kalabalık kendi evini bulmak için fotoğrafın önünde sıraya girdi. İlk baskıların tükendi.',14600]]]
]
const routeIndex=d=>circuits.findIndex(r=>r[2].some(v=>v[0]===d))
const routeStep=(j,d)=>circuits[j][2].findIndex(v=>v[0]===d)
function routeCard(d){
 const j=routeIndex(d),[title,repeat,legs]=circuits[j],step=routeStep(j,d),done=g.trips[j],next=legs[done],here=legs[step]
 if(!projectAt(d))return ''
 const steps=legs.map(([area,name],k)=>'<div class="leg '+(done>k?'past':done===k?'now':'')+'">'+i(done>k?'circle-check':done===k?'map-pin':'lock-keyhole',15)+'<span>'+town(area)+' · '+name+'</span></div>').join('')
 const header='<div class="routeNote"><div class="between"><strong>'+title+'</strong><b>'+done+'/3</b></div>'+bar(done*100/3,'#15836a')+fold('map-pin','Proje rotası',tl(legs[2][4])+' · '+repeat,steps+'<small>Son durakta ödülü alırsın. İlerlemen korunur.</small>')+'</div>'
 if(!next)return header+(step===2?act('work',repeat,'Tamamladığın projeden yeni bir sipariş al.',19,0,'“'+title+'” için yeni bir sipariş tamamladın.',{money:Math.floor(legs[2][4]*.32),skill:2}):option('map-pin',repeat,town(legs[2][0])+' · Tekrar çalış',()=>cross(legs[2][0],false,project)))
 if(step!==done)return header+option('city','Sıradaki durak · '+town(next[0]),next[1]+spend(...fareTo(next[0])),()=>cross(next[0],false,project))
 return header+act('work',here[1],here[2],step===2?18:14,0,here[3]+(step===2?' Artık '+repeat.toLocaleLowerCase('tr-TR')+' işi yapabilirsin.':' Sırada '+town(legs[step+1][0])+' var.'),{skill:3,...(here[4]?{money:here[4]}:{})},()=>g.trips[j]++)
}
function borough(){
 const d=g.here,c=city[d],features={
 ...(d===14?{care:()=>gameOption(9)+act('park',c[6],c[7],localEffort[d],0,c[8],c[9])}:{
 [c[10]]:()=>act('city',c[6],c[7],localEffort[d],localPrice[d],c[8],c[9],()=>{if(d===5||d===11)mark(preparationKey(d))})})
 }
 if(d===localId())features.origin=originActivity
 venue(c[5]+' · '+c[0],features)
}
function project(){
 const d=g.here
 if(!projectAt(d))return myProjects()
 venue(circuits[routeIndex(d)][0],{earn:()=>routeCard(d)})
}
function jobDesk(){
 venue(jobTitle(),{earn:()=>shiftOptions()})
}
function shiftOptions(){
 const j=g.job,q=jobs[j],d=routesByJob[j]
 if(!q)return ''
 if(d!==g.here)return option('work','İşe git · '+town(d),'Vardiyan ve iş görevin burada.'+spend(...fareTo(d)),()=>cross(d,false,jobDesk))
 return gameOption(q.game,true)+act('work','Vardiyayı tamamla','Performans +16',18,0,q.story,{skill:2,mood:-2},()=>onDuty(16),once('shift')?'Bu mevsim çalıştın.':'')
}
function nightOut(){
 return act('summer','Felekten bir gece',g.here===3?'Asmalımescit’te canlı müzikle başlayıp sabah çorbasıyla bitir.':'Çarşıda arkadaşlarınla buluş. Geceyi sahilde bitir.',16,g.here===3?1850:1450,g.here===3?'Grubun solisti mikrofonu masana uzattı. Sabah eve dönerken sesin kısıktı ama o nakarat hâlâ dilindeydi.':'Son otobüsü kaçırdınız. İskeleye inip gün doğana kadar birbirinize çocukluk anılarınızı anlattınız.',{mood:24,rel1:7,heart:-2})
}
