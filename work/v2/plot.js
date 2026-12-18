function choiceEthics(id,label){
 if(id==='sponsor'&&label==='Arkadaşlarınla çekime devam et')return 10
 if(id==='camera')return label==='Makineyi sat'?-18:label==='Sahibini ara'?12:0
 if(['Komşulara dağıt','Toprak taşı','Okulu ara','Biletleri okula bırak','Eski borçları sil','Fotoğrafları aileye götür','Projeyi mahalleye bırak'].includes(label))return 10
 if(label==='Aileden habersiz sat')return -12
 return 0
}
function pickQuietMoment(){return ['Biraz uzaklaşıp dolmuşa bindin. Yanındaki çocuk buğulu cama bir kapı çizdi. Sen de yanına bir anahtar ekledin.','Boş bıraktığın saatte ilk kez sokağındaki fırına oturdun. Fırıncı, vitrindeki eski fotoğrafta kendi çocukluğunu gösterdi.','Kendine boş bir akşam ayırdın. Bir çekmeceyi açınca kayboldu sandığın kulaklığı buldun.','Sokağın sonuna kadar yürüdün. Her gün önünden geçtiğin pasajın çatısında bir bahçe olduğunu ilk kez fark ettin.'][calendarSeason59()]}
function moreStories(a,evt){
 return {archiveReveal:evt('17.12 treni','Albümü gören bir kadın aradı. “O tabelayı tutan benim.” Bir galeri de orijinalleri satın almak istiyor.','journal',
 a('Fotoğrafları aileye götür','','Ablasının yıllardır sakladığı bileti gösterdi. Tren o gün tam iki saat gecikmiş. Albümündeki üç fotoğrafın arasına bir de bugünkü kavuşmayı koydun.',{mood:16,skill:8}),
 a('Aileden habersiz sat','','Galerinin vitrininde fotoğrafların altında “Bilinmeyen iki yolcu” yazıyordu. İsimlerini bilen tek kişi sendin. Albümün kopyası sende kaldı.',{money:11500,mood:-6}),
 a('Garın duvarına yansıt','','İlk fotoğraf perdeye düştüğünde yolcular durdu. Kalabalığın içinden biri o gün peronda çalışan makinistin adını söyledi.',{skill:10,mood:8})),
 lastTrack:evt('B yüzü','Kafenin eski çalışanı bir kaset getirdi. Etiketinde el yazınla aynı nakarat var.','cafe',
 a('Kaseti kapanışta çal','','Kayıtta eski garsonun ilk sahnesi vardı. Arkadan gelen alkışı tanıdı. Gelecekteki eşi her nakaratta herkesten önce alkışlıyormuş.',{mood:16}),
 a('Kaydın devamını ara','','Kaseti çevirince bir evlilik teklifi duydun. Cevabın yerinde çay kaşığı sesi vardı. Kadın gülerek yüzüğünü gösterdi.',{skill:9,mood:5}))}
}
function talentAlternative(a){
 const [label,msg,e]=[
 ['“İki yakayı bir araya getiririm.”','“Köprü var zaten,” dedi muhabir. “Ben maaştan bahsediyorum.” Kameraman gülünce görüntü kaldırıma döndü.',{skill:6,mood:7}],
 ['Haritayı ışığa tut','Filigranda bir kitapçı mührü belirdi. Dükkân hâlâ açıkmış, baskıyı vitrini için satın aldı.',{money:2700}],
 ['Ters yönde bir tur öner','Sonuncunun önden gittiği parkurda kimse hızını dert etmedi. İlk kez bütün grup birlikte bitirdi.',{heart:9,mood:6}],
 ['Gölge tiyatrosu kur','Duvara boya sürmeden bir kent kurdun. Son vapur düdük çalınca gölgeler de selam verdi.',{skill:7,mood:6}],
 ['Bir gecelik kör kitap pazarı aç','Kitapları sadece ilk cümlelerini okuyarak seçtirdin. Sabah koliler boştu, kasada ilk bağışlar vardı.',{money:1850,skill:4}]][g.strong]
 return a(label,'',msg,e)
}
function chapterAlternative(a){
 const [t,msg]=[
 ['Peçeteye yarım bir nakarat yaz','Ertesi sabah peçeten masanda. Eksik dizeler mavi mürekkeple tamamlanmış. Adam, eşinin yarım bıraktığı şarkıları yıllardır bu masada biriktiriyormuş.'],
 ['Aynı açıdan yeni bir kare çek','İki fotoğrafı üst üste getirince tabelanın bir ağaç dalının ardında kaldığını gördün. Gövdesindeki kalp hâlâ oradaydı.'],
 ['Kronometreyi kapat','Çimler üzerinde kestirme bir yol buldun. Ertesi gün koşucu da yanına gelip ayakkabılarını çıkardı.'],
 ['Kapağın içini kontrol et','Kat yerinden iki konser bileti düştü. Birinin arkasında “İyi ki gelmişim” yazıyordu.'],
 ['Sesli bir esnaf sözlüğü kaydet','Son kaydı açtığında arka planda yıllardır duymadığın bir ses vardı. Çocukluğunun simitçisi tekrar işe başlamış.']][g.strong]
 return a(t,'',msg,{mood:9,skill:5},()=>later(g.strong?'showcase':'lastTrack',2))
}
const sideJobs=[
 ['Soğuk kahve tezgâhı aç','Buz kalmayınca son bardağı kendi payından yaptın. Tezgâhta tek damla kalmadı.'],
 ['Bulmaca köşesi hazırla','Derginin en zor dizisini annenin yaşında bir okur iki dakikada çözmüş. Editör ikinci sayıyı istedi.'],
 ['Mezatta fiyatları seslendir','Son kasadaki tek iri balığa üç kişi birden el kaldırınca ilk kez sesin çatladı.'],
 ['Bir reklamda koş','Kameranın önünden on iki kez geçtin. Filmde yalnızca ayakkabıların görünüyor.'],
 ['Kuryelere rota çiz','Kestirme diye bildiğin yokuşa yıllar önce merdiven yapılmış. İkinci çizimin duvara asıldı.'],
 ['Gece menüsü dene','Son masa sadece çorba istedi. Tencerede kalanla yaptığın tarif ertesi gün menüye girdi.'],
 ['Bir zil sesi bestele','İlk ödemeni aldığın an minibüste kendi melodin çaldı.'],
 ['Bir vapur afişi bas','İlk baskının mavisi yanlış çıktı. İşletmeci bütün seriyi o renkte istedi.'],
 ['Gece sayımına kal','Eksik görünen son bozukluğu çekmecenin rayında buldun. Kasayı kuruşu kuruşuna kapattın.']]
