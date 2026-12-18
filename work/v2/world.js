const jobs=[
['Barista|Usta barista|Kafe müdürü|İşletmeci',23200,0,1,0,1,0,0,0,'','Kapanışta gelen kalabalık için makineleri hazırladın.'],
['Kurye|Kıdemli kurye|Dağıtım şefi|Bölge müdürü',24500,3,3,0,2,1,4,0,'bike','Trafiğe girmeden yeni bir teslimat yolu buldun.'],
['Grafiker|Tasarımcı|Sanat yönetmeni|Ajans ortağı',31400,2,4,48,4,3,7,2,'pc','Festival afişinin üçüncü taslağı onaylandı.'],
['Geliştirici|Yazılımcı|Teknik lider|Teknoloji müdürü',36600,1,5,68,6,5,1,3,'pc','Yeni sürümü teslim ettin ve ekip arkadaşına eğitim verdin.'],
['Araştırmacı|Öğretim üyesi|Doçent|Profesör',38800,4,5,80,8,5,1,4,'degree','Kütüphanede bulduğun eski belgeler makalene girdi.'],
['Tezgahtar|Reyon sorumlusu|Mağaza müdürü|Satış müdürü',22400,0,1,0,1,0,8,0,'','Stokları düzenledin ve eksik siparişleri tamamladın.'],
['Mutfak çırağı|Aşçı|Şef|Restoran sahibi',24800,4,3,35,2,1,5,0,'','Müşteriler yeni menüden ikinci kez sipariş verdi.'],
['Sahne asistanı|Müzisyen|Orkestra şefi|Sanat direktörü',26800,2,4,38,3,2,6,5,'','Genel provada grubu aynı tempoda buluşturdun.'],
['Spor eğitmeni|Antrenör|Başantrenör|Kulüp yöneticisi',27400,3,4,42,3,2,3,6,'shoes','Yeni koşu grubunun ilk antrenmanını yönettin.'],
['Balıkçı|Usta balıkçı|Tekne reisi|Kooperatif başkanı',25900,4,3,30,2,2,2,3,'rod','Ağları onardın ve sabah mezadını yönettin.'],
['Muhasebe elemanı|Muhasebeci|Finans uzmanı|Finans müdürü',29600,1,4,55,4,3,8,3,'course','Aylık hesaplarda küçük bir fazlalık bulup iade ettin.'],
['İç mimar|Proje sorumlusu|Baş mimar|Ofis ortağı',37900,2,5,70,7,5,7,3,'degree','Eski bir apartmanın iç avlusunu yeniden tasarladın.'],
['Öğretmen|Uzman öğretmen|Müdür yardımcısı|Okul müdürü',34100,0,5,65,6,4,1,3,'degree','Öğrencilerin ilk sergisini açtın.'],
['Lojistik uzmanı|Planlama şefi|Operasyon müdürü|Genel müdür',32500,1,5,60,5,5,4,2,'course','Depodaki sipariş sırasını değiştirip gecikmeleri azalttın.'],
['Etkinlik koordinatörü|Yapımcı|Festival direktörü|Ajans sahibi',31500,0,5,50,5,4,6,8,'network','Moda sahnesinde iki farklı grubu bir araya getirdin.'],
['Atölye çırağı|Kalfa|Usta|Atölye sahibi',20500,4,2,0,1,0,7,0,'','Mobilya fuarındaki ilk siparişini aldın.'],
['Set görevlisi|Kamera asistanı|Görüntü yönetmeni|Yönetmen',21000,2,3,30,2,0,6,0,'','Gün batmadan son sahneyi de çektin.'],
['Test uzmanı|Ürün analisti|Ürün müdürü|Girişim ortağı',27500,1,4,50,4,2,1,0,'pc','İlk müşterinin uzun süredir beklediği özelliği çıkardın.'],
['Gece resepsiyonisti|Vardiya amiri|Ön büro şefi|Konuk müdürü',32200,0,4,40,3,2,8,0,'','Gece gelen yolcuları odalarına yerleştirdin.'],
['Park görevlisi|Rota rehberi|Kıdemli rehber|Park sorumlusu',25800,3,2,0,1,0,3,0,'','Yağmur sonrası patikaları kontrol ettin.']
].map(([titles,salary,s,min,knowledge,level,work,game,score,req,story],id)=>({titles:titles.split('|'),pay:[salary,...[[27,35,49],[28,34,41],[39,58,89],[49,76,115],[46,60,78],[26,35,54],[30,50,82],[32,46,66],[34,42,65],[30,35,44],[36,54,88],[45,66,93],[39,45,56],[41,52,80],[39,56,79],[26,43,74],[27,44,70],[37,56,86],[34,37,40],[28,33,39]][id].map(n=>n*1000)],s,min,knowledge,level,work,game,score,req,story}))
const tariffs=[6900,9200,17300,4100,7200,13600]
const newState=()=>({gender:'',stampsStudy:0,tenure:0,miss:0,practiced:0,stamps:0,loyal:0,history:[],union:0,track:-1,seen:[],project:0,reserve:0})
function upgrade(s){
let obj=Object.assign(newState(),s);obj.stampsStudy=Number.isInteger(s.stampsStudy)?clamp(s.stampsStudy,8):Math.floor(s.study/4)*2
obj.appearance=cleanLook(s)
obj.gender=cleanGender68(s.gender)
obj.records=games.map((_,j)=>clamp(s.records[j]||0,100))
for(let key of ['tenure','miss','practiced','stamps','loyal','union','project','reserve','track'])if(!Number.isSafeInteger(obj[key]))obj[key]=newState()[key]
if(!jobs[obj.track])obj.track=-1
if(!Array.isArray(obj.seen))obj.seen=[]
obj.history=Array.isArray(obj.history)?obj.history.filter(x=>Array.isArray(x)&&typeof x[0]==='string'&&x.slice(1).every(Number.isSafeInteger)).slice(0,8):[]
obj.vehicle=motors[s.vehicle]&&Number.isInteger(s.vehicle)?s.vehicle:s.items.includes('bike')?0:-1;obj.purchased=Number.isInteger(s.purchased)?clamp(s.purchased,s.turn):s.turn;return cityState(ensureCircle(obj))}
function gross(j=g.job,r=g.rank){return j<0?0:jobs[j].pay[r]}
function takeHome(j=g.job,r=g.rank){return Math.round(gross(j,r)*.9*(enabled58('coach')?1.15:1))}
function income(j=g.job,r=g.rank){return g.pension+branchIncome()+takeHome(j,r)+(scholar55()?3000:0)}
function costs(j=g.job,r=g.rank,settled=false){
let active=j>=0,commuted=active&&(!settled||earnedPay()>0),home=g.house===0,familyAid=home&&!active&&!g.retired
return {'Mutfak ve temel ihtiyaçlar':(familyAid?1650:5300)-(g.married&&g.turn<g.thriftUntil?850:0),'Telefon ve kişisel bakım':familyAid?650:1750,'İş ve gündelik giderler':commuted?2700+r*1000:650,'Semtler arası ulaşım':commuted?commuting(j):0,'Konut ve faturalar':familyAid?0:housingFee(g.house,g.residence),'Eğitim':g.study?1150:0,'Aileye destek':g.bg===1&&!flag('aid')&&age()<50?2000:0,'Çocuk giderleri':g.child>=0&&g.turn-g.child<72?(g.turn-g.child<24?5500:7500)*playerShare():0,'Kedi bakımı':has('cat')?800:0,'Düzensiz alışveriş':strain55(1,1500),'Araç giderleri':vehicleCost(),'Ekipman bakımı':gearService('pc')+gearService('rod'),'Kredi taksiti':g.installment,'Borç faizi':g.money<0?Math.min(450,Math.ceil(-g.money*.006)):0}}
const expense=(j=g.job,r=g.rank)=>Object.values(costs(j,r)).reduce((a,b)=>a+b,0),net=(j=g.job,r=g.rank)=>3*(income(j,r)-expense(j,r))

