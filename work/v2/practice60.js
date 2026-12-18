// One ladder per game and life. Challenge can fall, earned mastery never does.
const bands60=[0,2,5,10],titles60=['Başlangıç','Çırak','Kalfa','Usta']
function practice60(n){
 const item=g?.training60?.[n]||{}
 const wins=clamp(item.wins|0,999)
 const level=bands60.filter(x=>wins>=x).length-1
 const pace=clamp(item.pace==null?level:item.pace|0,level)
 return {level,pace,wins,streak:Math.max(-1,Math.min(1,item.streak|0)),bonus:[0,12,25,40][level],xp:level*4}
}
const pace60=n=>practice60(n).pace
const tempo60=n=>[.90,1,1.08,1.16][pace60(n)]
const roundSeconds60=n=>n===0?[29,26,24,22][pace60(0)]:[12,11,10,9][pace60(8)]
const tolerance60=()=>[39,35,31,27][pace60(7)]
const routeSteps60=()=>[2,1,1,0][pace60(4)]
function noteGame60(n,score){
 const before=practice60(n)
 const ok=score>=target(n),wins=before.wins+Number(ok)
 const level=bands60.filter(x=>wins>=x).length-1
 const behind=!ok||score<.7*g.records[n]
 const streak=behind?Math.min(0,before.streak)-1:Math.max(0,before.streak)+1
 let pace=before.pace
 if(streak<=-2)pace=Math.max(0,pace-1)
 else if(level>before.level||streak>=2)pace=Math.min(level,pace+1)
 if(!Array.isArray(g.training60))g.training60=[]
 g.training60[n]={wins,pace,streak:Math.abs(streak)===2?0:streak}
 const reward=before.level&&score?' +'+before.xp+' DP ustalık bonusu.':''
 return reward+(level>before.level?' Yeni ustalık · '+titles60[level]+'!':pace<before.pace?' Sonraki tur daha kolay. Bonusun korunuyor.':'')
}
function practicePanel60(n){
 const p=practice60(n),max=bands60[p.level+1]
 const rank=max?p.wins+' / '+max+' hedef':'En üst seviye'
 const bonus=(unitPay(n)?'+%'+p.bonus+' kazanç · ':'')+'+'+p.xp+' DP'
 return '<div class="training60"><div class="between"><b>'+i('cup60',20)+titles60[p.level]+'</b><small>'+rank+'</small></div>'+
  bar(max?(p.wins-bands60[p.level])*100/(max-bands60[p.level]):100,'#9c71e1')+
  '<small>'+(p.level?bonus:'Hedef · '+target(n)+' puan')+(p.pace<p.level?' · Kolaylaştırıldı':'')+'</small></div>'
}
function playGuide60(n){
 const rulesNow=rules[n].replace('25 saniyede',roundSeconds60(0)+' saniyede').replace('Her teslimatta en kısa yoldan bir adım fazla hakkın var.',routeSteps60()?'En kısa rotaya ek '+routeSteps60()+' adımın var.':'En kısa rotayı izlemelisin.').replace('28 saniye',Math.round(2+47*.55/tempo60(6))+' saniye').replace('en fazla 32','en fazla '+tolerance60()).replace('10 saniyen',roundSeconds60(8)+' saniyen')
 return rulesNow+(n===9&&pace60(9)>0?' Altın işaret top inerken potanın olacağı yeri gösterir.':'')
}
