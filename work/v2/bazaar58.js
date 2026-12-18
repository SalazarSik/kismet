// Local demo catalogue. Amounts are illustrative kuruş. No remote requests or billing.
const catalogue58={
 plus:{title:'Kısmet Plus',art:0,price:19999,perks:['clean','pen','coach'],tag:'Kalıcı paket',desc:'Üç kalıcı avantaj, tüm hayatlarında.'},
 start:{title:'İlk Adım',art:7,price:3999,tag:'Bir kez alınabilir',desc:'3 enerji dolumu ve 2 mevsim geri alma hakkı.'},
 dynasty:{title:'Hanedan',art:9,price:14999,tag:'Tek ödeme · Tüm kayıtlar',sub:'Nesiller boyu miras',desc:'Ömrün bitince çocuğunla devam et. Net mirasın ve en güçlü becerinden +2 puan aktarılır. Her nesilde kullan.'},
 clean:{title:'Reklamları kaldır',art:1,price:7999,tag:'Kalıcı',sub:'Günde 2 ek dolum',desc:'Reklamsız oyna. Günlük reklam ödülünü izlemeden iki kat al. Bu sürümde reklamlar örnek.'},
 coach:{title:'Kariyer Koçu',art:5,price:9999,tag:'Kalıcı',sub:'+%15 maaş · Hızlı terfi',desc:'Maaş +%15, mülakat şansı +20 puan (en çok %98). Terfi için %25 daha az puan. Vardiya +1, başarılı görev ek +2 ustalık.'},
 pen:{title:'Kader Kalemi',art:6,price:12999,tag:'Kalıcı',sub:'2 yön seç · +4 puan',desc:'Güçlü ve zorlandığın yönlerini seç. Beceri sınırına kadar 4 puan kazan. 18 yaşından sonra her hayatta bir kez.'},
 invest:{title:'Melek Yatırımcı',art:3,price:11999,tag:'Kalıcı',sub:'Kuruluşta %40 destek',desc:'2. kademede girişim kur. Kuruluşta %40, kapasitede %25, kafe şubelerinde %30 destek. Krizde başarısız işlerin masrafına %40 katkı.'},
 boost:{title:'Enerji Deposu',art:4,price:2999,tag:'3 kullanım',sub:'3 × Tam dolum ve destek',desc:'Enerjini 100’e çıkar. Sonraki 3 mevsim geçişinde +25 enerji yenile. Süreler birikir.'},
 time:{title:'Kum Saati',art:2,price:2499,tag:'1 kullanım',sub:'4 mevsime kadar geri al',desc:'Mevcut hayatında son 4 mevsimden birine dön. Sonraki seçimler silinir. Kullanılmış mağaza hakları geri gelmez.'},
 reel:{title:'Son Sefer',art:8,price:0,tag:'Ücretsiz',sub:'4 farklı son',desc:'Kadıköy, 23.40. Bir kutu film, dört farklı son.'}
}
const shopKey58=baseKey+'.store58'
let bag58={owned:[],off:[],boost:0,time:0},shopRaw58=null,tab58=0,deal58=0,scroll58=0
const price58=n=>(n/100).toFixed(2).replace('.',',')+' ₺'
const sprite58=(n,cls='')=>'<span aria-hidden="true" class="sprite58 '+(n===9?'crown59 ':'')+cls+'" style="--px:'+n%3*50+'%;--py:'+Math.floor(n/3)*50+'%"></span>'
const owned58=k=>bag58.owned.includes(k)
const enabled58=k=>owned58(k)&&!bag58.off.includes(k)
const launchPrice58=j=>Math.round(firmPrice(j)*(enabled58('invest')?.6:1))
const adult58=()=>g&&!g.dead&&!g.school52&&!g.locked&&!g.event&&!creating
const today58=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
function initShop58(old={}){
 shopRaw58=localStorage.getItem(shopKey58)
 const a=JSON.parse(shopRaw58||'{}')||{}
 const keys=v=>Array.isArray(v)?Object.keys(catalogue58).filter(k=>v.includes(k)):[]
 const safe=n=>Math.max(0,Math.min(99999,n|0))
 bag58={owned:keys(a.owned),off:keys(a.off),boost:safe(a.boost),time:safe(a.time),gift:safe(a.gift),reward:safe(a.reward)}
 if(!shopRaw58&&old.ids?.includes('reel'))bag58.owned.push('reel')
}
function updateBag58(fn){
 const fresh=JSON.parse(JSON.stringify(bag58))
 fn(fresh)
 try{
  if(shopRaw58!==localStorage.getItem(shopKey58)){
   initShop58();demoShelf(tab58);return false
  }
  const value=JSON.stringify(fresh)
  localStorage.setItem(shopKey58,value);shopRaw58=value;bag58=fresh
  return true
 }catch{sheet58(7,'Kayıt yapılamadı','Cihazda yer açıp tekrar dene.','',btn('Tamam',backShop58,'gold58'));return false}
}
function quote58(k){
 const p=catalogue58[k]
 if(k==='plus'){
  const parts=p.perks.filter(id=>!owned58(id))
  const total=p.perks.reduce((sum,id)=>sum+catalogue58[id].price,0)
  const due=parts.reduce((sum,id)=>sum+catalogue58[id].price,0)
  return {parts,was:due,price:Math.round(p.price*due/total),owned:!parts.length}
 }
 return {price:p.price,parts:[k],was:k==='start'?catalogue58.boost.price+2*catalogue58.time.price:0,owned:owned58(k)}
}
function buy58(k,shown){
 const q=quote58(k)
 if(k==='reel'||q.owned||q.price!==shown)return backShop58()
 if(!updateBag58(b=>{
  if(k==='time'||k==='start')b.time+=k==='time'?1:2
  if(k==='boost'||k==='start')b.boost+=3
  if(!['time','boost'].includes(k))b.owned.push(...q.parts)
 }))return
 const p=catalogue58[k]
 tone(880,.13)
 if(k==='dynasty')return sheet58(9,'Hanedan açıldı','Tüm hayatlarında geçerli · Ödeme alınmadı','',btn('Hanedanı aç',dynastyInfo59,'gold58')+btn('Mağazaya dön',backShop58,'ghost58'))
 sheet58(p.art,'Çantana eklendi',p.title+' · Ödeme alınmadı','',btn('Çantamı aç',()=>demoShelf(2),'gold58')+btn('Mağazaya dön',backShop58,'ghost58'))
}
// The log only grows by prepending entries. Avoid nesting saves or duplicating long diaries.
function rememberSeason58(){
 const {previous58,past59,log,...state}=g
 g.past59=[previous58,...(Array.isArray(past59)?past59:[])].filter(p=>p?.state?.turn>=g.turn-3).slice(0,3)
 g.previous58={rows:log.length,state:JSON.parse(JSON.stringify(state))}
}
function loadSeason58(index=0){
 if(!Number.isInteger(index)||index<0||index>3)return null
 const p=index?g?.past59?.[index-1]:g?.previous58
 if(!p||!Number.isInteger(p.rows)||p.rows<0||p.rows>g.log.length||!p.state||p.state.turn>=g.turn||p.state.turn<g.turn-4||calendarOffset59(p.state)!==calendarOffset59(g)||p.state.name!==g.name||p.state.dead||p.state.event||p.state.locked)return null
 const {previous58,past59,...s}=p.state
 const life={...s,log:g.log.slice(g.log.length-p.rows),playMs:g.playMs}
 return valid(life)?life:null
}
function use58(k,n,w){
 if(!g||!canSave||(!adult58()&&!(k==='time'&&g.dead)))return backShop58()
 const prior=g,stored=rawAtOpen,oldBag=bag58
 if(k==='time'){
  const life=loadSeason58(n)
  if(!life||!bag58.time)return backShop58()
  if(!updateBag58(b=>b.time--))return
  const past=(Array.isArray(prior.past59)?prior.past59:[]).slice(n||0,3)
  g=upgrade(life)
  if(past.length){g.previous58=past[0];g.past59=past.slice(1)}
 }else if(k==='boost'){
  if(g.energy>=100||!bag58.boost)return backShop58()
  if(!updateBag58(b=>b.boost--))return
  g={...g,energy:100,powerUntil59:g.turn+powerLeft59()+3,log:[...g.log]}
 }else if(k==='pen'){
  if(!owned58(k)||flag('ink59')||!strong[n]||!weak[w])return backShop58()
  g={...g,strong:n,weak:w,points:g.points+inkPoints59(),flags:[...g.flags,'ink59'],log:[...g.log]}
 }else return
 const msg=k==='time'?'Geri döndün · '+date():k==='boost'?'Enerjin doldu · +25 × '+powerLeft59():'Kader Kalemi · '+strong[n][0]+' · '+weak[w][0]+' · +'+(g.points-prior.points)+' puan'
 log(msg)
 save()
 if(!canSave){
  g=prior;rawAtOpen=stored
  if(k!=='pen')updateBag58(b=>{b[k]=oldBag[k]})
  return backShop58()
 }
 mapFilter='';render();pop.close();notify(msg)
}
function useSheet58(k){
 const p=catalogue58[k]
 if(k==='reel'&&adult58())return reelScene()
 const anytime=k==='time'&&g?.dead
 const block=!adult58()&&!anytime?'Yetişkin bir karakterle oyuna devam et.':!canSave?'Önce kayıt sorununu gider.':k==='time'&&!loadSeason58()?'Önce bir mevsim ilerle.':k==='boost'&&g.energy===100?'Enerjin zaten dolu.':k==='pen'&&flag('ink59')?'Bu hayatta kalemini kullandın.':''
 if(block)return sheet58(p.art,p.title,block,'',btn('Tamam',backShop58,'gold58'))
 if(k==='pen'){
  return sheet58(6,'Güçlü yönünü seç','1 / 2 · Mevcut yönünü koruyabilirsin.',strong.map(([name],n)=>btn(name+(n===g.strong?' ✓':''),()=>chooseInk59(n),'trait58')).join(''),'')
 }
 if(k==='time')return rewindList59()
 sheet58(4,g.energy+' → 100 enerji','Sonraki '+(powerLeft59()+3)+' mevsim boyunca +25 enerji yenile.','',btn('1 hak kullan',()=>use58(k),'gold58')+btn('Vazgeç',backShop58,'ghost58'))
}
function claim58(key){
 const day=today58()
 if((bag58[key]||0)>=day)return backShop58()
 const count=key==='reward'&&enabled58('clean')?2:1
 if(!updateBag58(b=>{b[key]=day;b.boost+=count}))return
 sheet58(4,'+'+count+' enerji dolumu','Çantanda '+bag58.boost+' dolum var.','',btn('Çantama git',()=>demoShelf(2),'gold58')+btn('Devam',backShop58,'ghost58'))
}
function reward58(){
 if(enabled58('clean'))return claim58('reward')
 sheet58(8,'Örnek reklam','Son Sefer · Bir kutu film, dört farklı son.','<div class="sample58">KISMET • REKLAM DEMOSU</div>',btn('Ödülü al',()=>claim58('reward'),'gold58')+btn('Atla',backShop58,'ghost58'))
}
function storeLink58(){return option(sprite58(0,'mini58'),'Mağaza',bag58.boost+bag58.time?'Çantam · '+(bag58.boost+bag58.time)+' kullanım':'Özel teklifler',()=>demoShelf())}
function lowEnergy58(){
 if(g.energy>=30||!adult58())return ''
 if(bag58.boost)return option(sprite58(4,'mini58'),'Enerjini doldur',bag58.boost+' kullanım',()=>openStore58(2,'boost'))
 if((bag58.gift||0)<today58())return option(sprite58(7,'mini58'),'Günlük hediyen hazır','+1 enerji dolumu',()=>demoShelf())
 return ''
}
function openStore58(tab,k){
 demoShelf(tab)
 if(k)bag58[k]>0?useSheet58(k):showItem58(k)
}
function sheet58(art,title,desc,body,actions){
 if(pop.classList.contains('bazaar58'))scroll58=pop.scrollTop
 modal('Mağaza','<section class="card58"><div class="pedestal58">'+sprite58(art)+'</div><h2>'+title+'</h2><p>'+desc+'</p>'+body+actions+iconBtn('x','Mağazaya dön',backShop58,'exit58')+'</section>',null,'purchase58')
}
function backShop58(){demoShelf(tab58,true)}
function showItem58(k){
 const p=catalogue58[k],q=quote58(k)
 if(k==='reel')return useSheet58(k)
 if(q.owned){
  if(k==='dynasty')return dynastyInfo59()
  if(k==='pen')return useSheet58(k)
  const toggle=['invest','coach'].includes(k)
  return sheet58(p.art,p.title,p.desc,'',toggle?btn(enabled58(k)?'Avantajı kapat':'Avantajı aç',()=>{
   if(updateBag58(b=>{b.off=enabled58(k)?[...b.off,k]:b.off.filter(id=>id!==k)}))backShop58()
  },'gold58')+btn('Geri',backShop58,'ghost58'):btn('Tamam',backShop58,'gold58'))
 }
 let list=k==='plus'?p.perks.map(id=>[id,owned58(id)?'Sende var':catalogue58[id].sub]):k==='start'?[['time','2 kullanım'],['boost','3 kullanım']]:[]
 const lines=list.map(([id,s])=>'<div class="part58">'+sprite58(catalogue58[id].art)+'<div><strong>'+catalogue58[id].title+'</strong><small>'+s+'</small></div></div>').join('')
 const cost=q.was?'<div class="save58">Tek tek '+price58(q.was)+' · '+price58(q.was-q.price)+' avantaj</div>':''
 const note=k==='plus'&&q.parts.length<3?'Sadece eksik ürünler fiyatlandırıldı.':p.tag
 sheet58(p.art,p.title,p.desc,lines+cost+'<small>'+note+' · '+price58(q.price)+'</small>',btn('Ücretsiz dene',()=>buy58(k,q.price),'gold58')+'<small class="demo58">Örnek fiyat · Gerçek ödeme alınmaz</small>')
}
function offer58(k){
 const p=catalogue58[k],q=quote58(k),plus=k==='plus'
 const copy=plus?(q.parts.length===3?'Reklamsız oyun, Kader Kalemi ve Kariyer Koçu':'Eksik '+q.parts.length+' avantajı tamamla'):'3 enerji dolumu ve 2 Kum Saati'
 const sale=q.owned?'ÇANTANDA':(plus?'ÖZEL TEKLİF':'ÖZEL PAKET')+'  •  %'+Math.round(100*(1-q.price/q.was))
 return btn('<span class="flare58"></span>'+sprite58(p.art,'main58')+'<span class="pitch58"><span class="ribbon58">'+sale+'</span><strong>'+(plus?'Kısmet <em>Plus</em>':'İlk Adım')+'</strong><span class="copy58">'+copy+'</span><span class="cost58">'+(q.owned?'İncele':price58(q.price))+'</span>'+(!q.owned?'<s>'+price58(q.was)+'</s>':'')+'</span>',()=>showItem58(k),'hero58 '+(plus?'violet58':'sun58'))
}
function tile58(k,use=false){
 const p=catalogue58[k],owned=owned58(k),token=k==='boost'||k==='time'
 const state=use&&token?'Kullan · '+bag58[k]:owned?(['pen','reel'].includes(k)?'Aç':enabled58(k)?'Etkin ✓':'Kapalı'):price58(p.price)
 return btn('<span class="art58">'+sprite58(p.art)+'</span><strong>'+p.title+'</strong><span class="sub58">'+p.sub+'</span><span class="cost58">'+state+'</span>',()=>use&&token?useSheet58(k):showItem58(k),'tile58 item58-'+k+(owned||use?' got58':''))
}
function grid58(arr,use=false){return '<div class="products58">'+arr.map(k=>tile58(k,use)).join('')+'</div>'}
function wide58(k){
 const ad=k==='clean',gift=k==='gift',claimed=!ad&&(bag58[k]||0)>=today58(),skip=enabled58('clean')
 const title=ad?'Reklamsız oyna':gift?'Günlük hediye':skip?'Reklamsız ödül':'Ödüllü reklam'
 const note=ad?'Reklamsız · 2 kat ödül':claimed?'Yarın tekrar gel':gift?'+1 tam enerji dolumu':skip?'+2 dolum · Doğrudan al':'+1 dolum · Reklam demosu'
 const label=ad?(owned58('clean')?'Etkin ✓':price58(catalogue58.clean.price)):claimed?'Alındı ✓':gift?'Ücretsiz':skip?'Al':'İzle'
 return btn(sprite58(ad?1:gift?7:4)+'<span class="info58"><strong>'+title+'</strong><span>'+note+'</span></span><span class="cost58">'+label+'</span>',()=>ad?showItem58('clean'):gift?claim58(k):reward58(),'wide58 '+k+'58',claimed)
}
function reset58(){
 sheet58(0,'Denemeyi sıfırla','Mağaza hakları ve kullanılmamış dolumlar silinir. Kayıtların ve uygulanmış seçimlerin korunur.','',btn('Sıfırla',()=>{if(updateBag58(b=>Object.assign(b,{owned:[],off:[],time:0,boost:0,gift:0,reward:0})))demoShelf()},'gold58')+btn('Vazgeç',backShop58,'ghost58'))
}
function shopHelp58(){
 sheet58(0,'Mağaza demosu','Fiyatlar örnek. Ödeme, abonelik veya gerçek reklam yok.','<p>Hakların bu cihazda, aynı tarayıcıdaki tüm hayatlarında geçerli. Oyun kaydıyla aktarılmaz. Tarayıcı verilerini silersen kaybolur.</p>',btn('Anladım',backShop58,'gold58')+btn('Denemeyi sıfırla',reset58,'ghost58'))
}
function demoShelf(tab=0,keep=false){
 if(!keep){scroll58=0;deal58=Number(quote58('plus').owned&&!owned58('start'))}
 tab58=tab
 const head='<div class="bar58"><img alt="" src="'+beadUrl+'"><h2>Mağaza</h2>'+btn('DEMO '+i('info',15),shopHelp58,'badge58')+iconBtn('x','Kapat',closePage,'exit58')+'</div>'
 const tabs='<div class="tabs58">'+['Fırsatlar','Avantajlar','Çantam'].map((s,j)=>btn(s+(j===2&&bag58.time+bag58.boost?'<b>'+(bag58.time+bag58.boost)+'</b>':''),()=>demoShelf(j),tab===j?'active':'')).join('')+'</div>'
 const owned=['dynasty','coach','invest','pen','clean'].filter(owned58)
 const stock=['boost','time'].filter(k=>bag58[k])
 const switcher=n=>{deal58=n;demoShelf(0,true)}
 let body=''
 if(!tab){
  body='<div class="offers58">'+offer58(['plus','start'][deal58])+'<div class="dots58">'+[0,1].map(n=>btn('<span></span>',()=>switcher(n),deal58===n?'on':'',false,n?'İlk Adım':'Kısmet Plus')).join('')+'</div></div>'+
  crownOffer59()+wide58('clean')+wide58('gift')+'<h3>Hızlı destek</h3>'+grid58(['boost','time'])+wide58('reward')+'<h3>Diğer teklif</h3>'+offer58(['start','plus'][deal58])
 }else if(tab===1){
  body=wide58('clean')+'<h3>Kalıcı avantajlar</h3>'+grid58(['coach','pen','invest','dynasty'])+'<h3>Tek kullanımlık haklar</h3>'+grid58(['boost','time'])
 }else{
  body=(stock.length?'<h3>Kullanıma hazır</h3>'+grid58(stock,true):'')+(owned.length?'<h3>Koleksiyonum</h3>'+grid58(owned,true):'')+
   (!stock.length&&!owned.length?'<div class="empty58">'+sprite58(0)+'<h3>Çantan boş</h3>'+btn('Fırsatlara göz at',()=>demoShelf(0),'gold58')+'</div>':'')+wide58('gift')+wide58('reward')+freeStory59()+btn('Denemeyi sıfırla',reset58,'ghost58')
 }
 modal('Mağaza','<div class="top58">'+head+tabs+'</div><div class="shelf58">'+body+btn('Örnek fiyatlar · Ödeme alınmaz '+i('info',16),shopHelp58,'footer58')+'</div>',null,'bazaar58')
 pop.scrollTop=scroll58
 const carousel=pop.querySelector('.offers58')
 if(carousel){
  let x=0,y=0
  carousel.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
  carousel.ontouchend=e=>{const t=e.changedTouches[0];if(Math.abs(t.clientX-x)>55&&Math.abs(t.clientY-y)<35){e.preventDefault();switcher(1-deal58)}}
 }
}
