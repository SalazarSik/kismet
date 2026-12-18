// Persist the sender and scene, not generated markup. Reloading keeps the same decision.
function numberContact(s){
 if(!Number.isInteger(s.lastCall)||s.lastCall<0||s.lastCall>s.turn)s.lastCall=0
 if(!Array.isArray(s.calls))s.calls=[]
 s.calls=s.calls.filter(x=>Number.isInteger(x)&&phoneScenes[x]).slice(-4)
}
const phoneScenes=[
 ['family','Arıyor','Kayıp kaset','“Dolabı boşaltırken üstüne senin adını yazdığımız bir kaset buldum. Evde bunu çalacak bir şey kaldı mı?”',[
 ['Komşudan kasetçalar iste','Kaydın ilk kısmı boş. Sonra senin uydurduğun, nakaratı sadece “bir daha” olan bir şarkı başlıyor. Beraber ikinci kıtayı yazdınız.',12,{mood:8}],
 ['Kaydı stüdyoda temizlet','Cızırtının altında evdeki herkesin senin ilk adımını saydığını duydun. Kaydı aileye gönderdin.',16,{money:-850,skill:4}],
 ['Telefonu açık bırakıp birlikte evi ara','Kasetçalar çıkmadı. İkiniz de aynı çekmecenin niye hâlâ açılmadığını hatırlayıp güldünüz.',6,{mood:4}]]],
 ['friend','Yeni mesaj','Yanlış grup','“Senin sürpriz doğum günün için açtığım gruba seni de eklemişim. Lütfen hiçbir şey görmedim de.”',[
 ['Gruba pasta tercihini yaz','Üç nokta uzun süre yanıp söndü. Sonra herkes aynı anda “Sen burada ne arıyorsun?” yazdı. Akşam iki çeşit pasta vardı.',7,{mood:9}],
 ['Sessizce çık ve onlara sürpriz hazırla','Mekâna herkesten önce gidip kapıda karşıladın. Gelenleri tek tek fotoğrafladın. En güzel kare ilk şaşkınlıktı.',13,{energy:-7,mood:12}],
 ['Bu yıl kalabalık istemediğini söyle','Parti iptal oldu. Ertesi gün kapında bir dilim pasta ve iki çatal vardı.',4,{energy:6}]]],
 ['friend','Arıyor','Sokak röportajı','“Sokak röportajı yapıyoruz, sen de cevap versene! En son neye boşuna para verdin?”',[
 ['Bir anını canlı anlat','“Spor salonuna yıllık yazıldım. Bir kere gittim.” “Antrenmana mı?” “Üyeliği iptal etmeye.”',12,{skill:5,mood:6}],
 ['“Şu anki konuşmaya.”','“Dakikam bitiyor,” dedin. Arkadaşın “İyi de ben aradım,” deyince bütün sokak güldü.',8,{skill:4}],
 ['“Beni yayına alma.”','Uzaktan bir ses geldi. “Bana sor evladım, ben sabahtan beri buradayım!”',-4,{energy:6}]]],
 ['partner','Yeni mesaj','İki kişilik masa','“Birlikte ilk kez uzun uzun konuştuğumuz yeri hatırlıyor musun? Bugün önünden geçtim. Son geceleriymiş.”',[
 ['Kapanmadan bir masa ayırt','Garson siparişinizi hâlâ hatırlıyordu. Çıkarken masanızın numarasını söküp elinize verdi.',16,{money:-1400,mood:13}],
 ['Aynı menüyü evde yapmayı öner','Çorba koyu, pilav lapa oldu. İlk buluşmadaki gibi ikiniz de son lokmayı birbirinize bıraktınız.',11,{mood:7}],
 ['Oranın sana neyi hatırlattığını sor','Uzun bir ses kaydı geldi. Senin unuttuğun o gün ceketinin cebinde iki sinema bileti varmış.',8,{skill:2}]]],
 ['child','Arıyor','Yarın sahnedeyim','“Son anda bana da rol verdiler! Ama tek cümlemi herkesin önünde unutursam?”',[
 ['Telefonun diğer ucunda seyirci ol','Önce fısıldayarak, sonra bağırarak aynı cümleyi söyledi. Prova bitince alkış sesini bir daha istedi.',12,{mood:9}],
 ['Repliği bir şarkıya dönüştür','Ertesi akşam bütün sınıf birlikte söyledi. Tek cümle oyunun kapanış şarkısı oldu.',15,{skill:5}],
 ['Kendi ilk sahne korkunu anlat','Gülerek dinledi. Sahneye çıkınca seni bulmak için el sallayacağına söz verdi.',7,{mood:5}]]],
 ['distant','Yeni mesaj','Yarım kalmış sohbet','“Eski mesajlara bakıyordum. Bir ara görüşelim deyip kaç mevsim geçirmişiz. Gerçekten görüşelim mi?”',[
 ['Hemen ara','İlk dakika ikiniz de ne söyleyeceğinizi bilemediniz. Sonra eski bir şakanın devamı geldi. Kapatırken bir saat geçmişti.',15,{mood:6}],
 ['Eski bir fotoğrafınızı gönder','Fotoğrafın diğer yarısı da karşıdan geldi. Yan yana koyunca aranızda uyuyan kediyi fark ettiniz.',9,{mood:4}],
 ['Biraz daha zamana ihtiyacın olduğunu yaz','“Anlıyorum” yazdı. Bu kez ikiniz de tarihsiz bir söz vermediniz.',-3,{energy:5}]]],
 ['friend','Yeni mesaj','İki bilet','“Açık hava sinemasına iki biletim var. Filmi söylemiyorlar. Korku çıkarsa ben kaçarım, haberin olsun.”',[
 ['Patlamış mısırı üstlen','Perdede sessiz bir komedi başladı. Mısırları döken sizden başka kimse yoktu.',11,{money:-260,mood:10}],
 ['Yanına battaniye al','Film bir kış belgeseli çıktı. Battaniyeyi arka sırayla paylaştınız.',8,{mood:6}],
 ['Biletleri sıradakilere verin','Sırada bekleyen çift son iki bileti alınca yıllar önceki ilk randevularını anlattı.',4,{skill:3}]]],
 ['family','Yeni mesaj','Duvardaki boy çizgileri','“Koridoru boyatıyoruz. Kapının yanındaki boy çizgilerin ne olacak?”',[
 ['Çizgileri kâğıda aktar','En üstteki çizgiyi sen parmak uçlarında dururken koymuşsun. Yanına küçük bir yıldız çizdiniz.',10,{mood:6}],
 ['O parçayı çerçevele','Boyacı da fikri sevdi. Sonunda koridorda her yıl biraz daha yükselen küçük bir merdiven kaldı.',14,{money:-650,mood:9}],
 ['Yeni bir sayfa açın','Boya kuruyunca ilk çizgiyi bu kez sen büyüklerin için çektin.',6,{skill:3}]]],
 ['court','Yeni mesaj','Bir daha görüşelim mi?','“Geçen sefer eve dönerken yüzümde kocaman bir gülümseme vardı. Pazar günün boş mu?”',[
 ['Bir buluşma daha ayarla','Bir arka sokakta üç masalı bir çay ocağı buldunuz. Vedalaşmak için kalktığınızda bütün sandalyeler toplanmıştı.',11,{energy:-6,mood:7}],
 ['Bugünlük telefonda konuş','Arka plandaki şarkıyı tanıdın. Nakaratı ikiniz de yanlış biliyormuşsunuz.',3,{mood:4}],
 ['Bu hafta dinlenmek istediğini söyle','“İyi ki söyledin. Bana da evde sessiz bir gün lazım.”',0,{energy:4}]]],
 ['couple','Arıyor','Yedek anahtar','“Saksıları sulaman için sana evimin yedek anahtarını bıraksam? Biraz erken mi sence?”',[
 ['Bir anahtar da sen ver','İkiniz de anahtarlığınıza küçük bir vapur taktınız. Evleriniz ayrı ama artık kapılarınız açık.',12,{money:-300,mood:9}],
 ['Sadece çiçeklere bak','Eve dönüşünde pencereyi ilk kez mor çiçeklerle kaplı gördü.',6,{energy:-4,skill:3}],
 ['Biraz daha zaman iste','Anahtar şimdilik komşuda kaldı. Acele etmeme kararı ikinizi de rahatlattı.',2,{energy:3}]]],
 ['married','Yeni mesaj','Salonun ortasında','“Yeni bir koltuk bakalım derken kendimi taşınacağımız evleri gezerken buldum. Bir şeyleri değiştirsek mi?”',[
 ['Odayı birlikte değiştir','Koltuk pencere önüne geçti. Meğer yıllardır önünü kapattığınız yerden deniz görünüyormuş.',10,{energy:-8,mood:10}],
 ['Hafta sonu ikinci el eşya bak','Mahalledeki bir eskicide tam aradığınız lambayı buldunuz. Artık pazar kahvelerini o köşede içiyorsunuz.',14,{money:-950,mood:9}],
 ['Önce bir bütçe çıkar','Masrafları yazarken aylardır kullanmadığınız üç abonelik buldunuz. Bir sonraki pazar için para ayırdınız.',4,{skill:4}]]]
]
// Location in each call's deck controls the writing only. Choice positions keep
// their original cost, reward, bond change and relationship checks.
const phoneVariants65=[
 [ // Family calls
  ['Kırık akrep','“Mutfaktaki saat yine altıyı on geçe durmuş. Sence ne yapalım?”',
   ['Eski alarm sesini taklit et','Telefonda iki kere öttün. “Yok, onun ardından sen de beş dakika daha derdin.” Çocukluğundaki sabahlara döndünüz.'],
   ['Saatçiye götür','Usta kapağı açınca içinden küçücük bir pirinç tanesi düştü. Birlikte mekanizmayı söküp temizlediniz.'],
   ['O saatte ne olduğunu sor','“Sen okuldan o saatte dönerdin.” Saatin altında hâlâ yedek anahtarın asılıymış.']],
  ['Tavan arasındaki valiz','“Çocukken yazlığa götürdüğün valizi buldum. Şifresi neydi bunun?”',
   ['Gol dakikasını denet','“Doksan artı üç!” dedin. Kilit açıldı. İçinden iki kale direği niyetine kullandığın terlikler çıktı.'],
   ['Çilingir çağır','Usta kilidi açıp şifreyi nasıl değiştireceğini gösterdi. Kapağın içinde eski şifre senin el yazınla duruyordu.'],
   ['“Üçe kadar sayıp söyleyelim.”','Aynı anda “Sıfır, sıfır, sıfır” dediniz. O kadar uğraştığınız valiz zaten kilitli değilmiş.']],
  ['Kaybolan tarif','“Bayramda yaptığımız o tatlının tarifi silinmiş. İrmik miydi, un muydu?”',
   ['Aile grubuna sor','On dakikada sekiz farklı tarif geldi. Son sözü küçük kuzenin söyledi. “O tatlıyı pastaneden alıyorduk.”'],
   ['Malzemeleri alıp iki çeşit yap','İki tepsiyi yan yana pişirince aradığınız kıvamı buldun. Bu kez ölçüleri tartarak yazdın.'],
   ['Tatlının adını uydur','“Hatırlamıyorum tatlısı” dedin. Akşama aile grubunda adına bir de tarif yazılmıştı.']]
 ],
 [ // Friends, plans
  ['Yanlış teslimat','“Partiye balon sipariş ettim. Hepsinde ‘Geçmiş olsun’ yazıyor. Acil fikir?”',
   ['“Gençliğimize geçmiş olsun!”','Kapıya yazdığın notu gören herkes balonların önünde fotoğraf çektirdi.'],
   ['Keçeli kalemle işe koyul','Balonları tek tek karikatürlere çevirdiniz. En çok benzeyen, patlamak üzere olan müdürdü.'],
   ['Birkaçını ayırmasını iste','Akşam sana bir balon yolladı. Üstünde “Bu haftayı da atlattın” yazıyordu.']],
  ['Sessiz sinema','“Akşam evde sessiz sinema var. Bizim takım bir dizinin adını bile çıkaramadı. Taktiğin var mı?”',
   ['Bir deneme videosu çek','Yastığa sarılıp yere uzandın. İlk yanıt anında geldi. “Yaprak Dökümü!”'],
   ['Takıma katıl','İki saat boyunca tek kelime etmedin. Son filmde dayanamayıp yönetmenin adını fısıldadın.'],
   ['Sadece film adı gönder','“Uykusuzlar” yazıp telefonu bıraktın. Uyandığında doğru tahminin videosu gelmişti.']],
  ['İlk kez misafir','“Yeni eve ilk misafirim geliyor. Pilav taş gibi oldu. Bir akıl ver!”',
   ['Pilava yeni bir isim bul','“Çıtır risotto” dedin. Menüyü o kadar ciddiye aldılar ki tarifini isteyen çıktı.'],
   ['Mutfağa koş','Kalan yoğurtla yayla çorbası yaptınız. Tencereyi sıyıran misafir, bir dahaki sefere pilav istedi.'],
   ['“Boş ver, tost yap.”','Masaya dört tost gelmiş. Fotoğrafı görünce sen de rahat bir nefes aldın.']]
 ],
 [ // Friends, live street interviews
  ['Tatil planı','“Canlı sokak röportajındayız. Bu yaz tatilde nereye gidiyorsun?”',
   ['Geçen yazki oteli anlat','“Deniz manzaralıydı. Sandalyeye çıkıp sola eğilince vapurun bacası görünüyordu.”'],
   ['“Buzdolabının önüne.”','“Kaç gün?” diye sordular. Kapı açık kalınca dolap ötmeye başladı. “Galiba çıkış saati geldi.”'],
   ['“Ben tatildeyim, kapatıyorum.”','“Nerede?” diye sordu. “Rahatsız etme modunda.” Telefonu sessize aldın.']],
  ['İki uç','“Sokak röportajı yapıyoruz. Sence İstanbul’da en uzak iki yer neresi?”',
   ['Otobüste başına geleni anlat','“Otobüsün önüyle arkası. Dün kartımı öne gönderdim. Ben indim, o devam etti.”'],
   ['“Yatakla alarm.”','“İkisi yan yana değil mi?” diye sordu. “Akşam yan yana. Sabah sen bir de bana sor.”'],
   ['“Bir taksiciye sorun.”','Arkadaşın bir taksiciye döndü. “Ben o kadar uzağa gitmem, değişim saatim,” dedi adam.']],
  ['Kombi tartışması','“Mikrofon sokakta. Sizin evde kombiyi kim açıyor?”',
   ['Evdeki oylamayı anlat','“Bizde sandık kurduk. Üç kişi açılsın dedi. Faturayı ödeyen tek oyla kazandı.”'],
   ['“Alt komşu.”','“Açtığını nereden anlıyorsun?” “Kedi koltuktan inip parkeye yatıyor.”'],
   ['“Yöneticiye bağlayayım.”','Kapatmadan önce bir ses duydun. “Bizimki merkezî sistem. Merkez nerede, onu bulamadık.”']]
 ],
 [ // Partner
  ['Aynı şarkı','“Bizim şarkıyı çalan grup bu akşam burada. Gidelim mi?”',
   ['İki bilet al','Grup nakaratı seyirciye bıraktı. O kadar yüksek söylediniz ki ertesi sabah birbirinize fısıldadınız.'],
   ['Salonda konser ver','Tahta kaşık mikrofon, koltuk sahne oldu. Alt komşu ritmi tavana vurarak tuttu.'],
   ['Şarkıyı ilk nerede duyduğunu sor','Bir otobüs yolculuğunda aynı kulaklığı paylaşmışsınız. Sana hep sol kulaklığı verdiğini yeni fark ettin.']],
  ['İlk manzara','“Bugün ilk buluştuğumuz sokağı çizdim. Duvara asalım mı?”',
   ['Resmi çerçevelet','Çerçeveci sokağı tanıdı. Dükkânını minicik bir tabelayla köşeye eklemiş.'],
   ['Yanına kendi çizimini as','İkiniz de kaldırım taşlarını başka renge boyamışsınız. Kedi ikisinde de aynı pencerenin önünde.'],
   ['Ayrıntıları birlikte incele','Saçaktaki kuşu sorunca o gün yağmurdan kaçıp altına sığındığınız tabelayı hatırladın.']],
  ['Bir akşam bize','“İş güç derken baş başa kalamadık. Telefonları bir akşam kapatsak mı?”',
   ['Meyhanede yer ayırt','Masaya gelen mezeleri paylaşırken zamanı unuttunuz. Fotoğraf çekmeyi de.'],
   ['Birlikte eski bir film aç','Filmi ikiniz de ezbere bildiğiniz için sesini kıstınız. Bütün karakterleri sırayla konuşturdunuz.'],
   ['Önce neyi özlediğini sor','“Bir şey anlatırken gözümün içine bakmanı.” Telefonu masadan kaldırıp anlatmasını bekledin.']]
 ],
 [ // Child
  ['Kalede ilk gün','“Yarın maçta kaleye ben geçecekmişim. Ya herkes önümde gol sevinci yaparsa?”',
   ['Telefonda maç anlat','Adını uzata uzata öyle bir kurtarış anlattın ki “Bir tane daha kurtarayım!” dedi.'],
   ['Birlikte kaleci videoları incele','Kurtarıştan önce kalecinin nasıl adım attığına baktınız. İlk idmanda bir penaltı çıkarmış.'],
   ['Kendi yediğin golü anlat','“Kendi kalene mi?” diye üç kez sordu. Sonuncusunda artık ikiniz de gülüyordunuz.']],
  ['Sınıf başkanlığı','“Sınıf başkanlığına aday oldum. Herkes bedava dondurma vaat ediyor. Ben ne diyeyim?”',
   ['Bir seçim sloganı bul','“Silgi kaybolursa peşindeyiz!” Evdeki ilk mitingde bütün oyuncaklar alkışladı.'],
   ['Sınıfa ne lazım, birlikte düşün','Sessizce kitap okunacak bir köşe için plan çizdiniz. Öğretmen seçimi beklemeden raf getirdi.'],
   ['Sence en iyi aday kim diye sor','“Benim tabii. Ama dondurmayı da merak ediyorum.” İlk kez kararsız bir adayla tanıştın.']],
  ['Gökyüzünde bir ışık','“Pencereden bak, çok parlak bir şey var. Aynı şeyi görebiliyor muyuz?”',
   ['Pencerenin önünden tarif et','Bir süre aynı ışığı izlediniz. İnişe geçtiğinde ikiniz de pilota iyi geceler dilediniz.'],
   ['Birlikte yıldız haritasına bak','Haritayı çevirdikçe gökyüzü yerine oturdu. En parlak üç noktayı defterine işaretledi.'],
   ['Yeni bir takımyıldız uydur','“Dev çaydanlık” dedin. “O zaman şu küçük olan da demliği!” diye ekledi.']]
 ],
 [ // An estranged contact, including a relative or former partner
  ['Boş sandalye','“Bugün seni eskiden hep oturduğun yerde aradım. Bir çay içsek mi?”',
   ['Konum iste ve yanına git','Bir bardak çay söylediniz. İkinciyi istemenize gerek kalmadan garson getirdi.'],
   ['O masadaki eski bir şakayı hatırlat','Cevap olarak uzun bir kahkaha kaydı geldi. Sonunda “Bir ara tekrarlayalım” dedi.'],
   ['Şimdilik yalnız kalmayı seç','“Başka zaman o zaman.” Çayı evde demleyip pencerenin önüne geçtin.']],
  ['Yanlış arama','“Yanlışlıkla seni aradım, kusura bakma. Hazır yazmışken sorayım, nasılsın?”',
   ['Görüntülü ara','İlk birkaç dakika ikiniz de kamerayı düzelttiniz. Sonra konuşulacak ne çok şey çıktığına şaşırdın.'],
   ['Günün en komik anını yaz','Otobüste uyuyakaldığını anlattın. Aynı son duraktan çekilmiş bir fotoğraf geldi.'],
   ['“Sorun yok, iyi geceler.”','Sohbet kısa kaldı. Bu akşam uzun bir konuşmaya hazır değildin.']],
  ['Yarım kutu','“Eşyalarını ayırırken birkaç şey buldum. Uğrayıp bakmak ister misin?”',
   ['Kutuyu birlikte aç','En altta ikinizin de aradığı fotoğraf çıktı. Arkasındaki tarihi okuyana kadar geçen yılları sayamadınız.'],
   ['İçindekilerin fotoğrafını iste','Tekini yıllardır sakladığın eldivenin eşi kutudaydı. Sen de kendi tekini çekip yolladın.'],
   ['Bir süre daha tutmasını iste','Kutunun üstüne adını yazıp rafa kaldırmış. Konuşmayı başka bir güne bıraktın.']]
 ],
 [ // Friends, things to see
  ['İskelede yarış','“Sahilde en yavaş bisiklet yarışması varmış. Sence ne kadar yavaş olabilirler?”',
   ['Simit ve çay alıp izle','Simitler bitti, çaylar soğudu. Birinci hâlâ başlangıç çizgisinin üstündeydi.'],
   ['Yarışa yorumculuk yap','“Ve pedal nihayet dönüyor!” diye bağırınca arkanızdaki sıra bir anda ayağa kalktı.'],
   ['Hakeme kuralları sor','Ayağını yere koymadan en son gelen kazanıyormuş. Bir seyirci meydan okuyunca işin zorluğunu anladınız.']],
  ['Küçük sergi','“Çarşıda eski İstanbul fotoğrafları var. Bak şu kare bizim sokağa benzemiyor mu?”',
   ['Bir baskısını al','Baskıyı cama dayadınız. Fotoğraftaki fidan bugün pencereyi kaplayan koca çınarın ta kendisiydi.'],
   ['Aynı açıdan fotoğraf çek','Karedeki eski minibüsün tam yerine bu kez bir kedi oturdu. Poz vermek için de dakikalarca bekledi.'],
   ['Fotoğrafçıya sokağı sor','Tabelayı büyütünce aynı isimde başka bir sokak çıktı. Şehrin öbür ucunda sizin mahallenin ikizi varmış.']],
  ['Akşam pazarı','“Sokağın başında gece pazarı kurulmuş. Şu kokuyu takip edelim mi?”',
   ['Birer porsiyon lokma al','Son lokma için taş kâğıt makas oynarken satıcı torbaya iki tane daha attı.'],
   ['Tezgâhları dolaş','Bir eski oyuncak tezgâhında çocukken oynadığın arabanın aynısını buldunuz. Bunun da sağ tekeri eksikti.'],
   ['Lokmacının sırrını sor','Hamuru kaşıkla nasıl tek tek ayırdığını gösterdi. Üçüncü denemende seninki de yuvarlak oldu.']]
 ],
 [ // Family messages
  ['Mutfaktaki kavanoz','“Sen küçükken biriktirdiğimiz düğmeleri buldum. Hâlâ lazım mı?”',
   ['Renklerine göre ayır','Bir gömleğin beş düğmesi de ayrı renkteydi. İlk bayram fotoğrafını görünce nedenini anladın.'],
   ['Düğmelerden broş yaptır','Terzi en parlak üç düğmeyi bir çiçeğe dönüştürdü. Bayram sabahı o çiçek ceketinin yakasındaydı.'],
   ['Eski gömleği kendin onar','İlk düğmenin ipini fazla gerdin. İkinciyi dikerken altına kibrit çöpü koymayı öğrendin.']],
  ['Kalan son fide','“Komşu geçen yazın domateslerinden fide çıkarmış. Sonuncuyu bize ayırmış. Alalım mı?”',
   ['En güneşli pencereyi seç','Perdeyi açtığınızda ilk çiçek görünmüştü. Fotoğrafı aile grubunda günün haberi oldu.'],
   ['Büyük bir saksı gönder','Öyle büyük bir saksı gitmiş ki yanına iki kök de fesleğen dikmişler.'],
   ['Komşudan tohum ayırmayı öğren','Olgun bir domatesten ayırdığın çekirdekleri kurutup bir zarfa koydun. Üzerine “Seneye” yazdın.']],
  ['Eski bayramlık','“İlk bayramlığını sandıktan çıkardım. Ceplerinden hâlâ şeker kâğıdı dökülüyor. Ne yapsak?”',
   ['Fotoğraflarda kıyafeti ara','Fotoğraflardaki bütün çocuklar gülümsüyor. Sen iki elinle ceplerini koruyorsun.'],
   ['Terziye götürüp yastık yaptır','Terzi küçük cebi sökmemiş. Eve geldiğinde içinde iki tane bayram şekeri vardı.'],
   ['Kumaşından kese dik','Yan dikişleri sökmeden bir kese yapmayı öğrendin. Küçücük bayramlığın artık avucuna sığıyor.']]
 ],
 [ // Courtship, one more tea date
  ['Yağmur molası','“Çay bahçesinin üstünü kapatmışlar. Yağmuru dinlemeye gelir misin?”',
   ['Çay bahçesinde buluş','Tentede biriken su boşalınca ikiniz de aynı masanın altına kaçtınız. Çaylar sapasağlamdı.'],
   ['Yağmurun sesini göndermesini iste','Kaydın sonunda belli belirsiz bir “Keşke burada olsan” duydun. Bir kez daha dinledin.'],
   ['Yağmur dinince buluşmayı öner','“O zaman sıcak çaylar evde içilsin.” Battaniyeni alıp cam kenarına geçtin.']],
  ['Bir bilmece','“Çözemediğim bir bilmece var. İpucunu çay içerken versem?”',
   ['İpucunu yüz yüze al','“Sence seni buraya çağırmak için kaç bahane düşündüm?” Cevabı peçeteye yazmış. On üç.'],
   ['İlk tahminini mesajla söyle','Cevap tutmadı. Ama gönderdiğin tahmin gecenin en çok güldüğünüz şakasına dönüştü.'],
   ['Bilmeceyi yarına bırak','“Yarın için bir ipucu daha düşünürüm.” Gözlerini kapatınca cevabı düşünmeyi de bıraktın.']],
  ['Şeker paketi','“Bizim çaycı şekerlerin üstüne maniler bastırmış. Bir tane de sana ayırdım. Geliyor musun?”',
   ['Çaya yetiş','Senin pakette maninin ilk iki satırı vardı. Sonunu okumak için yan yana oturmanız gerekti.'],
   ['Karşılık olarak bir mani yaz','Kafiyeyi tutturmak için üç kez semt değiştirdin. Sonunda “Bunca yolu benim için mi geldin?” yazdı.'],
   ['Paketi saklamasını rica et','Paket cüzdanına girmiş bile. Bu akşam ikiniz de erkenden yattınız.']]
 ],
 [ // Couple
  ['Bir diş fırçalık yer','“Banyoda sana da bir raf açtım. İlk ne koymak istersin?”',
   ['İki renkli bir kupa takımı al','Fırçalar yan yana durdu. Bir hafta sonra hâlâ kimin hangi rengi seçtiğini tartışıyordunuz.'],
   ['Gevşek rafı tamir et','Önce rafı, sonra bir türlü kapanmayan dolap kapağını düzelttiniz. Artan tek vidanın yerini de buldun.'],
   ['“Şimdilik boş kalsın.”','“Doldurmak için acelemiz yok.” Rafı boş bıraktınız, telefonları da kenara koydunuz.']],
  ['İlk kahvaltı','“Bu pazar arkadaş grubumla tanışmak ister misin? Evde kahvaltı yapıyoruz.”',
   ['Fırından börekle git','Kapıdan girer girmez böreğin köşesini kimin alacağına karar vermen istendi. İlk sınavı geçtin.'],
   ['Erken gidip mutfağa gir','Ortak arkadaşınızın tarifini dinleyerek ilk poğaçanı şekillendirdin. Herkes seninkini ayırt edebildi.'],
   ['Önce baş başa görüşmeyi öner','Kalabalık sonraya kaldı. İkiniz de alarmı kurmadan uyudunuz.']],
  ['Müzik listesi','“İkimizin de şarkı eklediği bir liste yapsak mı? İlk sırayı sana bıraktım.”',
   ['İkinizin şarkısını plakçıda bul','Plakçı şarkıyı dinletmek için iğneyi indirdi. İki rafın arasında dans edip plağı aldınız.'],
   ['Birlikte eski kayıtlara bak','Bir şarkının üç farklı yorumunu dinlediniz. En eskisindeki enstrümanın adını sonunda buldunuz.'],
   ['“Bu kez sen seç.”','Uykun gelmişti. Sana seçtiği parçayı dinlerken koltukta uyuyakaldın.']]
 ],
 [ // Married
  ['Evin en sessiz köşesi','“Bu akşam sokaktan yine korna sesi geliyor. Biraz sessizlik bulsak mı?”',
   ['Yatağı arka tarafa taşı','Yatağı duvardan uzaklaştırana kadar terlediniz. Sabah sizi ilk kez kuş sesi uyandırdı.'],
   ['Kalın perde al','İlk gece ışık da ses de azaldı. Sabah güneş doğmadı sanıp birbirinize sarıldınız.'],
   ['Pencerelerdeki aralıkları kontrol et','Rüzgâr alan yeri ince bir kâğıtla buldunuz. Contanın yerinden çıktığını o zaman fark ettin.']],
  ['Evde misafir var','“Akşama dört kişi bekliyorduk, sekiz olmuşlar. Nasıl sığacağız?”',
   ['Salona yer sofrası kur','Sehpayı çekip sofrayı uzattınız. Gece bitince kimsenin koltuğa geçmediğini fark ettin.'],
   ['Tepsiyle börek söyle','Dumanı üstünde börek kapıdan girince herkes susup yer açtı. En güzel köşe dilimi sana kaldı.'],
   ['Masanın gizli kanadını aç','Yıllardır çekmece sandığınız parça masayı uzatıyormuş. Bir kişilik de yer arttı.']],
  ['İki kişilik pazar','“Listeyi kaybettim. Pazara ben mi çıkayım, beraber mi gidelim?”',
   ['Pazar arabasını kapıp çık','Torba torba sebze taşıyıp eve vardınız. Kaybolan liste cebinden çıktı. Sadece limon yazıyordu.'],
   ['Haftalık alışverişi eve söyle','Sepeti teslim eden kurye kapıda “Bir de bu var” diyerek tek bir limon uzattı. Eşin not düşmüş.'],
   ['Dolabı açıp menü çıkar','Aynı yarım kabağı ikinizin de farklı yemekler için sakladığını öğrendin. Ortada buluşup mücver yaptınız.']]
 ]
]
const phoneCounts65=phoneScenes.map((_,k)=>1+phoneVariants65[k].length)
function senders(type){
 return g.rel.map((_,j)=>j).filter(j=>{
  if(!alive(j)||j===3&&!flag('ada')||j===4&&(g.child<0||personAge(4)<9))return false
  if(type==='family')return j===0||j===5
  if(type==='child')return j===4&&personAge(4)<=17
  if(type==='partner')return j===g.partner
  if(type==='court')return g.partner<0&&peer60(j)&&visits60(j).length>0&&!dateLock60(j)
  if(type==='couple')return !g.married&&j===g.partner
  if(type==='married')return g.married&&j===g.partner
  if(type==='distant')return g.rel[j]<35&&j!==4
  return j!==g.partner&&(j===1||j===2||j===3||j>=6&&g.rel[j]>=40)
 })
}
function contactRoll(){
 const elapsed=g.turn-g.lastCall
 if(g.turn<4||elapsed<2||elapsed<5&&Math.random()>.38)return ''
 const possible=phoneScenes.flatMap(([type],k)=>senders(type).length?[k]:[])
 const pool=possible.filter(k=>!g.calls.includes(k))
 const scene=pick(pool.length?pool:possible.filter(k=>k!==g.calls.at(-1)))
 if(scene==null)return ''
 const people=senders(phoneScenes[scene][0]),other=people.filter(j=>j!==g.lastCaller)
 const person=pick(other.length?other:people)
 g.lastCaller=person;g.lastCall=g.turn;g.calls=[...g.calls,scene].slice(-4)
 return 'contact:'+person+':'+scene
}
function contactStory(key){
 const [,j,k]=key.split(':').map(Number),scene=phoneScenes[k]
 if(!scene||!senders(scene[0]).includes(j))return null
 const [type,channel,originalTitle,originalText,rows]=scene
 const tale=tale65('phone'+k,phoneCounts65[k])
 const variant=tale.index?phoneVariants65[k][tale.index-1]:null
 const [title,text]=variant||[originalTitle,originalText]
 const choices=rows.map(([baseLabel,baseMsg,bond,e],index)=>{
  const [label,msg]=variant?variant[index+2]:[baseLabel,baseMsg]
  if(type==='court'&&index===0)return {label:'Buluş · '+(visits60(j).length+1)+'/3',msg,e:{['rel'+j]:bond,...e,energy:-socialEnergy60()},f:()=>rememberDate60(j,0)}
  return {label,msg,e:bond?{['rel'+j]:bond,...e}:e,f:()=>used('met'+j)}
 })
 return {channel:channel==='Arıyor'?names[j]+' arıyor':'Yeni mesaj · '+names[j],title:names[j]+' · '+title,person:j,text,choices,tale65:tale}
}
