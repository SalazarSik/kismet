const $=id=>document.getElementById(id),pop=$('popup'),pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(x,max=100)=>Math.max(0,Math.min(max,x)),fmt=n=>Math.round(n).toLocaleString('tr-TR'),tl=n=>fmt(n)+' ₺',esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const seasons=['İlkbahar','Yaz','Sonbahar','Kış'],seasonIcons=['flower','summer','fall','winter'],stats={heart:'Sağlık',mood:'Mutluluk',energy:'Enerji',skill:'Bilgi'},colors=['#ff777f','#ffd056','#64d5a1','#90a2fa'],skills=['İletişim','Mantık','Yaratıcılık','Çeviklik','İrade'],baseKey='biromur_kadikoy_2'
let g,draft,creating=false,sound=true,ctx,stopGame=null,resultNotice='',ui={},seq=0,toastTimer,canSave=true
function hook(f){ui[++seq]=f;return 'data-f="'+seq+'"'}
const btn=(label,f,cls='btn',disabled=false,tip='')=>'<button '+hook(f)+' class="'+cls+'" '+(disabled?'disabled ':'')+(tip?'aria-label="'+tip+'" title="'+tip+'"':'')+'>'+label+'</button>'
const iconBtn=(k,title,f,c='square')=>btn(i(k,20),f,c,false,title)
function noticeDot66(label='Bildirim'){
 return '<span class="noticeDot66" role="img" aria-label="'+esc(label)+'"></span>'
}
function option(k,t,d,fn,block='',extra=''){
 const dot=extra.split(' ').includes('notice66')?noticeDot66():''
 return btn((k.startsWith('<')?k:i(k,29))+'<div class="fill">'+t+(d?'<small>'+d+'</small>':'')+(block?'<small class="bad">'+block+'</small>':'')+'</div>'+dot+i(block?'lock-keyhole':'chevron-right',18),fn,'pick '+extra+(block?' disabled':''),!!block&&!extra.split(' ').includes('inspect'))}
