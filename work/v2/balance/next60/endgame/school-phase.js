// Insert in the 5.7 lives suite after creating draft and before starting adult decisions.
// Match the archived 6–18 controls by (tag, b, k) and stored question id, not question position.
function qaSchool60(tag,b,k,r,seed){
 const id=tag+'-'+b,trace=io.traces[id],modern=typeof gradeBonus60==='function'
 const planIndex=Object.keys(qaPlans).indexOf(tag)
 const check=(ok,label)=>{if(!ok)throw Error('school '+id+' '+label)}
 check(planIndex>=0&&trace?.seed===seed&&trace.k===k&&draft.goal===trace.goal,'identity')
 Object.assign(draft,{fromSix:true,growing54:true,goal:0,strong:0,weak:3,abilities:[2,2,2,2,2]})
 startLife()
 check(!g.turn&&!g.money&&!g.study&&youthAge(g)===6&&String(trace.circle)===String(g.circle.names),'age or classmates')
 const book=g.school52,c=campusState(book)
 const aux=seed+planIndex*441,summer=Number(qaSeed(aux+6000000)()<.5),habits=qaSeed(aux+7000000)
 // Avoid changing the main game RNG stream when modeling new minigame input.
 const taps=qaSeed(aux+8100000),guess=qaSeed(aux+8200000)
 const hunt={won:0,miss:0,byMode:[0,0,0,0]},hint={shown:0,wrong:0,recovered:0}
 const stages=Array.from({length:3},()=>({bell:0,visits:0,questions:0,marks:0,taps:0}))
 Object.assign(r,{memories:[],stages,questions:0,visits:0,social:0,answered:0,primaryVisits:0,primaryBell:0,marks:0,examHits:0,summer,origin:origins54[b][0],initialGoal:trace.goal})
 for(let yr=0;yr<12;yr++){
  const st=stages[Math.floor(yr/4)]
  check(youthAge(g)===yr+6,'wrong year')
  for(let step=0;c.page!=='story';step++){
   check(step<60,'loop')
   if(c.page==='map'){
    const plan=trace.visits.filter(([year,t])=>year===yr&&t===c.t).slice(0,slots54(book))
    for(const [,,key,n] of plan){
     check(visit53(book,key,n),'visit '+key)
     if(key==='bell'){st.bell++;r.bell=(r.bell||0)+1;if(yr<4)r.primaryBell++}
     else{st.visits++;r.visits++;if(yr<4)r.primaryVisits++}
    }
    quiz53(book)
   }else if(c.page==='hunt'){
    for(let step=0;c.found<16&&!(c.miss60>=3);step++){
     const {board,order,mode=0}=hunt56(book)
     check(step<19&&new Set(board).size===16&&new Set(order).size===16,'board')
     const answer=order[c.found]
     const miss=modern&&io.schoolVariant60!=='perfect'&&taps()<(io.schoolMiss60??[.055,.035,.045,.09][mode])
     const chosen=miss?board.find(x=>x!==answer):answer
     check(board.includes(chosen)&&find56(book,chosen)===!miss,'tap')
     st.taps++;hunt.byMode[mode]++;hunt.miss+=Number(miss)
    }
    if(c.found===16)hunt.won++
    endHunt56(book)
   }else if(c.page==='habit'){
    const n=Math.floor(habits()*3)
    r.memories.push(n);remember55(book,n)
   }else if(c.page==='summer')chooseSummer54(book,summer)
   else if(c.page==='social'){social53(book,trace.social[yr]);r.social++}
   else if(c.page==='quiz'&&!c.feedback){
    const j=c.answers.length,q=question53(book,j),term=c.exam?2:c.t,qn=slot56(book,j)
    let hit=trace.hits.find(([y,t,num])=>yr===y&&term===t&&qn===num)?.[3]
    check(typeof hit==='boolean','missing question')
    const hidden=modern?eliminated60(c,j,q.right):-1
    if(hidden!==-1){
     hint.shown++
     if(!hit){
      hint.wrong++
      if(io.schoolVariant60==='guess'&&guess()<.25){hit=true;hint.recovered++}
     }
    }
    const choice=hit?q.right:(q.right+(hidden===-1?1:2))%3
    check(choice!==hidden,'eliminated answer')
    answer53(book,choice)
    r.questions++;st.questions++;if(hit)r.answered++;if(hit&&c.exam)r.examHits++
   }else{
    if(c.page==='marks'){r.marks++;st.marks++}
    continue53(book)
   }
  }
  classChoice(trace.picks[yr])
  if(yr!==11)newYear53(book)
  check(g.turn===0&&book.picks.length===yr+1,'clock')
 }
 check(c.grades.length===20&&r.questions===(modern?64:32)&&r.social===7&&r.marks===2&&c.summer===summer&&String(book.picks)===String(trace.picks)&&c.habits.reduce((a,b)=>a+b,0)===36,'totals')
 check(String(book.bells)===String(trace.bells)&&r.memories.length===5,'star or memories')
 Object.assign(r,{school:schoolBonuses(book),grade:avg53(c),grant:grant53(c),exam:c.score,habits:c.habits,prep:c.prep,stars:schoolTotals(book).stars,picks:book.picks,primaryGrades:c.grades.slice(0,4),club:book.picks[4],field:book.picks[8]})
 const click=(open,title)=>{const btn=qaList(open).find(x=>x.t.startsWith(title));check(!!btn,'button '+title);btn.f()}
 click(graduation54,goals[trace.goal][0]);click(graduation54,'İstanbul’a geç');click(reply,'Başlayalım')
 check(!g.school52&&!g.turn&&!g.guide54&&g.goal===trace.goal&&g.yearbook52&&valid(g)&&age()===18,'graduation')
 Object.assign(r,{startMoney:g.money,skill18:g.skill,abilities18:g.abilities.slice(),gift:g.strong,flaw:g.weak,final18:g.rel.slice(1,3)})
 r.schoolAudit60={hunt,hint,prepPoints:prep55(c),joy:c.joy,fit:c.fit,heart:g.heart,mood:g.mood}
 r.schoolTime60=qaSchoolTimes60(r,modern)
}
function qaSchoolTimes60(row,modern){
 // Historical 5.7 timing model in seconds. Creation and adult game time excluded.
 return [[6,4,.8,4,2,.85],[14,7,1,8,4,1.8],[26,12,1.25,14,7,3]].map(([evt,act,mult,q,marks,tap])=>{
  const [primary,middle,high]=row.stages.map((s,i)=>{
   const search=modern&&!i?row.schoolAudit60.hunt.byMode.reduce((n,t,j)=>n+t*[1.15,1.1,1,1.35][j],0):s.taps
   return 4*(evt+2)+[2,6,5][i]*evt+s.bell*(12*mult+(modern?3:0))+s.questions*q+s.visits*act+s.marks*marks+search*tap
  })
  return {primary,middle,high,school:primary+middle+high}
 })
}
