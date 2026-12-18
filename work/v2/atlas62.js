// The same index supplies the local signs, the atlas and the activity finder.
// A season key can include a relationship suffix (e.g. before meeting the photographer).
function pending62(t){
 return t&&!once('act:'+t)&&!g.used.some(key=>key.startsWith('act:'+t+'rel'))
}
function mapAct62(icon,title,...rest){return pending62(title)?act(icon,title,...rest):''}
const legendTag62=n=>practice60(n).level===4?'<span class="legend62">'+i('crown',15)+'Efsane</span>':''
const gameTitle62=n=>games[n]+legendTag62(n)
const publicGame62=n=>jobAccess(n)?'':gameOption(n)
const availableGame62=n=>!jobAccess(n)&&!once('game'+n)&&acts[n]
const studentWork62=()=>g.study&&g.job<0&&!g.retired&&!once('studentWork55')
const workshops62=()=>!once('workshop')&&g.abilities.some(v=>v<10)
const plans62=()=>[!once('holiday')&&'Ada tatili',!flag('language')&&'Yurt dışında dil eğitimi'].filter(pending62)
function workNames62(){
 const n=jobs[g.job]?.game
 return n==null?[]:[!once('game'+n)&&acts[n],!once('shift')&&'Vardiyayı tamamla',[0,6].includes(g.job)&&!once('extra')&&'Ek vardiya al'].filter(Boolean)
}
function around(d=g.here){
 const rows=[],c=city[d]
 function add(label,fn,fields,site=fn.name){
  const groups={}
  for(const [k,names] of Object.entries(fields)){
   const entries=names.filter(pending62)
   if(entries.length)groups[k]=entries
  }
  if(Object.keys(groups).length)rows.push([label,fn,Object.keys(groups),Object.values(groups).flat(),groups,site])
 }
 const origin=d!==localId()?[]:g.bg===3?['Kepengi aç',g.stall<6&&'Dükkânı geliştir']:[originRows62()[0]]
 add(g.bg===3&&d===localId()?'Dükkân':c[5],borough,{[c[10]]:[c[6],d===14&&availableGame62(9)],origin})
 if(d===0){
  if(g.archive<3)add('Gar',station,{learn:['Garın hikâyesini araştır']})
  if(!once('ferry62'))add('İskele',pier,{fun:['Vapurla karşıya geç']})
 }
 if(d===1)add('Kafe',cafe,{care:['Kahve molası'],fun:['Felekten bir gece']})
 if(d===2)add('Çarşı',shop,{care:['Sağlık kontrolü'],fun:plans62()})
 if(d===3)add('Sahne',stage,{earn:[availableGame62(6)],social:[!flag('rehearsed')&&names[2]+' ile prova yap']})
 if(d===4)add('Kampüs',campus,{learn:[!g.degree&&(g.expired55?'Telafi dersi':!studentRecord55()&&'Üniversiteye kaydol'),'Kütüphanede çalış',availableGame62(1),!has('course')&&'Meslek sertifikası',workshops62()&&'Beceri atölyeleri'],earn:studentWork62()?['Kütüphane nöbeti','Ders asistanlığı']:[]})
 if(d===6)add('Sahil',pier,{fun:['Sokak kedilerini besle']})
 if(d===8)add('Park',park,{care:[availableGame62(3),'Uzun yürüyüş'],social:[!flag('ada')&&'Mahalle etkinliğine katıl']})
 if(d===11)add('Yeraltı',underworld,{dark:['Arka Oda','Karaborsa',!once('dark')&&!g.suspended&&'Şüpheli işler']})
 if(d===12&&g.ticket<0)add('Gişe',arcadeHall,{fun:[drawName]})
 if(d===13)add('İskele',pier,{earn:[availableGame62(2)]})
 if(d===15)add('Stüdyo',stage,{earn:[availableGame62(7)]})
 if(d===g.residence)add('Evim',home,{care:['Dinlen'],learn:['Kendi başına çalış'],social:['Mahallede gönüllü ol',!flag('grant')&&'Dayanışma bursu'],fun:['Hobine zaman ayır',has('cat')&&'Kedinle oyna']})
 if(projectAt(d)){
  const j=routeIndex(d),[,repeat,steps]=circuits[j]
  add('Proje',project,{earn:[steps[g.trips[j]]?.[1]||repeat]})
 }
 if(g.job>=0&&d===routesByJob[g.job])add('İş yerim',jobDesk,{earn:workNames62()})
 for(const entry of localScenes64[d])if(!once('local64:'+entry.id)){
  const s=episode65(entry)
  add(s.label,()=>localVenue64(d,s),{[s.cat]:[s.title]},s.id)
 }
 return rows
}

