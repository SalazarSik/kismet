// Keep the original save in place. Only additional lives use a suffix.
const slotIds=[1,2,3,4,5],keyFor=n=>n===1?baseKey:baseKey+'.slot'+n
let activeSlot=1,saveKey=baseKey,rawAtOpen=null
function readSlot(n){
 try{
 const raw=localStorage.getItem(keyFor(n))
 if(raw===null)return null
 const s=JSON.parse(raw)
 if(valid(s))return upgrade(s)
 }catch{}
 return {broken:true}
}
function chooseSlot(n){
 activeSlot=n;saveKey=keyFor(n)
 try{rawAtOpen=localStorage.getItem(saveKey)}catch{rawAtOpen=null}
}
function remember(){try{localStorage.setItem(baseKey+'.last',String(activeSlot))}catch{}}
function writeLife(){
 try{
 if(rawAtOpen!==localStorage.getItem(saveKey))throw Error()
 const raw=JSON.stringify(g)
 localStorage.setItem(saveKey,raw)
 rawAtOpen=raw;canSave=true;remember()
 }catch{canSave=false;notify('Kayıt güncellenemedi. Ayarlar’dan yedek indir.')}
}
function recentLife(){
 let n
 try{n=Number(localStorage.getItem(baseKey+'.last'))}catch{}
 for(const j of [n,...slotIds])if(slotIds.includes(j)){let s=readSlot(j);if(s&&!s.broken)return [j,s]}
 return []
}
function bootMenu(){
 try{sound=localStorage.getItem('omur-sound')!=='off'}catch{}
 $('harbour').innerHTML=harbourArt()
 showHome()
 const skip=()=>{document.body.classList.remove('arriving');$('skipIntro').hidden=true}
 $('skipIntro').onclick=skip
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)skip()
 else setTimeout(skip,1700)
}
function showHome(){
 if(g&&!canSave&&!confirm('Son değişiklikler kaydedilemedi. Yedek almadan çıkmak istiyor musun?'))return
 if(g&&!g.dead&&canSave&&!creating){tickPlay();save()}
 mapFilter='';creating=false;pop.close();g=null;draft=null;resultNotice='';ui={};canSave=true
 document.body.classList.add('lobby')
 window.scrollTo(0,0)
 const [n,s]=recentLife(),count=slotIds.filter(j=>readSlot(j)).length
 const version=typeof currentLabel!=='undefined'
 const again=s?btn(youngPic(s,50)+'<span class="fill">'+(s.dead?'Anılarını oku':'Devam et')+'<small>'+esc(s.name)+' · '+youthAge(s)+' yaş</small></span>'+i('play',23),()=>openLife(n),'sail resume'):''
 $('welcome').innerHTML=(window.installHelp?'<div class="installbar">'+btn(i('plus',16)+'Ana ekrana ekle',()=>{$('install').hidden=false;$('try').onclick=()=>$('install').hidden=true},'seaIcon')+'</div>':'')+'<div class="soundbar">'+btn(shopIcon67(30)+'Mağaza',()=>demoShelf(),'shopEntry58')+iconBtn(sound?'volume-2':'volume-x',sound?'Sesi kapat':'Sesi aç',()=>{sound=!sound;try{localStorage.setItem("omur-sound",sound?"on":"off")}catch{}showHome();tone()},'seaIcon')+'</div>'+
 titleArt()+
 '<div class="landing'+(s?' continuing':'')+'">'+again+
 (count<slotIds.length?btn(i('plus',24)+'Yeni hayat',()=>newIn(),'sail newLife'+(s?' frosted':'')):'')+
 btn(i('book-open',22)+'Kayıtlarım',slotList,'sail frosted library')+
 '<div class="menuFoot">'+btn(i('upload',17)+'Kayıt yükle',transfer,'bare')+(version?btn(i('refresh-cw',15)+'Güncellemeler',updateCenter,'bare version'):'<small class="testVersion">v6.8.0 · Yerel</small>')+'</div>'+
 '<div id="menuUpdate"></div></div>'
 if(version)showUpdateLink()
}
function hasUpdate66(){return typeof offered!=='undefined'&&!!offered}
function showUpdateLink(){
 const ready=hasUpdate66()
 for(const b of document.querySelectorAll('.updateSettings66,.updateLink66,.menuFoot .version')){
  const label=b.classList.contains('updateSettings66')?'Ayarlar':'Güncellemeler'
  b.classList.toggle('pending66',ready)
  b.setAttribute('aria-label',label+(ready?' · Yeni sürüm':''))
 }
}
function leaveHome(){
 document.body.classList.remove('lobby','arriving')
 $('skipIntro').hidden=true
 creating=false;pop.close();window.scrollTo(0,0)
}
function openLife(n){
 const s=readSlot(n)
 if(!s||s.broken)return slotList()
 chooseSlot(n);g=s;if(g.cardTier<0)reviewCard();remember();leaveHome();tickPlay(true);if(!g.school52)discover(true);render();if(g.dead)ending();else if(g.event)reply()
}
function freeSlot(){
 const n=slotIds.find(j=>!readSlot(j))
 if(!n)alert('Beş kayıt yeri de dolu. Kayıtlarım’dan bir kaydı yedekleyip silebilirsin.')
 return n
}
function newIn(n=freeSlot()){
 if(!n)return
 if(readSlot(n))return slotList()
 chooseSlot(n);create()
}
function backFromWizard(){creating=false;pop.close();slotList()}
function acceptDraft(){
 if(readSlot(activeSlot)){alert('Bu kayıt yeri artık dolu. Başka bir yer seç.');backFromWizard();return}
 leaveHome();startLife()
}
function importLife(s){
 if(!valid(s))throw Error()
 if(g&&!canSave){alert('Önce açık karakterinin yedeğini indir.');return}
 const n=freeSlot()
 if(!n)return
 chooseSlot(n);g=upgrade(s);if(g.cardTier<0)reviewCard();leaveHome();commit()
 if(g.dead)ending();else if(g.event)reply();else if(canSave)notify('Kayıt '+n+' yüklendi.')
}
function slotList(){
 const saves=slotIds.map(n=>readSlot(n))
 const list=slotIds.map((n,index)=>{
 const s=saves[index]
 if(!s)return btn('<span class="slotPlus">'+i('plus',24)+'</span><span class="fill"><small>Kayıt '+n+'</small>Yeni karakter</span>'+i('chevron-right',19),()=>newIn(n),'slot empty')
 let info='<span class="fill"><small>Kayıt '+n+'</small>Okunamayan kayıt</span>'
 if(!s.broken){
 const job=s.school52?schoolStages[Math.floor((youthAge(s)-6)/4)]:s.retired?'Emekli':s.job>=0?jobs[s.job].titles[s.rank]:s.study?'Öğrenci':'İş arıyor'
 info=youngPic(s,54)+'<span class="fill"><small>Kayıt '+n+' · '+(s.school52?'Okul '+(2008+youthAge(s)):seasons[calendarSeason59(s)]+' '+calendarYear59(s))+'</small><strong>'+esc(s.name)+'</strong><small>'+youthAge(s)+' yaş · '+(s.dead?'Hayat sona erdi':job+(s.school52?'':' · Sv. '+s.level))+'</small></span>'+i('chevron-right',17)
 }
 return '<div class="slot">'+btn(info,()=>openLife(n),'slotOpen',!!s.broken)+iconBtn('menu','Kayıt '+n+' seçenekleri',()=>slotActions(n),'slotMore')+'</div>'
 }).join('')
 modal('Kayıtlarım · '+saves.filter(Boolean).length+' / '+slotIds.length,list+btn(i('upload',18)+'Kayıt yükle',transfer,'btn light'),null,'saves')
}
function slotActions(n){
 const s=readSlot(n)
 if(!s)return slotList()
 const raw=localStorage.getItem(keyFor(n))
 modal('Kayıt '+n,'<b>'+esc(s.broken?'Okunamayan kayıt':s.name)+'</b>'+
 (!s.broken?option('play',s.dead?'Anıları aç':'Devam et','',()=>openLife(n)):'')+
 option('download','Yedek indir','',()=>exportRaw(raw,n))+
 btn('Kaydı sil',()=>modal('Kaydı sil?','<p>'+esc(s.broken?'Kayıt '+n:s.name)+' için bu cihazdaki kayıt ve güncelleme yedeği silinecek. Diğer karakterler etkilenmez.</p>'+btn('Vazgeç',slotList,'btn light')+btn('Evet, sil',()=>{
 const key=keyFor(n)
 if(localStorage.getItem(key)!==raw)return slotList()
 localStorage.removeItem(key+'.onceki');localStorage.removeItem(key)
 showHome();slotList()
 },'btn red'),()=>slotActions(n)),'btn red'),slotList)
}
function exportRaw(raw,n){
 let a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}))
 a.download=gameTitle+'-Kayit-'+n+'-'+new Date().toISOString().slice(0,10)+'.json'
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function transfer(){
 modal('Kayıt aktarımı','<small>Bir kayıt kodu yapıştır veya JSON yedeğini seç. Kayıt ilk boş yere eklenecek.</small><textarea id="transfer" rows="4" placeholder="Kayıt kodu"></textarea><small id="feedback"></small>'+
 (g?btn('Kodu seç',()=>{$('transfer').select();$('transfer').setSelectionRange(0,$('transfer').value.length)},'btn light'):'')+
 btn('Kodu yükle',()=>{try{importLife(JSON.parse($('transfer').value))}catch{$('feedback').textContent='Kayıt kodu okunamadı.'}})+btn('Dosya seç',()=>$('load').click(),'btn light'),g?settings:slotList)
 $('transfer').value=g?JSON.stringify(g):''
}
async function loadFile(){
 const f=$('load').files[0];$('load').value=''
 if(!f)return
 try{if(f.size>3e6)throw Error();importLife(JSON.parse(await f.text()))}catch{alert('Bu kayıt dosyası okunamadı.')}
}
