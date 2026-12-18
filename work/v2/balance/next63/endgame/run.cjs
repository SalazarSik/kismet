// node run.cjs free|paid|fixed|noClaims|travel|effort|neglect|rentRetry|cheat|deny|housing|roomIdle|seek|plain|campus [tag,...]
// Read the frozen 6.2 runner and its policies. All changes below are in-memory.
'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
process.chdir(__dirname)
const prev='../../next62/endgame/'
const read=f=>fs.readFileSync(f,'utf8')
const edit=(source,key,value)=>{
 const offset=source.indexOf(key)
 assert.ok(offset>=0&&source.indexOf(key,offset+1)<0,'expected one fixture marker '+key)
 return source.slice(0,offset)+value+source.slice(offset+key.length)
}
function instrument(suite){
 let s=suite.replace(/\r\n/g,'\n')
 const patch=(key,value)=>{s=edit(s,key,value)}
 patch('qaInitTravel62(r)\n qaInitHousing62(r)','qaInitTravel62(r)\n qaInitPassport63(r)\n qaInitHousing62(r)')
 const venture="if(!g.locked&&['founders','active'].includes(policy))qaVenture(r)"
 patch(venture,venture+'\n   if(io.seek&&!g.locked&&!g.event)qaSeek63(r)')
 patch('function qaActivities(p){',read('passport.js')+'\nfunction qaActivities(p){')
 patch('const {bill,en,mode,advanceFare=0,fareKey}=transit(d)','const quote63=transit(d),{bill,en,mode,advanceFare=0,fareKey}=quote63,priorTickets63=g.tickets63||0')
 patch('r.fares+=bill;r.trips++;','qaTravelReceipt63(r,d,quote63,priorTickets63);r.fares+=bill;r.trips++;')
 patch("if(g.money!==money||g.energy!==energy||g.here!==here||g.busDue!==busDue)","if((g.tickets63||0)!==priorTickets63||g.money!==money||g.energy!==energy||g.here!==here||g.busDue!==busDue)")
 patch('qaFinishTravel62(r)\n qaFinishHousing62(r)','qaFinishTravel62(r)\n qaFinishPassport63(r)\n qaFinishHousing62(r)')
 patch('const after=practice60(n)','const after=practice60(n)\n qaObserveRank63(t,n,p,after,score)')
 patch('after.level!==bands60.filter(n=>t.wins>=n).length-1||after.pace>3','after.pace>3')
 return s
}
function dependency(f){
 return read(/^(adult|movement|housing|couple)\.js$/.test(f)?prev+f:f)
}
let source=read(prev+'run.cjs')
const replace=(s,t)=>{source=edit(source,s,t)}
replace("require('./timing.cjs')","require('../../next62/endgame/timing.cjs')")
replace("'roomIdle','travel'].includes(mode)","'roomIdle','travel','seek','plain'].includes(mode)")
replace("const explore=mode==='travel',stress=effort","const plain=mode==='plain',seek=mode==='seek'||plain\nconst explore=mode==='travel',stress=plain||effort")
replace("const archive=require('../../next61/endgame/'+(stress?'free':mode)+'61.json')",
 "const archive=require('../../next62/endgame/'+(seek?'free':mode)+'62.json')")
replace("const read=f=>fs.readFileSync(f,'utf8')","const read=dependency")
replace("raw.includes('v6.2.0')","raw.includes('v6.3.0')")
replace("const helpers=read(","suite=instrument(suite)\nconst helpers=read(")
replace("roomIdle,explore,traces:","roomIdle,explore,seek,plain,traces:")
replace("const file=mode+'62.json'",`for(const r of result.rows){
 r.audit63=r.audit62;r.time63=r.time62;delete r.audit62;delete r.time62
}
const file=mode+'63.json'`)
replace("{sha,version:'62',variant:mode","{sha,priorSha:archive.sha,version:'63',variant:mode")
// Test the study-first group in isolation. The 333 matched runs above keep
// their original decision rules. Only this control reserves a return fare.
if(process.argv[2]==='campus'){
 replace("const [mode='free',subset='']=process.argv.slice(2)","const mode='seek',subset='study'")
 replace("explore,seek,plain,traces:","explore,seek,plain,campusReturn:true,traces:")
 replace("const file=mode+'63.json'","const file='campus63.json'")
 replace('if(!subset)fs.writeFileSync(file','fs.writeFileSync(file')
 replace("version:'63',variant:mode","version:'63',variant:'campus'")
}
new Function('require','__dirname','dependency','instrument',source)(require,__dirname,dependency,instrument)
