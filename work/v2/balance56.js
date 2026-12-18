// New school runs only. A saved 5.5 quiz keeps its questions and answer order.
function slot56(b,j){
 const y=year53(b),c=campusState(b)
 if(c.exam)return j
 if(y<4)return [[0,1],[2,0],[0,2],[1,0]][y][j]
 return (2*y+c.t+1+j)%3
}
function mark56(b,hits){
 const c=campusState(b)
 return Math.min(100,Math.round(100*hits/questions54(b))+gradeBonus60(c))
}
// Each four-tap round has a different rule. Reloading preserves the puzzle and strikes.
const pieces56=['journal','city','school','mood','flower','winter','sea','heart','fall','energy','work','home','people','money','park','sunrise']
const labels56=['Defter','Harita','Okul','Gülücük','Çiçek','Kış','Deniz','Kalp','Sonbahar','Enerji','Çanta','Ev','Arkadaşlar','Para','Park','Gün doğumu']
function hunt56(b){
 const c=campusState(b),round=Math.floor(c.found/4)
 let n=3519+year53(b)*19+g.bg*739
 for(const ch of g.name||'')n=(31*n+ch.codePointAt(0))%2147483647
 function shuffle(){
  const a=pieces56.map((_,j)=>j)
  for(let j=a.length-1;j;j--){
   n=n*16807%2147483647
   const k=n%(j+1)
   ;[a[j],a[k]]=[a[k],a[j]]
  }
  return a
 }
 const order=shuffle(),mode=(round+year53(b))%4
 n+=c.found*313
 const board=shuffle()
 return {board,order,mode,round}
}
function find56(b,key){
 const c=campusState(b)
 if(b!==g.school52||c.page!=='hunt'||c.found>=16||c.miss60>=3)return false
 if(hunt56(b).order[c.found]!==key){c.miss60++;return false}
 if(++c.found===16)c.joy=clamp(c.joy+2,40)
 return true
}
function endHunt56(b){
 const c=campusState(b)
 if(c.page==='hunt')c.page=breaks53[year53(b)]?'social':'story'
}
function huntPage56(b){
 const c=campusState(b),{board,order,mode,round}=hunt56(b),next=order[c.found]
 const exit=()=>{endHunt56(b);schoolRefresh()}
 if(c.miss60>=3)return schoolFrame53('Tur bitti','<div class="score53">'+i('trophy',28)+c.found+' / 16</div><small>Notun etkilenmedi.</small>'+btn('Devam',exit,'btn wide'))
 if(c.found===16)return schoolFrame53('Hepsini buldun!','<div class="score53">'+i('mood',32)+'+2 keyif</div>'+btn('Devam',exit,'btn wide'))
 const symbol=k=>order[k%4],digit=k=>Math.floor(k/4)+1
 const turnIcon=[0,2,3,7,10,11,12,13][next%8]
 const label=k=>[labels56[k],(k===next?'Ters ':'Düz ')+labels56[turnIcon],String(k+1),labels56[symbol(k)]+' '+digit(k)][mode]
 const face=k=>{
  if(mode===1)return '<span'+(k===next?' class="flipped60"':'')+'>'+i(pieces56[turnIcon],28)+'</span>'
  if(mode===2)return '<b>'+(k+1)+'</b>'
  if(mode===3)return '<span class="duo60">'+i(pieces56[symbol(k)],23)+'<b>'+digit(k)+'</b></span>'
  return i(pieces56[k],28)
 }
 const target=mode===1?'Ters olanı bul':face(next)+[labels56[next],'','Sayıyı bul','İkisini eşleştir'][mode]
 const tiles=board.map(j=>{
  return btn(face(j),()=>{
   if(!find56(b,j)){
    tone(210,.09);schoolRefresh()
    pop.querySelectorAll('.token56')[board.indexOf(j)]?.classList.add('miss60')
    return
   }
   tone(520+19*c.found,.055);schoolRefresh()
  },'token56',false,label(j))
 }).join('')
 const lives='<span class="tries60" aria-label="'+(3-c.miss60)+' hak kaldı">'+i('heart',17).repeat(3-c.miss60)+'</span>'
 schoolFrame53('Bul ve dokun '+lives,'<div class="target56">'+target+'<small>'+(round+1)+'. tur · '+(c.found%4+1)+'/4</small></div><div class="grid56">'+tiles+'</div>'+btn('Atla',exit,'btn light wide'),false,'<p>Her turda 4 hedef bul. Her dokunuşta taşlar karışır. 3 yanlışta oyun biter.</p>'+pair('4 tur','+2 keyif')+'<small>Atlamak notunu etkilemez.</small>')
}

// A strength is situational. A weakness fades in four steps.
function edge56(topic){
 const [gifts,issues]={
  jobs:[[0,1],[0]],hours:[[2,4],[3]],budget:[[1,4],[1]],child:[[0,3],[4]],break:[[1,3],[2]],trip:[[2,3],[1]],
  pitch:[[0,3],[0,2]],crisis:[[1,4],[1,4]],delivery:[[2,3],[3,4]]
 }[topic]
 return (gifts.includes(g.strong)?6:0)-strain55(g.weak,issues.includes(g.weak)?8:0)
}
function careerEdge56(j){
 const s=jobs[j].s
 return ([0,1,3,2,4][g.strong]===s?3:g.strong===4?1:0)-strain55(g.weak,[0,4,2,3,1][g.weak]===s?4:0)
}
function traitNote56(n){
 return n?pair('Kişilik etkisi',(n>0?'+':'')+n+' puan'):''
}
