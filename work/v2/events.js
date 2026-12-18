function later(id,n=2){
 const row=[g.turn+n,id],parent=parents65[id]
 if(parent)row.push(g.tales65?.['event'+parent]?.at(-1)||0)
 g.pending.push(row)
}
function events(){
const a=(label,desc,msg,e={},f,block='')=>({label,desc,msg,e,f,block})
const risk=(label,j,n,msg,e,loss,le,f)=>({label,desc:odds(j,n),j,n,msg,e,loss,le,f})
const evt=(title,text,icon,...choices)=>({title,text,...(typeof icon==='number'?{face:icon}:{icon}),choices})
const pay=(label,c,msg,e={},f)=>a(label,tl(c),msg,{...e,money:-c},f,need(0,c,0))
const no=a('Bu defa pas geç','Enerjini koru.',pickQuietMoment(),{energy:4})
let p=g.partner,partner=names[p],old=age(),season=calendarSeason59()
let all={...moreStories(a,evt),...encounters(a,risk,evt),...chapters(a,risk,evt,no),...personal(a,risk,evt,no),
intro0:evt('Ece’den mesaj','“Mahallede açık hava sineması kuruyoruz. Afişleri sen tasarlar mısın?”',3,
a('Afişleri hazırla','Birlikte bir işe girişin.','Mahallede her duvarda afişin var. Bir matbaacı numaranı aldı.',{rel1:12,energy:-8,skill:4},()=>later('poster')),
a('Sadece gösterime git','Ece ile yakınlaş.','Ece ile boş bir sıraya oturdunuz. Filmden çok birbirinize güldünüz.',{mood:10,rel1:8})),
poster:evt('Matbaadan haber var','“Sinemanın afişini sen mi yaptın? Bir kitabevine kapak tasarlayacak birini arıyoruz.”','skill',
risk('Kapağı tek başına tasarla',2,12,'Kitap vitrinlere çıktı. İlk imzalı kopyan sende.',{money:5760,skill:8,mood:12},'Taslak reddedildi ama iyi bir portfolyon oldu.',{skill:6}),
a('Ece ile ortak çalış','Ücreti paylaş.','Kitabın künyesinde ikinizin adı yan yana.',{money:2400,rel1:14})),
intro1:evt('Evden bir telefon','“Faturalar bu ay üst üste geldi. Birlikte bir yol bulabilir miyiz?”','home',
a('Bütçeyi birlikte düzenle','Üç mevsim sonra yeniden konuşun.','Bir deftere bütün masrafları yazdınız.',{skill:5,rel0:10,energy:-8},()=>later('aid',3)),
pay('Borcu öde',9000,'Borcu kapattınız. Düzenli destek vermene artık gerek kalmadı.',{rel0:20},()=>mark('aid'))),
aid:evt('Bütçe defteri','Bütçe planı işe yaradı. Evdekiler artık kendi masraflarını karşılayabilir.','money',a('Kendi birikimine odaklan','Aylık desteği bitir.','Evin masrafları düzene girdi.',{mood:10},()=>mark('aid')),a('Desteğe devam et','Aileni rahatlat.','Kenara koyduğun parayla annen yıllar sonra tatile gitti.',{mood:16,rel0:25})),
intro2:evt('Hocandan bir davet','“Ders çıkışı laboratuvara uğrar mısın? Bir araştırma ekibi kuruyorum.”','school',a('Ekibe katıl','Araştırma fırsatını aç.','Laboratuvarda ilk deneyini yaptın.',{skill:10,energy:-12},()=>later('lab',2)),a('Derslere odaklan','Kendine zaman ayır.','Notlarını düzenledin.',{energy:12,skill:5})),
lab:evt('Konferans günü','Sunumu yapacak arkadaşın hastalandı. Yerine geçmek ister misin?','school',risk('Kürsüye çık',1,g.strong===1?6:12,'Sunumun ödül aldı.',{money:5120,skill:12},'Bir soruda takıldın. Hocan sana kaynak önerdi.',{skill:4}),a('Sahne arkasında kal','Teknik destek ver.','Sessizce bütün aksaklıkları çözdün.',{mood:8,skill:4})),
intro3:evt('Dükkânın anahtarı','Ailen dükkânı sana bırakmak istiyor. Bütün yazı orada geçirmeye hazır mısın?','shop',a('Bir mevsim dene','Dükkânın işlerini öğren.','İlk satış fişini baban saklamış. Akşam anahtarı avucuna bıraktı. Başakşehir’deki dükkânın artık senin, satış yapıp yeni raflar alabilirsin.',{money:3040,energy:-15,rel0:8},()=>later('store',1)),a('Kendi yolunu çiz','Özgürlük bazen zor bir seçim.','Anahtar sende kaldı. Kendi yolunu denerken istersen Başakşehir’de dükkânı açabilirsin.',{mood:16,rel0:-12})),
store:evt('Eski defterler','Kasada eski müşterilerin veresiye defteri çıktı.','journal',risk('Borçları nazikçe hatırlat',0,12,'Müşterilerin çoğu borcunu ödedi.',{money:8000},'Birkaç komşu selamı kesti.',{rel0:-7}),a('Eski borçları sil','Mahalleyle ilişkilerini onar.','Bakkalın önündeki sohbetler uzadı.',{mood:14,rel0:9})),
band:evt('Mert’ten mesaj','“Vapurda müzik yapacağız. Bize katılır mısın?”',2,risk('Bir şarkı söyle',2,10,'Bir yolcu performansını kaydetti.',{mood:16,rel2:9},'Biraz detone oldun. Mert seni yalnız bırakmadı.',{rel2:7},()=>later('concert')),a('Ritim tut','Mert ile yakınlaş.','Martılar bile ritme ayak uydurdu.',{rel2:12,mood:6})),
concert:evt('Sahne senin','Vapurdaki video yayıldı. Bir mekân seni sahneye davet ediyor.','star',a('Mert ile birlikte çık','Geliri bölüşün.','Sahne ışıkları altında ilk konserini verdin.',{money:3360,mood:11,rel2:16}),a('Tek başına çık','Ücretin tamamı senin.','Konser güzeldi ama Mert bir daha aramadı.',{money:6560,rel2:-25})),
rain:evt('Yağmur bastırdı','Minibüse yetişmen gerek. Bir teyzenin poşetleri yola dağıldı.','winter',a('Yardım et','Sonraki aracı bekle.','İkiniz de sırılsıklam oldunuz. Durakta uzun uzun güldünüz.',{mood:9,energy:-5}),no),
camera:evt('Kayıp fotoğraf makinesi','Sahilde bulduğun makinenin içinde eski aile fotoğrafları var.','sea',a('Sahibini ara','Mahalle grubuna yaz.','İlandaki küçük kız büyümüş, şimdi fotoğrafçılık okuyormuş. Annesinin makinesini geri alınca sana bir not bıraktı.',{mood:7},()=>later('thanks')),a('Makineyi sat','', 'Mahalle grubunda bir ilan gördün. Kayıp hafıza kartında bir çocuğun ilk adımları varmış. Parayı cebine koyarken gözünü ekrandan kaçırdın.',{money:3250,mood:-9})),
thanks:evt('Kartpostal','“Babamdan kalan son kareyi kurtardın. Seni atölyeme beklerim.”','journal',a('Fotoğraf dersine git','Yaratıcılık +1, en çok 10','Karanlık odada ilk fotoğrafını bastın.',{skill:5},()=>g.abilities[2]=Math.min(10,g.abilities[2]+1)),no),
festival:evt('Sokak festivali','Sahaflar, müzik ve ikinci el tezgâhları bütün sokağı doldurdu.','shop',risk('Eski eşyalarını sat',0,11,'Pazarlık işe yaradı.',{money:2080},'Kimse fiyatını beğenmedi.',{energy:-3}),pay('Bir plak satın al',900,'Evde eski bir şarkıyı tekrar tekrar dinledin.',{mood:10}),no),
weather:evt(['Bahar alerjisi','Sıcak hava dalgası','Son vapur','Karlı bir akşam'][season],['Ağaçlar çiçekte. Mahalle yürüyüşüne katılacak mısın?','Sahilde şemsiye kiraları ikiye katlandı.','Yağmur başladı. Koşarsan son vapura yetişebilirsin.','Sokağın kedileri için kulübe yapılıyor.'][season],'park',risk(['Yürüyüşe katıl','Gölgede bir yer ara','İskeleye koş','Kulübeyi kendin yap'][season],season===3?2:3,10,['Tepeden aşağı yürürken çiçek açmış tek bir erik ağacının altında herkes birden hapşırdı.','Kayıkhanenin serin duvarına yaslandın. Sonunda bütün sahil senin gölgende toplandı.','Görevli son halatı tam sen yetiştiğinde çözdü. Martılardan başka yolcu yoktu.','Ellerin dondu ama daha çatıyı bitirmeden iki yavru içeri girdi.'][season],{mood:12,heart:4},['Polen yüzünden gözlerin sulanınca yolu yarıda bırakıp eve döndün.','Gölgede sandığın bank güneşin tam altına çıktı. Eve dönene kadar üç şişe su içtin.','Vapur gözünün önünde kalktı. Yağmur altında aktarma yaparken son otobüsü de kaçırdın.','İlk rüzgârda çatı uçtu. Kedileri gece için apartman boşluğuna aldın.'][season],{energy:-6}),no),
family:evt('Pazar sofrası','Annen eski bir tarifi birlikte yapmayı öneriyor.','home',a('Tarifi deftere geçir','Ailene zaman ayır.','Yemeğin sırrı meğer biraz limon kabuğuymuş.',{rel0:14,mood:8},()=>mark('recipe')),no),
office:evt('Son dakika teslimi','Bir ekip arkadaşın projede hata yaptı. Müdür bir açıklama bekliyor.','work',risk('Birlikte düzeltin',4,12,'Projeyi kurtardınız. Performansın 25 arttı.',{energy:-10},'Revizyon yetişmedi.',{energy:-6},()=>g.perf=clamp(g.perf+25)),a('Hemen haber ver','Sorumluluğu paylaş.','Ekip için yeni bir takvim çizildi.',{skill:4})),
love:evt('İki kişilik plan',partner+' birlikte hafta sonu kaçamağı yapmak istiyor.','heart',pay('Küçük bir pansiyon ayarla',4000,'Deniz kenarında iki gün geçirdiniz.',{['rel'+p]:18,mood:16}),a('Evde film gecesi yap','Birlikte dinlenin.','Koltukta film bitmeden uyuyakaldınız.',{['rel'+p]:9,energy:9})),
kid:evt('Aile albümü','Çocuğun eski fotoğrafları karıştırırken gençliğini merak etti.','home',a('Bir anını anlat','Aile bağlarını güçlendir.','Çok sevdiğin tramvayı birlikte çizdiniz.',{rel4:16,mood:9}),no),
debt:evt('Banka bildirimi','Hesap eksiye düştü. Mert hafta sonu taşınacak, yardıma ihtiyacı var.','money',a('Taşınmasına yardım et','Ek gelir kazan.','Kolileri dört kat yukarı taşıdın.',{rel2:10,energy:-18,money:2720}),no),
class:evt('Mezunlar buluşması','Eski sıra arkadaşların buluşuyor. Yıllar sonra aynı bahçeye dönmek ister misin?','people',a('Buluşmaya git','Eski dostlarla görüş.','Hepiniz değişmişsiniz. Kahkahalar aynı.',{mood:14,rel1:8,rel2:8}),no),
retire:evt('Genç bir komşu','Karşı daireye yeni taşınan bir genç senden hayat tavsiyesi istiyor.','journal',a('İlk işini anlat','Deneyimini paylaş.','Anılarını anlatırken eski heyecanını yeniden hissettin.',{mood:16}),a('Onu dinle','Yeni bir bakış açısı kazan.','Mahallenin nasıl değiştiğini konuştunuz.',{skill:8})),
hobby:evt('Mahalle turnuvası','Çay bahçesinde satranç masaları kuruldu.','skill',risk('Turnuvaya katıl',1,14,'Küçük bir kupa ve para ödülü kazandın.',{money:1920,mood:10},'Rakibin son anda mat etti.',{skill:5}),no),
choice:evt('Biraz kendine dön','Son zamanlarda seni en çok ne yoruyor?','flower',a('Hep yetişmeye çalışmak','Dinlenmek için zaman ayır.','Birkaç planını erteledin ve nefes aldın.',{energy:18}),a('Aynı şeyleri yapmak','Farklı bir yol dene.','Eve ara sokaklardan döndün. Yeni bir kitapçı keşfettin.',{skill:4,mood:8})),
street:evt('Sokak dayanışması','Mahalleli, boş arsayı bostana çevirmek istiyor.','park',a('Toprak taşı','Birlikte çalış.','İlk fideleri diktiniz.',{energy:-9,heart:6},()=>later('harvest')),no),
harvest:evt('Hasat vakti','Bostan domatesle doldu. Fazlasını ne yapacaksın?','shop',a('Komşulara dağıt','Bağlarını güçlendir.','Bütün apartman mis gibi sos koktu.',{mood:10,rel1:7,rel2:7}),a('Pazara götür','Kasaya para girsin.','Domateslerin öğlene kalmadan satıldı.',{money:1380})),
}
return enrich(all,a,no)}
function chooseEvent(){const scene=lifeMoment();if(scene)return scene;if(g.turn===2)return 'familyMoment';if(g.turn===3)return "chapter";if(g.turn===8)return "roots";if(g.turn===12)return "journey";if(g.turn===1)return "talent";if((g.turn===5||g.turn>=13&&(g.turn-13)%8===0)&&!flag("overcome"))return "challenge";let j=g.pending.findIndex(x=>x[0]<=g.turn);if(j>=0){
 const [,id,idx]=g.pending.splice(j,1)[0]
 if(parents65[id])g.follow65=idx||0
 return id
}
if(g.married&&g.spouseWork!==3&&g.turn>g.spouseSince&&(g.turn-g.spouseSince)%17===0&&g.turn>=g.talkUntil)return 'household'
const pitch=nextPitch();if(pitch)return pitch
const chapter=nextChapter57();if(chapter)return chapter
const pairEvent=choosePair62();if(pairEvent)return pairEvent
const incoming=contactRoll();if(incoming)return incoming
let pool=['weather','choice','festival','rain','hobby','street','camera','band','printShop','nightWalk',...(!flag('ferrySeen')?['lostFerry']:[]),...(!flag('treeSeen')?['balcony']:[])]
if(g.job>=0)pool.push('office');if(g.money<0)pool.push('debt','debt');if(g.partner>=0)pool.push('love');if(g.child>=0)pool.push('kid');pool.push('family');if(age()>=25)pool.push('class');if(age()>55)pool.push('retire')
let id=pick(pool.filter(s=>!g.recent.includes(s)));if(id==='lostFerry')mark('ferrySeen');if(id==='balcony')mark('treeSeen');g.recent=[id,...g.recent.slice(0,5)];return id}
function eventInfo(){if(g.event==='couple62'){const scene=pairEvent62();if(scene)return scene}if(g.event==='household'&&g.married)return familyDecision65();if(!g.event)return null;if(g.event.startsWith('life57:')){const scene=chapterEvent57(g.event);if(scene)return scene}if(g.event.startsWith('years:')){const scene=yearsEvent(g.event);if(scene)return scene}if(/^pitch:[0-5]$/.test(g.event)){const p=pitchInfo(Number(g.event.slice(6)));if(p)return p}if(g.event.startsWith('contact:')){const c=contactStory(g.event);if(c)return c}if(g.event==='familyMoment')return familyMoment();let all=events();return turnEvent65(g.event,adaptStory(Object.hasOwn(all,g.event)?all[g.event]:all.choice))}
// The personal story uses the chosen strength, then the character's own difficulty.
function personal(a,risk,evt,no){
const [place,plan,success,skill]=[
['Sokak röportajı','Durakta muhabir mikrofonu uzattı. “İstanbul’u bir günlüğüne sen yönetsen ilk neyi değiştirirdin?”','Amca “Şu üçüzleri ayırırdım,” dedi. “Hangi üçüzleri?” diye sorarken aynı hattın üç otobüsü peş peşe geldi.',0],
['Arşivin sırrı','Kütüphanede eski bir haritanın yarısı çıktı. Diğer parçayı arar mısın?','İki parçayı birleştirince kayıp bir çeşmenin yerini buldun.',1],
['İlk yarış','Bir grup genç, ilk uzun koşularında onlara eşlik etmeni istiyor.','Grubun en yavaş üyesini bekledin. Çizgiyi hep birlikte geçtiniz.',3],
['Boyasız duvar','İskeleye bakan boş duvarı mahalleli sana bıraktı.','Yaptığın dev balık resminin önünde fotoğraf kuyruğu oluştu.',2],
['Açılmayan kütüphane','Gönüllülerin bir ayda dizemediği kitaplar hâlâ kolilerde duruyor.','Kurgu ve şiir raflarını ayırdın. Kütüphane ilk okurunu ağırladı.',4]
][g.strong]
let [challenge,text,answer,lose,benefit]=[
['Kapının önünde','Seni kimseyi tanımadığın bir toplantıya çağırdılar. İçeri girmek gözünde büyüyor.','İçeri gir ve birine kendini tanıt','Sözcükler boğazında düğümlendi. Bir dahaki sefere bir arkadaşınla geleceksin.','Sosyal etkinlikler artık ek enerji götürmüyor.'],
['Etiketin cazibesi','En sevdiğin dükkânda indirim var. Birikimini harcamaya çok yakınsın.','Liste yap ve sadece ihtiyacını al','Bir türlü karar veremeyip iki çift aldın.','Aylık ek harcaman sona erdi.'],
['Bitmeyen taslak','Bir dosyayı dokuzuncu kez düzeltiyorsun. Hâlâ göndermedin.','Son bir kontrol yapıp gönder','Bir satırı daha değiştirirken başvuru süresi doldu.','Başarısızlıklarda ek mutluluk kaybın sona erdi.'],
['Sabahın ilk vapuru','Her gece geç yatıyorsun. Bu kez gün doğumunu görmek için bir haftalık erken kalkma sözü verdin.','Akşam ekranı kapat ve erkenden yat','Sohbet uzadı. Uyandığında vapur çoktan gitmişti.','Artık her mevsim 8 enerji daha kazanacaksın.'],
['Yarım kalan işler','Sürekli yeni bir uğraşa atlıyorsun. Masanda yarım kalmış beş defter duruyor.','Birini seç ve sonuna kadar ilerle','Yeni başlayan bir kurs ilgini dağıttı.','Eğitim artık mutluluğunu düşürmüyor.']
][g.weak]
const stage55=progress55()
if(stage55>0&&stage55<4){
 ;[challenge,text,answer]=nextChallenge55[g.weak][stage55-1]
 lose=['Bu kez cesaretini toplayamadın.','Kendini yine kasada buldun.','Son bir düzeltme derken süre doldu.','Gözünü açtığında öğle olmuştu.','Yine başka bir işe geçtin.'][g.weak]
}
if(stage55<3)benefit=weak[g.weak][0]+' · '+(stage55+1)+'/4. Etkisi azaldı.'
else benefit='Zorluğu aştın.'+(g.abilities[4]<10?' İrade +1.':'')
const personalWin=grow55
// Existing saves can have a different project waiting for the same follow-up.
const interview=g.strong===0,filmed=flag('busInterview65')
const startProject=()=>{
 mark('project')
 if(interview)mark('busInterview65')
 g.abilities[skill]=Math.min(10,g.abilities[skill]+1)
 later('sponsor',3)
}
const nextCrew=()=>{mark('local');later('legacy',12)}
const mentor=()=>{for(let j of [0,4])g.abilities[j]=Math.min(10,g.abilities[j]+1)}
return {
talent:evt(place,plan,'star',
a(interview?'Mikrofonu arkadaki amcaya uzat':strong[g.strong][0]+' · Sorumluluğu al',skills[skill]+' +1 ve yeni bir hikâye',success,{energy:-12,mood:10},startProject),
talentAlternative(a),
...(interview?[a('“Önce şu otobüse bineyim.”','','Muhabir peşinden bindi. “Nerede iniyorsun?” dedi. “Niye, röportaj kaç durak sürüyor?”',{energy:4,mood:3})]:[])),
sponsor:filmed?evt('Üçüzler','Duraktaki video patladı. Bir kanal görüntüleri satın almak istiyor. Arkadaşlarınsa “Haftaya yine çekelim!” diyor.','work',
a('Görüntüleri kanala sat','','Paran yattı. Akşam haberleri açtın. Seni kesmişler, ekranda sadece amca ve üç otobüs var.',{money:8000,mood:-4},()=>mark('sold')),
a('Arkadaşlarınla çekime devam et','','Ece kamerayı, Mert mikrofonu kaptı. Amcadan konum geldi. “Çabuk gelin, dördüncü de geldi!”',{rel1:12,rel2:12,skill:10},nextCrew)):
evt('İki teklif','“'+(interview?'İlk yayın':place)+'” çalışmanı duyan iki kurum var. Biri isim hakkı, diğeri gönüllü desteği istiyor.','work',
a('İsim hakkını devret','Tek seferlik 8.000 ₺','Sözleşmeyi imzaladın. Artık projede adın görünmüyor.',{money:8000,mood:-4},()=>mark('sold')),
a('Projeyi mahalleye bırak','Gelirden vazgeç ve gönüllü yetiştir.','İlk öğrencine defterini teslim ettin.',{rel1:12,rel2:12,skill:10},nextCrew)),
legacy:filmed?evt('Aynı durakta','Ekip yıllar sonra üçüzlerin amcasını buldu. Bu kez mikrofon kimde?','people',
a('Röportajı sen yap','','“Otobüsler hâlâ üçüz mü?” diye sordun. “Büyüdüler evladım. Artık körüklüler.” Çekim ücretini kahkahayla aldın.',{money:12160,mood:10}),
a('Bu sefer amca sorsun','','Amca sana döndü. “Hani haftaya gelecektin?” Cevap veremeden ekledi. “Otobüs bile senden erken geldi.”',{mood:20},mentor)):
evt('Yıllar sonra','İlk öğrencin projeni başka bir semte taşıdı. Şimdi seni de ekibe çağırıyor.','journal',a('Danışman olarak katıl','Deneyimini kazanca çevir.','Bir zamanlar gönüllü başladığın iş için ilk danışmanlık ücretini aldın.',{money:12160,mood:10}),a('Yeni kuşağa bırak','İki becerini geliştir.','Sahneyi gençlere bıraktın.',{mood:20},mentor)),
challenge:evt(challenge,text,'flower',risk(answer,4,12,'Kendine verdiğin sözü tuttun. '+benefit,{mood:16},lose,{energy:-5},personalWin),
a('Bir arkadaşından destek iste','Ece ile 70 yakınlık · Kesin başarı','Ece sana eşlik etti. '+benefit,{rel1:10,mood:10},personalWin,g.rel[1]<70?'Yakınlığınız henüz yeterli değil.':''),no)
}}

