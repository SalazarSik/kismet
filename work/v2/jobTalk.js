const trials=[
 ['Kasada iki sütlü kahve var, biri yulaf sütlü. Etiketler karıştı.','İkisini de yeniden hazırlarım.','Siparişleri teyit edip bardakları ayrı işaretlerim.','Kullandığım sipariş takip düzenini gösteririm.'],
 ['İki teslimat gecikmek üzere. İlk hangisine gidersin?','Söz verilen saate bakarım.','Müşterilere yeni teslim saatlerini bildiririm.','Süre ve mesafeyi birlikte hesaplarım.'],
 ['Afişte herkes kendi logosunu daha büyük istiyor.','Önce iki taslak hazırlarım.','Markaları ortak bir sunumda buluştururum.','Baskı örneğiyle okuma sırasını gösteririm.'],
 ['Güncellemeden sonra sepet boş görünüyor. İlk adımın ne?','Sorunu test ortamında tekrarlarım.','Destek ekibinden örnek toplarım.','Son çalışan sürümle farkları karşılaştırırım.'],
 ['Deneyin sonucu hipotezini desteklemiyor.','Yöntemi yeniden gözden geçiririm.','Verileri ekiple açıkça paylaşırım.','Bağımsız tekrar ve kontrol grubu öneririm.'],
 ['Etiketteki fiyat kasadakinden farklı.','Raf etiketini kontrol ederim.','Müşteriyi bekletmeden sorumluyu çağırırım.','Aynı ürünün diğer etiketlerini de denetlerim.'],
 ['Bir masanın yemekleri farklı zamanlarda hazır olacak.','Servis sırasını gözden geçiririm.','Salon ve mutfağı aynı planda buluştururum.','Pişirme sürelerine göre çıkışları eşlerim.'],
 ['Solistin kulaklığına ses gitmiyor.','Yedek ekipmanı kontrol ederim.','Sanatçıyla önceden kararlaştırdığımız işareti kullanırım.','Ses provasındaki yedek düzene geçerim.'],
 ['Koşu grubunun yarısı ilk turda geride kaldı.','Tempoyu düşürürüm.','Grubu iki eşli takıma ayırırım.','Dinlenme aralıklarını seviyeye göre düzenlerim.'],
 ['Ağın bir kenarı yırtılmış, hava da bozuyor.','Limana dönmeyi öneririm.','Ekibe haber verip işi durdururum.','Güvenli dönüşü ve onarım sırasını planlarım.'],
 ['Kasa ile gün sonu raporu uyuşmuyor.','Fişleri sayarım.','Kasiyerle birlikte iadeleri incelerim.','İşlem saatlerine göre mutabakat yaparım.'],
 ['Küçük bir odada hem çalışma hem uyku alanı isteniyor.','Ölçülü plan çizerim.','Kullanıcının gününü nasıl geçirdiğini sorarım.','Ölçekli, iki işlevli bir mobilya öneririm.'],
 ['Sınıfta bir öğrenci hiç söz almıyor.','Yazılı katılım seçeneği sunarım.','Ders çıkışında bire bir konuşurum.','Farklı katılım biçimleriyle gelişimini takip ederim.'],
 ['Depoda görünen stokla fiziksel sayım farklı.','İkinci bir sayım yaparım.','Sevkiyat ekibinden son hareketleri sorarım.','Giriş ve çıkış kayıtlarını parti bazında eşlerim.'],
 ['Açık hava etkinliğine yağmur uyarısı geldi.','Kapalı alan ararım.','Katılımcılara değişikliği duyururum.','Önceden ayırdığım yedek mekânı açarım.'],
 ['Bir dolabın kapakları aynı hizada kapanmıyor.','Ölçüleri kontrol ederim.','Ustadan birlikte bakmasını isterim.','Kasa gönyesiyle menteşe payını ayrı kontrol ederim.'],
 ['Sahnenin devamında oyuncunun ceketi değişmiş.','Çekim notlarına bakarım.','Kostüm ekibini hemen bilgilendiririm.','Önceki planın devamlılık fotoğrafını getiririm.'],
 ['Sadece bazı telefonlarda uygulama kapanıyor.','Cihaz modelini kaydederim.','Kullanıcıdan izlediği adımları dinlerim.','Sürüm ve cihazlara göre test tablosu çıkarırım.'],
 ['Gece gelen konuğun rezervasyonu görünmüyor.','Rezervasyon numarasını sorarım.','Konuğa yer gösterip acenteyi ararım.','Gece devrindeki bekleyen kayıtları karşılaştırırım.'],
 ['Koşu yolu bakımda, girişte kalabalık oluştu.','Kapalı bölümü işaretlerim.','Koşucuları diğer girişe yönlendiririm.','Güvenli geçiş için geçici rota oluştururum.']
]
const followups=[
 ['Kuyruk büyürken bir müşteri uzun uzun konuşmak istiyor.','Sırayla ilgilenirim.','Ayrı bir görüşme öneririm.','Önce acil ihtiyacı belirlerim.'],
 ['Teslimden önce bir rakamın kaynağını bulamadın.','O kısmı işaretlerim.','Veriyi hazırlayan kişiye ulaşırım.','Kaynak doğrulanana kadar tahmini ayrı tutarım.'],
 ['Son dakika bütçe yarıya düştü. Neyi korursun?','Temel fikri korurum.','Ekiple öncelikleri yeniden seçerim.','İki maliyetli kalem için alternatif sunarım.'],
 ['Normalden daha kısa sürede işi bitirmen istendi.','Önce rotamı gözden geçiririm.','Yardım isteyip işi paylaşırım.','Riskli adımları aceleye getirmeden süreyi hesaplarım.'],
 ['Bir ekip arkadaşın aynı hatayı tekrar yapıyor.','Kontrol listesini paylaşırım.','Baş başa konuşup zorlandığı yeri sorarım.','Bir sonraki denemede birlikte kontrol ederim.']
]
const commonQuestions65=[
 ['Bir işi iki kişi üstlenmiş, öteki iş sahipsiz kalmış.','Eksik kalan işe geçerim.','Kimin neyi üstlendiğini birlikte netleştiririm.','İşleri teslim saatlerine göre yeniden paylaştırırım.'],
 ['Sana işi öğreten kişi bugün yok. Emin olmadığın bir istek geldi.','Eski örneklere bakarım.','Ekipten birlikte kontrol etmeyi rica ederim.','Önce yanlış yaparsak neyi geri alamayacağımızı belirlerim.'],
 ['Günün sonunda teslim ettiğin işte küçük bir hata fark ettin.','İlk fırsatta düzeltirim.','Etkilenen kişilere hemen haber veririm.','Hatayı düzeltip tekrarlanmaması için kontrol eklerim.']
]
function interviewDraw65(k){return tale65('interview'+k,commonQuestions65.length+2)}
function interviewPrompt(k,draw=interviewDraw65(k)){
 return [trials[k],followups[jobs[k].s],...commonQuestions65][draw.index]
}