function ledger(){return '<h3>Geçmiş mevsimler</h3>'+(g.history.length?g.history.map(([d,inc,exp])=>pair(esc(d),tl(inc-exp))).join(''):'<small>İlk mevsim bittiğinde gelir ve gider farkını burada göreceksin.</small>')}
const qualification={degree:'Üniversite diploması',course:'Meslek sertifikası',network:'İlk iki arkadaşından biriyle 75 yakınlık',bike:'Bisiklet, motosiklet veya araba',rod:'Olta',shoes:'Koşu ayakkabısı',pc:'Bilgisayar'}
const missing=j=>requirements(j).filter(t=>!t[1]),available=j=>!missing(j).length
function credit(){if(!g.study||once('lesson')||g.stampsStudy>=8)return false;used('lesson');g.stampsStudy++;return true}
function discover(silent=false){rememberLeads();let unlocked=[...acts.filter((v,j)=>!gameLock(j)),...jobs.filter((v,j)=>available(j)).map(v=>v.titles[0]),...(g.level>=2?['Atölyeler']:[]),...(g.level>=3?['Sertifika eğitimi','Bilgisayar']:[])];let additions=unlocked.filter(v=>!g.seen.includes(v));if(!silent&&g.seen.length&&additions.length){let notice=' Yeni açıldı · '+additions.join(', ')+'.';log(notice)}g.seen=[...new Set([...g.seen,...unlocked])]}
function onDuty(performance,played=false){
if(g.job>=0)mark(professionKey(g.job))
if(!once('shift')){g.earned=Math.max(g.earned,takeHome());used('shift');g.perf=clamp(g.perf+performance)}
if(played&&!once('played')){g.practiced++;used('played')}}
function seasonWork(notes){
if(g.job<0)return
if(once('shift')){g.worked++;g.tenure++;g.miss=0;notes.push('Kıdemine 3 ay eklendi.')}
else{g.perf=clamp(g.perf-18);notes.push("Çalışmadığın için bu işten maaş almadın.");g.miss++;notes.push('İşi aksattın. Uyarı '+g.miss+'/3.');if(g.miss===3){notes.push(jobTitle()+' pozisyonunu kaybettin.');g.rank=g.tenure=g.practiced=g.perf=g.miss=0;g.job=-1}}
if(age()===60)notes.push('Emeklilik hakkın açıldı.')}
function roadmap(){
 const [goal,what]=goals[g.goal]
 let t='<div class="panel col">'+pair(goal,g.goalDone?'✓ Tamamlandı':'100 DP')+'<small>'+what+'</small></div><div class="panel col">'+pair('Seviye '+g.level,g.xp+' / '+xpNeed()+' DP')+bar(100*g.xp/xpNeed(),'#098878')+pair('Meslek koşulları tamam',jobs.filter((_,k)=>available(k)).length+' / '+jobs.length)+pair('Açık etkinlikler',games.filter((_,k)=>!gameLock(k)).length+' / '+games.length)+'</div>'
t+=g.track>=0?option('work',jobs[g.track].titles[0],'',()=>jobDetail(g.track),'',available(g.track)?'notice66':''):option('work','Meslek hedefi seç','',()=>listJobs())
t+=option('star','Becerilerim','',()=>character(1),'',g.points?'notice66':'')+option('school','Kampüs','',campus)+marketLink()
modal('Gelişim',t )}
function extras(){
modal('Büyük planlar',
mapAct62('sea','Ada tatili','Sağlık +15 · Mutluluk +25 · Enerji +60',0,14500,'Birkaç günlüğüne iş telefonunu kapatıp ada yollarında yürüdün.',{heart:15,mood:25,energy:60},()=>used('holiday'),g.level<3?'Seviye 3 gerekli.':once('holiday')?'Bu mevsim tatile çıktın.':'')+
(flag('language')?'':mapAct62('journal','Yurt dışında dil eğitimi','İletişim +2 · Bilgi +15',15,59000,'Bir dönem farklı bir ülkede yaşadın. Artık yabancılarla konuşurken çok daha rahatsın.',{skill:15,mood:12},()=>{g.abilities[0]=Math.min(10,g.abilities[0]+2);mark('language')},flag('language')?'Programı tamamladın.':g.level<5?'Seviye 5 gerekli.':'')) ,shop)}
function improvements(){return act('skill','Sonara · Ev stüdyosu kur','Ritim ve renk başarılarında +8 mutluluk ve +4 bilgi',10,87500,'İlk kaydını yeni stüdyonda aldın. Duvarda hâlâ ilk afişin asılı.',{skill:6},()=>g.items.push('studio'),has('studio')?'Stüdyo hazır.':g.house<1?'Önce aile evinden ayrıl.':!has('pc')?'Bilgisayar gerekli.':'')+
act('home','Evi yenile','Her mevsim +10 enerji · +2 mutluluk',12,240000,'Daireni baştan yeniledin. Artık daha rahat dinleniyorsun.',{mood:22},()=>g.items.push('renovation'),has('renovation')?'Ev yenilendi.':g.house<3?'Kendi daireni satın al.':'')}
