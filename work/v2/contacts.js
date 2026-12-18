// Persist the sender and scene, not generated markup. Reloading keeps the same decision.
function numberContact(s){
 if(!Number.isInteger(s.lastCall)||s.lastCall<0||s.lastCall>s.turn)s.lastCall=0
 if(!Array.isArray(s.calls))s.calls=[]
 s.calls=s.calls.filter(x=>Number.isInteger(x)&&phoneScenes[x]).slice(-4)
}
const phoneScenes=[
 ['family','Arıyor','Kayıp kaset','“Dolabı boşaltırken üstüne senin adını yazdığımız bir kaset buldum. Evde bunu çalacak bir şey kaldı mı?”',[
 ['Komşudan kasetçalar iste','Kaydın ilk kısmı boş. Sonra senin uydurduğun, nakaratı sadece “bir daha” olan bir şarkı başlıyor. Beraber ikinci kıtayı yazdınız.',12,{mood:8}],
 ['Kaydı stüdyoda temizlet','Cızırtının altında evdeki herkesin senin ilk adımını saydığını duydun. Kaydı aileye gönderdin.',16,{money:-850,skill:4}],
 ['Telefonu açık bırakıp birlikte evi ara','Kasetçalar çıkmadı. İkiniz de aynı çekmecenin niye hâlâ açılmadığını hatırlayıp güldünüz.',6,{mood:4}]]],
 ['friend','Yeni mesaj','Yanlış grup','“Senin sürpriz doğum günün için açtığım gruba seni de eklemişim. Lütfen hiçbir şey görmedim de.”',[
 ['Gruba pasta tercihini yaz','Üç nokta uzun süre yanıp söndü. Sonra herkes aynı anda “Sen burada ne arıyorsun?” yazdı. Akşam iki çeşit pasta vardı.',7,{mood:9}],
 ['Sessizce çık ve onlara sürpriz hazırla','Mekâna herkesten önce gidip kapıda karşıladın. Gelenleri tek tek fotoğrafladın. En güzel kare ilk şaşkınlıktı.',13,{energy:-7,mood:12}],
 ['Bu yıl kalabalık istemediğini söyle','Parti iptal oldu. Ertesi gün kapında bir dilim pasta ve iki çatal vardı.',4,{energy:6}]]],
 ['friend','Arıyor','Son dakika açığı','“Mahalle radyosunda canlı yayındayım. Konuk ortada yok. Kulaklığın yanında mı?”',[
 ['Bir anını canlı anlat','Çocukken kaybolduğun pazar yerini anlattın. Seni o gün eve götüren pazarcı yayına bağlandı.',12,{skill:5,mood:6}],
 ['Dinleyicilerden ses topla','İlk dinleyici martı taklidi yaptı. Onu vapur düdüğü izledi. Ortaya çıkan İstanbul korosu programın yeni açılışı oldu.',8,{skill:4}],
 ['Yayına çıkamayacağını söyle','Telefonu kapattın. Akşam kaydı dinlerken arkadaşının boşluğu on dakikalık bir hava durumuyla doldurduğunu duydun.',-4,{energy:6}]]],
 ['partner','Yeni mesaj','İki kişilik masa','“Birlikte ilk kez uzun uzun konuştuğumuz yeri hatırlıyor musun? Bugün önünden geçtim. Son geceleriymiş.”',[
 ['Kapanmadan bir masa ayırt','Garson siparişinizi hâlâ hatırlıyordu. Çıkarken masanızın numarasını söküp elinize verdi.',16,{money:-1400,mood:13}],
 ['Aynı menüyü evde yapmayı öner','Çorba koyu, pilav lapa oldu. İlk buluşmadaki gibi ikiniz de son lokmayı birbirinize bıraktınız.',11,{mood:7}],
 ['Oranın sana neyi hatırlattığını sor','Uzun bir ses kaydı geldi. Senin unuttuğun o gün ceketinin cebinde iki sinema bileti varmış.',8,{skill:2}]]],
 ['child','Arıyor','Yarın sahnedeyim','“Son anda bana da rol verdiler! Ama tek cümlemi herkesin önünde unutursam?”',[
 ['Telefonun diğer ucunda seyirci ol','Önce fısıldayarak, sonra bağırarak aynı cümleyi söyledi. Prova bitince alkış sesini bir daha istedi.',12,{mood:9}],
 ['Repliği bir şarkıya dönüştür','Ertesi akşam bütün sınıf birlikte söyledi. Tek cümle oyunun kapanış şarkısı oldu.',15,{skill:5}],
 ['Kendi ilk sahne korkunu anlat','Gülerek dinledi. Sahneye çıkınca seni bulmak için el sallayacağına söz verdi.',7,{mood:5}]]],
 ['distant','Yeni mesaj','Yarım kalmış sohbet','“Eski mesajlara bakıyordum. Bir ara görüşelim deyip kaç mevsim geçirmişiz. Gerçekten görüşelim mi?”',[
 ['Hemen ara','İlk dakika ikiniz de ne söyleyeceğinizi bilemediniz. Sonra eski bir şakanın devamı geldi. Kapatırken bir saat geçmişti.',15,{mood:6}],
 ['Eski bir fotoğrafınızı gönder','Fotoğrafın diğer yarısı da karşıdan geldi. Yan yana koyunca aranızda uyuyan kediyi fark ettiniz.',9,{mood:4}],
 ['Biraz daha zamana ihtiyacın olduğunu yaz','“Anlıyorum” yazdı. Bu kez ikiniz de tarihsiz bir söz vermediniz.',-3,{energy:5}]]],
 ['friend','Yeni mesaj','İki bilet','“Açık hava sinemasına iki biletim var. Filmi söylemiyorlar. Korku çıkarsa ben kaçarım, haberin olsun.”',[
 ['Patlamış mısırı üstlen','Perdede sessiz bir komedi başladı. Mısırları döken sizden başka kimse yoktu.',11,{money:-260,mood:10}],
 ['Yanına battaniye al','Film bir kış belgeseli çıktı. Battaniyeyi arka sırayla paylaştınız.',8,{mood:6}],
 ['Biletleri sıradakilere verin','Sırada bekleyen çift son iki bileti alınca yıllar önceki ilk randevularını anlattı.',4,{skill:3}]]],
 ['family','Yeni mesaj','Duvardaki boy çizgileri','“Koridoru boyatıyoruz. Kapının yanındaki boy çizgilerin ne olacak?”',[
 ['Çizgileri kâğıda aktar','En üstteki çizgiyi sen parmak uçlarında dururken koymuşsun. Yanına küçük bir yıldız çizdiniz.',10,{mood:6}],
 ['O parçayı çerçevele','Boyacı da fikri sevdi. Sonunda koridorda her yıl biraz daha yükselen küçük bir merdiven kaldı.',14,{money:-650,mood:9}],
 ['Yeni bir sayfa açın','Boya kuruyunca ilk çizgiyi bu kez sen büyüklerin için çektin.',6,{skill:3}]]],
 ['court','Yeni mesaj','Bir daha görüşelim mi?','“Geçen sefer eve dönerken yüzümde kocaman bir gülümseme vardı. Pazar günün boş mu?”',[
 ['Bir buluşma daha ayarla','Bir arka sokakta üç masalı bir çay ocağı buldunuz. Vedalaşmak için kalktığınızda bütün sandalyeler toplanmıştı.',11,{energy:-6,mood:7}],
 ['Bugünlük telefonda konuş','Arka plandaki şarkıyı tanıdın. Nakaratı ikiniz de yanlış biliyormuşsunuz.',3,{mood:4}],
 ['Bu hafta dinlenmek istediğini söyle','“İyi ki söyledin. Bana da evde sessiz bir gün lazım.”',0,{energy:4}]]],
 ['couple','Arıyor','Yedek anahtar','“Saksıları sulaman için sana evimin yedek anahtarını bıraksam? Biraz erken mi sence?”',[
 ['Bir anahtar da sen ver','İkiniz de anahtarlığınıza küçük bir vapur taktınız. Evleriniz ayrı ama artık kapılarınız açık.',12,{money:-300,mood:9}],
 ['Sadece çiçeklere bak','Eve dönüşünde pencereyi ilk kez mor çiçeklerle kaplı gördü.',6,{energy:-4,skill:3}],
 ['Biraz daha zaman iste','Anahtar şimdilik komşuda kaldı. Acele etmeme kararı ikinizi de rahatlattı.',2,{energy:3}]]],
 ['married','Yeni mesaj','Salonun ortasında','“Yeni bir koltuk bakalım derken kendimi taşınacağımız evleri gezerken buldum. Bir şeyleri değiştirsek mi?”',[
 ['Odayı birlikte değiştir','Koltuk pencere önüne geçti. Meğer yıllardır önünü kapattığınız yerden deniz görünüyormuş.',10,{energy:-8,mood:10}],
 ['Hafta sonu ikinci el eşya bak','Mahalledeki bir eskicide tam aradığınız lambayı buldunuz. Artık pazar kahvelerini o köşede içiyorsunuz.',14,{money:-950,mood:9}],
 ['Önce bir bütçe çıkar','Masrafları yazarken aylardır kullanmadığınız üç abonelik buldunuz. Bir sonraki pazar için para ayırdınız.',4,{skill:4}]]]
]
function senders(type){
 return g.rel.map((_,j)=>j).filter(j=>{
  if(!alive(j)||j===3&&!flag('ada')||j===4&&(g.child<0||personAge(4)<9))return false
  if(type==='family')return j===0||j===5
  if(type==='child')return j===4&&personAge(4)<=17
  if(type==='partner')return j===g.partner
  if(type==='court')return g.partner<0&&peer60(j)&&visits60(j).length>0&&!dateLock60(j)
  if(type==='couple')return !g.married&&j===g.partner
  if(type==='married')return g.married&&j===g.partner
  if(type==='distant')return g.rel[j]<35&&j!==4
  return j!==g.partner&&(j===1||j===2||j===3||j>=6&&g.rel[j]>=40)
 })
}
function contactRoll(){
 const elapsed=g.turn-g.lastCall
 if(g.turn<4||elapsed<2||elapsed<5&&Math.random()>.38)return ''
 const possible=phoneScenes.flatMap(([type],k)=>senders(type).length?[k]:[])
 const pool=possible.filter(k=>!g.calls.includes(k))
 const scene=pick(pool.length?pool:possible.filter(k=>k!==g.calls.at(-1)))
 if(scene==null)return ''
 const people=senders(phoneScenes[scene][0]),other=people.filter(j=>j!==g.lastCaller)
 const person=pick(other.length?other:people)
 g.lastCaller=person;g.lastCall=g.turn;g.calls=[...g.calls,scene].slice(-4)
 return 'contact:'+person+':'+scene
}
function contactStory(key){
 const [,j,k]=key.split(':').map(Number),scene=phoneScenes[k]
 if(!scene||!senders(scene[0]).includes(j))return null
 const [type,channel,title,text,rows]=scene
 const choices=rows.map(([label,msg,bond,e],index)=>{
  if(type==='court'&&index===0)return {label:'Buluş · '+(visits60(j).length+1)+'/3',msg,e:{['rel'+j]:bond,...e,energy:-socialEnergy60()},f:()=>rememberDate60(j,0)}
  return {label,msg,e:bond?{['rel'+j]:bond,...e}:e,f:()=>used('met'+j)}
 })
 return {channel:channel==='Arıyor'?names[j]+' arıyor':'Yeni mesaj · '+names[j],title:names[j]+' · '+title,person:j,text,choices}
}
