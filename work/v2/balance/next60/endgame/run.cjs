// node run.cjs free|paid|fixed|noClaims|baseFree|basePaid [tag,tag,...]
// The optional subset is for smoke tests and is never persisted.
'use strict'
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict')
const {time59,time60}=require('./timing.cjs')
process.chdir(__dirname)
const [mode='free',subset='']=process.argv.slice(2)
assert.ok(['free','paid','fixed','noClaims','baseFree','basePaid'].includes(mode))
const old=mode.startsWith('base'),paid=mode.toLowerCase().endsWith('paid'),fixed=mode==='fixed'
const read=f=>fs.readFileSync(f,'utf8')
const src=read((old?'../../next59/':'../')+'Kismet.html')
const sha=crypto.createHash('sha256').update(src).digest('hex')
const raw=src.split('<script>')[1].split('</script>')[0].trimEnd()
assert.ok(raw.endsWith('init()')&&raw.includes(old?'v5.9.0':'v6.0.0'))
const code=raw.slice(0,-6).replace("Math.round(n).toLocaleString('tr-TR')","String(Math.round(n))")
 .replace(/^const btn=.*$/m,"const btn=(t,f,c='btn',dis=false)=>qaCapture(t,f,dis,c)")
assert.ok(code.includes('qaCapture(t,f,dis,c)'))
let suite=read('../../next57/lives/suite.js').split('io.fs.writeFileSync(')[0]
function sub(from,to){
 assert.ok(suite.includes(from),from);suite=suite.replaceAll(from,to)
}
function fragment(start,end,body){
 const a=suite.indexOf(start),b=suite.indexOf(end,a+1)
 assert.ok(a>=0&&b>a,start)
 suite=suite.slice(0,a)+body+'\n'+suite.slice(b)
}
// 5.9 policy: test eligibility against actual quotes, preserving the 60k founder reserve.
sub('next[2]','cafePrice59(cafeBranches.indexOf(next))')
sub('g.rank>=2&&!g.firm','g.rank>=minFirmRank59()&&!g.firm')
sub('g.money>=firmPrice(j)+60000','g.money>=launchPrice58(j)+60000')
sub('g.money>=firmPrice(f.id)*f.level*.35+60000','g.money>=scalePrice59(f)+60000')
sub('if(g.firm)r.startedFirm=g.turn','if(g.firm){r.startedFirm=g.turn;r.audit59.found??=g.turn}')
sub('let streak=0','r.audit59={catalog:{},shops:[],hired:{}}\n let streak=0')
sub('if(g.turn>=340)','qaProbe59(r)\n  if(g.turn>=340)')
sub('if(g.job===j){qaRun.start','if(g.job===j){qaRun.audit59.hired[j]??=g.turn;qaRun.start')
sub('if(hasCafes())r.peakShops=', 'if(hasCafes()){const count=g.cafes.filter(Boolean).length;for(let i=0;i<count;i++)r.audit59.shops[i]??=g.turn}\n  if(hasCafes())r.peakShops=')
sub(' console.log(tag,',' if(false)console.log(tag,')
if(!old){
 fragment("if(!child52)throw Error('6+ only')",'Object.assign(r,{loan:0','const style=io.scenario;qaSchool60(tag,b,k,r,seed)\n qaInit60(r)')
 fragment("function qaFamily(){","function qaBuy(",read('adult.js'))
 fragment('function qaScore(n){','coffee=()=>qaScore(0)','')
 // Keep all game save side effects. Only skip actual filesystem/browser persistence.
 sub('modal=save=mapChips=tone','modal=writeLife=mapChips=tone')
 sub("if(g.mood<44)qaPick(()=>meet(1),'Birlikte vakit geçir')","if(g.mood<44)qaOuting60(1,false)")
 sub('a[v]++;g.points--;checkGoal();commit()','qaSpendPoint60(v)')
 sub('if(policy!==\'base\')qaFinances(p)','qaClaim60(r)\n   if(policy!==\'base\')qaFinances(p)')
 if(mode==='noClaims')sub('qaClaim60(r)\n   if(policy','if(policy')
 sub('const j=g.job,t=g.turn\n  advance()','const j=g.job,t=g.turn,partner=g.partner\n  qaBefore60(r)\n  advance()\n  qaAfter60(r,partner)')
 sub('r.completed=(g.chapters57','qaFinish60(r)\n r.completed=(g.chapters57')
}
const helpers=read('school-phase.js')+'\n'+[
 'bag58.owned=io.owned.slice()',
 'function qaProbe59(r){',
 ' if(![0,16,28,48].includes(g.turn))return',
 ' const eligible=jobs.map((q,j)=>j).filter(j=>available(j))',
 ' r.audit59.catalog[age()]={all:eligible.length,degree:eligible.filter(j=>jobs[j].req==="degree").length}',
 '}'
].join('\n')
const el={close(){},querySelector(){return this},offsetLeft:0,clientWidth:300,scrollTop:0,classList:{contains(){return false}},innerHTML:''}
const run=new Function('document','Math','setTimeout','clearTimeout','io',code+'\n'+helpers+'\n'+suite+'\nreturn {rows:qaData,plans:qaPlans,jobs:jobs.map(q=>({name:q.titles[0],degree:q.req==="degree"}))}')
const begin=Date.now(),owned=paid?['coach','invest']:[]
const result=run({getElementById:()=>el,addEventListener(){}},Object.create(Math),()=>1,()=>{},{
  owned,fixed,traces:require('../../next57/lives/traces.json'),scenario:'paired',args:['1',subset,'','schoolActive']
})
assert.equal(result.rows.length,subset?subset.split(',').length*9:333)
const archive=require('../../next59/'+(paid?'paid':'free')+'59.json')
const changes=[]
for(const r of result.rows){
 const a=archive.rows.find(row=>row.tag===r.tag&&row.b===r.b)
 for(const k of ['seed','tag','k','b','initialGoal','picks','memories','summer','stars'])assert.deepEqual(r[k],a[k],r.tag+'-'+r.b+' '+k)
 assert.ok(r.dead&&r.turn>0&&r.turn<=340)
 assert.equal(r.audit59.shops.length,r.peakShops||0)
 assert.equal(Math.min(...Object.values(r.audit59.hired),Infinity),r.start??Infinity)
 if(old){
  // The original ad-hoc investment transaction probes are unavailable here.
  // Compare every game outcome plus all newly sampled 5.9 milestones directly.
  for(const [key,value] of Object.entries(r.audit59))assert.deepEqual(value,a.audit59[key])
  const keys=[...new Set([...Object.keys(a),...Object.keys(r)])].filter(k=>k!=='audit59'&&JSON.stringify(r[k])!==JSON.stringify(a[k]))
  if(keys.length)changes.push([r.tag,r.b,keys])
  r.time59=time59(r)
 }else{
  assert.ok(r.audit60.grants.length<=r.audit60.badges.length)
  if(mode==='noClaims')assert.equal(r.audit60.grants.length,0)
  assert.ok(r.audit60.play.reduce((n,t)=>n+t.rounds,0)===r.games)
  assert.ok(r.audit60.play.reduce((n,t)=>n+t.wins,0)===r.wins)
  r.time60=time60(r)
  assert.ok(r.time60.every(t=>Number.isFinite(t.total)&&t.total>0))
 }
}
const file=(old?(paid?'paid59':'free59'):mode+'60')+'.json'
if(!subset)fs.writeFileSync(file,JSON.stringify({sha,version:old?'59':'60',variant:mode,owned,changes,...result}))
console.log(file,subset||'all',result.rows.length,'elapsed',Math.round((Date.now()-begin)/1000),'hash',sha.slice(0,12),'legacy diffs',changes.length,changes[0]||'')
