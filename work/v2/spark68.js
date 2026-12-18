// Kıvılcım uses the same people and season clock as the relationship screen.
const sparkNames68={
 woman:['İpek','Derya','Mina','Öykü','Seda','Zeynep','Selin','Melis','Buse','Berrak','Elif','Su','Pelin','Leyla','Defne','Bahar','Eylül','İrem','Aylin','Beste'],
 man:['Kaan','Eren','Aras','Emir','Can','Umut','Doruk','Sarp','Ege','Ömer','Cem','Kerem','Arda','Yiğit','Ozan','Berk','Çağrı','Onur','Uğur','Mertcan'],
 other:['Yağmur','İlke','Ekin','Duru','Evren','Güneş','Doğa','Toprak','Deniz','Deryal','Sümer','Dicle','Yüksel','Yıldız','Özgür','İlhan','Ada','Derin','Esen','Rüzgâr']
}
const sparkPool68=Object.entries(sparkNames68).flatMap(([gender,list])=>list.map(name=>({name,gender})))
const isSparkName68=name=>sparkPool68.some(p=>p.name===name)
const interests68=[
 ['cafe','Kahve'],['mic60','Müzik'],['cinema60','Sinema'],['park','Doğa'],['chef60','Mutfak'],
 ['ball60','Spor'],['sea','Gezi'],['skill','Kitap'],['pad','Oyun']
]
// The first six indices are the original bio IDs. The same interest group
// also determines first-date preferences in bondProfile61.
const bios68=[
 ['Sokak kedilerine apartmandaki komşuların adını veriyorum.',3,0],
 ['Kayıp plakların peşinde bir pazar gezisine var mısın?',1,6],
 ['Son vapura yetişmek benim tek sporum.',6,5],
 ['İlk buluşmada bana en kötü şakanı anlat.',8,2],
 ['Yürüyüşün sonunda çay varsa her yere gelirim.',3,6],
 ['Dünyanın en iyi tostunu henüz bulamadım.',4,0],
 ['Sahaflarda kitabın kendisinden önce kenar notlarına bakarım.',7,0],
 ['Filmin sonunu söyleme, müziği kimin onu söyle.',2,1],
 ['Bir gün bisikletle bütün sahili gezeceğim. Pazar olur mu?',5,3],
 ['Tavla getir, simitler benden.',8,4],
 ['Bir iskele seç, gerisini vapurda düşünürüz.',6,3],
 ['Birlikte yemek yapalım. Bulaşığı kaybeden yıkar.',4,8],
 ['Kahven soğuyana kadar okuduğun son kitabı anlat.',0,7],
 ['Konser dönüşü otobüste hâlâ şarkı söyleyenlerdenim.',1,6],
 ['Basketle aram iyi. İddiasına oynarsak daha da iyi.',5,8],
 ['Kötü filmlere iyi sonlar uyduruyorum.',2,7],
 ['Termosum hep hazır. Gün doğumunda sahile?',3,0],
 ['Her semtin en iyi fırınını işaretlediğim bir haritam var.',4,6]
]
const sparkLimit68={like:3,super:1}
function sparkProfile68(raw){
 const bio=typeof raw?.bio==='string'?raw.bio.replace(/\s+/g,' ').trim().slice(0,96):''
 const tags=Array.isArray(raw?.tags)?[...new Set(raw.tags.filter(n=>Number.isInteger(n)&&interests68[n]))].slice(0,3):[]
 return {bio,tags,want:cleanGender68(raw?.want)}
}
function sparkLeft68(action){
 return Math.max(0,sparkLimit68[action]-g.used.filter(k=>k==='spark68:'+action).length)
}
function sparkTags68(m){return (bios68[m.bio]||[]).slice(1)}
function sparkOdds68(m,superLike){
 const tags=sparkProfile68(g.spark68).tags
 const shared=sparkTags68(m).filter(k=>tags.includes(k)).length
 const base=.48+skillVal(0)*.03+(m.area===g.here?.12:0)+shared*.04
 return superLike?Math.min(.96,base+.24):Math.min(.88,base)
}
function sparkCandidate68(want){
 let m=g.candidate
 const available=n=>!names.includes(n)&&!once('seen:'+n)&&n!==g.name.split(' ')[0]
 if(m&&isSparkName68(m.name)&&available(m.name)&&(!want||m.gender===want)&&Number.isInteger(m.area)&&city[m.area]&&
   Number.isInteger(m.born)&&Math.abs(m.born)<=100&&age()+m.born>=18&&m.face&&Number.isInteger(m.bio)&&bios68[m.bio]){
  m.face=cleanLook({appearance:m.face,face:0})
  m.gender=cleanGender68(m.gender)
  return m
 }
 const next=pick(sparkPool68.filter(p=>(!want||p.gender===want)&&available(p.name)))
 if(!next)return null
 const face=randomPortrait()
 if(next.gender==='woman'){face.beard=0;face.hair=pick([3,1,2,0,5,6,8]);face.eye=pick([3,1,2,3,0])}
 if(next.gender==='man')face.hair=pick([0,2,3,4,6,7,8,9])
 m={...next,area:Math.floor(Math.random()*city.length),born:Math.max(18-age(),pick([-3,-1,0,1,2,4])),face,bio:Math.floor(Math.random()*bios68.length)}
 g.candidate=m
 save()
 return m
}
function sparkChoose68(m,action){
 if(!m||g.candidate!==m||g.matches.length>=12||!pop.classList.contains('sparkApp68'))return
 if(action!=='skip'){
  if(!sparkLeft68(action))return sparkNotice68(action==='super'?'Süper beğenin kalmadı.':'Beğenin kalmadı.')
  used('spark68:'+action)
 }
 used('seen:'+m.name)
 delete g.candidate
 if(action!=='skip'&&Math.random()<sparkOdds68(m,action==='super')){
  g.matches.push(m);g.rel.push(g.strong===0?48:43)
  log('Kıvılcım’da '+m.name+' ile eşleştin.');commit()
  return sparkMatch68(g.matches.length-1)
 }
 save();dating()
 if(action!=='skip')sparkNotice68('Bu kez eşleşmediniz.')
}
function sparkNotice68(text){
 const status=$('matchMsg')
 if(!status)return
 status.textContent=text
 setTimeout(()=>{if(status.textContent===text)status.textContent=''},1850)
}
function sparkSwipe68(el,m){
 let start
 function reset(){start=null;el.style.transform='';el.removeAttribute('data-swipe')}
 function direction(e){
  const x=e.clientX-start.x,y=e.clientY-start.y
  if(-y>Math.max(60,Math.abs(x)*1.2))return 'super'
  if(Math.abs(x)>Math.max(55,Math.abs(y)))return x>0?'like':'skip'
  return ''
 }
 el.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  start={x:e.clientX,y:e.clientY,id:e.pointerId};el.setPointerCapture(e.pointerId)
 }
 el.onpointermove=e=>{
  if(start?.id!==e.pointerId)return
  const x=e.clientX-start.x,y=Math.min(0,e.clientY-start.y)
  el.dataset.swipe=direction(e)
  el.style.transform='translate('+x*.36+'px,'+y*.29+'px) rotate('+x/24+'deg)'
 }
 el.onpointerup=e=>{
  if(start?.id!==e.pointerId)return
  const action=direction(e);reset()
  if(action)sparkChoose68(m,action)
 }
 el.onpointercancel=el.onlostpointercapture=e=>{if(start?.id===e.pointerId)reset()}
}

