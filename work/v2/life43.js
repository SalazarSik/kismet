// Fictional sentences. Rates are conditional on being caught.
const custodyOdds=[8,14,21,28]
function sentenceTerm(j,record=g.convictions){
 return Math.min(2*(j+1),j+1+record)
}
function verdict(j,roll=Math.random()){
 return roll*100<custodyOdds[j]?sentenceTerm(j):0
}
function convict(j,title,quarters,fine,seized){
 g.locked=quarters;g.convictions++;g.event='custody'
 g.caseInfo={j,fine,seized}
 adjust({money:-fine-seized,energy:-18,mood:-10-j*3})
 log(title+' · '+quarters+' mevsim hapis. Para cezası '+tl(fine)+(seized?' · El konulan '+tl(seized):'')+'.')
 commit();reply()
}
function sentencePage(){
 const {j,fine,seized}=g.caseInfo
 const offense=['Şüpheli teslimat','Kaçak madde ağı','Silah kaçakçılığı','Çete hesaplaşması'][j]
 modal('Mahkeme kararı','<div class="cafeStrip"><small>'+offense+'</small><strong>'+g.locked+' mevsim hapis</strong><small>'+g.locked*3+' ay · '+date()+'</small></div>'+
 pair('Hapisle sonuçlanan mahkûmiyet',g.convictions+'. kez')+pair('Para cezası','−'+tl(fine))+(seized?pair('El konulan nakit','−'+tl(seized)):'')+
 '<p>Bu süre boyunca etkinlik yapamazsın. Yaşın ilerler, işe gitmediğin mevsimler devamsızlık sayılır. Giderlerin, şubelerin ve ilişkilerin işlemeye devam eder.</p>'+
 btn('Cezayı çek · '+g.locked*3+' ay',serveTime,'btn wide'),null,'eventSheet')
}
function serveTime(){
 if(!g.locked||g.dead||g.event!=='custody')return
 const t=g.turn,start=g.money-debtTotal(),oldJob=g.job,oldPartner=g.partner,oldHouse=g.house,lost=g.closedCafes
 while(g.locked&&!g.dead)advance()
 if(g.dead)return
 const elapsed=g.turn-t
 const diff=g.money-debtTotal()-start
 const lines=[elapsed+' mevsim ('+elapsed*3+' ay) cezaevinde geçti.',
 oldJob>=0&&g.job<0?'Devamsızlık yüzünden işini kaybettin.':'',
 oldPartner>=0&&g.partner!==oldPartner?'İlişkin sona erdi.':'',
 oldHouse!==g.house?'Aile evine döndün.':'',lost<g.closedCafes?(g.closedCafes-lost)+' şuben kapandı.':''].filter(Boolean)
 log('Tahliye · '+lines.join(' ')+' Borç sonrası nakit farkı '+tl(diff)+'.')
 commit()
 modal('Tahliye','<div class="cafeStrip"><strong>'+age()+' yaşındasın</strong><small>'+date()+'</small></div><p>'+lines.join(' ')+'</p>'+pair('Borç sonrası nakit farkı',tl(diff))+pair('Sağlık',g.heart+'/100')+btn('Hayata dön',closePage,'btn wide'),null,'eventSheet')
}
// Employment affects the household only while married. A partner's wages are not player cash.
const partnerRoles=['İş arıyor','Yarı zamanlı','Tam zamanlı','Emekli','Çalışmaya ara verdi']
const partnerPercent=(rent=true,status=g.spouseWork)=>!g.married?0:([0,25,50,35,0][status]||0)*(rent?1:.52)
const playerShare=(rent=true)=>1-partnerPercent(rent)/100
const spouseStatus=()=>partnerRoles[g.spouseWork]+' · kira ve çocuk giderlerine katkı %'+partnerPercent()
function startHousehold(){
 const r=Math.random()
 g.spouseWork=r<.19?0:r<.4?1:2
 g.spouseSince=g.turn;g.reviewAt=g.turn+4;g.talkUntil=g.childPlan=g.thriftUntil=0
}
function changeWork(work,delay=4){
 g.spouseWork=work;g.reviewAt=g.turn+delay
}
function spouseQuarter(notes){
 if(!g.married){g.talkUntil=g.childPlan=g.thriftUntil=0;return}
 const was=g.spouseWork
 if(was===3)return
 if(personAge(g.partner)>=65&&g.turn>=g.reviewAt&&[1,2].includes(was))changeWork(3)
 else if(g.turn>=g.reviewAt){
  g.reviewAt=g.turn+4
  const r=Math.random()
  if(was===4)changeWork(0,2)
  else if(was===0&&r<.72)changeWork(r<.42?1:2)
  else if(was===1&&r<.42)changeWork(r<.08?0:2)
  else if(was===2&&r<.12)changeWork(r<.05?0:1)
 }
 if(was!==g.spouseWork)notes.push(names[g.partner]+' · '+spouseStatus()+'.')
}
function familyLink(){
 if(!g.married)return ''
 return option('people','Eşinle konuş',esc(names[g.partner])+' · '+partnerRoles[g.spouseWork],familyTable)
}
// The relationship governs consent. A job offer or a suitable home is a separate condition.
function agreementChance(topic,closeness=g.rel[g.partner]){
 const base={jobs:11,hours:6,budget:14,child:7,break:4,trip:12}
 return (base[topic]??10)+ .68*clamp(closeness)+edge56(topic)
}
function partnerAgrees(topic){
 return Math.random()*100<agreementChance(topic)
}
const familyNo={
 jobs:'Şu an birlikte ilan bakmak istemiyorum. Biraz kendi başıma düşüneyim.',
 budget:'Bu liste bana çok kısıtlayıcı geldi. Şimdilik eski alışveriş düzenimizi koruyalım.',
 hours:'Şimdilik çalışma düzenimi değiştirmek istemiyorum.',
 child:'Bunu düşünmek için biraz daha zamana ihtiyacım var.',
 break:'İşime ara vermek istemiyorum. Evdeki işleri paylaşmanın başka bir yolunu bulalım.',
 trip:'Şimdilik geziyi erteleyelim. Hafta sonu evde kalmak istiyorum.'
}
function familyAnswer(choice){
 if(!choice.topic||partnerAgrees(choice.topic))return choice
 return {...choice,f:null,msg:names[g.partner]+' · “'+familyNo[choice.topic]+'”',e:{mood:-1}}
}
function familyTable(){
 if(!g.married)return
 const j=g.partner,who=names[j],status=g.spouseWork
 const lock=g.talkUntil>g.turn?'Yeni bir plan için '+(g.talkUntil-g.turn)+' mevsim bekle.':''
 const ask=(topic,label,note,en,charge,go)=>option(({jobs:'work',budget:'money',child:'people',hours:'clock-3'})[topic],label,spend(en,charge),()=>detail(label,'<p>'+note+'</p>'+spend(en,charge)+traitNote56(edge56(topic))+riskHint(-en),lock||need(en,charge),()=>{
  if(!g.married||g.partner!==j||g.talkUntil>g.turn||lock||need(en,charge))return
  used('met'+j);g.talkUntil=g.turn+2
  const accepted=partnerAgrees(topic)
  if(!accepted)g.talkUntil=g.turn+4
  const [response,rel,mood]=accepted?go():[familyNo[topic]+' Birkaç mevsim sonra tekrar konuşalım.',0,-1]
  result(accepted?'Ortak karar':'Anlaşamadınız',who+' · “'+response+'” '+spouseStatus()+'.',{energy:-en,money:-charge,mood,['rel'+j]:rel},5,0,familyTable,'Sohbete dön')
 },'Konuş'),lock||need(en,charge),'inspect')
 let text='<div class="metrics">'+metric('home','Konut / ay',tl(housingFee(g.house,g.residence)))+metric('people','Çocuk / ay',tl(costs()['Çocuk giderleri']))+'</div>'
 if(status!==3&&status!==2)text+=ask('jobs','Birlikte ilanlara bak','İş görüşmesine birlikte hazırlanın. İş bulması garanti değil.',8,0,()=>{
  if(Math.random()<.65){
   changeWork(status===1||Math.random()<.45?2:1)
   return ['Görüşme iyi geçti. Yeni bir işim var, masrafları yeniden paylaşabiliriz.',6,8]
  }
  if(status===4)changeWork(0,2)
  return ['Bugün uygun bir yer bulamadım ama yanımda olman iyi geldi.',5,2]
 })
 if(status===2||status===1)text+=ask('hours','Çalışma saatlerini konuş',status===2?'Daha çok birlikte vakit geçirmek için yarı zamanlı çalışmayı öner.':'Bir yıl ara vermeyi öner. Bu sürede giderleri sen üstleneceksin.',4,0,()=>{
  changeWork(status===2?1:4)
  return ['Böyle bir değişikliğe ihtiyacım vardı. Bir süre evde daha çok zamanımız olacak.',11,12]
 })
 text+=ask('budget','Ev bütçesini gözden geçir','Bir yıl boyunca mutfak giderini ayda 850 ₺ azaltacak bir alışveriş planı öner.',6,0,()=>{
  g.thriftUntil=g.turn+4
  return ['Pazar listesini ben yapayım, yemekleri de dönüşümlü hazırlayalım.',4,3]
 })
 text+=g.child<0&&g.childPlan<=g.turn?ask('child','Çocuk fikrini konuş','Hazır olup olmadığınızı konuşun. Bu konuşma tek başına aileyi büyütmez.',5,0,()=>{
  const ok=g.house>=2&&g.money>=10000
  g.childPlan=ok?g.turn+4:0
  return ok?['Ben de hazırım. Bu yıl başvurursak evrakları ben hallederim.',9,7]:['Ben de isterim. Önce ayrı bir eve ve başvuru için 10.000 ₺ birikime ihtiyacımız var.',3,1]
 }):''
 modal(who+' ile planlar','<div class="personHero">'+personArt(j,60)+'<div class="fill"><b>'+partnerRoles[status]+' · Katkı %'+partnerPercent()+'</b><small>Yakınlık '+g.rel[j]+' / 100</small>'+bar(g.rel[j],'#ed668d')+'</div>'+infoButton('Aile bütçesi','<p>Eşinin payı kira ve çocuk masraflarına uygulanır. Giderlerin aylık gösterilir. İş durumu değişebilir. Ayrılırsanız giderler sana kalır.</p><p>Yakınlık arttıkça anlaşmanız kolaylaşır. İş bulmak ayrıca şansa bağlı.</p>')+'</div>'+text,()=>meet(j),'familySheet')
}
function familyDecision(){
 const j=g.partner,who=names[j]
 const c=(topic,label,msg,e,f)=>({topic,label,msg,e,f})
 if(g.spouseWork ===0||g.spouseWork===4)return {title:'Akşam vardiyası',text:who+' bir iş teklifi aldı. “Akşamları geç döneceğim. Ne dersin?”',person:j,choices:[
 c('jobs','Evdeki işleri ben üstlenirim','Yeni işin ilk haftasında akşam yemeklerini sen yaptın. Artık giderlerin yarısını eşin karşılıyor.',{energy:-8,['rel'+j]:5},()=>changeWork(2)),
 c('hours','Daha kısa bir vardiya soralım','İşveren yarı zamanlı çalışmayı kabul etti. Akşamlar yine size kaldı.',{mood:6},()=>changeWork(1)),
 c('jobs','Biraz daha bekleyelim','Teklifi geri çevirdiniz. Geçimi şimdilik sen sağlayacaksın.',{mood:2},()=>changeWork(0,2))]}
 return {title:'Aynı masada',text:who+' iki fincan çay koydu. “İkimiz de çok yorulduk. Bu sene nasıl bir düzen kuralım?”',person:j,choices:[
 c('break','Bir yıl ara vermeni desteklerim','Eşin işine bir süre ara verdi. Boşalan ilk sabahı vapurda kahvaltı ederek geçirdiniz. Masrafları sen üstlendin.',{mood:12,['rel'+j]:10},()=>changeWork(4)),
 c('budget','Alışverişi ve yemekleri paylaşalım','Pazar günlerini birlikte mutfakta geçiriyorsunuz. Bir yıl boyunca aylık gideriniz 850 ₺ azaldı.',{energy:-5,['rel'+j]:5},()=>{g.thriftUntil=g.turn+4}),
 c('trip','İki günlüğüne uzaklaşalım','Dönüşte çektiğiniz fotoğrafı buzdolabına astınız. İş düzeniniz aynı kaldı.',{money:-3400,mood:15,['rel'+j]:7})]}
}