function portrait(n,age=18,s=64){return '<div class="face '+(n>3?'more':'')+'" style="--x:'+((n%4)*100/3)+'%;--y:'+((age>=68?3:age>=48?2:age>=31?1:0)*100/3)+'%;--s:'+s+'px"></div>'}
const age=()=>18+Math.floor(g.turn/4),date=()=>seasons[calendarSeason59()]+' '+calendarYear59(),jobTitle=()=>g.retired?'Emekli':g.job>=0?jobs[g.job].titles[g.rank]:g.study?'Öğrenci':'İş arıyor'
const bar=(v,c)=>'<div class="meter"><div style="--color:'+c+';width:'+clamp(v)+'%"></div></div>'
function tone(n=520,d=.07){if(!sound)return;try{ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume();let o=ctx.createOscillator(),v=ctx.createGain();o.frequency.value=n;o.type='sine';o.connect(v);v.connect(ctx.destination);v.gain.value=.055;v.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+d);o.start();o.stop(ctx.currentTime+d)}catch{}}
function notify(s){clearTimeout(toastTimer);$('toast').textContent=s;$('toast').className='show';toastTimer=setTimeout(()=>$('toast').className='',2600)}
function modal(title,content,back=null,cls=''){if(stopGame){stopGame();stopGame=null}
pop.className=cls;$('pane').innerHTML=(creating?'':'<div class="head row">'+(back?iconBtn('arrow-left','Geri',back,'plain'):'')+'<h2 class="fill" id="title">'+title+'</h2>'+(decisionPending()?'':iconBtn('x','Kapat',closePage,'plain'))+'</div>')+'<div class="stack">'+content+'</div>'
if(!pop.open)pop.showModal();pop.scrollTop=0}
function closePage(){if(creating)return;if(decisionPending())return reply();if(stopGame){stopGame();stopGame=null}pop.close();if(g?.dead)ending()}
function save(){rememberChild59();trackMedals60();writeLife()}
function log(msg){g.log.unshift([date(),age(),msg])}
function commit(){tickPlay();if(!g.school52)discover();save();render()}
function init(){
startExtras()
document.addEventListener('click',e=>{const b=e.target.closest('button[data-f]');if(b&&!b.disabled){tone(420,.045);ui[b.dataset.f]?.()}else if(e.target===pop&&!e.target.closest('#pane')&&(e.clientX<pop.getBoundingClientRect().left||e.clientX>pop.getBoundingClientRect().right||e.clientY<pop.getBoundingClientRect().top||e.clientY>pop.getBoundingClientRect().bottom))closePage()})
pop.oncancel=e=>{e.preventDefault();closePage()}
$('load').onchange=loadFile
bootMenu()}
function render(){
if(g.school52){syncCircle();return}
if(!g.medals60)trackMedals60()
syncCircle();ui={};let season=calendarSeason59()
renderCity(season)
}
const strong=[['Girişken','İlişkilerde +3 yakınlık. Mülakatta özel diyalog.'],['Meraklı','Bilgi kazanımına +3. Araştırmalarda avantaj.'],['Sportif','Koşu, yürüyüş ve balıkta 6 daha az enerji harca.'],['Yaratıcı','Uygulamalı işlerde %25 fazla gelir.'],['Disiplinli','Etkinliklerde 3 ek deneyim kazan.']]
const weak=[['İçe kapanık','Sosyal planlar 5 ek enerji götürür.'],['Savurgan','Aylık temel giderin 1.500 ₺ artar.'],['Mükemmeliyetçi','Başarısız sınav ve denemelerde 6 mutluluk kaybet.'],['Gece kuşu','Her mevsim 8 daha az enerji yenile.'],['Sabırsız','Okurken mevsim başına 3 mutluluk kaybet.']]
const goals=[['Mülk','Bir ev satın al.',()=>g.house>=3],['Kariyer','Bir mesleğin en yüksek rütbesine ulaş.',()=>g.rank===3],['Aile','Evlen ve eşinle yakınlığını 90’a çıkar.',()=>g.married&&g.rel[g.partner]>=90],['Beceri','Üç farklı beceriyi 7. seviyeye getir.',()=>g.abilities.filter(x=>x>=7).length>=3],['Servet','Hesabında 1.000.000 ₺ biriktir.',()=>g.money-(g.cashLoan?g.installment*g.term*3:0)>=1e6]]
function create(){creating=true;tabPart=0;draft={fromSix:true,appearance:look(),name:'Deniz Kaya',gender:'',face:0,bg:0,strong:0,weak:3,goal:0,abilities:[2,2,2,2,2]};startAge54()}
function wizard(n){
let d=draft,titles=['Karakterini yarat','Nasıl büyüdün?','Seni ne tanımlar?','Becerilerini dağıt','Hayalin ne?']
let list=(a,key,compact=false)=>'<div class="'+(compact?'traits':'choices')+'">'+a.map(([title,desc,extra],j)=>btn('<div class="fill">'+title+'<small>'+desc+'</small>'+(typeof extra==='string'?'<small>'+extra+'</small>':'')+'</div>'+(j===d[key]?i('check',17):''),()=>{d[key]=j;let y=pop.scrollTop;wizard(n);pop.scrollTop=y},'choice '+(j===d[key]?'selected':''))).join('')+'</div>'
let v='<div class="between"><div class="row">'+charm(38)+'<strong>'+esc(gameTitle)+'</strong></div><div class="row"><small>'+(n+1)+' / 5</small>'+iconBtn('x','Vazgeç',backFromWizard,'plain')+'</div></div><div class="steps">'+titles.map((a,j)=>'<div class="'+(j<=n?'lit':'')+'"></div>').join('')+'</div><h2 tabindex="-1" autofocus id="title">'+titles[n]+'</h2>'
let left=15-d.abilities.reduce((a,b)=>a+b,0)
if(n===0)v+='<div id="look">'+editor()+'</div><label class="nameBox">Adın ve soyadın<input autocomplete="off" maxlength="24" id="name" value="'+esc(d.name)+'" placeholder="İsim gir"></label>'+genderPicker68(d)
if(n===1)v+=backgroundCards(d)
if(n===2)v+='<h3>Güçlü yanın</h3>'+traitPicker(d,'strong',strong)+'<h3>Zorlandığın yön</h3>'+traitPicker(d,'weak',weak)
if(n===3)v+='<small>Geçmiş bonusların sonradan eklenir.</small><div class="badge">Kalan puan · '+left+'</div>'+abilityUI(d.abilities,left,()=>wizard(3),true)
if(n===4)v+=list(goals,'goal')+'<div class="panel row">'+avatar(d.appearance,18,50)+'<div class="fill"><b>'+esc(d.name)+'</b><small>'+[bg[d.bg].title,strong[d.strong][0],weak[d.weak][0]].join(' · ')+'</small></div></div>'
v+='<div class="row">'+(n?iconBtn('arrow-left','Geri',()=>wizard(n-1)):iconBtn('arrow-left','Başlangıç yaşı',startAge54,'plain'))+btn((n===4?'Hayata başla':n===3&&left?'Otomatik dağıt ve ilerle':'Devam et')+i('arrow-right'),()=>{if(!d.name.trim()){ $('name').focus();return }if(n===3)while(left-->0)d.abilities[d.abilities.indexOf(Math.min(...d.abilities))]++;if(n===4)acceptDraft();else wizard(n+1)},'btn fill')+'</div>'
modal('',v,'','creator');if(n===0){$('name').oninput=e=>d.name=e.target.value;$('name').onfocus=e=>e.target.select()}}
function abilityUI(a,points,refresh,fresh=false){return skills.map((s,j)=>'<div class="row"><div class="fill">'+s+' · '+a[j]+'<small>'+skillTips[j]+'</small>'+bar(a[j]*10,colors[j%4])+'</div>'+(fresh?btn(i('minus',16),()=>{a[j]--;refresh()},'square',a[j]<=1,s+' azalt'):'')+btn(i('plus',16),()=>{a[j]++;if(!fresh){g.points--;checkGoal();commit()}refresh()},'square',!points||a[j]>=(fresh?5:10),s+' artır')+'</div>').join('')}
function startLife(){
const b=draft.bg,path=bg[b],circle=generateCircle(draft)
g={...newState(),...draft,name:draft.name.trim(),turn:0,ap:3,energy:85,heart:90,mood:76,skill:path.knowledge||35,money:path.cash,circle,vehicle:-1,purchased:0,rel:[circle.mother?80:0,...path.bonds,0,0,circle.father?72:0],partner:-1,married:false,child:-1,house:0,study:path.study||0,degree:false,job:-1,rank:0,perf:0,retired:false,worked:0,pension:0,level:1,xp:0,points:0,event:'intro'+b,goalDone:false,used:[],log:[],items:[...(path.items||[])],records:games.map(()=>0),flags:[...(path.flags||[])],pending:[],recent:[],dead:false}
cityState(g,true);g.abilities[path.talent]+=path.bonus||1
syncCircle();creating=false;pop.close();
if(g.fromSix){delete g.fromSix;g.school52={picks:[],bells:[],result:false,played:null};if(g.growing54){g.rhythm56=true;
 campusState(g.school52).cash=160
 Object.assign(g,{money:0,study:0,items:[],flags:[],archive:0,skill:0,abilities:[2,2,2,2,2]})
}
tickPlay();save();return schoolPage()}
log(path.story+' Hayalin “'+goals[g.goal][0]+'”.');commit();tone(760,.3);mapFilter='';mapChips();$('labels').innerHTML=cityButtons();reply()}

