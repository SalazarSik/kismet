// Compare two immutable snapshots with the same archived decisions & 64 individual answer results.
// Run after building next61/Kismet.html. No output is written to the previous test directories.
'use strict'
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict')
process.chdir(__dirname)
const read=p=>fs.readFileSync(p,'utf8'),sha=s=>crypto.createHash('sha256').update(s).digest('hex')
const traces=require('../next57/lives/traces.json')
const source=read('../next57/lives/suite.js'),phase=read('../next60/endgame/school-phase.js')
const end=source.indexOf(" if(!child52)throw Error('6+ only')")
assert.ok(end>0)
const fields='tag b k seed origin picks initialGoal grade answered questions exam examHits grant habits prep primaryGrades stars school abilities18 skill18 final18 gift flaw visits primaryVisits primaryBell bell marks social memories stages summer startMoney club field schoolAudit60 schoolTime60'.split(' ')
const suite=source.slice(0,end)+'\n qaSchool60(tag,b,k,r,seed)\n return r\n}\n'+phase+`
const rows=[]
for(const tag of Object.keys(qaPlans))for(let b=0;b<bg.length;b++){
 const r=qaLife(tag,b,0)
 rows.push(Object.fromEntries(io.fields.map(k=>[k,r[k]])))
}
if(io.current)io.probe({restore53,prep55,prepLabel61,grant53,visit53,campusState,schoolGuide60})
return {rows,names:strong.map(t=>t[0]),flaws:weak.map(t=>t[0]),schools:schoolStages,tracks:short53[8],clubNames:short53[4]}
`

function probe({restore53,prep55,prepLabel61,grant53,visit53,campusState,schoolGuide60}){
 const reload=c=>restore53({campus:JSON.parse(JSON.stringify(c))},11)
 const oldPoints=n=>Math.min(80,Math.round(80*n/15))
 const newPoints=n=>Math.min(80,Math.round(80*n/18))
 for(let prep=0;prep<=40;prep++){
  const fresh=reload({...restore53({},0),prep})
  assert.equal(prep55(fresh),newPoints(prep))
  assert.equal(prep55(reload(fresh)),newPoints(prep))
  // Legacy saves preserve fractional study credit without stacking it on repeated loads.
  const legacy=reload({prep,score:430,exam:true,page:'marks'})
  assert.equal(prep55(legacy),oldPoints(prep))
  assert.equal(prep55(reload(legacy)),oldPoints(prep))
  assert.equal(grant53(reload(legacy)),8500)
  if(prep<15){
   legacy.prep+=2
   assert.equal(prep55(reload(legacy)),Math.min(80,Math.round(prep*80/15+2*80/18)))
  }
 }
 const b={picks:[0,1,0,1,0],bells:[],result:false,played:null}
 const c=campusState(b)
 assert.ok(visit53(b,'book'))
 assert.equal(c.prep,2)
 assert.equal(prep55(c),9)
 assert.ok(visit53(b,'lesson'))
 assert.equal(c.prep,3)
 assert.equal(prep55(c),13)
 assert.equal(prepLabel61(c),'3/18 çalışma')
 assert.match(schoolGuide60(b),/3\/18 çalışma/)
 assert.deepEqual([349,350,429,430].map(score=>grant53({score})),[0,4250,4250,8500])
}
function simulate(current){
 const html=read(current?'Kismet.html':'../next60/Kismet.html')
 const raw=html.split('<script>')[1].split('</script>')[0].trimEnd()
 assert.ok(raw.endsWith('init()'))
 const code=raw.slice(0,-6).replace(/^const btn=.*$/m,"const btn=(t,f,c='btn',dis=false)=>qaCapture(t,f,dis,c)")
 assert.ok(code.includes('qaCapture(t,f,dis,c)'))
 const el={close(){},innerHTML:'',classList:{contains:()=>false}}
 const run=new Function('document','Math','setTimeout','clearTimeout','io',code+'\n'+suite)
 const io={args:['1','','','schoolActive'],scenario:'paired',traces,fields,current,probe}
 const data=run({getElementById:()=>el,addEventListener(){}},Object.create(Math),()=>1,()=>{},io)
 assert.equal(data.rows.length,333)
 assert.equal(new Set(data.rows.map(r=>r.tag+'-'+r.b)).size,333)
 return {...data,sha:sha(html)}
}
const old=simulate(false),fresh=simulate(true)
const archive='../next60/endgame/school-rows.json'
if(fs.existsSync(archive))assert.deepEqual(old,require(archive).fresh)
const oldRows=old.rows,newRows=fresh.rows
for(const [i,r] of newRows.entries()){
 const before=oldRows[i]
 for(const k of fields)if(!['grant','exam','schoolAudit60','startMoney','school'].includes(k)){
  assert.deepEqual(r[k],before[k],k+' '+i)
 }
 const {prepPoints:oldPoints,...oldAudit}=before.schoolAudit60
 const {prepPoints,...audit}=r.schoolAudit60
 assert.deepEqual(audit,oldAudit)
 assert.equal(oldPoints,Math.min(80,Math.round(r.prep*80/15)))
 assert.equal(prepPoints,Math.min(80,Math.round(r.prep*80/18)))
 assert.equal(r.exam,Math.min(500,r.grade+prepPoints+40*r.examHits))
 assert.equal(r.grant,r.exam>=430?8500:r.exam>=350?4250:0)
 assert.ok(r.grant<=before.grant)
 const {money:oldCash,...prior}=before.school,{money,...now}=r.school
 assert.deepEqual(prior,now)
 assert.ok(money===oldCash||money-oldCash===r.grant-before.grant)
 assert.equal(r.startMoney-before.startMoney,money-oldCash)
}

