function chapters(a,risk,evt,no){
let book={}
const subjects=[
['Kapanıştan önce','Kafenin arka masasında her akşam aynı defteri dolduran müşterinin bir hikâyesi var.','Konuşmasına alan aç','Defterde tarih yerine masa numaraları vardı. Adam, eşinin eskiden garsonluk yaptığı kafede duyduğu şarkıları tek tek topluyormuş. Eşinin hatırlayamadığı son nakaratı birlikte mırıldandınız.','Arka masanın şarkıları'],
['Kayıp peron','Haydarpaşa’nın eski bir fotoğrafında tabelası silinmiş bir peron görüyorsun.','Negatifleri yan yana getir','İki fotoğrafın arasındaki eksik yapıyı fark ettin.','Garın silinen izleri'],
['Son kilometre','Moda’da her sabah seni geçen koşucu bugün parkurda tek başına yürüyordu.','Antrenmanı bırakıp yanına git','Sakatlıktan sonra dönmekten korkuyormuş. Birlikte yavaş bir tur attınız.','Herkes için koşu'],
['Kırık plak','Bir sahafın çöpe attığı plakların kapakları gözünden kaçmadı.','Kapakları birleştirip kolaj yap','Boğa heykelinin rengârenk bir portresi çıktı.','Kırık plaklardan Kadıköy'],
['Boş vitrin','Çarşıda kepenk kapatan bir esnaf yıllardır tuttuğu defterleri sana emanet etti.','Her gece bir defteri düzenle','Otuz yılda değişen dükkânların tek tek izini çıkardın.','Çarşının hafızası']]
const [title,desc,action,win,art]=subjects[g.strong]
const [test,reason,escape]=[
['Onlarca insanın önünde konuşmak zor geliyor.','Ece ile sahneyi paylaş','Sunumu birlikte tamamladınız.'],
['Süsleme için bütçeyi aşmak üzeresin.','İkinci el malzeme kullan','Bir esnafın eski dekorunu dönüştürdün.'],
['Yine kusursuz anı bekliyorsun.','Taslağı olduğu gibi göster','İlk alkış, yarım sandığın işe geldi.'],
['Kurulum sabah altıda başlıyor.','Gece vardiyasını üstlen','Sabah gelen ekip her şeyi hazır buldu.'],
['Hazırlık haftalar sürecek.','İşi küçük görevlere böl','Her gün bir adımı tamamlayınca sonuna geldin.']][g.weak]
let s=[0,1,3,2,4][g.strong],perk=()=>{g.abilities[s]=Math.min(10,g.abilities[s]+1);mark('exhibited');later('echo',5)}
book.chapter=evt(title,desc,'journal',a(strong[g.strong][0]+' · '+action,'Yeni hikâye · 10 enerji',win,{energy:-10,skill:3},()=>{mark('artifact');later('showcase',2)}),chapterAlternative(a))
book.return=evt('Ece’nin paketi','“'+art+'” başlıklı bir paket kapının önünde. Birlikte tamamlamanı istiyor.',3,a('Birlikte tamamla','Ece ile ortak çalışma','Adlarınızı yan yana yazdın.',{rel1:12},()=>{mark('duo');later('showcase',1)}),no)
book.showcase=evt('Bahariye’de ilk gösterim','“'+art+'” mahalle festivaline davet edildi. '+(flag('overcome')?'Eski çekincelerini aşmışsın.':test),'star',
a(escape,weak[g.weak][0]+' · '+skills[s]+' +1',reason,{energy:flag('overcome')?0:-12,mood:14},perk),
risk('Kendi başına hazırla',s,14,'İşin yerel gazetede yer aldı.',{money:4500,mood:12},'Açılışa yetişemedin. Ece bir sonraki festivalin tarihini not etti.',{skill:6},perk),
a('Bir sponsor bul','Ücreti al, isim hakkından vazgeç.','Afişten adın silindi. Salon tamamen doluydu.',{money:6200,mood:-6},()=>{mark('commercial');later('echo',4)}))
book.echo=flag('commercial')?evt('Kime ait?','İskelede dev bir reklam panosunda işini gördün. Altında firmanın imzası var.','money',a('Yeniden pazarlık et','Bağımsız bir proje başlat.','Bundan sonra yaptığın işleri isminle paylaşacaksın.',{money:-1200,mood:16},()=>mark('rights')),no):evt('Yıllar sonrasına not','“'+art+'” için bir okul daveti aldın. '+(flag('duo')?'Ece kapıda seni bekliyor.':'Ön sırada bir öğrenci heyecanla el kaldırdı.'),'school',a('Atölye düzenle','Meslek sertifikası kazan.','Emeklerinin karşılığında bir eğitim belgesi aldın.',{mood:9,skill:5},()=>{if(!has('course'))g.items.push('course')}),a('Ücretli bir söyleşi yap','3.200 ₺ kazan.','Öğrencilerin soruları bir sonraki projenin fikrini verdi.',{money:3200,skill:4}))
let traditions=[
['Kapanan bakkal','Çocukluğundaki mahalle bakkalı kapanıyor. Ece son günü birlikte geçirmeyi teklif etti.','Son kez kepengi indir','Kepengin önündeki hatıra fotoğrafına bütün sokak sığdı.',{rel1:18,mood:8}],
['Yükü paylaş','Aile bütçesini yıllardır tek başına düşünüyorsun. Bu kez evdekiler sana bir teklif getirdi.','Aylık ödemeyi devret','Faturaları artık birlikte yönetiyorsunuz.',{rel0:12,energy:12}],
['Mezunlar ağı','Birinci sınıftan bir öğrenci sana burs mülakatını soruyor.','Deneme görüşmesi yap','Bursu aldığını ilk sana haber verdi.',{mood:12,skill:8}],
['Vitrindeki isim','Ailen tabelayı yenileyecek. Altına küçükken koyduğun ismi yazmak istiyor.','Tabelayı sen çiz','İlk tasarımın yanı başında duruyor.',{rel0:18,skill:4}]][g.bg]
if(traditions)book.roots=evt(traditions[0],traditions[1],'home',a(traditions[2],bg[g.bg].title+' · Aile hikâyesi',traditions[3],traditions[4],()=>{if(g.bg===1)mark('aid');mark('roots')}),no)
book.lead=evt('Yeni sorumluluk','Yeni görevinin ilk haftasında senden bir yardımcı yetiştirmen istendi.','work',a('Bildiğini paylaş','İletişim +1','İlk haftanın sonunda ekip kendi başına çalışmaya başladı.',{energy:-12},()=>g.abilities[0]=Math.min(10,g.abilities[0]+1)),a('Kendin üstlen','Fazla mesai','Akşamları geç çıktın.',{money:2500,energy:-18,mood:-5}))
const side=[
['Kendi harmanın','İskeleye özel soğuk kahve tarifi yap','Buzlu kahvenin adını son vapur koydun.'],
['Biraz sessizlik','Moda kütüphanesinde ders grubu kur','Notların elden ele dolaşıyor.'],
['Gün doğumu','Balıkçılarla sabah mezadına katıl','Tezgâhın ilk satışını sen yaptın.'],
['Tempolu adımlar','Mahalle koşusuna öncülük et','Bitişte hiç kimse geride kalmadı.'],
['Kısa yol','Çarşı esnafına ortak teslimat öner','Tek rotada üç dükkânın işini çözdün.'],
['Gizli menü','Aile tarifini menüye al','Bir masa aynı tabaktan iki kere söyledi.'],
['Sokak sesi','Tramvay zilini bir parçaya dönüştür','Bahariye bu kez kendi sesine dans etti.'],
['Duvarın rengi','Yeldeğirmeni’nde bir duvarı boya','Ressamlar imzanı duvarda bıraktı.'],
['Eksik etiket','Fiyatları yaşlı müşteriler için yenile','Komşun ilk kez gözlüğünü çıkarmadan alışveriş yaptı.']]
side.forEach(([name,t,d],j)=>{let val=[0,1,4,3,3,4,2,2,1][j];book['badge'+j]=evt(name,games[j]+' başarın duyuldu. Mahalleden bir teklif var. Hangisini seçersin?','pad',a(t,skills[val]+' +1 · 8 enerji',d,{energy:-8},()=>g.abilities[val]=Math.min(10,g.abilities[val]+1)),a(sideJobs[j][0],'',sideJobs[j][1],{money:1500}))})
book.journey=evt('Bir sonraki adım',goals[g.goal][1]+' Bu hedef için kendine bir mektup bırakıyorsun.','journal',a('Başaracağıma söz ver','Bir yıl sonra mektubu aç.','Mektubu kitaplarının arasına sakladın.',{mood:8},()=>later('letter',4)),no)
book.letter=evt('Zarfı açtın',g.goalDone?'Yazdığın hayali çoktan gerçekleştirdin.':'Bir yıl geçti. “'+goals[g.goal][0]+'” hâlâ en büyük hayalin mi?','journal',a('İlk gününü hatırla','İrade +1','Kendine ne kadar yol aldığını hatırlattın.',{mood:8},()=>g.abilities[4]=Math.min(10,g.abilities[4]+1)),no)
return Object.assign(book,originEvents(a,evt,no))}

