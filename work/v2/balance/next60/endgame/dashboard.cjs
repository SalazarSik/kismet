'use strict'
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const hash=file=>require('node:crypto').createHash('sha256').update(fs.readFileSync(file)).digest('hex')
process.chdir(__dirname)
const dest=path.resolve('../../../../../outputs')
fs.mkdirSync(dest,{recursive:true})
const labels={
 expand:'Şube açma',managed:'Şubeler · müdür',hands:'Şubeler · aktif',adapt:'Şubeler · uyarlamalı',chat:'Aile · ortak bütçe',
 steady:'Yeraltı · temkinli',light:'Yeraltı · düşük risk',rich:'Teknoloji · villa',richCafe:'Kafe · villa',academic:'Akademi',
 extraCare:'Ek vardiya · dinlenme',limitCare:'Ek vardiya · enerji sınırı',safe:'Okul · temkinli',limit:'Enerji sınırı · bakımsız',
 coast:'Terfi sonrası yavaşla',car:'Araç · mini oyun',basicCar:'Araç · maaş',idle:'Hareketsiz',care:'Yalnızca bakım',
 shift:'Sadece vardiya',skip:'Seyrek vardiya',ignore:'Sağlığı ihmal',weak:'Kafe · acemi',cafe:'Kafe · orta',expert:'Kafe · uzman',
 hustle:'Kesintisiz ek vardiya',park:'Park görevlisi',cashier:'Tezgahtar',rent:'Aile · kiracı',budget:'Aile · düşük kira',buy:'Aile · ev sahibi',
 study:'Önce üniversite',both:'İş ve üniversite',tech:'Teknoloji',projects:'Teknoloji · projeler',dark:'Yeraltı · yüksek risk',late:'Emekliliksiz'
}
const modes=['free59','free60','paid59','paid60','fixed60','noClaims60']
const runs=modes.map(x=>require('./'+x+'.json'))
const S=require('./school-summary.json'), old=require('./school-rows.json').old
const {names,flaws,tracks,clubNames}=old
const age=t=>t==null?null:18+Math.floor(t/4)
const total=(a,f)=>a.reduce((s,r)=>s+f(r),0)
const count=(a,f)=>a.filter(f).length
const mean=(a,f)=>total(a,f)/a.length
const sorted=(a,f)=>a.map(f).filter(v=>v!=null).sort((a,b)=>a-b)
const mid=(a,f)=>{const v=sorted(a,f);return v.length?(v[v.length>>1]+v[(v.length-1)>>1])/2:null}
const id=r=>[r.tag,r.b,r.k,r.seed].join('/')
const round=v=>Number(v.toFixed(4))
const {adjusted59}=require('./retrospective.cjs')
const cache=new WeakMap()
function time(r){
 if(r.time60)return r.time60
 if(!cache.has(r)){
  const adjusted=adjusted59(r)
  cache.set(r,r.time59.map((t,i)=>({...t,total:adjusted[i],adult:t.adult+adjusted[i]-t.total,gameSeconds:t.gameSeconds+60*(adjusted[i]-t.total)})))
 }
 return cache.get(r)
}
const metric=(a)=>{
 const p=a.filter(r=>r.wealth30!=null),fa=a.filter(r=>runs[0].plans[r.tag].family)
 const timers=time(a[0]).map((t,i)=>Object.fromEntries(Object.keys(t).map(k=>[k,round(mean(a,r=>time(r)[i][k]))])))
 return {n:a.length,n30:p.length,m30:mean(p,r=>r.wealth30),med30:mid(p,r=>r.wealth30),wealth:mean(a,r=>r.wealth),median:mid(a,r=>r.wealth),
  timers,medianTime:mid(a,r=>time(r)[1].total),p10:sorted(a,r=>time(r)[1].total)[33],p90:sorted(a,r=>time(r)[1].total)[299],
  life:mean(a,r=>r.life),turns:mean(a,r=>r.turn),health:count(a,r=>r.healthDeath),resets:count(a,r=>r.resets),negative:count(a,r=>r.negative),
  fired:count(a,r=>r.fired),goal:count(a,r=>r.endGoal),grad:count(a,r=>r.degree!=null),hired:count(a,r=>r.start!=null),found:count(a,r=>r.audit59.found!=null),
  rank:count(a,r=>r.rank3!=null),topAge:mid(a,r=>age(r.rank3)),villa:count(a,r=>r.villa!=null),villaAge:mid(a,r=>age(r.villa)),failed:count(a,r=>r.bankrupt),
  park:count(a,r=>r.tag==='park'&&r.bankrupt),jail:count(a,r=>r.sentences),partners:count(fa,r=>r.audit60?.partnerAt!=null),
  wed:count(fa,r=>r.married!=null),wedFirst:count(fa,r=>r.married===0),wedTime:mid(fa,r=>r.married),children:count(fa,r=>r.child!=null),
  dates:count(fa,r=>r.audit60?.partnerAt===2),joint:count(fa,r=>r.audit60?.plans>=4),
  players:count(a,r=>r.games),shots:total(a,r=>r.games),rate:total(a,r=>r.wins)/total(a,r=>r.games),masters:count(a,r=>r.audit60?.master),
  bonuses:mean(a,r=>r.audit60?.bonusCash||0),claims:mean(a,r=>r.audit60?.grants.length||0),claimCash:mean(a,r=>r.audit60?.awardCash||0)}
}
assert.equal(hash('../Kismet.html'),hash(path.join(dest,'Kismet.html')))
assert.equal(S.snapshots.priorSchoolFieldsMatched,333)
for(const [i,x] of runs.entries()){
 assert.equal(x.rows.length,333)
 assert.equal(new Set(x.rows.map(id)).size,333)
 assert.equal(x.sha,x.version==='59'?S.snapshots.old:S.snapshots.current)
 assert.equal(x.sha,hash(x.version==='59'?'../../next59/Kismet.html':'../Kismet.html'))
 assert.deepEqual(x.owned,i===2||i===3?['coach','invest']:[])
 assert.deepEqual(Object.keys(x.plans),Object.keys(labels))
 if(x.version==='59'){
  const original=require('../../next59/'+modes[i]+'.json')
  for(const [j,r] of x.rows.entries()){
   const {audit59,time59,...actual}=r,{audit59:prev,...expected}=original.rows[j]
   assert.deepEqual(actual,expected)
   for(const k of ['shops','catalog','hired'])assert.deepEqual(audit59[k],prev[k])
  }
 }
 for(const [j,r] of x.rows.entries()){
  const ref=runs[0].rows[j]
  assert.ok(r.dead&&r.life>=18&&r.turn>0&&r.turn<=340)
  for (const k of 'tag seed b k origin picks memories initialGoal club field summer stars examHits gift flaw'.split(' '))assert.deepEqual(r[k],ref[k])
  assert.equal(r.questions,x.version==='59'?32:64)
  for(const t of time(r)){
   assert.ok(t.total>0&&Number.isFinite(t.total))
   assert.ok(Math.abs(t.primary+t.middle+t.high-t.school)<.0001)
  }
  if(r.audit60&&x.plans[r.tag].family&&r.married!=null)assert.ok(r.audit60.partnerAt>=2&&r.married>=r.audit60.partnerAt)
  if(i===5)assert.equal(r.audit60.grants.length,0)
 }
}
const cohorts=runs.map(x=>metric(x.rows))
const pairs=[[0,1],[2,3],[0,4],[5,1],[1,3]].map(([i,j])=>{
 const a=runs[i].rows,b=runs[j].rows
 const diff=f=>b.flatMap((x,k)=>f(x)!=null&&f(a[k])!=null?[f(x)-f(a[k])]:[])
 const change=f=>{const d=diff(f);return {n:d.length,up:count(d,x=>x>0),flat:count(d,x=>x===0),down:count(d,x=>x<0),mean:mean(d,x=>x),median:mid(d,x=>x)}}
 return {wealth:change(r=>r.wealth),w30:change(r=>r.wealth30),minutes:change(r=>time(r)[1].total),life:change(r=>r.life)}
})
const people=runs[0].rows.map((r,j)=>[r.tag,r.b,r.origin,r.gift,r.flaw,r.field,r.club,...runs.slice(0,4).map(d=>{
 const a=d.rows[j]
 return [a.wealth,round(time(a)[1].total),a.life,a.wealth30??null,a.exam,a.grant,a.bankrupt,age(a.rank3),age(a.villa)]
})])
const bundle={labels,names,flaws,tracks,clubNames,cohorts,pairs,people,school:{old:S.old,fresh:S.fresh,paired:S.paired,formula:S.formulaOnly,tracks:S.byTrack,clubs:S.byClub},hashes:S.snapshots}
const inject=src=>src.replace('__MARK__',()=>fs.readFileSync('../../../identity/boncuk.svg','utf8'))
 .replace('__DATA__',()=>JSON.stringify(bundle).replace(/</g,'\\u003c'))
