# Kısmet

[**İstanbul'da hayatına başla**](https://salazarsik.github.io/kismet/)

[**Unity deneme sürümünü aç**](https://salazarsik.github.io/kismet/unity/) · iPhone'da Safari üzerinden **Paylaş → Ana Ekrana Ekle** ile **Kısmet Test** simgesini oluştur. İlk açılışta indirme bitene kadar internete bağlı kal. Denemeler için sol üstten **Mini oyunlar**'ı aç.

Unity ve klasik sürüm kayıtları ayrıdır. Yerel sunucudan geçiyorsan bilgisayarı kapatmadan önce eski oyunda **Kayıtlarım → ⋯ → Yedek indir** ile kaydını sakla. Yeni simgeden **Kayıt yükle** ile içe aktar.

Mevsimlik hayat simülasyonu. Karakterini oluştur, okulda seçimler yap, bir meslek edin ve İstanbul'da kendi hikâyeni yaşa.

## iPhone'da oyna

1. [Oyunu Safari'de aç](https://salazarsik.github.io/kismet/). Paylaş menüsünde **Ana Ekrana Ekle** seçeneğini kullan.
2. Simgeye dokunup oyunu ilk kez internet bağlantısıyla başlat. Çevrimdışı kurulumu tamamla.
3. Sonraki sürümlerde **Ayarlar → Güncellemeler → Güncellemeyi indir** yolunu kullan. Oyun, paketi doğruladıktan sonra mevcut kayıtları yedekleyip yeniden açılır.

Oyun kayıtları telefonunda tutulur. Başka bir adresten geçerken önce eski uygulamada **Kayıtlarım → ⋯ → Yedek indir** ile her karakteri ayrı kaydet. Yeni uygulamada **Kayıt yükle → Dosya seç** ile içe aktar. Kayıtlarını kontrol edene kadar eski uygulamayı sakla.

## Bilgisayarda çalıştır

1. [Depoyu indir](https://github.com/SalazarSik/kismet/archive/refs/heads/main.zip) ve arşivi aç veya Git ile klonla.
2. Node.js 22'yi kur. Proje klasöründe aşağıdaki komutları çalıştır.

```sh
npm run setup
npm test
```

**Oynamak için** `outputs/Kismet.html` dosyasını aç.

## Geliştirme

- `npm run dev` ile önizlemeyi başlat. Sayfayı yenilediğinde son kod derlenir. Önizleme sadece oyun sayfasını sunar.
- `npm run build` tek dosyalık oyunu yeniden üretir. Kaynaklar `work/v2` altında. Derleme sırası `work/v2/build.cjs` içinde.
- `npm run pwa` telefon için ana ekran uygulamasını `outputs/Kismet-6.8.0-PWA/` içine hazırlar. Sürümü kökteki `package.json` dosyasından alır.
- `npm test` ikisini de üretir, sürümü ve güncelleme dosyasının bütünlüğünü kontrol eder.
- `npm run source` kaynak ZIP dosyasını yeniler ve içerdiği dosyaları doğrular. Yalnızca bu komut Python 3.9 veya üstünü gerektirir.

## İsteğe bağlı testler

- `npm run qa:browsers` ile test tarayıcılarını bir kez indir. Sonra `npm run qa:ui` ile Chromium ve WebKit üzerinde mobil ekranları dene.
- `npm run qa:balance` arşivdeki 6.2 ve 6.3 sürümlerini karşılaştırır. 333 karakteri aynı okul seçimleriyle 6 yaşından ömür sonuna kadar yeniden oynatır. 14 ana deney ve ek kampüs kontrolünde toplam 1.998 yaşam simüle edilir. Sonuçlar `outputs/Kismet-6.3-Denge.html` ve `outputs/Kismet-6.3-Testler.csv` dosyalarına yazılır.
- Standart planda karakterler işleri, eğitimleri ve bakımları için yolculuk eder. Keşif deneyinde her mevsim bunlardan sonra en az 15 enerji kalacaksa ve bütçe uygunsa bir yeni semt damgası hedeflenir. Aynı 36 aileyle yapılan bir deneyde yalnızca yeni damga ödülleri kapatılır.
- `npm run qa:turns` aylık ve mevsimlik tur deneyini 5.9 verileriyle tekrarlar.
- `qa:ui` tamamlandıktan sonra `npm run qa:gallery` ile 18 semtin ve 33 semt etkinliğinin önizlemesini `outputs/Kismet-6.5-Haritalar.html` dosyasında oluşturabilirsin.

Karşılaştırma için gereken 5.7, 5.9, 6.0, 6.1, 6.2 ve 6.3 dosyaları `work/v2/balance` içinde. Güncel test çıktıları yerel kalır.

## Menü simgeleri

Yeni menü ve ürün simgelerini `icons.js` veya `visual60.js` içindeki `art` kümesine ekle ve `i()` ile çiz. 32 × 32 çizim alanını, yuvarlak koyu konturları ve mevcut düz renkleri kullan. Menüde, ürün kartında ve ayrıntılarda aynı simgeyi kullan. Mağaza girişi yıldızlı çantadır. Sandık Kısmet Plus paketini temsil eder.

## Menü kısayolları

Kısayollarda simge ve başlık kullan. Sayaçları, koşulları ve açıklamaları ilgili ayrıntı ekranına taşı. Ödül veya bekleyen bir işlem varsa `option` işlevine son parametre olarak `'notice66'` ver. Özel düğmelerde `noticeDot66` kullan. Nokta işlem tamamlanınca kaybolmalı. Fiyatları, riskleri ve harcanacak kaynakları seçimden önce göster.

## Hikâyeler ve kayıtlar

Bir etkinliğin hikâyesi seçimi onaylayana kadar sabit kalır. Menüye bakmak, geri dönmek veya kayıt yüklemek o hikâyeyi tüketmez. Tüm sahneler görüldüğünde yeni tur başlar. Yeni karakterin geçmişi boş başlar.

Semtlerdeki ek duraklar için `tales65.js`, ana etkinlikler için `borough65.js`, mahalle ve köken etkinlikleri için `actions65.js` kullanılır. Mevsim kararları `turnStories65.js`, telefon ve ilişki sahneleri `contacts.js` ve `pair65.js` içindedir. Yeni bir seri eklediğinde anahtarını ve sahne sayısını `taleCounts65` listesine ekle. Birbirinin devamı olan sahneleri eşleştirirken dizideki sıralarını koru. Eski kayıtlarda bekleyen devam hikâyeleri ilk sahneden ilerler.

`npm run qa:ui` içindeki `tales.cjs` tekrarları, kayıt aktarımını, ertelenen kararları ve yaşlılıkta açılan hikâyeleri denetler. Son iki senaryoda ileri yaşlara ulaşmak için sağlık ve para her tur yenilenir.

## Semt haritaları

`work/v2/neighborhood64.js` içindeki her ek durak yalnızca kendi semtinde açılır. Yeni bir durak eklerken aynı kimliği `pins64.js` içinde ilgili semte yerleştir. Konum, kırpılmamış görselde işaret ucunun soldan ve üstten yüzde uzaklığıdır. Üst kenardaki yapılar için üçüncü değer olarak `'below'` kullanılabilir. Keşif damgasını semtin ana etkinliği verir.

Güncelleme ve kayıt aktarımı testi için `PWA_59` ile `PWA_60` ortam değişkenlerini açılmış 5.9 ve 6.0 paket klasörlerine ayarla. `npm test` sonrasında `node work/iphone/qa-release-path.cjs outputs/Kismet-6.8.0-PWA` ile testi başlat. Eski PWA paketleri depoda tutulmaz.

## Başka bir cihazda geliştir

[GitHub'da](https://github.com/SalazarSik/kismet) **Code → Codespaces** ile bir geliştirme ortamı aç. İlk kurulum tamamlandığında terminalde `npm run dev` çalıştır. **Ports** bölümünde 4173 numaralı özel önizlemeyi aç. [Ücretsiz kotanı](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces) korumak için işin bitince ortamı durdur.

## Sürüm yayımla

- `main` dalına gönderilen değişiklikleri [GitHub Actions](https://github.com/SalazarSik/kismet/actions/workflows/pages.yml) derler ve doğrular. Başarılı olursa GitHub Pages'e yalnızca sekiz oyun dosyasını yükler. Yeni sürüm için `package.json` ve oyun içi sürüm bilgisini birlikte güncelle.
- Devam eden çalışmaları ayrı bir dalda tut. Bu dallar telefon sürümünü değiştirmez.
- Bu depo herkese açık. Kişisel kayıtları, erişim anahtarlarını ve yerel ayarları ekleme. Yeni kaynak ve klasörleri `.gitignore` içindeki izin listesine tam yoluyla ekle.
