// Relationship IDs are stable save indexes. An outing counts on its own date, never from a score change.
function bondBadge60(j){
 return '<span class="bondBadge60" aria-label="Yakınlık '+g.rel[j]+'">'+i('heart',15)+'<b>'+g.rel[j]+'</b></span>'
}
const socialEnergy60=()=>5+strain55(0,5)
const peer60=j=>Number.isInteger(j)&&(j>=1&&j<=2||j===3&&flag('ada')||j>=6&&j<g.rel.length)
function visits60(j){
 const raw=g.court60?.[j]
 if(!Array.isArray(raw))return []
 const visits=[]
 for(const row of raw){
  if(!Array.isArray(row)||!Number.isInteger(row[0])||row[0]<0||row[0]>g.turn||row[0]<=(visits.at(-1)?.[0]??-1)||!Number.isInteger(row[1])||!datePlaces60[row[1]])continue
  visits.push([row[0],row[1]])
  if(visits.length===3)break
 }
 return visits
}
function forgetCourt60(j){
 if(g.court60)delete g.court60[j]
 // A couple's unfinished plan ends with the relationship. Completed memories stay.
 for(const [n,plan] of jointPlans60.entries()){
  const part=g.shared60?.[n]
  if(plan.couple&&part?.j===j&&part.step<3)delete g.shared60[n]
 }
}
function dateLock60(j){
 if(!peer60(j)||g.partner>=0)return 'Buluşma uygun değil.'
 const wait=courtPause61(j)
 if(wait)return wait
 const dates=visits60(j)
 if(dates.length===3)return 'Üç buluşma tamam.'
 return dates.at(-1)?.[0]===g.turn?'Yeni mevsimi bekle.':''
}
function rememberDate60(j,n){
 if(dateLock60(j)||!datePlaces60[n])return false
 const dates=visits60(j)
 if(!g.court60||typeof g.court60!=='object'||Array.isArray(g.court60))g.court60={}
 g.court60[j]=[...dates,[g.turn,n]]
 bondWrite61(j,{last:'dateYes',declines:0,pause:0})
 used('met'+j)
 return true
}
function confessionLock60(j){
 if(!peer60(j)||g.partner>=0)return 'İlişki için uygun değil.'
 const wait=courtPause61(j)
 if(wait)return wait
 if(visits60(j).length<3)return '3 ayrı mevsim · 65 yakınlık'
 if(g.rel[j]<65)return '65 yakınlık gerekli.'
 return need(socialEnergy60())
}
const datePlaces60=[
 ['cafe','Çay bahçesi',0,0,9,{mood:8},'Çaylar soğudu. İkiniz de anlattığınız hikâyeyi bitirmek istemediniz.','tarihli bir şeker paketi'],
 ['sea','Vapur turu',3,260,12,{heart:3,mood:6},'En üst kata çıkıp martılara isim taktınız. İçlerinden biri dönüşte de peşinizdeydi.','bir vapur bileti'],
 ['skill','Sahaf gezisi',2,400,10,{skill:4},'Aynı kitabı iki farklı adla okumuşsunuz. Kapakları yan yana koyup fotoğraf çektiniz.','bir roman ayracı'],
 ['park','Sahil yürüyüşü',4,0,9,{heart:5},'Sahil bittiğinde dönmek yerine yan sokaklara saptınız. Birlikte kaybolmak iyi geldi.','kurutulmuş bir yaprak'],
 ['journal','Açık hava sineması',2,800,13,{mood:12},'Yağmur bastırınca perde kapandı. Bir saçağın altında filmin sonunu kendiniz yazdınız.','iki sinema bileti'],
 ['gamepad-2','Tavla turnuvası',1,160,10,{skill:2,mood:6},'Kaybeden çayları ödeyecekti. Üçüncü beraberlikte garson çayları ikram etti.','bir çift zar'],
 ['city','Çatıdan gün batımı',3,0,10,{mood:10},'Şehrin ışıkları tek tek yanarken ikiniz de telefonunuzu cebinizde bıraktınız.','gün batımının bir resmi'],
 ['cafe','Esnaf lokantası',1,950,14,{mood:10,heart:2},'Usta ikinize de ayrı tatlı önerdi. Sonunda tabakları değiş tokuş ettiniz.','lokantadan bir peçete'],
 ['flower','Fidan dikimi',5,350,12,{heart:4,skill:3},'Fidanın yanına ufak bir işaret koydunuz. Bir gün buraya dönüp ne kadar büyüdüğüne bakacaksınız.','bir avuç tohum']
]
function courtship60(j){
 if(bondRead61(j).friends)return ''
 const count=visits60(j).length
 const lock=confessionLock60(j)
 const en=socialEnergy60()
 let rows=count<3?option('heart','Buluşma planla','<span class="steps60" role="img" aria-label="'+count+'/3 buluşma">'+[0,1,2].map(n=>'<span class="'+(n<count?'lit':'')+'"></span>').join('')+'</span>',()=>datePage60(j),dateLock60(j),'date60'):''
 rows+=option('sparkles','Hislerini açıkla',count===3?spend(en):'',()=>detail('Hislerini açıkla',pair('Buluşmalar','3/3')+pair('Yakınlık',g.rel[j]+' / 100')+spend(en),lock,()=>{
  if(confessionLock60(j)||!confess61(j))return
  const keepsake=datePlaces60[visits60(j)[0][1]][7]
  delete g.pair62
  g.partner=j;g.loyal=g.turn;used('met'+j)
  for(const k of Object.keys(g.court60))if(Number(k)!==j)delete g.court60[k]
  result('Artık birliktesiniz',names[j]+' gülümsedi. “İlk buluşmamızı hatırlıyor musun?” Masaya '+keepsake+' koydu. “O günden beri saklıyorum.”',{energy:-en,mood:18,['rel'+j]:8},15,1,()=>meet(j),'Birlikte plan yap')
 },'Söyle',()=>meet(j)),lock,'confess60')
 return rows
}
function datePage60(j){
 const visits=visits60(j),n=visits.length
 if(dateLock60(j))return meet(j)
 const title=['İlk buluşma','İkinci buluşma','Üçüncü buluşma'][n]
 const intro=names[j]+' · “'+bondProfile61(j).quote+'”'
 const preferred=bondProfile61(j).dates[n]
 const items=datePlaces60.slice(n*3,n*3+3).map(([icon,label,extra,cost,close,e,msg],idx)=>{
  const en=socialEnergy60()+extra,lock=need(en,cost)
  const delta={energy:-en,money:-cost,...e,['rel'+j]:close}
  const favorite=preferred===n*3+idx
  return option(icon,label,(favorite?'<b class="pick61">'+i('heart',13)+' Seviyor</b>':'')+spend(en,cost),()=>detail(label,'<div class="tags">'+impact(delta)+'</div>'+riskHint(-en)+'<small>Geri çevirirse yalnızca 2 enerji harcarsın.</small>',lock,()=>{
   if(need(en,cost)||dateLock60(j)||visits60(j).length!==n||!invite61(j,n*3+idx))return
   result(title+' · '+(n+1)+'/3',names[j]+' · '+msg,delta,12,1,()=>meet(j),names[j]+' ile planlar')
  },'Davet et',()=>datePage60(j)),lock,'dateChoice60')
 }).join('')
 modal(title,'<div class="personHero">'+personArt(j,48)+'<b>'+intro+'</b></div>'+items,()=>meet(j),'social60')
}
// A shared plan belongs to the pair who started it. Each milestone needs a new season.
const jointPlans60=[
 {title:'Sokak röportajları',icon:'people',min:50,skill:0,steps:[
  ['Menemen soğanlı mı olur?',7,0,'İlk “Soğansız!” cevabını alır almaz üst kattaki pencere açıldı. “Bir dakika evladım, o benim kocam!”'],
  ['Bir de eşine sor',9,0,'Teyze kameraya döndü. “Otuz senedir soğanlı yiyor. Kamerayı görünce mi damak tadı değişti?”'],
  ['Videoyu yayımla',10,0,'İlk yorum amcadan geldi. “Videoyu kaldırır mısınız? Üç haftadır kahvaltıyı ben hazırlıyorum.”']]},
 {title:'Şehrin renkleri',icon:'city',min:65,skill:2,steps:[
  ['Bir renk seç',6,0,'Kırmızıyı seçtiniz. İlk karede bir tramvay, ikincisinde pencereden sarkan bir yorgan var.'],
  ['Film banyosu',7,450,'Yanlışlıkla üst üste çektiğiniz iki karede, tramvayın içinde bir martı uçuyor.'],
  ['Sergi aç',9,1150,'Kafenin duvarı doldu. Martılı kareyi herkesin önüne astınız.']]},
 {title:'İki kişilik rota',icon:'sea',min:70,skill:3,couple:true,steps:[
  ['İlk iskeleden çık',8,260,'Bir yazı tura attınız. Yazı gelince ilk kalkan vapura bindiniz.'],
  ['Adada pedal çevir',11,650,'Yokuşu birlikte aşıp falezlerin üzerinde soluklandınız.'],
  ['Feneri bul',10,260,'Dönüşteki fenerin ışığı suya vurdu. Kıyının iki ucunu birlikte yürüdünüz.']]},
 {title:'Çatı bahçesi',icon:'flower',min:75,skill:4,couple:true,married:true,steps:[
  ['İzin iste',6,0,'Apartman toplantısına çizdiğiniz küçük bahçeyi götürdünüz. Komşular ilk saksıları verdi.'],
  ['Fideleri ek',9,750,'Biberler için en güneşli köşeyi seçtiniz. İkiniz de sabah ilk iş çatıya çıkıyorsunuz.'],
  ['Sofrayı kur',9,450,'Çatıdaki ilk kahvaltıda kendi yetiştirdiğiniz domatesleri paylaştınız.']]}
]
function plan60(k){
 const p=g.shared60?.[k]
 return p&&peer60(p.j)&&Number.isInteger(p.step)&&p.step>=1&&p.step<=3&&Number.isInteger(p.last)&&p.last>=0&&p.last<=g.turn?p:null
}
function jointLock60(j,k){
 const p=jointPlans60[k],part=plan60(k)
 if(!peer60(j)||!p||p.couple&&g.partner!==j||p.married&&!g.married)return 'İkiniz için uygun değil.'
 if(part?.step===3)return 'Tamamlandı.'
 if(part&&part.j!==j)return names[part.j]+' ile başladın.'
 if(g.rel[j]<p.min)return p.min+' yakınlık gerekli.'
 if(g.partner===j&&bondRead61(j).tension>=2)return 'Önce arayı düzeltin.'
 if(once('plan60')||part?.last===g.turn)return 'Yeni mevsimi bekle.'
 const [,en,cost]=p.steps[part?.step||0]
 return need(en+strain55(0,5),cost)
}
function jointLink60(j){
 const active=jointPlans60.map((p,k)=>[p,plan60(k)]).find(([,a])=>a&&a.j===j&&a.step<3)
 return option('star','Ortak hayaller',active?active[0].title+' · '+active[1].step+'/3':'',()=>jointPage60(j),'','joint60')
}
function jointPage60(j){
 const list=jointPlans60.map((p,k)=>{
  if(p.couple&&j!==g.partner||p.married&&!g.married)return ''
  const part=plan60(k),n=part?.step||0
  if(n===3)return '<div class="done60">'+i('circle-check',20)+'<div>'+p.title+(part.j===j?'':'<small>'+names[part.j]+'</small>')+'</div></div>'
  const [title,energy,cost,msg]=p.steps[n],en=energy+strain55(0,5),lock=jointLock60(j,k)
  const capped=g.abilities[p.skill]>=10||g.abilities.reduce((a,b)=>a+b,0)+g.points>=50
  const tip=capped?'+15 mutluluk':'+1 '+skills[p.skill]
  return option(p.icon,p.title,title+' · '+n+'/3',()=>detail(p.title,'<h3>'+title+'</h3>'+spend(en,cost)+pair('3 mevsim sonunda',tip)+
   '<small>Mevsimde bir adım.</small>',lock,()=>{
    if(jointLock60(j,k)||(plan60(k)?.step||0)!==n)return
    if(!g.shared60||typeof g.shared60!=='object'||Array.isArray(g.shared60))g.shared60={}
    g.shared60[k]={j,step:n+1,last:g.turn}
    used('met'+j);used('plan60')
    if(n===2&&!capped)g.abilities[p.skill]++
    result(p.title+' · '+(n+1)+'/3',names[j]+' · '+msg+(n===2?' '+tip+'.':''),{energy:-en,money:-cost,mood:5+(n===2&&capped?15:0),['rel'+j]:6},12,1,()=>meet(j),'Planlara dön')
   },n?'Devam et':'Birlikte başla',()=>jointPage60(j)),lock,'planChoice60')
 }).join('')
 modal('Ortak hayaller',list,()=>meet(j),'social60')
}
// Activity groups have separate seasonal limits. All costs are confirmed in a preview.
function outing60(j,plans,special=false){
 const key=(special?'gift60:':'visit60:')+j,title=special?(anniversary60()?'Yıl dönümünü kutla':'Özel bir gün planla'):'Birlikte vakit geçir'
 const en=socialEnergy60()
 const lock=once(key)?'Bu mevsim görüştünüz.':''
 const open=()=>modal(title,plans.map(([icon,name,extra,price,rel,e,msg])=>{
  const cost=en+extra,delta={energy:-cost,money:-price,...e,['rel'+j]:rel}
  const blocked=lock||need(cost,price)
  return option(icon,name,spend(cost,price),()=>detail(name,'<div class="tags">'+impact(delta)+'</div>'+riskHint(-cost),blocked,()=>{
   if(once(key)||need(cost,price))return
   used(key);used('met'+j)
   result(name,names[j]+' · '+msg,delta,10,1,()=>meet(j),'Geri dön')
  },'Başla',open),blocked,'outingChoice60')
 }).join(''),()=>meet(j),'social60')
 return option(special?'flower':'people',title,'',open,lock,'outing60')
}
function outingOptions60(j){
 const child=j===4,family=!j||j===5,partner=g.partner===j
 if(child&&personAge(j)<6)return [
  ['skill','Masal uydur',0,0,10,{mood:7},'Masaldaki ejderhanın aksırığı onu her gece yeniden güldürüyor.'],
  ['park','Parkta oyna',3,0,13,{heart:3},'Salıncağı ilk kez kendi kendine salladı.'],
  ['mood','Kukla tiyatrosu',1,400,15,{skill:2,mood:8},'Perde kapandı ama kuklaya veda etmek için iki kez geri döndünüz.']]
 if(child&&personAge(j)<18)return [
  ['skill','Ödevine yardım et',0,0,11,{skill:3},'Problemin en kısa çözümünü sana o gösterdi.'],
  ['park','Bisiklet turu',4,0,12,{heart:4},'Bu kez rotayı o çizdi. İlk molayı çocukluk parkında verdiniz.'],
  ['city','Müzede bir gün',2,500,16,{mood:9,skill:3},'Eve dönünce en sevdiği eserin küçük bir maketini yaptı.']]
 if(child||family)return [
  ['journal','Eski albümleri aç',0,0,12,{mood:7},'Eski bir karede aynı yüz ifadesini yakaladığınızı fark ettiniz.'],
  ['cafe','Birlikte yemek yap',2,300,14,{heart:4,mood:4},'Aile tarifindeki eksik ölçüyü bulmak iki denemenizi aldı.'],
  ['sea','Vapurda kahvaltı',3,700,16,{mood:11},'Simit alıp vapurun arka sırasına kuruldunuz. O gün telefonu hiç açmadınız.']]
 return [
  ['cafe',partner?'İçini dök':'Dertleş',0,0,g.rel[j]<35?17:12,{mood:8},g.rel[j]<35?'Uzun süredir ikinizin de kaçtığı konuyu açtın. Birbirinizi ilk kez sonuna kadar dinlediniz.':'Birikenleri anlattın. Bir bardak çay soğuyana kadar sessizce dinledi.'],
  ['park','Koşuya çık',4,0,8,{heart:5,mood:3},'Son yokuşu yürüdünüz. Aynı hızda koşamasanız da birlikte bitirdiniz.'],
  ['skill',partner?'Bilgi yarışması':'Yarışma gecesi',2,450,10,{skill:4,mood:6},'Son soruyu biriniz yarım hatırladı, diğeri tamamladı. Masanız alkışı kaptı.']]
}
const anniversary60=()=>g.turn>g.loyal&&(g.turn-g.loyal)%4===0
function partnerOptions60(j){
 const first=datePlaces60[visits60(j)[0]?.[1]]
 const memory=first?'İlk buluşmanızdan kalan hatırayı çıkardınız. '+first[1]+' deyince ikiniz de gülümsediniz.':'İlk uzun sohbetinizde duyduğunuz şarkıyı tekrar açtınız.'
 return [
 ['journal','İlk anıyı canlandır',3,0,anniversary60()?22:12,{mood:anniversary60()?16:8},memory],
 ['flower','Sürpriz konser',4,1500,18,{mood:14},'Bis için sahneye döndüklerinde sizin şarkınızı çaldılar.'],
 ['sea','Hafta sonu kaçamağı',6,3700,22,{heart:6,mood:18},'Küçük pansiyonun terasında sabaha kadar denizi dinlediniz.']]
}
function partnerInfo60(j){
 const at=turn=>seasons[calendarSeason59(g,turn)]+' '+calendarYear59(g,turn)
 const history=visits60(j).map(([turn,place])=>pair(datePlaces60[place][1],at(turn))).join('')
 const since=g.turn>g.loyal?' · '+(g.turn-g.loyal)*3+' ay':''
 return infoButton('İlişkiniz',bondDetails61(j)+history+pair('Birlikteliğiniz',at(g.loyal)+since)+(g.married?pair('Nikâh',at(g.spouseSince)):'')+
  '<p>Yıl dönümünüzde ilk anınızı canlandırmak iki kat mutluluk verir.</p><p>Mevsim sonunda yakınlık 18’in altına düşerse ayrılırsınız.</p>')
}
function meet(j){
 if(!alive(j)||j===4&&g.child<0||(!peer60(j)&&j!==4&&j!==0&&j!==5))return people()
 const en=socialEnergy60(),t=names[j],p=g.partner===j
 const tip=p?partnerInfo60(j):peer60(j)?infoButton('Tanıyalım',(g.rel[j]>=75&&j<6?pair('Bağınız','Yakın arkadaş'):'')+bondDetails61(j)):''
 let h='<div class="personHero">'+personArt(j,62)+'<div class="fill"><b>'+personAge(j)+' yaş</b><small>'+role(j)+'</small>'+(peer60(j)?bondTags61(j):'')+'</div>'+bondBadge60(j)+tip+'</div>'
 if(g.partner<0&&peer60(j))h+=courtship60(j)
 if(g.partner>=0&&peer60(j)&&!p)h+=affairLink62(j)
 if(p)h+=pairPanel62(j)
 if(p&&bondRead61(j).tension>=2&&!pairRead62().exposed)h+=reconcile61(j)
 if(p)h+=g.married?familyLink():proposal(j,en)
 if(p&&g.married&&g.child<0)h+=act('home','Aileni büyüt','Evlat edin · İlk 6 yıl payın '+tl(5500*playerShare())+'/ay, sonra '+tl(7500*playerShare())+'/ay.'+(g.childPlan>g.turn?' Eşin evrakları üstlendi.':''),g.childPlan>g.turn?0:en,10000,'Ailenize yeni bir üye katıldı.',{mood:25,rel4:70},()=>{used('met'+j);g.child=g.turn},childWait62(j)||(g.level<6?'Seviye 6 gerekli.':g.house<2?'Ayrı bir daireye taşın.':''))
 h+=outing60(j,outingOptions60(j))
 if(p)h+=outing60(j,partnerOptions60(j),true)
 if(peer60(j))h+=jointLink60(j)
 if(p)h+=btn('Yolları ayır',()=>modal('Emin misin?',btn('Ayrıl',()=>{if(g.partner!==j)return;separate61(j);result('Ayrılık',t+' ile ayrıldınız.',{mood:-16,['rel'+j]:-40},5,0)},'btn red'),()=>meet(j)),'btn light split60')
 modal(t,h,people,'social60')
}
