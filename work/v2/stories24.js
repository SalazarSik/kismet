// A choice on the opening day changes the invitation two years later.
function originEvents(a,evt,no){
 const path=bg[g.bg],tookPart=flag('firstProject')
 function thread(title,scene,first,alternative,follow,other){
  const [prompt,text,action,note,outcome,changes]=tookPart?follow:other
  return {
   ['intro'+g.bg]:evt(title,scene,path.icon,a(...first,()=>mark('firstProject')),a(...alternative)),
   roots:evt(prompt,text,path.icon,a(action,note,outcome,changes,()=>mark('roots')),no)
  }
 }
 switch(g.bg){
 case 4:return thread('Kepenklerin ardında',g.yearbook52?'Çarşıdaki ayakkabıcı taşınıyor. Ece boşalan dükkâna bir tamir tezgâhı kurmak istiyor.':'Çarşıda ilk işini veren ayakkabıcı taşınıyor. Ece boşalan dükkânı bisiklet tamirhanesine çevirmek istiyor.',
 ['Tezgâhı birlikte kur','Ece ile tamir işini öğren.','Yağlı ellerinizle ilk kazancınızı ikiye böldünüz.',{money:1350,rel1:10,energy:-14}],
 ['Son teslimatları üstlen','Bugünkü yevmiyeni al.','Adresleri defterine işaretleyip turu öğlene kadar bitirdin.',{money:2600,energy:-18}],
 ['İlk çırak','Ece tezgâha bir çırak almış. Kapıda tıpkı senin gibi bekleyen bir çocuk var.','İlk lastiği birlikte değiştir','Bildiklerini aktar.','Zili çalarak uzaklaşırken arkasından gülümsedin.',{rel1:10,skill:8,mood:10}],
 ['Kestirme yollar','Bir kurye kooperatifi, çarşının çıkmazlarını işaretlediğin eski defteri arıyor.','Rota haritası çiz','Defterini ücretli bir rehbere dönüştür.','Haritanda teyzenin evini küçük bir yıldızla işaretledin.',{money:4600,skill:4}])
 case 5:return thread('Sabah mezadı','Baban ağları toplarken iskeleden bir ses yükseliyor. Mezatta fiyatları okuyacak biri lazım.',
 ['Kasaların üzerine çık','Kalabalığa seslen.','Sesin ilk vapurun düdüğünü bile bastırdı.',{money:1800,energy:-10}],
 ['Babanla ağları onar','Yeni bir düğüm öğren.','Öğlene kadar konuşmadan yan yana çalıştınız. Eve ilk kez erkenden döndünüz.',{rel5:14,skill:5}],
 ['Mezadın sesi','Eski mezatçı seni hatırladı. Balık festivalinde açık artırmayı yönetir misin?','Mikrofonu al','Bir günlük sunuculuk yap.','İlk kasayı alan lokantacı sesini hemen tanıdı.',{money:4800,mood:7}],
 ['Düğüm defteri','Baban öğrendiğin düğümleri çizdiğin defteri bulmuş. Son sayfasını boş bırakmışsın.','Son düğümü birlikte çiz','Defteri tamamla.','Baban kapağa ikinizin adını yazdı.',{rel5:16,mood:11}])
 case 6:return thread('Bozuk tel','Bahariye’de gitarının teli koptu. Mert şapkayı yere koyup bekliyor. İlk seyircileriniz geldi bile.',
 ['Şarkıyı sesinle taşı','Çalgısız devam et.','Kalabalık nakarata girince kopan teli unuttun.',{money:1450,mood:10}],
 ['Mert ile ritim tut','Arkadaşını öne çıkar.','Bir çay kaşığıyla gitarın gövdesinden davul sesi çıkardın.',{rel2:15,skill:6}],
 ['Kaldırımdan stüdyoya','O gün şarkını kaydeden biri seni bir radyo programına çağırıyor.','Canlı söyle','Yayına konuk ol.','İlk istek parça annenden geldi.',{money:3900,rel0:12}],
 ['İki kişilik orkestra','Mert eski kaydınızın ritmiyle yeni bir beste yaptı.','Düeti tamamla','Birlikte sahneye çık.','İlk kez kendi parçanızı çaldınız.',{rel2:16,mood:14}])
 case 7:return thread('Sayfa arasında','Gar albümünden hiç gönderilmemiş bir kartpostal düştü. Üzerinde yalnızca bir kitapçı damgası var.',
 ['Damganın izini sür','Eski dükkânı bul.','Tabelanın yerinde şimdi bir kafe var. İşletmeci sana eski adres defterini verdi.',{skill:9,energy:-8}],
 ['Kartpostalı çiz','Mert ile bir baskı hazırla.','İlk baskıyı sahafın camına astınız.',{rel2:14,mood:7}],
 ['Mektubun sahibi','Defterdeki bir adresten yanıt geldi. Kartı yazan kişi yıllardır o albümü arıyormuş.','Albümü birlikte incele','Fotoğrafların öyküsünü öğren.','İsimsiz yüzler artık tanıdık geliyor.',{skill:12,mood:8}],
 ['Küçük bir baskı','Bir kitabevi vitrindeki kartpostaldan yüz tane sipariş etti.','Baskıya gir','Siparişi teslim et.','Son kopyayı dedenin defterine koydun.',{money:5300,rel2:8}])
 case 8:return thread('Açılmamış koliler',g.yearbook52?'Koliler hâlâ salonda. Okuldan Mert bir tabak börekle yardıma geldi.':'Taşınma kolileri hâlâ salonda. Yeni komşun Mert kapıya bir tabak börekle geldi.',
 ['Komşuları çaya çağır','Yeni dostluklara zaman ayır.','Bardaklar yetmedi. Gece bitmeden herkes bir sandalye getirdi.',{rel2:22,mood:7}],
 ['Eski okulunu ara','Ece ile bağını koru.','Ece eski sınıfın ses kayıtlarını yolladı.',{rel1:22,mood:7}],
 ['Sokağın en uzun masası','İlk çay akşamınız artık bir sokak geleneği. Bu sene sofrayı kim kuracak?','Masaları birleştir','Yeni taşınanları da çağır.','Aranıza üç yeni aile katıldı.',{rel2:18,mood:14}],
 ['Sınıf fotoğrafı','Ece eski sınıfı Kadıköy’de topladı. Herkes yanında bir okul fotoğrafı getirmiş.','Anı panosu hazırla','Eski arkadaşlarınla buluş.','İlk kez bir şehirden ayrılmak istemedin.',{rel1:18,skill:9}])
 default:return {}
 }
}
