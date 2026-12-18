module.exports=d=>{
 const {season:q,month:m}=d.sameSurvivors,{season:a,month:b,tuned:c}=d.focusedSurvivors
 const n=(v,p=0)=>v.toLocaleString('tr-TR',{minimumFractionDigits:p,maximumFractionDigits:p})
 const lira=v=>n(v)+' ₺',milyon=v=>n(v/1e6,2)+' mn ₺'
 const diff=(a,b)=>n((b/a-1)*100,1)
 const row=(k,...cells)=>'<tr><th scope="row">'+k+'</th>'+cells.map(x=>'<td>'+x+'</td>').join('')+'</tr>'
 const fare=(j,label)=>row(label,lira(d.fares.month[j].monthFare),lira(d.fares.season[j].monthFare*3),d.fares.season[j].offered?lira(d.fares.season[j].pass):'Ücretsiz')
 const bars=[['Mevsim',a],['Aylık',b],['Ayarlı aylık',c]].map(([title,x])=>'<div class="bar"><span>'+title+'</span><div><i style="width:'+n(100*x.meanMinutes/b.meanMinutes)+'%"></i></div><b>'+n(x.meanMinutes,1)+' dk</b></div>').join('')
 const turns=(s,x,y)=>row(s,n(x,1),n(y,1))
 return `<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kısmet · Bir tur kaç ay olsun?</title><style>
*{box-sizing:border-box}body{margin:0 auto;padding:clamp(10px,3vw,26px);background:#f0f4fa;color:#183052;font:16px/1.5 system-ui,-apple-system,sans-serif;font-variant-numeric:tabular-nums;max-width:780px}
header,section{padding:clamp(16px,4vw,30px);border-radius:23px;margin-bottom:14px}header{background:radial-gradient(circle at 100% -10%,#13a6b9 0 7%,#21829d 7.3% 15%,#24557e 15.3% 23%,transparent 23.2%),linear-gradient(145deg,#182d5a,#155275);color:white}
header small{font-weight:800;color:#92e4dd;letter-spacing:1.4px}h1{font-size:clamp(27px,5.2vw,41px);line-height:1.08;letter-spacing:-1.4px;margin:15px 0;max-width:90%}h2{font-size:clamp(20px,3.4vw,25px);line-height:1.2;letter-spacing:-.6px;margin:0 0 12px}p{margin:7px 0 13px}p:last-child{margin-bottom:0}
header p{color:#f3fbff}section{background:white;box-shadow:0 3px 14px #172d5510}section small,footer{display:block;color:#506783;font-size:13px;margin-top:12px}footer{padding:0 6px}
table{border-collapse:collapse;width:100%;font-size:clamp(12px,2.8vw,15px);line-height:1.27}
td,th{text-align:right;padding:10px 3px;border-bottom:1px solid #e4eaf2}td{white-space:nowrap}th:first-child{text-align:left}tbody th{font-weight:550}
thead th{color:#526986;font-size:.94em}td:last-child{font-weight:720;color:#16578f}.ok td:last-child{background:#ecf9f5;color:#00685d}
.bar{display:grid;grid-template-columns:88px 1fr 69px;gap:7px;font-size:14px;align-items:center;margin:7px 0}.bar div{background:#edf2f7;border-radius:8px}.bar i{display:block;height:12px;border-radius:8px;background:#1971b0}.bar:nth-child(2) i{background:#bb6027}.bar:last-child i{background:#098875}.bar b{text-align:right}
aside{margin-top:14px;border-radius:12px;padding:12px;background:#e7f7f2;color:#015c54;font-size:15px}
summary{font-weight:700;cursor:pointer;color:#15568b;padding:10px 0}details{margin-top:10px;border-top:1px solid #dce4ee;font-size:14px}
@media(max-width:390px){body{font-size:15px}th,td{padding:9px 2px}.compact{font-size:11.5px}}
@media(max-width:345px){section{padding:12px}.compact{font-size:10.5px}.bar{grid-template-columns:79px 1fr 66px;font-size:13px}}
@media print{body{font-size:12px;background:white}header,section{break-inside:avoid;padding:12px}header{color:#152e47;background:#eff8fd}header p,header small{color:#152e47}details>*{display:block}}
</style>
<header><small>KISMET · 5.9</small><h1>Bir tur kaç ay olsun?</h1>
<p><b>Bir turu üç ay tutalım.</b> Vardiyayı ve hikâyeyi mevsimde bir seçelim. Ödemelerde üç aylık toplamı gösterelim. İsteyen aylık dökümü açabilsin.</p></header>
<section><h2>Her ay karar vermenin maliyeti</h2>
<p>333 karakteri 6 yaşından itibaren aynı okul seçimleriyle oynattım. Tabloda her iki denemede de 30. yaş gününü sağ tamamlayan <b>${q.n} karakter</b> var.</p>
<table><thead><tr><th>18–30 yaş</th><th>Mevsim</th><th>Aylık</th></tr></thead><tbody>
${row('Tur',q.turns,m.turns)}
${row('Tahmini süre',n(q.meanMinutes,1)+' dk',n(m.meanMinutes,1)+' dk')}
${turns('Olay kararı',q.events,m.events)}
${turns('Mini oyun',q.games,m.games)}
${turns('Ücret alınan ay',q.paidMonths,m.paidMonths)}
${row('İlk terfi¹',n(q.firstRankMonths)+' ay',n(m.firstRankMonths)+' ay')}
${row('En erken diploma',n(q.firstDegreeMonths)+' ay',n(m.firstDegreeMonths)+' ay')}
${row('Zirveye çıkan',q.top+' kişi',m.top+' kişi')}
${row('Net varlık¹',milyon(q.medianNet),milyon(m.medianNet))}
</tbody></table>
<small>¹ Ortanca. İlk terfi, 18 yaşından itibaren ölçüldü. İki grupta da ${q.firstRankN} kişi terfi aldı. Süre ve etkinlik sayıları kişi başına ortalama. Net varlık, 30 yaşındaki ilk eylemden önce borçlar düşüldükten sonra hesaplandı.</small>
<p>Ücret alınan ay sayısı çok az değişti. Enerji daha sık yenilendiği için ortalama ${n(q.recovery)} yerine ${n(m.recovery)} enerji kazanıldı. Ek gelir fırsatları çoğaldı ve terfiler hızlandı.</p>
<small>Sağlık kaybı da her ay işledi. 30. yaş günü dahil toplam 333 karakterden mevsimlik denemede ${d.adultDeathCounts.season}, aylık denemede ${d.adultDeathCounts.month} kişi hayatını kaybetti.</small>
</section>
<section><h2>Ödülleri ayarlarsak ne olur?</h2>
<p>72 çalışan ve öğrenciyle aylık oyunu yeniden denedim. Ekonomiyi yaklaştırmak mümkün. Aylık sistemde aynı yaşa gelmek hâlâ <b>${n(c.meanMinutes/a.meanMinutes,1)} kat</b> süre gerektiriyor.</p>
<div>${bars}</div>
<table class="ok compact"><thead><tr><th>72 kişi</th><th>Mevsim</th><th>Aylık</th><th>Ayarlı</th></tr></thead><tbody>
${row('Net varlık²',...[a,b,c].map(x=>n(x.meanNet/1e6,2)))}
${row('Mini oyun',...[a,b,c].map(x=>n(x.games,1)))}
${row('Zirveye çıkan',...[a,b,c].map(x=>x.top))}
${row('İlk diploma',...[a,b,c].map(x=>x.firstDegreeMonths+' ay'))}
</tbody></table>
<small>² Kişi başına ortalama, milyon ₺. Ayarlı denemede mevsimlik oyuna göre fark +%${diff(a.meanNet,c.meanNet)}. Bu grupta şube ve girişim yönetimi yok.</small>
<details><summary>Hangi kurallar değişti?</summary><p>İlk aylık denemede yaş, maaş, düzenli giderler, kredi vadesi, gelir ortalaması ve abonman aya çevrildi. Tur başına çalışan diğer kurallar aynı kaldı. Bu yüzden sağlık, okul ve terfi de hızlandı.</p>
<p>Ayarlı denemede vardiya ve enerji her ay yenilendi. Terfi, ustalık, performans, deneyim puanı ve tekrarlı ek gelirler yaklaşık üçte bire indirildi. Olaylar, okul ilerlemesi, ilişki kaybı, sağlık, ruh hali ve kredi notu üç ayda bir işlendi. Kart faizi ve asgari ödeme aylık karşılığa çevrildi.</p></details>
</section>
<section><h2>İstanKart için tek fiyat yeterli</h2>
<p>Abonmanda <b>540 ₺ · 3 ay</b>, öğrencide <b>270 ₺ · 3 ay</b> gösterelim. Ücreti ve bitiş tarihini aynı yerde verelim.</p>
<table class="compact"><thead><tr><th>İşe ulaşım</th><th>1 ay</th><th>3 ay</th><th>Abonman<br>3 ay</th></tr></thead><tbody>
${fare(0,'Aynı semt')}${fare(1,'Aynı yaka')}${fare(2,'Karşı yaka')}${fare(3,'Öğrenci¹')}${fare(4,'Kurum')}${fare(5,'65+')}
</tbody></table>
<small>¹ Karşı yakaya giden çalışan öğrenci. Oyundaki standart tutarlar, araç ve banka avantajı olmadan. Haritada tekil binişler ayrıca ücretli. Abonman yolculuğun enerji giderini değiştirmiyor.</small>
<aside>Aynı semtte işe gidiş ücretsiz. Karşı yakada düzenli çalışırken üç ayda <b>${lira(d.fares.season[2].monthFare*3-d.fares.season[2].pass)}</b> tasarruf var. Kart ekranı bu farkı gösterebilir.</aside></section>
<section><h2>En az riskli geçiş</h2>
<p>Vardiya seçimini üç ay boyunca geçerli sayıp maaş ve giderleri her ay işledim. Kararlar ve borç kapanışları mevsim sonunda kaldı. <b>${n(d.verifiedQuarterlyReconciliations)} dönem</b> kontrol edildi. 333 karakterin tamamında dönem sonu hesapları ve izlenen sonuçlar korundu.</p>
<p>Boş ayları elle geçirmek de zaman alır. Eski 333 tam hayatın süre tahmini ${n(d.estimatedLifetimeMinutes.oldCohort)} dakika. Dönem başına iki ek geçiş bunu ${n(d.estimatedLifetimeMinutes.oldCohortWithTwoExtraClicks)} dakikaya çıkarır.</p>
<details><summary>Testin kapsamı ve süre hesabı</summary>
<p>37 oyun tarzı × 9 geçmiş. Ücretli avantajlar kapalı. Oyunun 5.9 sürümündeki kurallar yerel kopyada çalıştırıldı. Aylık modeller deneysel. Aynı başlangıç ve rastgele sayı tohumları kullanıldı. Tur sayısı değişince karşılaşılan olaylar farklılaşabilir.</p>
<p>18–30 yaş için tur geçişi 5, olay kararı 14, işlem 7, harita yolculuğu 5 saniye varsayıldı. Mini oyun süresi türüne göre eklendi. Skorlar simüle edildi. Bunlar gerçek oyuncu ölçümü değil.</p><p>Tam ömür tahminine karakter oluşturma, okul ve yetişkinlik dahil. Bu tahminde mevsimlik hayatlara yalnızca ek geçiş süresi eklendi. Aylık model 30. yaş gününden öteye test edilmedi.</p>
<p>Aylık döküm denemesinde üç aylık plan sabit. Ara aylarda yeni harcama yapılmıyor. Kart, yol avansı, gider iadeleri ve yapılandırma dönem sonunda işleniyor. Serbest ara ay işlemleri ayrıca test edilmeli.</p>
</details></section></html>`
}

