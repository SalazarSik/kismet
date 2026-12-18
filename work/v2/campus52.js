function youngPic(s,size){
 const n=youthAge(s)
 return avatar(n<16?{...s.appearance,beard:0}:s.appearance,n,size)
}
function schoolRefresh(){tickPlay();save();schoolPage()}
function schoolArt53(stage){
 const roof=['#ce5143','#4473aa','#90477a'][stage]
 const tiles=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
 const tree=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse rx="29" ry="6" fill="#449d73"/><path stroke="#995337" stroke-width="8" d="M0 0v-47"/><ellipse cy="-51" rx="27" ry="39" fill="#19856c"/><ellipse cx="-6" cy="-58" rx="23" ry="31" fill="#45b572"/><ellipse cx="-10" cy="-67" rx="14" ry="18" fill="#88cf62"/></g>'
 return '<svg class="view53" style="overflow:visible" viewBox="0 0 400 330" aria-hidden="true" preserveAspectRatio="xMidYMid meet">'+
 '<path fill="#91c4ce" d="M-1800 118H2200v52H-1800z"/><path fill="#51b6cc" d="M-1800 141H2200v50H-1800z"/><path fill="#94d180" d="M-1800 186H2200v1600H-1800z"/><path fill="#e7cd9b" d="M-1800 261H2200v20H-1800z"/><circle cx="308" cy="53" r="35" fill="#fff2b1"/><path fill="#fff" opacity=".84" d="M20 63q4-15 21-14a24 24 0 0 1 46 0q22-2 25 14zM290 83q3-10 19-10a22 22 0 0 1 43-1q15 0 20 11z"/>'+
 '<path fill="none" stroke="#326388" stroke-linecap="round" stroke-width="3" d="M112 32q9-3 14 5 5-9 14-8M239 51q7-3 11 4 4-7 11-7"/>'+
 '<path fill="#76b2c6" d="M0 118Q100 75 180 133Q310 85 400 118V210H0Z"/>'+
 tiles(21,j=>'<rect x="'+(j*20)+'" y="'+(99+(j*37)%29)+'" width="17" height="55" fill="'+(j%2?'#96c8cf':'#a6d5d4')+'"/>')+
 '<path fill="#51b6cc" d="M0 141h400v60H0z"/><path fill="#fff" d="M9 159h59l-10 8H18zM24 149h29v8H24z"/><path stroke="#db614b" stroke-width="6" d="M37 149v-7"/>'+
 '<path fill="#94d180" d="M0 186h400v144H0z"/><path fill="#e7cd9b" d="M0 261h400v20H0zM174 217h52l55 113H119z"/>'+
 '<g stroke-linejoin="round"><rect x="54" y="133" width="292" height="107" rx="4" fill="#ffe2a3"/><path fill="#e7a067" d="M54 134h292v12H54zM54 223h292v17H54z"/><path fill="'+roof+'" d="M42 136l20-26h276l20 26z"/>'+
 tiles(12,j=>'<g transform="translate('+(70+j%3*28+(j%6>2?184:0))+' '+(150+Math.floor(j/6)*37)+')"><rect width="20" height="28" rx="2" fill="#417798" stroke="#fff8e6" stroke-width="4"/><path fill="#83c6db" d="M1 1h17L1 21z"/><path stroke="#fff8e6" stroke-width="2" d="M0 9h20M10 0v28"/></g>')+
 '<path stroke="#4d6079" stroke-width="3" d="M200 97V34"/><path fill="#dc3948" d="M201 35q19-7 39 0v23q-20-7-39 0z"/><path fill="#fff" d="M218 38a7 7 0 1 0 0 11a6 6 0 1 1 0-11M219 40l2 2h3l-2 2v3l-3-2-3 1 1-3-2-2h3z"/>'+
 '<path fill="#fff2cf" d="M155 118l45-36 45 36v122h-90z"/><path fill="none" stroke="'+roof+'" stroke-width="11" d="M145 123l55-44 55 44"/>'+
 '<circle cx="200" cy="132" r="20" fill="white" stroke="#354a65" stroke-width="4"/><path stroke="#354a65" stroke-linecap="round" stroke-width="4" d="M200 119v13l9 4"/>'+
 '<rect x="168" y="160" rx="4" width="64" height="21" fill="'+roof+'"/><text x="200" y="175" font-size="12" font-weight="900" fill="white" text-anchor="middle">'+['İLKOKUL','ORTAOKUL','LİSE'][stage]+'</text>'+
 '<rect x="177" y="189" width="46" height="50" fill="#367990"/><path stroke="#badfe1" stroke-width="3" d="M200 189v50M177 203h46"/><path stroke="#a98574" stroke-width="6" d="M166 238h68M160 245h80"/></g>'+
 tree(40,241,.94)+tree(356,242,1.22)+tree(88,293,.68)+tree(309,304,.84)+
 '<path stroke="#fff4ce" stroke-linecap="round" stroke-width="4" d="M188 266h24M181 285h38M174 307h52"/>'+
 tiles(20,j=>'<circle cx="'+((j*19)%122+(j%2?270:0))+'" cy="'+(288+j*19%43)+'" r="2.5" fill="'+(j%3?'#fff5ce':'#fa8880')+'"/>')+'</svg>'
}
function schoolFrame53(title,content,map=false,help=''){
 const b=g.school52,c=campusState(b),y=year53(b),stage=Math.floor(y/4)
 const guide=schoolGuide60(b)
 const top='<div class="sky53 s'+stage+'"><div class="hud53">'+btn(youngPic(g,52),()=>portraitEditor54(g,y+6,schoolRefresh),'photo54',false,'Görünüşünü değiştir')+'<div class="fill"><strong>'+esc(g.name)+'</strong><span>'+(6+y)+' yaş · '+(1+y)+'. sınıf · '+(2014+y)+'</span></div>'+infoButton(help?'Hikâye':'Okul',help||guide)+btn(i('home',21),showHome,'pause52',false,'Kaydet ve ana menüye dön')+'</div>'+
 '<div class="track52">'+schoolStages.map((t,j)=>'<div class="'+(j===stage?'now52':'')+'">'+t+bar(Math.max(0,Math.min(100,(y+1-j*4)*25)),'#087b70')+'</div>').join('')+'</div>'+
 '<div class="art53">'+schoolArt53(stage)+'</div></div>'
 modal(title,top+'<section class="desk53'+(map?' campus53':'')+'"><h2>'+title+'</h2>'+content+'</section>',null,'schoolSheet')
}
function schoolPage(){
 if(!g?.school52)return
 const b=g.school52,c=campusState(b),y=year53(b),scene=schoolScenes[y]
 const run=fn=>()=>{if(g.school52!==b||year53(b)!==y)return;fn();schoolRefresh()}
 const next=(label,fn)=>btn(label+i('arrow-right',18),run(fn),'btn wide')
 const ask=(labels,fn)=>labels.map((t,n)=>btn(schoolText(t,b)+i('chevron-right',18),run(()=>fn(n)),'answer53')).join('')
 if(b.result){
  const entry=scene[2+b.picks[y]],a=y===11?schoolBonuses(b):null
  const tags=a?'<div class="tags">'+[...new Set([a.top,a.stream])].map(j=>'<b>+'+(a.top===a.stream?2:1)+' '+skills[j]+'</b>').join('')+
   ['skill','heart','mood','money','bond'].filter(k=>a[k]).map(k=>'<b>+'+(k==='money'?tl(a[k]):a[k]+' '+(k==='bond'?'yakınlık':stats[k]))+'</b>').join('')+'</div>':'<div class="tags"><b>+1 '+skills[entry[0]]+'</b></div>'
  return schoolFrame53(schoolText(short53[y][b.picks[y]],b),'<p>'+schoolText(entry[2],b)+'</p>'+tags+(a?btn('18 yaşına geç'+i('arrow-right',18),graduation54,'btn wide'):next(y%4===3?schoolStages[Math.floor((y+1)/4)]:'Sonraki yıl',()=>newYear53(b))))
 }
 if(c.page==='hunt')return huntPage56(b)
 if(c.page==='habit'){
  const o=crossroads55[y]
  return schoolFrame53(o[0],'<p>'+o[1]+'</p>'+o.slice(2).map(([label,msg],n)=>btn(label+i('chevron-right',18),()=>{
   remember55(b,n);tickPlay();save()
   const [,,w,s]=o[n+2]
   schoolFrame53(label,'<p>'+msg+'</p>'+tags60(['↑ '+skills[s],'↑ '+weak[w][0]])+btn('Devam',schoolPage,'btn wide'))
  },'answer53')).join(''))
 }
 if(c.page==='summer'){
  const o=origins54[g.bg]
  return schoolFrame53(o[1],'<p>'+o[2]+'</p>'+[0,1].map(n=>btn(o[3+3*n]+i('chevron-right',18),()=>{
   chooseSummer54(b,n);tickPlay();save();schoolFrame53(o[1],'<p>'+o[4+3*n]+'</p>'+tags60(['↑ '+skills[o[5+3*n]]])+btn('Devam',schoolPage,'btn wide'))
  },'answer53')).join(''))
 }
 if(c.page==='story'){
  const intro='<p>'+schoolText(scene[1],b)+'</p>'
  return schoolFrame53(scene[0],(y===8?'':intro)+ask(short53[y],n=>classChoice(n)),false,y===8?intro:'<p>Seçimin ilgili beceriye +1 puan verir. En çok seçtiğin beceri mezuniyette güçlenir.</p>')
 }
 if(c.page==='social'){
  const event=breaks53[y],prior=y===10&&c.friends[9]===0?'Ekin seni yine simitçiye çağırdı.':event[1]
  return schoolFrame53(event[0],'<p>'+schoolText(prior,b)+'</p>'+event.slice(2).map(([label,msg],n)=>btn(label+i('chevron-right',18),()=>{
   const before=statSnapshot60(c)
   social53(b,n);tickPlay();save();schoolFrame53(label,'<p>'+schoolText(msg,b)+'</p>'+gain60(before,c)+btn(primary54(b)?'Devam':'2. dönem',schoolPage,'btn wide'))
  },'answer53')).join(''))
 }
 if(c.page==='quiz'){
  const j=c.answers.length-Number(c.feedback),q=question53(b,j),picked=c.answers[j]
  const eliminated=eliminated60(c,j,q.right)
  const options=q.options.map((s,n)=>btn(s+(n===eliminated?' · Elendi':c.feedback?(q.right===n?' ✓':n===picked?' ×':''):''),run(()=>answer53(b,n)),'answer53'+(n===eliminated?' out60':!c.feedback?'':q.right===n?' yes53':n===picked?' no53':''),c.feedback||n===eliminated)).join('')
  const grade=g.rhythm56&&!c.exam&&c.feedback&&c.answers.length===questions54(b)?' · '+mark56(b,c.answers.filter((v,k)=>question53(b,k).right===v).length)+'/100':''
  const extra=!c.exam&&gradeBonus60(c)?'<span class="boost60">+'+gradeBonus60(c)+' not</span>':''
  return schoolFrame53(q.subject+' · '+(j+1)+'/'+questions54(b)+extra,'<p class="q53">'+q.text+'</p>'+options+(c.feedback?next((picked===q.right?'Doğru':'Yanlış')+grade,()=>continue53(b)):''))
 }
 if(c.page==='marks'){
  const grant=grant53(c),last=y===11&&c.t&&!c.exam
  return schoolFrame53(c.exam?'Üniversite sınavı':'Karne · '+(c.t+1)+'. dönem',
  '<div class="score53">'+i('trophy',32)+(c.exam?c.score+'/500':c.grades.at(-1)+'/100')+'</div>'+pair('Ortalama',avg53(c))+
  (c.exam?pair('Burs',tl(grant)):last?pair('Hazırlık','+'+prep55(c)):'')+
  next(last?'Üniversite sınavına gir':'Devam',()=>continue53(b)))
 }
 const count=slots54(b),remaining=count-c.acts.length
 const dots='●'.repeat(remaining)+'○'.repeat(c.acts.length)
 const row=schoolHud60(b)
 const tiles=Object.entries(places53).map(([k,[label,key,price]])=>{
  const visited=c.acts.includes(k)||k==='bell'&&b.played!=null
  return btn(i(key,28)+'<span>'+label+(visited?' ✓':'')+'</span>'+(price?'<small>−'+tl(price)+'</small>':''),()=>{
   if(k==='bell')return schoolGame(b,y)
   const choose=n=>{
    const before=statSnapshot60(c)
    if(!visit53(b,k,n))return
    tickPlay();save()
    schoolFrame53(label,activityGains60(k,b,before)+schoolHud60(b)+btn('Okula dön',schoolPage,'btn wide'))
   }
   if(k==='club'||k==='food')return schoolFrame53(k==='club'?(['Bilim kulübü','Tiyatro','Atletizm'][b.picks[4]]||'Kulüp'):label,[names[1],names[2]].map((s,n)=>btn(esc(s)+(k==='club'?' · '+[['Satranç','Koro'],['Deney','Robotik'],['Doğaçlama','Dekor'],['Koşu','Bayrak']][1+(b.picks[4]??-1)][n]:'')+i('chevron-right',18),()=>choose(n),'answer53')).join('')+btn('Geri',schoolPage,'btn light'))
   choose(0)
  },'place53 p'+k,visited||c.acts.length>=count||price>c.cash)
 }).join('')
 schoolFrame53((primary54(b)?'Okul bahçesi':(c.t+1)+'. dönem')+' <span class="dots53" aria-label="'+remaining+' etkinlik kaldı">'+dots+'</span>',row+'<div class="places53">'+tiles+'</div>'+next(primary54(b)&&!g.rhythm56?'Günün sorusu':'Sınava gir',()=>quiz53(b)),true)
}
function schoolGame(b,year){
 const colors52=['#1763b6','#bd4858','#008369','#844cc5'],seq=Array.from({length:3+Math.floor(year/4)},()=>Math.floor(Math.random()*4))
 const tile=n=>'<span style="background:'+colors52[n]+'">'+(n+1)+'</span>'
 const done=ok=>{
  if(g.school52!==b||b.picks.length!==year||b.played!==null)return
  if(!visit53(b,'bell',ok))return
  tickPlay();save();schoolFrame53(ok?'Doğru sıra!':'Sıra karıştı',(ok?'<div class="score53">'+i('star',30)+'+1</div>':'')+btn('Okula dön',schoolPage,'btn wide'))
 }
 let progress=0
 function play(){
  schoolFrame53('Aynı sırayla dokun',bar(progress/seq.length*100,'#0c8a79')+'<div class="bellPads">'+colors52.map((_,n)=>btn(tile(n),()=>{
   if(n!==seq[progress])return done(false)
   if(++progress===seq.length)return done(true)
   tone(700,.07);play()
  },'pad52')).join('')+btn('Derse dön',()=>done(false),'btn light'))
 }
 schoolFrame53('Sırayı aklında tut <span class="clock60" aria-live="polite">3</span>','<div class="bellSeq">'+seq.map(tile).join('')+'</div>'+btn('Derse dön',schoolPage,'btn light'))
 memorize60(play)
}
