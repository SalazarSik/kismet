// Usage: node sim60.cjs season | month | ledger | tuned
// All switches are applied in memory to the same local 5.9 snapshot.
'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto')
process.chdir(__dirname)
const mode=process.argv[2]||'season'
assert.ok(['season','month','ledger','tuned'].includes(mode))
const html=fs.readFileSync('../next59/Kismet.html','utf8')
const sha=crypto.createHash('sha256').update(html).digest('hex')
const read=file=>fs.readFileSync(file,'utf8')
const suite0=read('../next57/lives/suite.js')
const raw=html.split('<script>')[1].split('</script>')[0].trimEnd()
assert.ok(raw.endsWith('init()')&&raw.includes('v5.9.0'))
const monthly=mode==='month'||mode==='tuned'
const tuned=mode==='tuned'
let code=raw.slice(0,-6).replace("Math.round(n).toLocaleString('tr-TR')","String(Math.round(n))")
 .replace(/^const btn=.*$/m,"const btn=(t,f,c='btn',dis=false)=>qaCapture(t,f,dis,c)")
function change(from,to){
 assert.ok(code.includes(from),'missing source: '+from)
 code=code.replaceAll(from,to)
}
if(monthly){
 // Only convert calendar, salary and recurring expense settlement, loan tenor,
 // income averaging and the transit pass. Leave activity clocks untouched.
 change('const age=()=>18+Math.floor(g.turn/4)','const age=()=>18+Math.floor(g.turn/12)')
 change('2026+Math.floor((calendarOffset59(s)+turn)/4)','2026+Math.floor((calendarOffset59(s)+Math.floor(turn/3))/4)')
 change('return (calendarOffset59(s)+turn)%4','return (calendarOffset59(s)+Math.floor(turn/3))%4')
 change('margin*3-firm.cost','margin-firm.cost')
 change('const out=base*3+firm.cost','const out=base+firm.cost')
 change("cashReward(3*(items['Mutfak","cashReward((items['Mutfak")
 change('cash:earned*3-out','cash:earned-out')
 change('g.term=months/3','g.term=months')
 change('g.term*3','g.term')
 change('3*g.term*g.installment','g.term*g.installment')
 change('-3*g.installment','-g.installment')
 change('plan.earned*3,plan.out','plan.earned,plan.out')
 change('g.history.slice(0,8)','g.history.slice(0,24)')
 change('g.history.slice(0,4)','g.history.slice(0,12)')
 change('/(rows.length*3)','/rows.length')
 const start=code.indexOf('function passCenter('),end=code.indexOf('const stations=',start)
 assert.ok(start>0&&end>start)
 code=code.slice(0,start)+code.slice(start,end).replaceAll('price*3','price').replace('Mevsimlik abonman','Aylık abonman')+code.slice(end)
}
if(tuned)code=require('./tune60.cjs')(code)
const scope=['cafe','extraCare','shift','safe','study','both','weak','expert']
if(mode==='ledger'){
 // Backward-compatible settlement. Shift and choices at the start cover three months.
 // Payroll, expenses, instalment and straight-line firm accrual each month. Cashbacks,
 // restructurings, advance fares, card and all consequences settle in the last month.
 change('adjust({money:cash,energy:recovery()','qaLedger60(plan,{energy:recovery()')
}
const probes=read('cohort60.js')
let suite=suite0.split('io.fs.writeFileSync(')[0]
 .replaceAll('next[2]', 'cafePrice59(cafeBranches.indexOf(next))')
 .replace('g.rank>=2&&!g.firm','g.rank>=minFirmRank59()&&!g.firm')
 .replace('g.money>=firmPrice(f.id)*f.level*.35+60000','g.money>=scalePrice59(f)+60000')
 .replace('g.money>=firmPrice(j)+60000','g.money>=launchPrice58(j)+60000')
 .replace('if(g.firm)r.startedFirm=g.turn','if(g.firm)r.startedFirm??=g.turn')
 .replace('let streak=0','qaInit60(r);let streak=0')
 .replace('while(!g.dead){','while(!g.dead&&g.turn<io.turns){')
 .replace('  const j=g.job,t=g.turn','  qaStep60(r)\n  const j=g.job,t=g.turn')
 .replace(' console.log(tag,',' if(false)console.log(tag,')
 .replace('if(!valid(g)||!g.dead||g.turn<1||g.turn>340)',"if(!valid(g)||(!g.dead&&age()!==30)||g.turn<1||g.turn>io.turns)")
 .replace('return Object.assign(r,{bankrupt:',"qaEnd60(r);return Object.assign(r,{bankrupt:")
 .replace('g.turn<(p.controlled?36:12)','g.turn<(p.controlled?36:io.years*3)')
if(tuned)suite=suite.replace('function qaStudy(){','function qaStudy(){if(g.turn%3)return')
const el={close(){},classList:{contains(){return false}},innerHTML:''}
const run=new Function('document','Math','setTimeout','clearTimeout','io',code+'\n'+probes+'\n'+suite+'\nreturn {rows:qaData,plans:qaPlans,transit:fareDemo60}')
const years=monthly?12:4,turns=years*12
const begin=Date.now()
const result=run({getElementById:()=>el,addEventListener(){}},Object.create(Math),()=>1,()=>{},{
  mode,turns,years,traces:require('../next57/lives/traces.json'),scenario:'paired',args:['1',tuned?scope.join(','):'','','schoolActive']
})
assert.equal(result.rows.length,tuned?scope.length*9:333)
const archive=require('../next59/free59.json')
for(const [i,r] of result.rows.entries()){
 const a=tuned?archive.rows.find(a=>a.tag===r.tag&&a.b===r.b):archive.rows[i]
 for(const key of ['seed','tag','k','b','initialGoal','picks','habits','stars','strong','weak','exam','grade','skill18','abilities18','startMoney','stages'])assert.deepEqual(r[key],a[key])
 assert.ok(r.turn===turns||r.dead)
 assert.ok(Number.isSafeInteger(r.wealth))
 if(!monthly&&a.turn>48){
  for(const key of ['m30','l30','h30','net30','shifts30','blocks30','resets30','fired30']){
   const actual=({m30:r.money,l30:r.level,h30:r.heart,net30:r.money-r.liability})[key]??r[key]
   assert.equal(actual,a[key],r.tag+'-'+r.b+' '+key)
  }
 }
}
const rows=result.rows.map(r=>Object.fromEntries(('tag b seed origin turn dead life startMoney start firstStep rank1 rank2 rank3 topRank tech degree enrolled startedFirm peakShops applications decisions trips actions games gameSecs wins shifts employed negative resets fares low energy extra fired wealth liability money heart level bankruptcy bankrupt closed snapshots60'.split(' ')).filter(k=>r[k]!=null).map(k=>[k,r[k]])))
fs.writeFileSync(mode+'60.json',JSON.stringify({sha,mode,years,turns,plans:result.plans,transit:result.transit,rows}))
console.log(mode,rows.length,rows.filter(r=>r.dead).length,'deaths',rows.reduce((n,r)=>n+r.wealth,0)/rows.length,'assets',Math.round((Date.now()-begin)/1000)+'s',sha.slice(0,12))