const listAt62=(d,k='')=>around(d).flatMap(([label,open,,,groups])=>
 Object.entries(groups).filter(([cat])=>!k||cat===k).flatMap(([cat,names])=>names.map(t=>({d,label,open,cat,t}))))
function blockedAt62(t,d){
 const n=acts.indexOf(t)
 if(n>=0&&!jobAccess(n)&&n!==9)return gameLock(n)
 if(t==='Kütüphanede çalış'&&!g.study)return 'Öğrenci ol'
 if(t==='Ders asistanlığı'&&g.stampsStudy<2)return '2 kredi'
 if(t==='Dayanışma bursu'&&g.ethic<25)return '25 vicdan'
 if(t==='Meslek sertifikası'&&g.level<3)return 'Seviye 3'
 if(t==='Beceri atölyeleri'&&g.level<2)return 'Seviye 2'
 if(t==='Karaborsa'&&!g.shadow)return 'İlk işi tamamla'
 if(t.endsWith(' ile prova yap')&&g.rel[2]<40)return '40 yakınlık'
 if(t==='Dinlen'&&g.energy===100&&d===g.here)return 'Enerjin tam'
 if(t==='Ada tatili'&&g.level<3)return 'Seviye 3'
 if(t==='Yurt dışında dil eğitimi'&&g.level<5)return 'Seviye 5'
 return ''
}
function cityMap(){
 const pins=stations.map(([x,y],d)=>{
  const pool=listAt62(d,mapFilter)
  const icon=d===g.here?'map-pin':d===g.residence?'home':routesByJob[g.job]===d?'work':''
  const muted=!pool.length?' outsideType':''
  const lead=pool.find(x=>!blockedAt62(x.t,d))||pool[0]
  const cue=icon?i(icon,12):lead?catIcon(lead.cat,13):''
  return btn(cue+town(d),()=>selectTown(d),'stopPin'+muted+(d===g.here?' here':''),false,town(d)).replace('<button ','<button style="left:'+x+'%;top:'+y+'%" data-town="'+d+'" ')
 }).join('')
 const bar=btn(i('search',17)+'Etkinlik bul',finder62,'find62')+passportButton63()+(mapFilter?btn(catIcon(mapFilter,15)+categories[mapFilter][1]+i('x',14),()=>{filterBy('');cityMap()},'filter62'):btn(i('calendar-days',16)+' İstanKart',()=>passCenter(),'cardLink',false,'İstanKart · '+passName()))
 const aid=g.here!==8&&transit(8).fareKey==='parkFare62'
 const caption=btn(i('home',16)+town(g.residence),()=>selectTown(g.residence),'cardLink',false,'Eve dön')+(g.job>=0?btn(i('work',15)+town(routesByJob[g.job]),()=>selectTown(routesByJob[g.job]),'cardLink',false,'İş yerim'):'')+(aid?btn(i('heart',15)+'Park · Avans',()=>selectTown(8),'cardLink'):btn(i('school',15)+'Kampüs',()=>selectTown(4),'cardLink'))
 modal('İstanbul','<div class="tools62">'+bar+'</div><div class="metroAtlas">'+atlasArt()+pins+'<div id="quote"></div></div><div class="mapCaption">'+caption+'</div>',null,'atlasSheet')
}
function selectTown(d,item=null){
 const box=$('quote')
 if(!box)return
 const {mode,en,bill,advanceFare,ticket63}=transit(d),here=g.here===d,lock=!here&&need(en,bill)
 const selected=!item&&box.dataset.selected===String(d)
 pop.querySelectorAll('[data-town]').forEach(el=>el.classList.toggle('selected',!selected&&Number(el.dataset.town)===d))
 box.dataset.selected=selected?'':String(d)
 if(selected){box.innerHTML='';return}
 box.className=stations[d][1]>50?'north':'south'
 const entries=item?[item]:listAt62(d,mapFilter)
 const list=entries.map(({t,cat})=>{
  const limit=blockedAt62(t,d)
  return '<span class="route62'+(limit?' restricted62':'')+'">'+catIcon(cat,14)+t+(!item&&t===city[d][6]&&stampOpen63(d)?i('stamp',14):'')+(limit?i('lock-keyhole',13):'')+'</span>'
 }).join('')||'<small>'+(mapFilter?'Bu filtrede etkinlik yok.':'Bu mevsim tamamlandı.')+'</small>'
 const fare=here?'':('<span class="fareLine">'+(item?'Yol ':'')+i('energy',16)+' −'+en+' · '+(advanceFare?tl(advanceFare)+' avans':bill?'−'+tl(bill):ticket63?'Keşif bileti':'0 ₺')+'</span>')
 const action=here?(item?'Aç':'Dön'):lock?(g.energy<en?'Enerji az':'Para az'):'Yola çık'
 const previous=mapFilter
 const arrival=item?()=>{
  filterBy(previous);mapFilter=item.cat
  try{item.open()}finally{mapFilter=previous}
 }:null
 box.innerHTML='<div class="between"><strong>'+town(d)+' · '+(here?'Buradasın':mode)+'</strong>'+iconBtn('x','Seçimi kapat',()=>selectTown(d),'plain')+'</div><div class="routeList62">'+list+'</div>'+discoveryQuote63(item)+
 (item&&blockedAt62(item.t,d)?'<small>'+blockedAt62(item.t,d)+'</small>':'')+
 btn(fare+'<b>'+action+'</b>',()=>here?(arrival?arrival():closePage()):depart(d,false,arrival),'goQuote',!!lock)
}
const searchKey62=s=>s.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i')
function finder62(){
 const all=city.flatMap((_,d)=>listAt62(d)).sort((a,b)=>a.t.localeCompare(b.t,'tr'))
 const keys=['',...Object.keys(categories)]
 let category=mapFilter
 function pickCategory(k){
  category=k
  $('choose62').querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(k===keys[j])))
  update()
 }
 function update(){
  const term=searchKey62($('search62').value.trim())
  let count=0
  $('found62').querySelectorAll('button').forEach((el,j)=>{
   const {t,label,d,cat}=all[j]
   el.hidden=!!((category&&cat!==category)||!searchKey62(t+' '+label+' '+town(d)).includes(term))
   if(!el.hidden)count++
  })
  $('nothing62').hidden=count>0
  $('found62').scrollTop=0
 }
 const filters=keys.map(k=>btn(k?catIcon(k,19):'Tümü',()=>pickCategory(k),'key62',false,k?categories[k][1]:'Tümü')).join('')
 const items=all.map(item=>{
  const {t,d,cat}=item
  return btn(catIcon(cat,16)+'<span>'+t+'</span>'+(blockedAt62(t,d)?i('lock-keyhole',14):'')+'<small>'+town(d)+'</small>'+i('chevron-right',15),()=>{filterBy(category);cityMap();selectTown(d,item)},'result62')
 }).join('')
 modal('Etkinlik bul','<label class="search62">'+i('search',18)+'<input id="search62" type="search" placeholder="Etkinlik veya semt" autocomplete="off" aria-label="Etkinlik veya semt"></label><div id="choose62">'+filters+'</div><div id="found62">'+items+'<p id="nothing62">Bu mevsim eşleşme yok.</p></div>',cityMap,'atlasSheet finder62')
 $('search62').oninput=update
 pickCategory(category)
}
