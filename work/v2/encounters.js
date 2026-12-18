function encounters(a,risk,evt){
 return {
 lostFerry:evt('İskelede kalan çanta','Son vapur kalktı. Bankın altında bir keman kutusu var. Solmuş etiketinde yalnızca bir müzik okulunun adı okunuyor.','sea',
 a('Okulu ara','Bir öğretmenin gelmesini bekle.','Öğrenci kutuyu açıp ilk dinletisinde çalacağı parçayı sana dinletti.',{energy:-6,mood:7},()=>later('recital',2)),
 a('İskele görevlisine teslim et','Buluntu eşya formunu doldur.','Görevli kutuyu kayıt altına aldı. Sabah sahibine ulaştığını öğrendin.',{skill:3}),
 a('Mert ile haber yay','Müzisyen arkadaşlarına ulaş.','Mert okulun konser afişini buldu. Keman sahibine kavuştu.',{rel2:10,mood:3})),
 recital:evt('Ön sırada iki koltuk','Kemanını bulduğun öğrenci ilk konserine iki davetiye yollamış. Aynı akşam salonun gişesinde bir görevli eksik.','star',
 a('Ece ile konsere git','Birlikte müzik dinleyin.','İlk notada ikiniz de tanıdınız. O akşam iskelede çalan parçaydı.',{mood:12,rel1:12}),
 a('Gişe ekibine katıl','Davetiyeleri geri verip bir akşam çalış.','Perde kapandığında son bileti de saymıştın. Öğrenci çıkışta sana teşekkür etti.',{energy:-12,money:1650}),
 a('Biletleri okula bırak','İki öğrenci daha dinletiye gidebilsin.','Ertesi gün eline iki teşekkür kartı geçti.',{mood:8})),
 balcony:evt('Dördüncü kattaki limon','Komşun taşınıyor. Yıllardır balkonda büyüttüğü limon ağacını yeni evine götüremiyor.','flower',
 a('Ağacı eve al','Bakımını üstlen.','Saksıya mutfak penceresinin önünde yer açtın.',{energy:-8,mood:5},()=>later('lemon',3)),
 a('Bahçeye dikilmesini öner','Apartmandakilerle konuş.','Bir komşun kürek, diğeri can suyu getirdi. Artık kapı limon çiçeği kokuyor.',{rel1:7,mood:4}),
 a('Bir dalını köklendir','Çelik almayı öğren.','Komşun yaprakların hangilerini kesmen gerektiğini gösterdi.',{skill:5})),
 lemon:evt('İlk limonlar','Balkondaki ağaç üç limon verdi. Komşun bir fotoğrafını istiyor.','home',
 a('Bir kavanoz reçel gönder','Kargoyu karşıla.','Komşun reçeli açarken çektiği videoyu yolladı. Bir kaşığı sana ayırmış.',{money:-180,mood:12}),
 a('Limonata yap','Ece ile paylaş.','Ece ikinci bardağa nane kattı. Yeni bir yaz geleneğiniz oldu.',{rel1:12,energy:5}),
 a('Fotoğraflı bir tarif yaz','Ölçüleri tek tek dene.','Tarifin apartmanın yemek defterine girdi.',{skill:6})),
 printShop:evt('Gece baskısı','Mahalle dergisinin son sayfası boş kalmış. Matbaa kapanmadan yetiştirmek için senden fikir istiyorlar.','journal',
 risk('Tek karelik bir çizim gönder',2,12,'Çizimin arka kapak oldu. Dergi sana telif ödedi.',{skill:5,money:2200},'Baskıya yetişmedi. Çizimin eskiz defterinde kaldı.',{skill:3}),
 a('Sokaktan sesler topla','Esnafla kısa röportajlar yap.','Fırıncıyla çiçekçinin anıları aynı sayfada buluştu.',{energy:-8,skill:6,mood:4}),
 a('Eski bir ilanı seç','Arşivden bir sayfa öner.','Otuz yıllık bir sinema ilanı okurlardan mektup yağmasına sebep oldu.',{mood:6})),
 nightWalk:evt('Yağmurdan sonra','Sahil yolu bomboş. Mert yürüyüşü uzatmak istiyor. Ece ise eve dönerken bir kahve içmeyi önerdi.','park',
 a('Mert ile burna kadar yürü','Biraz daha hareket et.','Dalgalar ayakkabılarınıza kadar ulaştı. Dönüşte bütün yolu gülerek yürüdünüz.',{rel2:11,heart:5,energy:-7}),
 a('Ece ile kahve iç','İki kahve 320 ₺.','Bardaklar soğudu ama anlatacaklarınız bitmedi.',{money:-320,rel1:12,mood:6}),
 a('Tek başına eve dön','Akşamı sakin geçir.','Islak montunu astın. Yağmurun sesiyle erkenden uykuya daldın.',{energy:10}))
 }
}
