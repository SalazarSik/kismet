// Pair state belongs to one relationship. Reading a profile never advances the RNG.
const priorities62=['Kariyer','Aile','Birlikte gelecek']
function pairRead62(){
 const j=g.partner,raw=g.pair62
 const s=j>=0&&raw?.j===j&&raw.since===g.loyal?raw:{}
 const num=(k,max,fallback=0)=>Number.isSafeInteger(s[k])?clamp(s[k],max):fallback
 const secret=peer60(s.secret)&&s.secret!==j?s.secret:-1
 return {j,since:g.loyal,trust:num('trust',100,66),secret,at:num('at',g.turn),
  count:secret<0?0:num('count',99,1),exposed:secret>=0&&s.exposed===true,
  scars:num('scars',20),repair:num('repair',3),until:num('until',g.turn+8),
  topic:num('topic',6),next:num('next',g.turn+16,g.loyal+4),wait:num('wait',g.turn+6),
  pact:num('pact',4),due:num('due',g.turn+4)}
}
function pairWrite62(change){
 if(g.partner<0)return
 const p=pairRead62()
 g.pair62={...p,...change,trust:clamp(change.trust??p.trust)}
}
function partnerApproval62(j){
 if(j<0||g.partner!==j)return 0
 const p=pairRead62()
 return p.exposed||p.repair?-38:Math.round((p.trust-66)/6)-4*bondRead61(j).tension
}
function childWait62(j){
 const p=pairRead62()
 if(p.exposed||p.repair||bondRead61(j).tension>=2)return 'Önce arayı düzeltin.'
 if(p.wait>g.turn)return 'Çocuk kararını ertelediniz · '+(p.wait-g.turn)+' mevsim'
 return ''
}
function affairLock62(j){
 if(!peer60(g.partner)||!peer60(j)||j===g.partner||g.school52||g.dead||g.locked||age()<18||personAge(j)<18||personAge(g.partner)<18)return 'Uygun değil.'
 const s=pairRead62()
 if(s.exposed||s.repair)return 'Önce ilişkinizi konuşun.'
 if(s.secret>=0&&s.secret!==j)return 'Zaten gizli bir ilişkin var.'
 if(once('affair62'))return 'Yeni mevsimi bekle.'
 return courtPause61(j)||(g.rel[j]<45?'45 yakınlık gerekli.':need(9))
}
// A one-off meeting can stay private. Repeat meetings refresh a three-season discovery window.
function discovery62(j,s){
 const profile=bondProfile61(j)
 if(s.secret<0||s.exposed||g.turn-s.at>3)return 0
 const circle=s.secret<6&&j<6?6:0
 const attention=profile.type===1||profile.type===4?6:0
 const chance=13+11*profile.jealousy+attention+circle+Math.min(20,7*(s.count-1))+
  Math.round((65-s.trust)/5)+4*bondRead61(j).tension+(g.married?5:0)
 return Math.min(84,Math.max(4,chance-10*Math.max(0,g.turn-s.at-1)))
}
function affairLink62(j){
 const partner=g.partner,s=pairRead62(),lock=affairLock62(j)
 if(!peer60(partner)||g.school52||bondRead61(j).friends||s.secret>=0&&s.secret!==j||s.repair||s.exposed)return ''
 const title='Gizli buluşma'
 return option('heart',title,spend(9),()=>detail(title,
  '<p>'+names[j]+' ile romantik bir buluşma. İlişkini bildiği hâlde kabul ederse '+names[partner]+' bunu öğrenebilir.</p>'+
  spend(9)+'<small>Reddedilirse sadece 2 enerji harcarsın.</small>',lock,()=>{
   if(g.partner!==partner||affairLock62(j))return
   const p=pairRead62(),q=bondProfile61(j)
   const ok=Math.random()*100<clamp(Math.round(8+.43*g.rel[j]+.36*q.fit+(p.secret===j?18:0)-(q.priority===1?13:0)),90)
   used('affair62')
   if(!ok){
    bondWrite61(j,{friends:true,last:'affairNo',pause:0})
    return result('Hayır',names[j]+' · “Birlikte olduğun biri var. Biz arkadaş kalalım.”',{energy:-2,mood:-3,['rel'+j]:-4},0,0,()=>meet(j),'Geri dön')
   }
   used('met'+j);conscience(-4)
   bondWrite61(j,{last:'affairYes'})
   pairWrite62({secret:j,at:g.turn,count:Math.min(99,p.count+1),trust:p.trust-4})
   const msg=p.secret===j?'Bu kez masaya iki bilet koydu. “Böyle gizli gizli daha ne kadar görüşeceğiz?”':'Birlikte olduğun kişiden söz ettin. “Biliyorum, yine de seninle olmak istiyorum.” Geceyi el ele yürüyerek bitirdiniz.'
   result('Aranızda kaldı',names[j]+' · '+msg+' '+names[partner]+' henüz bilmiyor.',{energy:-9,mood:12,['rel'+j]:9},0,0,people,'İlişkiler')
  },'Davet et',()=>meet(j)),lock,'secret62')
}
// A disclosure is resolved only after an explicit choice. A partner may leave even after a confession.
function response62(j,honest,voluntary=false){
 const s=pairRead62(),p=bondProfile61(j),other=s.secret
 const stress=bondRead61(j).tension
 const chance=Math.round(30+13*p.jealousy+([0,2,5,-4,9,-7][p.type])+stress*7+
  Math.min(26,(s.count-1)*10)+12*s.scars+(66-s.trust)*.34+(60-p.fit)*.23+(70-g.rel[j])*.26-
  Math.min(8,Math.floor((g.turn-g.loyal)/4))+(honest?0:21)-(voluntary?15:0))
 const roll=Math.random()*100
 const split=roll<Math.max(6,clamp(chance,92))
 const distance=!split&&(roll<chance+22||!honest)
 const reaction=split?'split':distance?'distance':'repair'
 const line=honest?(voluntary?'Gizli buluşmanı kendin anlattın.':'Gerçeği anlattın.'):'İnkâr ettin. “Bana hâlâ doğruyu söylemiyorsun.”'
 const endings=['“Bir daha kimin yanında rahat hissedeceğim?”','“Her detayı bilmek istiyordum. Artık yeter.”','“O yürüyüşten tek başıma dönüyorum.”','“Bizim için yazdığım şarkı yarım kalsın.”','“Birlikte yaptığımız bütün planları iptal ettim.”','“Artık sessizliğe ihtiyacım var.”']
 const e={mood:split?-24:distance?-14:-8,['rel'+j]:split?-54:distance?-33:-22}
 const msg=names[j]+' · '+line+' '
 bondWrite61(other,{friends:true,last:'affairOver',pause:0})
 if(split){
  separate61(j)
  return {reaction,msg:msg+endings[p.type]+' Yollarınızı ayırdınız.'+(g.child>=0?' Çocuğun seninle kaldı.':''),e}
 }
 const repair=distance?3:2
 pairWrite62({secret:-1,count:0,exposed:false,repair,scars:s.scars+1,pact:0,due:0,
  trust:Math.max(4,s.trust-(distance?47:33)),until:g.turn+repair+2})
 bondWrite61(j,{tension:distance?3:2,missed:0});used('met'+j);used('repair61')
 const text=distance?'“Şimdilik biraz mesafe istiyorum.”':'“Hemen affedemem. Birlikte deneyelim.”'
 return {reaction,msg:msg+text+' Gelecek '+(repair+1)+' mevsimde '+repair+' adım atarak güveni onar.',e}
}
function repairLink62(j){
 const p=pairRead62(),lock=reconcileLock61(j),label='Arayı düzelt'
 const tasks=['Yakınlarınla sınırlarını konuş','Sorularını yanıtla','Birlikte yürüyüşe çık','Bir mektup yaz','Bir yol haritası çiz','Sessizce dinle']
 const profile=bondProfile61(j)
 const chances=Math.max(0,p.until-g.turn-Number(once('repair61')))
 return option('heart',label,p.repair+' adım · '+chances+' deneme kaldı '+spend(7),()=>detail(label,
  '<p>'+tasks[profile.type]+'.</p>'+spend(7),lock,()=>{
   if(reconcileLock61(j)||!pairRead62().repair)return
   const ok=Math.random()*100<clamp(42+g.rel[j]*.28+profile.fit*.24-3*profile.jealousy,93)
   const remaining=p.repair-Number(ok)
   used('met'+j);used('repair61')
   pairWrite62({repair:remaining,trust:p.trust+(ok?12:2)})
   bondWrite61(j,{missed:0,tension:remaining?2:0})
   const msg=!ok?'“Henüz hazır değilim.”':remaining?'“Biraz daha zamana ihtiyacım var.” '+remaining+' adım kaldı.':'“Birlikte yeniden başlayabiliriz.”'
   result(remaining?'Bir konuşma':'İkinci şans',names[j]+' · '+msg,{energy:-7,mood:ok?6:-2,['rel'+j]:ok?9:1},5,1,()=>meet(j),'Geri dön')
  },'Konuş',()=>meet(j)),lock,'repair61')
}
const pactLabels62=['','Mülakat provası yap','Ailene vakit ayır','Geleceğinizi planla','Baş başa konuş']
function pairPanel62(j){
 const s=pairRead62(),p=bondProfile61(j)
 const info=infoButton('Güven','<p>Sözünü tutmak güven verir. Güven azaldığında ortak kararlar zorlaşır.</p>'+
  (s.secret>=0?'<p>Her gizli buluşmadan sonra üç mevsim boyunca duyulabilir. Kıskançlık ve ortak arkadaşlar riski artırır.</p>':''))
 let rows='<div class="trust62"><span>Güven</span>'+bar(s.trust,s.trust<40?'#d5743e':'#b83b70')+'<b>'+s.trust+'</b>'+info+'</div>'
 if(s.secret>=0){
  const title=s.exposed?'Yüzleş':g.married?'Eşine anlat':'Sevgiline anlat'
  rows+=option('heart',title,names[s.secret],()=>detail(title,
   pair('Gizli buluşma',s.count)+'<p>'+names[j]+' gerçeği duyduğunda ayrılmayı seçebilir.</p>','',()=>{
    if(g.partner!==j||pairRead62().secret!==s.secret)return
    const out=response62(j,true,!s.exposed)
    result(out.reaction==='split'?'Ayrılık':'Yüzleşme',out.msg,out.e,0,0,people,'İlişkiler')
   },'Anlat',()=>meet(j)),'','secret62')
 }
 if(s.pact){
  const title=pactLabels62[s.pact],lock=need(6)
  rows+=option('calendar-days',title,(s.due-g.turn)+' mevsim kaldı '+spend(6),()=>detail(title,
   '<p>'+['','İş görüşmesi için deneme yapın.','Hafta sonunu aileye ayır.','Önümüzdeki yıllar için birlikte plan yapın.','Sizi rahatsız eden konuları açıkça konuşun.'][s.pact]+'</p>'+spend(6),
   lock,()=>{
    if(g.partner!==j||pairRead62().pact!==s.pact||need(6))return
    used('met'+j)
    pairWrite62({pact:0,trust:s.trust+(s.pact===p.priority+1?11:7)})
    let msg=['','Son provada soruları o sordu. İkiniz de birbirinizden yeni bir şey öğrendiniz.','O gün telefona hiç bakmadınız.','Bir kâğıda iki ayrı hayali yazıp bir çizgiyle birleştirdiniz.','İkiniz de çekincelerinizi dürüstçe anlattınız.'][s.pact]
    if(s.pact===1&&g.married&&[0,1].includes(g.spouseWork)&&Math.random()<.56){
     changeWork(2);msg+=' Tam zamanlı işe başladı.'
    }
    if(s.pact===2&&g.child<0&&g.married&&s.wait<=g.turn)g.childPlan=g.turn+4
    result('Sözünü tuttun',msg,{energy:-6,mood:6,['rel'+j]:8,...(s.pact===2&&g.child>=0?{rel4:7}:{})},8,1,()=>meet(j),'Geri dön')
   },'Başla',()=>meet(j)),lock,'pact62 notice66')
 }
 return rows
}
function pairSeason62(j,notes){
 const s=pairRead62(),who=names[j]
 if(s.repair){
  if(g.turn>=s.until){
   separate61(j);g.mood=clamp(g.mood-15)
   notes.push(who+' · Güvenini geri kazanamadın. Ayrıldınız.')
  }else{
   bondWrite61(j,{tension:Math.max(2,bondRead61(j).tension)})
   notes.push(who+' · Güveni onarmak için '+(s.until-g.turn)+' mevsim kaldı.')
  }
  return true
 }
 if(s.exposed)return true
 const chance=discovery62(j,s)
 if(chance&&Math.random()*100<chance){
  pairWrite62({exposed:true,pact:0,trust:s.trust-8})
  bondWrite61(j,{tension:3})
  notes.push(who+' gizli buluşmayı öğrendi.')
  return true
 }
 if(s.secret>=0&&g.turn-s.at===3)notes.push(names[s.secret]+' ile buluşmanız sır olarak kaldı.')
 if(s.pact&&g.turn>=s.due){
  const drop=bondProfile61(j).priority+1===s.pact?13:8
  pairWrite62({pact:0,trust:s.trust-drop})
  g.rel[j]=clamp(g.rel[j]-drop)
  bondWrite61(j,{tension:clamp(bondRead61(j).tension+1,4)})
  notes.push(who+' · Sözünü tutmadın. Güven −'+drop+'.')
 }else if(once('gift60:'+j)&&s.secret<0&&s.trust<90){
  pairWrite62({trust:s.trust+2})
 }
 return false
}
function choosePair62(){
 const j=g.partner
 if(!peer60(j)||g.dead||g.locked||g.school52)return ''
 const p=pairRead62()
 if(p.exposed)return 'couple62'
 if(p.repair||p.pact||p.topic>=4||g.turn<p.next||bondRead61(j).tension>=2)return ''
 return 'couple62'
}
function pairEvent62(){
 const j=g.partner
 if(!peer60(j))return null
 const s=pairRead62(),p=bondProfile61(j),who=names[j]
 const base={person:j,channel:who+' · Konuşma'}
 if(s.exposed){
  const story=tale65('pairExposure',pairCounts65.pairExposure)
  const variant=pairVariants65.pairExposure[story.index-1]
  const reveal=honest=>{
   const [label,note]=variant?.[honest?2:3]||[honest?'Gerçeği anlat':'İnkâr et','']
   const choice={label,f:()=>{
    Object.assign(choice,response62(j,honest))
    if(note)choice.msg=note+' '+choice.msg
   }}
   return choice
  }
  return {...base,tale65:story,title:variant?.[0]||'Bunu senden duymalıydım',
   text:who+' · “'+(variant?variant[1].replace('{kişi}',names[s.secret]):names[s.secret]+' ile el ele görüldüğünüzü duydum. Bana anlatmak istediğin bir şey var mı?')+'”',
   choices:[reveal(true),reveal(false)]}
 }
 // Events use each topic once per partnership. The first conversation reflects their priority.
 const k=[p.priority,3,(p.priority+1)%3,(p.priority+2)%3][s.topic]
 if(k==null)return null
 const kid=g.child>=0
 const stories=[
  ['İkinci bir şans','“Uzun zamandır istediğim işi tekrar deneyeceğim. Prova yapar mıyız?”',
   ['Bu hafta prova sözü ver','Birbirinize soru hazırlamak için sözleştiniz.'],
   ['Eski notlarını paylaş','Yıllar önce tuttuğun notların arasından ilk mülakat sorunu buldunuz.'],
   ['Kendi işine odaklan','Eve geldiğinde tek başına çalışıp uyuyakalmıştı.']],
  kid?['İzin takvimi','“Ailece en son ne zaman bir şey yaptık?”',
   ['Aile günü planla','Takvime küçük bir yıldız koydunuz.'],
   ['Çocuğunu da dinle','Birlikte yemek yapmayı seçti. Akşam mutfak dağınık, masanız şendi.'],
   ['Bensiz gidin','Çıkarken bir an kapıda beklediler. Sonra kendi başlarına gittiler.']]:
  ['Bir gün çocuk','“Bir çocuğa yuva olmak istiyorum. Sen nasıl hissediyorsun?”',
   ['Birlikte araştırmaya söz ver','Bir hafta sonunu aile olmayı konuşmaya ayırdınız.'],
   ['Hazır olmadığını söyle','Bir yıl sonra tekrar konuşmaya karar verdiniz.'],
   ['Konuyu değiştir','Araya uzun bir sessizlik girdi. Bir süre bu konuyu tekrar açmama kararı aldınız.']],
  ['Beş yıl sonra','“Yeni bir başlangıç mı, tanıdık bir mahalle mi? Bizi nerede hayal ediyorsun?”',
   ['Gelecek için gün ayır','İkiniz de beş yıl sonrasına birer mektup yazacaksınız.'],
   ['Ortak bir semt seç','Aynı sokağı işaretlediniz. Biri bahçesini, diğeri kedilerini sevmiş.'],
   ['Kendi yolunu çiz','“O planda ikimize de yer var mı?” sorusu akşam boyunca havada kaldı.']],
  ['Gece gelen mesaj',p.jealousy===2?'“O saatte kim yazıyordu? Dün gece uyuyamadım.”':'“Geç saatte gelen mesajlar beni huzursuz ediyor. Sınırlarımızı konuşsak?”',
   ['Konuşmaya söz ver','Sakin bir akşam baş başa konuşmak üzere anlaştınız.'],
   ['Sınırlarını paylaş','Özel alanınıza saygı duymak ve kaygılarınızı dile getirmek için anlaştınız.'],
   ['Şakaya vur','“Benim için komik değildi.” Masadaki çay soğudu.']]
 ]
 const key=['pairWork',kid?'pairTogether':'pairChild','pairFuture','pairTrust'][k]
 const story=tale65(key,pairCounts65[key])
 const [title,prompt,...options]=pairVariants65[key][story.index-1]||stories[k]
 const text=Array.isArray(prompt)?prompt[Number(p.jealousy===2)]:prompt
 const choices=options.map(([label,msg],i)=>{
  const close=k===p.priority||k===3&&p.jealousy===2
  const delta=i===2?(close?-12:-6):i===0?2:close?4:6
  const effects={mood:i===2?-4:4,['rel'+j]:delta}
  if(k===1&&kid&&i===1)effects.rel4=7
  if(k===0&&i===2)effects.skill=3
  const promise=i===0
  return {label,msg:who+' · '+msg+(promise?' İlişkilerde sözünü tutmak için 3 mevsimin var.':''),e:effects,f:()=>{
   if(k===1&&!kid&&i>0)g.childPlan=0
   pairWrite62({trust:s.trust+delta,topic:s.topic+1,next:g.turn+8+p.jealousy,
    pact:promise?k+1:0,due:promise?g.turn+3:0,wait:k===1&&!kid&&i>0?g.turn+4:s.wait})
   if(i!==2)used('met'+j)
   if(i===2&&close)bondWrite61(j,{tension:bondRead61(j).tension+1})
  }}
 })
 return {...base,tale65:story,title,text:who+' · '+text,choices}
}
