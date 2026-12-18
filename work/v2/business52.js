// City-wide downturns use the same calendar for every life and cannot be rerolled.
function market52(turn=g.turn){
 const period=turn%120
 for(const [start,length,name,demand,extra] of [[22,3,'Talep krizi',.55,0],[54,4,'Maliyet krizi',.82,.22],[89,3,'Kredi daralması',.62,.08]]){
  const left=start+length-period
  if(period>=start&&left>0)return {name,left,demand,extra,crisis:true}
  if(period===start-1)return {warning:name,name:'Normal',demand:1,extra:0}
 }
 return {name:'Normal',demand:1,extra:0}
}
function bulletin52(){
 const m=market52()
 if(!m.crisis&&!m.warning)return ''
 return '<div class="shock52">'+i('triangle-alert',19)+'<span>'+(m.warning?'Gelecek mevsim · '+m.warning:m.name+' · '+m.left+' mevsim')+
 (m.crisis?'<small>Talep −%'+Math.round(100-100*m.demand)+(m.extra?' · Sabit gider +%'+Math.round(m.extra*100):'')+'</small>':'')+'</span></div>'
}
function startupBook(f=g.firm){
 if(!f)return {cost:0,pay:0,overhead:0}
 const capital=firmPrice(f.id),m=market52(),crew=f.lean?Math.max(0,f.level-1):f.level
 const pay=crew*(3800+Math.round(capital*.015))
 const overhead=Math.round(capital*(.013+.003*f.level)*(1+m.extra)*(m.crisis&&f.lean?.8:1))
 const cost=pay+overhead,margin=(f.receipts||0)-cost,limit=Math.round(capital*(.39+.075*f.level+(ventures[f.id][1]==='eser'?.07:0)))
 const loss=Math.max(0,(f.loss||0)-margin)
 return {crew,pay,overhead,cost,margin,limit,loss,remaining:limit-loss}
}
function closeStartup52(plan,notes){
 const f=g.firm
 if(!f)return
 const a=plan.firm
 f.net-=a.cost;f.loss=a.loss;f.receipts=0;f.last=a.margin
 g.wages52+=a.pay
 if(a.remaining<=0){
  const name=ventures[f.id][0]
  notes.push(name+' iflas etti. Biriken zarar '+tl(a.loss)+'. Devir geliri yok. Bir yıl sonra yeniden kurabilirsin.')
  g.failures52++;g.firm=null;g.reopen52=g.turn+5
  return
 }
 if(a.remaining<=a.limit*.35)notes.push('İflas riski! '+tl(a.remaining)+' daha zarar edersen işletmen kapanır.')
}
function startupPanel52(){
 const f=g.firm,a=startupBook(),low=a.remaining<=a.limit*.35
 const action=f.lean?'Tam ekibe dön':'Küçük ekibe geç'
 const other=startupBook({...f,lean:!f.lean})
 const block=once('client51')?'İş almadan önce ekip seçebilirsin.':''
 const support=Math.min(f.loss||0,Math.round(a.limit*.23))
 const wait=Math.max(0,(f.rescueUntil||0)-g.turn)
 const reserve=pair('Birikmiş zarar',tl(f.loss||0))+pair('İflas sınırı',tl(a.limit))+
 infoButton('İflas ve destek','<p>Kâr birikmiş zararı azaltır. Sınır dolarsa işletmen kapanır. Bu zarar zaten nakde yansıdı. İkinci kez kesilmez.</p><p>4 mevsimde bir, sınırın %23’üne kadar destek verebilirsin. Krizde düzenli işler de ödenmeyebilir.</p>')
 return bulletin52()+'<div class="risk52'+(low?' low':'')+'"><div class="between"><b>Mevsim sonu</b>'+signed(a.margin,tl(Math.abs(a.margin)))+'</div>'+
 bar(100*Math.max(0,a.remaining)/a.limit,low?'#dc4d51':'#118571')+
 '<small>'+(a.remaining<=0?'Bu şekilde ilerlersen iflas edersin.':'İflasa kalan pay · '+tl(a.remaining))+'</small></div>'+
 fold('people','Ekip ve giderler','',pair('Çalışan',a.crew)+pair('Mevsimlik gider',tl(a.cost))+
 pair('Personel',tl(a.pay))+pair('Sabit gider',tl(a.overhead))+pair('Bu mevsim iş sonucu',tl(f.receipts||0))+
 pair('Geçen mevsim',f.last==null?'—':tl(f.last))+
 option('people',action,other.crew+' çalışan · '+tl(other.cost),()=>detail(action,pair('Yeni toplam gider',tl(other.cost))+'<small>Kriz gideri −%20 · İş +7 enerji · Büyük iş −10 puan</small>',block,()=>{
 if(once('client51')||f!==g.firm)return
 f.lean=!f.lean;commit();firmDesk()
 },'Ekibi değiştir'),block)+reserve+
 (wait?pair('Yeni destek',wait+' mevsim sonra'):support?option('money','Sermaye ekle',tl(support),()=>detail('Sermaye ekle',pair('Nakit çıkışı',tl(support))+pair('Yeni birikmiş zarar',tl(f.loss-support))+'<small>Sonraki destek 4 mevsim sonra.</small>',need(0,support),()=>{
 if(g.firm!==f||g.money<support||(f.rescueUntil||0)>g.turn||f.loss<support)return
 f.rescueUntil=g.turn+4;f.loss-=support;f.net-=support;result('Sermaye desteği','İşletmenin zararını azalttın.',{money:-support},0,0,()=>firmDesk(),'İşletmeme dön')
 },'Aktar'),need(0,support)):'') ,'payroll52')
}
function marketNotice52(notes){
 if(!g.firm&&!hasCafes())return
 const m=market52()
 if(m.warning)notes.push('Gelecek mevsim '+m.warning.toLocaleLowerCase('tr-TR')+' bekleniyor. İşletmeni gözden geçir.')
 else if(m.crisis)notes.push(m.name+' · '+m.left+' mevsim. İşletmelerde talep düştü.')
}
