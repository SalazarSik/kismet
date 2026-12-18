// Job IDs are permanent save keys. New jobs, interviews and locations are appended together.
const professions51=[
 ['Pratisyen hekim|Uzman hekim|Klinik sorumlusu|Başhekim',[42,63,92,124],4,6,80,9,6,1,4,'degree',4,'heart-pulse','Nöbet değişiminde ekibi bir araya getirdin.',
 'İki birim aynı saatte toplantı istiyor.','Önce takvimi kontrol ederim.','İki ekiple ortak saat bulurum.','Devir teslimi aksatmayacak iki kısa oturum planlarım.'],
 ['Stajyer avukat|Avukat|Kıdemli avukat|Yönetici ortak',[28,49,78,112],0,6,72,7,4,1,3,'degree',2,'briefcase-business','Eski dosyadaki tutarsızlığı yakaladın.',
 'Müvekkil kesin sonuç istiyor.','Süreci anlatırım.','Olası sonuçları birlikte gözden geçiririm.','Her seçeneğin riskini ve takvimini yazılı sunarım.'],
 ['Finans analisti|Fon uzmanı|Portföy yöneticisi|Yatırım direktörü',[36,56,89,132],1,6,75,8,6,8,0,'degree',7,'money','Ekibin raporundaki mükerrer satırları temizledin.',
 'İki raporda farklı kâr rakamları var.','Yayını bekletirim.','Rapor sahiplerini buluştururum.','Dönem ve kur varsayımlarını karşılaştırırım.'],
 ['Saha mühendisi|Proje mühendisi|Şantiye şefi|Proje direktörü',[37,53,77,106],1,5,65,7,4,4,0,'degree',5,'home','Teslimat takvimini yeni plana göre güncelledin.',
 'Malzeme teslimatı bir hafta gecikiyor.','Takvime işlerim.','Tedarikçiyle yeni tarih belirlerim.','Bağımsız işleri öne alıp ekiplere yeni planı iletirim.'],
 ['Emlak danışmanı|Bölge danışmanı|Satış lideri|Broker',[24,33,48,67],0,4,38,3,2,4,0,'course',6,'home','Bir aileye bütçesine uyan daireyi gösterdin.',
 'İlandaki metrekare ile plan uyuşmuyor.','Gösterimi ertelerim.','Mal sahibinden güncel plan isterim.','Net ve brüt alanı doğrulatıp ilanı düzeltirim.'],
 ['Oto servis çırağı|Kalfa teknisyen|Usta teknisyen|Servis müdürü',[22,30,43,59],3,2,15,1,0,7,0,'',9,'car-front','Serviste bekleyen araçların kontrol listesini bitirdin.',
 'Müşteri sürekli aynı ses için geliyor.','Şikâyetini kaydederim.','Ustayı da görüşmeye çağırırım.','Önceki servis notlarını ve sesin duyulduğu koşulları karşılaştırırım.'],
 ['Oyun tasarımcısı|Sistem tasarımcısı|Baş tasarımcı|Stüdyo direktörü',[30,43,64,90],2,5,58,5,3,7,3,'pc',3,'gamepad-2','Yeni bölümü ilk oyuncu grubuna açtın.',
 'Oyuncular öğreticiyi yarıda bırakıyor.','Metni kısaltırım.','Bir test oyuncusunu izlerim.','Takıldıkları adımı bulup iki sürümü karşılaştırırım.'],
 ['Yardımcı pilot|Kıdemli ikinci pilot|Kaptan pilot|Filo kaptanı',[44,66,91,118],4,6,74,8,5,4,0,'degree',5,'city','Uçuşun ardından ekiple günün değerlendirmesini yaptın.',
 'Sefer gecikti ve yolcular kaygılı.','Anons yaparım.','Kabin ekibini bilgilendiririm.','Doğrulanmış bilgiyi ve bir sonraki duyuru saatini paylaşırım.']
]
for(const [titles,pay,s,min,knowledge,level,work,game,score,req,d,icon,story,...questions] of professions51){
 jobs.push({titles:titles.split('|'),pay:pay.map(n=>n*1000),s,min,knowledge,level,work,game,score,req,icon,story})
 routesByJob.push(d);trials.push(questions)
}
// Sector, starting capital (thousands), portfolio assignment, repeat customer, large contract.
const ventures=[
 ['Kafe zinciri','yer',900,'İmza kahveni hazırla','Kahve tadımı','Yeni şube'],
 ['Teslimat ağı','rota',220,'Üç dükkânı aynı rotada buluştur','Esnaf teslimatları','İlçe dağıtım ihalesi'],
 ['Tasarım ajansı','eser',310,'Bir sahaf için kimlik tasarla','Kitap kapakları','Festivalin görsel kimliği'],
 ['Yazılım şirketi','ürün',610,'İlk uygulamanı pilot ekibe aç','Bakım abonelikleri','Kurumsal bulut geçişi'],
 ['Araştırma merkezi','uzman',620,'Bir saha çalışması yayımla','Araştırma semineri','Uluslararası fon başvurusu'],
 ['Mahalle mağazası','stok',275,'İlk ürün seçkini oluştur','Sezonluk vitrin','Toplu okul siparişi'],
 ['Lokanta','stok',460,'Tadım menüsü hazırla','Öğle servisi','Düğün yemeği'],
 ['Müzik yapım şirketi','eser',345,'İlk demonu kaydet','Stüdyo kayıtları','Anadolu turnesi'],
 ['Antrenman stüdyosu','uzman',285,'Bir grup programı geliştir','Bireysel dersler','Kış kampı'],
 ['Balık tezgâhı','stok',195,'Sabah mezadında tedarikçi bul','Mahalle satışı','Otel mutfağına teslimat'],
 ['Mali danışmanlık ofisi','uzman',410,'Bir esnafın defterini düzenle','Bordro takibi','Şirket birleşmesi raporu'],
 ['İç mimarlık ofisi','eser',550,'Örnek bir daire çiz','Ev dönüşümü','Tarihi otel restorasyonu'],
 ['Etüt merkezi','uzman',245,'Örnek dersini kaydet','Hafta sonu dersleri','Yaz okulu'],
 ['Nakliye şirketi','rota',570,'Aktarma noktalarını eşleştir','Depo sevkiyatı','Bölgesel dağıtım'],
 ['Organizasyon ajansı','eser',410,'İlk açık hava programını çiz','Şirket gecesi','Müzik festivali'],
 ['Mobilya atölyesi','stok',290,'Özgün bir sandalye üret','Ev mobilyası','Otel dekorasyonu'],
 ['Film yapım şirketi','eser',490,'Kısa filmini gösterime çıkar','Reklam çekimi','İlk uzun metraj'],
 ['Dijital ürün şirketi','ürün',520,'İlk prototipi kullanıcıya göster','Test hizmeti','Ürün lansmanı'],
 ['Butik pansiyon','rota',420,'Şehir rehberi hazırla','Hafta sonu konaklaması','Tüm katı bir ekibe kirala'],
 ['Doğa turları','rota',165,'Yeni yürüyüş rotası keşfet','Küçük grup gezisi','Şehirler arası tur'],
 ['Özel klinik','uzman',840,'Sağlık semineri düzenle','Takip randevuları','Kurumla yıllık anlaşma'],
 ['Hukuk bürosu','uzman',515,'İlk görüşme dosyanı hazırla','Sözleşme inceleme','Uluslararası tahkim dosyası'],
 ['Finansal araştırma ofisi','ürün',790,'İlk sektör raporunu yaz','Veri abonelikleri','Kurumsal değerleme'],
 ['Mühendislik ofisi','rota',670,'Pilot şantiyenin planını çıkar','Saha denetimi','Yeni yerleşke projesi'],
 ['Emlak ofisi','uzman',285,'İlk portföy çekimini yap','Kiralık daire','Site satış ortaklığı'],
 ['Oto servisi','stok',310,'Bakım paketi oluştur','Periyodik bakım','Filo yenileme'],
 ['Bağımsız oyun stüdyosu','ürün',390,'Oynanabilir demo hazırla','İçerik güncellemesi','Konsol çıkışı'],
 ['Uçuş akademisi','uzman',850,'Simülatör dersi planla','Simülatör eğitimi','Yeni dönem öğrenci programı']
]
const sectors={
 rota:['Rota ağı','Yeni durak ekle','Araç arızası yüzünden teslimler gecikti.',79,13,18],
 eser:['İzleyici kitlesi','Tanıtım gösterimi yap','Organizatör son anda çekildi. Hazırlık bütçesini geri alamadın.',62,24,13],
 ürün:['Abone ağı','Deneme sürümü dağıt','İlk sürüm gecikti. Bazı müşteriler sözleşmeden çekildi.',73,17,16],
 uzman:['Referans ağı','Tanışma günü düzenle','Teklifi başka bir ekip aldı. Ön hazırlık masrafı sana kaldı.',82,11,15],
 stok:['Tedarik ağı','Tedarikçiyle anlaş','Sipariş iptal edildi. Malzemenin bir kısmı elinde kaldı.',71,18,20]
}
