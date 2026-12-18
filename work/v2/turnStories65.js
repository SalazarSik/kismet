// Seasonal cards inherit mechanics from the original choices by position.
// A third string on a choice is the outcome of a failed roll.
const turnStories65={
 rain:[
  ['Çatıdan damlıyor','Apartmanın girişine su doluyor. Kapıcı tek başına uğraşıyor.',['Kovaları taşı','Birlikte suyu boşalttınız. Eve çıktığında kapında kuru bir havlu vardı.'],['Komşuları örgütle','Beş dakika içinde girişte altı paspas, on iki kişi ve bir de çaydanlık belirdi.']],
  ['Dolu geliyor','İlk taneler düşünce manav tezgâhına koştu.',['Tenteyi açmasına yardım et','Son kasayı kurtardın. Manav pazartesiden beri sakladığı ilk kirazları paylaştı.'],['Boş kasaları siper et','Kasaları ters çevirdiniz. Dolu ritim tutunca manav nakarata girdi.']],
  ['Sırılsıklam','Durağın çatısı akıyor. Bir öğrenci maketini kuru tutmaya çalışıyor.',['Şemsiyeni tut','Maket kurtuldu. Üzerinde çalıştığı proje meğer bir otobüs durağıymış.'],['Poşetlerden kılıf yap','İki market poşeti ve bir toka, bir dönemlik emeği kurtardı.']],
  ['Sokak göle döndü','Bir bisikletli, suyun ortasında zinciri atan bisikletine bakıyor.',['Bisikleti kaldırıma taşı','Ayaklarınız ıslandı. İkiniz de birbirinizden önce “Geçmiş olsun” dediniz.'],['Açık tamirciyi bul','Köşedeki bisikletçi kepengi yarıya kadar indirmişti. Sizi görünce tekrar açtı.']]
 ],
 choice:[
  ['Ekran süresi','Telefon bu hafta günde altı saat ekrana baktığını söylüyor.',['Bildirimleri kapat','Kahveni soğumadan içtin. Bir ara fincanı elinde unuttuğunu fark ettin.'],['Yeni bir şey öğren','Ekrana bakacağın sürede ilk kez sökülen düğmeni kendin diktin.']],
  ['Bir saat kazandın','Planın son anda iptal oldu. Boş kalan saatinle ne yaparsın?',['Uykuya dön','Alarm kurmadan uyandın. Pencereye vuran güneş aynı yerdeydi.'],['Rastgele bir durakta in','Hiç girmediğin bir pasajın sonunda minik bir taş plak dükkânı buldun.']],
  ['Yanlış kapı','Bir kursa erken geldin. Yan salonda çizim dersi var.',['Bahçede soluklan','Gölgede oturup arka arkaya üç kediye yastık oldun.'],['Deneme dersine gir','Model geç kalınca ilk beş dakika sen poz verdin. Portrelerden birini hediye ettiler.']],
  ['Eski bir kutu','Dolabın üstünden çocukluğuna ait bir kutu çıktı.',['Albümü koltuğa götür','Fotoğrafları karıştırırken uyuyakaldın. Rüyanda eski sokağındaydın.'],['Bozuk oyuncağı kurcala','Yay yerine oturunca kurmalı ördek mutfağa kadar yürüdü.']]
 ],
 festival:[
  ['Sahaf günü','Sokakta kitap mezadı kuruluyor.',['Çizgi romanlarını sat','Bir koleksiyoncu aradığı sayıyı senin destende buldu.','İki kişi fiyat sordu, ikisi de kendi kitabını satmak içinmiş.'],['İmzalı kitap al','İthaf kısmında seninle aynı adı taşıyan birine yazılmış bir not vardı.'],['Ayraç takas et','Eski biletini el yapımı bir ayraçla değiştirdin.']],
  ['Plak pazarı','DJ ilk plağı taktı, tezgâhlar açıldı.',['Plaklarını açık artırmaya çıkar','İki kardeş aynı plağa talip oldu. Sonunda parayı birleştirip aldılar.','İlk plak atlayınca kimse ikincisini dinlemedi.'],['Kayıp albümü al','Evdeki yarım koleksiyonun son boşluğu sonunda doldu.'],['Kulaklık kuyruğuna gir','Sırada beklerken herkes en sevdiği şarkıyı söyledi. Biri listeyi sana yolladı.']],
  ['Tasarım pazarı','Bir arkadaşın masasının yarısını sana ayırdı.',['Baskılarını sat','Bir kafeci duvarındaki bütün çerçeveler için senden baskı aldı.','Rüzgâr yüzünden bütün günü kâğıt peşinde koştun.'],['Seramik kupa al','Kupanın altına saklanmış minicik bir kedi çizimi buldun.'],['Rozet değiştir','Günün sonunda üzerinde vapur resmi olan bir rozetle döndün.']],
  ['Apartman pazarı','Komşular kullanılmayan eşyaları bahçeye indirdi.',['Bisiklet parçalarını sat','Mahallenin bisikletçisi kalan kutuyu da aldı.','Müşterilerden biri bütün gün anlattı ama hiçbir şey almadı.'],['Abajur al','Akşam ışığı açınca tavanda yıldızlar belirdi.'],['Eski oyuncakları değiştir','Çocukken hiç tamamlayamadığın yapbozun eksik parçasını buldun.']]
 ],
 hobby:[
  ['Bilgi yarışması','Kafenin genel kültür gecesinde son bir kişilik yer var.',['Tek başına yarış','Son soruda çocukken ezberlediğin otobüs hattı sana ödülü getirdi.','Son soruyu kaçırdın. Doğru cevabı bundan sonra unutmazsın.'],['Soruları hazırlamaya yardım et','İlk soruyu fazla kolay sanıyordun. Bütün masa pas geçti.']],
  ['Bulmaca ligi','Sahaflar en hızlı bulmaca çözeni arıyor.',['Kronometreyi başlat','Yukarıdan aşağı son kelime adındı. Süre dolmadan ödülü kaptın.','Bir harf iki kelimeyi birden bozdu. Kenara doğrusunu yazdın.'],['Cevap anahtarını denetle','Hatalı bir ipucu buldun. Yarışma başlamadan son kopyaları düzelttiniz.']],
  ['Mahalle dedektifi','Kütüphane bir ipucu avı düzenliyor.',['İzleri takip et','Haritayı ışığa tutunca ödülün saklandığı raf göründü.','Yanlış cilde baktın ama baskı yıllarını ayırt etmeyi öğrendin.'],['İpuçlarını yerleştir','En küçük ipucunu en hızlı bulan bir çocuk oldu.']],
  ['Hafıza masası','Esnaf, dükkânların eski adlarıyla bir yarışma kurdu.',['Sıralamayı hatırla','Son bakkalın ismini çocukluğundan hatırlayıp ödülü aldın.','Aynı adı kullanan iki dükkânın yerini karıştırdın.'],['Fotoğrafları sırala','Eski kaldırımlardan hangi karenin önce çekildiğini anladın.']]
 ],
 printShop:[
  ['Kapak aranıyor','Okul dergisi mezunlardan bir son sayfa istedi.',['Karikatür gönder','Müdür kendi karikatürünü çerçeveletti. Telifin de yattı.','Baskı erken bitti. Eskizi sonraki sayı için ayırdılar.'],['Mezunlarla konuş','Aynı öğretmenin üç kuşağa aynı espriyi yaptığını öğrendin.'],['Yıllıktan fotoğraf seç','Herkes saçını konuştu. Kimse altındaki yazıyı okumadı.']],
  ['Kapanış afişi','Mahalle sineması son gösterimi için afiş arıyor.',['Yeni afiş çiz','Afişi o kadar sevdiler ki ücretine ek olarak ön sırayı sana ayırdılar.','Ölçüleri ters almışsın. Taslağı duvara sığdıramadın.'],['Seyircileri kaydet','Bir çift bu salonda tanışıp her yıl aynı filmi izlemiş.'],['Eski bileti büyüt','Kâğıdın arkasındaki telefon numarası eski büfeye ait çıktı.']],
  ['İlk sayı','Gençler sokakta küçük bir fanzin dağıtacak.',['Ücretli kapağı üstlen','Mahalle kedisi kapakta çıkınca bütün baskı tükendi.','Taramada mürekkep dağıldı. Çizgi kalınlığını yeniden ayarladın.'],['Esnaftan birer cümle al','Bütün cümleler birleşince mahallenin tuhaf bir şiiri çıktı.'],['Çocukluk fotoğrafı ver','Karedeki misket turnuvası yeniden düzenlendi.']],
  ['Duvar takvimi','Matbaa her ay için bir İstanbul anısı topluyor.',['Bir ayın resmini çiz','Çizimin üç ayrı dükkânın duvarına asıldı. Baskı ücretini aldın.','Senin seçtiğin ayı çoktan başkası almış.'],['Sokak isimlerini araştır','Aynı yokuşun dört eski adı olduğunu buldun.'],['Eski bir kartpostal ver','Köşedeki el yazısı bütün takvimden daha fazla ilgi çekti.']]
 ],
 nightWalk:[
  ['Konser çıkışı','Mert yürüyelim diyor. Ece yakındaki çorbacıyı gösteriyor.',['Mert ile yokuştan in','Konserin son şarkısını bütün yol boyunca söylediniz.'],['Ece ile çorba iç','Masadaki son limonu paylaştınız. Sohbet ikinci kâseye kadar uzadı.'],['Doğrudan eve git','Kapıyı kapatınca kulakların hâlâ çınlıyordu. Başını yastığa koyduğun gibi uyudun.']],
  ['Maç dağıldı','Mert kalabalığı yürüyerek aşmak istiyor. Ece tatlıcıda bekleyecek.',['Mert ile ara sokaklara dal','On dakikada üç yeni kestirme ve bir çıkmaz sokak öğrendiniz.'],['Ece ile tatlı söyle','Künefenin son lokmasına yazı tura attınız. Parayı bulamayınca ikiye böldünüz.'],['Eve dön','Maç özetinin ilk dakikasında uykuya daldın.']],
  ['Dolmuş dolu','Mert sahil yolunu, Ece açık büfeyi işaret ediyor.',['Mert ile yürümeye başla','Sonraki durakta aynı dolmuşla yan yana geldiniz.'],['Ece ile tost ye','Büfeci yıllar önceki siparişinizi hâlâ hatırlıyordu.'],['Bir sonraki aracı bekle','Boş dolmuşta cam kenarını kapıp eve kadar dinlendin.']],
  ['Son seans','Film bitti. İki arkadaşının da başka planı var.',['Mert ile parkı dolaş','Filmin sonunu tartışırken parkın çevresini üç kere döndünüz.'],['Ece ile sıcak çikolata iç','Filmden aklınızda bambaşka sahneler kalmış.'],['Eve gidip dinlen','Filmin müziğini açıp kanepeye uzandın.']]
 ],
 office:[
  ['Çifte rezervasyon','İki ekip aynı saatte tek toplantı odasını ayırtmış.',['Programı yeniden kur','İki toplantı da zamanında bitti. Yöneticin adını özellikle not etti.','Son dakika değişikliği bir ekibe ulaşmadı.'],['Sırayla kullanmayı öner','Yarım saatlik iki toplantının da yeterli olduğunu gördünüz.']],
  ['Yanlış dosya','İşe yeni başlayan biri müşteriye eski listeyi yolladı.',['Düzeltmeyi üstlen','Müşteri daha dosyayı açmadan doğru kopyayı yetiştirdin.','Müşteri eski fiyatı çoktan onaylamış.'],['Ekibe haber ver','Güncel dosyalar için tek bir klasör oluşturdunuz.']],
  ['Son dakika iptali','Görevi devralacak arkadaşın yetişemedi.',['İki işi birden bitir','İş teslimi aksamadı. Müdürün bir sonraki planı sana emanet etti.','Yetişmeyen iş ertesi güne kaldı.'],['İşleri bölüştür','Herkesin en hızlı yaptığı işi listeledin.']],
  ['İlk gün','Yeni ekip üyesine kimse işin başını göstermemiş.',['Yanında çalıştır','Daha ilk gününde bir hatayı fark etti. İkiniz de övgü aldınız.','Kendi işin masada kaldı.'],['Kısa rehber yaz','Yazarken sen de gereksiz iki adımı fark ettin.']]
 ],
 family:[
  ['Bayat ekmekler','Evde dünden kalan ekmekler var. Ne yaparsınız?',['Aile tarifini sor','Ekmekleri yumurtaya buladınız. Kokuyu duyan ilk komşu kapıyı çaldı.'],['Kendi tarifini dene','Dilimleri fırından çıkarınca mutfakta küçük bir pizza gecesi başladı.']],
  ['Defterin boş sayfası','Aile defterindeki son tarif yarım kalmış.',['Birlikte tamamla','Herkes başka ölçü verdi. Sonunda aynı tencereyi göz kararı doldurdunuz.'],['Yeni bir son yaz','Eksik malzemenin yerine koyduğun tahin tarifi değiştirdi.']],
  ['İlk hamur','Tezgâhta iki oklava ve un var.',['Birlikte mantı kapat','Şekilleriniz farklıydı. Tabaklar boşalınca kimin daha iyi yaptığı tartışması bitti.'],['Börek yapmayı dene','Üçgen diye başladın, haritaya benzer bir şey çıktı. Tadı tuttu.']],
  ['Turşu zamanı','Eldeki son kavanozu kim hazırlasın?',['Püf noktasını öğren','Sarımsakları sayarken her yıl aynı tartışmayı yaptığınızı hatırladınız.'],['Karışık turşu dene','Etikete kendi adını yazdığın kavanoz sofrada ilk biten oldu.']]
 ],
 love:[
  ['Takvimde boşluk','İkiniz de aynı gün boşsunuz.',['Sürpriz bir gezi ayarla','Birbirinizin çocukken gittiği sokakları gezdiniz. Akşamı eski bir meyhanede bitirdiniz.'],['Birlikte kahvaltı hazırla','Menemeni ağır ateşte pişirdiniz. Öğleye kadar masadan kalkmadınız.']],
  ['İlk buluşmanın izi','Bir fotoğraf ikinize de aynı günü hatırlattı.',['O günü yeniden yaşa','Aynı masayı ayırttın. Bu defa heyecandan çatalı düşüren sen değildin.'],['Fotoğrafları düzenle','En komik kareyi aynı anda telefonlarınıza kaydettiniz.']],
  ['Küçük kutlama','Bu hafta güzel bir haber aldınız.',['İki konser bileti al','En sevdiğiniz şarkı çalınca ikinizin de sesi kısıldı.'],['Evde dans edin','Koridoru pist yaptınız. Alt komşu tavana vurunca yavaş bir parçaya geçtiniz.']],
  ['Plan bozuldu','Beklediğiniz etkinlik iptal edildi.',['Başka bir gösteriye git','Son iki koltuk yan yana çıktı. Perde arasında ilk kez birlikte sahneye çıkmayı konuştunuz.'],['Kanepeye kurul','Aynı kitabın birer sayfasını sırayla okudunuz. Son sayfada kimin uyuduğunu hatırlamıyorsun.']]
 ],
 kid:[
  ['Yastık kalesi','Evdeki bütün minderler salona taşınmış.',['Kaleye misafir ol','İçeri giriş şifresi senin çocukluk lakabınmış.'],['Bir kat daha çık','Kale iki katlı oldu. Salonun ortasındaki tünele sadece çocuğun sığdı.']],
  ['Mutfaktaki deney','Çocuğun seninle bir şey pişirmek istiyor.',['En sevdiği kurabiyeyi yap','Kalıpları kaldırıp birbirinizin yüzünü hamurdan yaptınız.'],['Tarifi birlikte değiştir','Küçük şef yeni tarifin adını koydu. Menüde senden imza istedi.']],
  ['Kâğıt uçak','Çocuğun katladığı uçak duvara çarpıp duruyor.',['Birlikte yarıştır','İki uçak da aynı saksıya inince orayı havaalanı ilan ettiniz.'],['Yeni kanatlar dene','Kanadı biraz kıvırınca uçak geri dönüp eline kondu.']],
  ['Yarım resim','Çocuğun resmin öteki yarısını sana uzattı.',['Birlikte çiz','Sen bir vapur çizdin. Çocuğun vapurun kaptan koltuğuna seni oturttu.'],['Bir hikâye uydur','Çizdiğiniz balığın İstanbul’u gezdiği bir masal çıktı.']]
 ],
 debt:[
  ['Acil yevmiye','Mert fuar bittikten sonra stantları toplayacak birini arıyor.',['Gece ekibine katıl','Son koliyi de yüklediniz. Mert payını daha eve dönmeden gönderdi.'],['Kullanmadığın masayı sat','Masayı alan öğrenci çekmecedeki eski fotoğrafını sana geri verdi.']],
  ['Boşalan depo','Mert bir dükkânın taşınmasına yardım ediyor. Bir kişilik açık var.',['Bir günlük işe git','İkiniz son rafı da söküp ücretinizi aldınız.'],['Eski hoparlörü ilana koy','İlanı gören ilk kişi apartmandan çıktı. Taşıma derdi olmadı.']],
  ['Son ödeme','Mert konserde sahne toplamak için adam arandığını söyledi.',['İşi birlikte alın','En ağır sandığı iki kişi taşıdınız. Ödemeyi kapıda aldınız.'],['Fazla kulaklığını sat','Alıcı bir müzik öğrencisiydi. Denemek için sana ilk kaydını dinletti.']],
  ['Ek iş çıktı','Mert gece sayımı için bir yardımcı arıyor.',['Depoda sayıma kal','Eksik sandığınız son kutu tabure olmuştu. Parayı bölüştünüz.'],['Eski rafı elden çıkar','Yıllardır yer kaplayan raf faturanın bir kısmını karşıladı.']]
 ],
 class:[
  ['Sınıf grubu','Eski sınıfın yıllık fotoğrafını yeniden çekmek istiyor.',['Eski sırana geç','Kimse doğru yerini hatırlamadı ama herkes kiminle oturduğunu biliyordu.'],['Eski kareyi bul','Fotoğrafın arkasında öğretmeninin sana yazdığı küçük bir not çıktı.']],
  ['Eski kantin','Kantinci emekli oluyor. Sınıf bir veda hazırlıyor.',['Vedaya git','Üçünüzün de tostunu hâlâ sormadan hazırladı.'],['Hatıra defteri hazırla','Farklı yıllardan aynı tost siparişini yazan yirmi kişi buldun.']],
  ['Zil sesi','Okulun eski müzik odası ziyarete açıldı.',['Arkadaşlarınla geri dön','Eski zil çalınca üçünüz de aynı refleksle kapıya koştunuz.'],['Kayıtları dinle','Tören kasetinde duyamadığın kısmın kendi sesin olduğunu anladın.']],
  ['Kupa dolabı','Okul eski spor kupalarının sahiplerini arıyor.',['Takımla buluş','Yedek kulübesinde oturan arkadaşın bile finali dakika dakika anlattı.'],['Arşivde ara','Kupayı ters çevirince tabana kazınmış isimleri buldun.']]
 ],
 retire:[
  ['Eski komşular','Mahalleye yeni taşınanlar eskiden burada ne olduğunu merak ediyor.',['Eski sokağı anlat','Kapanan sinemanın kuyruğunu anlatırken eski komşular da geldi.'],['Yenisini onlardan dinle','Her gün önünden geçtiğin kapının ardında bir seramik atölyesi varmış.']],
  ['İlk mülakat','Komşunun çocuğu iş görüşmesine hazırlanıyor.',['Bir anını paylaş','En kötü cevabını anlattın. İkiniz de gülünce heyecanı geçti.'],['Onunla prova yap','Artık iş görüşmelerinde ne kadar farklı sorular sorulduğunu gördün.']],
  ['Kayıp sesler','Bir öğrenci mahallenin seslerini kaydetmek istiyor.',['Eski satıcıları taklit et','Bozacı taklidini duyan komşun elinde bardakla balkona çıktı.'],['Mikrofonu dene','Kulaklığı takınca eskiden duymadığın bir sürü ses yakaladın.']],
  ['Bir bank iki kuşak','Yanına oturan genç sana en uzun yolculuğunu sordu.',['Hatırladığını anlat','İlk otobüs yolculuğunun ayrıntıları bir anda geri geldi.'],['Onun rotasını sor','Birlikte haritayı açtınız. Şehrin içinde bilmediğin üç patika buldun.']]
 ],
 lead:[
  ['Ekip büyüyor','Yeni görevinle birlikte ekibe iki kişi katıldı.',['İşleri birlikte paylaş','Herkes bir başkasının görevini öğrenince ilk yoğun günü atlattınız.'],['İlk vardiyayı tek başına al','Fazla mesai ücretin yattı ama akşam planını kaçırdın.']],
  ['Devir teslim','Yeni görevindeki ilk hafta kimin ne yaptığı belli değil.',['Ekip toplantısı yap','Beş dakikalık bir turda herkesin sorusu cevaplandı.'],['Listeyi tek başına hazırla','Son listeyi mesai bitiminden saatler sonra yolladın.']],
  ['Yedek plan','Yönetici artık senden acil durumlarda ekibi toparlamanı bekliyor.',['Bir yardımcı yetiştir','İlk aksilikte yetiştirdiğin kişi sen gelmeden işi çözdü.'],['Hafta sonu nöbetini al','Ek ücret iyi geldi ama bütün hafta sonu telefonun çaldı.']]
 ],
 // The three chains below have matching continuations at the same index.
 camera:[
  ['Otobüste unutuldu','Arka koltukta eski bir kamera buldun. Kılıfında bir nikâh tarihi var.',['Sahibine ulaş','Çekimi yapan kişi nikâhın tek kaydını kurtardığını söyledi.'],['Kamerayı sat','İlanı kaldırırken kayıp nikâh videosu için yapılan çağrıyı gördün.']],
  ['Sahipsiz objektif','Kafedeki çantada bir makine ve basın kartı var.',['Karttaki numarayı ara','Foto muhabiri tam baskıdan önce hafıza kartına kavuştu.'],['İkinci elciye götür','Aynı gün gazetenin manşetinde fotoğraf yerine boş bir kutu vardı.']],
  ['Mezuniyet karesi','Bankta bir okul armalı fotoğraf makinesi duruyor.',['Okula haber ver','Okulun fotoğraf kulübü bütün mezuniyet karelerini geri aldı.'],['Makineyi elden çıkar','Mezuniyet albümünde son günün neden eksik olduğunu senden başka kimse bilmedi.']],
  ['Kulis çantası','Gösteri çıkışında bir çanta buldun. İçinde kamera ve prova notları var.',['Tiyatroyu ara','Oyuncular kaybolan ilk oyun kayıtlarına kavuştu.'],['Kamerayı sat','Fuayede asılı kayıp ilanını görünce gözlerini yere indirdin.']]
 ],
 thanks:[
  ['Düğün kaseti','Nikâhı çeken kameraman seni stüdyoya çağırdı.',['Kurguyu öğren','İki ayrı açıdan çekilmiş görüntüleri aynı alkışta birleştirdin.'],['Çiftle filmi izle','Gelin, kameraya hiç bakmadığını ancak şimdi fark etti.']],
  ['Gazetenin ilk baskısı','Fotoğrafını kurtardığın muhabir seni haber merkezine davet etti.',['Sayfayı birlikte hazırla','Aynı fotoğrafın kadraj değişince nasıl başka bir hikâye anlattığını öğrendin.'],['Baskıyı bekle','İlk nüshanın kenarına teşekkür notu düştüler.']],
  ['Yıllık geldi','Fotoğraf kulübü sana ilk albümü ayırmış.',['Kapak atölyesine katıl','Albümün kapağını birlikte tasarladınız.'],['İmza gününe git','Albümünün arka sayfası teşekkür notlarıyla doldu.']],
  ['İlk prova','Kayıtlarını bulduğun ekip yeni oyuna hazırlanıyor.',['Sahne fotoğrafı çek','Işıklar değişmeden doğru kareyi almayı öğrendin.'],['Provayı izle','Bir repliğin beş ayrı hâlini izledin. En komiği ilk denemeydi.']]
 ],
 band:[
  ['Mert bir ses kaydı yolladı','“Vapurda kısa bir kayıt alacağız. Nakaratı sen okur musun?”',['Mikrofonu al','Kaptanın anonsu bile şarkıya uydu. Kayıt elden ele yayıldı.','Anons sesini bastırdı. Mert telefonu kapatıp sana eşlik etti.'],['Masada ritim tut','Mert bardağına kaşıkla vurdu. Küçük bir orkestra kurdunuz.']],
  ['Eksik solist','Mert aradı. “Pasajda çalıyoruz, solistin sesi kısıldı.”',['Bir şarkıya gir','Pasajdaki yankıyı duyan bir işletmeci numaranı aldı.','İlk dizeyi unutunca Mert şarkıyı enstrümantal bitirdi.'],['Gitarı tut','Mert iki akor öğretti. Geri kalanını birlikte uydurdunuz.']],
  ['Sahilde prova','Mert küçük bir sokak konserinde senden yardım istiyor.',['İstek parçasını söyle','İlk sıradaki adam şarkını kendi mekânında da duymak istedi.','Ton biraz yüksek geldi. Mert nakaratı seninle paylaştı.'],['Dinleyicileri topla','Mert daha ilk şarkıya başlamadan önünüzde bir kalabalık oluştu.']],
  ['Doğum günü sürprizi','Mert arkadaşının doğum günü için bir şarkı hazırlamış.',['Şarkıya eşlik et','Kafenin sahibi telefonunu çıkardı. Bu ikiliyi tekrar duymak istiyormuş.','Girişleri karıştırınca Mert alkışla tempo tuttu.'],['Kutlamayı yönet','Pasta nakaratla aynı anda çıktı. Mert sonunda rahat bir nefes aldı.']]
 ],
 concert:[
  ['Kaptanın daveti','Kaydınızı dinleyen kaptan sizi bir denizcilik gecesine önerdi.',['Mert ile sahneye çık','Anonsu bu kez kaptan canlı yaptı. Ücreti paylaştınız.'],['Tek başına çık','Ücretin tamamını aldın. Mert kayıt dosyasını geri istedi.']],
  ['Pasajdan sahneye','Pasajda sizi dinleyen işletmeci programında yer açtı.',['Mert ile çal','Bu kez solist de geldi. Son şarkıyı üç kişi söylediniz.'],['Teklifi kendine sakla','Ücreti aldın. Mert afişi görünce kendi gitarını alıp gitti.']],
  ['İkinci istek','Sahildeki dinleyicin yeni mekânının açılışı için arıyor.',['İkili olarak katıl','İlk isteği yine o yaptı. Kazancı bölüştünüz.'],['Yalnız git','Sahne sana kaldı. Mert ertesi prova için gelmedi.']],
  ['Sürpriz program','Doğum gününü kutladığınız kafe sizi haftanın konuğu yapmak istiyor.',['Birlikte kabul edin','İlk ücretinizi iki zarfta aldınız.'],['Kendi adını yazdır','Parayı aldın ama Mert pastanın fotoğraflarını bile göndermedi.']]
 ],
 street:[
  ['Apartman bahçesi','Boş kalan saksılarda mahallece ne yetiştirsek?',['Biber fidelerini dik','Merdivenleri toprak taşıyarak çıktın. Her balkonun bir saksısı oldu.'],['Tohumları paylaştır','Küçük zarflardaki biber tohumları bütün binaya dağıldı.']],
  ['Bostana su lazım','Fesleğenler kuruyor. Mahalleli bir çözüm arıyor.',['Sulama sırasını üstlen','İlk akşamın sonunda sokağı fesleğen kokusu sardı.'],['Sulama takvimi yap','Dükkân sahipleri sırayla sulamayı kabul etti.']],
  ['Limon mevsimi','Apartmanın arkasındaki limon ağaçlarının dalları yere eğildi.',['Kasaları taşı','Herkes bir ucundan tuttu. Avlu kasalarla doldu.'],['Hasat ekibini kur','Çocuklar hangi kasayı kimin topladığını yazdı.']],
  ['Mahalle fidanlığı','Boş arsaya yeni çiçekler ekilecek.',['Toprağı hazırla','Bütün günün sonunda ellerin toprak içindeydi ama ilk sıra hazırdı.'],['Çiçekleri eşleştir','Farklı tarihlerde açan çiçeklerle bahçenin planını hazırladın.']]
 ],
 harvest:[
  ['Kırmızı biberler','Balkonlarda beklenenden çok biber yetişti.',['Biberleri bölüş','Her daireden başka bir dolma kokusu geldi.'],['Manava sat','Manav kasayı görünce ödemeyi hemen yaptı.']],
  ['Mis kokulu hasat','Fesleğenler her saksıdan taşıyor.',['Komşulara saksı ver','Bir akşamda bütün pencereler yeşerdi.'],['Lokantaya sat','Şef ilk demetin parasını peşin verdi.']],
  ['Kasa kasa limon','Avludaki limonları değerlendirme zamanı.',['Limonata dağıt','İki sürahi beş dakikada bitti. Komşular buz taşımaya başladı.'],['Büfeye götür','Büfeci limonları tartıp payını uzattı.']],
  ['İlk çiçekler','Mahallenin fidanlığı ilk buketlerini hazırladı.',['Kapılara birer buket bırak','Akşam kapı önündeki sohbetler hep çiçeklerle başladı.'],['Çiçekçiye götür','Çiçekçi tezgâhın en önünü sizin buketlere ayırdı.']]
 ]
}
// Each season keeps its own weather history.
;[
 [
  ['Uçurtma şenliği','Sahildeki uçurtma ağaca takıldı. Altında bir sınıf dolusu çocuk bekliyor.',['İpi birlikte kurtarın','Uçurtmayı indirince bütün sınıf sıraya girdi. İlk uçuşu sana verdiler.','Rüzgâr ipi iyice doladı. Uzun uğraştan sonra bahçıvanı çağırdınız.'],['Çimenlere otur','Bir çocuk eline kâğıt uçak tutuşturdu. Hâlâ iyi atıyorsun.']],
  ['Bahar temizliği','Apartman bahçesinin yıllardır kilitli kapısı açıldı.',['Bahçeyi toparla','Sarmaşıkların arkasından eski bir salıncak çıktı. İlk sırayı kimseye kaptırmadın.','Eldivene rağmen ellerin çizildi. Kalanı haftaya bıraktın.'],['Çay demle','Çay demlenirken komşuların çocukluğunu dinledin.']]
 ],
 [
  ['Su savaşı','Sokakta hortumla serinleyen çocuklar sana bir kova uzattı.',['Kovayı doldur','İlk kovayı yiyen bakkal, vanayı kapatıp oyunu kazandı.','Musluğu açtığın gibi hortum yerinden çıktı. Tüm sokağı paspasladınız.'],['Kaldırımda otur','Sokağın kuru kalan tek basamağında buz gibi karpuz yedin.']],
  ['Yazlık sinema','Duvara film yansıtacaklar ama perdenin bir köşesi düşüyor.',['Perdeyi ger','Köşeyi tutturdun. İlk sahnede perdeye bir kedi gölgesi düşünce herkes alkışladı.','Düğüm her rüzgârda açıldı. Filmin yarısını ipi tutarak izledin.'],['En öne kurul','Dizlerini uzattın. Filmin yarısında arkadan bir tabak çekirdek geldi.']]
 ],
 [
  ['Lodos çıktı','Rüzgâr sahafın kitaplarını sokağa savurdu.',['Sayfaları topla','Birbirini tutmayan iki sayfadan sahafla yeni bir öykü uydurdunuz.','Yokuşun sonuna kadar koştun. Kalan sayfa mazgaldan kayıp gitti.'],['Dükkâna sığın','İçeride beklerken ilk baskıyla son baskı arasındaki farklı sonu keşfettin.']],
  ['Kestane kokusu','Yağmurda kestanecinin tentası katlandı.',['Tentayı birlikte aç','Kuru kalan ilk külahı sana verdi. Dibinden iki tane de közde patates çıktı.','Tente açılınca biriken suyu başından aşağı yedin.'],['Saçak altına geç','Satıcı beklerken iyi kestaneyi nasıl seçtiğini anlattı.']]
 ],
 [
  ['Mahallenin yokuşu','Kar tutmuş. Komşuların elinde birer fırın tepsisi var.',['Kızak yarışına katıl','Yokuşu ilk bitiren boş tepsi oldu. Yarışı saymayıp yeniden kaydınız.','Tepsi kımıldamadı. Sonunda herkesi sen ittin.'],['Yarışı anlat','Camdan bakanlar anlatımını duyunca kazanana atkı örmeye karar verdi.']],
  ['Elektrikler gitti','Sokağa kar yağıyor. Apartmandan biri elinde fenerle seslendi.',['Kat kat dolaşıp komşulara bak','Üst katta bir akordeon buldunuz. Elektrik gelince ışığı yeniden kapattınız.','Altı kat çıkınca ışıklar yandı. Asansör hâlâ çalışmıyor.'],['Mumları çıkar','Koridorda mum ışığında gölge oyunu başladı.']]
 ]
].forEach((pool,s)=>turnStories65['weather'+s]=pool)

