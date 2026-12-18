// All routes use the same preview and commit boundary.
const categories={
 earn:['briefcase-business','Kazanç','#956009','#fff0c4'],
 learn:['book-open','Eğitim','#3155b4','#e4edff'],
 care:['heart-pulse','Sağlık','#a73551','#ffe3e7'],
 social:['users-round','Sosyal','#7050b0','#f0e7ff'],
 fun:['smile','Keyif','#007569','#d6f6ed'],
 dark:['lock-keyhole','Yeraltı','#514771','#ebe7ff'],origin:['home','Mahallem','#ba5c28','#ffedcc']
}
const catIcon=(k,s=18)=>{let [icon,label,color,bg]=categories[k];return '<span class="caticon" title="'+label+'" style="color:'+color+';background:'+bg+'">'+i(icon,s)+'</span>'}
function group(id,...rows){return '<section class="group"><h3>'+catIcon(id)+' '+categories[id][1]+'</h3>'+rows.join('')+'</section>'}
function previewBack(){
 const content=$('pane').innerHTML,cls=pop.className,y=pop.scrollTop
 return ()=>{pop.className=cls;$('pane').innerHTML=content;pop.scrollTop=y}
}
const signed=(v,s)=>'<b class="'+(v<0?'bad':'good')+'">'+(v<0?'−':'+')+s+'</b>'
function impact(e,actual=false){
 return Object.entries(e).map(([k,value])=>{
 const rel=k.startsWith('rel'),n=Number(k.slice(3))
 let v=value
 if(!actual&&v>0){
 if(k==='skill'&&g.strong===1)v+=3
 if(rel&&g.strong===0)v+=3
 }
 if(!actual&&k!=='money'&&(rel||stats[k])&&!(k==='energy'&&v<0)){
 const before=rel?g.rel[n]:g[k];v=clamp(before+v)-before
 }
 if(!v)return ''
 if(Object.hasOwn(stats,k))return '<b class="'+(v<0?'bad':'good')+'">'+activityIcon(k,v)+'</b>'
 const desc=k==='money'?tl(Math.abs(v)):fmt(Math.abs(v))+' '+(rel?names[n]+' yakınlık':stats[k]||k)
 return signed(v,desc)
 }).join('')
}
function spend(en,cost=0){return '<span class="tags">'+impact({energy:-en,money:-cost})+'</span>'}
function need(en=0,cost=0){return g.energy<en?'Enerji yetersiz.':cost>0&&g.money<cost?'Bakiye yetersiz.':''}
function detail(title,body,blocked,run,label='Başla',back=previewBack()){
 modal(title,body+(blocked?'<div class="reason">'+i('lock-keyhole',18)+blocked+'</div>':'')+btn(label+i('arrow-right',18),()=>{if(!blocked)run()},'btn wide',!!blocked),back,'activity')
}
function act(k,t,d,en,cost,msg,e,fn,block='',district=null){
 if(district==null)[d,msg,fn]=action65(t,d,msg,fn)
 const key='act:'+t+(Object.keys(e).find(k=>k.startsWith('rel'))||'')
 const lock=block||(once(key)?'Bu mevsim tamamlandı.':need(en,cost))
 const rebate=cost>0&&['Kahve molası','Sağlık kontrolü','Felekten bir gece'].includes(t)?cashReward(cost):0
 const delta={energy:-en,money:rebate-cost,...e}
 const purpose=({ 'Meslek sertifikası':'Muhasebe, lojistik ve emlak','Üniversiteye kaydol':'Diploma · 4 yıl ve 8 kredi','Vardiyayı tamamla':'Performans +16','Garın hikâyesini araştır':'Albüm · '+g.archive+'/3','Mahalle etkinliğine katıl':'Yeni bir arkadaş edin' })[t]||(t.endsWith(' atölyesi')?'+1 beceri':'')
 const about=activityText(t,d)
 const badges='<span class="tags">'+impact(delta)+stampTag63(district)+'</span>'
 return option(k,t,badges,()=>detail(t,quickLook(k,t,purpose,about,badges)+(rebate?pair('Dahil olan iade',tl(rebate)):'')+riskHint(delta.energy,delta.mood),lock,()=>{
 if(once(key)||need(en,cost)||district!=null&&district!==g.here)return
 used(key);if(rebate)bankMove(t+' · İade',rebate);fn?.()
 if(district==null)return result(t,msg,delta)
 result(t,msg,delta,15,1,closePage,'Haritaya dön',0,stamp63(district))
 }),lock,'inspect')
}
function activityText(t,d){
 return ({
 'Meslek sertifikası':'Ön muhasebe ve stok takibi öğrenirsin. Sertifikan kalıcıdır. Muhasebe, lojistik ve emlak ilanlarındaki belge koşulunu karşılar.',
 'Üniversiteye kaydol':'Her yıl 2 kredi topla. Azami 24 aktif mevsim. Kütüphane veya hafıza çalışmasıyla mevsim başına 1 kredi alabilirsin. Aylık eğitim gideri 1.150 ₺. Mezuniyet +20 bilgi ve diploma verir.',
 'Kütüphanede çalış':g.study?'Ders notlarını gözden geçir. '+(once('lesson')?'Bu mevsimin kredisini aldın.':g.stampsStudy>=8?'Gerekli kredilerin tamam.':'1 ders kredisi alırsın.'):'Kampüs kütüphanesi yalnızca kayıtlı öğrencilere açık. Evim → Eğitim bölümünde kendi başına çalışabilirsin.',
 'Vardiyayı tamamla':'Mevsimlik çalışma koşulunu karşılar. Performansın 16 artar. Terfi için gereken uygulama başarısını kazanmak için meslek etkinliğini tamamla.',
 'Dinlen':'Evde bir gün geçir. Dinlenme hakkın gelecek mevsimde yenilenir.',
 'Kahve molası':'Bir fincan kahveyle enerjini yenile. Her mevsim bir kez kullanabilirsin.',
 'Mahalle etkinliğine katıl':'Parktaki fotoğraf yürüyüşüne katıl. Yeni bir arkadaş edinirsin.',
 'Ek vardiya al':'Kafede kapanışa kal. Ücretini hemen alırsın. Bu ek iş, düzenli işinin vardiyası sayılmaz.',
 'Garın hikâyesini araştır':d
 })[t]||d
}
function moreInfo(t){
 const req=t==='Meslek sertifikası'?'course':t==='Üniversiteye kaydol'?'degree':null
 if(!req)return ''
 return '<h3>Hangi işlerde geçerli?</h3>'+jobs.map((j,k)=>j.req===req?'<div><b>'+j.titles[0]+'</b><small>'+requirements(k).filter(([name])=>name!==qualification[req]).map(([name,ok])=>(ok?'✓ ':'')+name).join(' · ')+'</small></div>':'').join('')
}
const acts=['Kahve hazırla','Hafıza çalışması','Balık tut','Park koşusu','Paket dağıt','Mutfağa geç','Sokakta müzik yap','Afiş tasarla','Kasada çalış']
const gameIcons=['cafe','skill','sea','park','bike','chef-hat','journal','flower','money']
const possibleIncome=amount=>amount>0?'<b class="potential">En çok '+tl(amount)+'</b>':''
const gameTags=n=>'<span class="tags">'+impact({energy:-playCost(n)})+possibleIncome(maxPay(n))+'</span>'
function payoff(n){
 const cash=(unitPay(n)*scalePay61(n)/1000000).toLocaleString('tr-TR',{maximumFractionDigits:2})+' ₺'
 return ['Sipariş başına '+cash,'Doğru dizi başına +3 bilgi','Balık başına '+cash,'Sağlık ve mutluluk kazan','Teslimat başına '+cash,'Tabak başına '+cash+' ve bahşiş','Vuruş başına '+cash,'Tasarım başına '+cash+' ve +2 bilgi','Müşteri başına '+cash+' ve +1 bilgi','10 atış · Hedef 6 basket'][n]
}
const defaultGameTown=n=>[0,4,13,8,10,1,3,15,11,14][n]
const gameTown62=n=>jobAccess(n)?routesByJob[g.job]:defaultGameTown(n)
function gameOption(n,duty=false){
 if(once('game'+n))return ''
 const d=gameTown62(n)
 if(!duty&&g.here!==d)return option('city',acts[n]+' · '+town(d),spend(...fareTo(d)),()=>cross(d))
 const lock=gameLock(n)||need(playCost(n))
 return option(gameIcons[n],(duty?'İş görevi · ':'')+acts[n]+legendTag62(n),gameTags(n),()=>gamePage(n,lock),lock,'inspect')
}
function campus(){if(g.here!==4)return cross(4,false,campus);venue('Kampüs',{earn:()=>studentWork62()?campusWork55():'',learn:()=>
 registration55()+
 mapAct62('book-open','Kütüphanede çalış','Bilgi ve ders kredisi',15,0,'Kütüphanede çalıştın.'+(g.study&&!once('lesson')&&g.stampsStudy<8?' 1 ders kredisi aldın.':''),{skill:8},credit,g.study?'':'Üniversite öğrencisi olmalısın.')+publicGame62(1)+
 (has('course')?'':mapAct62('journal','Meslek sertifikası','Muhasebe ve lojistik',16,7800,'Ön muhasebe sertifikan hazır. Muhasebe elemanı ve lojistik uzmanı ilanlarında belge koşulu tamamlandı. Kalan koşulları Kariyer bölümünde görebilirsin.',{skill:5},()=>g.items.push('course'),has('course')?'Sertifikan var.':g.level<3?'Seviye 3 gerekli.':''))+
 (!workshops62()?'':option('star','Beceri atölyeleri','Bir beceriyi geliştir',()=>modal('Atölyeler',skills.map((s,j)=>act('skill',s+' atölyesi',s+' +1 · İş başvuruları ve hikâye seçimlerinde avantaj sağlar.',14,3000,s+' becerin 1 arttı.',{},()=>{g.abilities[j]++;used('workshop')},once('workshop')?'Bu mevsim atölyeye katıldın.':g.level<2?'Seviye 2 gerekli.':g.abilities[j]>=10?'En yüksek seviyedesin.':'')).join(''),campus)))})}
