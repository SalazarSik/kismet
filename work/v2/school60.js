const prepLabel61=c=>Math.floor(prepUnits61(c))+'/'+prepGoal61+' çalışma'
function schoolGuide60(b){
 const c=campusState(b),early=primary54(b)
 return '<p>'+(early?'Yılda 1 etkinlik · 160 ₺':'Dönemde 2 etkinlik · 80 ₺')+'</p>'+
 pair('Yazılı',(c.exam?3:questions54(b))+' soru · en çok 100')+
 pair('Sınıf','+12 not · +1 çalışma')+
 pair('Kitapçı','+18 not · +2 çalışma')+
 pair('Kantin','İlk soruda 1 şık elenir')+
 '<p>Üniversite sınavı</p>'+pair('8 soru','Her doğru +40')+
 pair('Not ortalaman','+'+avg53(c)+' / 100')+pair(prepLabel61(c),'+'+prep55(c)+' / 80')+
 pair('Burs','350 yarım · 430 tam')+
 '<small>Kalan harçlık senin. Üniversiteye kayıtlıysan bursu nakit alırsın.</small>'
}
function schoolHud60(b){
 const c=campusState(b),totals=schoolTotals(b),stars=totals.stars+(b.played||0)
 const cell=(key,label,value)=>'<span>'+i(key,17)+'<span>'+label+'<b>'+value+'</b></span></span>'
 const cells='<span class="totals60">'+
  cell('money','Harçlık',tl(c.cash))+cell('skill','Ortalama',c.grades.length?avg53(c):'—')+
  cell('journal','Hazırlık',prep55(c)+'/80')+cell('star','Yıldız',stars)+
  cell('heart','Kondisyon',c.fit)+cell('mood','Keyif',c.joy)+
  '</span>'+i('info',17)
 const peers='<div class="peers60">'+c.bonds.map((v,j)=>'<span>'+i('people',15)+esc(names[j+1])+' <b>'+v+'/30</b></span>').join('')+'</div>'
 const skillsRow='<div class="votes60">'+skills.map((label,j)=>'<span>'+label+' <b>'+totals.scores[j]+'</b></span>').join('')+'</div>'
 const growth=g.growing54?growth54(b):null
 const a=schoolBonuses(b)
 const tendencies=growth&&b.picks.length?pair('Öne çıkan yönün',strong[growth.gift][0])+(c.memories.some(n=>n!=null)?pair('Zorlandığın yön',weak[growth.flaw][0]):''):''
 const awards=[a.skill&&'+'+a.skill+' bilgi',a.heart&&'+'+a.heart+' sağlık',a.mood&&'+'+a.mood+' mutluluk'].filter(Boolean)
 const details=pair('Ortalama',(c.grades.length?avg53(c):'—')+' / 100')+pair('Hazırlık',prepLabel61(c))+peers+
  '<h3>18 yaşına taşınanlar</h3>'+pair('Hafıza','2 ★ = +1 bilgi')+pair('2 kondisyon','+1 sağlık')+
  pair('2 keyif','+1 mutluluk')+pair('2 arkadaşlık puanı','+1 yakınlık')+
  (awards.length?tags60(awards):'')+
  '<small>Seçimler dahil en çok +9 sağlık ve +14 mutluluk.</small>'+
  '<h3>Seçimlerin</h3>'+skillsRow+'<small>En çok seçtiğin beceri ve lise alanın +1 kazanır. ↑ kişilik eğilimini gösterir.</small>'+tendencies
 return '<div class="dashboard60">'+infoButton('Okul puanları',details,cells)+'</div>'
}
function tags60(labels){
 return '<div class="tags awarded60">'+labels.filter(Boolean).map(t=>'<b'+(t.startsWith('−')?' class="bad"':t.startsWith('↑')?' class="tendency60"':'')+'>'+t+'</b>').join('')+'</div>'
}
function statSnapshot60(c){return [prep55(c),c.fit,c.joy,...c.bonds]}
function gain60(before,c,extra=[]){
 const labels=['hazırlık','kondisyon','keyif','arkadaşlık · '+esc(names[1]),'arkadaşlık · '+esc(names[2])]
 const changes=statSnapshot60(c).map((value,n)=>value>before[n]?'+'+(value-before[n])+' '+labels[n]:'')
 return tags60([...changes,...extra])
}
function activityGains60(k,b,before){
 const c=campusState(b),price=places53[k][2]
 const extra=[price?'−'+tl(price):'',k==='food'?'İlk soruda −1 şık':'',
  k==='lesson'||k==='book'?'+'+(k==='book'?18:12)+' yazılı puanı':'']
 if((k==='book'||k==='lesson')&&before[0]===80)extra.push('Hazırlık tam')
 return gain60(before,c,extra)
}
function memorize60(play){
 const node=pop.querySelector('.desk53 .clock60')
 let beats=3
 const timer=setInterval(()=>{
  if(!node.isConnected||!pop.open){clearInterval(timer);return}
  if(document.hidden||document.querySelector('.tipBox[open]'))return
  if(--beats>0){node.textContent=beats;tone(530,.06);return}
  clearInterval(timer);stopGame=null;tone(770,.08);play()
 },1000)
 stopGame=()=>clearInterval(timer)
}
