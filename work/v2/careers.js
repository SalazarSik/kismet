const morLogo='<span class="morLogo" aria-hidden="true">MS</span>'
function applicationLock(j){
 if(g.retired)return 'Emeklisin.'
 if(g.job===j)return 'Mevcut işin.'
 if(once('hired'))return 'Bu mevsim işe başladın.'
 if(once('apply'+j))return 'Gelecek mevsim tekrar başvur.'
 const gaps=missing(j)
 if(gaps.length)return gaps.length+' eksik koşul · '+gaps[0][0]
 return g.energy<10?'Görüşme için 10 enerji gerekiyor.':''
}
function morMenu(board){
 return '<div class="jobHero"><div class="row">'+morLogo+'<div class="fill"><strong>'+(board?'İş ilanları':jobTitle())+'</strong><small>'+(!board&&g.job>=0?tl(takeHome())+' / ay · ':'')+g.worked*3+' ay deneyim</small></div></div><div class="mtabs">'+
 btn('İş ilanları',()=>listJobs(),board?'active':'')+btn('Kariyerim',career,board?'':'active')+'</div></div>'
}
function openCareers(){if(g.job>=0||g.retired)career();else listJobs()}
const experienceNote='Herhangi bir işte vardiyanı tamamla. Mevsimi geçince toplam deneyimine ve mevcut kademendeki kıdemine 3 ay eklenir.'
const jobGuide=n=>town(defaultGameTown(n))+' · '+placesFor[n]
function requirements(j){
 const q=jobs[j],s=q.s,n=q.game
 const rows=[
 ['Seviye '+g.level+' · Gereken '+q.level,g.level>=q.level,'Seviye için gereken puanı profilde görebilirsin.'],
 [skills[s]+' '+skillVal(s)+' · Gereken '+q.min,skillVal(s)>=q.min,'Karakterinden puan dağıt veya Kampüs’te atölyeye katıl.']]
 if(q.knowledge)rows.push(['Bilgi '+g.skill+' / '+q.knowledge,g.skill>=q.knowledge,'Evim → Kendi başına çalış veya öğrenciysen kütüphaneye git.'])
 if(q.work)rows.push(['Toplam iş deneyimi '+g.worked*3+' / '+q.work*3+' ay',g.worked>=q.work,experienceNote])
 if(q.score)rows.push([acts[n]+' · Rekor '+g.records[n]+' / '+q.score,g.records[n]>=q.score,
 (careerOnly.includes(n)?'Önce Mor Site’den '+jobs.find(x=>x.game===n).titles[0]+' olarak işe gir. ':n===1?'Öğrenci veya mezun ol. ':'')+jobGuide(n)+' → '+acts[n]+'. Tek denemede '+q.score+' puan kazan.'])
 if(q.req)rows.push([qualification[q.req],q.req==='degree'?g.degree:q.req==='network'?Math.max(g.rel[1],g.rel[2])>=75:has(q.req),
 ({degree:'Kampüs → Üniversiteye kaydol. 16 mevsim ve 8 kredi gerekir.',course:'Kampüs → Meslek sertifikası.',network:'İlişkiler → Bir arkadaşınla vakit geçir.',bike:'Sarı Site → Araç ilanları.'})[q.req]||'Alışveriş → Ekipman ve ev eşyaları.'])
 return rows
}
function checklist(rows){
 return '<div class="requirements">'+rows.map(([label,ok,tip])=>{
 const title=label.replace(' · Gereken ',' / ').replace('Toplam iş deneyimi','Deneyim')
 const line=i(ok?'circle-check':'lock-keyhole',17)+'<span class="fill">'+title+'</span>'
 return !ok&&tip?'<details><summary>'+line+i('chevron-right',16)+'</summary><p>'+tip+'</p></details>':'<div class="met">'+line+'</div>'
 }).join('')+'</div>'
}
const promotionTarget56=(j,r)=>Math.ceil((2*requiredQuarters(j,r)-careerEdge56(j))*(enabled58('coach')?.75:1))
const mastery57=()=>Math.min(24,(enabled58('coach')?g.tenure+2*g.practiced:g.practiced)+4*clamp(g.coached57|0,6))
function train57(j){
 const limit=mastery57()>=24
 if(limit)return ''
 const lock=!once('shift')?'Önce vardiyanı tamamla.':once('coach57')?'Bu mevsim eğitim verdin.':need(20)
 return option('people','Ekibe eğitim ver','+4 ustalık · −20 enerji',()=>detail('Ekibe eğitim ver',pair('Ustalık',mastery57()+' → '+Math.min(24,mastery57()+4))+spend(20),lock,()=>{
  if(lock||g.job!==j||g.rank!==2||once('coach57')||!once('shift')||need(20)||mastery57()>=24)return
  used('coach57')
  const n=clamp(g.coached57|0,5)
  g.coached57=n+1
  result('Eğitim tamamlandı',['İlk gün en çok zorlandığın işi adım adım gösterdin.','Yeni başlayanlar için kısa bir kontrol listesi hazırladın.','Çıraklardan biri aynı işi daha kısa yoldan yaptı.','Ekibi ikiye ayırıp bir kriz provası yaptın.','Bu kez bir adım geri çekildin. Ekip işi kendi başına bitirdi.','İlk eğittiğin kişi bugün yeni birine yol gösterdi.'][n]+' Ustalık '+mastery57()+'/24.',{energy:-20},12,0,career,'Kariyerime dön')
 },'Eğitimi başlat'),lock,'inspect')
}
function promotion(j,r){
 const q=jobs[j],units=promotionTarget56(j,r),min=r===2?9:4+2*r,threshold=r===2?85:65
 return [
 ['Terfi puanı '+progressUnits()+' / '+units,progressUnits()>=units,'Mevsim sonunda normal vardiya +2, başarılı iş görevi +3.'],
 ['Performans '+g.perf+' / '+threshold,g.perf>=threshold,'Mevsimin ilk vardiyası +16, başarılı meslek göreviyle +26.'],
 [skills[q.s]+' '+skillVal(q.s)+' / '+min,skillVal(q.s)>=min,'Beceri puanı dağıt veya atölyeye katıl.'],
 ...(r===2?[['Ustalık '+mastery57()+' / 24',mastery57()>=24,(enabled58('coach')?'Vardiya sonunda +1, başarılı iş görevinde ek +2':'Başarılı iş görevinde +1')+', ekip eğitiminde +4 ustalık.']]:[])]
}
function jobLadder(j){
 const q=jobs[j],current=g.job===j,active=current?g.rank:0
 const steps=q.titles.map((t,r)=>{
 const future=r>active,past=r<active
 const mark=future?i('lock-keyhole',14):past?i('check',15):r+1
 const detail=past?'Tamamlandı':!future?(current?'Şu anki kademen':'Başlangıç'):promotionTarget56(j,r-1)+' puan · '+skills[q.s]+' '+(r===3?'9 · Ustalık 24':2+2*r)
 return '<div class="rung '+(future?'lockedRank':past?'pastRank':'atRank')+'"><span>'+mark+'</span><div class="fill"><b>'+t+'</b><small>'+detail+'</small></div><b>'+tl(takeHome(j,r))+'</b></div>'
 }).join('')
 return fold('work','Kariyer yolu',q.titles[3]+' · '+tl(takeHome(j,3)),'<div class="ladder">'+(enabled58('coach')?pair('Kariyer Koçu','+%15 maaş · Hızlı terfi'):'')+steps+(careerEdge56(j)?pair('Kişilik · gereken puan',(careerEdge56(j)>0?'−':'+')+Math.abs(careerEdge56(j))):'')+'<small>Performans 65 / 65 / 85 · Vardiya +2 · Görev +3</small></div>')
}
function career(){
 const j=g.job,q=jobs[j],r=g.rank
 let t=q?'<div class="between"><b class="row">'+i('calendar-days',17)+' '+(once('shift')?'Vardiya tamam':'Vardiya bekliyor')+'</b>'+infoButton('Deneyim','<p>'+experienceNote+'</p>')+'</div>'+(g.miss?'<b class="bad">Devamsızlık · '+g.miss+'/3</b>':''):pair(jobTitle(),tl(income())+' / ay')
 if(q){
 t+=shiftOptions()+tradePath(j)+business()+([3,17].includes(j)&&r===3?'<small>Başarılı iş göreviyle bu dönem 13.500 ₺ ürün primi kazanırsın.</small>':'')
 if(r<3){
 const rows=promotion(j,r),locked=rows.some(x=>!x[1])
 t+='<div class="between"><b>Terfi · '+q.titles[r+1]+'</b><small>'+rows.filter(x=>x[1]).length+' / '+rows.length+' koşul</small></div>'+checklist(rows)+(r===2?train57(j):'')+btn('Terfi · '+tl(takeHome(j,r+1))+' / ay',()=>detail('Terfi',pair('Yeni unvan',q.titles[r+1])+pair('Aylık net maaş',tl(takeHome(j,r+1)))+'<small>Yeni kademede performansın 10 ile başlar.</small>','',()=>{if(g.job!==j||g.rank!==r||promotion(j,r).some(x=>!x[1]))return;g.rank++;g.coached57=0;g.perf=10;g.tenure=g.practiced=0;later('lead',1);result('Terfi aldın!',jobTitle()+' oldun.',{mood:12},45,0)},'Terfiyi kabul et'),'btn',locked)
 }else t+='<div class="panel">En üst kademedesin · '+jobTitle()+'</div>'
 t+=jobLadder(j)
 }
 t+=tradeLink()
 if(g.track>=0)t+=option('star','Hedefim · '+jobs[g.track].titles[0],missing(g.track).length?missing(g.track).length+' eksik koşul':'Başvuruya hazırsın.',()=>jobDetail(g.track))
 t+=fold('school','Gelişim',g.study?g.stampsStudy+' / 8 kredi':g.degree?'Mezun':'Eğitim ve beceriler',option('school','Eğitim',g.study?'Öğrenci · '+g.stampsStudy+' / 8 kredi':g.degree?'Üniversite mezunu':education55()+' · Kampüs',campus)+option('star','Gelişim','Beceriler, hedefler ve atölyeler',roadmap))
 if(q){
 if(age()>=60){let pension=Math.floor(takeHome()*Math.min(.74,.32+g.worked/240));t+=option('summer','Emekli ol',tl(pension)+' / ay',()=>detail('Emeklilik',pair('Aylık emekli maaşı',tl(pension))+'<p>İşinden ayrılırsın ve yeni bir işe başvuramazsın.</p>','',()=>{g.pension=pension;g.retired=true;g.job=-1;g.track=-1;result('Emeklilik','Artık zamanın sana ait.',{mood:14},50,0)},'Emekli ol'))}
 t+=option('x','İstifa et','Kıdemin ve maaşın sona erer.',()=>modal('İstifa','<p>İşinden ayrılmak istiyor musun?</p>'+btn('Ayrıl',()=>{g.job=-1;g.rank=g.miss=g.tenure=g.practiced=0;result('Yeni bir sayfa','İşinden ayrıldın.',{energy:8},0,0)},'btn red'),career))
 }
 modal('Mor Site',morMenu(false)+t,null,'myCareer')
}
function listJobs(ready=false,top=0){
 const listings=jobs.map((q,j)=>({q,j,lock:applicationLock(j)})).filter(x=>x.j!==g.job)
 listings.sort((a,b)=>Number(!!a.lock)-Number(!!b.lock)||missing(a.j).length-missing(b.j).length||a.q.pay[0]-b.q.pay[0])
 const open=listings.filter(x=>!x.lock)
 const filters='<div class="jobFilters">'+btn('Tümü · '+listings.length,()=>listJobs(),ready?'':'active')+btn('Başvurabilirim · '+open.length,()=>listJobs(true),ready?'active':'')+'</div>'
 const source=ready?open:listings
 const rows=source.map(({q,j,lock})=>{
 const gaps=missing(j).length
 const badge=lock?(gaps?gaps+' eksik':lock):staffPass(j)?'İstanKart':''
 return btn('<span class="jobPic">'+jobArt60(j,25)+'</span><span class="fill"><b>'+q.titles[0]+(g.track===j?' ★':'')+'</b><small>'+town(routesByJob[j])+(badge?' · '+badge:'')+'</small></span><strong>'+tl(takeHome(j,0))+'</strong>'+i(lock?'lock-keyhole':'chevron-right',16),()=>jobDetail(j,ready,pop.scrollTop),'vacancy '+(lock?'closedJob':'openJob'))
 }).join('')
 modal('Mor Site',morMenu(true)+option('lock60','Kayıt dışı işler',underTitle(),underworld)+filters+'<small>Aylık net maaş</small>'+(rows||'<p>Başvuruya uygun ilan yok.</p>'),null,'jobboard')
 if(top)pop.scrollTop=top
}
function jobDetail(j,ready=false,top=0){
 const q=jobs[j],n=q.game
 if(g.job===j)return career()
 const lock=applicationLock(j),rows=requirements(j),gaps=rows.filter(x=>!x[1]),met=rows.filter(x=>x[1])
 modal(q.titles[0],'<div class="roleHero">'+jobArt60(j,36)+'<div class="fill"><small>'+town(routesByJob[j])+(staffPass(j)?' · İstanKart dahil':'')+'</small><strong>'+tl(takeHome(j,0))+' / ay</strong></div></div>'+
 '<div class="metrics">'+metric('city','Ulaşım / ay',tl(commuting(j)))+metric('money','3 aylık fark',tl(net(j,0)))+'</div>'+
 (gaps.length?'<b>Eksik koşullar · '+gaps.length+'</b>'+checklist(gaps):'')+
 (lock&&!gaps.length?'<b class="bad">'+lock+'</b>':'')+
 btn('İş görüşmesi · −10 enerji',()=>interview(j),'btn',!!lock)+
 btn(g.track===j?'Hedefi kaldır':'Kariyer hedefim yap',()=>{g.track=g.track===j?-1:j;commit();career()},'btn light')+
 jobLadder(j)+(j?fold('work','Girişim fırsatı',ventures[j][0],pair('Sermaye',tl(launchPrice58(j)))+'<small>'+(minFirmRank59()===1?'İkinci':'Üçüncü')+' kademe ve iki portföy adımı gerekiyor.</small>'):'')+(met.length?fold('circle-check','Tamamlanan koşullar',met.length+' / '+rows.length,checklist(met)):'')+
 fold('journal','İş görevi',acts[n]+' · '+target(n)+' puan','<small>Hedefe ulaşınca vardiyan ve meslek görevin tamamlanır.</small>'+(q.score&&g.records[n]<q.score?gameOption(n):'')+option('school','Kampüs','Eğitim ve beceriler',campus)+marketLink()),()=>listJobs(ready,top),'roleSheet')
}
