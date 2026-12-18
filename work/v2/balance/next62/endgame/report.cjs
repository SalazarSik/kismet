'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto')
process.chdir(__dirname)
const out=path.resolve('../../../../../outputs')
const data=require('./summary62.json'),school=require('../../next61/school-summary.json')
const read=f=>fs.readFileSync(f,'utf8')
const digest=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
assert.ok(data.independentSchoolCheck)
assert.equal(data.hashes[62],digest('../Kismet.html'))
assert.equal(data.hashes[62],digest(path.join(out,'Kismet.html')))
assert.equal(data.hashes[61],digest('../../next61/Kismet.html'))
assert.equal(data.hashes[61],school.snapshots.current)
const labels=['Şube açma','Şubeler · müdür','Şubeler · aktif','Şubeler · uyarlamalı','Aile · ortak bütçe','Yeraltı · temkinli','Yeraltı · düşük risk','Teknoloji · villa','Kafe · villa','Akademi','Ek vardiya · dinlenme','Ek vardiya · enerji sınırı','Okul · temkinli','Enerji sınırı · bakımsız','Terfi sonrası yavaşla','Araç · mini oyun','Araç · maaş','Hareketsiz','Yalnızca bakım','Sadece vardiya','Seyrek vardiya','Sağlığı ihmal','Kafe · acemi','Kafe · orta','Kafe · uzman','Kesintisiz ek vardiya','Park görevlisi','Tezgahtar','Aile · kiracı','Aile · düşük kira','Aile · ev sahibi','Önce üniversite','İş ve üniversite','Teknoloji','Teknoloji · projeler','Yeraltı · yüksek risk','Emekliliksiz']
const codes='expand managed hands adapt chat steady light rich richCafe academic extraCare limitCare safe limit coast car basicCar idle care shift skip ignore weak cafe expert hustle park cashier rent budget buy study both tech projects dark late'.split(' ')
const names=Object.fromEntries(codes.map((k,i)=>[k,labels[i]]))
const groups=['free','paid','fixed','noClaims']
const audit=r=>r.audit62||r.audit61
const timing=r=>r.time62||r.time61
const round=num=>+num.toFixed(2)
const tAge=turn=>turn==null?null:18+Math.floor(turn/4)
function stats(r){
 const a=audit(r),t=timing(r)[1]
 return {life:18+r.turn/4,minutes:round(t.total),school:round(t.school),wealth:r.wealth,early:r.wealth30,rides:r.trips,fare:r.fares,
 games:r.games,wins:r.wins,legend:tAge(a.legendAt),top:tAge(r.rank3),villa:tAge(r.villa),grad:tAge(r.degree),resets:r.resets,
 partnered:tAge(a.partnerAt),married:tAge(a.marriedAt),child:tAge(r.child),loss:a.losses,healthEnd:+r.healthDeath||0}
}
const people=[]
const titles={life:'Son yaş',minutes:'Toplam dk',school:'Okul dk',wealth:'Son net TL',early:'30 yaş net TL',rides:'Yolculuk',fare:'Peşin bilet TL',games:'Tur',wins:'Başarı',legend:'Efsane yaşı',top:'Üst kademe yaşı',villa:'Villa yaşı',grad:'Diploma yaşı',resets:'Yapılandırma',partnered:'İlk ilişki yaşı',married:'Evlilik yaşı',child:'Çocuk yaşı',loss:'Ayrılık',healthEnd:'Sağlık kaybıyla ölüm'}
const csv=a=>a.map(x=>x==null?'':typeof x==='number'?String(x).replace('.',','):'"'+String(x).replaceAll('"','""')+'"').join(';')
const lines=[csv(['Kod','Plan','Köken','Tohum','Alan','Güçlü yön','Zayıf yön','Net varlık farkı TL','Süre farkı dk',...['6.1','6.2'].flatMap(h=>Object.values(titles).map(t=>h+' '+t)),'6.2 Semt sayısı','6.2 Yol enerjisi','6.2 Avans TL','6.2 Bilet engeli'])]
for(const mode of groups){
 const prev=require('../../next61/endgame/'+mode+'61.json').rows,next=require('./'+mode+'62.json').rows
 assert.equal(next.length,333)
 assert.deepEqual(Object.keys(require('./'+mode+'62.json').plans),codes)
 for(const [j,r] of next.entries()){
  const old=prev[j],id=r.tag+'-'+r.b
  assert.ok(old.dead&&r.dead)
  for(const k of ['tag','origin','seed','b','gift','flaw','picks','field'])assert.deepEqual(old[k],r[k])
  const [a,b]=[old,r].map(stats),v=r.audit62.travel
  if(mode==='free'){
   const common=[id,names[r.tag],r.origin,r.seed,school.byTrack[r.field].label,school.fresh.gifts[r.gift].name,school.fresh.flaws[r.flaw].name]
   people.push({common,tag:r.tag,a,b:{...b,denied:v.denied}})
   lines.push(csv([...common,b.wealth-a.wealth,round(b.minutes-a.minutes),...Object.values(a),...Object.values(b),v.distinctAreas,v.energy,v.advance,v.denied]))
  }
 }
}
const count=Object.entries(data.sets).filter(([k])=>k.endsWith('62')).reduce((a,[,o])=>a+o.dead,0)
assert.equal(count,1620)
assert.equal(lines.length,334)
const details={...data,names,people,count,positive:school.fresh.gifts.map(v=>v.name),negative:school.fresh.flaws.map(v=>v.name)}
const html=read('report.template.html').replace('__MARK__',()=>read('../../../identity/boncuk.svg'))
 .replace('__DATA__',()=>JSON.stringify(details).replaceAll('<','\\u003c'))
new Function(html.split('<script>')[1].split('</script>')[0])
fs.writeFileSync(path.join(out,'Kismet-6.2-Denge.html'),html)
fs.writeFileSync(path.join(out,'Kismet-6.2-Testler.csv'),'\ufeff'+lines.join('\r\n')+'\r\n')
console.log(people.length,'pairs',count,'lives')
