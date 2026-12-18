// Each chapter keeps its own branch, activity count and ending. Older saves start at the current age band.
const years57=[40,54,68]
const paths57=[
 ['İlk ustam','work','Vardiya tamamla','Atölyede ders ver',
 'İlk derse tek bir kişi geldi. Adı Can. Defterinin kapağına şimdiden “Usta” yazmış.',
 'Can ilk siparişini yanlış ölçmüş. Teslime bir gece kaldı.',
 ['Birlikte baştan yap','Sabah ikiniz de talaş içindeydiniz. Can hatalı parçayı çöpe atmadı.','Can o parçayı çerçevelemiş. Yeni atölyesinin girişinde “İlk ders” yazıyor.'],
 ['Müşteriyle konuşsun','Can ertesi gün geri geldi. Müşteri ona bir hafta daha vermiş.','İlk müşterisi bu kez oğlunu Can’ın yanına çırak vermek istiyor.'],
 ['Çıraklara yer aç','Can her yıl bir kişiye ücretsiz ders vermeye başladı. İlk sırayı sana ayırdı.'],
 ['Birlikte üret','Usta ve çırak, ilk ortak işinizin altına isimlerinizi yan yana kazıdınız.']],
 ['Şehrin sesleri','city','Semt değiştir','Sokak seslerini kaydet',
 'İlk kayıtta üç vapur düdüğü var. Aralarında biri adını sesleniyor.',
 'Bir sahaf kayıttaki sesi tanıdı. Eski bir sokak satıcısının elinde aynı günü kaydettiği bir kaset var.',
 ['Kasetleri karşılaştır','İki kayıtta da aynı cam kırılıyor. Sesleri üst üste getirdin.','İki kaldırımdan kaydettiğiniz o gün, kulaklıkta sokağın tam ortasında canlanıyor.'],
 ['Satıcıyı mikrofon başına al','Meğer seninle aynı adı taşıyan oğlunu çağırmış. Oğlu şimdi ses mühendisi.','Babasıyla kaydettiğin hikâyeleri oğlu bir gece boyunca temizlemiş.'],
 ['Vapurda dinlet','İlk seferde kimse inmedi. Kaptan son kaydı bir daha çaldı.'],
 ['Kaydı mahalleye bırak','Eski dükkânların kapısına seslerini dinleyebileceğin küçük levhalar astınız.']],
 ['Bir tabak daha','cafe','Bir yakınınla görüş','Tarif topla',
 'İlk tarifte ölçü yok. Sadece “Sofraya kim geldiyse o kadar” yazıyor.',
 'Komşular aynı böreğin iki ayrı tarifini getirdi. İkisi de “Anneannemin tarifi!” diyor.',
 ['İkisini de pişir','Fırında kokular birbirine karıştı. Biri tatlı, diğeri tuzlu çıktı.','İki börek aynı tepside yıllık sokak sofrasının simgesi oldu.'],
 ['Aile fotoğraflarına bak','İki albümde de aynı mutfak var. Anneanneler yıllarca yan yana çalışmış.','Torunlar eski mutfağın tabelasını buldu. Bir harfi eksik.'],
 ['Sokak sofrası kur','İlk tabakları çocuklar taşıdı. Boşalan tepside bir sonraki buluşmanın tarihi yazıyordu.'],
 ['Tarifleri bastır','Kitaptaki son sayfayı boş bıraktınız. İlk okur oraya kendi annesinin tarifini ekledi.']],
 ['Tamir masası','skill','Mini oyun oyna','Mahallede tamir yap',
 'İlk müşteri, çalışmayan bir oyuncak trenle geldi. Parasını bir avuç misketle ödedi.',
 'Lokomotifin içinde küçücük bir kâğıt var. Üzerinde bir istasyon çizimi.',
 ['İstasyonu maket yap','Çocuklar karton kutulardan peronları yaptı. Bir tek tabelası eksik.','Maket büyüdü. Bütün mahallenin çocukları sokaklarını raya bağlamış.'],
 ['Çizeni bul','Eski makinist çizgileri görünce treni eline aldı. İlk oyuncağını torununa vermiş.','Makinist kendi elleriyle yaptığı minik bir vagonla geri geldi.'],
 ['Çocuklara devret','Masayı devrettiğin ilk gün kapına tamir edilmiş eski bir zil bıraktılar.'],
 ['Gezici atölye kur','İlk durakta oyuncak trenin sahibi seni bekliyordu. Bu kez elinde bir alet çantası vardı.']],
 ['Kıyı yolu','park','Uzun yürüyüş yap','Kıyı rotasını çiz',
 'Sahilde her yüz adımda bir durup bankları işaretledin. Bazılarından deniz görünmüyor.',
 'Rotayı deneyen ilk grup yokuşta geri dönmüş. Aralarında bastonuyla senden hızlı yürüyen Leyla da var.',
 ['Düz bir yol ara','Leyla kapalı sandığın bir geçidi gösterdi. Öbür ucu doğrudan kıyıya açılıyor.','O kestirme artık mahallenin en çok kullanılan yolu.'],
 ['Mola yerleri kur','Esnaf dükkânların önüne tabure çıkardı. Biri çay demledi.','Her mola yerinde başka bir sohbet grubu oluştu.'],
 ['Bir sabah turu düzenle','Gün doğarken sizi bekleyen kalabalığa baktın. En önde yine Leyla vardı.'],
 ['Haritayı dağıt','Otobüs durağında kendi çizdiğin haritayı katlayıp cebine koyan birini gördün.']],
 ['Yarın açılacak','journal','Bir yakınınla görüş','Bir mektup yaz',
 'İlk zarfı kapatırken çocukken ezberlediğin ev telefonunu hatırladın.',
 'Eski bir mektup geri döndü. Alıcı taşınmış, yeni kiracı zarfa küçük bir not eklemiş.',
 ['Kiracıya cevap yaz','Birbirinizi görmeden aynı evin iki farklı zamanını anlattınız.','Kiracı evin duvarında çocukken çizdiğin boy çizgilerini bulmuş.'],
 ['Eski adresi ziyaret et','Sokak değişmiş. Kapıdaki mermer basamakta aynı çatlak duruyor.','Apartman yenilenirken komşular o basamağın bir parçasını senin için ayırmış.'],
 ['Zarfları şimdi aç','Okurken en çok kendine verdiğin küçük sözlere güldün. Birini o akşam tuttun.'],
 ['Bir sonraki kuşağa bırak','Kutunun anahtarını teslim ettin. Eve döndüğünde kapının altında sana yazılmış ilk mektup vardı.']]
]
function record57(j){
 const a=g.chapters57?.[j]
 return a&&[2*j,2*j+1].includes(a.id)&&[0,1,2,3,4].includes(a.n)?a:null
}
function chapterReady57(j){
 const a=record57(j)
 if(!a)return age()>=years57[j]&&(j===2||age()<years57[j+1])?0:-1
 if(a.end!=null)return -1
 const step=a.mid==null?1:2
 return a.n>=step*2&&age()>=years57[j]+4*step?step:-1
}
function nextChapter57(){
 if(age()<40)return ''
 for(let j=0;j<3;j++){
  const step=chapterReady57(j)
  if(step>=0)return 'life57:'+j+':'+step
 }
 if(age()>=82&&!flag('echo57')&&years57.some((_,j)=>record57(j)?.end!=null))return 'life57:echo'
 return ''
}
function chapterEvent57(key){
 const make=(title,text,icon,choices)=>({title,text,icon,choices,channel:'Hayat hedefi'})
 if(key==='life57:echo'){
  const a=years57.map((_,j)=>record57(j)).find(v=>v?.end!=null)
  if(!a)return null
  const first=paths57[a.id]
  return make('Senden sonra','“'+first[0]+'” için yıllar önce verdiğin kararı hatırlıyor musun? '+first[8+a.end][1]+' Şimdi seni anlatan bir belgesel çekiliyor.','journal',[
   {label:'Kamera karşısına geç',msg:'İlk soruda ismini bile unuttun. Sonra ışıkları kıstılar, bütün gece konuştun.',e:{mood:10},f:()=>mark('echo57')},
   {label:'Sözü onlara bırak',msg:'Filmin sonunda hiç tanımadığın biri, onun hayatını nasıl değiştirdiğini anlattı.',e:{rel1:8,mood:6},f:()=>mark('echo57')}])
 }
 const [,index,stage]=key.split(':'),j=Number(index),step=Number(stage)
 if(![0,1,2].includes(j)||step<0||chapterReady57(j)!==step)return null
 const a=record57(j)
 if(!step){
  const context=[g.job>=0?jobTitle()+' olarak çalışıyorsun. Mahalledeki boş atölyeyi akşamları nasıl kullanırsın?':'Mahallede boş bir atölye var. Sana da anahtar verdiler.',(g.married?names[g.partner]:'Komşuların')+' eski pazar yerini yeniden canlandırmak istiyor.',g.retired?'Emeklilikte kendine ayırdığın bir sabah, masada boş bir defter buldun.':'Yeni bir defterin ilk sayfasına bugünün tarihini attın.'][j]
  return make(['İkinci perde','Eski pazar yeri','Kendine bir söz'][j],context,['work','cafe','journal'][j],[0,1].map(k=>{
   const id=j*2+k,d=paths57[id]
   return {label:['Bir çırak yetiştir','İstanbul’u kaydet','Tarifleri derle','Tamir masası aç','Bir yürüyüş rotası çiz','Geleceğe mektuplar yaz'][id],msg:d[4]+' Hedefin Profil’de.',e:{mood:3},f:()=>{
    if(!Array.isArray(g.chapters57))g.chapters57=[]
    g.chapters57[j]={id,n:0,started:g.turn}
   }}
  }))
 }
 const d=paths57[a.id]
 return make(d[0],step===1?d[5]:d[6+a.mid][2],d[1],[0,1].map(k=>{
  const [label,msg]=d[step===1?6+k:8+k]
  return {label,msg,e:step===1?(k?{rel1:5}:{skill:4}):(k?{mood:8,skill:5}:{mood:6,rel1:10}),f:()=>{if(step===1)a.mid=k;else a.end=k}}
 }))
}
function chapterMet57(a){
 return once('chapter57:'+a.id)||[once('shift'),once('travel57'),g.used.some(x=>/^met\d+$/.test(x)),g.used.some(x=>/^game\d+$/.test(x)),once('act:Uzun yürüyüş')||once('game3'),g.used.some(x=>/^met\d+$/.test(x))][a.id]
}
function chapterSeason57(notes){
 if(!Array.isArray(g.chapters57))return
 years57.forEach((_,j)=>{
  const a=record57(j)
  if(!a||a.n>=(a.mid==null?2:4)||!chapterMet57(a))return
  a.n++;notes.push(paths57[a.id][0]+' · '+a.n+'/4')
 })
}
function chapterMedals57(){
 const done=years57.map((_,j)=>record57(j)).filter(a=>a?.end!=null)
 return done.length?pair('Tamamlanan hayat hedefi',done.length+'/3'):''
}
function chapterPanel57(){
 if(!Array.isArray(g.chapters57))return ''
 const rows=years57.map((start,j)=>{
  const a=record57(j)
  if(!a)return ''
  const d=paths57[a.id],done=a.end!=null,wait=a.n>=(a.mid==null?2:4),ready=chapterMet57(a)
  const due=start+(a.mid==null?4:8)
  const title=done?'✓ '+d[0]:d[0]
  const desc=done?d[8+a.end][0]:wait?(age()>=due?'Haber bekleniyor':due+' yaşında devam edecek'):ready?'Bu mevsim tamam':d[2]
  return fold(d[1],title,'',done?'<b>'+desc+'</b><p>'+d[8+a.end][1]+'</p>':pair(desc,a.n+' / 4')+bar(25*a.n,'#0d8079')+(wait||ready?'':option(d[1],d[3],'−12 enerji · +1 adım',()=>detail(d[3],pair('Hedef',d[0])+spend(12),need(12),()=>{
   if(record57(j)!==a||chapterMet57(a)||need(12)||a.n>=(a.mid==null?2:4))return
   used('chapter57:'+a.id)
   result(d[0],['Ders için yeni bir örnek hazırladın.','Sokağın seslerini arşive ekledin.','Yeni bir tarif buldun.','Bir eşyayı daha kurtardın.','Rotaya bir durak ekledin.','Bir zarf daha kapattın.'][a.id]+' · '+(a.n+1)+'/4',{energy:-12,mood:2},8,0,()=>character(0),'Profile dön')
  },'Başla'),need(12),'inspect')),'chapter57')
 }).join('')
 return rows?fold('star','Hayat hedeflerin','',rows):''
}