const dashboard=inject(fs.readFileSync('dashboard.template.html','utf8'))
new Function(dashboard.split('<script>')[1].split('</script>')[0])
fs.writeFileSync(path.join(dest,'Kismet-6.0-Denge.html'),dashboard)
const csvRow=a=>a.map(v=>v==null?'':typeof v==='number'?String(v).replace('.',','):'"'+String(v).replaceAll('"','""')+'"').join(';')
const columns={
 'Doğru':r=>r.answered,'Soru':r=>r.questions,'Not':r=>r.grade,'Giriş puanı':r=>r.exam,'Burs TL':r=>r.grant,'İlk para TL':r=>r.startMoney,
 'İlkokul dk':r=>round(time(r)[1].primary),'Ortaokul dk':r=>round(time(r)[1].middle),'Lise dk':r=>round(time(r)[1].high),
 'Okul dk':r=>round(time(r)[1].school),'Yetişkin dk':r=>round(time(r)[1].adult),'Hızlı dk':r=>round(time(r)[0].total),
 'Normal dk':r=>round(time(r)[1].total),'Yavaş dk':r=>round(time(r)[2].total),'Eski sayaç dk':r=>round(time(r)[1].comparable),
 'Ömür':r=>r.life,'Mevsim':r=>r.turn,'30 yaş net TL':r=>r.wealth30,'Son net TL':r=>r.wealth,'En üst kademe yaşı':r=>age(r.rank3),
 'Üniversite mezuniyet yaşı':r=>age(r.degree),'Villa yaşı':r=>age(r.villa),'Kuruluş yaşı':r=>age(r.audit59.found),'İflas':r=>r.bankrupt,
 'Evlilik turu (0 başlangıç)':r=>r.married,'Hapis':r=>r.sentences,'Yeniden yapılandırma':r=>r.resets,'Hedef':r=>+r.endGoal,
 'Mini oyun':r=>r.games,'Başarı':r=>r.wins,'Usta olunan oyun':r=>r.audit60?.master,'Ustalık ek TL':r=>r.audit60?.bonusCash,
 'Alınan ödül':r=>r.audit60?.grants.length,'Ödül TL':r=>r.audit60?.awardCash
}
const titles=['5.9','6.0','5.9 Koç+Yatırımcı','6.0 Koç+Yatırımcı','6.0 Sabit beceri','6.0 Ödülsüz']
const csv=[csvRow(['Kod','Plan','Köken','Tohum','Kulüp','Alan','5.9 Güç','6.0 Güç','5.9 Zayıflık','6.0 Zayıflık','Son net fark TL','Süre farkı dk',...titles.flatMap(t=>Object.keys(columns).map(k=>t+' '+k))])]
for(const [i,r] of runs[0].rows.entries()){
 const v=runs[1].rows[i]
 csv.push(csvRow([r.tag+'-'+r.b,labels[r.tag],r.origin,r.seed,clubNames[r.club],tracks[r.field],names[r.gift],names[v.gift],flaws[r.flaw],flaws[v.flaw],v.wealth-r.wealth,round(time(v)[1].total-time(r)[1].total),...runs.flatMap(d=>Object.values(columns).map(f=>f(d.rows[i])))]))
}
fs.writeFileSync(path.join(dest,'Kismet-6.0-Testler.csv'),'\ufeff'+csv.join('\r\n')+'\r\n')
fs.writeFileSync('dashboard-data.json',JSON.stringify({cohorts,pairs,hashes:S.snapshots},null,2))
console.log(people.length+' paired records, '+runs.length+' full runs. Verified both 5.9 archives. Output '+dest)
