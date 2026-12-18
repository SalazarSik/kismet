// Store toggles affect quotes and the same checks used by the actual transactions.
const minFirmRank59=()=>enabled58('invest')?1:2
const scalePrice59=f=>Math.round(firmPrice(f.id)*f.level*.35*(enabled58('invest')?.75:1))
const cafePrice59=k=>Math.round(cafeBranches[k][2]*(enabled58('invest')?.70:1))
const powerLeft59=()=>Math.max(0,(g.powerUntil59|0)-g.turn)
const inkPoints59=()=>clamp(50-g.points-g.abilities.reduce((a,b)=>a+b,0),4)
function chooseInk59(n){
 const points=inkPoints59()
 sheet58(6,'Zorlandığın yön','Güçlü yönün · '+strong[n][0],weak.map(([name,info],w)=>
  btn(name+(w===g.weak?' ✓':''),()=>sheet58(6,'Kader Kalemi','Bu hayatta bir kez kullanabilirsin.',
   '<div class="ink59"><b>'+strong[n][0]+'</b><small>'+strong[n][1]+'</small><b>'+name+'</b><small>'+info+'</small><strong>'+(points?'+'+points+' beceri puanı':'Becerilerin tam')+'</strong></div>',
   btn('Seçimi onayla',()=>use58('pen',n,w),'gold58')+btn('Geri',()=>chooseInk59(n),'ghost58')),'trait58')
 ).join(''),btn('Geri',()=>useSheet58('pen'),'ghost58'))
}
const when59=s=>seasons[calendarSeason59(s)]+' '+calendarYear59(s)
function rewind59(index){
 const life=loadSeason58(index)
 if(!life)return backShop58()
 sheet58(2,when59(life),'Bu tarihten sonraki ilerlemen silinir. Kullanılmış mağaza hakları geri gelmez.',
  '<div class="ink59"><b>'+jobTitleAt59(life)+'</b><strong>'+tl(life.money)+'</strong></div>',
  btn('1 hak kullan',()=>use58('time',index),'gold58')+btn('Geri',()=>useSheet58('time'),'ghost58'))
}
function jobTitleAt59(s){return s.retired?'Emekli':s.job>=0?jobs[s.job].titles[s.rank]:s.study?'Öğrenci':'İş arıyor'}
function rewindList59(){
 const rows=[0,1,2,3].map(n=>{
  const life=loadSeason58(n)
  if(!life)return ''
  return btn('<b>'+when59(life)+'</b><span>'+tl(life.money)+'</span>'+i('chevron-right',16),()=>rewind59(n),'trait58 row59')
 }).join('')
 return sheet58(2,'Hangi mevsim?','Tek hakla dört mevsime kadar geri dön.',rows,btn('Vazgeç',backShop58,'ghost58'))
}
function crownOffer59(){
 const p=catalogue58.dynasty,has=owned58('dynasty')
 return btn(sprite58(9)+'<span class="info58"><span class="line59">'+(has?'KALICI':'TEK ÖDEME')+'</span><strong>Hanedan</strong><span>Çocuğuna miras bırak</span></span><span class="cost58">'+(has?'Aç':price58(p.price))+'</span>',()=>showItem58('dynasty'),'wide58 item58-dynasty')
}
function freeStory59(){
 return btn(sprite58(8)+'<span class="info58"><strong>Son Sefer</strong><span>4 farklı son</span></span><span class="cost58">Ücretsiz</span>',()=>useSheet58('reel'),'wide58 item58-reel')
}
