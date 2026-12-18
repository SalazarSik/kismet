const digits=n=>String(n).padStart(3,'0')
function highLow(amount,en){
 const first=pick([3,4,5,6,7])
 function draw(up){
 const next=1+Math.floor(Math.random()*9),ok=up?next>first:next<first
 settleTable(0,ok?'Bildin!':'Bu kez olmadı',first+' → '+next+'. '+(ok?'Tahminin tuttu.':next===first?'Berabere kaldın. Masa kazandı.':'Tahminin tutmadı.'),ok?Math.round(1.6*amount):0,amount,en)
 }
 modal('Hi-Lo · '+tl(amount),'<div class="tabletop"><div class="playingCard">♦<br>'+first+'</div><b>İkinci kart kaç gelecek?</b><small>1 – 9 · Eşitlikte kaybedersin</small></div><div class="row">'+btn('↓ Düşük',()=>draw(false),'btn fill light')+btn('↑ Yüksek',()=>draw(true),'btn fill')+'</div>',null,'playing')
}
function rouletteBet(amount,back,seated=false){
 const [name,min,max,entry,,,rules]=backTables[1],en=seated?0:entry
 const high=Math.max(min,Math.min(max,Math.floor(g.money/50)*50))
 amount=Math.max(min,Math.min(high,amount))
 const lock=need(en,amount)
 const adjustTo=n=>rouletteBet(n,back,seated)
 const controls='<div class="stake"><strong id="stakeSum">'+tl(amount)+'</strong><div class="between"><small>Min. '+tl(min)+'</small><small>Maks. '+tl(high)+'</small></div><div class="row">'+[min,amount-50,amount+50,high].map((v,j)=>btn(['Min','−50','+50','Maks'][j],()=>adjustTo(v),'btn light fill',v<min||v>high||v===amount)).join('')+'</div></div>'
 const info='<div class="between"><b>Bahis tutarı</b><small>Bakiye '+tl(g.money)+'</small></div>'+controls+'<small>Kırmızı veya siyah '+tl(amount*2)+' · Yeşil '+tl(amount*12)+'</small><small>'+(en?'Giriş −'+en+' enerji':'Giriş ödendi')+' · +2 şüphe</small>'+(lock?'<b class="bad">'+lock+'</b>':'')+btn('Oyna · −'+tl(amount),()=>playTable(1,amount,seated),'btn wide',!!lock)
 if(back)return rouletteOverlay(info+btn('Sonuca dön',back,'plain'))
 modal(name,info+infoButton(name,'<p>'+rules+'</p><small>Ödemeye bahis dahildir. Erken ayrılırsan ücret geri gelmez. Yalnızca oyun parası kullanılır.</small>'),cardRoom,'stakePage')
}
function rouletteOverlay(html){
 const layer=$('rouletteLayer')
 layer.hidden=false
 layer.innerHTML='<div class="rollCard">'+html+'</div>'
 layer.querySelector('button:not([disabled])')?.focus({preventScroll:true})
}
function roulette(amount){
 const hues=['#219970','#d94a63','#201f3b'],labels=['Yeşil','Kırmızı','Siyah'],step=360/13
 let busy=false
 function spin(j){
 if(busy)return
 busy=true
 $('betColors').inert=true
 const slot=Math.floor(Math.random()*13),win=slot===0?0:slot%2?1:2
 $('wheel').style.transform='rotate('+(1800-(slot+.5)*step)+'deg)'
 $('spinNote').textContent='Seçimin · '+labels[j]
 const prize=win!==j?0:j?2*amount:12*amount
 const timer=setTimeout(()=>{
  stopGame=null
  const text=labels[j]+' seçtin. Top '+slot+' numaralı dilimde durdu.'
  const net=payTable(1,text,prize,amount),lock=need(0,amount)
  // Committing the balance refreshes the main screen's action registry.
  pop.querySelector('.head .plain').outerHTML=iconBtn('x','Kapat',closePage,'plain')
  const show=()=>rouletteOverlay('<div class="rollTitle"><span style="background:'+hues[win]+'">'+slot+'</span>'+labels[win]+' · '+(net>0?'Kazandın':'Kaybettin')+'</div>'+
   '<strong class="rollMoney '+(net>0?'good':'bad')+'">'+(net>0?'+':'')+tl(net)+'</strong><small>Ödeme '+tl(prize)+' · Bahis '+tl(amount)+'</small>'+
   '<div class="between"><b>Bakiye '+tl(g.money)+'</b><b>'+g.energy+' enerji</b></div>'+(lock?'<small class="bad">'+lock+'</small>':'')+
   btn('Tekrar dene · −'+tl(amount),()=>playTable(1,amount,true),'btn wide',!!lock)+btn('Bahsi değiştir',()=>rouletteBet(amount,show,true),'btn light')+btn('Masadan ayrıl',cardRoom,'plain'))
  show()
 },matchMedia('(prefers-reduced-motion: reduce)').matches?150:2850)
 stopGame=()=>clearTimeout(timer)
 }
 modal('Rulet · '+tl(amount),'<div class="tabletop"><strong id="spinNote">Rengini seç</strong><div class="wheelbox"><div id="wheel" style="background:conic-gradient('+Array.from({length:13},(_,k)=>hues[k===0?0:k%2?1:2]+' '+k*step+'deg '+(k+1)*step+'deg').join(',')+')">'+Array.from({length:13},(_,k)=>'<b style="transform:rotate('+(k+.5)*step+'deg)">'+k+'</b>').join('')+'</div></div></div><div class="row" id="betColors">'+labels.map((s,j)=>btn(s,()=>spin(j),'btn fill').replace('<button ','<button style="background:'+hues[j]+'" ')).join('')+'</div><div id="rouletteLayer" aria-live="polite" hidden></div>',null,'playing rollTable')
}
function monthlyHooks(notes){
 g.heat=clamp(g.heat-12);if(g.suspended)g.suspended--;delete g.candidate
 delete g.drawResult;delete g.draw60
 if(g.ticket<0)return
 const n=Math.floor(Math.random()*1000),t=g.ticket,prize=n===t?50000:n%100===t%100?8000:n%10===t%10?1000:0
 g.draw60={draw:n,num:t,prize};g.money+=prize;g.drawResult='Kısmet Çekilişi · Bilet '+digits(t)+' · Çekilen '+digits(n)+' · '+(prize?'Ödül '+tl(prize):'İkramiye çıkmadı.')
 notes.push(g.drawResult);g.ticket=-1
}
