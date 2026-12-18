const fs=require('node:fs'),path=require('node:path')
process.chdir(__dirname)
const img=n=>'data:image/png;base64,'+fs.readFileSync(n+'.png','base64')
const tabs=[
 ['Okul','school-webkit-390-campus','Not ortalaması, hazırlık, kondisyon ve keyif aynı ekranda. Puanlarına dokunarak ne işe yaradıklarını gör.'],
 ['Kararlar','school-webkit-390-tendency','Ok işareti, seçiminin hangi kişilik eğilimini güçlendirdiğini gösteriyor.'],
 ['Bul ve dokun','school-webkit-390-hunt12','Dört farklı kural, üç hata hakkı.'],
 ['Başarımlar','webkit390ach','Her hayat için 34 başarım. Ödüllerini tek tek veya topluca al.'],
 ['İlişkiler','webkit-390-social-people','Listede yalnız yakınlık puanı var. Kişiye dokununca yaşını ve ortak geçmişinizi görebilirsin.'],
 ['Buluşmalar','webkit-390-social-thirdDate','3 ayrı mevsimde buluşup 65 yakınlığa ulaşınca hislerini açabilirsin.'],
 ['Ortak hayaller','webkit-390-social-dreams','İlişkinize özel üç aşamalı projeler.'],
 ['İş ilanları','webkit390jobs','Mor Site’de 28 meslek tek listede.'],
 ['Çekiliş','webkit390ticket','Numaranı seç, biletini al. Sonuç mevsim sonunda.'],
 ['Basketbol','webkit390basket','Daha kısa bir hareketle atış yap. Ustalaştıkça pota hareket eder.'],
 ['Bütçe','webkit390budget','Tek tur üç ay. Maaşını ve giderlerini iki sütunda karşılaştır.']
]
const out='../../../../outputs/'
const page=`<!DOCTYPE html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kısmet 6.0 · Önizleme</title>
<style>*{box-sizing:border-box}body{background:radial-gradient(ellipse at 20% 20%,#163e70,#0b1835 78%);margin:auto;min-height:100dvh;display:grid;place-items:center;color:#fff;font:16px/1.5 system-ui,sans-serif}main{display:grid;grid-template-columns:minmax(270px,370px) auto;gap:clamp(24px,7vw,80px);align-items:center;max-width:100%;padding:24px}h1{font-weight:950;letter-spacing:-1.7px;font-size:40px;margin:0 0 16px}h1 span{color:#ffd583}nav{display:flex;flex-wrap:wrap;gap:7px}button,a{display:inline-flex;justify-content:center;align-items:center;padding:10px 14px;min-height:43px;color:#e6f5ff;background:#284572;border:0;font:inherit;font-size:14px;font-weight:700;line-height:1.3;text-decoration:none;cursor:pointer;border-radius:14px}button.active{background:#ffdb7a;color:#492909}a{color:#123e4a;background:#7eefce}a+a{margin-left:6px;background:#dbeefa}p{min-height:74px;font-size:17px;max-width:360px;color:#c9e4f5}img{display:block;max-width:90vw;width:min(390px,41dvh);border-radius:24px;box-shadow:0 0 0 6px #030b1d,0 18px 65px #03133588;background:#fff}figure{margin:0}img[hidden]{display:none}small{font-weight:800;color:#7eefce;letter-spacing:1px}
@media(max-width:715px){body{display:block}main{display:flex;flex-direction:column;padding:16px;gap:17px}section{width:100%;text-align:center}nav{flex-wrap:nowrap;overflow:auto;scrollbar-width:none}button{flex:none}h1{font-size:28px;margin:3px 0 10px}p{margin:10px auto;font-size:14px;min-height:42px}img{width:min(80vw,33dvh)}small{font-size:11px}}</style>
<main><section><small>YEREL ÖNİZLEME</small><h1>Kısmet <span>6.0</span></h1><nav>${tabs.map(([t])=>'<button>'+t+'</button>').join('')}</nav><p aria-live="polite"></p><a href="Kismet.html">Oyunu aç</a><a href="Kismet-6.0-Tur-Testi.html">Tur testi</a></section><figure>${tabs.map(([t,file])=>'<img alt="'+t+'" hidden src="'+img(file)+'">').join('')}</figure></main>
<script>const tabs=[...document.querySelectorAll('button')],images=document.images,labels=${JSON.stringify(tabs.map(a=>a[2]))};let at=0;function select(n){at=(n+tabs.length)%tabs.length;tabs.forEach((b,j)=>{b.classList.toggle('active',j===at);b.setAttribute('aria-pressed',j===at);images[j].hidden=j!==at});document.querySelector('p').textContent=labels[at];const el=tabs[at],nav=el.parentNode;nav.scrollLeft=el.offsetLeft-nav.clientWidth/2+el.clientWidth/2}tabs.forEach((b,j)=>b.onclick=()=>select(j));document.onkeydown=e=>{if(e.key==='ArrowRight')select(at+1);if(e.key==='ArrowLeft')select(at-1)};select(0)</script></html>`
fs.writeFileSync(out+'Kismet-6.0-Onizleme.html',page)
fs.writeFileSync(out+'Kismet-6.0-Tur-Testi.html',fs.readFileSync('turns60.html','utf8').replace('KISMET · 5.9','KISMET · 5.9 VERİLERİYLE TUR TESTİ').replace('Kart ekranı bu farkı gösterebilir.','6.0 sürümünde kart ekranı bu farkı gösteriyor.').replace('Skorlar simüle edildi. Bunlar gerçek oyuncu ölçümü değil.','Süreler ve skorlar simülasyon tahminidir.'))
