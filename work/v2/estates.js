function housingFee(j,d){
 if(!j&&g.job<0&&!g.retired)return 0
 return Math.round(tariffs[j]*playerShare(j===1||j===2)*(j?factor(d):1))
}
function market(filter=3,descending=false,area=-1,buy=false,afford=false){
 const tabs=[['Emlak',3],['Bisiklet',0],['Motor',1],['Araba',2],['Ekipman',4]].map(([t,j])=>btn(t,()=>market(j,descending,area,buy,afford),filter===j?'active':'')).join('')
 const listings=[],estate=filter===3
 motors.forEach((m,j)=>{if(filter===m[1])listings.push({price:m[2],card:()=>vehicleCard(j)})})
 if(estate)city.forEach((_,d)=>{
  if(area!==-1&&d!==area)return
  housePrices.forEach((base,j)=>{
   if(!j||j===g.house&&d===g.residence||estate&&buy!==(j>=3))return
   const price=Math.round(base*factor(d)),due=price-houseSale(g.house)
   if(estate&&afford&&due>0&&due>g.money)return
   listings.push({price:estate&&!buy?housingFee(j,d):price,card:()=>propertyCard(j,d,estate&&!buy)})
  })
 })
 listings.sort((a,b)=>descending?b.price-a.price:a.price-b.price)
 const sort=btn((estate&&!buy?'Aylık gider':'Fiyat')+(descending?' ↓':' ↑'),()=>market(filter,!descending,area,buy,afford),'priceSort')
 const shortcuts=vehicle()&&filter===vehicle()[1]?btn(i('car-front',18)+' Garajım',()=>listing(g.vehicle)):''
 const mode=estate?'<div class="tripTabs">'+['Kiralık','Satılık'].map((t,k)=>btn(t,()=>market(3,descending,area,!!k,afford),buy===!!k?'active':'')).join('')+'</div><label class="region">Semt <select id="region" data-desc="'+Number(descending)+'" data-buy="'+Number(buy)+'" data-afford="'+Number(afford)+'"><option value="-1">Tüm İstanbul</option>'+city.map(([t],j)=>'<option value="'+j+'" '+(j===area?'selected':'')+'>'+t+'</option>').sort((a,b)=>a.split('>')[1].localeCompare(b.split('>')[1],'tr')).join('')+'</select></label>':''
 const budget=estate?btn((afford?'✓ ':'')+(buy?'Bütçeme uygun':'İlk ödemeye param yeter'),()=>market(3,descending,area,buy,!afford),afford?'budgetOn':''):''
 const family=estate&&g.house>0?btn('Aile evine dön · '+town(localId()),()=>modal('Aile evi',propertyCard(0,localId()),()=>market(filter,descending,area,buy,afford)),'plain'):''
 modal('Sarı Site','<div class="marketBanner"><div class="between"><strong class="row">'+spIcon+' İlanlar</strong><b>'+tl(g.money)+'</b></div><div class="mtabs">'+tabs+'</div></div>'+mode+
 (filter===4?goods():'<div class="marketTools">'+shortcuts+budget+sort+'</div>'+family+(estate?'<small>'+(buy?'Satış · Aylık gider':'İlk ödeme · Faturalar dahil')+(houseSale(g.house)?' · Takas dahil':'')+'</small>':'')+(listings.map(l=>l.card()).join('')||'<div class="panel">Bu seçimle ilan bulunamadı. Semti değiştir veya bütçe filtresini kaldır.</div>')),null,'market')
}
document.addEventListener('change',e=>{if(e.target.id==='region'){const {desc,buy,afford}=e.target.dataset;market(3,!!+desc,+e.target.value,!!+buy,!!+afford)}})
