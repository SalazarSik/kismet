// Save preparation and career experience per character. Existing trips always keep their progress.
const preparationKey=d=>'workshopVisit'+d
const professionKey=j=>'careerShift'+j
function recoverProjectHistory(s){
 for(const d of [5,11]){
  const key=preparationKey(d)
  if(!s.flags.includes(key)&&(s.used.includes('act:'+city[d][6])||s.log.some(row=>row[2]===city[d][8])))s.flags.push(key)
 }
 if(s.job>=0&&(s.tenure>0||s.rank>0||s.used.includes('shift'))&&!s.flags.includes(professionKey(s.job)))s.flags.push(professionKey(s.job))
}
// Old projectInvite flags indicate eligibility, not a decision. Progress predating offers stays accessible.
const projectOpen=j=>g.trips[j]>0||flag('acceptedProject'+j)
const projectAt=d=>{
 const j=routeIndex(d)
 return j>=0&&projectOpen(j)&&circuits[j][2][Math.min(2,g.trips[j])][0]===d
}
function rememberLeads(){
 const worked=(...ids)=>ids.some(id=>flag(professionKey(id)))
 const eligible=[
  flag(preparationKey(11))&&(skillVal(2)>=4||worked(2)),
  worked(16,7)||(flag('rehearsed')&&skillVal(2)>=3),
  flag(preparationKey(5))&&(g.records[2]>=3||worked(9)),
  worked(8)||(g.records[3]>=10&&skillVal(3)>=4),
  worked(3,17)||(g.bg===3&&g.stall>=1)||(has('pc')&&skillVal(1)>=5),
  flag('ada')&&g.rel[3]>=45
 ]
 eligible.forEach((ok,j)=>{if(ok)mark('projectInvite'+j)})
}
function canPitch(j){
 return Number.isInteger(j)&&!!circuits[j]&&!projectOpen(j)&&flag('projectInvite'+j)&&!flag('declinedProject'+j)&&g.turn>=g.pitchAfter[j]
}
function nextPitch(){
 if(!g.turn||g.dead)return null
 const pool=circuits.map((_,j)=>j).filter(canPitch)
 if(!pool.length)return null
 // New invitations take priority over a repeat call.
 const unseen=pool.filter(j=>!g.pitchAfter[j])
 return 'pitch:'+pick(unseen.length?unseen:pool)
}
// Only a renewed offer draws a story. The first invitation keeps its introduction.
// Each row is the new invitation, acceptance, postponement and refusal.
const followUp65=[
 [
  ['Butiğin sahibi vitrinine senin deseni asmış. Üç parçalık bir seri hazırlayalım mı?','Derya vitrin fotoğrafını yolladı. Desenin altına adını yazmışlar.','Derya gelecek yılın numunelerinde sana yer ayırdı.','Derya vitrine kendi çizimlerinden birini koyacak.'],
  ['Depoda senin aradığın lacivert kumaştan çıktı. İlk koleksiyonu onunla yapalım mı?','Derya kumaşı ayırdı. Ceketin çizimi sende.','Kumaştan bir parça kestiniz. Gelecek yıl aynı tonu arayacaksınız.','Lacivert kumaşı başka bir atölye aldı.'],
  ['Atölyede bir makine boşa çıktı. Senin koleksiyona başlayalım mı?','Derya makinenin üstüne bir mezura ve senin eskizlerini bıraktı.','Makineyi şimdilik çırak kullanacak. Bir yıl sonra yine konuşacaksınız.','Derya sıradaki tasarımcıyı aradı.']
 ],
 [
  ['Filmin açılışını değiştirdim. Şimdi vapuru görmeden önce duyacağız. O sesi sen kaydeder misin?','Eren ilk on saniyeyi yolladı. Ekran kapkara, sahne sana kalmış.','Eren ses kaydını gelecek yılki çekimlere bıraktı.','Eren filmi iskeledeki kalabalığın görüntüsüyle açacak.'],
  ['Son vapurun düdüğü kayıtta hâlâ yok. Ekipmanı buldum, iskeleye birlikte inelim mi?','Eren mikrofonu denedi. Kayıtta önce heyecandan atan kalbini duydu.','Eren kayıt cihazını iade etti. Gelecek yıl yeniden kiralayacak.','Eren başka bir sesçiyle anlaştı.'],
  ['Bir salon kısa filmimizi sordu. Eksik sesleri tamamlayıp filmi beraber yetiştirir miyiz?','Eren ilk gösterim için en arka sırada sana yer ayırdı.','Bu yılki programı pas geçtiniz. Gelecek yıl yeniden başvuracaksınız.','Eren salona başka bir kısa filmini önerdi.']
 ],
 [
  ['Eski gezi teknesinin dümenini buldum. Tekneyi birlikte ayağa kaldıralım mı?','İlyas Usta dümeni tezgâha koydu. Üstünde eski kaptanın baş harfleri var.','Usta dümeni depoya kaldırdı. Gelecek yıl yine arayacak.','Usta tekneyi komşu tersaneye devretti.'],
  ['Tersanede kızağa yer açıldı. O tekneyi artık suya indirelim mi?','Usta ilk iş sana teknenin anahtarını verdi.','Usta kızağı başka bir tekneye ayırdı. Sıra seneye sizde.','Teknenin sahibi onarım için başka bir ekip buldu.'],
  ['Yelken kulübü bizim tekneye talip. Bakımını üstlenir misin?','Usta sana kulübün istek listesini gönderdi. En başta sağlam bir yüzme merdiveni var.','Kulüp bir yıllığına tekne kiralayacak. Sonra tekrar görüşeceksiniz.','Usta işi kendi ekibiyle yapacak.']
 ],
 [
  ['Turnuva kayıtları açıldı. Bu sene seçmeleri sen yönetir misin?','Buse sana bir düdük verdi. Takım ilk düdükte sahaya doldu.','Buse gelecek yılın kayıt tarihini takvimine ekledi.','Buse bu yıl takımı kendisi çalıştıracak.'],
  ['Mahallede bir takım daha kurulmuş. Bizimkileri derbiye hazırlar mısın?','Buse rakibin maç görüntülerini yolladı. Kamerayı tutan kişi de tezahürat yapmış.','Bu derbiyi tribünden izleyeceksin. Seneye yeniden konuşacaksınız.','Buse antrenör ilanını sahanın kapısına astı.'],
  ['Bu kez takım tamam, antrenör eksik. Kenarda seni görelim mi?','Buse taktik tahtasını getirdi. Mıknatıslardan biri kayıp, yerine şişe kapağı koydunuz.','Buse bir yıllığına başka bir antrenörle anlaştı.','Takımdakiler antrenörlerini oylamayla seçti.']
 ],
 [
  ['Kapanışta ne kaldığını artık herkes tek tek arayıp soruyor. Şu uygulamayı yapalım mı?','Metin ilk deneme için sana bir kasa domatesin fotoğrafını gönderdi.','Metin bir yıl daha telefondan sipariş alacak.','Metin kalan ürünleri mahallenin mesaj grubuna yazacak.'],
  ['Yan sıradaki pazarcılar da uygulamayı istiyor. Tezgâhları beraber gezer miyiz?','Metin seni pazarın en kalabalık sırasındaki esnafla tanıştırdı.','Esnaf gelecek yıla kadar günlük satışları not edecek.','Esnaf ortak bir sipariş hattı açmaya karar verdi.'],
  ['Dün pazar dağıldıktan sonra üç kasa çilek kaldı. Mahalleye haber verecek sistemi kuralım mı?','Metin boş bir defter getirdi. İlk sayfaya dünkü çilekleri yazdınız.','Metin gelecek yılki çilek mevsiminde seni arayacak.','Metin kapanış indirimini tezgâhta duyuracak.']
 ],
 [
  ['Eski fotoğrafın arkasındaki tarihi okuyabildim. Aydos’a çıkıp bugünkü hâlini çekelim mi?','Arkadaşın büyüteçle çektiği tarihi gönderdi. Hemen altında silik bir imza var.','Aynı ışığı yakalamak için gelecek yılın bu gününe sözleştiniz.','Arkadaşın eski kareyi sahibine geri verdi.'],
  ['Sahildeki sergide bize bir duvar ayırdılar. O eski manzaranın peşine düşüyor muyuz?','Sergi duvarının ölçüleri geldi. İki büyük baskı tam sığıyor.','Duvarı bu yıl başka bir grup kullanacak. Seneye yine başvuracaksınız.','Arkadaşın sergiye kendi portrelerini götürecek.'],
  ['Fotoğraftaki tepeyi tanıyan birini buldum. Tarif ettiği patikayı deneyelim mi?','Arkadaşın rotayı çizdi. Başlangıç noktası tek başına duran bir çınar.','Yol tarifini sakladınız. Bir yıl sonra yeniden buluşacaksınız.','Fotoğraf grubundan iki kişi patikayı araştırmayı üstlendi.']
 ]
]
function pitchInfo(j){
 if(!canPitch(j))return null
 const [title,repeat,legs]=circuits[j]
 const [sender,call,icon,ask,yes,no]=[
  ['Derya · Tekstil atölyesi',false,'flower','Numune defterini karıştırırken senin deseninde durdum. Nişantaşı’ndan bir butik üç parçalık bir seri istiyor. İlk kumaşı beraber seçelim mi?','Derya kumaşların fotoğraflarını gönderdi. Birinin kenarında kendi desenini hemen tanıdın.','Derya numune defterini kapattı. Desenini başka bir iş için saklayacağını söyledi.'],
  ['Eren · Kısa film yönetmeni',true,'journal','Son vapuru konu alan bir film çekiyoruz. Görüntüler tamam ama ses kayıtlarında rüzgârdan başka bir şey yok. Kadıköy’de bizimle yeniden kayda girer misin?','Eren sana filmin sessiz açılışını yolladı. İlk karede, iskelede bekleyen tek bir yolcu var.','Eren eski kayıtlardan bir ses kolajı yapmayı deneyecek.'],
  ['İlyas Usta · Tersane',true,'sea','Atölyede yaptığın küçük tekneyi hatırladım. Bu defa gerçeğini yüzdüreceğiz. Eski bir gezi teknesi var, beraber elden geçirelim mi?','Usta teknenin eski defterini sana ayırdı. İlk seferin tarihi hariç her şey tuzdan silinmiş.','Usta bu yaz tekneyi karada tutup parçalarını tek tek onarmaya karar verdi.'],
  ['Buse · Takım kaptanı',false,'park','Mahalle takımı ilk kez turnuvaya girecek. Koşu grubundan adını verdiler. Seçmeleri beraber yapıp bizi finale hazırlar mısın?','Buse seni takım grubuna ekledi. Daha ilk dakikada sekiz kişi aynı forma numarasını istedi.','Buse antrenmanları sırayla yönetmeyi takıma önerecek.'],
  ['Metin · Pazar esnafı',true,'shop','Her akşam kasalar dolusu ürün elimizde kalıyor. Mahalledekiler kapanışa yakın ne kaldığını telefondan görebilse nasıl olur? Bunu beraber deneyelim mi?','Metin ilk deneme için üç tezgâh buldu. Biri hâlâ siparişlerini kâğıt peçeteye yazıyor.','Metin şimdilik tezgâhın önüne bir kara tahta koymaya karar verdi.'],
  [names[3]+' · Fotoğraf grubu',false,'people','Bir sahafta İstanbul’un eski bir fotoğrafını buldum. Aynı açıdan bugünkü hâlini çekip iki kareyi yan yana sergilemek istiyorum. Aydos’a beraber çıkar mıyız?','“Fotoğrafın arkasına da bak” diye bir mesaj daha geldi. Kurşun kalemle çizilmiş küçük bir kroki var.','Arkadaşın bu kez tek başına yola çıkacak. İlk baskıyı sana göstermeye söz verdi.']
 ][j]
 const draw=g.pitchAfter[j]>0?tale65('delay'+j,3):null
 const [invite,accept,wait,decline]=draw?followUp65[j][draw.index]:[ask,yes,'“'+title+'” için bir yıl sonra yeniden konuşmak üzere sözleştiniz.',no]
 const route=legs.map(([area])=>town(area)).join(' → ')
 return {
  pitch:j,channel:call?'Gelen arama':'Yeni mesaj',person:j===5?3:null,icon,title:sender,
  text:'“'+invite+'”',tale65:draw,
  offer:'<div class="pitch"><strong>'+title+'</strong><small>'+route+'</small><b>Tamamlayınca '+tl(legs[2][4])+' · '+repeat+'</b></div>',
  choices:[
   {label:'Teklifi kabul et',msg:accept+' “'+title+'” projelerine eklendi. İlk durak '+town(legs[0][0])+'.',f:()=>mark('acceptedProject'+j)},
   {label:'Bir yıl ertele',msg:wait,f:()=>{g.pitchAfter[j]=g.turn+4}},
   {label:'Kalıcı olarak reddet',msg:'“'+title+'” teklifini geri çevirdin. '+decline,f:()=>mark('declinedProject'+j)}
  ]
 }
}
function projectList(){
 const order=circuits.map((_,j)=>j).filter(projectOpen)
 if(!order.length)return '<div class="emptyProjects">'+i('briefcase-business',30)+'<strong>Teklif bekleniyor</strong></div>'
 const priority=j=>g.trips[j]===3?2:g.trips[j]>0?0:1
 return order.sort((a,b)=>priority(a)-priority(b)).map(j=>{
  const [title,repeat,legs]=circuits[j],done=g.trips[j],d=legs[Math.min(2,done)][0]
  const status=(done===3?i('circle-check',14)+' ':'')+town(d)
  const info=done===3?repeat+' · '+tl(Math.floor(legs[2][4]*.32)):tl(legs[2][4])
  return btn('<span class="fill"><span class="between"><strong>'+title+'</strong><b>'+status+'</b></span><small>'+info+'</small></span>'+i('chevron-right',16),()=>{
   if(d!==g.here)return cross(d,false,project)
   filterBy('');project()
  },'destination itinerary')
 }).join('')
}
