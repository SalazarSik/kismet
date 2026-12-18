// 24 terms, followed by the entrance exam. Adult clock stays at zero.
const short53=[
 ['Selam ver','Birlikte resim çizin','Birlikte vapurları sayın'],['Keşfe çık','Çantanı hazırla','{b} ile yürü'],
 ['Çizgi roman','Bilmece','Röportaj'],['Sen koş','Prova yap','Tribünü coştur'],
 ['Bilim','Tiyatro','Atletizm'],['Yanına otur','Aslını öğren','Söz al'],
 ['Sahne','Kermes','Turnuva'],['Yanlışları incele','Birlikte çalış','Plan yap'],
 ['Fen','Sosyal','Meslek'],['Okul takımı','Kısa film','Çıraklık'],
 ['Deneme yap','Sunum hazırla','Ekibi topla'],['Biriktireceğim','Görüşeceğiz','Öğreneceğim']
]
const breaks53={
 1:['Kayıp kalem','{a} kalemini kaybetti.', ['Paylaş','Bir kalemle iki ayrı şehir çizdiniz.',2,0,1],['Birlikte ara','Kalem sıranın altına sıkışmış.',1,1,0]],
 3:['Takım seçimi','{b} yine en sona kaldı.', ['Takımına al','İkiniz de kaleciliğe talip oldunuz.',0,2,1],['Kura çek','İlk kez herkes aynı anda sahada.',1,1,1]],
 5:['Zorbalık','Üst sınıftakiler {b}’nin çantasını saklıyor.', ['Öğretmene anlat','Öğretmeniniz nöbet yerini değiştirdi.',1,1,1],['Birlikte rehberliğe git','{b} sonunda rahatça konuşabildi.',0,3,0],['Arkadaşlarını çağır','Çantayı buldunuz. Öğretmeniniz de olayı öğrendi.',2,1,0]],
 7:['Ayrı liseler','{a} başka bir okula gidebilir.', ['Forma değiştir','İkinizin de sırtında aynı numara var.',2,0,1],['Buluşma günü seç','Pazar sabahları artık sizin.',1,1,1]],
 9:['İlk hoşlanma','Yan sınıftan Ekin sana bir şarkı yolladı.', ['Simit yemeye çağır','İkiniz de son vapuru kaçırana kadar konuştunuz.',0,0,3],['Bir şarkı gönder','Teneffüste aynı şarkıyı mırıldandınız.',0,1,1],['Arkadaş kal','Ekin seni müzik grubuyla tanıştırdı.',2,1,0]],
 10:['Bahar şenliği','Ekin bilet kuyruğunda seni gördü.', ['Birlikte git','Konserden bir bilet, bir de bulanık fotoğraf kaldı.',0,0,2],['Grubu çağır','Tüm sınıf ön sırayı kapattı.',1,1,0]],
 11:['Son teneffüs','{b} yıllığına boş bir sayfa ayırmış.', ['Fotoğraf yapıştır','İlk günkü sıranız hâlâ pencere kenarında.',0,2,0],['Mektup yaz','Zarfı on yıl sonra açmaya söz verdiniz.',1,1,0]]
}
function restore53(b,y){
 const a=b.campus||{},num=(v,m)=>clamp(v|0,m),list=(v,m)=>Array.isArray(v)?v.slice(0,m):[]
 const t=num(a.t,1),acts=[...new Set(list(a.acts,2).filter(x=>Object.hasOwn(places53,x)))]
 const page=['map','quiz','marks','social','summer','habit','story','hunt'].includes(a.page)?a.page:'map'
 const exam=!!a.exam&&y===11,answers=list(a.answers,exam?8:3).map(x=>num(x,2))
 const memories=list(a.memories,12).map(v=>[0,1,2].includes(v)?v:null)
 // Remember only the units already earned on the old scale. A new pupil starts at zero.
 const prep=num(a.prep,40),legacyPrep61=num(a.legacyPrep61??prep,Math.min(15,prep))
 return {found:num(a.found,16),t,acts,answers,exam,memories,summer:[0,1].includes(a.summer)?a.summer:null,habits:Array.from({length:7},(_,j)=>num(a.habits?.[j],48)),feedback:!!a.feedback&&answers.length>0,page:page==='hunt'&&y>=4?'story':page==='habit'&&(!crossroads55[y]||memories[y]!=null)?'story':page==='summer'&&y!==10?'story':page==='social'&&!breaks53[y]?'map':page,
  grades:list(a.grades,24).map(x=>num(x,100)),cash:a.cash==null?80:num(a.cash,5000),bonds:[0,1].map(j=>num(a.bonds?.[j],30)),
  format60:!!a.format60||page!=='quiz',miss60:num(a.miss60,3),
  joy:num(a.joy,40),fit:num(a.fit,40),prep,legacyPrep61,score:num(a.score,500),friends:list(a.friends,12).map(x=>x==null?null:num(x,2))}
}
function year53(b){return b.picks.length-Number(b.result)}
function campusState(b){
 if(!b.campus)b.campus=restore53(b,year53(b))
 return b.campus
}
const places53={
 lesson:['Sınıf','skill',0],yard:['Bahçe','park',0],club:['Kulüp','people',0],food:['Kantin','cafe',30],book:['Kitapçı','journal',55],bell:['Hafıza','star',0]
}
function primary54(b){return g.growing54&&year53(b)<4}
function slots54(b){return primary54(b)?1:2}
function questions54(b){
 const c=campusState(b)
 if(c.exam)return 8
 // Finish a saved quiz with the same questions and bonus as when it began.
 if(!c.format60&&c.page==='quiz')return g.rhythm56?(primary54(b)?2:1):primary54(b)?1:3
 return primary54(b)?2:3
}
function gradeBonus60(c){
 return (c.acts.includes('lesson')?12:0)+(c.acts.includes('book')?(c.format60?18:8):0)
}
function eliminated60(c,j,right){
 return c.format60&&!c.exam&&!j&&c.acts.includes('food')?(right+1)%3:-1
}
function visit53(b,key,n=0){
 const c=campusState(b),item=places53[key],y=year53(b)
 if(!item||b.result||c.page!=='map'||c.acts.length>=slots54(b)||c.acts.includes(key)||c.cash<item[2]||key==='bell'&&b.played!=null)return false
 c.habits[Object.keys(places53).indexOf(key)]++;c.acts.push(key);c.cash-=item[2]
 if(key==='lesson'||key==='book')c.prep=clamp(c.prep+(key==='book'?2:1),40)
 if(key==='yard')c.fit=clamp(c.fit+1,40)
 if(key==='club'){
  const field=b.picks[4]
  if(field===0)c.prep=clamp(c.prep+1,40)
  if(field===1)c.joy=clamp(c.joy+1,40)
  if(field===2)c.fit=clamp(c.fit+1,40)
 }
 if(key==='club'||key==='food')c.bonds[n===1?1:0]=clamp(c.bonds[n===1?1:0]+(key==='food'?3:1),30)
 if(key==='food')c.joy=clamp(c.joy+2,40)
 if(key==='bell')b.played=Number(!!n)
 return true
}
function social53(b,n){
 const c=campusState(b),y=year53(b),pick=breaks53[y]?.[2+n]
 if(!pick||c.page!=='social')return
 c.friends[y]=n;c.joy=clamp(c.joy+pick[4],40)
 c.bonds=c.bonds.map((v,j)=>clamp(v+pick[2+j],30))
 g.log.unshift(['Okul · '+(2014+y),6+y,schoolText(pick[1],b)])
 if(primary54(b))c.page='story';else nextTerm53(c)
}
function nextTerm53(c){
 c.t=1;c.acts=[];c.page='map';c.cash+=80
}
function newYear53(b){
 if(!b.result||b.picks.length>=12)return
 b.result=false
 const c=campusState(b)
 c.found=0;c.miss60=0;c.t=0;c.acts=[];c.page='map';c.cash+=primary54(b)?160:80;c.exam=false;c.answers=[];c.feedback=false
}
function avg53(c){return Math.round(c.grades.reduce((s,n)=>s+n,0)/(c.grades.length||1))}
function grant53(c){return c?.score>=430?8500:c?.score>=350?4250:0}
function tuition53(){return 8500-grant53(g.yearbook52?.campus)}
function quiz53(b,exam=false){
 const c=campusState(b)
 if(b.result||(!exam&&c.page!=='map')||(exam&&(c.page!=='marks'||year53(b)!==11||!c.t||c.exam)))return
 if(!exam)c.habits[6]+=Math.max(0,slots54(b)-c.acts.length)
 c.page='quiz';c.exam=exam;c.answers=[];c.feedback=false;c.format60=true
}
function answer53(b,n){
 const c=campusState(b)
 if(c.page!=='quiz'||c.feedback||![0,1,2].includes(n))return
 c.answers.push(n);c.feedback=true
}
function continue53(b){
 const c=campusState(b),y=year53(b)
 if(c.page==='quiz'&&c.feedback){
  c.feedback=false
  if(c.answers.length<questions54(b))return
  const hits=c.answers.filter((n,j)=>question53(b,j).right===n).length
  if(c.exam)c.score=Math.min(500,40*hits+avg53(c)+prep55(c))
  else c.grades.push(mark56(b,hits))
  if(g.rhythm56&&primary54(b)){c.page='hunt';return}
  c.page=primary54(b)?(breaks53[y]?'social':'story'):'marks'
  if(g.rhythm56&&!c.exam&&!(y===11&&c.t))continue53(b)
 }else if(c.page==='marks'){
  if(!c.t){if(breaks53[y])c.page='social';else nextTerm53(c)}
  else if(y===11&&!c.exam)quiz53(b,true)
  else c.page=g.growing54&&crossroads55[y]&&c.memories[y]==null?'habit':g.growing54&&y===10&&c.summer===null?'summer':'story'
 }
}

