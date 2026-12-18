// One decision per school year. The adult simulation retains the original calendar and turn IDs.
const schoolStages=['İlkokul','Ortaokul','Lise']
const schoolIcons=['people','skill','flower','park','trophy']
const childhoodLines=[
 'Mahalledeki çocuklar zile basıp seni çağırıyor.',
 'Eve yardım etmek için okul çıkışına kadar vaktin var.',
 'Öğretmenin sana bir kutu ikinci el kitap getirdi.',
 'Dükkânın önüne kendi yazdığın bir tabela asmak istiyorsun.',
 'Mahallede seni kollayan abla çantana bir defter koymuş.',
 'Sabah vapuru yanaşırken okul yolunu martılarla paylaşıyorsun.',
 'Okulun önündeki müzisyen, ritmi tutman için sana bir kaşık verdi.',
 'Sahafın rafında arka kapağına harita çizilmiş bir kitap buldun.',
 'Bu sene yine yeni bir sınıfta kimseyi tanımıyorsun.'
]
const streams=['Sosyal bilimler','Fen','Güzel sanatlar','Spor','Mesleki eğitim']
const schoolScenes=[
 ['İlk zil','Sıra arkadaşın {a} pencereden vapurları izliyor. Nasıl tanışacaksın?',
 [0,'Kendini tanıt','{a} rahatlayıp sana beslenmesindeki ikinci sandviçi uzattı. O günden sonra hep yan yana oturdunuz.'],
 [2,'Birlikte resim çizin','Sen bir vapur çizdin, {a} da güverteye ikinizi çizdi. İlk teneffüste resminize bir sürü martı eklediniz.'],
 [1,'Dışarıdaki vapurları say','{a} da saymaya başladı. Son vapurun düdüğüyle ders zili aynı anda çaldı.']],
 ['Okul çıkışı','{origin} Akşam olmadan ne yapacaksın?',
 [3,'Arka sokakları keşfet','Koşarak eve dönerken küçük bir avlu buldun. Bundan sonra buluşma noktanız orası.'],
 [4,'Yarın için hazırlık yap','Çantanı toplarken komşunun kaybolan anahtarını buldun. Sana kocaman bir teşekkür borçlu.'],
 [0,'{b} ile eve yürü','Yolu uzattıkça konu açıldı. {b} de kalabalıkta konuşmaya çekiniyormuş.']],
 ['Sınıf gazetesi','Sınıfın ilk gazetesi yarın çıkacak. Arka sayfa hâlâ boş.',
 [2,'Bir çizgi hikâye çiz','Kantindeki simitlere dadanan martı okulun maskotu oldu.'],
 [1,'Bir bilmece hazırla','Soruyu öğretmen bile çözemedi. Cevabı ertesi sayıya bıraktın.'],
 [0,'Okul görevlisiyle röportaj yap','Kapının önündeki çınarı onun diktiğini öğrendin. Teneffüste herkes ağaca koştu.']],
 ['Spor günü','Bayrak yarışında {a} son anda çekilmek istiyor. Tribünde bütün okul var.',
 [3,'Son etabı sen koş','Finişte tökezledin ama bayrağı bırakmadın. En gür alkış {a}’dan geldi.'],
 [4,'Birlikte son prova yap','Prova uzadı, yarış başladı. {a} bu kez hiç durmadan koştu.'],
 [0,'Tribünden destek topla','Sonuncu geldiniz. Yine de sınıf sizi okul kapısına kadar omuzlarında taşıdı.']],
 ['Yeni okul','{keepsake} Ortaokulun ilk haftası. Kulüpler bugün kayıt alıyor.',
 [1,'Bilim kulübüne katıl','Kartondan yaptığın köprü beş kitap taşıdı. Altıncıda sınıf kahkahaya boğuldu.'],
 [2,'Tiyatroya yazıl','İlk rolün rüzgâr sesi çıkarmaktı. Perde kapandığında herkes nasıl yaptığını soruyordu.'],
 [3,'Atletizm seçmelerine gir','Takıma yedekten girdin. Antrenör, son turdaki hızını unutmadı.']],
 ['Yanlış anlaşılma','{b} bir söylenti yüzünden öğle arasında tek başına oturuyor.',
 [0,'Yanına otur','İlk on dakika sessiz geçti. Sonra sana kimseye söylemediği bir hayalini anlattı.'],
 [1,'Söylentinin kaynağını bul','İki benzer isim karışmış. Sınıf grubunda durumu düzelttin.'],
 [4,'Sınıf toplantısında söz al','Sesin biraz titredi. Yine de toplantı bittiğinde üç kişi özür dilemek için sıraya girdi.']],
 ['Okul şenliği','{club} Müdür bahçeyi bir günlüğüne size bıraktı.',
 [2,'Açık hava sahnesi kur','Elektrikler gidince seyirciler telefonlarıyla sahneyi aydınlattı.'],
 [4,'Kermesin bütçesini yönet','Artan parayla kütüphaneye iki raf çizgi roman aldınız.'],
 [3,'Mahalle turnuvası düzenle','Veliler de takımlara katıldı. Final akşama kadar sürdü.']],
 ['Sınav haftası','Sınava bir hafta kaldı. Çalışma grubunuz dağıldı, masanda üç deneme var.',
 [1,'Hatalarını tek tek incele','Aynı tip soruda takıldığını fark ettin. Son denemede hepsini çözdün.'],
 [0,'{a} ile birbirinize anlatın','Bir konuyu öğretmenin, onu öğrenmenin en kolay yolu olduğunu keşfettin.'],
 [4,'Kendine bir program hazırla','İlk kez sınav sabahı alarmdan önce uyandın. Çantan dün geceden hazırdı.']],
 ['Lisede yol ayrımı','Rehber öğretmenin sana üç farklı alanın programını uzatıyor. Hangi alanda derinleşeceksin?',
 [1,'Fen · deney atölyesi','Dönem boyunca kullanacağın laboratuvarın ilk anahtarı sende.'],
 [0,'Sosyal bilimler · münazara','İlk tartışmada hiç katılmadığın bir fikri savunman gerekti.'],
 [4,'Mesleki eğitim · atölye','İlk kez ürettiğin bir şeyi bir başkasının kullandığını gördün.']],
 ['Derslerden sonra','{stream} dersleri yoğunlaştı. Hafta sonu için üç teklif var.',
 [3,'Okul takımında oyna','Yedek kulübesinden oyuna girip son sayıyı aldın.'],
 [2,'Kısa film ekibine katıl','Çektiğin bir dakikalık film okulun bütün katlarında gösterildi.'],
 [4,'Bir ustanın yanına git','İlk müşterinin siparişini zamanında yetiştirdin. Usta bir sonraki işi sana bıraktı.']],
 ['Son proje','{project} {a} ve {b} senden bir karar bekliyor.',
 [1,'Önce küçük bir deneme yap','Son gece karşınıza çıkacak bir hatayı şimdiden yakaladın.'],
 [2,'Cesur bir sunum hazırla','Jüriye ilk kez bir öğrenci projesinde bu kadar çok soru sordurdunuz.'],
 [0,'Ekibi bir araya getir','Söz almayan arkadaşının fikri sunumun en çok konuşulan kısmı oldu.']],
 ['Mezuniyet','{keepsake} {a} yıllığı uzatıyor. Altına gelecek için tek bir söz yazacaksın.',
 [4,'“İlk kazancımı biriktireceğim.”','Tören sonrası zarfını açmadan masanın çekmecesine koydun. İlk birikimin hazır.'],
 [0,'“Yollarımız yine kesişecek.”','Yıllığın arkasına ilk buluşmanızın tarihini yazdınız.'],
 [1,'“Öğrenmeyi bırakmayacağım.”','Öğretmenin sana kendi notlarıyla dolu bir defter bıraktı.']]
]
function youthAge(s){return s.school52?6+Math.min(11,s.school52.picks.length-(s.school52.result?1:0)):18+Math.floor(s.turn/4)}
function normalizeSchool(s){
 const pending=!!s.school52,b=s.school52||s.yearbook52
 if(!b)return
 const picks=[],bells=[]
 for(let j=0;j<12&&Array.isArray(b.picks)&&[0,1,2].includes(b.picks[j]);j++){
  picks.push(b.picks[j]);bells.push(b.bells?.[j]===1?1:0)
 }
 delete s.school52;delete s.yearbook52
 const campus=b.campus?restore53(b,picks.length-Number(!!b.result)):undefined
 if(!pending&&picks.length===12)s.yearbook52={picks,bells,campus}
 else if(pending&&!s.turn&&!s.dead&&s.event==='intro'+s.bg)s.school52={picks,bells,campus,result:(!!b.result&&!!picks.length)||picks.length===12,played:[0,1].includes(b.played)?b.played:null}
}
function schoolText(str,b){
 const keep=['{a} hâlâ ilk gün paylaştığınız sandviçi hatırlıyor.','{a} yıllar önce yaptığın kâğıt gemiyi geri getirdi.','Bir vapur düdüğü ikinize de ilk ders zilini hatırlattı.']
 return str.replaceAll('{origin}',childhoodLines[g.bg]).replaceAll('{keepsake}',keep[b.picks[0]]||'').replaceAll('{club}',['Bilim kulübünde öğrendiklerini kullanma zamanı.','Tiyatro ekibi sana güveniyor.','Atletizm takımın hazır.'][b.picks[4]]||'').replaceAll('{stream}',streams[schoolScenes[8][2+(b.picks[8]||0)][0]]).replaceAll('{project}',['Güneş enerjili teknenizi yarın yarıştıracaksınız.','Münazara finalinde ilçeni temsil edeceksin.','Atölyenin ilk büyük siparişi yarın teslim edilecek.'][b.picks[8]]||'').replaceAll('{a}',esc(names[1])).replaceAll('{b}',esc(names[2]))
}
function schoolTotals(b){
 const scores=skills.map(()=>0)
 b.picks.forEach((n,j)=>scores[schoolScenes[j][n+2][0]]++)
 const top=scores.indexOf(Math.max(...scores)),stars=b.bells.reduce((a,v)=>a+v,0)
 return {scores,top,stars}
}
function classChoice(n){
 const b=g.school52
 if(!b||b.result||b.picks.length>=12||![0,1,2].includes(n))return
 const j=b.picks.length,scene=schoolScenes[j],choice=scene[n+2]
 b.picks.push(n);b.bells.push(b.played||0);b.played=null;b.result=true
 g.log.unshift(['Okul · '+(2014+j),6+j,scene[0]+' · '+schoolText(choice[2],b)+' (+1 '+skills[choice[0]]+')'])
}
function schoolBonuses(b){
 const {scores,top,stars:past}=schoolTotals(b),stream=schoolScenes[8][2+b.picks[8]]?.[0]
 const stars=past+(b.played||0)
 const c=b.campus,academic=c?Math.floor(avg53(c)/22):0
 return {top,stream,skill:Math.min(14,academic+scores[1]+(b.picks[11]===2?3:0))+Math.floor(stars/2),money:(b.picks[11]===0?2500:0)+(c?.cash||0)+(g.study||g.growing54&&bg[g.bg].study?grant53(c):0),bond:Math.min(18,scores[0]*2+(b.picks[11]===1?6:0)),heart:Math.min(9,Math.floor((c?.fit||0)/2)+scores[3]*2),mood:Math.min(14,Math.floor((c?.joy||0)/2)+scores[2]*2+scores[4])}
}
function leaveSchool(){
 const b=g.school52
 if(!b||b.picks.length!==12)return
 const a=schoolBonuses(b)
 if(g.growing54){
  const path=bg[g.bg]
  Object.assign(g,{money:path.cash,study:path.study||0,items:[...(path.items||[])],flags:[...(path.flags||[])],skill:path.knowledge||35,archive:path.flags?.includes('album')?3:0})
  const {gift,flaw,abilities}=growth54(b)
  g.strong=gift;g.weak=flaw;g.abilities=abilities
 }
 g.yearbook52={picks:b.picks,bells:b.bells,campus:b.campus}
 if(b.campus)b.campus.bonds.forEach((v,j)=>g.rel[j+1]=clamp(g.rel[j+1]+Math.floor(v/2)))
 delete g.school52
 for(const j of [a.top,a.stream])g.abilities[j]=Math.min(10,g.abilities[j]+1)
 g.skill=clamp(g.skill+a.skill);g.money+=a.money;g.heart=clamp(g.heart+a.heart);g.mood=clamp(g.mood+a.mood)
 g.rel[1]=clamp(g.rel[1]+a.bond);g.rel[2]=clamp(g.rel[2]+Math.floor(a.bond/2))
 log(streams[a.stream]+' alanından mezun oldun. '+skills[a.top]+' en güçlü okul becerin oldu.')
}
function schoolBook(){
 const b=g.yearbook52
 if(!b)return ''
 const a=schoolBonuses(b)
 return fold('school','Okul yıllığım','',pair(streams[a.stream],skills[a.top])+pair('Yıldızlar · '+schoolTotals(b).stars,'+'+Math.floor(schoolTotals(b).stars/2)+' bilgi')+(b.campus?report53(b.campus):'')+schoolScenes.map(([title,...rest],j)=>pair((j+6)+' yaş · '+title,schoolText(rest[1+b.picks[j]][1],b))).join(''))
}
