# Kısmet

[**İstanbul'da hayatına başla**](https://salazarsik.github.io/kismet/)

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
- `npm run pwa` telefon için ana ekran uygulamasını `outputs/Kismet-6.0.0-PWA/` içine hazırlar. Sürümü kökteki `package.json` dosyasından alır.
- `npm test` ikisini de üretir, sürümü ve güncelleme dosyasının bütünlüğünü kontrol eder.
- `npm run source` kaynak ZIP dosyasını yeniler ve içerdiği dosyaları doğrular. Yalnızca bu komut Python 3.9 veya üstünü gerektirir.

## İsteğe bağlı testler

- `npm run qa:browsers` ile test tarayıcılarını bir kez indir. Sonra `npm run qa:ui` ile Chromium ve WebKit üzerinde mobil ekranları dene.
- `npm run qa:balance` okul ve yetişkinlik karşılaştırmalarını baştan çalıştırır. Uzun sürebilir. Raporu `outputs/Kismet-6.0-Denge.html` dosyasında açabilirsin.
- `npm run qa:turns` aylık ve mevsimlik tur deneyini 5.9 verileriyle tekrarlar.
- `qa:ui` ve `qa:turns` tamamlandıktan sonra `npm run qa:gallery` ile ekran görüntülerini içeren önizlemeyi oluşturabilirsin.

Karşılaştırma için gereken 5.7 ve 5.9 dosyaları `work/v2/balance` içinde. Test çıktıları yerel kalır.

Güncelleme ve kayıt aktarımı testini çalıştırmak için `PWA_59` ile açılmış 5.9 sürüm paketinin klasörünü göster. `npm test` sonrasında `node work/iphone/qa-release-path.cjs` ile testi başlat. Eski sürümün PWA paketi depoda tutulmaz.

## Başka bir cihazda geliştir

[GitHub'da](https://github.com/SalazarSik/kismet) **Code → Codespaces** ile bir geliştirme ortamı aç. İlk kurulum tamamlandığında terminalde `npm run dev` çalıştır. **Ports** bölümünde 4173 numaralı özel önizlemeyi aç. [Ücretsiz kotanı](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces) korumak için işin bitince ortamı durdur.

## Sürüm yayımla

- `main` dalına gönderilen değişiklikleri [GitHub Actions](https://github.com/SalazarSik/kismet/actions/workflows/pages.yml) derler ve doğrular. Başarılı olursa GitHub Pages'e yalnızca sekiz oyun dosyasını yükler. Yeni sürüm için `package.json` ve oyun içi sürüm bilgisini birlikte güncelle.
- Devam eden çalışmaları ayrı bir dalda tut. Bu dallar telefon sürümünü değiştirmez.
- Bu depo herkese açık. Kişisel kayıtları, erişim anahtarlarını ve yerel ayarları ekleme. Yeni kaynak ve klasörleri `.gitignore` içindeki izin listesine tam yoluyla ekle.