function enrich(all,a,no){
 const other={
 rain:['Minibüsü durdur','Şoför aynadan seni fark etti. Arka sıradan inen iki yolcu poşetleri topladı. Teyze herkese birer mandalina dağıttı.',{skill:4,mood:6}],
 thanks:['Aynı kareyi yıllar sonra yeniden çek','Sahildeki bankın yerini eski lambanın gölgesinden buldunuz. Bu sefer fotoğrafta üç kuşak vardı.',{skill:4,mood:9}],
 festival:['Takas tezgâhı aç','Tek bir kırık saatle başladın. Akşam eve bir saksı fesleğen ve hiç duymadığın bir plakla döndün.',{mood:12}],
 weather:[
 ['Yürüyüşü balkondan izle','İlk sıra geri dönerken balkonunun tam altına mola verdi. Termosundaki çay herkese yetti.',{energy:8,mood:4}],
 ['Sinemaya sığın','Serin salona girince filmin ortasında olduğunu fark ettin. Başını tahmin etmek ayrı bir oyun oldu.',{energy:6,mood:8}],
 ['Gece otobüsünü bekle','Durakta bir sokak müzisyeni ile karşılaştın. Köprüyü geçerken ikiniz de son şarkıyı mırıldanıyordunuz.',{skill:4,mood:4}],
 ['Eski kazaklardan yatak yap','En sevdiğin kazağın yırtık kolundan bir kedi patisi çıktı. Sabah mahallenin çocukları da kazak getirdi.',{mood:10}]
 ][calendarSeason59()],
 family:['Tarifi göz kararı dene','Şeker yerine tuz atınca herkes ilk lokmada sustu. Sonra tarifin adını tuzlu sürpriz koyup ikinci tepsiyi yaptınız.',{mood:12,skill:3}],
 kid:['Eski fotoğrafınızı canlandır','Aynı merdivende, aynı komik ifadeyle poz verdiniz. Çocuğun iki kareyi yan yana asıp “İkiz gibiyiz” dedi.',{rel4:12,mood:6}],
 debt:['Eski eşyalarına ikinci şans ver','Tavan arasından çıkan çizgi romanlara bir koleksiyoncu talip oldu. İlk sayıyı kendine ayırdın.',{money:1350}],
 class:['Okulun zaman kapsülünü aç','Eski sıranın içinde kendi el yazını tanıdın. Gelecekteki sana tek bir soru sormuşsun. “Hâlâ resim çiziyor musun?”',{skill:5,mood:7}],
 hobby:['Hamleleri seyircilere anlat','Son hamleyi yanlış tahmin edince herkes güldü. Masanın başındaki usta tahtayı geri kurup nedenini gösterdi.',{skill:7}],
 street:['Tohum takası başlat','Eski bir zarfın içinden mor domates tohumu çıktı. Apartmanın bütün balkonlarında aynı renk saksılar dizildi.',{mood:8,skill:4},()=>later('harvest')],
 journey:['Gelecekteki bir gününü çiz','Sıradan bir salı günü çizdin. Meğer hayalinin en güzel yanı, telaşsız bir sabah kahvesiymiş.',{mood:10},()=>later('letter',4)]
 }
 for(const [id,[label,msg,e,fn]] of Object.entries(other))if(all[id])all[id].choices=all[id].choices.map(c=>c===no?a(label,'',msg,e,fn):c)
 return all
}
