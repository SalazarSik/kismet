// A deposit is part of the quoted upfront amount, never additional income.
// Leases created before 6.2 owe no new deposit and cannot claim a refund.
const isRent62=(j=g.house)=>j===1||j===2
function lease62(){
 if(!isRent62())return null
 const j=g.house,d=g.residence,raw=g.lease62
 const l=raw?.j===j&&raw?.d===d?raw:{}
 const num=(v,max,fallback)=>Number.isSafeInteger(v)&&v>=0&&v<=max?v:fallback
 return {j,d,start:num(l.start,g.turn,0),deposit:num(l.deposit,Math.round(j*tariffs[j]*factor(d)),0),
  mate:num(l.mate,friendPool.length-1,d%friendPool.length),trust:num(l.trust,100,68),vacant:j===1&&l.vacant===true}
}
const deposit62=()=>lease62()?.deposit||0
function housingQuote62(j,d){
 const here=g.house===j&&d===g.residence,rental=isRent62(j)
 const share=rental?playerShare():1,price=Math.round(housePrices[j]*factor(d)*share)
 const deposit=rental?Math.round(j*tariffs[j]*factor(d)*share):0
 const sale=!here&&g.house>=3?houseSale(g.house):0,refund=here?0:deposit62()
 const fee=housingFee(j,d),due=price-sale-refund
 // Moving out also ends the unemployed player's discounted family food and phone bills.
 const support=g.job<0&&!g.retired?4750*(Number(g.house===0)-Number(j===0)):0
 const delta=fee-housingFee(g.house,g.residence)+commuting(g.job,d)-commuting(g.job)+support
 return {j,d,here,rental,price,deposit,moving:price-deposit,sale,refund,due,fee,delta}
}
function mateIndex62(d,old=-1){
 let k=(d+g.turn*7+g.bg*5)%friendPool.length
 for(let n=0;n<friendPool.length;n++,k=(k+1)%friendPool.length)
  if(k!==old&&!names.includes(friendPool[k])&&!g.name.startsWith(friendPool[k]+' '))return k
 return k
}
function signRent62(q){
 delete g.lease62
 if(q.rental)g.lease62={j:q.j,d:q.d,start:g.turn,deposit:q.deposit,mate:mateIndex62(q.d),trust:68,vacant:false}
 if(q.refund)bankMove('Depozito iadesi',q.refund)
 if(q.rental){
  bankMove('Kira depozitosu',-q.deposit)
  bankMove('Taşınma masrafı',-q.moving)
 }
}
function completeMove62(q,payment,extra={},agreed=''){
 const {j,d,refund,sale}=q
 if(g.house===j&&g.residence===d||payment>0&&g.money<payment)return
 signRent62(q)
 g.items=g.items.filter(it=>it!=='renovation');g.house=j;g.here=g.residence=d;mapFilter=''
 const receipt=refund?tl(refund)+' depoziton iade edildi.':sale?'Önceki evin '+tl(sale)+' karşılığında satıldı.':''
 const msg=[agreed,town(d)+' · '+houses[j]+' adresine taşındın.',receipt].filter(Boolean).join(' ')
 result('Yeni adresin',msg,{money:-payment,mood:j?12:-4,...extra},0,0)
}
function rentQuarter62(notes){
 const l=lease62()
 if(!l)return
 if(g.money< -90000&&l.deposit){
  g.money+=l.deposit
  bankMove('Depozito mahsup edildi',l.deposit)
  notes.push(tl(l.deposit)+' depoziton borca sayıldı.'+(g.money>=-90000?' Evde kalabildin.':''))
  l.deposit=0
 }
 if(l.j===1&&!l.vacant&&g.money>=-90000){
  l.trust=clamp(l.trust-8)
  if(l.trust<40&&Math.random()*100<42-l.trust*.6){
   l.vacant=true
   g.lease62=l
   notes.push(friendPool[l.mate]+' taşındı. Ev arkadaşı bulana dek aylık payın '+tl(housingFee(l.j,l.d))+'.')
  }else if(l.trust<40)notes.push(friendPool[l.mate]+' evden çıkmayı düşünüyor. Cüzdandan ev işlerini paylaşabilirsin.')
 }
 g.lease62=l
}
function rentSettings62(q){
 const {j,deposit,moving}=q
 return '<div class="rentTerms62"><div class="between"><b>İlk ödeme'+(g.married?' · payın':'')+'</b>'+rentInfo62()+'</div>'+
 pair('Depozito · '+j+' ay',tl(deposit))+pair('Taşınma',tl(moving))+'</div>'
}
function rentInfo62(){
 return infoButton('Kira sözleşmesi','<p>Taşınırsan yatırdığın depozitoyu geri alırsın. Taşınma masrafı iade edilmez.</p><p>Tur sonunda bakiyen −90.000 ₺ altına düşerse depoziton borca sayılır. Hâlâ sınırın altındaysan aile evine dönersin.</p><p>Ev arkadaşın ayrılırsa yeni birini bulana kadar kiran artar. Eşinin kira payı iş durumuna göre değişir.</p>')
}
function rentBlocked62(q){
 if(q.here)return 'Burada yaşıyorsun.'
 if(q.due>0&&q.due>g.money)return tl(q.due-g.money)+' daha biriktir.'
 if(g.married&&q.rental&&once('rentTalk62'))return 'Taşınmayı gelecek mevsim konuşun.'
 return ''
}
function rentOpinion62(q){
 const p=g.partner,{type,priority}=bondProfile61(p),privateHome=q.j===2
 const margin=income()-expense()-q.delta,spare=g.money-q.due
 const fragile=margin<0&&spare< -6*margin
 const fit=priority===0?commuting(g.job,q.d)<=commuting(g.job):priority===1?privateHome:margin>=0
 const privacy=(type===5||g.child>=0)&&!privateHome
 const quote=privacy?'Bir başkasıyla aynı evi paylaşmak zor olur.':fragile?'İki mevsim sonra kirayı nasıl ödeyeceğiz?':
  ['İşe gidip gelmek ne kadar sürecek?','Kendi düzenimizi kurmak istiyorum.','Kira çıkınca birikim yapabilir miyiz?'][priority]
 const concerns=fragile||priority===2||type===4
 const odds=27+g.rel[p]*.59+(fit?6:-6)-(fragile?20:0)-(privacy?12:0)+partnerApproval62(p)
 return {quote,concerns,odds}
}
// Conversation is the last confirmation, only an accepted proposal changes the address.
function rentResponses62(j,d){
 if(!isRent62(j)||!g.married)return ''
 const q=housingQuote62(j,d),p=g.partner,{concerns,odds}=rentOpinion62(q)
 const answer=(budget,en,title)=>{
  const block=rentBlocked62(q)||need(en)
  return option(budget?'work':'heart',title,spend(en),()=>{
   if(block||!g.married||p!==g.partner||need(en)||rentBlocked62(housingQuote62(j,d)))return
   used('rentTalk62');used('met'+p)
   const chance=Math.max(8,Math.min(95,odds+(concerns===budget?10:-5)))
   if(Math.random()*100>=chance){
    result('Şimdilik kalıyoruz',budget?'“Bu hesap içime sinmedi. Biraz daha biriktirelim.”':'“Yeni ev fikri güzel ama şu an hazır değilim.”',{energy:-en,['rel'+p]:-1},0,0)
    return
   }
   completeMove62(q,q.due,{energy:-en,['rel'+p]:2},budget?'Birlikte masrafları çıkardınız.':'Evde kuracağınız düzeni birlikte planladınız.')
  },block)
 }
 return answer(true,3,'Bütçeyi göster')+answer(false,5,'Bir günü hayal et')
}
function rentTalk62(q){
 const {j,d,due,fee,sale}=q
 const {quote}=rentOpinion62(q)
 modal('Eşinle konuş','<div class="rentSpeaker62">'+personArt(g.partner,56)+'<div><b>'+esc(names[g.partner])+'</b><p>“'+quote+'”</p></div></div>'+
 pair(town(d)+' · '+houses[j],tl(fee)+' / ay')+pair('Kalan bakiye',tl(g.money-due))+
 '<small>'+(sale?'Anlaşırsanız evini satıp taşınacaksınız.':'Anlaşırsanız hemen taşınacaksınız.')+'</small>'+rentResponses62(j,d),()=>market(3,false,d),'rentSheet62')
}
function familyHelp62(){
 if(!isRent62())return ''
 const parent=[0,5].filter(alive).sort((a,b)=>g.rel[b]-g.rel[a])[0]
 if(parent===undefined)return ''
 const fee=housingFee(g.house,g.residence)
 const wait=Number.isSafeInteger(g.rentAid62)?g.rentAid62-g.turn:0
 const amount=Math.min(fee,18000),en=4
 const block=wait>0?wait+' mevsim sonra tekrar sor.':g.money>=fee*3&&g.money+monthlyPlan().cash>=0?'Kiranı karşılayabiliyorsun.':need(en)
 return option('people','Ailenden destek iste',esc(names[parent])+' · En fazla '+tl(amount)+spend(en),()=>detail('Kira desteği',
  pair('Yardım isteyeceğin kişi',esc(names[parent]))+pair('Destek',tl(amount))+'<small>Yakınlığınız cevabı etkiler. Kabul ederse iki yıl, reddederse bir yıl beklemen gerekir.</small>'+spend(en),block,()=>{
   if(block||!isRent62()||!alive(parent)||need(en)||g.rentAid62>g.turn)return
   const yes=Math.random()*100<18+.68*g.rel[parent]
   g.rentAid62=g.turn+(yes?8:4);used('met'+parent)
   if(yes)bankMove('Aileden kira desteği',amount)
   result('Kira desteği',yes?'“Bu ay biraz nefes al. Biz hallederiz.”':'“Keşke elimizden gelse, bizim de ödemelerimiz var.”',{energy:-en,money:yes?amount:0,mood:yes?3:-1},0,0,rentHub62,'Evime dön')
  },'Destek iste'),block)
}
function roommateAction62(){
 const l=lease62()
 if(l?.j!==1)return ''
 const {vacant,mate,d}=l,name=friendPool[mate],en=vacant?8:5
 const title=vacant?'Ev arkadaşı bul':'Ev işlerini paylaş'
 const normal=Math.round(tariffs[1]*playerShare()*factor(d))
 const block=once('chores62')?'Bu mevsim tamamlandı.':need(en)
 return option(vacant?'people':'home',title,(vacant?'Yeni payın '+tl(normal)+' / ay':'Uyum +26')+spend(en),()=>detail(title,
  (vacant?pair('Şimdi',tl(housingFee(1,d))+' / ay')+pair('Birlikte',tl(normal)+' / ay'):'<p>'+name+' ile iş bölümü yapın. Uyum 40’ın altında kalırsa taşınabilir.</p>')+spend(en),block,()=>{
   if(block||need(en)||once('chores62')||g.house!==1||g.residence!==d)return
   used('chores62')
   l.trust=vacant?68:clamp(l.trust+26)
   if(vacant){l.mate=mateIndex62(d,mate);l.vacant=false}
   g.lease62=l
   result(title,vacant?friendPool[l.mate]+' boş odaya yerleşti. Aylık payın '+tl(normal)+'.':name+' ile iş bölümü yaptınız. Uyumunuz '+l.trust+'/100.',{energy:-en,mood:2},0,0,rentHub62,'Evime dön')
  },vacant?'İlan ver':'İş bölümü yap'),block)
}
function rentLink62(){
 const l=lease62()
 if(!l)return ''
 return option('home','Kira ve ev düzeni',l.vacant?'Oda boş · Kiran arttı':l.j===1&&l.trust<48?'Uyum düşük':'',rentHub62)
}
function rentRisk62(end){
 const l=lease62()
 if(!l)return ''
 const message=end< -90000?(end+l.deposit< -90000?'Tahliye riski': 'Depoziton borca sayılacak'):l.vacant?'Oda boş · Kiran arttı':l.j===1&&l.trust<48?'Ev arkadaşınla ilgilen':end<0?'Kira desteğine bak':''
 return message?btn(i('home',20)+'<span class="fill">'+message+'</span>'+i('chevron-right',18),rentHub62,'rentWarn62'):''
}
function rentHub62(){
 const l=lease62()
 if(!l)return market(3)
 const {d,j,deposit,trust,vacant,mate}=l
 const room=j===1?'<div class="rentTerms62">'+pair(vacant?'Oda boş':'Ev arkadaşın',vacant?'Payın arttı':friendPool[mate])+(vacant?'':pair('Uyum',trust+'/100')+bar(trust,trust<48?'#ce4758':'#228572'))+'</div>'+roommateAction62():''
 modal('Evim','<div class="rentHome62">'+propertyArt(j)+'<div class="fill"><small>'+town(d)+'</small><b>'+houses[j]+'</b></div>'+rentInfo62()+'</div>'+
 pair('Aylık payın',tl(housingFee(j,d)))+pair('İade edilecek depozito',tl(deposit))+(g.married?'<small>'+spouseStatus()+'</small>':'')+
 room+familyHelp62()+btn('Başka ev bul',()=>market(3),'btn light wide')+
 btn('Aile evine dön',()=>modal('Aile evi',propertyCard(0,localId()),rentHub62),'btn light wide'),wallet,'rentSheet62')
}
