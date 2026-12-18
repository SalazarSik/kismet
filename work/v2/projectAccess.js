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
 const delayed=g.pitchAfter[j]>0
 const route=legs.map(([area])=>town(area)).join(' → ')
 return {
  pitch:j,channel:call?'Gelen arama':'Yeni mesaj',person:j===5?3:null,icon,title:sender,
  text:'“'+(delayed?'Geçen konuştuğumuz iş için tekrar haber vereyim dedim. ':'')+ask+'”',
  offer:'<div class="pitch"><strong>'+title+'</strong><small>'+route+'</small><b>Tamamlayınca '+tl(legs[2][4])+' · '+repeat+'</b></div>',
  choices:[
   {label:'Teklifi kabul et',msg:yes+' “'+title+'” projelerine eklendi. İlk durak '+town(legs[0][0])+'.',f:()=>mark('acceptedProject'+j)},
   {label:'Bir yıl ertele',msg:'“'+title+'” için bir yıl sonra yeniden konuşmak üzere sözleştiniz.',f:()=>{g.pitchAfter[j]=g.turn+4}},
   {label:'Kalıcı olarak reddet',msg:'“'+title+'” teklifini geri çevirdin. '+no,f:()=>mark('declinedProject'+j)}
  ]
 }
}
function projectList(){
 const order=circuits.map((_,j)=>j).filter(projectOpen)
 if(!order.length)return '<div class="emptyProjects">'+i('briefcase-business',30)+'<strong>Teklif bekleniyor</strong><small>İş, beceri ve çevre yeni kapılar açar.</small></div>'
 const priority=j=>g.trips[j]===3?2:g.trips[j]>0?0:1
 return order.sort((a,b)=>priority(a)-priority(b)).map(j=>{
  const [title,repeat,legs]=circuits[j],done=g.trips[j],d=legs[Math.min(2,done)][0]
  const status=done===3?i('circle-check',14)+' Tamamlandı':done?done+'/3 · '+town(d):'Başla · '+town(d)
  const info=done===3?repeat+' · '+town(d):legs.map(l=>town(l[0])).join(' → ')+' · '+tl(legs[2][4])
  return btn('<span class="fill"><span class="between"><strong>'+title+'</strong><b>'+status+'</b></span><small>'+info+'</small></span>'+i('chevron-right',16),()=>{
   if(d!==g.here)return cross(d,false,project)
   filterBy('');project()
  },'destination itinerary')
 }).join('')
}
