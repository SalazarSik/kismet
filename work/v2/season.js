// The active save owns the pending decision, so reloading cannot reroll it.
const decisionPending=()=>!!(g&&g.event&&!g.dead&&!creating)
function choiceLock(c){
 const cost=k=>Math.max(0,-(c.e?.[k]||0),-(c.le?.[k]||0))
 return c.block||need(cost('energy'),cost('money'))
}
function seasonOptions(e){
 const choices=e.choices.slice()
 const alternatives=[
 {label:'Fikrini bir ses kaydına anlat',desc:names[1]+' ile konuş.',msg:'Kaydı dinlerken kendini gülerken yakaladın. İşin en zor kısmını çoktan çözmüşsün.',e:{mood:3,skill:2}},
 {label:'Bugünü kendine ayır',desc:'Biraz soluklan.',msg:'Telefonu sessize aldın ve sahilde tek başına oturdun.',e:{energy:7,mood:2}}
 ]
 for(const extra of alternatives)if(choices.filter(c=>!choiceLock(c)).length<2)choices.push(extra)
 return choices
}
function seasonStatus(){
 const lines=g.seasonNotes
 if(!Array.isArray(lines)||!lines.length)return ''
 return (g.reopen52===g.turn+4?'<div class="shock52">İşletmen iflas etti. Yeni bir girişim için bir yıl beklemen gerekiyor.</div>':'')+'<details class="seasonNotes"><summary>'+i('calendar-days',17)+'Mevsim özeti</summary><p>'+lines.filter(Boolean).map(esc).join(' ')+'</p></details>'
}
function reply(){
 if(g?.school52)return schoolPage()
 if(g?.guide54&&g.yearbook52&&g.turn===0&&g.event==='intro'+g.bg)return welcome54()
 if(g?.locked&&!g.dead)return sentencePage()
 if(!decisionPending())return
 const e=eventInfo(),id=g.event,turn=g.turn
 const rows=seasonOptions(e).map(c=>{
  const lock=choiceLock(c)
  return option('arrow-right',c.label,'',()=>{
    if(g.event!==id||g.turn!==turn||choiceLock(c))return
    const chosen=c
    const finishChoice=(won,c=chosen)=>{
     if(id==='household')c=familyAnswer65(chosen)
     const before=[...g.abilities],perf=g.perf
     const actual={}
     g.event=null;delete g.drawResult;delete g.draw60
     delete g.seasonNotes;delete g.follow65
     if(e.tale65)rememberTale65(e.tale65)
     resultNotice=''
     if(won)c.f?.()
     adjust(won?c.e||{}:{...c.le,mood:fail()},actual)
     const xp=e.pitch!=null?0:won?12:8
     gain(xp);checkGoal()
     const effects=Object.entries(actual).map(([k,v])=>[k==='money'?'₺':k.startsWith('rel')?names[Number(k.slice(3))]+' yakınlık':stats[k],v])
     g.abilities.forEach((v,j)=>{if(v!==before[j])effects.push([skills[j],v-before[j]])})
     if(g.perf!==perf)effects.push(['Performans',g.perf-perf])
     if(xp)effects.push(['DP',xp])
     const ethical=choiceEthics(id,c.ethicLabel65||c.label);if(ethical){const was=g.ethic;conscience(ethical);effects.push(['Vicdan',g.ethic-was])}
     g.log.unshift([date(),age(),won?c.msg:c.loss,{title:e.title,choice:c.label,effects}])
     // Scripted moments keep their slot. If a pitch is due, persist it before displaying the first result.
     if(e.pitch==null&&g.turn>0)g.event=nextPitch()
     commit()
     const accepted=e.pitch!=null&&projectOpen(e.pitch)
     modal('Kararın sonucu',diaryEntry(g.log.find(row=>row[3]?.choice))+(accepted?btn('Projelerime git',myProjects):'')+btn(g.event?'Telefonuna bak':'Devam et',closePage,accepted?'btn light':'btn'))
    }
    if(c.j!=null)roll(c.j,c.n,()=>finishChoice(true),()=>finishChoice(false))
    else finishChoice(true)
   },lock)
 }).join('')
 modal(e.channel||date(),drawResult60()+'<div class="question '+(e.channel?'incoming':'')+'"><div class="row">'+eventPortrait(e,48)+'<h3>'+e.title+'</h3></div><p>'+e.text+'</p></div>'+(e.offer||'')+rows+seasonStatus(),null,'eventSheet')
}
function diaryEntry([d,a,t,entry]){
 const stamp='<small>'+esc(d)+' · '+esc(a)+' yaş</small>'
 if(!entry||typeof entry.title!=='string'||typeof entry.choice!=='string')return '<div class="log">'+stamp+esc(t)+'</div>'
 const tags=(Array.isArray(entry.effects)?entry.effects:[]).filter(v=>Array.isArray(v)&&Number.isSafeInteger(v[1])).map(([k,v])=>signed(v,fmt(Math.abs(v))+' '+esc(k))).join('')
 return '<article class="diaryStory">'+stamp+'<h3>'+esc(entry.title)+'</h3><b>'+esc(entry.choice)+'</b><p>'+esc(t)+'</p><div class="tags">'+tags+'</div></article>'
}
function diary(only=false){
 const entries=g.log.filter(row=>!only||row[3]?.choice)
 modal('Günlük','<div class="subTabs">'+btn('Tümü',()=>diary(false),only?'':'active')+btn('Kararlarım',()=>diary(true),only?'active':'')+'</div>'+
 (entries.map(entry=>{
 const [d,a,t,story]=entry
 const label=story?.title?esc(story.title):esc(t.split(' · ')[0].slice(0,48))+(t.split(' · ')[0].length>48?'…':'')
 return fold(story?'journal':'calendar-days',label,esc(d)+' · '+esc(a)+' yaş',diaryEntry(entry))
 }).join('')||'<p>İlk kararın burada görünecek.</p>'),null,'diaryPage')
}
