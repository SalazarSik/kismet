// node run.cjs free|paid|fixed|noClaims|effort|neglect|rentRetry|cheat|deny|housing|roomIdle|travel [tag,tag,...]
// The optional subset is for smoke tests and is never persisted.
'use strict'
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict')
const {time62}=require('./timing.cjs')
process.chdir(__dirname)
const [mode='free',subset='']=process.argv.slice(2)
assert.ok(['free','paid','fixed','noClaims','effort','neglect','rentRetry','cheat','deny','housing','roomIdle','travel'].includes(mode))
const paid=mode==='paid',fixed=mode==='fixed',effort=mode==='effort',neglect=mode==='neglect'
const rentRetry=mode==='rentRetry',deny=mode==='deny',cheat=mode==='cheat'||deny
const roomIdle=mode==='roomIdle',housing=mode==='housing'||roomIdle
const explore=mode==='travel',stress=effort||neglect||rentRetry||cheat||housing||explore
const archive=require('../../next61/endgame/'+(stress?'free':mode)+'61.json')
const tags=subset||(stress?Object.keys(archive.plans).filter(t=>archive.plans[t].family).join(','):'')
const read=f=>fs.readFileSync(f,'utf8')
const src=read('../Kismet.html')
const sha=crypto.createHash('sha256').update(src).digest('hex')
const raw=src.split('<script>')[1].split('</script>')[0].trimEnd()
assert.ok(raw.endsWith('init()')&&raw.includes('v6.2.0'))
const code=raw.slice(0,-6).replace("Math.round(n).toLocaleString('tr-TR')","String(Math.round(n))")
 .replace(".toLocaleString('tr-TR',{maximumFractionDigits:2})",".toString()")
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
{
 fragment("if(!child52)throw Error('6+ only')",'Object.assign(r,{loan:0','const style=io.scenario;qaSchool60(tag,b,k,r,seed)\n qaInit62(r)')
 fragment("function qaFamily(){","function qaActivities(",read('adult.js')+'\n'+read('housing.js')+'\n'+read('couple.js'))
 fragment('function qaScore(n){','coffee=()=>qaScore(0)','')
 fragment('function qaPick(open,text)','function qaSeed(n)','')
 fragment('function qaCare(){','function qaStudy(){','')
 fragment('function qaTravel(d){','function qaStart(j)',read('movement.js'))
 sub('qaCapture(t,f,!!lock,\'choice\')','qaCapture(t,f,lock,\'choice\')')
 sub('amenities[g.here].includes(1)','g.here===4')
 sub("qaTravel(4)","qaTravel(4,'campus')")
 sub('if(qaTravel(d)){',"if(qaTravel(d,'work')){")
 sub('qaTravel(leg[0])',"qaTravel(leg[0],'project')")
 sub("qaPick(shiftOptions,'Vardiyayı tamamla')","qaPick(jobDesk,'Vardiyayı tamamla')")
 sub("qaPick(cafe,'Ek vardiya al')","qaPick(jobDesk,'Ek vardiya al')")
 sub('if(p.dark){',"if(p.dark&&qaTravel(11,'dark')){")
 sub('const b=qaList(underworld)',"const b=qaMapList62(underworld,'Şüpheli işler')")
 sub('const m=g.money;b.f();qaRun.darkCash','const m=g.money;qaPerformed62(b.t);b.f();qaRun.darkCash')
 sub("gamePage(1,'')","qaGame62(1,false)")
 sub("if(p.rate&&!once('game'+n)&&!gameLock(n)&&!need(playCost(n)))gamePage(n,'')","if(p.rate)qaGame62(n,true)")
 // Keep all game save side effects. Only skip actual filesystem/browser persistence.
 sub('modal=save=mapChips=tone','modal=writeLife=mapChips=tone')
 sub('if(p.chat&&g.married&&g.talkUntil<=g.turn)','if(!qaNeglect62()&&p.chat&&g.married&&g.talkUntil<=g.turn)')
 sub('const title=eventInfo().title','const scene=eventInfo(),title=scene.title')
 sub('qaRun.decisions++;list[k].f()','qaRun.decisions++;qaEvent62(scene,list,k)')
 sub('if(p.family)qaFamily()','if(p.family){qaFamily();qaInfidelity62()}')
 sub('if(!p.noCare)qaCare()','if(!p.noCare)qaCare()\n if(io.explore)qaExplore62()')
 sub('r.daily=(r.daily||0)+monthlyPlan().daily','qaBudget62(r,monthlyPlan())')
 sub('if(p.rent&&g.house===0&&qaRun.rent==null){qaBuy(2,p.rent-1);if(g.house===2)qaRun.rent=g.turn}','qaLease62(p)')
 sub('a[v]++;g.points--;checkGoal();commit()','qaSpendPoint60(v)')
 sub('if(policy!==\'base\')qaFinances(p)','qaClaim60(r)\n   if(policy!==\'base\')qaFinances(p)')
 if(mode==='noClaims')sub('qaClaim60(r)\n   if(policy','if(policy')
 sub('const j=g.job,t=g.turn\n  advance()','const j=g.job,t=g.turn\n  qaBefore62(r)\n  advance()\n  qaAfter62(r)')
 sub('r.completed=(g.chapters57','qaFinish62(r)\n r.completed=(g.chapters57')
}
const helpers=read('../../next60/endgame/school-phase.js')+'\n'+[
 'bag58.owned=io.owned.slice()',
 'function qaProbe59(r){',
 ' if(![0,16,28,48].includes(g.turn))return',
 ' const eligible=jobs.map((q,j)=>j).filter(j=>available(j))',
 ' r.audit59.catalog[age()]={all:eligible.length,degree:eligible.filter(j=>jobs[j].req==="degree").length}',
 '}'
].join('\n')
const el={close(){},querySelector(){return this},offsetLeft:0,clientWidth:300,scrollTop:0,classList:{contains(){return false}},innerHTML:''}
const run=new Function('document','Math','setTimeout','clearTimeout','io',code+'\n'+helpers+'\n'+suite+'\nreturn {rows:qaData,plans:qaPlans,areas:city.map((_,j)=>town(j)),jobs:jobs.map(q=>({name:q.titles[0],degree:q.req==="degree"}))}')
const begin=Date.now(),owned=paid?['coach','invest']:[]
const result=run({getElementById:()=>el,addEventListener(){}},Object.create(Math),()=>1,()=>{},{
  owned,fixed,effort,neglect,rentRetry,cheat,deny,housing,roomIdle,explore,traces:require('../../next57/lives/traces.json'),scenario:'paired',args:['1',tags,'','schoolActive']
})
assert.equal(result.rows.length,subset?subset.split(',').length*9:stress?36:333)
assert.deepEqual(result.plans,archive.plans)
for(const r of result.rows){
 const a=archive.rows.find(row=>row.tag===r.tag&&row.b===r.b)
 for(const k of 'seed tag k b initialGoal picks memories summer stars habits visits examHits primaryGrades stages schoolTime60'.split(' ')){
  assert.deepEqual(r[k],a[k],r.tag+'-'+r.b+' '+k)
 }
 assert.ok(r.dead&&r.turn>0&&r.turn<=340)
 assert.equal(r.schoolAudit60.prepPoints,Math.min(80,Math.round(r.prep*80/18)))
 assert.equal(r.audit59.shops.length,r.peakShops||0)
 assert.equal(Math.min(...Object.values(r.audit59.hired),Infinity),r.start??Infinity)
 const x=r.audit62
 assert.ok(x.grants.length<=x.badges.length)
 if(mode==='noClaims')assert.equal(x.grants.length,0)
 assert.equal(x.play.reduce((n,t)=>n+t.rounds,0),r.games)
 assert.equal(x.play.reduce((n,t)=>n+t.wins,0),r.wins)
 assert.equal(x.dates+x.dateRejects,x.dateAttempts)
 assert.equal(x.confessions,x.confessionRejects+x.relationships)
 assert.equal(x.marriageRejects+x.accepted,x.proposals)
 assert.ok(x.longestCouple<=x.coupleTurns&&x.longestMarriage<=x.marriageTurns)
 assert.ok(x.marriageTurns<=x.coupleTurns)
 r.time62=time62(r)
 assert.ok(r.time62.every(t=>Number.isFinite(t.total)&&t.total>0))
}
const file=mode+'62.json'
if(!subset)fs.writeFileSync(file,JSON.stringify({sha,version:'62',variant:mode,owned,...result}))
console.log(file,subset||'all',result.rows.length,'elapsed',Math.round((Date.now()-begin)/1000),'hash',sha.slice(0,12))
