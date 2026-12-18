// Milestones belong to this life. Unlocks survive sales, retirement and breakups.
const groups60=['Tümü','Hayat','Kariyer','Birikim','İlişkiler','Şehir','Oyun']
const badges60=[
 ['school',1,'Okul yılları','Liseden mezun ol','school',1,()=>!!g.yearbook52,20],
 ['degree',1,'Kep havada','Üniversiteyi bitir','skill',1,()=>g.degree,40],
 ['skill',1,'Bir işin ustası','Bir becerini 10 yap','journal',10,()=>Math.max(...g.abilities),20],
 ['goal',1,'Hayalim','Hayat hedefini tamamla','sunrise',1,()=>g.goalDone,40],
 ['age',1,'Yarım asır','50 yaşına ulaş','fall',50,age,30],
 ['age80',1,'Çınar','80 yaşına ulaş','park',80,age,50],
 ['job',2,'İlk imza','İşe gir','work',1,()=>g.job>=0||g.worked>0,15],
 ['promotion',2,'Terfi','İkinci kademeye çık','work',1,()=>g.rank,15],
 ['top',2,'Zirve','Son kademeye ulaş','cup60',3,()=>g.rank,35],
 ['work',2,'Emek','10 yıl çalış','journal',40,()=>g.worked,30,1500],
 ['firm',2,'Kendi işim','Girişim kur veya şube aç','shop',1,()=>!!g.firm||g.cafes?.some(Boolean),25,1200],
 ['project',2,'Teslim günü','Bir projeyi tamamla','work',3,()=>Math.max(0,...g.trips),20],
 ['money',3,'Altı hane','100.000 ₺ net nakit biriktir','money',1e5,savings60,15,500],
 ['million',3,'Milyoner','1 milyon ₺ net nakit biriktir','money',1e6,savings60,35,2500],
 ['rich',3,'Büyük servet','10 milyon ₺ net varlık','money',1e7,()=>netAssets()-(g.busDue||0),50],
 ['home',3,'Tapu','Ev satın al','home',1,()=>g.house>=3,30],
 ['auto',3,'İlk kontak','Araba al','auto60',1,()=>vehicle()?.[1]===2,20],
 ['love',4,'Kalp atışı','İlişkiye başla','heart',1,()=>g.partner>=0,15],
 ['wedding',4,'İki imza','Evlen','heart',1,()=>g.married,20,500],
 ['anniversary',4,'Beşinci yıl','5 yıl evli kal','heart',20,yearsMarried60,30,750],
 ['anniversary25',4,'Gümüş yıl','25 yıl evli kal','heart',100,yearsMarried60,50,1500],
 ['parent',4,'Bir kişi daha','Çocuk sahibi ol','people',1,()=>g.child>=0,25],
 ['friends',4,'Sıkı dostlar','3 arkadaşınla 80 yakınlığa ulaş','people',3,()=>g.rel.filter((v,n)=>v>=80&&n!==g.partner&&((n>0&&n<4)||n>=6)).length,25],
 ['city',5,'Gezgin','6 farklı semte git','city',6,()=>g.medals60.areas.length,15],
 ['istanbul',5,'İstanbullu','Tüm semtleri gez','city',city.length,()=>g.medals60.areas.length,45,1000],
 ['album',5,'Arşivci','Gar albümünü tamamla','journal',3,()=>g.archive,20],
 ['kind',5,'İyi komşu','Vicdanını 60’a çıkar','mood',60,()=>g.ethic,25],
 ['jail',5,'Demir parmaklıklar','Hapse gir','jail60',1,()=>g.convictions,10],
 ['triple',6,'Isınma','3 farklı mini oyunda hedefi tuttur','pad',3,gamesWon60,20],
 ['all',6,'Çok yönlü','Tüm oyunlarda hedefi tuttur','cup60',games.length,gamesWon60,50,1500],
 ['hoops',6,'File sesi','Tek turda 8 basket at','ball60',8,()=>g.records[9],20],
 ['music',6,'Sahnede','40 notayı yakala','summer',40,()=>g.records[6],20],
 ['runner',6,'Kusursuz koşu','24 engeli aş','park',24,()=>g.records[3],25],
 ['pro',6,'Ustalık','Bir mini oyunda Usta ol','cup60',bands60[3],()=>Math.max(...games.map((_,n)=>practice60(n).wins)),25]
]
function savings60(){return g.money-debtTotal()-(g.busDue||0)}
function yearsMarried60(){return g.married?Math.max(0,g.turn-(g.spouseSince??g.turn)):0}
function gamesWon60(){return games.filter((_,n)=>g.records[n]>=target(n)).length}
function trackMedals60(){
 if(!g||g.school52||creating)return
 let m=g.medals60
 if(!m||!Array.isArray(m.areas)||!Array.isArray(m.grants)||!Array.isArray(m.open))m=g.medals60={areas:[],grants:[],open:[]}
 if(city[g.here]&&!m.areas.includes(g.here))m.areas.push(g.here)
 for(const [id,,,,,target,read] of badges60)if(!m.open.includes(id)&&(Number(read())>=target||id==='pro'&&games.some((_,n)=>practice60(n).level>=3)))m.open.push(id)
}
function available60(){const m=g?.medals60;return Array.isArray(m?.open)&&Array.isArray(m.grants)?badges60.filter(([id])=>m.open.includes(id)&&!m.grants.includes(id)):[]}
function medalLink60(){
 trackMedals60()
 const reward=available60().length?noticeDot66('Alınabilir ödül'):''
 return option('cup60','Başarımlar'+reward,'',()=>medals60())
}
function recordLink60(){
 return fold('journal','Sicil ve vicdan','',moralBar()+pair('Hapis cezası',g.convictions)+pair('Vicdan puanı',g.ethic)+pair('Yakalanma',g.caught)+pair('Hapis süresi',g.served*3+' ay')+pair('Yeraltı kazancı',tl(g.darkBalance))+'<small>Her mevsim şüphe 12 azalır.</small>')
}
function collect60(ids,group){
 if(!g||g.dead||g.school52||g.event||!canSave)return
 const matches=available60().filter(row=>ids.includes(row[0]))
 if(!matches.length)return
 const prev=JSON.stringify(g),top=pop.scrollTop
 let xp=0,cash=0
 for(const [id,,,,,,,points,reward=0] of matches){xp+=points;cash+=reward;g.medals60.grants.push(id)}
 const msg='+'+xp+' DP'+(cash?' · +'+tl(cash):'')
 resultNotice='';g.money+=cash;gain(xp);checkGoal();log('Başarımlar · '+matches.map(a=>a[2]).join(', ')+' · '+msg)
 commit()
 if(!canSave){g=JSON.parse(prev);render();return medals60(group,'Kaydedilemedi. Ödülün korunuyor.')}
 tone(920,.18);medals60(group,msg+resultNotice)
 pop.scrollTop=top
}
function medalProgress60(id,n){
 if(id==='pro'&&n===bands60[3])return n+' başarı'
 if(id==='work'||id.startsWith('anniversary'))return (n/4).toLocaleString('tr-TR')+' yıl'
 return fmt(n)
}
function medals60(group=0,message=''){
 trackMedals60()
 const m=g.medals60,ready=available60()
 const state=id=>m.grants.includes(id)?2:m.open.includes(id)?0:1
 const rows=badges60.filter(a=>!group||a[1]===group).sort((a,b)=>state(a[0])-state(b[0])).map(([id,,title,desc,icon,max,read,points,reward])=>{
  const k=state(id),val=clamp(Number(read())||0,max)
  return '<article class="badge60 stage'+k+'"><span>'+i(icon,30)+'</span><div class="fill"><b>'+title+'</b><small>'+desc+'</small>'+
   (k===1&&max>1?bar(100*val/max,'#8260d7')+'<small>'+medalProgress60(id,val)+' / '+medalProgress60(id,max)+'</small>':'')+
   (k===2?'':'<small class="bonus60">+'+points+' DP'+(reward?'　+'+tl(reward):'')+'</small>')+'</div>'+
   (k===0?btn('Al',()=>collect60([id],group),'get60',!canSave,title+' ödülünü al'):i(k===1?'lock-keyhole':'circle-check',20))+'</article>'
 }).join('')
 const tabs=groups60.map((t,j)=>btn(t,()=>medals60(j),j===group?'active':'')).join('')
 modal('Başarımlar','<div class="vault60">'+i('cup60',49)+'<div class="fill"><b>'+m.open.length+' / '+badges60.length+'</b><small>Bu hayatta</small></div>'+
  (ready.length?btn('Tümünü al · '+ready.length,()=>collect60(ready.map(a=>a[0]),group),'get60',!canSave):'')+'</div><div class="cats60">'+tabs+'</div>'+(message?'<div class="claimed60" role="status">'+esc(message)+'</div>':'')+rows,()=>character(0),'awards60')
 const tabsBox=pop.querySelector('.cats60'),active=tabsBox.querySelector('.active')
 tabsBox.scrollLeft=active.offsetLeft-tabsBox.offsetLeft-(tabsBox.clientWidth-active.clientWidth)/2
}
