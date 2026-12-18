// Lifetime wins and earned rank travel with a save. Pace has only four physical settings.
const bands60=[0,3,12,30,75],titles60=['Başlangıç','Çırak','Kalfa','Usta','Efsane']
const ranks61=wins=>bands60.filter(min=>wins>=min).length-1
const maxPace61=level=>Math.min(level,3)
// One entry per game, in the same order as target() and scoreLimit.
// A star represents a high score in a completed round played at Usta or above.
const mark63=[7,5,6,23,3,5,40,4,5,9],need63=[5,4,5,5,6,4,5,5,4,5],span63=12
const stars63=form=>form.split('1').length-1
function practice60(n){
 const item=g?.training60?.[n]||{}
 const wins=Number.isSafeInteger(item.wins)?clamp(item.wins,999):0
 // 6.0 stored wins but did not store rank. Preserve that title without adding wins.
 const oldLevel=wins>=10?3:wins>=5?2:wins>=2?1:0
 const floor=item.level61==null?oldLevel:clamp(item.level61|0,oldLevel)
 // 6.2 granted Efsane at 75 wins. An empty saved string is a new history,
 // distinct from older saves which never tracked the quality of a round.
 const form63=typeof item.form63==='string'?item.form63.slice(-span63).replace(/[^01]/g,''):''
 const legacy=item.form63==null
 const legend=wins>=bands60[4]&&(legacy||item.level61===4||stars63(form63)>=need63[n])
 const level=legend?4:Math.max(Math.min(3,ranks61(wins)),floor)
 const pace=clamp(item.pace==null?level:item.pace|0,maxPace61(level))
 return {level,pace,wins,form63,stars63:stars63(form63),streak:Math.max(-1,Math.min(1,item.streak|0)),bonus:[0,12,25,40,45][level],xp:level*4}
}
const pace60=n=>practice60(n).pace
const tempo60=n=>[.90,1,1.08,1.16][pace60(n)]
const roundSeconds60=n=>n===0?[29,26,24,22][pace60(0)]:[12,11,10,9][pace60(8)]
const tolerance60=()=>[39,35,31,27][pace60(7)]
const routeSteps60=()=>[2,1,1,0][pace60(4)]
function noteGame60(n,score){
 const before=practice60(n)
 const ok=score>=target(n),wins=Math.min(999,before.wins+Number(ok))
 const star=score>=mark63[n]
 const form63=before.level>=3?(before.form63+Number(star)).slice(-span63):''
 const legend=wins>=bands60[4]&&stars63(form63)>=need63[n]
 const level=Math.max(before.level,legend?4:Math.min(3,ranks61(wins)))
 const behind=!ok||score<.7*g.records[n]
 const streak=behind?Math.min(0,before.streak)-1:Math.max(0,before.streak)+1
 let pace=before.pace
 if(streak<=-2)pace=Math.max(0,pace-1)
 else if(level>before.level||streak>=2)pace=Math.min(maxPace61(level),pace+1)
 if(!Array.isArray(g.training60))g.training60=[]
 g.training60[n]={wins,level61:level,form63,pace,streak:Math.abs(streak)===2?0:streak}
 const reward=before.level&&score?' +'+before.xp+' DP ustalık bonusu.':''
 const rankUp=level>before.level?' Yeni rütben · '+titles60[level]+'!':''
 const status=before.level===3&&!legend?' '+(star?'★ ':'')+'Son '+span63+' tur · '+stars63(form63)+' yıldız.':''
 return reward+rankUp+status+(pace<before.pace?' Sonraki tur daha kolay.':'')
}
function legendEmblem61(){
 return '<svg class="emblem61" width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">'+
  '<path fill="#e99821" d="M10 32 3 13l13 7L24 6l8 14 13-7-7 19z"/>'+
  '<path fill="#ffe28b" d="M10 29 3 12l13 6 8-14 8 14 13-6-7 17z"/>'+
  '<path fill="#ffbd45" d="M10 29 3 12l14 15 7-23 7 23 14-15-7 17z"/>'+
  '<path fill="#ecfaff" stroke="#1466ab" stroke-width="2" d="m24 15 4 6-4 6-4-6z"/>'+
  '<rect fill="#ffa535" x="9" y="32" width="30" height="7" rx="3"/><rect fill="#ffdf85" x="9" y="32" width="30" height="4" rx="2"/>'+
  '<path fill="white" d="m11 3 1.5 4L17 9l-4.5 1.5L11 15l-1.5-4.5L5 9l4.5-2zM38 1l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/></svg>'
}
function formPanel63(n,p){
 const goal=mark63[n]+(mark63[n]===scoreLimit[n]?'':'+')+' puan'
 const row=p.form63.padStart(span63,'-').split('').map(c=>c==='1'?'<span class="hit63">★</span>':c==='0'?'<span>•</span>':'<span></span>').join('')
 return '<div class="form63"><div class="between"><small>Son '+span63+' tur · '+goal+'</small><b>★ '+Math.min(p.stars63,need63[n])+'/'+need63[n]+(p.stars63>=need63[n]?' ✓':'')+'</b></div><div class="dots63" aria-hidden="true">'+row+'</div></div>'
}
function practicePanel60(n,promoted=false){
 const p=practice60(n),max=bands60[p.level+1],legend=!max
 const rank=legend?p.wins+' başarı':titles60[p.level+1]+' · '+(p.wins>=max?max+' başarı ✓':p.wins+'/'+max)
 const reward=(unitPay(n)?'+%'+p.bonus+' kazanç · ':'')+'+'+p.xp+' DP'
 const extra=p.pace<maxPace61(p.level)?' · Kolaylaştırıldı':''
 return '<div class="training60'+(legend?' legend61':'')+(promoted?' unlock61':'')+'">'+
  '<div class="between"><b>'+(legend?legendEmblem61():i('cup60',20))+titles60[p.level]+'</b><small>'+rank+'</small></div>'+
  (legend?'':bar(Math.min(100,100*p.wins/max),'#9462dc'))+
  (p.level===3?formPanel63(n,p):'')+
  '<small>'+(promoted?'Sonraki turdan itibaren · ':'')+(p.level?reward:'Hedef · '+target(n)+' puan')+extra+'</small></div>'
}
function masteryGuide61(n){
 const ranks=bands60.slice(1).map((value,k)=>titles60[k+1]+' '+value).join(' · ')
 return '<small>Hedef · '+target(n)+' puan</small><b>'+ranks+'</b><small>Efsane için 75 başarı ve son '+span63+' Usta turunda '+need63[n]+' yıldız gerekir. '+mark63[n]+' puana ulaşınca yıldız kazanırsın. En eski tur solda.</small><small>Sonraki tur otomatik olarak Efsane modunda açılır. İki zayıf tur tempoyu düşürebilir. Rütben ve bonusun kalır.</small>'
}
function playGuide60(n){
 const rulesNow=rules[n].replace('25 saniyede',roundSeconds60(0)+' saniyede').replace('Her teslimatta en kısa yoldan bir adım fazla hakkın var.',routeSteps60()?'En kısa rotaya ek '+routeSteps60()+' adımın var.':'En kısa rotayı izlemelisin.').replace('28 saniye',Math.round(2+47*.55/tempo60(6))+' saniye').replace('en fazla 32','en fazla '+tolerance60()).replace('10 saniyen',roundSeconds60(8)+' saniyen')
 return rulesNow+(n===9&&pace60(9)>0?' Altın işaret top inerken potanın olacağı yeri gösterir.':'')
}
