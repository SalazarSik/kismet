// The number is a draft until the single purchase confirmation.
function print60(){
 const rays=Array.from({length:48},(_,n)=>'<path d="M170 90l-8-200h16Z" transform="rotate('+n*7.5+' 170 90)"/>').join('')
 const lines=Array.from({length:14},(_,n)=>'<ellipse cx="170" cy="196" rx="'+(113+n*1.8)+'" ry="48" transform="rotate('+(n-7)*3+' 170 196)"/>').join('')
 const posts=Array.from({length:17},(_,n)=>'<path d="M'+(214+n*6)+' 106V'+(62+32*Math.sin(n*Math.PI/16))+'"/>').join('')
 return '<svg class="print60" viewBox="0 0 340 250" preserveAspectRatio="none" fill="none" aria-hidden="true">'+
 '<rect width="340" height="250" fill="#ffebbe"/><g fill="#f5b457" opacity=".36">'+rays+'</g><circle cx="170" cy="89" r="47" fill="#f59b46"/>'+
 '<g stroke="#19555e" stroke-width="1.6"><path d="M210 113V63h5v50m94 0V63h5v50M175 93q19-5 34-31m5 1q46 64 95 0m4 0q16 21 40 26M176 106h170"/>'+posts+
 '<path fill="#166c75" d="M0 83l25-11v26h7V57l12-23 12 23v38l22-5v-9h17v13h10v-9h17v23H0z"/>'+
 '<path d="M146 60q8-4 12 3 2-8 12-8m2 15q4-3 11 1 1-7 9-7M86 42q6-3 10 2 4-7 12-5" stroke-width="2.7" stroke-linecap="round"/></g>'+
 '<g fill="#ffd48a"><path d="M36 60h16v6H36zm4 10h3v10h-3zm7 0h3v10h-3z"/></g><path fill="#48b3b2" d="M0 108q14-5 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 40 0v26H0Z"/>'+
 '<g stroke="#143b50" stroke-width="2" stroke-linejoin="round"><path fill="#fc7354" d="M158 93V75h8v16m14 0V75h8v18"/><path fill="#fff5d7" d="M124 107V94h16v-8h65v8h13v13M132 94h82"/><path stroke-width="4" stroke-dasharray="6 4" d="M130 100h82"/><path d="M116 105h112l-13 10h-85z" fill="#22385d"/><path d="M20 117h89m134 1h67M90 122h100m10-1h79" stroke="#fff4c6"/></g>'+
 '<rect y="128" width="340" height="122" fill="#fff2d2"/><g stroke="#bc6828" opacity=".32" stroke-width=".75">'+lines+'</g></svg>'
}
function lottery(){
 const owned=g.ticket>=0
 let num=owned?g.ticket:Math.floor(Math.random()*1000)
 const lock=need(0,350)||once('chance2')
 const serial=String(calendarYear59()).slice(-2)+' / '+String(calendarSeason59()+1).padStart(2,'0')
 const select=()=>{
  $('ticketNum60').innerHTML=digits(num).split('').map((n,j)=>owned?'<span>'+n+'</span>':btn(n,()=>update(num+(n==='9'?-9:1)*[100,10,1][j]),'digit60',false,(j+1)+'. rakam '+n+' · değiştir')).join('')
 }
 const update=v=>{num=(v+1000)%1000;select();tone(615,.04)}
 const ticket='<section class="lot60">'+print60()+'<div class="mast60"><span>KISMET</span><b>İstanbul</b><span>'+serial+'</span></div>'+
 '<div class="grand60"><small>BÜYÜK İKRAMİYE</small><strong>50.000 ₺</strong></div>'+
 '<div class="stub60"><span>'+date().toLocaleUpperCase('tr-TR')+'</span><b>350 ₺</b></div><div id="ticketNum60" aria-live="polite"></div>'+
 '<div class="serial60"><span></span>İSTANBUL　✦　TAM BİLET<span></span></div></section>'
 const tiers='<div class="tiers60">'+[1000,8000,50000].map((v,j)=>'<div><small>Son '+(j+1)+' rakam</small><b>'+tl(v)+'</b></div>').join('')+'</div>'
 const help=infoButton('Çekiliş','<p>Numaranı seçmek için rakamlara dokun. Son rakamdan başlayarak eşleşen en büyük ödülü alırsın.</p><p>Bir mevsimde bir bilet. Yalnızca oyun parası kullanılır.</p>')
 const controls=owned?'<b class="owned60">'+i('circle-check',19)+' Biletin hazır</b>':'<div class="step60">'+btn('−',()=>update(num-1),'',false,'Önceki numara')+btn('Rastgele',()=>update(Math.floor(Math.random()*1000)))+btn('+',()=>update(num+1),'',false,'Sonraki numara')+'</div>'
 const accept=()=>{
  if(owned||g.ticket>=0||once('chance2')||need(0,350))return
  g.ticket=num;g.lottoTurn=g.turn;used('chance2');g.money-=350;log(drawName+' · Bilet '+digits(num)+' · −350 ₺');commit();tone(866,.13);lottery()
 }
 modal(drawName,'<div class="drawHead60">'+i('ticket60',27)+'<strong>Mevsim sonu</strong>'+help+'</div>'+ticket+controls+tiers+
  (owned?btn('Kapat',closePage,'drawBuy60'):btn(lock?'Bakiye yetersiz':'Bileti al · −350 ₺',accept,'drawBuy60',!!lock)),null,'drawSheet60')
 select()
}
function drawResult60(){
 if(!g.drawResult)return ''
 const a=g.draw60
 if(!a||![a.draw,a.num,a.prize].every(Number.isSafeInteger))return '<div class="panel">'+esc(g.drawResult)+'</div>'
 return '<div class="lotResult60">'+i('ticket60',33)+'<div class="fill"><b>Kısmet Çekilişi</b><small>Biletin '+digits(a.num)+' · Çıkan '+digits(a.draw)+'</small></div><strong>'+(a.prize?'+'+tl(a.prize):'Çıkmadı')+'</strong></div>'
}
