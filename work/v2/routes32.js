// Area indices are part of the save format. Keep the original ten in order.
city.push(
 ['Esenyurt',14,47,false,.43,'Pazar','Sabah tezgâhı','Pazarcıyla birlikte tezgâh kur.','Yağmur bastırınca bütün sıra tek bir tentenin altına sığdınız. Yevmiyeni eve götürdün.',{money:2200,heart:-2},'earn'],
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
 [8,'Takım kampı','Korudaki parkurda takımı çalıştır.','Sonuncuyu bekleyen ekibin tümü birlikte bitişe girdi. Beşiktaş’taki turnuvaya hazırsınız.'],
 [1,'Finale çık','Beşiktaş’ta takımını finale çıkar.','İlk yarıyı geride kapattınız. Son saniyede gelen basketle tribün ayağa kalktı.',13100]]],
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
const repeatOrders65=[
 [
  ['Bir ceketin astarına nikâh tarihini işle.','Provada damat iç cebi açınca tarihi gördü. “Artık unutmam” diyerek ceketi aldı.'],
  ['Bir müzisyen için sahne ceketi tasarla.','Mızrap için diktiğin küçük cep o kadar sevildi ki grubun kalanı da ölçü verdi.'],
  ['Butiğe çift taraflı bir ceket hazırla.','Vitrindeki iki mankenin aslında aynı modeli giydiğini müşteriler ancak yakından anladı.']
 ],
 [
  ['Kısa filmin gece seansını düzenle.','İzleyiciler son vapura yetişmek için jenerikle birlikte kalktı. Filmin müziğini ıslıkla çalarak çıktılar.'],
  ['Gösterimden sonra seyirci sorularını yanıtla.','Ön sıradan biri filmdeki ıslığı çaldı. Arkadan başka biri melodiyi tamamladı.'],
  ['Öğrenciler için özel bir gösterim yap.','Bir öğrenci sesleri nasıl kaydettiğinizi sordu. Çıkışta salon kapısının gıcırtısını kaydediyordu.']
 ],
 [
  ['Teknenin güvertesini yenile.','Tahtaların arasından çıkan eski bir madeni parayı kaptan uğur diye sakladı.'],
  ['Kulübün teknesindeki gıcırtıyı bul.','Herkes dümeni suçladı. Ses kaptanın katlanır sandalyesinden geliyordu. Bakımı bitirip sandalyeyi de yağladın.'],
  ['Teknenin solan adını yeniden boya.','İlk harfi çizmenle kıyıdan biri teknenin adını seslendi. Yıllar önce bu teknede çalışmış.']
 ],
 [
  ['Takıma son saniye hücumu çalıştır.','Herkes şut beklerken kaptan boşta kalan oyuncuya pas verdi. Maçı o basketle aldınız.'],
  ['Yeni oyuncularla serbest atış çalış.','İlk beşini kaçıran oyuncu çizgiden ayrılmadı. Son üçü üst üste girince takım sahaya koştu.'],
  ['Bir hazırlık maçı yönet.','Son çeyrekte yedeklere şans verdin. Maç bitince ilk beş senden rövanş istedi.']
 ],
 [
  ['Esnafla sipariş ekranını sadeleştir.','Metin gözlüğünü takmadan siparişi okuyunca yazı boyutunda anlaştınız.'],
  ['Teslim saatlerini gösteren yeni ekranı dene.','Herkes aynı anda gelmesin diye saatleri böldünüz. İlk kez pazar kapanırken tezgâhın önü boş kaldı.'],
  ['Kasa ve adet seçeneklerini ayır.','Denemede tek tuşla otuz kasa biber isteyen müşteri bu kez tam otuz biber aldı.']
 ],
 [
  ['Eski ve yeni manzarayı tek çerçeveye sığdır.','Müşteri eski evini solda, yeni evini sağda bulup iki çatıyı da parmağıyla gösterdi.'],
  ['Bir kitapçı için geniş bir panorama bas.','Baskıyı duvara asarken kitapçı merdivene çıktı. Çocukluğunun geçtiği sokağı arıyormuş.'],
  ['Sahil sergisinden üç kareyi kartpostal yap.','İlk müşteri kartı yıllar önce taşındığı mahallenin bakkalına göndereceğini söyledi.']
 ]
]
function routeCard(d){
 const j=routeIndex(d),[,repeat,legs]=circuits[j],step=routeStep(j,d),done=g.trips[j],next=legs[done],here=legs[step]
 if(!projectAt(d))return ''
 const steps=legs.map(([area,name],k)=>'<div class="leg '+(done>k?'past':done===k?'now':'')+'">'+i(done>k?'circle-check':done===k?'map-pin':'lock-keyhole',15)+'<span>'+town(area)+' · '+name+'</span></div>').join('')
 const header=fold('map-pin','Proje rotası','',pair('İlerleme',done+' / 3')+bar(done*100/3,'#15836a')+steps+pair('Son durak',tl(legs[2][4]))+pair(repeat,tl(Math.floor(legs[2][4]*.32))))
 if(!next){
  if(step!==2)return header+option('map-pin',repeat,town(legs[2][0])+spend(...fareTo(legs[2][0])),()=>cross(legs[2][0],false,project))
  const draw=tale65('order'+j,3),[task,outcome]=repeatOrders65[j][draw.index]
  return header+act('work',repeat,task,19,0,outcome,{money:Math.floor(legs[2][4]*.32),skill:2},()=>rememberTale65(draw))
 }
 if(step!==done)return header+option('city','Sıradaki durak · '+town(next[0]),next[1]+spend(...fareTo(next[0])),()=>cross(next[0],false,project))
 return header+act('work',here[1],here[2],step===2?18:14,0,here[3]+(step===2?' Artık '+repeat.toLocaleLowerCase('tr-TR')+' işi yapabilirsin.':' Sırada '+town(legs[step+1][0])+' var.'),{skill:3,...(here[4]?{money:here[4]}:{})},()=>g.trips[j]++)
}
function borough(){
 const d=g.here,c=city[d]
 const story=tale65('city'+d,boroughStories65[d].length)
 const [prompt,outcome]=boroughStories65[d][story.index]
 const special=()=>mapAct62(d===14?'park':'city',c[6],prompt,localEffort[d],localPrice[d],outcome,c[9],
  ()=>{rememberTale65(story);if(d===5||d===11)mark(preparationKey(d))},'',d)
 const features={[c[10]]:()=>(d===14?publicGame62(9):'')+special()}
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
 if(!q||!workNames62().length)return ''
 if(d!==g.here)return option('work','İşe git · '+town(d),spend(...fareTo(d)),()=>cross(d,false,jobDesk))
 return gameOption(q.game,true)+extraShift62()+(once('shift')?'':mapAct62('work','Vardiyayı tamamla','Performans +16',18,0,q.story,{skill:2,mood:-2},()=>onDuty(16),once('shift')?'Bu mevsim çalıştın.':''))
}
function nightOut(){
 return mapAct62('summer','Felekten bir gece',g.here===3?'Asmalımescit’te canlı müzikle başlayıp sabah çorbasıyla bitir.':'Çarşıda arkadaşlarınla buluş. Geceyi sahilde bitir.',16,g.here===3?1850:1450,g.here===3?'Grubun solisti mikrofonu masana uzattı. Sabah eve dönerken sesin kısıktı ama o nakarat hâlâ dilindeydi.':'Son otobüsü kaçırdınız. İskeleye inip gün doğana kadar birbirinize çocukluk anılarınızı anlattınız.',{mood:24,rel1:7,heart:-2})
}
