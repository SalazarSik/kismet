// Run after all endgame modes (and, optionally, node ../school-pairs.cjs).
'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto')
const {time61}=require('./timing.cjs')
process.chdir(__dirname)
const sha=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')
const hashes={60:sha('../../next60/Kismet.html'),61:sha('../Kismet.html')}
const school=fs.existsSync('../school-rows.json')?require('../school-rows.json').fresh.rows:null
const key=r=>r.tag+'-'+r.b
const modes=['free','paid','fixed','noClaims','effort','neglect']
if(fs.existsSync('rentRetry61.json'))modes.push('rentRetry')
const sets={}
const round=v=>Number(v.toFixed(2))
const sum=(a,f)=>a.reduce((t,r)=>t+f(r),0)
const mean=(a,f)=>a.length?round(sum(a,f)/a.length):null
const count=(a,f)=>a.filter(f).length
const rate=(a,b)=>b?round(100*a/b):null
const med=(a,f)=>{const v=a.map(f).filter(n=>n!=null).sort((x,y)=>x-y);return v.length?round((v[v.length>>1]+v[(v.length-1)>>1])/2):null}
const audit=r=>r.audit61||r.audit60
const normal=r=>(r.time61||r.time60)[1]
const first=(r,field)=>Math.min(...audit(r).play.map(t=>t[field]??Infinity))
const counts=items=>items.reduce((o,k)=>(o[k]=(o[k]||0)+1,o),{})
function milestone(rows,key){
 const eligible=rows.filter(r=>Number.isFinite(first(r,key)))
 return {n:eligible.length,medianAge:med(eligible,r=>18+Math.floor(first(r,key)/4)),medianSeason:med(eligible,r=>first(r,key)),
         meanAge:mean(eligible,r=>18+first(r,key)/4)}
}
function metrics(rows){
 const users=rows.filter(r=>r.games>0),founders=rows.filter(r=>r.audit59.found!=null),a=rows.map(audit)
 const degree=rows.filter(r=>r.degree!=null)
 return {
  n:rows.length,dead:count(rows,r=>r.dead),healthDeath:count(rows,r=>r.healthDeath),
  meanLife:mean(rows,r=>18+r.turn/4),medianLife:med(rows,r=>r.life),meanWealth:mean(rows,r=>r.wealth),medianWealth:med(rows,r=>r.wealth),
  at30:mean(rows.filter(r=>r.wealth30!=null),r=>r.wealth30),villa:count(rows,r=>r.villa!=null),
  top:count(rows,r=>r.rank3!=null),degree:degree.length,founders:founders.length,failed:count(rows,r=>r.bankrupt>0),
  resets:count(rows,r=>r.resets>0),goals:count(rows,r=>r.endGoal),weak:counts(rows.map(r=>r.weak)),strong:counts(rows.map(r=>r.strong)),
  minutes:mean(rows,r=>normal(r).total),medianMinutes:med(rows,r=>normal(r).total),adultMinutes:mean(rows,r=>normal(r).adult),
  gamesMinutes:mean(rows,r=>normal(r).gameSeconds/60),schoolMinutes:mean(rows,r=>normal(r).school),
  meanActions:mean(rows,r=>r.actions||0),meanDecisions:mean(rows,r=>r.decisions),
  players:users.length,rounds:sum(users,r=>r.games),wins:sum(users,r=>r.wins),successPct:rate(sum(users,r=>r.wins),sum(users,r=>r.games)),
  mastery:milestone(users,'masterAt'),legend:milestone(users,'legendAt'),
  meanPlayerBonus:mean(users,r=>audit(r).bonusCash),meanPlayerXP:mean(users,r=>audit(r).bonusXP),
  meanBadges:mean(a,x=>x.badges.length),meanGrants:mean(a,x=>x.grants.length),meanAward:mean(a,x=>x.awardCash),
  relief:sum(a,x=>x.relief)
 }
}
function family(rows,mode){
 const a=rows.map(audit),newer=!!rows[0].audit61
 const stats={n:a.length,partners:count(a,x=>x.partnerAt!=null),married:count(a,x=>x.marriedAt!=null),children:count(rows,r=>r.child!=null),
  stillPartners:count(a,x=>x.finalPartner),stillMarried:count(a,x=>x.finalMarried),jointComplete:count(a,x=>x.plans>=4),
  terminations:sum(a,x=>x.losses),proposals:sum(a,x=>x.proposals),accepted:sum(a,x=>x.accepted),dates:sum(a,x=>x.dates),
  medianPartnerTurn:med(a,x=>x.partnerAt),medianMarriageTurn:med(a,x=>x.marriedAt),meanMinutes:mean(rows,r=>normal(r).total)}
 if(!newer)return stats
 return {...stats,targets:counts(a.map(x=>x.profile.label)),firstChance:count(a,x=>x.partnerAt===2),finalFriends:count(a,x=>x.finalFriends),
  attempts:sum(a,x=>x.dateAttempts),preferredDates:sum(a,x=>x.preferred),dateRejects:sum(a,x=>x.dateRejects),
  peopleDateRejection:count(a,x=>x.dateRejects),confessions:sum(a,x=>x.confessions),confessionRejects:sum(a,x=>x.confessionRejects),
  rejectionTypes:counts(a.flatMap(x=>x.romance.filter(v=>['later','dateNo','friends'].includes(v.reason)).map(v=>v.reason))),
  blockedBeforePartner:count(a,x=>x.finalFriends&&x.partnerAt==null),permittedReconcile:sum(a,x=>x.reconcileEligible),
  reconciliation:sum(a,x=>x.reconciled),everTense:count(a,x=>x.peakTension>=2),divorces:sum(a,x=>x.divorces||0),
  fiveYears:count(a,x=>x.longestMarriage>=20),quarterCentury:count(a,x=>x.longestMarriage>=100)}
}
const output={hashes,independentSchoolCheck:!!school,sets:{},family:{},paired:{}}
for(const mode of modes){
 const stress=['effort','neglect','rentRetry'].includes(mode),base=stress?'free':mode
 const prior=require('../../next60/endgame/'+base+'60.json')
 const current=require('./'+mode+'61.json')
 const {rows,plans}=current
 assert.equal(prior.sha,hashes[60]);assert.equal(current.sha,hashes[61])
 assert.deepEqual(current.owned,prior.owned)
 assert.deepEqual(plans,prior.plans)
 const old=prior.rows.filter(r=>!stress||plans[r.tag].family)
 assert.equal(rows.length,stress?36:333)
 assert.deepEqual(old.map(key),rows.map(key))
 assert.equal(new Set(rows.map(key)).size,rows.length)
 for(const [i,r] of rows.entries()){
  const o=old[i],a=r.audit61
  const id=key(r)
  for(const k of 'tag b k seed picks memories stars initialGoal summer grade answered questions habits prep primaryGrades visits social schoolTime60'.split(' ')){
   assert.deepEqual(r[k],o[k],id+' '+k)
  }
  if(school)for(const [k,v] of Object.entries(school.find(x=>key(x)===id)))assert.deepEqual(r[k],v,id+' '+k)
  assert.ok(r.dead&&r.life===18+Math.floor(r.turn/4)&&r.turn<=340)
  assert.deepEqual(time61(r),r.time61)
  assert.ok(r.time61[0].total<r.time61[1].total&&r.time61[1].total<r.time61[2].total)
  assert.equal(a.play.filter(t=>t.masterAt!=null).length,a.master)
  assert.equal(a.play.filter(t=>t.legendAt!=null).length,a.legend)
  assert.equal(first(r,'masterAt'),a.masterAt??Infinity)
  assert.equal(first(r,'legendAt'),a.legendAt??Infinity)
  for(const t of a.play){
   assert.ok(t.rounds>=t.wins&&t.rounds===sum(t.pace,v=>v))
   assert.equal(t.masterAt!=null,t.wins>=30)
   assert.equal(t.legendAt!=null,t.wins>=75)
   if(t.wins>=30)assert.equal(t.masterWins,30)
   if(t.wins>=75)assert.ok(t.legendWins===75&&t.legendAt>t.masterAt)
  }
  assert.equal(sum(a.play,t=>t.bonusXP),a.bonusXP)
  assert.equal(sum(a.play,t=>t.bonusCash),a.bonusCash)
  assert.equal(a.tensionTurns.length,5)
  assert.equal(sum(a.tensionTurns,t=>t),a.coupleTurns)
  assert.equal(a.relationships,a.losses+Number(a.finalPartner))
  if(mode!=='effort')assert.equal(a.reconciled,0)
  if(mode==='noClaims')assert.ok(!a.grants.length&&!a.awardXP&&!a.awardCash)
  else assert.ok(a.grants.includes('school'))
  if(a.partnerAt!=null)assert.ok(a.dates>=3&&a.partnerAt>=2)
  if(a.marriedAt!=null)assert.ok(a.partnerAt<=a.marriedAt&&a.accepted>0)
  if(a.friendsAt!=null)assert.ok(a.romance.every(x=>x.kind!=='date'||x.turn<=a.friendsAt))
  if(a.finalPartner)assert.ok(!a.finalFriends)
 }
 const m=mode+'61'
 sets[m]=rows
 output.sets[m]=metrics(rows)
 output.family[m]=family(rows.filter(r=>plans[r.tag].family),mode)
 if(!stress){
  output.sets[base+'60']=metrics(old)
  output.family[base+'60']=family(old.filter(r=>plans[r.tag].family),base)
 }
 const compare=stress?sets.free61.filter(r=>plans[r.tag].family):old
 const pairs=rows.map((r,i)=>[compare[i],r])
 if(mode==='rentRetry'){
  const relevant=pairs.filter(([x,y])=>audit(y).leases.length>1)
  const extra=([x,y])=>audit(y).leases.length-1
  for(const [x,y] of pairs){
   const a=audit(x),b=audit(y)
   assert.deepEqual(a.profile,b.profile)
   assert.equal(x.rent,y.rent)
   assert.equal(b.leases[0],y.rent)
   assert.equal(b.leases.length,b.leaseCash.length)
   assert.ok([0,1].includes(b.leases.length-b.evictions.length))
   assert.ok(b.leaseCash.every(({cash,price})=>cash>=price))
   b.evictions.forEach((t,n)=>assert.ok(b.leases[n]<t&&(b.leases[n+1]??Infinity)>t))
   if(b.leases.length<2)assert.deepEqual(x.time61,y.time61)
  }
  Object.assign(output.family[m],{rentRetry:{
   initialTenants:count(rows,r=>r.rent!=null),evicted:count(rows,r=>audit(r).evictions.length),
   leasedAgain:relevant.length,retries:sum(relevant,extra),retryDistribution:counts(relevant.map(extra)),
   medianWait:med(relevant,([x,y])=>audit(y).leases[1]-audit(y).evictions[0]),
   childNew:count(pairs,([x,y])=>x.child==null&&y.child!=null),childLoss:count(pairs,([x,y])=>x.child!=null&&y.child==null),
   stillMarriedBefore:count(relevant,([x,y])=>audit(x).finalMarried),stillMarriedAfter:count(relevant,([x,y])=>audit(y).finalMarried)
  }})
 }
 if(mode==='neglect'){
  const spouse=rows.map(audit).filter(x=>x.accepted)
  for(const [x,y] of pairs){
   const a=audit(x),b=audit(y)
   assert.deepEqual(a.profile,b.profile)
   assert.equal(a.marriedAt,b.marriedAt)
   const early=v=>v.romance.filter(event=>event.turn<=(v.marriedAt??Infinity))
   assert.deepEqual(early(a),early(b))
   assert.equal(b.neglect.metTurns,b.neglect.contact.filter(v=>v.met).length)
   if(!a.accepted)assert.deepEqual(x.time61,y.time61)
  }
  Object.assign(output.family[m],{marriageDurations:counts(spouse.map(x=>x.marriageTurns)),
   medianMarriageSeasons:med(spouse,x=>x.marriageTurns),anyContact:count(spouse,x=>x.neglect.metTurns),
   automatic:Object.fromEntries(['events','calls','household','other','metTurns'].map(k=>[k,sum(spouse,x=>x.neglect[k])]))})
 }
 const withBoth=pairs.filter(([x,y])=>audit(x).master&&audit(y).master)
 output.paired[m]={strongChanges:count(pairs,([x,y])=>x.strong!==y.strong),weakChanges:count(pairs,([x,y])=>x.weak!==y.weak),
  grantChanges:count(pairs,([x,y])=>x.grant!==y.grant),marriageNew:count(pairs,([x,y])=>x.married==null&&y.married!=null),
  marriageLost:count(pairs,([x,y])=>x.married!=null&&y.married==null),bothMastery:withBoth.length,
  delayInSeasons:med(withBoth,([x,y])=>first(y,'masterAt')-first(x,'masterAt')),
  medianDeltaMinutes:med(pairs,([x,y])=>normal(y).total-normal(x).total)}
}
fs.writeFileSync('summary61.json',JSON.stringify(output,null,2)+'\n')
console.table(Object.fromEntries(Object.entries(output.sets).map(([name,m])=>[name,{n:m.n,wealth:m.meanWealth,master:m.mastery.medianAge,legend:m.legend.n,legendAge:m.legend.medianAge,minutes:m.minutes,marriages:output.family[name].married,children:output.family[name].children}])))
