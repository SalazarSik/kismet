// Run: node school-pairs.cjs. Inputs are the 5.9 and 6.0 local html snapshots, 5.7 archived traces.
// Only isolate rendering, storage, random input and physical gestures. Use unmodified school formulas.
'use strict'
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict')
process.chdir(__dirname)
const read=p=>fs.readFileSync(p,'utf8')
const sha=raw=>crypto.createHash('sha256').update(raw).digest('hex')
const archive=require('../../next59/free59.json')
const traces=require('../../next57/lives/traces.json')
const source=read('../../next57/lives/suite.js')
const prefix=source.slice(0,source.indexOf(" if(!child52)throw Error('6+ only')"))
const suite=prefix+`
 qaSchool60(tag,b,k,r,seed)
 return r
}
`+read('school-phase.js')+`
const fields='tag b k seed origin picks initialGoal grade answered questions exam examHits grant habits prep primaryGrades stars school abilities18 skill18 final18 gift flaw visits primaryVisits primaryBell bell marks social memories stages summer startMoney club field schoolAudit60 schoolTime60'.split(' ')
const rows=[]
for(const tag of Object.keys(qaPlans)){
 for(let b=0;b<bg.length;b++){
  const run=qaLife(tag,b,0)
  rows.push(Object.fromEntries(fields.filter(k=>Object.hasOwn(run,k)).map(k=>[k,run[k]])))
 }
}
return {rows,names:strong.map(s=>s[0]),flaws:weak.map(s=>s[0]),schools:schoolStages,tracks:[0,1,2].map(k=>short53[8][k]),clubNames:short53[4]}
`
const el={close(){},innerHTML:'',classList:{contains:()=>false}}
function simulate(version,schoolVariant60,schoolMiss60){
 const html=read(version===59?'../../next59/Kismet.html':'../Kismet.html')
 const raw=html.split('<script>')[1].split('</script>')[0].trimEnd()
 assert.ok(raw.endsWith('init()'))
 const code=raw.slice(0,-6).replace(/^const btn=.*$/m,"const btn=(t,f,c='btn',dis=false)=>qaCapture(t,f,dis,c)")
 assert.ok(code.includes("qaCapture(t,f,dis,c)"))
 const run=new Function('document','Math','setTimeout','clearTimeout','io',code+'\n'+suite)
 const data=run({getElementById:()=>el,addEventListener(){}},Object.create(Math),()=>1,()=>{},{args:['1','','','schoolActive'],scenario:'paired',traces,schoolVariant60,schoolMiss60})
 assert.equal(data.rows.length,333)
 assert.equal(new Set(data.rows.map(r=>r.tag+'-'+r.b)).size,333)
 return {...data,sha:sha(html)}
}
const old=simulate(59)
if(archive.sha!==old.sha)console.log('5.9 snapshot and archived run hashes differ, comparing every school field.')
for(const [i,r] of old.rows.entries()){
 for(const k of Object.keys(r))if(!['schoolTime60','schoolAudit60'].includes(k))assert.deepEqual(r[k],archive.rows[i][k],'5.9 replay '+i+' '+k)
}
const fresh=simulate(60)
for(const [i,r] of fresh.rows.entries()){
 const prior=old.rows[i]
 for(const k of 'tag b k seed origin picks initialGoal examHits habits stars abilities18 gift flaw visits primaryVisits primaryBell bell marks social memories summer club field'.split(' '))assert.deepEqual(r[k],prior[k],'6.0 identity '+i+' '+k)
 assert.deepEqual(r.stages.map(s=>s.questions),[8,24,32])
 assert.equal(r.exam,Math.min(500,r.grade+r.schoolAudit60.prepPoints+40*r.examHits))
 assert.equal(r.prep,prior.prep+r.habits[4])
}
const sensitivity={perfect:simulate(60,'perfect'),guess:simulate(60,'guess'),hard:simulate(60,'hard',.12)}
fs.writeFileSync('school-rows.json',JSON.stringify({old,fresh}))
console.log('Paired',old.rows.length,fresh.rows.length,'5.9 exact match')
const rounded=x=>Math.round(x*10000)/10000
const mean=(rows,f)=>rounded(rows.reduce((n,r)=>n+f(r),0)/rows.length)
const q=(values,p)=>rounded([...values].sort((a,b)=>a-b)[Math.floor((values.length-1)*p)])
const count=(rows,f)=>rows.filter(f).length
const oldRows=old.rows,newRows=fresh.rows
function traits(rows,key){
 const labels=key==='gift'?old.names:old.flaws
 return labels.map((name,index)=>{
  const n=count(rows,r=>r[key]===index)
  return {name,index,n,pct:rounded(n*100/rows.length)}
 })
}
function paired(f){
 const changes=newRows.map((r,i)=>f(r)-f(oldRows[i]))
 return {up:changes.filter(n=>n>0).length,same:changes.filter(n=>!n).length,down:changes.filter(n=>n<0).length,
  mean:mean(changes,n=>n),p10:q(changes,.1),median:q(changes,.5),p90:q(changes,.9)}
}
const timing=rows=>['fast','regular','slow'].map((pace,p)=>{
 const minutes=(r,k)=>r.schoolTime60[p][k]/60,sec=rows.map(r=>minutes(r,'school'))
 return {pace,...Object.fromEntries(['school','primary','middle','high'].map(k=>[k,mean(rows,r=>minutes(r,k))])),
         p10:q(sec,.1),median:q(sec,.5),p90:q(sec,.9)}
})
function details(rows){
 const countBy=f=>count(rows,f),avg=f=>mean(rows,f)
 const hunt=rows.map(r=>r.schoolAudit60.hunt)
 const won=hunt.reduce((s,x)=>s+x.won,0),taps=rows.reduce((s,r)=>s+r.stages[0].taps,0)
 const miss=hunt.reduce((s,x)=>s+x.miss,0)
 const hist=key=>traits(rows,key)
 return {n:rows.length,gifts:hist('gift'),flaws:hist('flaw'),
  academic:{questions:avg(r=>r.questions),hits:avg(r=>r.answered),grade:avg(r=>r.grade),grade100:countBy(r=>r.grade===100),
    entrance:avg(r=>r.exam),entranceHits:avg(r=>r.examHits),preparation:avg(r=>r.schoolAudit60.prepPoints),
    prep80:countBy(r=>r.schoolAudit60.prepPoints===80),full:countBy(r=>r.grant===8500),half:countBy(r=>r.grant===4250),any:countBy(r=>r.grant>0),
    none:countBy(r=>!r.grant),avgGrant:avg(r=>r.grant)},
  start:{knowledge:avg(r=>r.skill18),money:avg(r=>r.startMoney),mood:avg(r=>r.schoolAudit60.mood),moodCap:countBy(r=>r.school.mood===14),heart:avg(r=>r.schoolAudit60.heart),
    joy:avg(r=>r.schoolAudit60.joy),friend1:avg(r=>r.final18[0]),friend2:avg(r=>r.final18[1])},
  activities:{visits:avg(r=>r.visits),book:avg(r=>r.habits[4]),cafeteria:avg(r=>r.habits[3]),memory:avg(r=>r.bell||0),stars:avg(r=>r.stars),
    hintsOffered:rows.reduce((n,r)=>n+r.schoolAudit60.hint.shown,0),recovered:rows.reduce((n,r)=>n+r.schoolAudit60.hint.recovered,0),
    hunt:{won,attempts:rows.length*4,pct:rounded(100*won/rows.length/4),miss,taps}},
  minutes:timing(rows)}
}
const grouping=(field,labels)=>labels.map((label,j)=>{
 const rows=newRows.filter(r=>r[field]===j)
 return {label,n:rows.length,gifts:traits(rows,'gift'),flaws:traits(rows,'flaw')}
})
const summary={
 snapshots:{archive:archive.sha,old:old.sha,current:fresh.sha,phase:sha(read('school-phase.js')),priorSchoolFieldsMatched:333},
 old:details(oldRows),fresh:details(newRows),
 design:{origins:new Set(newRows.map(r=>r.b)).size,plans:new Set(newRows.map(r=>r.tag)).size,baseSeeds:new Set(newRows.map(r=>r.seed)).size,schoolPickLists:new Set(newRows.map(r=>String(r.picks))).size,activityPatterns:new Set(newRows.map(r=>String(r.habits))).size},
 // Arithmetic sensitivity only, no changes to the build or the age-18 states passed to the adult tests.
 formulaOnly:[15,16,17,18,19,20].map(units=>{
  const points=newRows.map(r=>Math.min(80,Math.round(80*r.prep/units)))
  const scores=newRows.map((r,i)=>r.grade+40*r.examHits+points[i])
  return {units,capped:points.filter(v=>v===80).length,entrance:mean(scores,x=>x),full:count(scores,x=>x>=430),any:count(scores,x=>x>=350)}
 }),
 paired:{gift:paired(r=>r.gift),flaw:paired(r=>r.flaw),grade:paired(r=>r.grade),entrance:paired(r=>r.exam),grant:paired(r=>r.grant),
  grantWinners:newRows.filter((r,i)=>r.grant>0&&!oldRows[i].grant).length,
  grantLosers:newRows.filter((r,i)=>!r.grant&&oldRows[i].grant>0).length,
  grantTransition:[0,4250,8500].map(a=>[0,4250,8500].map(b=>newRows.filter((r,i)=>r.grant===b&&oldRows[i].grant===a).length)),
  preparation:paired(r=>r.schoolAudit60.prepPoints),money:paired(r=>r.startMoney),knowledge:paired(r=>r.skill18),
  mood:paired(r=>r.schoolAudit60.mood),friend1:paired(r=>r.final18[0]),friend2:paired(r=>r.final18[1]),
  minutes:paired(r=>r.schoolTime60[1].school/60)},
 byTrack:grouping('field',fresh.tracks),byClub:grouping('club',fresh.clubNames),
 sensitivity:Object.fromEntries(Object.entries(sensitivity).map(([k,v])=>[k,details(v.rows)])),
 method:{
  paired:'The same 333 archived plans from 5.7, matched to the 5.9 free cohort. Retain all available visit choices, contacts, bell outcomes, memories, summer, goals and question IDs. 5.9 samples 32 of 80 stored responses and 6.0 samples 64 of 80.',
  hints:'Base case holds accuracy fixed when one wrong choice disappears. Sensitivity guess models 25% recovery of misses on those questions, assuming an old error was equally likely on either distractor and a second guess is random.',
  search:'In 5.9 all search boards were solved. In 6.0 3 misses stop a board. Per-tap error rates .055, .035, .045, .09 by mode, independently seeded without changing adult RNG. Perfect and .12 per-tap rate are sensitivity cases.',
  time:'Time estimates from 5.7 lives/stats.cjs excluding creation. Add 3 s per memory game to allow for the entire countdown. Per tap .85 / 1.8 / 3 s, multiplied by 1.15 / 1.10 / 1.00 / 1.35 by hunt rule. No real player telemetry.',
  progression:'6.0 cap at 100, lesson +12 points and 1 prep unit, book +18 points and 2 units. University score is average grade + up to 80 from prep + 40 per entrance hit. Scholarships at 350 and 430.'
 }}
fs.writeFileSync('school-summary.json',JSON.stringify(summary,null,2))
console.log(JSON.stringify({old:summary.old,fresh:summary.fresh,paired:summary.paired}))
console.log('variants',Object.entries(summary.sensitivity).map(([key,s])=>[key,s.academic.any,s.academic.full,s.start.mood,s.activities.hunt.pct,s.minutes[1].school]))
console.log('track',summary.byTrack.map(x=>[x.label,x.n,x.gifts.map(g=>g.n)]))
