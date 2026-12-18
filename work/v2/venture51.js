function initTrade(s){
 s.portfolio=jobs.map((_,j)=>Number.isInteger(s.portfolio?.[j])?clamp(s.portfolio[j],3):0)
 const a=s.firm
 s.firm=a&&Number.isInteger(a.id)&&a.id>0&&jobs[a.id]?{id:a.id,rescueUntil:clamp(a.rescueUntil|0,350),lean:!!a.lean,loss:clamp(a.loss|0,3000000),receipts:Math.max(-1000000,Math.min(1000000,a.receipts|0)),last:Number.isSafeInteger(a.last)?a.last:null,level:1+clamp((a.level|0)-1,2),rep:clamp(a.rep|0),wins:clamp(a.wins|0,340),net:Number.isSafeInteger(a.net)?Math.max(-1e8,Math.min(a.net,1e8)):0,quiet:clamp(a.quiet|0,4)}:null
}
function firmPrice(j){return ventures[j][2]*1000}
function firmSale(){
 const f=g.firm
 return f?Math.round(firmPrice(f.id)*(.35+.17*(f.level-1)+.001*f.rep)):0
}
function tradeLink(){
 if(!g.firm)return ''
 const f=g.firm
 const ready=!once('client51')&&[0,1,2].some(k=>!firmOffer(k).lock)
 return option(jobIcon(f.id),ventures[f.id][0],'',()=>firmDesk(),'',ready?'notice66':'')
}
function tradeLocks66(j,n,price){
 const lock=g.rank<n?'Önce '+jobs[j].titles[n]+' ol.':!once('shift')?'Bu mevsim vardiyanı tamamla.':once('folio51')?'Gelecek mevsim devam et.':need(14)
 const launch=g.reopen52>g.turn?'İflas sonrası '+(g.reopen52-g.turn)+' mevsim bekle.':g.firm?'Önce açık girişimini devret.':g.rank<minFirmRank59()?(minFirmRank59()===1?'İkinci':'Üçüncü')+' kademeye ulaş.':n<2?'İki portföy adımını tamamla.':g.arrears?'Yapılandırılmış borcu kapat.':need(0,price)
 return {lock,launch}
}
function tradePath(j){
 if(j<=0)return ''
 const p=g.portfolio[j],v=ventures[j],{lock,launch}=tradeLocks66(j,p,launchPrice58(j))
 return option(jobIcon(j),p===3?'Uzmanlık belgesi':p?'Meslek dosyam':v[3],'',()=>tradeDesk(j),'',(p<3&&!lock)||!launch?'notice66':'')
}
function tradeDesk(j){
 if(j!==g.job||j<=0)return career()
 const n=g.portfolio[j],v=ventures[j],price=launchPrice58(j),title=v[0]
 const steps=[v[3],v[4]+' · İlk referans',v[5]+' · Ustalık dosyası']
 const rows=steps.map((t,k)=>'<div class="rung '+(k<n?'pastRank':k>n?'lockedRank':'atRank')+'">'+i(k<n?'circle-check':k>n?'lock-keyhole':'star',20)+'<div class="fill">'+t+'<small>'+jobs[j].titles[k]+'</small></div></div>').join('')
 const {lock,launch}=tradeLocks66(j,n,price)

 const practice=n===3?'<small>Ustalık belgen büyük işlerin başarı ihtimalini 6 puan artırır.</small>':
 option('star','Portföye ekle','−14 enerji · +10 performans',()=>detail('Portföy',pair('Çalışma',steps[n])+spend(14),lock,()=>{
   if(g.portfolio[j]!==n||once('folio51')||g.job!==j)return
   used('folio51');g.portfolio[j]++;g.perf=clamp(g.perf+10)
   result('Portföyün büyüdü',steps[n]+' tamamlandı. '+['İlk örneğini ekip toplantısında sundun.','İlk müşterin seni başka bir ekibe önerdi.','Ustalık belgeni aldın. Büyük işlerde +6 puan.'][n],{energy:-14,skill:2},22,0,()=>tradeDesk(j),'Portföye dön')
 },'Tamamla'),lock)
 const open=option('work',title+' kur',tl(price),()=>detail(title,(enabled58('invest')?pair('Yatırımcı katkısı',tl(firmPrice(j)-price)):'')+pair('Kuruluş gideri',tl(price))+pair('Kalan nakit',tl(g.money-price))+bulletin52()+pair('Mevsimlik ekip ve gider',tl(startupBook({id:j,level:1}).cost))+pair('İflas sınırı',tl(startupBook({id:j,level:1}).limit))+'<small>İş almasan da giderlerin işler. Zarar sınırı dolarsa işletme kapanır.</small>',launch,()=>{
  if(g.reopen52>g.turn||g.firm||g.job!==j||g.rank<minFirmRank59()||g.portfolio[j]<2||g.money<price||g.arrears)return
  g.firm={id:j,loss:0,receipts:0,lean:false,rep:20,wins:0,quiet:0,level:1,net:-price}
  result('İlk gün',title+' için kapıları açtın.',{money:-price,mood:8},30,0,()=>firmDesk(),'İşletmeme git')
 },'Kuruluşu onayla'),launch,'inspect')
 modal('Meslek dosyam','<div class="ladder">'+rows+'</div>'+practice+(g.firm?.id===j?tradeLink():open),career)
}
const tradeTraits={
 rota:['Sevkiyat planı','Tüm işlerde 4 enerji tasarrufu.'],
 stok:['Tedarik güvencesi','Büyük sipariş iptal olursa zararın yarısı karşılanır.'],
 eser:['Telif payı','Yoğun talepte büyük işin getirisi %40 artar.'],
 ürün:['Yenileme geliri','Düzenli işlerin getirisi %25 artar.'],
 uzman:['Referans zinciri','Büyük işlerde başarı şansın 7 puan artar.']
}
// A failed large contract leaves committed production costs. Paid once, through spend.
function contractRisk57(f,cycle){
 const rate=(f.level-1)*(cycle.crisis?.017:.007)
 return Math.round(Math.max(0,firmPrice(f.id)-150000)*rate*(f.lean?.5:1))
}
function firmOffer(k){
 const f=g.firm,j=f.id,v=ventures[j],sector=sectors[v[1]],cost=firmPrice(j)
 const market=(g.turn+j)%5,hot=market===0,cold=market===1
 const cycle=market52(),factor=(1+(f.level-1)*.32+f.rep/250)*cycle.demand
 const perk=f.level>=2?v[1]:''
 const en=(k===0?10:k===1?21:12)-(perk==='rota'?4:0)+(f.lean?7:0)
 const uncertain=k===1||k===0&&cycle.crisis
 const effect=uncertain?edge56(k?'pitch':'crisis'):0
 const cap=k?95:92
 const raw=k===0&&cycle.crisis?70+Math.floor(f.rep/8)-(f.lean?9:0)+(perk==='uzman'?5:0):sector[3]-(cycle.crisis?20:0)-(f.lean?10:0)+(perk==='uzman'?7:0)+Math.floor(f.rep/12)+(g.portfolio[j]===3?6:0)+(hot?6:cold?-10:0)
 const chance=clamp(raw+effect,cap)
 const exposure=k===1?contractRisk57(f,cycle):0
 const risk=exposure+Math.round(cost*(k===1?sector[4]/(perk==='stok'?400:v[1]==='eser'?255:200):k===2?.014:cycle.crisis?(perk==='stok'?.05:f.lean?.08:.10):0))
 const covered=cycle.crisis&&uncertain&&enabled58('invest')?Math.round(risk*.4):0,spend=risk-covered
 const gain=Math.round(cost*factor*(k===1?(sector[4]+11)/200:.038)*(cold?.75:hot?1.22:1)*(perk==='eser'&&k===1&&hot?1.4:perk==='ürün'&&k===0?1.25:1))
 const title=[v[4],v[5],sector[1]][k]
 const lock=once('client51')?'Bu mevsim işini seçtin.':k===1&&(f.rep<40||f.wins<2)?'40 itibar ve iki teslimat gerekli.':need(en,spend)
 return {title,exposure,covered,spend,gain,en,chance,lock,sector,market,uncertain,delta:chance-clamp(raw,cap)}
}
function firmJob(k){
 const f=g.firm,p=firmOffer(k),{title,spend,gain,en,chance,lock,sector}=p
 const reward=k===2?sector[5]:k===1?7:4
 const body=bulletin52()+pair('Enerji','−'+en)+(k===2?pair('Tanıtım gideri',tl(spend)):pair('Gider öncesi gelir','+'+tl(gain)))+pair('Ekip ve sabit gider','−'+tl(startupBook().cost))+pair(p.uncertain?'Başarılı olursa net':'Mevsim neti',tl((k===2?-spend:gain)-startupBook().cost))+pair('İtibar','+'+reward)+
  (p.uncertain?pair('Başarı','%'+chance)+traitNote56(p.delta)+(p.exposure?pair('Riskteki üretim gideri',tl(p.exposure)+infoButton('Üretim gideri','<p>Büyük iş iptal olursa üretim gideri de sana kalır. Aşağıdaki net zarara dahildir. 150.000 ₺ üzerindeki sermaye esas alınır. Kapasite ve kriz riski artırır. Küçük ekip bu gideri yarıya indirir.</p>')):'')+(p.covered?pair('Kriz desteği · %40',tl(p.covered)):'')+pair('Başarısızlık',tl(-spend-startupBook().cost)+' net · −12 itibar'):'')
 detail(title,body,lock,()=>{
  if(f!==g.firm||firmOffer(k).lock)return
  used('client51');f.quiet=0
  const win=!p.uncertain||Math.random()*100<chance,net=win&&k!==2?gain:-spend
  f.rep=clamp(f.rep+(win?reward:-12));f.net+=net;f.receipts=net
  if(win&&k!==2)f.wins++
  const msg=win?k===2?sector[0]+' büyüdü.':title+' işini teslim ettin. Müşterin seni tavsiye etti.':k===0?'Müşteri ödeyemedi. Hazırlık masrafı sana kaldı.':sector[2]
  result(title,msg+' İtibar '+(win?'+'+reward:'−12')+'.',{energy:-en,money:net,mood:win?4:-5},win?15:4,0,()=>firmDesk(),'İşletmeme dön')
 },k===2?'Tanıtımı başlat':'İşi al')
}
function firmDesk(){
 const f=g.firm
 if(!f)return wallet()
 const v=ventures[f.id],sector=sectors[v[1]],market=firmOffer(0).market
 const top='<div class="firmTop"><div class="between"><b>'+sector[0]+'</b>'+(market52().crisis?'':'<b>'+(market===0?'Yoğun talep':market===1?'Durgun':'Normal talep')+'</b>')+'</div>'+bar(f.rep,'#fbc872')+'<small>İtibar '+f.rep+'/100</small></div>'
 const rows=once('client51')?'<small>Yeni teklifler gelecek mevsim açılır.</small>':[0,1,2].map(k=>{
  const a=firmOffer(k)
  return option(['work','trophy','people'][k],a.title,(k===2?'−'+tl(a.spend):'+'+tl(a.gain))+' · '+(a.uncertain?'%'+a.chance+' başarı':k===2?'+'+sector[5]+' itibar':'Sabit gelir')+' · −'+a.en+' enerji',()=>firmJob(k),a.lock,'inspect')
 }).join('')
 const tier=f.level,price=scalePrice59(f),sale=firmSale(),finalCost=once('client51')?startupBook().cost:0
 const block=f.wins<tier*5||f.rep<25+tier*20?tier*5+' teslimat ve '+(25+tier*20)+' itibar gerekli.':need(0,price)
 const [special,benefit]=tradeTraits[v[1]]
 const up=tier<3?option('plus','Kapasiteyi artır',tl(price),()=>detail('Kapasite artışı',(enabled58('invest')?pair('Yatırımcı katkısı','%25'):'')+pair('Yatırım',tl(price))+pair('Yeni mevsimlik gider',tl(startupBook({...f,level:tier+1}).cost))+pair('Büyük iş iptali · üretim',tl(contractRisk57({...f,level:tier+1},market52())))+pair('Getiri çarpanı','+0,32')+(tier===1?'<b>'+special+'</b><small>'+benefit+'</small>':''),block,()=>{
  if(f!==g.firm||tier!==f.level||need(0,price))return
  f.level++;f.net-=price;result('Kapasite arttı',sector[0]+' gelişti. '+(tier===1?benefit:'En yüksek kapasiteye ulaştın.'),{money:-price},10,0,()=>firmDesk(),'İşletmeme dön')
 },'Yatırım yap'),block,'inspect'):''
 modal(v[0],top+startupPanel52()+rows+up+(tier>=2?fold('star',special,'','<small>'+benefit+'</small>'):'')+fold('settings','Yönetim','',pair('Kademe',tier+' / 3')+pair('Teslimat',f.wins)+pair('Kuruluştan beri net',tl(f.net))+'<small>İkinci boş mevsimden itibaren −4 itibar / mevsim.</small>'+option('work','İşletmeyi devret',tl(sale),()=>detail('İşletmeyi devret',pair('Satış',tl(sale))+pair('Son dönem gideri',tl(finalCost))+pair('Son net sonuç',tl(f.net+sale-finalCost)),'',()=>{
   if(g.firm!==f)return
   g.firm=null;result('Devir tamam',v[0]+' el değiştirdi.',{money:sale-finalCost},0,0)
 },'Devri onayla'))),wallet)
}
function idleFirm(notes){
 const f=g.firm
 if(!f||once('client51'))return
 f.quiet=Math.min(4,f.quiet+1)
 if(f.quiet>=2&&f.rep){f.rep=clamp(f.rep-4);if(f.quiet===2)notes.push(ventures[f.id][0]+' müşteri kaybediyor. İtibar −4.')}
}
