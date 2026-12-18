// A visit consumes one story, not an extra turn. Opening a menu, filtering,
// previewing the price or loading the same save never draws a new card.
const storySets65={
 // Rows: prompt, outcome for a single action OR [label, outcome] per choice.
 // An optional last string replaces a stop's activity title (e.g. the metro).
 bull:[
  ['“Boğa’nın oradayım.” Meydanda aynı monttan altı tane var.',['Kollarını havaya kaldır','Üç kişi sana el salladı. Biri arkadaşın, ikisi tur otobüsünü arıyormuş.'],['Buluştuğunuz köşeye geç','Saatlerdir heykelin iki yanında birbirinizi bekliyormuşsunuz.']],
  ['Arkadaşın “İki dakikaya oradayım” dedi.',['Simit al','İkinci simidin son lokmasında geldi. “Sana da almıştım” deyince inanmadı.'],['Canlı konum iste','Nokta denizin ortasında belirdi. Meğer vapur daha yanaşmamış.']],
  ['Bir turist ikinizin fotoğrafını çekmeyi teklif etti.',['Boğa’yı taklit et','Fotoğrafta en ciddi duran heykel oldu.'],['Eski pozu tekrarla','İlk buluştuğunuz günle bugünü yan yana koydunuz. Aynı ayakkabıları giymişsiniz.']],
  ['Arkadaşın sana meydandan bir ses kaydı yolladı.',['Sesi taklit et','Kornayı o kadar iyi taklit ettin ki arkadaşın arkasına döndü.'],['Kayıttaki şarkıyı bul','Müzisyenin yanına vardığında arkadaşın nakarata çoktan başlamıştı.']]
 ],
 garden:[
  ['Son boş yere örtünü ser.','Yanındaki grup uçurtmayı bir türlü kaldıramadı. Sonunda bütün çimenlik koşarak yardım etti.'],
  ['Piknik sepetini sahile indir.','Bir kedi boş sepeti sahiplendi. Gün batana kadar eve dönemedin.'],
  ['Termosunu çimlere yerleştir.','Yan örtüden kısır geldi. Sen de çayı paylaştın.'],
  ['Denize bakan bir köşe bul.','Rüzgârla önüne bir frizbi düştü. Geri atınca bir saatlik maça dahil oldun.']
 ],
 palace:[
  ['Gezi grubu ikiye ayrıldı.',['Avizeleri incele','Kristallerdeki renklerin duvarda nasıl gezindiğini izledin.'],['Bahçeye çık','Bahçe kapısından geçen vapur bir tablonun içinden geçer gibiydi.']],
  ['Rehber son durak için öneri istedi.',['Merdivenleri gör','Basamaklara düşen ışığı sayarken grubun en arkasında kaldın.'],['Tabloları gez','En küçük tabloda, her gün yürüdüğün kıyının eski hâlini buldun.']],
  ['Turun bitmesine on dakika var.',['Duvar süslerini karşılaştır','Aynı sandığın iki çiçek motifinin yaprakları bambaşka çıktı.'],['Kıyıdan saraya bak','Vapurdan küçücük görünen kapının önünde başını kaldırınca şapkan düştü.']],
  ['Rehber elinde iki eski fotoğraf tutuyor.',['Sarayın içini sor','Bir fotoğraftaki aynadan odanın görünmeyen yarısını çıkardınız.'],['Rıhtımı sor','Kayıkları tek tek sayarken fotoğrafta kıyıya bakan bir çocuğa takıldı gözün.']]
 ],
 fans:[
  ['Tribünün yeni bestesini öğren.','İlk yarı sözleri çözmeye çalıştın. İkinci yarı yanındakine sen öğrettin.'],
  ['Maçtan önce atkını aç.','Atkıyı ters tuttuğunu dev ekranda gördün. Bütün sıra seninle birlikte çevirdi.'],
  ['Son düdüğe kadar takımını destekle.','Kaleci penaltıyı çıkarınca hiç tanımadığın biriyle on yıllık dost gibi sarıldın.'],
  ['Davulcunun arkasında yerini al.','Eve dönerken turnikedeki kart sesi bile kulağına tezahürat gibi geldi.']
 ],
 roof:[
  ['Gün batımını cam cephede yakala.','İki kulenin arasında üç ayrı güneş yakaladın. Fotoğrafa filtre sandılar.'],
  ['Terasın köşesinden caddeye bak.','Sarı taksiler tam arka arkaya dizilince deklanşöre bastın.'],
  ['Bir plazanın yansımasını diğerinde bul.','Yansımanın içinde kendi siluetini ancak eve dönünce fark ettin.'],
  ['Dikey bir panorama dene.','Telefon eğri tuttuğun kuleyi düzeltti, dümdüz duran arkadaşını yamulttu.']
 ],
 rush:[
  ['En çok beklenen hattı sor.','İlk beş yolcu aynı otobüsü bekliyordu. Altıncı da o hattın paydos eden şoförüydü.'],
  ['Yolculara işe kaçta çıktıklarını sor.','“Dün akşam” cevabına güldün. Gece vardiyasından dönüyormuş.'],
  ['Aktarma sayısını not al.','Dört aktarma yapan yolcu kestirme yolu sana haritaya çizdirdi. Son anketi de böyle tamamladın.'],
  ['Durağın yoğun saatlerini kaydet.','Yarım saat kimse gelmedi. Arkadan üç otobüs birden yanaşınca kalem yetişmedi.']
 ],
 trolley:[
  ['İstiklal’de Galatasaray Lisesi durağından bin.','Tünel’e yaklaşırken karşındaki çift ilk defa bu vagonda tanıştıklarını anlattı.'],
  ['Taksim’den İstiklal boyunca ilerle.','Odakule’de bir çocuk vatmana el salladı. Zil çalınca yüzü aydınlandı.'],
  ['Tünel’den İstiklal’e doğru yola çık.','Yanındaki yolcu her pasajın eski adını biliyordu. Yolculuk bitene kadar ikisini ezberledin.'],
  ['İstiklal’deki Odakule durağında bekle.','Vagonun camında kendini çekerken arkandaki beş turist de poz verdi.']
 ],
 courtyard:[
  ['Gölgedeki sütunları çiz.','Güneş döndükçe avlunun taşlarında ikinci bir kemer sırası oluştu.'],
  ['Avluyu bir kemerin içinden çiz.','Üç güvercin tam eskizin bittiği yere kondu. Onları da çizdin.'],
  ['Bir sütun başlığını yakından incele.','Çizimi bitirince taşın üstünde yaprağa benzeyen ince bir oyma daha fark ettin.'],
  ['Tek çizgiyle avlunun sınırlarını çıkar.','Elin bir noktada duraksadı. Meğer en uzaktaki kemer diğerlerinden daha darmış.']
 ],
 gulls:[
  ['Kuleni hangi renklerle boyayacaksın?',['Gün batımı','Turuncu boya yetmeyince göğün yarısını pembeye boyadın. Güneş seni haklı çıkardı.'],['Siyah beyaz','Işığı göstermek için boyayı silmek gerektiğini öğrendin.']],
  ['Önünden bir vapur geçiyor.',['Vapuru da çiz','Yanında oturan çocuk güverteye ailesini eklemeni istedi.'],['Köpükleri çiz','Fırçayı kâğıda hafifçe vurarak dalga izlerini çıkardın.']],
  ['Rüzgâr kâğıdın ucunu kıvırdı.',['Kartpostal yap','Küçük bir köşeye kocaman bir İstanbul sığdı.'],['Manzarayı daralt','Kuleyle tek bir martıyı kadraja alınca resim tamamlandı.']],
  ['Kulenin ışıkları yandı.',['Yansımayı boya','Bir dalga bütün ışıkları dağıttı. Resmin en sevdiğin yeri orası oldu.'],['Pencereleri çiz','Kıyıdan tek sandığın ışığın birkaç ayrı pencereden geldiğini gördün.']]
 ],
 pavilion:[
  ['Koro eski bir İstanbul şarkısı söylüyor.',['Ritmi tut','Alkışlarınla tutturduğun ritme dışarıdan geçenler de katıldı.'],['Arkadaşınla düet yap','Siz aynı anda sustunuz. Araya giren vapur düdüğü provanın yıldızı oldu.']],
  ['Provada bir ses eksik.',['İkinci sesi dene','Başta kendi sesini duyamadın. Kayıtta en net sen çıkmışsın.'],['Arkadaşına haber ver','Koşa koşa yetişti. İkiniz de son kıtayı nefes nefese söylediniz.']],
  ['Şef bir türkü seçmenizi istedi.',['Çocukluğundan birini söyle','Unuttuğun sözleri arka sıradaki teyze fısıldadı.'],['Arkadaşının memleketini seç','İlk notada birbirinize baktınız. Bunu okul yolunda hep söylerdiniz.']],
  ['Köşkte küçük bir dinleti var.',['İlk şarkıyı başlat','İlk notayı biraz erken aldın. Şef gülerek tempoyu sana uydurdu.'],['Arkadaşına yer ayır','Ön sıradaki arkadaşın heyecandan sözleri seninle birlikte mırıldandı.']]
 ],
 shore:[
  ['Sabah grubuyla ısın.','Esnemeye bir köpek de katıldı. Hareketleri hepinizden iyi yaptı.'],
  ['Çardağın gölgesinde omuzlarını gevşet.','Çantanı her gün aynı omzunda taşıdığını fark edip dönüşte taraf değiştirdin.'],
  ['Sahil boyunca ısınıp gerin.','Yanında egzersiz yapan emekli bir denizci sana yeni bir hareket gösterdi.'],
  ['Çardakta kısa bir mola ver.','Dalgaların ritmine uydurduğun hareketlerle günün yorgunluğu hafifledi.']
 ],
 bridge:[
  ['Köprünün altındaki gemileri karşılaştır.','Kılavuz kaptanı taşıyan küçük teknenin neden dev gemiye yanaştığını öğrendin.'],
  ['Gemilerin rotasını kıyıdan izle.','Bir römorkörün koca gemiye nasıl yön verdiğini gözünü kırpmadan izledin.'],
  ['Kıyıdan geçen tekneleri say.','Bir tekneyi iki kez saydığını gövdesindeki kocaman mavi balıktan anladın.'],
  ['Gemi izlerini takip et.','Hızlı sandığın tekne kıyıya yaklaştıkça iki teknenin üst üste göründüğünü fark ettin.']
 ],
 tea:[
  ['Sahilde arkadaşına kahvaltı ısmarla.','Menemeni soğanlı mı söyleyelim derken iki ayrı tava geldi. İkinizi de tanıyorlar artık.'],
  ['Deniz kenarında son masayı kap.','Birer çay diye oturdunuz, masadaki boş bardakları saymayı bıraktınız.'],
  ['Arkadaşınla serpme kahvaltıyı paylaş.','Arkadaşın bütün peyniri, sen bütün reçeli bitirdin. Yıllardır süren anlaşmanız tıkır tıkır işliyor.'],
  ['Simitleri söyle, çayı arkadaşına bırak.','Martı simidin yarısını kaptı. Arkadaşın kendi yarısını da sana bölüştürdü.']
 ],
 metro:[
  ['Biri yarım bulmacasını uzattı. “Dört harfli bir deniz taşıtı.”',['Kesişen kelimeye bak','Son harfi İ çıkınca “Gemi” dedin. Adam gazeteyi ikiye katladı, son kelime oymuş.'],['“Vapur” de','Beş harf çıktı. Yan koltuktan “Gemi!” diye bir ses yükseldi.'],'Bulmacaya yardım et'],
  ['Atatürk Oto Sanayi’de bir yolcu İTÜ’yü sordu. Nerede inmeli?',['Hat şemasını göster','İTÜ–Ayazağa durağını birlikte buldunuz. Yolcu ilk dersine yetişti.'],['Kaç durak kaldığını say','Atatürk Oto Sanayi’den Yenikapı yönünde bir durakmış. Tam zamanında kapıya geçtiniz.'],'Kampüsü tarif et'],
  ['Vagonda bir mimarlık öğrencisi gökdelen çiziyor.',['Cepheyi sor','Camların neden farklı renklerde göründüğünü iki kalemle gösterdi.'],['Defterine göz at','Bir önceki sayfada sen varsın. Telefonuna bakarken hızla çizmiş.'],'Bir eskize göz at'],
  ['Kulaklığından çok tanıdık bir melodi geliyor.',['Ölçüyü say','Rayların sesi şarkının ritmini tutuyor. Hızlanınca nerede aksadığını yakaladın.'],['Şarkıyı mırıldan','Yanındaki yolcu nakaratı tamamladı. Yıllardır yanlış sözlerle söylüyormuşsun.'],'Ritmi yakala'],
  ['Bir turist “Sanayi hangisi?” diye sordu.',['Adresi birlikte oku','İki ayrı sanayi durağı olduğunu gösterdin. Aradığı yer Maslak’taki oto sanayiymiş.'],['Haritada işaretle','Telefonda tamircinin konumunu buldunuz. Teşekkür edip sana bir şeker uzattı.'],'İki durağı ayırt et'],
  ['İki arkadaş tek telefondan satranç oynuyor. Sana da sordular.',['Atı oynat','Bir hamlede iki taşı tehdit ettin. Bu hamlenin adının çatal olduğunu öğrendin.'],['Piyonu ilerlet','Son karede piyonu ata çevirdin. Etrafınızda minik bir seyirci kitlesi oluştu.'],'Bir hamle öner'],
  ['Yanındaki yolcu elindeki haritayı katlayamıyor.',['Kat izlerine bak','Kâğıdı bir ters bir düz katlayınca cebine sığdı. Aynı yöntemi kendi notlarında da denedin.'],['Bir ucunu tut','Harita açılınca şehrin eski sahil çizgisini gördün. Yol boyunca bugünkü hâliyle kıyasladınız.'],'Eski haritayı incele'],
  ['Yeni işe başlayan biri sunum provası yapıyor.',['İlk cümleyi dinle','En iyi örneği sona saklamış. Onu başa alınca bütün sunum kısaldı.'],['Müşteri rolüne gir','“Kaç para?” sorusuna ikiniz de güldünüz. Fiyatı slayta koymayı unutmuş.'],'Sunuma kulak ver'],
  ['Aynı kitabı okuyan iki kişi yan yana oturdu.',['Çevirileri karşılaştır','Bir baskıda “iskele”, diğerinde “rıhtım” yazıyor. İnene kadar iki kelimenin farkını tartıştınız.'],['Sonunu tahmin et','Kitabı bitiren yolcu yüzünü saklamaya çalıştı. Tahminin fena değil galiba.'],'İki baskıyı karşılaştır'],
  ['Karşında bir çocuk durak adlarını ezberliyor.',['İsimleri sırala','4. Levent’le Levent’in iki ayrı durak olduğunu birlikte tekrarladınız.'],['Tekerleme uydur','Üç durağı kafiyeye sığdırdın. Çocuk dördüncüyü senden önce ekledi.'],'Durak oyunu oyna'],
  ['Penceredeki yansımada bir kelime tersten okunuyor.',['Harfleri sırala','Karşı koltuktaki dosyanın üstünde “proje” yazıyormuş. Aynadan okumaya alıştın.'],['Kendi adını dene','Adını tersten yazıp camda kontrol ettin. Yan koltuktaki Ece’nin işi daha kolaydı.'],'Tersten oku'],
  ['Yolculardan biri kucağında küçük bir bağlama taşıyor.',['Perdeleri sor','İki perde arasındaki mesafenin neden değiştiğini sapın üstünde gösterdi.'],['En sevdiği türküyü sor','Annesinin köyünden bir ezgi mırıldandı. Kapılar kapanırken sen de tutturdun.'],'Bir müzisyenle tanış']
 ],
 garage:[
  ['Usta bir klasik otomobilin kapısını açtı.',['Döşemeyi incele','Dikişin altından eski kumaşın orijinal rengi çıktı.'],['Fotoğraf albümüne bak','İlk fotoğraftaki paslı kasanın önündeki parlak otomobil olduğuna inanamadın.']],
  ['Bugün kaportacıya bir araba geldi.',['Ustayı izle','Yandaki floresanın yansıması kırılınca gözle seçemediğin göçüğü gördün.'],['Renk kartelasını tut','Beyaz diye bildiğin rengin iki deste tonu varmış. Usta seninkine “yoğurt beyazı” dedi.']],
  ['Çırak hafta sonu için garajı topluyor.',['Rafları düzenle','Birbirine benzeyen parçaların etiketlerini okumayı öğrendin.'],['Eski jantları ayır','Tozlu jantların biri ustanın ilk arabasından kalmaymış. Çay molası fotoğraf albümüyle uzadı.']],
  ['Bir taksici “Sadece ben binerken ses yapıyor” dedi.',['Sesi dinle','Şoför koltuğunun altından bozuk para çıktı. Usta müşteriye para üstü verdiği ilk arıza olduğunu söyledi.'],['Taksiciyle lafla','Bir milyon kilometreyi geçen taksisinin defterinde her bakımın tarihi vardı. En eskisi senin doğum gününe denk geldi.']]
 ],
 tower:[
  ['Plazadaki canlı bitkileri say.','Liste bir eksik çıktı. Yıllardır sulanan son çiçeğin plastik olduğunu sen fark ettin.'],
  ['Toplantı odasındaki saksıları taşı.','Bitkiler için ofisin en güzel manzaralı köşesi ayrılmış. Çalışanlar hâlâ iç tarafta.'],
  ['Kat kat dolaşarak saksıları kontrol et.','Her katta aynı çiçeğe başka bir isim vermişler. Asansöre inerken isim listesini tamamladın.'],
  ['Resepsiyonun çiçeklerini yenile.','Bir saksıdan isimsiz bir doğum günü kartı düştü. Danışmadaki görevli aylar sonra kartını buldu.']
 ],
 lake:[
  ['Göletin kıyısında sessizce bekle.','Bir ördek peşine dizilen yavrularını sayar gibi dönüp durdu. En sondaki nihayet yetişti.'],
  ['Kuş seslerini kaydet.','Kaydı eve götürdüğünde en baskın sesin uzaktaki simitçiye ait olduğunu fark ettin.'],
  ['Göleti dürbünle tara.','Dal sandığın şey boynunu uzatınca bir balıkçıl gördün.'],
  ['Kıyıdaki kuşları say.','Aynı karabatak her dalışta başka yerden çıktı. Saymaya baştan başladın.']
 ],
 mosque:[
  ['İkindi vakti mahalle camisindesin.',['Namaz kıl','İkindi namazını kıldın. Avludan çıkarken eski bir komşunla selamlaştın.'],['Sohbete katıl','Mahallede yalnız yaşayan büyükleri ziyaret etmekten söz edildi. Sen de bir sonraki ziyarete katılmak istedin.']],
  ['Akşam ezanı okunuyor. Namazdan sonra sohbet olacak.',['Namaz kıl','Akşam namazını cemaatle kıldın. Dışarı çıktığında avlunun ışıkları yanmıştı.'],['Sohbete katıl','Sohbette gönül almaktan söz edildi. Eve dönünce uzun süredir aramadığın bir dostunu aradın.']],
  ['Sabah namazı için camiye gelenler var.',['Namaz kıl','Sabah namazını kıldın. Avluya çıktığında gün yeni ağarıyordu.'],['Sohbete katıl','Namazdan sonraki sohbette paylaşmanın önemi konuşuldu. Çıkışta mahalledeki dayanışma grubuyla tanıştın.']],
  ['Yatsı namazından sonra kısa bir sohbet var.',['Namaz kıl','Yatsı namazını kıldın. Eve doğru yürürken günün telaşı geride kaldı.'],['Sohbete katıl','Bu akşamki sohbetin konusu sabırdı. Seni dinleyen bir büyüğünün sözleri aklına geldi.']]
 ],
 stall:[
  ['Pazarcı son iki kasayı gösterdi.',['Otları al','Satıcının tarifini denedin. Yoğurtla karıştırdığın semizotundan tek lokma kalmadı.'],['Meyve seç','Bir tabak dolusu meyveyi komşuya götürdün. Tabak boş dönmedi.']],
  ['Kalan bütçenle bir çanta daha dolar.',['Çorbalık al','Tezgâhtakilerle üç günlük çorba yaptın. İlk kâseyi daha ayakta içtin.'],['Kahvaltılık al','Taze domatesin kokusunu alınca akşam yemeğini kahvaltıya çevirdin.']],
  ['Bugün pazarda yeni bir tezgâh var.',['Fasulyeleri seç','Pazarcının tarifine göre pişirdin. Yarın için ayırdığını saklaman gerekti.'],['Turşuluk al','İlk kavanozuna bugünün tarihini yazdın. Sonra her sabah açıp bakmak istedin.']],
  ['Pazar arabanda son bir boşluk kaldı.',['Salatalık seç','Kabuğuyla yediğin ilk salatalık çocukken gittiğin bahçeyi hatırlattı.'],['Kurutmalık meyve al','İplere dizdiğin meyveleri gören komşun kendi tarifini paylaştı.']]
 ],
 square:[
  ['Fırında bir ekmek de başkası için al.','Fırıncının duvardaki küçük defterine bir çizgi daha eklendi.'],
  ['Askıdaki ekmek sayısını artır.','Sıradaki müşteri usulca “Benden de bir tane” dedi.'],
  ['Fırının dayanışma askısına katkı ver.','Tam çıkarken başka bir mahallede de aynı uygulamanın başladığını duydun.'],
  ['Sıcak ekmek çıkarken fırına uğra.','Fırıncı çeteleye bir ekmek yazdı. Sıradaki çocuk annesine askının nasıl çalıştığını sordu.']
 ],
 tram:[
  ['Son durakta koltuğun altında bir spor çantası var.','Görevli sahibine ulaştı. Kaleci eldivenleri tam maça yetişti.'],
  ['Bir yolcu küçük bir sırt çantasını unuttu.','Çantadan çıkan okul rozeti sayesinde görevli okula haber verdi.'],
  ['Durakta bırakılan bez çantayı görevliye götür.','Unutulanlar bir tiyatro oyununun kostümleriydi. Yönetmen bir sonraki tramvayla döndü.'],
  ['Vagonda koltuk yanına sıkışan çantayı fark ettin.','Görevliye teslim ettiğin çantayı almaya gelen ressam, kayıp eskizlerine kavuştu.']
 ],
 stop:[
  ['Panoları mahalle turnuvası için hazırla.','Bir takım sen afişi daha yapıştırırken kaydoldu. İşi erken bitirip yevmiyeni aldın.'],
  ['Tiyatro afişlerini yenile.','Başrol oyuncusu geldi, kendi afişinin önünde sana fotoğrafını çektirdi.'],
  ['Kurs ilanlarını duraklara yerleştir.','Bir yolcu afişteki numarayı kaydetti. Birlikte son rakamın üstündeki kıvrımı düzelttiniz.'],
  ['Mahalle şenliğinin yeni tarihini duyur.','Eski günün üstüne etiketi yapıştırınca bir teyze “Oh, o gün müsaitim” dedi.']
 ],
 dome:[
  ['Kubbeye bakan galeride rehberi dinle.','Adımların bile yankılandığını fark edince grubun neden yavaş yürüdüğünü anladın.'],
  ['Rehberin gösterdiği iki farklı noktada dinle.','Birkaç adımda aynı sesin nasıl değiştiğini duydun.'],
  ['Kemerlerin altında kısa bir mola ver.','Dışarıdaki kalabalığın uğultusu içeri girince nasıl hafifliyor, fark ettin.'],
  ['Rehbere kubbenin yüksekliğini sor.','Rehber çizimini açıp sesin yüzeylerden nasıl yansıdığını gösterdi.']
 ],
 fountain:[
  ['Sekiz köşeli yıldızı defterine geçir.','Çizgiler birleşince arada ikinci bir yıldız belirdi.'],
  ['Çinideki maviyi yakalamaya çalış.','Islak taşın üstünde aynı mavinin iki ayrı tonu varmış.'],
  ['Bir motifi kâğıtta yan yana tekrarla.','Son çizgin ilk çiçeğe tam denk geldi. Sayfayı kapatmaya kıyamadın.'],
  ['İnce bordürün desenini kopyala.','Küçük yaprakların hepsinin başka yöne baktığını ancak çizerken gördün.']
 ],
 fort:[
  ['Hisarın yukarısına çıkan yolu izle.','İlk molanda bir kedi seni geçti. Tepede de aynı kedi karşıladı.'],
  ['Manzaraya kadar basamakları say.','Tam sayıyı aklında tutarken bir turist saati sordu. Baştan saymayı dönüşe bıraktın.'],
  ['Taş merdivenleri kendi temponla çık.','Soluklanmak için döndüğünde bir yük gemisi iki kulenin arasına tam sığdı.'],
  ['Surlara doğru yürüyüşe çık.','Yukarıda dinlenirken aynı yokuşu her sabah çıkan komşularla tanıştın.']
 ],
 show:[
  ['Bu akşam komedi var. Hangisini seçersin?',['Şehir Tiyatroları’nda oyun izle','Oyuncu “Aranızda doktor var mı?” deyince ön sıradan üç el kalktı. İlk kez bütün salon aynı anda alkışladı.'],['Doğaçlama atölyesine katıl','Senden bozuk bir asansörü oynamanı istediler. “Zemin kat” deyip yerine çömelince herkes koptu.']],
  ['Gişede iki etkinlik için yer kalmış.',['Şehir Tiyatroları’na git','İlk sahnedeki anahtarın ne işe yaradığını son saniyede anladın. Perde kapanınca herkes aynı anda “Haa!” dedi.'],['Doğaçlama dene','Bakkal rolündeyken müşterin Ay’dan arsa istedi. Sen de “Veresiye olmaz” dedin.']],
  ['Akşamını salonda mı, atölyede mi geçireceksin?',['Şehir Tiyatroları’nda oyun izle','Dekor tek dönüşte salonu vapura çevirdi. Düdük çalınca kendini iskelede sandın.'],['Atölyeye gir','Bir vapuru yalnızca seslerle canlandırdınız. En zor rol simit bekleyen martıydı.']],
  ['Yeni oyun ve doğaçlama atölyesi aynı saatte.',['Şehir Tiyatroları’na git','İkinci perdede hikâye başa döndü. Bu kez yan karakterlerin gözünden izledin.'],['Doğaçlamayı seç','Sahne arkadaşınla tek kelime etmeden tartıştınız. Seyirci konunun son baklava olduğunu hemen anladı.']]
 ],
 table:[
  ['Tavla tahtasını aç.','Yan masadaki üç kişi akıl verince rakibin “Tek tek oynayalım isterseniz” dedi.'],
  ['Pulları diz, ilk zarı at.','Peş peşe iki kez düşeş geldi. Rakibin zarları çay bardağına koyup incelemeye aldı.'],
  ['Meydanda rövanş vakti.','Son elde kapıyı açık bırakınca rakibin güldü. Sen de bir sonraki elde aynı hatayı ona yaptırdın.'],
  ['Çaylar gelene kadar bir el oyna.','Oyunun yarısında çaylar soğudu. Son pulu toplarken ancak ilk yudumu aldınız.']
 ],
 gazebo:[
  ['Tek renk kalemle bir kombin çiz.','Baştan aşağı siyah giyen birini buldun. Turuncu çorapları için yan masadan kalem istedin.'],
  ['Vitrinle kaldırımdaki tarzları karşılaştır.','Vitrindeki ceketi iki kişi giyiyordu. Birinin kollarını kıvırması bütün havayı değiştirmişti.'],
  ['Kalabalığın ayakkabılarını çiz.','Takım elbisenin altındaki çamurlu kramponlar için defterinde ayrı bir sayfa açtın.'],
  ['En ilginç aksesuarı seç.','Birinin çantasından kafasını çıkaran köpeği çizerken sahibi de sana poz verdi.']
 ],
 band:[
  ['Sahilde ilk adımları öğren.','Çardaktaki amca bastonuyla tempo tuttu. Bütün grup ona uydu.'],
  ['Dans grubunun son sırasına geç.','Hoca “Şimdi arkamıza dönüyoruz” deyince kendini en önde buldun.'],
  ['Eşli dansa katıl.','Partnerinin de ilk dersiymiş. Yanlış dönüşleri kendi hareketiniz ilan ettiniz.'],
  ['Parktaki müziğin ritmini yakala.','Hoparlörün şarjı bittiğinde dersi alkış tutarak tamamladınız.']
 ],
 terrace:[
  ['Kafenin hafta sonu ilanına başvur.','“Her zamankinden” diyen dört farklı müşteriyi kasadaki ablayla birlikte çözdünüz. Yevmiyeni aldın.'],
  ['Marinadaki kafenin günlük vardiyasını al.','Bir masaya yedi ayrı kahve götürdün. Hepsini doğru verince masadan alkış geldi.'],
  ['Kafede günlük servis ekibine katıl.','Masaların numaraları uçunca siparişleri güneş gözlüklerinin rengine göre eşleştirdin.'],
  ['İzinli garsonun yerine bir günlüğüne geç.','Bütün teras aynı anda hesap isteyince eline üç kalem tutuşturdular. Vardiyayı kuruşu kuruşuna kapattın.']
 ],
 terminal:[
  ['Arkadaşın otobüsü beklerken acıktı.',['Yolluk hazırla','Evden getirdiğin poğaçaların fotoğrafı ilk molada geldi. Poşette bir tane bile kalmamış.'],['Son simidi paylaş','Tam ortadan bölmek için o kadar uğraştınız ki muavin de hakem oldu.']],
  ['Bagajlar yerleşti, kalkışa beş dakika var.',['Dönüş için sözleş','Dönüşte aynı peronda buluşmak için takvime gün koydunuz.'],['Son bir fotoğraf çek','Arkadan el sallayan şoförü eve gelince fark ettin.']],
  ['Otobüs biraz gecikecekmiş.',['Birlikte çay iç','İlk tanıştığınız günü ikinizin de farklı hatırladığını öğrendiniz.'],['Plaka oyunu oyna','Yedi otobüs üst üste 34 çıkınca oyunu berabere bitirdiniz.']],
  ['Arkadaşın cam kenarına oturdu.',['Ulaşınca aramasını iste','Sabah telefonun çaldı. Balkondan denizi göstermek için görüntülü aramış.'],['Cama kalp çiz','Yan koltuktaki teyze de kendi camına bir kalp çizdi.']]
 ],
 flowers:[
  ['Meydandaki çiçekleri ekiple yenile.','Renkleri karıştırdığını sandın. Bahçıvan uzaktan bakınca oluşan deseni gösterdi.'],
  ['Bahçıvanla fideleri yerleştir.','İlk fiden biraz eğri durdu. İkincide elin alıştı, son sırayı tek başına tamamladın.'],
  ['Dikim ekibine sulamada yardım et.','Avucuna konan uğur böceğini yeni diktiğin çiçeğin üstüne bıraktın.'],
  ['Gönüllülerle meydandaki toprağı hazırla.','Mahalleden geçen bir çocuk diktiğiniz çiçeklerin renklerini tek tek saydı.']
 ]
}
const taleCounts65=Object.fromEntries([
 ...Object.entries(actionCounts65),...Object.entries(pairCounts65),...Object.entries(turnCounts65),
 ...phoneCounts65.map((n,k)=>['phone'+k,n]),
 ...jobs.map((_,k)=>['interview'+k,commonQuestions65.length+2]),
 ...circuits.flatMap((_,j)=>[['delay'+j,3],['order'+j,3]]),
 ...boroughStories65.map((stories,d)=>['city'+d,stories.length]),
 ...Object.entries(storySets65).map(([key,stories])=>[key,stories.length+1])
])
function restoreTales65(s,fresh){
 if(fresh||!Number.isInteger(s.follow65)||s.follow65<0)delete s.follow65
 const source=fresh?null:s.tales65
 s.tales65={}
 if(!source||typeof source!=='object')return
 for(const [key,n] of Object.entries(taleCounts65)){
  const seen=source[key]
  if(Array.isArray(seen))s.tales65[key]=[...new Set(seen.slice(-n).filter(i=>Number.isInteger(i)&&i>=0&&i<n))]
 }
}
function tale65(key,n,life=g){
 const seen=life.tales65?.[key]||[],full=seen.length>=n
 // On reshuffle even a player who missed several years won't immediately
 // see the same episode again. The choice is stable for an entire turn.
 const skip=full?seen.slice(-Math.min(2,n-1)):seen
 const available=Array.from({length:n},(_,i)=>i).filter(i=>!skip.includes(i))
 let seed=life.bg|0
 for(const ch of key+life.name)seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0
 const index=available[(seed+life.turn)%available.length]
 return {key,index,history:full?[index]:[...seen,index]}
}
function rememberTale65({key,history}){
 g.tales65??={}
 g.tales65[key]=history
}
function episode65(s,life=g){
 if(s.id==='pitch')return s
 const pool=storySets65[s.id],tale=tale65(s.id,pool.length+1,life)
 if(!tale.index)return {...s,tale}
 const [prompt,...steps]=pool[tale.index-1]
 const options=s.options.map(([label,e],j)=>[label?steps[j][0]:'',e,label?steps[j][1]:steps[j]])
 return {...s,prompt,options,tale,title:steps[options.length]||s.title}
}
