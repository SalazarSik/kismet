// A stamp records the first local activity in one life. Visiting a district
// still counts for the older travel medals, independently of this collection.
const milestones63=[
 [3,'ticket','3 bilet','3 ücretsiz bilet ve +25 DP','3 ücretsiz bilet'],
 [6,'zap','−1 enerji','Her yolculukta 1 enerji tasarrufu','Yolda 1 enerji tasarrufu'],
 [12,'ticket','%25 indirim','Tek binişlerde %25 ek indirim','Biletlerde %25 indirim'],
 [18,'crown','−2 enerji','Her yolculukta toplam 2 enerji tasarrufu ve +100 DP','Yolda 2 enerji tasarrufu']
]
function restoreDiscovery63(s,fresh=false){
 const raw=!fresh&&Array.isArray(s.stamps63)?s.stamps63:[]
 s.stamps63=[...new Set(raw.filter(d=>Number.isInteger(d)&&d>=0&&d<city.length))]
 s.tickets63=s.stamps63.length>=3&&Number.isSafeInteger(s.tickets63)?clamp(s.tickets63,3):0
}
function stamps63(){return g?.stamps63||[]}
const stampOpen63=d=>!stamps63().includes(d)&&pending62(city[d][6])
const bonus63=n=>5+(n===3?25:n===18?100:0)
const nextPrize63=n=>milestones63.find(([goal])=>goal>n)
function stamp63(d){
 if(!city[d]||d!==g.here||g.school52||g.dead||stamps63().includes(d))return null
 const count=(g.stamps63??=[]).push(d)
 if(count===3)g.tickets63=3
 return {d,count,xp:bonus63(count)}
}
function tripBenefits63(baseFare,baseEnergy){
 const n=stamps63().length
 const ticket63=baseFare>0&&g.tickets63>0
 const cost=ticket63?0:Math.ceil(baseFare*(n>=12?.75:1))
 const en=Math.max(2,baseEnergy-(n>=18?2:n>=6?1:0))
 return {cost,en,ticket63,saved63:Math.ceil(baseFare)-cost,energySaved63:baseEnergy-en}
}
function stampMessage63({d,count,xp}){
 const prize=milestones63.find(([goal])=>goal===count)
 return town(d)+' damgası · '+count+'/18 · +'+xp+' DP'+(prize?' · '+prize[4]:'')
}
function stampTag63(d){
 if(d==null||!stampOpen63(d))return ''
 const n=stamps63().length+1,prize=milestones63.find(([goal])=>goal===n)
 return '<b class="stampTag63">'+i('stamp',15)+'Damga · +'+bonus63(n)+' DP'+(prize?' · '+prize[2]:'')+'</b>'
}
function stampResult63({d,count}){
 const earned=milestones63.find(([goal])=>goal===count),next=nextPrize63(count)
 const reward=earned?earned[4]:next&&(next[0]-count)+' damga sonra · '+next[4]
 return btn('<span class="seal63">'+i(earned?earned[1]:'stamp',26)+'</span><span class="fill">'+town(d)+' · '+count+'/18<small>'+reward+'</small></span>'+i('chevron-right',18),discoveryBook63,'stampResult63'+(earned?' earned63':''))
}
function passBenefits63(){
 const n=stamps63().length
 if(!n)return ''
 const perks=[g.tickets63&&g.tickets63+' bilet',n>=6&&'−'+(n>=18?2:1)+' enerji',n>=12&&'%25 indirim'].filter(Boolean)
 return option('stamp','İstanbul defteri · '+n+'/18',perks.join(' · ')||'Sıradaki ödül · '+nextPrize63(n)[4],discoveryBook63)
}
function passportButton63(){
 const n=stamps63().length
 return btn(i('stamp',17)+'Keşif '+n+'/18',discoveryBook63,'passport63',false,'İstanbul defteri · '+n+' / 18 damga')
}
function discoveryQuote63(item){
 if(!item)return ''
 const d=item.d,main=item.t===city[d][6]
 const scene=main?null:localScenes64[d].map(s=>episode65(s)).find(s=>s.title===item.t)
 if(!main&&!scene)return ''
 const effort=scene?.en??localEffort[d],price=scene?.price??localPrice[d]
 const [en,cost]=fareTo(d)
 const warn=!need(en,cost)&&need(en+effort,cost+price)
 return '<div class="tags localCost63"><span>Etkinlik</span>'+impact({energy:-effort,money:-price})+(main?stampTag63(d):'')+'</div>'+
  (warn?'<small class="bad">Etkinlik için '+(g.energy<en+effort?'enerjin':'paran')+' yetmeyecek.</small>':'')
}
function locateStamp63(d){
 if(!pending62(city[d][6]))return
 const item=listAt62(d).find(x=>x.t===city[d][6])
 if(!item)return
 filterBy('')
 cityMap()
 selectTown(d,item)
}
function discoveryBook63(){
 const stamps=stamps63(),n=stamps.length,next=nextPrize63(n)
 const info=infoButton('İstanbul defteri','<p>Semte dokun, yolunu gör. Semtin özel etkinliğini ilk kez tamamladığında damgan ve +5 DP otomatik gelir.</p>'+
  milestones63.map(([goal,icon,,text])=>'<div class="line63">'+i(icon,17)+'<b>'+goal+'</b><span>'+text+'</span></div>').join('')+
  '<small>Ücretsiz geçişin varsa biletin saklanır. İndirimler günlük işe gidiş giderini etkilemez.</small>')
 const header='<div class="passHeader63"><div class="between"><span>'+i('stamp',20)+' '+n+' / 18</span>'+
  (g.tickets63?'<span>'+i('ticket',17)+g.tickets63+' bilet</span>':'')+info+'</div>'+bar(100*n/18,'#ffd26c')+
  '<b>'+(next?(next[0]-n)+' damga sonra · '+next[4]:'İstanbul tamamlandı!')+'</b></div>'
 const goals=milestones63.map(([goal,icon,label])=>'<div class="goal63'+(n>=goal?' earned63':next?.[0]===goal?' near63':'')+'"><b>'+i(n>=goal?'circle-check':icon,15)+goal+'</b><small>'+label+'</small></div>').join('')
 const tiles=city.map(([name,,,,,,title],d)=>{
  const earned=stamps.includes(d),done=!pending62(title)
  return '<button class="mapStamp63'+(earned?' earned63':'')+(d===g.here?' nearby63':'')+'" data-district="'+d+'" '+(done?'disabled ':'')+hook(()=>locateStamp63(d))+' aria-label="'+name+' · '+title+(earned?' · Damga alındı':'')+'">'+
   '<span>'+i(earned?'circle-check':d===g.here?'map-pin':'stamp',16)+'<b>'+name+'</b></span><small>'+title+'</small></button>'
 }).join('')
 modal('İstanbul defteri',header+'<div class="goals63">'+goals+'</div><div class="stampList63">'+tiles+'</div>',cityMap,'atlasSheet book63')
}