// Rounded silhouettes, dark outlines and glints echo the rest of the game.
Object.assign(art,{
 sparkHeart68:'<path fill="#ff6880" d="M16 29C12 26 2 20 2 12Q2 1 12 5Q15 6 16 10Q19 3 25 6Q35 12 23 23Z"/><path d="M6 13Q5 9 9 9" stroke="#ffe7b1"/><path fill="#ffdb60" stroke-width="1.9" d="M25 1Q26 7 31 8Q26 9 25 15Q24 9 19 8Q24 7 25 1Z"/>',
 super68:'<path fill="#62bcff" d="m16 2 4.4 8.6 9.5 1.6-6.8 6.9 1.5 9.6-8.6-4.5-8.6 4.5 1.5-9.6-6.8-6.9 9.5-1.6Z"/><path stroke="#e0fbff" d="m10 14 3.6-.6 2-4"/>',
 pass68:'<path fill="#b8bada" d="M5 5Q8 2 11 5L16 10 21 5Q24 2 27 5T27 11L22 16 27 21Q30 24 27 27T21 27L16 22 11 27Q8 30 5 27T5 21L10 16 5 11Q2 8 5 5Z"/><path stroke="#fff" d="m8 8 3 3"/>'
})
function sparkScene68(m){
 const theme=(m.area+m.bio)%3
 const blocks=Array.from({length:10},(_,n)=>{
  const height=[43,25,20,32,16,23,19,52,31,40][n],x=n*39-7
  return '<g transform="translate('+x+' '+(150-height)+')"><path fill="'+['#f5a387','#ffdfa4','#fef0ce','#f4bbc1'][n%4]+'" d="M0 0h39v'+height+'H0Z"/><path fill="#d76e71" d="M-2 0 8-10h22L41 0Z"/><path stroke="#7973a5" stroke-width="5" d="M8 6v6m10-6v6m10-6v6"/></g>'
 }).join('')
 const shore='<svg class="shore68" viewBox="0 0 360 222" aria-hidden="true">'+
  '<path fill="#9f95cb" opacity=".55" d="M0 76Q48 79 93 106T193 94Q300 49 360 73V166H0Z"/>'+
  '<g stroke="#655a82" stroke-width="2.1" stroke-linejoin="round">'+
  '<path fill="#ffe0a5" d="M14 130V51h34v79"/><path fill="#9881bb" d="M10 66h42v7H10zM7 51 31 11 55 51Z"/>'+
  '<path d="M31 11V4M20 58v5m7-5v5m8-5v5m7-5v5M22 81v8m9-8v8m9-8v8" stroke-width="3"/>'+
  '<path d="M248 147V91h112v56" fill="#c488a7"/><path d="M247 92q65-11 78-63 16 38 39 43M250 94h110M279 90v-9m16-19v31m13-38v38m37-35v35" fill="none"/><path fill="#fff3ce" d="M322 113V27h7v86z"/>'+
  blocks+'<path d="M0 148h360v74H0Z" fill="var(--water68)"/>'+
  '<path d="M6 173h29m6 0h16M2 182h12m-4 18h60m216-20h27m12 0h14m-12 22h27M2 154h65m212 0h82" fill="none" stroke="#fff5d9" stroke-width="4" stroke-linecap="round"/>'+
  '<g transform="translate(300 135)"><path fill="#f16f74" d="M16 27V5h10v22"/><path d="M37 30V0"/><path d="M7 37V19h36v18" fill="#fffcdc"/><path d="M1 30h51l-8 12H9Z" fill="#ffac50"/><path d="M14 24h5m4 0h5m4 0h5" stroke-width="4"/></g></g></svg>'
 return '<div class="sky68 sky68-'+theme+'"><span class="sun68"></span>'+
  '<svg class="air68" viewBox="0 0 360 140" aria-hidden="true"><g fill="#fffdf1" opacity=".86"><path d="M-10 64Q8 40 22 55Q41 30 57 53Q83 43 91 64Z"/><path d="M285 111Q296 98 310 104Q328 78 344 98Q370 94 371 111Z"/></g><path d="M38 28q9-2 12 4 1-9 12-10M68 43q6-1 8 4 3-7 9-7M290 86q8-2 11 4 3-8 11-7" fill="none" stroke="#625173" stroke-linecap="round" stroke-width="3"/></svg>'+
  shore+avatar(m.face,age()+m.born,300).replace('<svg ','<svg preserveAspectRatio="xMidYMax meet" ')+
  '<span class="place68">'+i('map-pin',16)+town(m.area)+'</span></div>'
}
function sparkShell68(tab,body){
 const info=infoButton('Kıvılcım','<p>Sol geçer, sağ beğenir, yukarı süper beğenir.</p>'+
  pair('Her mevsim','3 beğeni · 1 süper beğeni')+pair('Geç','Ücretsiz')+
  '<p>Ortak ilgi alanları, aynı semt ve iletişim becerin şansını artırır. Süper beğeni ek şans verir.</p>'+
  '<p>3 ayrı mevsimde buluşup 65 yakınlığa ulaştığında hislerini açıklayabilirsin.</p>')
 const tabs=[['sparkHeart68','Keşfet',dating],['people','Eşleşmeler',sparkMatches68],['user','Profilim',sparkSelf68]]
 const bar='<div class="sparkTabs68" role="group" aria-label="Kıvılcım">'+tabs.map(([icon,t,go],k)=>
  '<button '+hook(go)+' aria-pressed="'+(k===tab)+'" class="tab68-'+k+'">'+(k===2?avatar(g.appearance,age(),24):i(icon,24))+t+'</button>').join('')+'</div>'
 modal(i('sparkHeart68',30)+'Kıvılcım'+info,body+bar,people,'sparkApp68')
}
function sparkActions68(m){
 return '<div class="sparkActions68">'+[['skip','Geç','pass68'],['super','Süper beğen','super68'],['like','Beğen','heart']].map(([key,label,icon])=>{
  const left=key==='skip'?null:sparkLeft68(key)
  return btn('<span>'+i(icon,34)+(left===null?'':'<b>'+left+'</b>')+'</span>'+label,()=>sparkChoose68(m,key),'act68-'+key,!m||left===0,label+(left===null?'':' · '+left+' kaldı'))
 }).join('')+'</div>'
}
function sparkCard68(m,profile,own=false){
 const tags=(own?profile.tags:sparkTags68(m)).map(k=>{
  const [icon,label]=interests68[k],shared=!own&&profile.tags.includes(k)
  return '<span class="'+(shared?'twin68':'')+'">'+i(icon,18)+label+(shared?i('check',14):'')+'</span>'
 }).join('')
 return '<div class="sparkCard68" id="dateCard">'+sparkScene68(m)+
 '<div class="bio68"><div class="name68"><h2>'+esc(m.name)+', '+(age()+m.born)+'</h2><small>'+genderLabel68(m.gender)+'</small></div>'+
 '<p>'+esc(own?profile.bio:bios68[m.bio][0])+'</p><div class="hobbies68">'+tags+'</div></div>'+
 '<span class="swipe68 swipeSkip68">'+i('pass68',50)+'</span><span class="swipe68 swipeLike68">'+i('heart',50)+'</span><span class="swipe68 swipeSuper68">'+i('super68',50)+'</span></div>'
}
function dating(){
 if(g.school52||g.dead||age()<18)return
 const profile=sparkProfile68(g.spark68),full=g.matches.length>=12,spent=!sparkLeft68('like')&&!sparkLeft68('super')
 const m=!full&&!spent?sparkCandidate68(profile.want):null
 const empty=()=>'<div class="sparkEmpty68">'+i(full?'people':spent?'hourglass67':'sparkHeart68',72)+'<h2>'+
  (full?'12 eşleşmen var':spent?'Beğenilerin bitti':'Yeni profil kalmadı')+'</h2>'+
  (full?'':'<small>Yeni mevsimde tekrar uğra.</small>')+
  (profile.want&&!m&&!spent&&!full?btn('Tercihimi değiştir',sparkEdit68,'sparkGo68'):btn('Eşleşmelerim',sparkMatches68,'sparkGo68'))+'</div>'
 sparkShell68(0,'<div class="deck68">'+(m?sparkCard68(m,profile):empty())+'<span id="matchMsg" role="status"></span></div>'+sparkActions68(m))
 if(m)sparkSwipe68($('dateCard'),m)
}
function sparkMatch68(index){
 const m=g.matches[index],j=index+6
 sparkShell68(0,'<div class="match68">'+
  '<div class="pair68">'+avatar(g.appearance,age(),130)+avatar(m.face,personAge(j),130)+i('sparkHeart68',54)+'</div>'+
  '<h2>Eşleştiniz!</h2><p>'+esc(m.name)+' seni beğendi.</p>'+
  btn('Tanış'+i('arrow-right',19),()=>meet(j),'sparkGo68')+btn('Keşfe dön',dating,'again68')+'</div>'+sparkActions68(null))
}
function sparkMatches68(){
 const rows=g.matches.map((m,n)=>{
  const j=n+6
  return btn(personArt(j,52)+'<span class="fill"><b>'+esc(m.name)+'</b><small>'+(g.partner===j?role(j):town(m.area))+'</small></span>'+bondBadge60(j)+i('chevron-right',18),()=>meet(j),'sparkRow68')
 }).reverse().join('')
 sparkShell68(1,rows?'<div class="sparkScroll68">'+rows+'</div>':
 '<div class="sparkEmpty68">'+i('people',72)+'<h2>Henüz eşleşme yok</h2>'+btn('Keşfet',dating,'sparkGo68')+'</div>')
}
function sparkSelf68(){
 if(!g.spark68)return sparkEdit68()
 const profile=sparkProfile68(g.spark68)
 const me={name:g.name.split(' ')[0],area:g.residence,face:g.appearance,gender:g.gender,bio:0,born:0}
 sparkShell68(2,'<div class="deck68 self68">'+sparkCard68(me,profile,true)+'</div>'+
  btn(i('pencil',18)+'Profili düzenle',sparkEdit68,'sparkGo68 editSelf68'))
}
function sparkEdit68(){
 const profile=sparkProfile68(g.spark68)
 const line=(group,k,active,text,fn)=>'<button '+hook(fn)+' data-'+group+'="'+k+'" aria-pressed="'+active+'">'+text+'</button>'
 function sync(){
  for(const b of pop.querySelectorAll('[data-interest68]')){
   const active=profile.tags.includes(+b.dataset.interest68)
   b.setAttribute('aria-pressed',active)
   b.disabled=profile.tags.length>=3&&!active
  }
  for(const b of pop.querySelectorAll('[data-want68]'))b.setAttribute('aria-pressed',profile.want===b.dataset.want68)
  $('nTags68').textContent=profile.tags.length+' / 3'
 }
 const hobbies=interests68.map(([icon,label],k)=>line('interest68',k,profile.tags.includes(k),i(icon,20)+label,()=>{
  if(profile.tags.includes(k))profile.tags=profile.tags.filter(j=>j!==k)
  else if(profile.tags.length<3)profile.tags.push(k)
  sync()
 })).join('')
 const who=['',...genders68].map(k=>line('want68',k,profile.want===k,genderLabel68(k)||'Herkes',()=>{profile.want=k;sync()})).join('')
 function apply(){
  profile.bio=$('about68').value
  g.spark68=sparkProfile68(profile)
  save();sparkSelf68()
 }
 sparkShell68(2,'<div class="sparkScroll68 edit68">'+
  '<div class="sparkPerson68">'+avatar(g.appearance,age(),72)+'<div class="fill"><h2>'+esc(g.name)+', '+age()+'</h2><small>'+[genderLabel68(g.gender),town(g.residence)].filter(Boolean).join(' · ')+'</small></div></div>'+
  '<label for="about68">Hakkımda</label><textarea id="about68" rows="3" maxlength="96" placeholder="Bir kahveye asla hayır demem…">'+esc(profile.bio)+'</textarea>'+
  '<h3>İlgi alanlarım <small id="nTags68"></small></h3><div class="interestGrid68">'+hobbies+'</div>'+
  '<h3>Kimleri görmek istersin?</h3><div class="pref68">'+who+'</div>'+
  '</div>'+btn('Kaydet',apply,'sparkGo68 save68'))
 sync()
}
