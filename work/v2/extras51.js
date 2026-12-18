let theme51=0
const palettes=[['Klasik','#1e4dbc','#eaf2ff'],['Erguvan','#893962','#fce9f2'],['Çini','#006560','#d7f6ef'],['Kehribar','#914319','#fff0d7']]
function paint51(n){
 theme51=Number.isInteger(n)&&palettes[n]?n:0
 const root=document.documentElement
 root.dataset.palette=theme51
 root.style.setProperty('--accent51',palettes[theme51][1])
 root.style.setProperty('--tint51',palettes[theme51][2])
}
function palette58(){
 const swatches=palettes.map(([t,c,b],n)=>btn('<span class="swatch51" style="background:linear-gradient(130deg,'+c+' 60%,'+b+' 60%)"></span>'+t+(n===theme51?' ✓':''),()=>{
  paint51(n)
  try{localStorage.setItem(baseKey+'.theme58',String(n))}catch{notify('Yalnız bu oturumda geçerli.')}
  palette58()
 },'color51')).join('')
 modal('Renkler','<div class="samples51">'+swatches+'</div>',settings)
}
function reelScene(path=''){
 const scenes={
  '':['Son yolcu','Kutuda “Moda, 1978” yazıyor. Kadın, “O filmi babam çekti, yıllardır kayıp,” diyor. Kaptan son anonsu yapıyor.','Birlikte kaptana gidelim','Filmde ne olduğunu sor'],
  a:['Kaptanın defteri','Kaptan kutuyu tanıyor. Aynı gece kaybolan sinema makinistinin oğluna yıllar önce söz vermiş. Kıyıda iki kişi sizi bekliyor.','Filmi mahallede gösterin','Önce aileler izlesin'],
  b:['Kayıp kare','“Annem o gece şarkı söylemiş. Sesini hiç duymadım.” Kutunun dibinde küçük bir kaset ve eve çizilmiş bir kroki var.','Kaseti dinleyin','Krokideki eve gidin']
 }
 const endings={aa:['Duvara düşen yaz','Fırının beyaz duvarına bir yaz akşamı yansıyor. Kalabalıkta yaşlı bir adam çocukluğuna el sallıyor. Makinistin oğlu her yaz aynı gece filmi gösterecek.'],ab:['Yan yana','Perdede kavgalı bildikleri iki baba aynı bisiklete binmiş gülüyor. Yıllar sonra iki aile aynı masada fotoğraf çektiriyor.'],ba:['Bir ninni','Kayıt cızırtılı. İlk notalar başladığında kadın şarkıyı ezbere söylüyor. Babası bu melodiyi her gece ona mırıldanırmış.'],bb:['Mavi kapı','Kroki seni kapanmış bir yazlık sinemaya götürüyor. Kapıcı, duvarı sökmeden önce içeride kalan son afişi indirip kadına veriyor. Fotoğraftaki solist annesi.']}
 if(endings[path]){
  const [title,text]=endings[path]
  if(!flag('reel51'+path)){mark('reel51'+path);log('Son sefer · '+title+'. '+text);commit()}
  return modal(title,'<p>'+text+'</p>'+pair('Keşfedilen son',Object.keys(endings).filter(p=>flag('reel51'+p)).length+' / 4')+btn('Başka bir yol dene',()=>reelScene(),'btn wide'),()=>demoShelf(2))
 }
 const [title,text,a,b]=scenes[path]
 modal(title,'<small>Son sefer · '+(path.length+1)+'/2</small><p>'+text+'</p>'+option('sea',a,'',()=>reelScene(path+'a'))+option('journal',b,'',()=>reelScene(path+'b')),()=>demoShelf(2))
}
// Local active time, counted per life. Ignore background and idle periods after 45 s.
let clockReady=false,clockLife=null,lastSample=0,lastInteraction=0
function tickPlay(active=false){
 if(!clockReady||!g||g.dead||creating){clockLife=null;return}
 const now=performance.now()
 if(clockLife!==g){clockLife=g;lastSample=lastInteraction=now}
 const ms=Math.max(0,Math.min(now,lastInteraction+45000)-lastSample)
 g.playMs=(g.playMs||0)+Math.round(ms)
 lastSample=now
 if(active)lastInteraction=now
}
function playTime(){
 const s=Math.floor((g.playMs||0)/1000)
 return (s>=3600?Math.floor(s/3600)+' sa ':'')+(s>=60?Math.floor(s/60)%60+' dk ':'')+(s<3600?s%60+' sn':'')
}
function startExtras(){
 clockReady=true
 try{
  const data=JSON.parse(localStorage.getItem(baseKey+'.demo51')||'{}')
  paint51(Number(localStorage.getItem(baseKey+'.theme58')??data.theme))
  initShop58(data)
 }catch{paint51(0)}
 for(const ev of ['pointerdown','keydown','touchstart','scroll'])document.addEventListener(ev,()=>tickPlay(true),{capture:true,passive:true})
 function flush(){
  if(!g||g.dead||creating||!canSave||g!==clockLife||!rawAtOpen)return
  tickPlay()
  try{
   if(rawAtOpen!==localStorage.getItem(saveKey))return
   const life=JSON.parse(rawAtOpen)
   life.playMs=g.playMs
   const raw=JSON.stringify(life)
   localStorage.setItem(saveKey,raw);rawAtOpen=raw
  }catch{}
 }
 setInterval(()=>{if(!document.hidden&&performance.now()-lastInteraction<60000)flush()},15000)
 document.addEventListener('visibilitychange',()=>{if(document.hidden){flush();clockLife=null}else tickPlay(true)})
 window.addEventListener('pagehide',flush)
}