// Each row supplies the correct answer first. Its position is stable across reloads.
const lessons53=[
 ['“Ak” ne demek?','Beyaz','Kara','Kırmızı'],['Hangi hayvan uçar?','Serçe','Kedi','Tavşan'],
 ['“Elma” kaç hece?','2','3','1'],['Bir hafta kaç gün?','7','5','10'],
 ['“Uzun”un zıttı?','Kısa','Geniş','İnce'],['Güneş nereden doğar?','Doğu','Batı','Kuzey'],
 ['“Kalem” hangi harfle biter?','M','K','E'],['Hangi şekil köşesiz?','Daire','Kare','Üçgen'],
 ['“Okul” ile eş anlamlı?','Mektep','Sınıf','Sıra'],['Su donunca ne olur?','Buz','Buhar','Yağmur'],
 ['Hangisi bir eylem?','Gülmek','Gül','Güzel'],['Yarım saat kaç dakika?','30','15','60'],
 ['“Hızlı” ile eş anlamlı?','Süratli','Neşeli','Yavaş'],['Hangisi yön gösterir?','Pusula','Cetvel','Terazi'],
 ['Hangisi özel isim?','Bursa','Şehir','İlçe'],['Dünyamızın uydusu?','Ay','Mars','Venüs'],
 ['“Gözlük” sözcüğünün kökü?','Göz','Gözlü','Gözlük'],['En büyük okyanus?','Büyük','Atlas','Hint'],
 ['Hangisi somut?','Taş','Özlem','Cesaret'],['Hangisi bir gezegen?','Venüs','Güneş','Ay'],
 ['“Geldi mi” sonuna ne gelir?','?','!','.'],['Kanı hangi organ pompalar?','Kalp','Mide','Karaciğer'],
 ['Hangisi bir bağlaç?','Ama','İletti','Dağ'],['Hangisi ısıyı iyi iletir?','Bakır','Tahta','Yün'],
 ['“Kuş gibi” hangi söz sanatı?','Benzetme','Abartma','Konuşturma'],['Suyun formülü?','H₂O','CO₂','O₂'],
 ['Hangisi çoğul?','Martılar','Sürü','Ordu'],['Işık en hızlı nerede yayılır?','Boşluk','Su','Cam'],
 ['Hangisi isim tamlaması?','Okul zili','Eski zil','Sarı zil'],['Ses nerede yayılmaz?','Boşluk','Su','Çelik'],
 ['Hangisi fiilimsi?','Gülen','Güldü','Güleriz'],['Kuvvet birimi?','Newton','Watt','Volt'],
 ['Hangisi bir edat?','Gibi','Fakat','Ve'],['Hücrede enerji üretimi?','Mitokondri','Ribozom','Koful'],
 ['Şiirde her satıra ne denir?','Dize','Kıta','Beyit'],['Atom numarasını ne belirler?','Proton sayısı','Nötron sayısı','Hacim'],
 ['“Bir asır bekledim!”','Abartma','Tezat','İntak'],['Hangi değer asidik?','pH 3','pH 7','pH 9'],
 ['“Deniz küstü” hangi sanat?','Kişileştirme','Tezat','Telmih'],['Elektrik akımının birimi?','Amper','Volt','Ohm'],
 ['“Tutunamayanlar”ın yazarı?','Oğuz Atay','Yaşar Kemal','Orhan Kemal'],['Işık yılı ne ölçer?','Mesafe','Süre','Hız'],
 ['Hangi yazım doğru?','Her şey','Herşey','Her Şeyler'],['Hangisi skaler büyüklük?','Sürat','Kuvvet','İvme'],
 ['“İnce Memed”in yazarı?','Yaşar Kemal','Aziz Nesin','Yusuf Atılgan'],['Canlıların ortak özelliği?','Hücresel yapı','Fotosentez','Akciğer'],
 ['“Sessiz Gemi”nin şairi?','Yahya Kemal','Orhan Veli','Tevfik Fikret'],['Hızın zamana göre değişimi?','İvme','Enerji','Güç']
]
const finals53=[
 ['3x − 7 = 20 ise x kaçtır?','9','8','7'],['“Birçok” nasıl yazılır?','Bitişik','Ayrı','Tireyle'],
 ['Bir zarın çift gelme olasılığı?','1/2','1/3','1/6'],['Hangi organelde protein üretilir?','Ribozom','Koful','Lizozom'],
 ['2, 6, 12, 20, …','30','28','32'],['Hangisi anı türüdür?','Çankaya','Çalıkuşu','Eylül'],
 ['Dik kenarlar 6 ve 8. Hipotenüs?','10','12','14'],['Hangisi bir soy gaz?','Neon','Azot','Klor']
]
function question53(b,j){
 const c=campusState(b),y=year53(b),t=2*y+c.t
 if(g.rhythm56)j=slot56(b,j)
 let data,subject
 if(c.exam){data=finals53[j];subject='Üniversite sınavı'}
 else if(!g.rhythm56&&!c.format60&&primary54(b)&&y%2){data=lessons53[t*2+y%3];subject=y===1?'Hayat bilgisi':'Türkçe'}
 else if(j){data=lessons53[t*2+j-1];subject=j===1?'Türkçe':y<3?'Hayat bilgisi':'Fen ve çevre'}
 else{
  const a=2+(t*5+g.bg)%9,d=2+(t*3+(g.growing54?g.bg:g.strong))%7
  const [q,v]=y<2?[a+' + '+d,a+d]:y<4?[a+' × '+d,a*d]:y<6?[(a*d)+' ÷ '+d,a]:y<8?[a+' + 3 × '+d,a+3*d]:y<10?['2x + '+d+' = '+(2*a+d)+' ise x kaçtır?',a]:[a+'² − '+d,a*a-d]
  data=[q,String(v),String(v+2),String(v-1)];subject='Matematik'
 }
 const [text,...options]=data
 // Preserve the answer order for equations already in progress in 5.3.
 const width=text.length-(!g.growing54&&!c.exam&&text.endsWith('ise x kaçtır?')?6:0)
 const right=((g.bg+3)*17+(g.growing54?g.bg:g.strong)*7+t*13+[7,11,19,23,31,43,59,61][j]+width*5)%3
 options.splice(right,0,options.shift())
 return {text,options,right,subject}
}
function report53(c){
 return (c.memories||[]).map((n,y)=>n!=null&&crossroads55[y]?pair(crossroads55[y][0],crossroads55[y][n+2][1]):'').join('')+pair('Ortalama',avg53(c)+'/100')+pair('Üniversite sınavı',c.score+'/500')+pair('Burs',tl(grant53(c)))+
 c.friends.map((n,j)=>breaks53[j]?.[n+2]&&n!=null?pair(breaks53[j][0],breaks53[j][n+2][1]):'').join('')
}
