// Limited active-month sensitivity test. Only the eight employed/student profiles
// with no venture, property, family, crime or pension strategy are eligible.
const assert=require('node:assert/strict')
module.exports=code=>{
 const change=(from,to)=>{assert.ok(code.includes(from),from);code=code.replaceAll(from,to)}
 // A full shift and full recovery each month. Work credit, promotion, mastery
 // and common, repeatable minigame earnings are earned at a third of the rate.
 change('const progressUnits=()=>2*g.tenure+Math.min(g.practiced,g.tenure)','const progressUnits=()=>Math.floor((2*g.tenure+Math.min(g.practiced,g.tenure))/3)')
 change('g.tenure+2*g.practiced:g.practiced)','g.tenure+2*g.practiced:g.practiced)/3')
 change('e.money=runPay(n,s,bonus)','e.money=Math.round(runPay(n,s,bonus)/3)')
 change('money:2400,mood:-3','money:800,mood:-1')
 change('g.perf+performance','g.perf+Math.round(performance/3)')
 change('function gain(n){g.xp+=n;', 'function gain(n){g.xp+=g.school52||g.turn===0&&g.guide54?n:Math.round(n/3);')
 // Preserve the annual number of school ticks, story events, relationship decay,
 // and health/mood updates. Fees use a monthly compound-equivalent card rate.
 change('g.event=g.dead?null:chooseEvent()','g.event=g.dead||g.turn%3?null:chooseEvent()')
 change('advanceUniversity55(inside,notes)','if(g.turn%3===0)advanceUniversity55(inside,notes)')
 code=code.replace('function if(g.turn%3===0)advanceUniversity55','function advanceUniversity55')
 change('g.rel=g.rel.map((v,j)=>clamp(v-(once','if(g.turn%3===0)g.rel=g.rel.map((v,j)=>clamp(v-(once')
 change('heart:-(inside?healthLoss','heart:g.turn%3!==2?0:-(inside?healthLoss')
 change('mood:(cash<0?-3:0)','mood:g.turn%3!==2?0:(cash<0?-3:0)')
 change('scoreStatement(plan,notes)\n closeCafeBooks','if(g.turn%3===2)scoreStatement(plan,notes)\n closeCafeBooks')
 change('Math.ceil((balance+paid)/4)','Math.ceil((balance+paid)*(1-Math.cbrt(.75)))')
 change('Math.ceil((balance-min)*currentCard().rate/100)','Math.ceil((balance-min)*(Math.cbrt(1+currentCard().rate/100)-1))')
 return code
}
