function station(){
 const notes=['Bir valizin içinden çıkan fotoğrafta tek bir kişi ters yöne bakıyor. Arka yüzde bir saat var, 17.12.','Aynı saatte çekilen ikinci karede yüzünü seçiyorsun. Elindeki tabelada “Hoş geldin abla” yazıyor.','Son karede iki kardeş birbirine sarılmış. Fotoğrafları tarih sırasına koyunca yıllar süren bir bekleyiş tek sayfaya sığdı. Albümün tamamlandı!']
 venue('Haydarpaşa arşivi',{learn:()=>'<div class="panel col">'+pair('Kavuşma · Fotoğraf albümü',g.archive+' / 3')+bar(g.archive/3*100,'#2979c4')+'<small>3 mevsim · 3 fotoğraf · 42 bilgi · Afiş geliri +%25</small></div>'+notes.slice(0,g.archive).map((n,j)=>'<p><b>0'+(j+1)+'</b> '+n+'</p>').join('')+(g.archive===3?gameOption(7):act('journal','Garın hikâyesini araştır','Tozlu kutulardan '+(g.archive+1)+'. fotoğrafı çıkar. Son kare bir sergi daveti ve afiş geliri bonusu açar.',9,0,notes[g.archive],{skill:5},()=>{if(++g.archive===3){mark('album');later('archiveReveal',1)}}))})
}
function identityPanel(){
 return '<div class="profileBox">'+pair('Büyüdüğün semt',town(localId()))+pair('Yaşadığın semt',town(g.residence))+pair('Bulunduğun semt',town(g.here))+shopShortcut()+moralBar()+'</div>'
}
function shopShortcut(){
 if(!around(localId()).some(r=>r[2].includes('origin')))return ''
 return option(g.bg===3?'shop':'home',g.bg===3?'Aile dükkânı':'Mahallem','',()=>g.here!==localId()?cross(localId()):modal(originName54(),originActivity()))
}
function proposal(j,en){
 const together=g.turn-g.loyal,lock=bondRead61(j).tension>=2?'Önce arayı düzeltin.':once('proposal')?'Bu mevsim zaten teklif ettin.':need(en)
 const odds=proposalChance61(j)
 const title='Evlenme teklif et'
 return option('heart',title,(together?together*3+' aydır birlikte':'Yeni birliktelik')+spend(en),()=>detail(title,'<p>Yakınlık, çekim ve birlikte geçirdiğiniz süre önemli.</p>'+spend(en),lock,()=>{
  if(g.partner!==j||g.married||once('proposal')||need(en)||bondRead61(j).tension>=2)return
  used('proposal');used('met'+j)
  const yes=Math.random()*100<odds
  const strain=bondRead61(j).tension
  bondWrite61(j,{tension:yes?0:Math.min(3,strain+1)})
  g.married=yes;if(yes)startHousehold()
  result(yes?'Evet!':'Biraz daha zaman',names[j]+(yes?' elini tuttu. “Yarın sabah ilk işimiz bu olsun.” Nikâhın ardından iki şahidinizle birlikte vapura bindiniz. '+spouseStatus():' · “'+(strain?'Biraz duralım. Önce konuşmamız gerek.':'Yanında mutluyum ama henüz hazır değilim.')+'”'),{energy:-en,mood:yes?24:-9,['rel'+j]:yes?10:-6})
 },'Teklif et'),lock,'inspect')
}
function moralBar(){
 return pair('Vicdan',g.ethic>15?'İyiliksever':g.ethic< -15?'Acımasız':'Tarafsız')+'<div class="axis"><b style="left:'+(g.ethic+100)/2+'%"></b></div>'+pair('Kötü', 'İyi')+pair('Şüphe',g.heat+' / 100')+bar(g.heat,'#cc5565')
}
const underTitle=()=>['Yabancı','Aracı','Çete üyesi','Çete lideri'][g.shadow>=6?3:g.shadow>=3?2:g.shadow?1:0]
function conscience(delta){g.ethic=Math.max(-100,Math.min(100,g.ethic+delta))}
function underworld(){
 const work=[['Şüpheli teslimat',32000,0,'','Paketi bıraktın. Akşama doğru mahallede iki gencin hastaneye kaldırıldığını duydun.'],['Kaçak madde ağı',92000,1,'seal','Parayı aldın. Ertesi gün bir arkadaşın, kardeşinin bağımlılığı yüzünden okulu bıraktığını anlattı.'],['Silah kaçakçılığı',265000,3,'mask','Mahallede silah sesleri duyuldu. Haberlerde gördüğün dükkânı tanıyorsun.'],['Çete hesaplaşması',1120000,6,'mask','Hesap kapandı dediler. Haftalardır ilk kez telefon çalınca açmaya korktun.']]
 const dark=work.map(([t,pay,min,id,msg],j)=>{
 const {risk,fine,pause,heat}=darkTerms(j),chance=custodyOdds[j],termLength=sentenceTerm(j)
 const seizure=j===3?Math.floor(Math.max(0,g.money)*.4):0
 const lock=g.suspended?'Ceza · '+g.suspended+' mevsim kaldı':g.shadow<min?min+' başarılı iş gerekli.':id&&!has(id)?'Karaborsa · '+(id==='mask'?'Ruhsatsız silah':'Kaçak madde')+' gerekli.':j>1&&g.ethic> -25?'Vicdan −25 veya daha düşük olmalı.':once('dark')?'Bu mevsim iş aldın.':need(18)
 return option('lock-keyhole',t,'Risk %'+risk+' · −'+tl(fine)+'<span class="tags">'+possibleIncome(pay)+impact({energy:-18})+'</span>',()=>detail(t,pair('Başarı',tl(pay))+pair('Yakalanma riski','%'+risk)+pair('Ceza','−'+tl(fine))+pair('Yeraltı yasağı',pause+' mevsim')+pair('Yakalanırsan hapis','%'+chance)+pair('Önceki hapis cezaları',g.convictions)+pair('Hapis süresi',termLength*3+' ay')+'<small>Hapiste seçim yapamazsın. Yaşın ilerler, giderler ve yasak süresi işler.</small>'+(seizure?'<small class="bad">Yakalanırsan ayrıca %10 ihtimalle nakdinin %40’ına el konur. Bu durumda toplam kayıp '+tl(fine+seizure)+'.</small>':'')+'<small>Vicdan −15 · Şüphe +'+heat+' · Ödeyemediğin ceza borç olur.</small>',lock,()=>{
 used('dark');conscience(-15);g.heat=clamp(g.heat+heat)
 if(Math.random()*100<risk){const extra=seizure&&Math.random()<.1?seizure:0;g.suspended=pause+1;g.caught++;g.darkBalance-=fine+extra;const term=verdict(j);if(term)return convict(j,t,term,fine,extra);result('Yakalandın','Mahalledeki soruşturmada adın geçti. '+pause+' mevsim iş alamayacaksın.'+(extra?' Ayrıca '+tl(extra)+' nakde el kondu.':''),{money:-fine-extra,mood:-10-j*3,energy:-18});return}
 g.shadow++;g.darkBalance+=pay;result(underTitle(),msg+' Vicdanın azaldı, şüphe arttı.',{money:pay,energy:-18,mood:-4})
 },'Riski kabul et'),lock,'inspect')
 }).join('')
 modal('Yeraltı','<div class="metrics">'+metric('star',underTitle(),g.shadow+' iş')+metric('triangle-alert','Şüphe',g.heat+' / 100')+'</div>'+(g.suspended?pair('Ceza süresi',g.suspended+' mevsim'):'')+
 option('chip60','Arka Oda','Kaçak masalar · Kart ve rulet',cardRoom)+option('shopping-bag','Karaborsa','Kaçak madde ve ruhsatsız silah',blackMarket,g.shadow?'':'İlk işi başarıyla bitir.')+(once('dark')?'':dark))
}
function blackMarket(){
 modal('Karaborsa',[['seal','Kaçak madde',7500,'Madde ağına girme seçeneği açılır. Şüphe +10.'],['mask','Ruhsatsız silah',23500,'Silah kaçakçılığı ve çete hesaplaşması açılır. Şüphe +18.']].map(([id,t,p,d])=>act('star',t,d,0,p,t+' aldın. '+d,{},()=>{g.items.push(id);g.heat=clamp(g.heat+(id==='seal'?10:18))},has(id)?'Sende var.':'')).join(''),underworld)
}
function goodWorks(){
 return mapAct62('heart','Mahallede gönüllü ol','Vicdan +15 · Şüphe −8',14,0,'Komşularınla ihtiyaç sahiplerine sıcak yemek dağıttın. Vicdanın yükseldi.',{mood:9},()=>{conscience(15);g.heat=clamp(g.heat-8)})+
 (flag('grant')?'':mapAct62('school','Dayanışma bursu','Bir eğitim desteği al. Yalnızca bir kez.',5,0,'Mahallen, eğitimin için ortak bir fon kurdu.',{money:9000,skill:6},()=>mark('grant'),flag('grant')?'Desteği aldın.':g.ethic<25?'25 vicdan gerekli.':''))
}