const has=s=>g.items.includes(s),flag=s=>g.flags.includes(s),mark=s=>{if(!flag(s))g.flags.push(s)},once=s=>g.used.includes(s),used=s=>g.used.push(s)
const skillVal=j=>g.abilities[j]+(j===1?gearRank('pc'):j===3?gearRank('shoes'):0)
const pair=(k,v)=>'<div class="between"><span>'+k+'</span><b>'+v+'</b></div>'
function wallet(){modal('Cüzdan',bankLink()+budget()+financeTools()+option('istanKart67','İstanKart','',()=>passCenter(wallet))+fold('calendar-days','Hesap geçmişi','',ledger())+fold('shopping-bag','Kısayollar','',option('work','Kariyer','',career)+option('home','Konut','',housing)+marketLink()),null,'walletSheet')}
const skillTips=['Diyalog ve müşteri ilişkileri','Araştırma ve yazılım','Tasarım ve sahne sanatları','Koşu, ulaşım ve refleks','Odaklanma ve alışkanlıklar'];
const iText=(k,t)=>'<span class="row">'+i(k)+t+'</span>'
function gain(n){g.xp+=n;while(g.xp>=xpNeed()){g.xp-=xpNeed();g.level++;if(g.points+g.abilities.reduce((a,b)=>a+b,0)<50)g.points++;resultNotice+=' Seviye '+g.level+'!';log('Seviye '+g.level+' oldun.');tone(950,.4)}}
function checkGoal(){if(!g.goalDone&&goals[g.goal][2]()){g.goalDone=true;resultNotice+=' Hayalin gerçekleşti! +100 DP.';log(goals[g.goal][0]+' hayalin gerçekleşti.');gain(100)}}
function adjust(e,actual=null){let tags=[]
for(let [k,v] of Object.entries(e)){
let rel=k.startsWith('rel'),j=+k.slice(3),before=rel?g.rel[j]:g[k]
if(k==='skill'&&v>0&&g.strong===1)v+=3
if(rel&&v>0&&g.strong===0)v+=3
if(k==='money')g.money+=v;else if(rel)g.rel[j]=clamp(before+v);else g[k]=clamp(before+v)
let delta=(rel?g.rel[j]:g[k])-before
if(actual&&delta)actual[k]=delta
if(delta)tags.push(impact({[k]:delta},true))
}return tags.join('')}
function result(title,msg,e={},xp=15,ap=1,after=closePage,label='Haritaya dön',paid=0,stamp=null){
const pointsBefore=g.points,seen=g.seen
resultNotice='';let tags=(paid?impact({energy:-paid},true):'')+adjust(e)
if(ap&&g.strong===4)xp+=3
if(stamp)xp+=stamp.xp
gain(xp);log(msg+(stamp?' '+stampMessage63(stamp):''));checkGoal();commit()
const opened=seen?.length?g.seen.filter(name=>!seen.includes(name)):[]
const unlocks=opened.length?fold('star','Yeni açılanlar'+noticeDot66(),'',opened.map(name=>'<b>'+esc(name)+'</b>').join('')):''
modal(title,'<p>'+msg+'</p><div class="tags">'+tags+(xp?'<b>+'+xp+' DP</b>':'')+'</div>'+(stamp?stampResult63(stamp):'')+(resultNotice?'<div class="panel">'+resultNotice+'</div>':'')+unlocks+btn(label+i('arrow-right'),after,'btn wide')+(g.points>pointsBefore?btn('Beceri puanı dağıt',()=>character(1),'btn light'):''))
}
function nextPage(){if(decisionPending())return reply()
modal('Mevsimi geç',stepOfSeason()+lowEnergy58()+studentNotice55()+cafeWarning()+(g.energy>=30?'<div class="spare">'+i('energy',20)+'Enerjin var. Yine de geçecek misin?</div>':'')+budget()+'<div class="row turnKeys">'+btn('Haritaya dön',closePage,'btn light fill')+btn('İlerle'+i('fast-forward',18),advance,'btn fill')+'</div>',null,'turnSheet')
}
const recovery=()=>48+(powerLeft59()?25:0)-strain55(3,8)-(g.job>=0?6:0)-(g.study?(g.job>=0?-3:4):0)+(g.energy<15?9:0)+(has('bed')?10:0)+(has('renovation')?10:0)
function advance(){
if(g.dead)return ending()
const inside=g.locked>0
if(decisionPending()&&!inside)return reply()
if(clockReady&&!inside)rememberSeason58()
const prior={...g}
const plan=monthlyPlan()
let cash=plan.cash,low=g.energy<15,notes=[],old=age();resultNotice=''
g.history.unshift([date(),plan.earned*3,plan.out]);g.history=g.history.slice(0,8);adjust({money:cash,energy:recovery(),heart:-(inside?healthLoss(100,100):healthLoss()),mood:(cash<0?-3:0)+(g.money+cash<0?-6:0)+(has('cat')?3:0)+housingBoost(g.house)+(has('renovation')?2:0)-(g.study?strain55(4,3):0)-(g.job>=0?3:1)-(low?2+g.fatigue:0)})
g.fatigue=low?Math.min(2,g.fatigue+1):0
settleLoans(plan,notes)
g.turn++;marketNotice52(notes);monthlyHooks(notes) 
if(old!==age())notes.push(age()+' yaşına girdin.')
seasonWork(notes)
advanceUniversity55(inside,notes)
if(g.child>=0&&(g.turn-g.child)%4===0)notes.push(heirName59()+' '+(g.turn-g.child)/4+' yaşına girdi.')
if(has('cat')&&g.turn-g.catStart===60){g.items=g.items.filter(x=>x!=='cat');notes.push('On beş yılın ardından kedine veda ettin.');g.mood=clamp(g.mood-12)}
for(const [k,label] of [['mother','Anneni kaybettin'],['father',g.parent59?parentName59(g.parent59.name)+' hayatını kaybetti':'Babanı kaybettin']])if(age()===g.circle[k]&&age()!==old){notes.push(label+'. Mahallede her köşe onu hatırlatıyor.');g.mood=clamp(g.mood-18)}
g.rel=g.rel.map((v,j)=>clamp(v-(once('met'+j)?0:g.partner===j?4:1)))
bondSeason61(notes)
idleFirm(notes)
if(!inside)chapterSeason57(notes)
g.used=[]
spouseQuarter(notes)
if(inside){g.served++;g.locked--;notes.push('Cezaevi · '+g.locked+' mevsim kaldı.')}
rollover(notes)
reviewCard(notes)
if(low)notes.push('Uykusuzluk seni yıprattı. Biraz dinlenmelisin.')
if(!g.heart||age()>=103||(age()>=72&&Math.random()<(age()-71)*.0015+(100-g.heart)*.00038))g.dead=true
notes.push('Mevsimlik bütçe farkın '+tl(cash)+'.');log(notes.join(' '));checkGoal()
if(inside&&g.locked&&!g.dead)return
if(inside){g.locked=0;delete g.caseInfo}
g.event=g.dead?null:chooseEvent()
if(g.event){
 const changes=Object.entries(stats).map(([k,title])=>{const diff=g[k]-prior[k];return diff?title+' '+(diff>0?'+':'−')+Math.abs(diff):''}).filter(Boolean)
 g.seasonNotes=[changes.join(' · '),...notes.slice(0,-1),(cash>0?'+':'')+tl(cash)]
}
commit()
if(g.dead)return ending()
if(!inside)reply()
}
function ending(){modal('Bir ömrün hikâyesi','<div class="row">'+avatar(g.appearance,age(),84)+'<div class="fill"><h2>'+esc(g.name)+'</h2>'+age()+' yıl · Seviye '+g.level+'</div></div><p>'+ (g.heart?'Hayatın sona erdi.':'Sağlığını kaybettin ve hayatın sona erdi.')+' '+(g.goalDone?'Hayalini gerçekleştirdin.':'Hayalin “'+goals[g.goal][0]+'” idi.')+'</p>'+dynastyEnding59()+chapterMedals57()+pair('Bakiye',tl(g.money))+debtLine()+pair('Borç sonrası nakit',tl(g.money-debtTotal()-(g.busDue||0)))+pair('Aktif oyun süresi',playTime())+pair('Çalışma hayatın',g.worked*3+' ay')+(g.served?pair('Cezaevinde',g.served*3+' ay'):'')+(loadSeason58()?btn('Zamanı geri al',()=>openStore58(2,'time'),'btn light'):'')+btn('Ana menü ve kayıtlar',showHome)+btn('Anılarını oku',diary,'btn light')+btn('Kaydı indir',download,'btn light'))}
function help(){modal('Nasıl oynanır?',brandIdentity()+[
['city','Haritada semt seçip ücret kartına dokun. Mahallem filtresi büyüdüğün semtte çıkar. Mahalle’de çekiliş ve gönüllülük, Yeraltı’nda kaçak oyun masaları var. Mevsim değişince telefonla proje teklifi alabilirsin. Kabul ettiklerini Profil → Projelerim’de bulabilirsin. Harita simgeleriyle etkinlikleri filtrele. Bir yer seçip etkinliğe dokun. Başla demeden enerji harcamazsın.'],
['work','Alt menüden Kariyer’e dokun. İşin varsa her mevsim en az bir vardiya ya da başarılı meslek etkinliği tamamla. Gelir ve giderlerin her mevsim sonunda üç aylık hesaplanır.'],
['energy','Enerjin azaldığında evde dinlen veya kafede mola ver. Çoğu etkinlik mevsimde bir kez yapılır. Arka Oda’da masaya otururken bir kez enerji harcarsın. Üç ayı geçirmek için “Mevsimi geç”e bas.'],
['people','İlişkiler → Kıvılcım’da her mevsim 3 beğeni ve 1 süper beğenin var. Mevsim başında yakınların arayabilir veya mesaj atabilir. Kararı sen verirsin. Seçimin ve sonuçları Günlük → Kararlarım bölümünde saklanır.'],
['skill','Profil → Beceriler bölümünden puan dağıt. Becerilerin geliştikçe görüşmelerde ve hikâyelerde başarılı olma şansın artar.'],
['school','Üniversitede yıl başına 2 kredi gerekir. Kütüphane ve hafıza çalışmasında bir mevsimde en çok 1 kredi kazanırsın.'],['star','Mor Site’de iş ilanlarını incele. Haritadan semt değiştir. Kendi mahallende geçmişine özel fırsatlar var. İş ilanını seçip hedef belirle. İşe girince vardiyan için iş yerinin olduğu semte git.'],['journal','Profil’den hedefini ve varlıklarını, Günlük’ten anılarını takip et. Sağlığına dikkat et. Yaş aldıkça riskler artar.']].map(([k,t],j)=>fold(k,['Şehir ve etkinlikler','Vardiya ve maaş','Enerji ve mevsimler','İlişkiler','Beceri puanları','Üniversite','İş başvuruları','Profil ve günlük'][j],'','<p>'+t+'</p>')).join('')+btn('Anladım',closePage))}
function settings(){modal('Ayarlar',storeLink58()+option('flower','Renkler','',palette58)+option(sound?'volume-2':'volume-x',sound?'Sesi kapat':'Sesi aç','',switchAudio)+option('home','Ana menü ve kayıtlar','',showHome)+(canSave?'':'<b class="bad">Otomatik kayıt kapalı. Kaydını indir.</b>')+fold('download','Kayıt aktarımı','','<small>Cihaz değiştirmeden veya tarayıcı verilerini silmeden önce kaydını indir.</small>'+option('journal','Kayıt kodu','',transfer)+option('download','Kaydı indir','',download)+option('upload','Kayıt yükle','',()=>$('load').click()))+option('circle-help','Nasıl oynanır?','',help),null,'settings66')}
function download(){exportRaw(JSON.stringify(g),activeSlot)}
function valid(s){return s&&typeof s.name==='string'&&s.name.length<=24&&['abilities','records','log','items','used','rel','flags','pending','recent'].every(k=>Array.isArray(s[k]))&&s.abilities.length===5&&s.rel.length>=5&&s.rel.length<=18&&[s.face,s.strong,s.weak,s.bg,s.goal,s.rank,s.job,s.house,s.partner,s.turn,s.money,s.ap,s.energy,s.level,s.skill,s.mood,s.heart,s.points,s.xp,s.pension,s.child,s.worked,s.study,s.perf,...s.abilities,...s.rel,...s.records].every(Number.isSafeInteger)&&(!s.items.includes('cat')||Number.isSafeInteger(s.catStart))&&s.face>=0&&s.face<8&&s.partner>=-1&&(s.partner<4||s.partner>=6&&s.partner<s.rel.length)&&s.house>=0&&s.house<houses.length&&s.turn>=0&&s.turn<=350&&bg[s.bg]&&strong[s.strong]&&weak[s.weak]&&goals[s.goal]&&s.job>=-1&&s.job<jobs.length&&s.rank>=0&&s.rank<=3&&s.log.every(a=>Array.isArray(a))&&s.pending.every(a=>Array.isArray(a)&&Number.isSafeInteger(a[0])&&typeof a[1]==='string')&&(s.event===null||typeof s.event==='string')}



