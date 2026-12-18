// Simulated prices, per quarter. Benefits only apply while employed/enrolled.
const staffPass=j=>[3,4,10,12,14,17,18].includes(j)
const passName=(j=g.job)=>age()>=65?'65+':staffPass(j)?'Kurum':once('pass')?'Abonman':g.study?'Öğrenci':'Standart'
const covered=j=>['Kurum','65+','Abonman'].includes(passName(j))
const fareFactor=j=>covered(j)?0:(g.study?.5:1)*(1-tierPerk()/10)
const commuteBase=(j,d)=>j<0||d===routesByJob[j]?0:Math.max(150,(city[d][3]===city[routesByJob[j]][3]?550:1050)-routeSaving()*55)
const commuting=(j,d=g.residence)=>Math.ceil(commuteBase(j,d)*fareFactor(j))
const railStops=[0,2,4,5,7,9,11,12,16]
function transit(d,ferry=false){
 const other=city[d][3]!==city[g.here][3],train=railStops.includes(d)&&railStops.includes(g.here)
 const mode=ferry?'Vapur':train?'Tren':other?'Vapur':'Otobüs'
 const en=ferry?5:Math.max(2,(other?11:7)-Math.floor(routeSaving()/2)-(train?1:0))
 const cost=Math.ceil((ferry?85:other?125:65)*fareFactor(g.job))
 const credit=!ferry&&cost>0&&g.money<cost&&g.job>=0&&d===routesByJob[g.job]&&!once('shift')&&!g.busDue
 return {mode,en,bill:credit?0:cost,advanceFare:credit?cost:0}
}
function fareTo(d){const t=transit(d);return g.here===d?[0,0]:[t.en,t.bill]}
function passCenter(back=cityMap){
 const price=g.study?90:180,avoided=commuting(g.job,g.residence)*3,lock=covered(g.job)?(once('pass')?'Bu mevsimde abonmanın aktif.':'Ücretsiz geçiş hakkın var.'):need(0,price*3)
 modal('İstanKart','<div class="passFace"><span>İstanKart</span><strong>'+passName()+'</strong><small>'+esc(g.name)+' · '+(covered(g.job)?'Ücretsiz geçiş':g.study?'%50 indirim':'Tam ücret')+'</small></div>'+
 fold('calendar-days','Kart hakları','',pair('Standart','Tam ücret')+pair('Öğrenci','%50 indirim')+pair('Kurum','İşveren öder')+pair('65 yaş ve üzeri','Ücretsiz')+(tierPerk()?pair('İskele '+currentCard().name,'%'+tierPerk()*10+' ek indirim'):'')+
 '<small>Yol ve işe gidiş otomatik. Enerji harcanır.</small>')+
 option('calendar-days','Mevsimlik abonman',once('pass')?'Aktif · Mevsim sonuna kadar':tl(price*3)+' tek ödeme · 3 ay',()=>detail('Abonman',pair('Peşin ödeme','−'+tl(price*3))+pair('Geçerlilik',date()+' · 1 tur')+(avoided?pair('İşe gidiş · 3 ay',tl(avoided))+pair('Abonmanla fark',tl(avoided-price*3)):'')+'<p>Mevsim sonuna kadar sınırsız biniş. Otomatik yenilenmez.</p>',lock,()=>{
 if(covered(g.job)||need(0,price*3))return
 used('pass');g.money-=price*3;log('İstanKart · Abonman −'+tl(price*3));commit();passCenter(back)
 },'Abonmanı başlat'),lock),back)
}
// Label coordinates are spaced for touch targets on a schematic, not a street map.
const stations=[[66,74],[56,46],[45,28],[44,54],[75,56],[87,90],[66,24],[53,18],[27,19],[16,29],[13,55],[24,47],[36,63],[68,8],[21,39],[51,37],[18,68],[84,65]]
function atlasArt(){
 return '<svg viewBox="0 0 360 500" preserveAspectRatio="none" aria-hidden="true">'+
 '<defs><pattern id="street" width="32" height="43" patternUnits="userSpaceOnUse" patternTransform="rotate(23)"><rect width="32" height="43" fill="#f2e9cf"/><path d="M0 0V43M16 0V43M0 15H32M0 35H32" stroke="#fff" stroke-width="2"/></pattern><pattern id="water" width="32" height="18" patternUnits="userSpaceOnUse"><path d="M6 6q5 3 10 0t10 0" fill="none" stroke="white" opacity=".2"/></pattern><path id="shores" d="M-5 -4H285L267 39L272 70L253 96L263 139L233 165L239 189L210 217L205 265L190 276L119 242L173 289L160 319L123 333L98 327L65 354L46 333L27 347L-5 340Z M339 -5L307 44L313 71L285 108L295 148L260 174L270 201L242 231L238 270L250 285L223 320L225 354L245 386L268 393L295 436L364 470V-5Z"/><clipPath id="coast"><use href="#shores"/></clipPath></defs>'+
 '<rect width="360" height="500" fill="#81cfe5"/><rect width="360" height="500" fill="url(#water)"/><use href="#shores" stroke="#fffce5" stroke-width="6" fill="url(#street)"/>'+
 '<g clip-path="url(#coast)"><path fill="#a3d7ac" d="M0 0H360V296L306 280L252 193L280 117L196 78L135 100L68 65L0 144ZM279 375l25-27 56 13v37l-40 3Z"/><path fill="#85c294" d="M0 0H360V141L277 92L190 43L97 66L37 30L0 70Z"/>'+
 '<path stroke="#f1bf72" stroke-width="6" fill="none" d="M0 285Q72 267 105 188T268 143M20 332Q103 290 152 203T242 0M0 125L73 177L118 238L193 244M80 339L150 294L208 209L195 87M357 462L305 342L246 318L283 230L360 205M360 278L284 315L265 386"/>'+
 '<path stroke="#fff" stroke-width="3" fill="none" d="M12 201L209 104M40 95L136 290M146 0Q119 72 200 170L153 277M37 303L172 330M310 0V210L350 370M252 342L360 441M95 120L214 258"/></g>'+
 '<path d="M217 198L268 216M238 133L297 159" stroke="#60758b" stroke-width="7"/><path d="M217 198L268 216M238 133L297 159" stroke="white" stroke-width="3"/>'+
 '<path d="M39 340Q131 363 235 363L257 275L196 225Q180 348 235 363" stroke="#fff" stroke-dasharray="5 5" stroke-width="2" fill="none"/>'+
 '<g fill="#9fce94" stroke="#fbf7e8" stroke-width="2"><path d="M163 428l8-13 7 9-7 12Z M190 430l13 5-6 10Z M207 454l14-12 10 23-9 7Z"/></g>'+
 '<g fill="#1a7087" font-size="10" font-weight="900" letter-spacing="3"><text x="23" y="413">MARMARA</text><text transform="translate(227 273) rotate(-81)">BOĞAZ</text></g><g transform="translate(25 38)"><circle r="16" fill="#fff" opacity=".8"/><path fill="#d85655" d="M0 -12L5 3L0 0L-5 3Z"/><path fill="#36516c" d="M0 12L5 3L0 0L-5 3Z"/></g></svg>'
}
function cityMap(){
 const pins=stations.map(([x,y],d)=>btn((d===g.here?i('map-pin',12):d===g.residence?i('home',12):routesByJob[g.job]===d?i('work',12):'')+town(d),()=>selectTown(d),'stopPin'+(mapFilter&&!around(d).some(r=>r[2].includes(mapFilter))?' outsideType':'')+(d===g.here?' here':''),false,town(d)).replace('<button ','<button style="left:'+x+'%;top:'+y+'%" data-town="'+d+'" ')).join('')
 modal('İstanbul'+(mapFilter?' · '+categories[mapFilter][1]:''),'<div class="metroAtlas">'+atlasArt()+pins+'<div id="quote"></div></div><div class="mapCaption">'+btn(i('calendar-days',15)+' İstanKart · '+passName(),()=>passCenter(),'cardLink')+btn(i('home',17)+' '+town(g.residence),()=>selectTown(g.residence),'cardLink',false,'Eve dön')+'</div>',null,'atlasSheet')
}
function selectTown(d){
 const box=$('quote')
 if(!box)return
 const {mode,en,bill,advanceFare}=transit(d),here=g.here===d,lock=need(en,bill)
 const selected=box.dataset.selected===String(d)
 pop.querySelectorAll('[data-town]').forEach(el=>el.classList.toggle('selected',!selected&&Number(el.dataset.town)===d))
 box.dataset.selected=selected?'':String(d)
 if(selected){box.innerHTML='';return}
 box.className=stations[d][1]>50?'north':'south'
 box.innerHTML=btn('<span class="fill"><strong>'+town(d)+' · '+(here?'Buradasın':mode)+'</strong><small>'+(mapFilter?around(d).filter(r=>r[2].includes(mapFilter)).map(r=>r[0]).join(' · ')||'Bu kategoride etkinlik yok':city[d][6]+' · '+amenities[d].map(k=>amenityList[k][0]).join(' · '))+'</small>'+(here?'':'<span class="fareLine">'+i('energy',16)+' −'+en+' &nbsp; '+(advanceFare?tl(advanceFare)+' avans':bill?'−'+tl(bill):'0 ₺ · '+passName()) +'</span>')+'</span><b>'+(here?'Dön':lock?(g.energy<en?'Enerji az':'Para az'):'Yola çık')+'</b>',()=>here?closePage():depart(d),'goQuote',!here&&!!lock)+iconBtn('x','Seçimi kapat',()=>selectTown(d),'plain')
}
function cross(d,ferry=false,arrival=null){
 if(d===g.here)return closePage()
 const {mode,en,bill,advanceFare}=transit(d,ferry)
 detail(town(d),pair(mode,city[d][5])+spend(en,bill)+(advanceFare?pair('Mevsim sonu kesilecek bilet',tl(advanceFare)):bill?'':pair('İstanKart',passName()))+riskHint(-en)+(ferry?'<span class="tags">'+impact({mood:10})+'</span>':''),need(en,bill),()=>depart(d,ferry,arrival),ferry?'Vapura bin':'Yola çık')
}
function depart(d,ferry=false,arrival=null){
 const {mode,en,bill,advanceFare}=transit(d,ferry)
 if(g.here===d||need(en,bill)||pop.classList.contains('commute'))return
 const origin=town(g.here)
 if(advanceFare)g.busDue=advanceFare
 if(age()>=40&&!once('travel57'))used('travel57');g.here=d;mapFilter='';adjust({energy:-en,money:-bill,mood:ferry?10:0})
 log(origin+' → '+town(d)+' · '+mode+' · −'+en+' enerji · '+(advanceFare?tl(advanceFare)+' bilet avansı':tl(bill))+(ferry?' · +10 mutluluk':''));commit()
 const ship=mode==='Vapur',train=mode==='Tren'
 const windows=Array.from({length:5},(_,k)=>'<rect x="'+(22+k*20)+'" y="35" width="15" height="11" rx="3" fill="#17415d"/>').join('')
 const body=ship?'<path fill="#344a63" d="M37 30V10H51V30M77 30V10H91V30"/><path fill="#faf7e9" d="M14 54V29H119V54Z"/><path fill="#273d57" d="M1 51H139L116 72H23Z"/><path stroke="#ff784a" stroke-width="6" d="M9 57H130"/>':'<path fill="'+(train?'#fff':'#ffbf33')+'" d="M8 64V24Q8 17 17 17H102Q118 17 131 47V64Z"/><path stroke="#df5846" stroke-width="5" d="M9 53H130"/><circle cx="31" cy="63" r="9" fill="#213d52"/><circle cx="106" cy="63" r="9" fill="#213d52"/>'+(train?'<path d="M48 17L70 4L93 17M0 4H140" stroke="#31506a" stroke-width="3" fill="none"/>':'')
 modal(mode,'<div class="journey '+(ship?'seaRoad':'')+'"><strong>'+origin+' → '+town(d)+'</strong><div class="skyline"></div><svg viewBox="0 0 140 82">'+body+windows+'</svg></div>',null,'commute')
 const timer=setTimeout(()=>{if(arrival)arrival();else closePage()},matchMedia('(prefers-reduced-motion: reduce)').matches?350:1250)
 stopGame=()=>clearTimeout(timer)
}
