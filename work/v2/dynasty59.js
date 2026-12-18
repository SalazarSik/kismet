// The life clock stays relative to the player's 18th birthday. Calendar time spans generations.
function calendarOffset59(s){return Number.isSafeInteger(s?.offset59)&&s.offset59>=0?s.offset59:0}
function calendarYear59(s=g,turn=s.turn){return 2026+Math.floor((calendarOffset59(s)+turn)/4)}
function calendarSeason59(s=g,turn=s.turn){return (calendarOffset59(s)+turn)%4}
function hasHeir59(s=g){return Number.isSafeInteger(s?.child)&&s.child>=0&&s.child<=s.turn}
function family59(s=g){return Array.isArray(s?.ancestors59)?s.ancestors59.filter(a=>a&&typeof a.name==='string'&&[a.year,a.age,a.legacy].every(Number.isSafeInteger)):[]}
function heirSeed59(s){
 let seed=calendarOffset59(s)+s.child
 for(const ch of s.name)seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0
 return seed
}
function heirName59(s=g){
 if(!hasHeir59(s))return 'Çocuğun'
 if(s.adoption59?.turn===s.child&&friendPool.includes(s.adoption59.name))return s.adoption59.name
 const pool=friendPool.filter(t=>t!==s.name.split(' ')[0]&&t!==s.parent59?.name&&!s.circle.names.includes(t)&&!s.matches.some(m=>m.name===t))
 return pool[heirSeed59(s)%pool.length]
}
// Capture the family once. Future matches and remarriage must not rewrite an adoption.
function rememberChild59(){
 if(!hasHeir59()||g.adoption59?.turn===g.child)return
 const j=g.partner,match=g.matches[j-6]
 let parent=null
 if(g.married&&j>0&&(j<=3||match)){
  const name=match?match.name:g.circle.names[j-1]
  const appearance=match?match.face:g.circle.faces[j]
  const gap=Math.max(72,72+g.child+4*(match?.born||0))
  parent={name,appearance,gap}
 }
 g.adoption59={turn:g.child,name:heirName59(),parent}
}
function parentName59(name){
 return typeof name==='string'&&(friendPool.includes(name)||isSparkName68(name)||['Ece','Mert','Ada'].includes(name))?name:'Ebeveynin'
}
function parentLabel59(j){
 const previous=g.ancestors59?.at?.(-1)
 return !j&&previous?esc(previous.name||'Ebeveynin'):names[j]
}
function heirDetails59(){
 const turns=g.turn-g.child,turn=Math.max(0,turns-72),offset59=calendarOffset59(g)+g.child+72
 const first=heirName59(),surname=g.name.trim().split(/\s+/)
 const name=first+(surname.length>1?' '+surname.at(-1):'')
 const sale=houseSale(g.house)+(vehicle()?vehicleSale(vehicle()[2]):0)+cafeValue()+firmSale()
 const debt=debtTotal()+(g.busDue||0)
 const seed=heirSeed59(g),talent=g.abilities.indexOf(Math.max(...g.abilities))
 return {name:name.slice(0,24).trim(),gender:'',appearance:cleanLook({appearance:g.circle.faces[4],face:4}),
  turn,offset59,years:18+Math.floor(turn/4),minor:turns<72,childAge:Math.floor(turns/4),
  talent,strong:Math.floor(seed/7)%strong.length,weak:Math.floor(seed/41)%weak.length,
  sale,debt,legacy:Math.max(0,g.money+sale-debt)}
}
function heirBanner59(h,full=false){
 const when=full?(h.minor?'18 yaşına geç · ':'')+seasons[calendarSeason59(h)]+' '+calendarYear59(h):'Tahmini miras · '+tl(h.legacy)
 return '<div class="bloodline59">'+avatar(h.appearance,full?h.years:h.childAge,54)+'<div class="fill"><b>'+esc(h.name)+' · '+(full?h.years:h.childAge)+' yaş</b><small>'+when+'</small></div></div>'
}
function legacySummary59(h){
 return '<div class="ledger59">'+pair('Nakit',tl(g.money))+pair('Satış geliri',tl(h.sale))+
  (h.debt?pair('Borçlar','−'+tl(h.debt)):'')+pair('Net miras',tl(h.legacy))+'</div>'+
  '<small>Ev, araç ve işletmeler satılır. Eşyalar ve borçlar devredilmez.</small>'
}
function familyGuide59(){
 return '<div class="childless59"><b>'+(g?.dead?'Çocuğun yok':'Aileni büyüt')+'</b><small>'+
  (g?.dead?'Sonraki hayatında evlat edin. ':'')+'İlişkiler → Eşin → Aileni büyüt</small><small>Seviye 6 · Ayrı daire · '+tl(10000)+'</small></div>'
}
function dynastyProfile59(){
 const past=family59()
 if(!owned58('dynasty')&&!past.length)return ''
 const h=hasHeir59()?heirDetails59():null
 let body=h?heirBanner59(h):familyGuide59()
 if(past.length)body+='<div class="lineage59">'+past.map((a,k)=>
  '<div class="row">'+avatar(cleanLook({appearance:a.appearance,face:0}),a.age,42)+
  '<div class="fill"><b>'+esc(a.name)+'</b><small>'+a.year+' · '+a.age+' yaş · '+esc(a.job||'')+'</small><small>Miras · '+tl(a.legacy)+'</small></div><b>'+(k+1)+'.</b></div>').reverse().join('')+'</div>'
 return fold(sprite58(9,'mini58'),'Hanedan','',pair('Nesil',past.length+1)+body,'family59')
}
function dynastyEnding59(){
 if(!hasHeir59())return familyGuide59()
 const owned=owned58('dynasty'),h=heirDetails59()
 return option(sprite58(9),owned?'Çocuğunla devam et':'Hanedan',heirName59()+' · '+h.childAge+' yaş · '+tl(h.legacy),
  owned?dynastyInfo59:()=>openStore58(1,'dynasty'),'',owned?'heir59':'unlock59')
}
function dynastyInfo59(){
 if(!owned58('dynasty'))return openStore58(1,'dynasty')
 if(g?.dead&&hasHeir59())return prepareHeir59()
 const h=hasHeir59()?heirDetails59():null
 modal('Hanedan','<div class="bloodline59">'+sprite58(9)+'<div class="fill"><b>Nesiller boyu</b><small>Ömrün bitince çocuğunla devam et.</small></div></div>'+
  (h?heirBanner59(h)+legacySummary59(h):familyGuide59())+
  '<small>Çocuğun en erken 18 yaşında başlar. Net mirası ve en güçlü becerinden +2 puan alır.</small>'+
  btn('Mağazaya dön',backShop58),backShop58,'dynasty59')
}
function prepareHeir59(h=heirDetails59()){
 if(!g?.dead||!hasHeir59()||!owned58('dynasty'))return
 const parent=g,slot=activeSlot
 const next=()=>{
  const input=$('heirName59')
  if(!input.value.trim()){input.focus();return}
  h.name=input.value.trim().slice(0,24)
  const back=()=>prepareHeir59(h)
  modal('Yeni nesil',heirBanner59(h,true)+pair('Net miras',tl(h.legacy))+
   '<div class="childless59"><b>Kayıt '+slot+' değişecek</b><small>'+esc(parent.name)+' aile geçmişinde kalır. Eski hayata geri dönemezsin.</small></div>'+
   btn('Eski kaydı indir',download,'btn light')+
   btn('Yeni nesle geç',()=>inherit59(parent,slot,h),'btn accept59')+btn('Vazgeç',ending,'btn light'),back,'dynasty59')
 }
 modal('Hanedan · '+(family59().length+2)+'. nesil',heirBanner59(h,true)+
  '<label class="nameBox">Ad ve soyad<input id="heirName59" autocomplete="off" maxlength="24" value="'+esc(h.name)+'"></label>'+genderPicker68(h)+
  '<div class="tags"><b>'+strong[h.strong][0]+'</b><b class="bad">'+weak[h.weak][0]+'</b><b>+2 '+skills[h.talent]+'</b></div>'+
  legacySummary59(h)+btn('Devam et'+i('arrow-right',18),next,'btn prepare59'),ending,'dynasty59')
 const preview=pop.querySelector('.bloodline59 .fill b')
 $('heirName59').oninput=e=>preview.textContent=(e.target.value.trim()||h.name)+' · '+h.years+' yaş'
}
function heirLife59(h){
 const parent=g.adoption59?.parent
 const circle=generateCircle({name:h.name+' ',bg:0,exclude:parent?.name}),abilities=skills.map((_,j)=>j===h.talent?5:3)
 circle.mother=0
 circle.faces[0]=cleanLook(g)
 circle.father=0
 let parent59=null
 if(parent&&Number.isSafeInteger(parent.gap)&&parent.gap>=72&&parent.gap<=800){
  circle.faces[5]=cleanLook({appearance:parent.appearance,face:5})
  const years=18+Math.floor((h.turn+parent.gap)/4)
  parent59={name:parentName59(parent.name),gap:years-h.years}
  if(years<85)circle.father=h.years+85-years
 }
 const ancestor={name:g.name,gender:cleanGender68(g.gender),age:age(),year:calendarYear59(),legacy:h.legacy,appearance:circle.faces[0],job:jobTitle()}
 const s={...newState(),name:h.name,gender:cleanGender68(h.gender),face:4,appearance:h.appearance,bg:0,strong:h.strong,weak:h.weak,goal:0,abilities,
  turn:h.turn,offset59:h.offset59,home59:g.residence,residence:g.residence,here:g.residence,parent59,ancestors59:[...family59(),ancestor],
  ap:3,energy:85,heart:90,mood:76,skill:35,money:h.legacy,circle,vehicle:-1,purchased:0,
  rel:[0,65,30,0,0,circle.father?72:0],partner:-1,married:false,child:-1,house:0,study:0,degree:false,
  job:-1,rank:0,perf:0,retired:false,worked:0,pension:0,level:1,xp:0,points:0,event:null,goalDone:false,
  used:[],log:[],items:[],records:games.map(()=>0),flags:[],pending:[],recent:[],dead:false}
 cityState(s,true)
 s.log.push([seasons[calendarSeason59(s)]+' '+calendarYear59(s),h.years,'Ailenin '+(s.ancestors59.length+1)+'. neslisin. Mirasın '+tl(h.legacy)+'.'])
 return s
}
function inherit59(parent,slot,h){
 if(g!==parent||slot!==activeSlot||!g.dead||!hasHeir59()||!owned58('dynasty'))return
 const child=heirLife59(h)
 try{
  if(!valid(child)||!canSave||localStorage.getItem(shopKey58)!==shopRaw58)throw Error()
  g=child
  writeLife()
  if(!canSave)throw Error()
 }catch{
  g=parent
  return modal('Kayıt değişmedi','<b>Yeni hayat kaydedilemedi.</b><small>Eski hayatını yedekleyip kaydı yeniden aç.</small>'+btn('Kaydı indir',download)+btn('Geri dön',ending,'btn light'),ending)
 }
 mapFilter='';resultNotice='';pop.close();tickPlay(true);render()
 notify((g.ancestors59.length+1)+'. nesil · '+tl(g.money)+' miras')
}
