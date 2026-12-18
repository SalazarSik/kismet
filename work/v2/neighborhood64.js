// Each new stop belongs to one illustration. Its permanent ID is also its season key.
function scene64(id,label,cat,icon,title,en,price,prompt,...options){
 return {id,label,cat,icon,title,en,price,prompt,options}
}
const localScenes64=[
 [scene64('bull','Boğa','social','people','Boğa’da buluş',8,0,'Kalabalıkta arkadaşını nasıl bulacaksın?',
  ['Heykelin pozunu ver',{mood:5,rel2:3},'Arkadaşın seni hemen tanıdı. Şimdi ikinizin de profilinde boynuzlu bir fotoğraf var.'],
  ['Eski buluşma yerinizi tarif et',{rel2:6},'İkiniz de kapanan plakçının önüne geldiniz. Meğer aynı vitrini özlemişsiniz.']),
  scene64('garden','Moda','fun','flower','Çimlerde piknik yap',7,120,'Örtünü çiçeklerin yanına ser.',
  ['',{mood:9,heart:2},'Rüzgâr peçeteni uçurdu. Peşinden giderken çimlerin arasında bir yonca buldun.'])],
 [scene64('palace','Saray','learn','landmark','Dolmabahçe’yi gez',12,350,'Saray kapısından girdin. İlk durak?',
  ['Saat koleksiyonu',{skill:6},'Rehber bir saatin kapağını açtı. Tik takların arasına küçücük bir kuş sesi karıştı.'],
  ['Deniz kapısı',{mood:7,skill:2},'Boğaz’a açılan kapıda eski bir kartpostalı manzarayla hizaladın. Karşı kıyı ne kadar değişmiş!']),
  scene64('fans','Tribün','fun','trophy','Maçta tezahürat yap',10,420,'Atkını al, kapalı tribüne geç.',
  ['',{mood:13},'Son dakikada gelen golü görmedin. Önündeki sıra sevinçten seni havaya kaldırmıştı.'])],
 [scene64('roof','Teras','fun','city','Kuleleri fotoğrafla',8,0,'Cam kubbeye yansıyan şehri yakala.',
  ['',{mood:5,skill:2},'Fotoğrafı ters çevirince kuleler gökyüzünden sarkıyor gibi göründü.']),
  scene64('rush','Durak','earn','work','Çıkış saatinde anket yap',12,0,'Durakta yolcuların aktarmalarını say.',
  ['',{money:1050,skill:2},'En yoğun saati doğru tahmin ettin. Son otobüs kalkarken anket ücretini aldın.'])],
 [scene64('trolley','İstiklal','fun','city','Nostaljik tramvaya bin',7,45,'Tünel’den Taksim’e giderken cam kenarını kap.',
  ['',{mood:8},'Zil her çaldığında sokaktaki müzisyen aynı notayı çaldı. İnerken sen de ıslıkla eşlik ettin.'])],
 [scene64('courtyard','Avlu','learn','landmark','Revakları çiz',11,0,'Avludaki kemerleri eskiz defterine geçir.',
  ['',{skill:5},'İlk kemer eğri oldu. Taş aralarını sayınca gerisini cetvelsiz çizebildin.']),
  scene64('gulls','Rıhtım','fun','sea','Kız Kulesi’ni resmet',8,60,'Suyun rengi değişiyor. Neye odaklanırsın?',
  ['Dalgaların ışığına',{mood:7},'Boyayı ıslak kâğıda damlattın. Kıyıya vuran köpüğü en iyi boş bıraktığın yerler anlattı.'],
  ['Kulenin siluetine',{skill:3,mood:2},'Vapur geçerken kule bir an kayboldu. Gözünü kapatıp çatıyı ezberden çizdin.'])],
 [scene64('pavilion','Köşk','social','people','Sahil korosuna katıl',10,0,'Camlı köşkte koro provası var.',
  ['Soloyu dene',{skill:3,mood:3},'Tiz notada sesin çatladı. İkinci denemede arkandan koca bir koro yükseldi.'],
  ['Arkadaşını da çağır',{rel1:6,mood:2},'Aynı şarkının sözlerini yıllardır ikiniz de yanlış söylüyormuşsunuz.']),
  scene64('shore','Çardak','care','park','Sahilde esne',8,0,'Çardağın yanında sabah egzersizi yap.',
  ['',{heart:7},'Her dalgada bir nefes verdin. Omuzlarındaki gerginliği ancak geçince fark ettin.'])],
 [scene64('bridge','Köprü','learn','city','Boğaz trafiğini izle',9,0,'Köprünün altından geçen gemileri tanı.',
  ['',{skill:4,mood:2},'Yanındaki emekli kaptan gemilerin gövdesindeki çizgileri gösterdi. Artık hangisinin yüklü olduğunu seçebiliyorsun.']),
  scene64('tea','Teras','social','cafe','Boğaz’da kahvaltı et',6,550,'Bir arkadaşınla denize karşı otur.',
  ['',{rel2:7,mood:6},'Masada tek bir zeytin kalana dek konuştunuz. Hesabı istemek ikinizin de aklına gelmedi.'])],
 [scene64('metro','Metro','learn','journal','Vagonda kitap değiştir',8,0,'Koltukta bir kitap var. Kapağında “Oku, bırak” yazıyor.',
  ['Notları takip et',{skill:4},'Altı çizili kelimeleri birleştirince önceki okurun yazdığı bir şiir çıktı.'],
  ['Bir sayfa da sen ekle',{skill:2,mood:4},'Boş sayfaya yolculuğunu yazdın. İnerken yeni okurun ilk satırda gülümsediğini gördün.']),
  scene64('garage','Oto Sanayi','learn','car-front','Ustanın yanına uğra',12,0,'Maslak’ta bir usta seni atölyesine çağırdı.',
  ['Ustayla arıza ara',{skill:6},'Yarım saattir aranan tıkırtı bagajdaki boş kavanozdan geldi. Usta güldü. “Önce bagajı aç, sonra kaputu.”'],
  ['Eski arabayı incele',{skill:3,mood:5},'Torpidodaki kaseti taktınız. Usta ilk çırağının yaptığı karışık kasedi hemen tanıdı.']),
  scene64('tower','Kule','earn','work','Ofis bitkilerine bak',13,0,'Hafta sonu kuledeki saksıları sula.',
  ['',{money:1250,mood:2},'Pencereye en yakın bitkinin güneşte kavrulduğunu fark ettin. Ücretin yanında bir de filiz verdiler.'])],
 [scene64('lake','Gölet','fun','sea','Gölette kuş gözle',8,0,'Fıskiye durunca sazlıklara bak.',
  ['',{mood:6,skill:2},'Gölet bir an sessizleşti. Suyun üstünden mavi bir yalıçapkını geçti.'])],
 [scene64('mosque','Cami','social','mosque65','Camiye git',7,0,'Öğle namazının ardından camide sohbet var.',
  ['Namaz kıl',{mood:8},'Abdest alıp öğle namazını kıldın. Çıkışta komşunla karşılaşıp birlikte eve yürüdünüz.'],
  ['Sohbete katıl',{mood:4,skill:2},'Bugünkü sohbet komşuluk üzerineydi. Dönüşte bir süredir görmediğin komşunun kapısını çalıp hâlini sordun.']),
  scene64('pitch','Halı saha','care','pad','Halı saha maçı',14,0,'3 şut · 2 golle kazan')],
 [scene64('stall','Tezgâh','care','shop','Pazardan erzak al',6,170,'Kapanışa kalan kasalarda ne var?',
  ['Mevsim sebzeleri',{heart:6},'Satıcı son demet naneyi de torbana attı. Akşam tencerenin dibini ekmekle sıyırdın.'],
  ['Reçellik meyveler',{mood:5,heart:2},'Ezilen meyvelerden iki kavanoz reçel çıktı. Sabahı beklemeden birini açtın.']),
  scene64('square','Meydan','social','people','Askıda ekmek bırak',5,90,'Caminin yanındaki fırına uğra.',
  ['',{mood:6},'Fırıncı senin bıraktığın ekmeğin yanına bir tane de kendisi ekledi.'])],
 [scene64('tram','Tramvay','social','people','Kayıp çantayı teslim et',9,0,'Vagonda unutulan çantayı görevliye götür.',
  ['',{mood:6,skill:2},'Çantanın içinden bir gelinlik provası için dikilmiş duvak çıktı. Terzi durağa koşarak yetişti.']),
  scene64('stop','Durak','earn','work','Durağa afiş as',11,0,'Durak panolarına konser afişi yerleştir.',
  ['',{money:950,mood:2},'Rüzgâr ilk afişi yüzüne yapıştırdı. Geri kalanları büfecinin mandallarıyla sabitleyip ücretini aldın.'])],
 [scene64('dome','Cami','learn','mosque65','Kubbenin sesini dinle',9,0,'Rehberle caminin akustiğini keşfet.',
  ['',{skill:4,mood:3},'Rehber sesini alçalttı. En uzaktaki sütunun dibinden bile söylediklerini duydun.']),
  scene64('fountain','Şadırvan','fun','flower','Çini motifi çiz',8,0,'Şadırvanın kenarındaki deseni tamamla.',
  ['',{mood:6,skill:2},'Lalelerin arasındaki boşluklara bakınca ikinci bir desen fark ettin.'])],
 [scene64('fort','Hisar','care','landmark','Burçlara tırman',13,100,'Taş basamaklardan manzaraya çık.',
  ['',{heart:9,mood:4},'Kaç basamak çıktığını unuttun. Tepeden bakınca sabahki balıkçı tekneleri kibrit kutusu kadar kaldı.'])],
 [scene64('show','Tiyatro','fun','mood','Tiyatroya git',9,120,'Bu akşam hangi etkinliğe katılacaksın?',
  ['Şehir Tiyatroları’na git',{mood:11},'Oyuncunun repliğini unuttuğunu sandın. Meğer ikinci perde boyunca tek kelime etmeden herkesi güldürecekmiş.'],
  ['Doğaçlama atölyesine katıl',{mood:5,skill:4},'Sana konuşmayan bir sokak lambası rolü düştü. Tek gözünü kırpınca bütün salon güldü.']),
  scene64('table','Kahve','social','cafe','Kahvede tavla oyna',8,65,'Çeşmenin yanındaki masada bir sandalye boş.',
  ['',{skill:2,mood:6},'Son pulunu toplarken çaycı yanına oturdu. Meğer sıradaki rakibin oymuş.'])],
 [scene64('gazebo','Çardak','fun','flower','Sokak modasını çiz',10,0,'Çiçeklerin arasında eskiz defterini aç.',
  ['',{skill:3,mood:5},'Birinin şemsiyesini, diğerinin çizmesini çizdin. İkisi sayfada aynı kişiye ait oldu.'])],
 [scene64('band','Çardak','care','heart','Sahil dansına katıl',11,80,'Parkta açık hava dans dersi var.',
  ['',{heart:7,mood:5},'İlk turda hep ters tarafa döndün. Son turda yeni gelenlere adımları sen gösterdin.']),
  scene64('terrace','Kafe','earn','cafe','Kıyıda servis yap',14,0,'Marinadaki kafenin günlük iş ilanını kabul et.',
  ['',{money:1350},'Yan yana üç masa aynı anda kalktı. İskeleden kalabalık gelmeden terası hazırlayıp yevmiyeni aldın.'])],
 [scene64('terminal','Otogar','social','people','Arkadaşını uğurla',8,0,'Otobüs kalkmak üzere. Son dakikada ne yaparsın?',
  ['Çantasına bir not koy',{rel1:7},'Otobüsten bir fotoğraf geldi. Notun altına dönüş biletinin tarihini yazmış.'],
  ['Camdan komik surat yap',{rel1:3,mood:6},'Arkadaşın kahkahaya boğuldu. Arka sıradaki yolcular da sana aynı yüzü yaptı.']),
  scene64('flowers','Meydan','care','flower','Çiçek dikimine katıl',10,0,'Belediye ekibiyle meydanı renklendir.',
  ['',{heart:5,mood:5},'Diktiğiniz çiçeklere yukarıdan bakınca bir lale şekli çıktı. Otobüsün üst katından fotoğrafını çektin.'])]
]
function localVenue64(d,s){
 const key='local64:'+s.id,turn=g.turn,life=g
 const {icon,title,cat,en,price,prompt,options}=s,pitch=s.id==='pitch',multi=options.length>1
 const pay={energy:-en,money:-price}
 const effects=([,e])=>({...pay,...e})
 const tags='<span class="tags">'+impact(pitch||multi?pay:effects(options[0]))+'</span>'
 function start(choice){
  if(g!==life||g.here!==d||g.turn!==turn||once(key)||need(en,price)||g.dead||g.locked)return
  used(key)
  if(pitch){
   g.energy-=en;commit();return pitch64(en)
  }
  rememberTale65(s.tale)
  result(title,choice[2],effects(choice),9)
 }
 const lock=need(en,price)
 function preview(){
  const help=pitch?'<p>Topu kaleye doğru sürükle. Okla yön ver, güç yeşildeyken bırak. Zayıf şut kısa düşer, fazla sert şut üstten çıkar.</p><p>2, 6 ve 12 galibiyette kaleci hızlanır.</p>':''
  const body='<div class="brief">'+i(icon,27)+'<strong class="fill">'+prompt+'</strong>'+infoButton(title,help+'<small>Mevsimde bir kez · '+(pitch?'8–17':'9')+' DP'+(g.strong===4?' +3':'')+'</small>')+'</div>'+tags+ (pitch?pair('Galibiyet',pitchWins64()+' · Seviye '+(pitchLevel64()+1)):'')+riskHint(-en)
  if(!multi)return detail(title,body,lock,()=>start(options[0]))
  const choices=options.map(opt=>btn('<span class="fill">'+opt[0]+'</span>'+i('chevron-right',18),()=>start(opt),'pick choice64',!!lock)).join('')
  modal(title,body+(lock?'<div class="reason">'+lock+'</div>':'')+choices,previewBack(),'activity')
 }
 venue(s.label,{[cat]:()=>option(icon,title,tags,preview,lock,'inspect')})
}
