function infoButton(title,body,label=''){
 return btn(label||i('info',20),()=>{
  const dlg=document.createElement('dialog')
  dlg.className='tipBox'
  dlg.innerHTML='<div class="between"><h3>'+title+'</h3>'+iconBtn('x','Bilgiyi kapat',()=>dlg.close(),'plain')+'</div>'+body+btn('Anladım',()=>dlg.close(),'btn wide')
  dlg.onclose=()=>dlg.remove()
  dlg.onclick=e=>{if(e.target===dlg&&e.target.closest('dialog')&&e.clientY<dlg.getBoundingClientRect().top)dlg.close()}
  document.body.append(dlg);dlg.showModal()
 },label?'help54':'infoDot',false,'Bilgi · '+esc(title))
}
function quickLook(k,t,purpose,about,badges){
 const summary=purpose||(about.length>95?about.slice(0,90).replace(/\s+\S*$/,'')+'…':about)
 const text=t==='Üniversiteye kaydol'?summary+' · 1.150 ₺/ay':summary
 return '<div class="brief">'+i(k,26)+'<strong class="fill">'+(text===t?'Bir kez · Bu mevsim':text)+'</strong>'+infoButton(t,'<p>'+about+'</p>'+moreInfo(t)+'<small>Mevsimde bir kez yapılabilir.</small>')+'</div>'+badges+'<small>+'+(g.strong===4?18:15)+' DP</small>'
}
function gamePage(n,lock){
 const duty=jobs[g.job]?.game===n
 const links=jobs.filter(q=>q.game===n&&q.score).map(q=>pair(q.titles[0],q.score+' puan')).join('')
 const learn=n===1&&g.study&&!once('lesson')&&g.stampsStudy<8
 const help='<p>'+playGuide60(n).replace(/ Her (bardak|doğru dizi)[^.]*\.| Balık başına [^.]*\./g,'')+'</p>'+
 (n===5?'<small>Tam isabet +'+tl(plateTip*payFactor(n))+' bahşiş.</small>':'')+
 (maxPay(n)&&payFactor(n)>1?'<small>Gelire bonuslar dahil.</small>':'')+
 (links?'<h3>İş başvurusu için rekor</h3>'+links:'')+
 '<small>Hedefi '+target(n)+' puanla tuttur. 2, 5 ve 10 başarıda ustalığın artar. İki kötü turdan sonra oyun kolaylaşır, bonusun kalır.</small><small>Mevsimde bir deneme. Erken çıkarsan enerji iade edilmez.</small>'
 const record='<span class="best" aria-label="En iyi skor '+g.records[n]+'">'+i('trophy',18)+g.records[n]+'</span>'
 const body='<div class="brief">'+i(gameIcons[n],30)+'<div class="fill"><strong>'+games[n]+'</strong><small>'+payoff(n)+'</small></div>'+record+infoButton('Nasıl oynanır?',help)+'</div>'+practicePanel60(n)+gameTags(n)+riskHint(-playCost(n))+
 (duty?'<b class="good">Vardiya hedefi · '+target(n)+' puan</b>':'')+(learn?'<b>İlk doğru dizi · +1 kredi</b>':'')
 detail(acts[n],body,lock,()=>{
 if(need(playCost(n))||gameLock(n)||once('game'+n))return
 g.energy-=playCost(n);used('game'+n);commit()
 ;[coffee,memory,()=>arcade(2),()=>arcade(3),route,kitchen,beat,pigment,cashier,hoops][n]()
 })
}
function myProjects(){modal('Projelerim',projectList(),()=>character(0),'projectSheet')}
