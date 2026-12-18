// The same person keeps their personality after reloads, including pre-6.1 saves.
// Looking at a profile never draws from the shared RNG or writes to a save.
const temperaments61=[
 ['Girişken',[0,5,7],'Kalabalık bir sofra, bol kahkaha.',[0,2],0],
 ['Meraklı',[2,4,8],'Birlikte yeni şeyler keşfedelim.',[1,3],4],
 ['Hareketli',[1,3,8],'Hafta sonu evde duramam.',[2,0],3],
 ['Sanatsever',[2,4,6],'Önce film, sonra uzun bir sohbet.',[3,1],2],
 ['Planlı',[0,3,7],'Söz verdiğimiz gün buluşalım.',[4,1],1],
 ['Sakin',[1,3,6],'Kalabalıktan kaçalım, baş başa kalalım.',[4,3],0]
]
function bondProfile61(j){
 const m=g.matches[j-6],face=m?.face||g.circle.faces[j]||{}
 const key=[m?.name||g.circle.names[j-1],j,face.hair,face.brow,face.eye,face.addon,face.hairColor,g.bg].join('|')
 let h=2166136261
 for(const ch of key)h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0
 // Kıvılcım bios and first-date preferences should agree.
 const type=m?([5,3,2,0,2,0][m.bio%6]??h%6):h%6
 const [label,dates,quote,likes,sensitive]=temperaments61[type]
 const fit=clamp(32+((h>>>6)%42)+(likes.includes(g.strong)?17:0)-(g.weak===sensitive&&!g.flags.includes('overcome')?10:0)+(m?5:0))
 return {type,label,dates,quote,fit,jealousy:(h>>>20)%3,priority:(h>>>12)%3}
}
function bondRead61(j){
 const raw=g.bonds61?.[j]||{}
 const int=(k,m)=>Number.isSafeInteger(raw[k])?clamp(raw[k],m):0
 return {friends:raw.friends===true,last:typeof raw.last==='string'?raw.last:'',
  pause:int('pause',g.turn+3),later:int('later',2),declines:int('declines',3),
  tension:int('tension',4),missed:int('missed',8)}
}
function bondWrite61(j,changes){
 if(!g.bonds61||typeof g.bonds61!=='object'||Array.isArray(g.bonds61))g.bonds61={}
 return g.bonds61[j]={...bondRead61(j),...changes}
}
function spark61(j){
 const p=bondProfile61(j),s=bondRead61(j)
 if(s.friends&&g.partner!==j)return 0
 const dates=visits60(j),shared=dates.filter(([,place],k)=>p.dates[k]===place).length
 const stable=g.partner===j?Math.min(15,Math.floor((g.turn-g.loyal)/2)+5):0
 return clamp(Math.round(.46*p.fit+.24*g.rel[j]+shared*9+dates.length*2+stable-10*s.tension))
}
function bondCaption61(j){
 const s=bondRead61(j)
 if(s.friends&&g.partner!==j)return 'Arkadaşlık'
 if(g.partner===j&&s.tension>=2)return s.tension>=3?'Kopma noktasında':'Aranız gergin'
 if(s.pause>g.turn&&g.partner!==j)return 'Zaman istiyor'
 const level=spark61(j)
 return level>=75?'Güçlü çekim':level>=55?'Kıvılcım var':level>=40?'Isınıyor':'Mesafeli'
}
function bondTags61(j){
 const s=bondRead61(j)
 if(g.partner>=0&&g.partner!==j)return ''
 return '<span class="vibe61"><b class="'+(s.tension>=2?'warn61':'')+'">'+i(s.friends?'flower':'heart',14)+bondCaption61(j)+'</b></span>'
}
function bondDetails61(j){
 const p=bondProfile61(j),s=bondRead61(j)
 const text=s.friends&&g.partner!==j?'Arkadaş olarak görüşebilirsiniz.':g.partner===j?
 'Birlikte vakit geçirmek gerginliği azaltır. Sorunlar birikirse arayı düzeltmeyi dene.':
 'Üç ayrı mevsimde buluş. 65 yakınlıkla hislerini açıklayabilirsin. İkinizin de istemesi gerek.'
 return '<p>“'+p.quote+'”</p>'+pair('Mizaç',p.label)+pair('Önceliği',priorities62[p.priority])+pair('Kıskançlık',['Düşük','Orta','Yüksek'][p.jealousy])+(g.partner===j||g.partner<0&&!s.friends?pair('Uyum',p.fit>=70?'Yüksek':p.fit>=50?'Orta':'Düşük')+pair('Aranızdaki çekim',bondCaption61(j)):'')+'<small>'+text+'</small>'
}
function courtPause61(j){
 const s=bondRead61(j)
 if(s.friends)return 'Arkadaş kalmak istiyor.'
 if(s.pause>g.turn)return s.pause===g.turn+1?'Yeni mevsimi bekle.':(s.pause-g.turn)+' mevsim süre istedi.'
 return ''
}
function decline61(j,final,declared){
 const s=bondRead61(j),who=names[j]
 const line=final?(declared?'“Seni çok seviyorum ama arkadaş olarak.”':'“Bunu bir buluşma olarak düşünmüyorum. Arkadaş kalalım.”'):
   declared?'“Senden hoşlanıyorum ama biraz daha zamana ihtiyacım var.”':'“Bu ara kafam dolu. Başka bir zaman görüşsek?”'
 bondWrite61(j,{last:final?'friends':declared?'later':'dateNo',friends:final,
  pause:final?0:g.turn+(declared?2:1),declines:s.declines+Number(!declared),later:s.later+Number(declared)})
 result(final?'Arkadaş kalalım':declared?'Biraz zaman':'Bu kez olmadı',who+' · '+line,
  {energy:declared?-socialEnergy60():-2,mood:final?-5:-1},0,0,()=>meet(j),'Geri dön')
}
function invite61(j,place){
 const s=bondRead61(j),p=bondProfile61(j),n=visits60(j).length
 const preferred=p.dates[n]===place
 const chance=clamp(Math.round(29+.49*spark61(j)+.17*g.rel[j]+(preferred?17:0)+(j>=6?6:0)),96)
 if(Math.random()*100>=chance){decline61(j,s.declines>=2,false);return false}
 return rememberDate60(j,place)
}
function confess61(j){
 const s=bondRead61(j),spark=spark61(j),chance=clamp(Math.round(1.38*spark-22+6*s.later),94)
 const roll=Math.random()*100
 if(roll>=chance){decline61(j,!!s.later||roll>=chance+(100-chance)*.68,true);return false}
 bondWrite61(j,{last:'couple',pause:0,missed:0,tension:0,friends:false})
 return true
}
function proposalChance61(j){
 const together=g.turn-g.loyal,stress=bondRead61(j).tension
 return Math.min(96,Math.max(5,Math.round((g.rel[j]-40)*.55+(spark61(j)-48)*.56)+Math.min(59,10*together)-stress*13))
}
function reconcileLock61(j){
 if(j===g.partner&&pairRead62().exposed)return 'Önce konuşmanız gerek.'
 if(g.partner!==j||bondRead61(j).tension<2)return 'Aranız iyi.'
 if(once('repair61'))return 'Yeni mevsimi bekle.'
 return need(7)
}
function reconcile61(j){
 if(pairRead62().repair)return repairLink62(j)
 const s=bondRead61(j),lock=reconcileLock61(j)
 const topic=s.missed>=2?'“Son zamanlarda hep ben arıyorum.”':'“Geleceğimizle ilgili kararlarda benim de sözüm olsun.”'
 return option('heart','Arayı düzelt',spend(7),()=>detail('Arayı düzelt','<p>'+topic+'</p>'+spend(7),lock,()=>{
  if(reconcileLock61(j))return
  used('repair61');used('met'+j)
  const ok=Math.random()*100<Math.min(94,30+g.rel[j]*.4+bondProfile61(j).fit*.29)
  bondWrite61(j,{tension:ok?0:Math.max(1,s.tension-1),missed:0})
  result(ok?'Barıştınız':'İlk adım',names[j]+' · '+(ok?'“Beni dinlediğin için teşekkür ederim. Pazar sabahı kahvaltı benden.”':'“Bunu duymak iyi geldi. Biraz düşünmek istiyorum.”'),
    {energy:-7,mood:ok?7:1,['rel'+j]:ok?10:3},5,1,()=>meet(j),'Geri dön')
 },'Dinle',()=>meet(j)),lock,'repair61')
}
function separate61(j){
 forgetCourt60(j)
 delete g.pair62
 bondWrite61(j,{friends:true,tension:0,missed:0,pause:0,last:'breakup'})
 g.partner=-1;g.married=false
 g.talkUntil=g.childPlan=g.thriftUntil=0
}
// A calm season cannot trigger a random breakup. Neglect and unresolved conflicts
// first give a warning, then a separate chance to respond before parting.
function bondSeason61(notes){
 const j=g.partner
 if(j<0)return
 if(pairSeason62(j,notes))return
 const s=bondRead61(j),seen=once('met'+j),time=once('visit60:'+j)||once('gift60:'+j)
 const missed=seen?0:s.missed+1
 let tension=s.tension
 if(time&&!once('proposal'))tension=Math.max(0,tension-1)
 if(missed>=3||!seen&&g.rel[j]<40)tension++
 if(g.rel[j]<18||tension>=4&&s.tension>=3&&!seen){
  separate61(j);g.mood=clamp(g.mood-12)
  notes.push(names[j]+' · “Artık birbirimize zaman ayırmıyoruz.” Yollarınızı ayırdınız.')
  return
 }
 bondWrite61(j,{missed,tension:clamp(tension,4)})
 if(tension>=2&&(s.tension<2||tension>s.tension))notes.push(names[j]+(tension>=3?' · “Böyle devam edemem.”':' · “Konuşmamız lazım.”')+' İlişkilerden arayı düzeltebilirsin.')
}