function extraShift62(){
 return [0,6].includes(g.job)&&!once('extra')?mapAct62('work','Ek vardiya al','Bahşişleri paylaş',26,0,'Kapanışa kadar çalıştın.',{money:2400,mood:-3},()=>used('extra')):''
}
function cafe(){venue('Mahalle kafesi',{care:()=>mapAct62('cafe','Kahve molası','Enerji kazan',0,200,'Bir kahve içtin.',{energy:12,mood:5}),fun:nightOut})}
function pier(){
 if(g.here===13)return venue('Sarıyer İskelesi',{earn:()=>publicGame62(2)})
 if(g.here===6)return venue('Bebek sahili',{fun:()=>mapAct62('heart','Sokak kedilerini besle','Sarı Site’de kedi sahiplenme seçeneği açılır.',6,350,'Bir tekir seni takip etti.',{mood:7},()=>mark('fed'))})
 venue('Kadıköy İskelesi',{fun:()=>once('ferry62')?'':option('sea','Vapurla karşıya geç',town(1)+' · +10 mutluluk'+spend(transit(1,true).en,transit(1,true).bill),()=>cross(1,true))})
}
function park(){if(g.here!==8)return cross(8,false,park);venue(g.here?'Semt parkı':'Moda sahili',{care:()=>publicGame62(3)+mapAct62('park','Uzun yürüyüş','Fotoğraf grubuyla parkı gez. İlk yürüyüşte yeni bir arkadaş edinirsin.',g.strong===2?6:12,0,flag('ada')?'Parkta uzun bir tur attın.':'Yolunu şaşıran bir fotoğrafçıya eşlik ettin. '+names[3]+' ile tanıştın.',{heart:10,mood:7,...(flag('ada')?{}:{rel3:35})},()=>mark('ada')),social:()=>flag('ada')?'':mapAct62('people','Mahalle etkinliğine katıl','Yeni bir arkadaş edin',12,0,'Fotoğraf gezisinde '+names[3]+' ile tanıştın.',{rel3:35,mood:10},()=>mark('ada'),flag('ada')?names[3]+' ile tanıştın.':'')})}
function home(){venue('Evim',{learn: ()=>mapAct62('book-open','Kendi başına çalış' ,'Evde ders videoları izleyip not çıkar. Öğrencilik gerekmez. Kampüs kütüphanesinde 15 enerjiyle 8 bilgi kazanabilirsin.',22,0,'Konuyu kendi kaynaklarınla öğrendin.',{skill:4}),care:()=>mapAct62('home','Dinlen','Dinlen',0,0,'Telefonu sessize aldın ve uyudun.',{energy:25,heart:4,mood:5},null,g.energy===100?'Enerjin zaten tam.':''),social:()=>goodWorks(),fun:()=>mapAct62('skill','Hobine zaman ayır','Sevdiğin parçayı çalmayı öğren.',12,0,'Bir parça öğrendin.',{mood:9,skill:4})+(has('cat')?mapAct62('heart','Kedinle oyna','Kedine vakit ayır.',5,0,'Kedin karton kutuyla oynadı.',{mood:15}):'')})}
function stage(){
 if(g.here===15)return venue('Tasarım stüdyosu',{earn:()=>publicGame62(7)})
 venue('Sahne',{earn:()=>publicGame62(6),social:()=>flag('rehearsed')?'':mapAct62('people',names[2]+' ile prova yap','Sokakta müzik yapma etkinliği açılır.',12,0,names[2]+' ile prova yaptın. Burada müzik yapabilirsin.',{rel2:10},()=>mark('rehearsed'),flag('rehearsed')?'Provayı tamamladın.':g.rel[2]<40?names[2]+' ile 40 yakınlık gerekli.':'')})}