// A setback can recur at the same stage. Keep the skill and progression
// callbacks from the original challenge, even on a different attempt.
const trials65=[
 [
  ['Boş sandalye','Okuma grubunda sadece bir sandalye kaldı. Kimseyi tanımıyorsun.','Selam verip otur','İlk cümleyi kurunca herkes aynı sayfayı açtı.','Kitabı çantandan çıkaramadan toplantı bitti.'],
  ['Söz sırası','Salon dolu. Aklındaki soruyu henüz kimse sormadı.','Elini kaldır','Meğer arka sıranın tamamı aynı şeyi merak ediyormuş.','Sen elini kaldırana kadar mikrofonu topladılar.'],
  ['Tanıdık bir yüz','Sık sık aynı durakta beklediğin kişi sana gülümsedi.','Sohbeti başlat','Aynı otobüsten yıllardır aynı sebeple şikâyetçiymişsiniz.','Ne diyeceğini düşünürken otobüs geldi.']
 ],
 [
  ['Sepette son bir ürün','Kargo bedava olsun diye ihtiyacın olmayan bir şey arıyorsun.','Sepeti olduğu gibi bırak','Kargo, ekleyeceğin en ucuz üründen bile ucuzdu.','Birkaç dakika sonra aynı üründen üç tane sepetteydi.'],
  ['İkinciye indirim','Vitrinde çok sevdiğin ayakkabının başka bir rengi var.','Dolabındakini hatırla','Eve gidince unutulmuş bir çift daha buldun.','İndirim hesabı yaparken sıranın önüne kadar geldin.'],
  ['Gece indirimi','Ekranda bir sayaç geri sayıyor. Son otuz saniye.','Uygulamayı kapat','Sabah baktığında fiyat aynıydı, sayaç baştan başlamıştı.','Son saniyede kendini ödeme ekranında buldun.']
 ],
 [
  ['Kırkıncı kare','Herkes fotoğrafı bekliyor. Sen ışığa takıldın.','İlk kareyi paylaş','Herkesin güldüğü tek fotoğraf zaten ilkiymiş.','Işığı düzeltirken güneş battı.'],
  ['El yapımı','Hediyenin paketinde küçük bir kırışıklık var.','Olduğu gibi ver','Paketi açan kişi içindeki notu sakladı.','Paket kâğıdı bitti. Hediye masada kaldı.'],
  ['Ses kaydı','Bir dakikalık mesajı yedinci kez kaydediyorsun.','Bu kez gönder','Sonundaki küçük kahkahana karşılık bir kahkaha daha geldi.','Tam gönderecekken arka plandaki çay kaşığını duydun.']
 ],
 [
  ['Fırından ilk ekmek','Sıcacık ekmek için sabah altıda sırada olmalısın.','Alarmı odanın öbür ucuna koy','Eve dönerken ekmeğin ucunu çoktan yemiştin.','Alarmı kapatıp yorganı başına çektin.'],
  ['Sabah pazarı','Pazarcı en güzel çilekleri erkenden sattığını söylüyor.','Akşamdan çantanı hazırla','İlk kasayı sen seçtin.','Gittiğinde tezgâhta sadece boş kasalar vardı.'],
  ['Sessiz sahil','Sahili kalabalık basmadan bir tur yürümek istiyorsun.','Telefonu erkenden bırak','Sabah kumsalda ilk ayak izleri seninkilerdi.','Bir bölüm daha derken sabah oldu.']
 ],
 [
  ['Bin parça','Yapbozun sadece gökyüzü kaldı. Yeni kutu göz kırpıyor.','Son mavileri ayır','Eksik sandığın parça avucundaydı.','Yeni kutunun kenarlarını dizmeye başladın bile.'],
  ['Yarım şarkı','Üç şarkının girişini biliyorsun. Hiçbirini sonuna kadar çalmadın.','Tek nakarata odaklan','İlk kez son notadan sonra durdun.','Araya başka bir melodi girince yine başa döndün.'],
  ['Kitap kulesi','Komodinde beş ayrı ayraç sana bakıyor.','Bir kitabı bitir','İlk kez son sayfanın tarihini attın.','Önsözü derken altıncı kitabı açtın.']
 ]
]
const parents65={thanks:'camera',harvest:'street',concert:'band'}
const turnCounts65=Object.fromEntries([
 ['eventchallenge',4],
 ...Object.entries(turnStories65).filter(([id])=>!parents65[id]).map(([id,pool])=>['event'+id,pool.length+1])
])
function turnEvent65(id,e){
 if(id==='weather')id+=calendarSeason59()
 if(id==='challenge'){
  const draw=tale65('eventchallenge',4)
  if(!draw.index)return {...e,tale65:draw}
  const [title,text,label,win,loss]=trials65[g.weak][draw.index-1]
  const [attempt,friend,skip]=e.choices
  const benefit=attempt.msg.slice(attempt.msg.indexOf('. ')+2)
  return {...e,title,text,tale65:draw,choices:[
   {...attempt,label,msg:win+' '+benefit,loss},
   {...friend,label:'Birlikte deneyin',msg:names[1]+' yanındayken iş kolaylaştı. '+win+' '+benefit},
   {...skip,label:'Şimdilik vazgeç',msg:'“'+title+'” bu kez bekleyebilir. '+skip.msg}
  ]}
 }
 const pool=turnStories65[id]
 if(!Array.isArray(pool))return e
 // A scheduled follow-up carries the parent scene index, including on reload.
 // Pending events from older versions always belong to the original scene.
 if(!parents65[id])e.tale65=tale65('event'+id,pool.length+1)
 const index=e.tale65?.index??g.follow65
 const row=pool[index-1]
 if(!row)return e
 const [title,text,...options]=row
 return {...e,title:storyCopy(title),text:storyCopy(text),choices:e.choices.map((base,i)=>{
  const [label,msg,loss]=options[i]
  return {...base,ethicLabel65:base.label,label:storyCopy(label),msg:storyCopy(msg),loss:loss?storyCopy(loss):base.loss}
 })}
}