const rounded=x=>Math.round(x*10000)/10000
const count=(a,f)=>a.filter(f).length,mean=(a,f)=>rounded(a.reduce((n,r)=>n+f(r),0)/a.length)
function paired(f){
 const delta=newRows.map((r,i)=>f(r)-f(oldRows[i]))
 return {mean:mean(delta,x=>x),up:count(delta,x=>x>0),down:count(delta,x=>x<0),same:count(delta,x=>x===0)}
}
function traits(rows,k){
 const labels=k==='gift'?old.names:old.flaws
 return labels.map((name,index)=>{
  const n=count(rows,r=>r[k]===index)
  return {name,index,n,pct:rounded(n*100/rows.length)}
 })
}
function group(field,labels){
 return labels.map((label,i)=>{
  const rows=newRows.filter(r=>r[field]===i)
  return {label,n:rows.length,gifts:traits(rows,'gift'),flaws:traits(rows,'flaw')}
 })
}
function details(rows){
 const n=f=>count(rows,f),avg=f=>mean(rows,f)
 return {n:rows.length,gifts:traits(rows,'gift'),flaws:traits(rows,'flaw'),
  academic:{questions:avg(r=>r.questions),hits:avg(r=>r.answered),grade:avg(r=>r.grade),grade100:n(r=>r.grade===100),
   entrance:avg(r=>r.exam),entranceHits:avg(r=>r.examHits),preparation:avg(r=>r.schoolAudit60.prepPoints),
   prep80:n(r=>r.schoolAudit60.prepPoints===80),full:n(r=>r.grant===8500),half:n(r=>r.grant===4250),
   any:n(r=>r.grant>0),none:n(r=>!r.grant),avgGrant:avg(r=>r.grant)},
  start:{knowledge:avg(r=>r.skill18),money:avg(r=>r.startMoney),mood:avg(r=>r.schoolAudit60.mood),
   moodCap:n(r=>r.school.mood===14),heart:avg(r=>r.schoolAudit60.heart),joy:avg(r=>r.schoolAudit60.joy),
   friend1:avg(r=>r.final18[0]),friend2:avg(r=>r.final18[1])},
  minutes:['fast','regular','slow'].map((pace,p)=>({pace,...Object.fromEntries(['primary','middle','high','school'].map(k=>[k,avg(r=>r.schoolTime60[p][k]/60)]))}))}
}
const grants=[0,4250,8500]
const summary={
 snapshots:{old:old.sha,current:fresh.sha,phase:sha(phase),priorSchoolFieldsMatched:333},
 old:details(oldRows),fresh:details(newRows),
 paired:{gift:paired(r=>r.gift),flaw:paired(r=>r.flaw),grade:paired(r=>r.grade),entrance:paired(r=>r.exam),grant:paired(r=>r.grant),
  grantTransition:grants.map(a=>grants.map(b=>newRows.filter((r,i)=>r.grant===b&&oldRows[i].grant===a).length)),
  preparation:paired(r=>r.schoolAudit60.prepPoints),money:paired(r=>r.startMoney),minutes:paired(r=>r.schoolTime60[1].school/60)},
 byTrack:group('field',fresh.tracks),byClub:group('club',fresh.clubNames)
}
fs.writeFileSync('school-rows.json',JSON.stringify({old,fresh}))
fs.writeFileSync('school-summary.json',JSON.stringify(summary,null,2))
console.log(JSON.stringify({old:summary.old.academic,fresh:summary.fresh.academic,paired:summary.paired}))
