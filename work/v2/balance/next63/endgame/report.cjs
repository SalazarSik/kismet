'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto')
process.chdir(__dirname)
const out=path.resolve('../../../../../outputs')
const data=require('./summary63.json'),school=require('../../next61/school-summary.json')
const read=f=>fs.readFileSync(f,'utf8')
const digest=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
assert.ok(data.independentSchoolCheck)
assert.equal(data.hashes[63],digest('../Kismet.html'))
// Keep the matched 6.2 vs 6.3 experiment tied to its original build.
assert.equal(data.hashes[63],'7cd04207ee05442a101858da5b011858ee2e9d8f7f26d08ebbdccafd5bb277bb')
assert.equal(data.hashes[62],digest('../../next62/Kismet.html'))
assert.equal(school.snapshots.current,digest('../../next61/Kismet.html'))
const labels=['Şube açma','Şubeler · müdür','Şubeler · aktif','Şubeler · uyarlamalı','Aile · ortak bütçe','Yeraltı · temkinli','Yeraltı · düşük risk','Teknoloji · villa','Kafe · villa','Akademi','Ek vardiya · dinlenme','Ek vardiya · enerji sınırı','Okul · temkinli','Enerji sınırı · bakımsız','Terfi sonrası yavaşla','Araç · mini oyun','Araç · maaş','Hareketsiz','Yalnızca bakım','Sadece vardiya','Seyrek vardiya','Sağlığı ihmal','Kafe · acemi','Kafe · orta','Kafe · uzman','Kesintisiz ek vardiya','Park görevlisi','Tezgahtar','Aile · kiracı','Aile · düşük kira','Aile · ev sahibi','Önce üniversite','İş ve üniversite','Teknoloji','Teknoloji · projeler','Yeraltı · yüksek risk','Emekliliksiz']
const codes='expand managed hands adapt chat steady light rich richCafe academic extraCare limitCare safe limit coast car basicCar idle care shift skip ignore weak cafe expert hustle park cashier rent budget buy study both tech projects dark late'.split(' ')
const names=Object.fromEntries(codes.map((k,i)=>[k,labels[i]]))
const audit=r=>r.audit63||r.audit62
const timing=r=>r.time63||r.time62
const round=num=>+num.toFixed(2)
const tAge=turn=>turn==null?null:18+Math.floor(turn/4)
function stats(r){
 const a=audit(r),t=timing(r)[1]
 return {life:18+r.turn/4,minutes:round(t.total),school:round(t.school),wealth:r.wealth,early:r.wealth30,rides:r.trips,fare:r.fares,
 games:r.games,wins:r.wins,legend:tAge(a.legendAt),top:tAge(r.rank3),villa:tAge(r.villa),grad:tAge(r.degree),resets:r.resets,
 partnered:tAge(a.partnerAt),married:tAge(a.marriedAt),child:tAge(r.child),loss:a.losses,healthEnd:+r.healthDeath||0,areas:a.travel.distinctAreas,active:a.travel.activeAreas,advances:a.travel.advance,blocked:a.travel.denied,energy:a.travel.energy,stamps:a.reward?.stamps||0,discount:a.reward?.travelSavings||0,saved:a.reward?.energySavings||0,bonus:a.reward?.xp||0}
}
const people=[]
const titles={life:'Son yaş',minutes:'Toplam dk',school:'Okul dk',wealth:'Son net TL',early:'30 yaş net TL',rides:'Yolculuk',fare:'Peşin bilet TL',games:'Tur',wins:'Başarı',legend:'Efsane yaşı',top:'Üst kademe yaşı',villa:'Villa yaşı',grad:'Diploma yaşı',resets:'Yapılandırma',partnered:'İlk ilişki yaşı',married:'Evlilik yaşı',child:'Çocuk yaşı',loss:'Ayrılık',healthEnd:'Sağlık kaybıyla ölüm',areas:'Uğranan semt',active:'Etkinlik yapılan semt',advances:'Avans TL',blocked:'Yol engeli',energy:'Yol enerjisi',stamps:'Damga',discount:'Bilet tasarrufu TL',saved:'Yol enerjisi tasarrufu',bonus:'Keşif DP'}
const csv=a=>a.map(x=>x==null?'':typeof x==='number'?String(x).replace('.',','):'"'+String(x).replaceAll('"','""')+'"').join(';')
const lines=[csv(['Kod','Plan','Köken','Tohum','Alan','Güçlü yön','Zayıf yön','Net varlık farkı TL','Süre farkı dk',...['6.2','6.3','6.3 Keşif'].flatMap(h=>Object.values(titles).map(t=>h+' '+t))])]
const before=require('../../next62/endgame/free62.json'),now=require('./free63.json'),seek=require('./seek63.json')
assert.deepEqual(Object.keys(now.plans),codes)
assert.equal(data.runs,1998)
for(const [j,r] of now.rows.entries()){
 const old=before.rows[j],trip=seek.rows[j]
 for(const v of [old,trip]){
  assert.ok(v.dead&&r.dead)
  for(const key of ['tag','origin','seed','b','gift','flaw','picks','field'])assert.deepEqual(v[key],r[key])
 }
 const [a,b,c]=[old,r,trip].map(stats)
 const common=[r.tag+'-'+r.b,names[r.tag],r.origin,r.seed,school.byTrack[r.field].label,school.fresh.gifts[r.gift].name,school.fresh.flaws[r.flaw].name]
 people.push({common,tag:r.tag,a,b,c})
 lines.push(csv([...common,b.wealth-a.wealth,round(b.minutes-a.minutes),...Object.values(a),...Object.values(b),...Object.values(c)]))
}
assert.equal(lines.length,334)
// Each game has its own cohort. A player can appear in more than one row.
const source=read('../Kismet.html').split('<script>')[1]
const games=source.match(/const games=\[([^\]]+)\]/)[1]+','+Array.from(source.matchAll(/games\.push\(([^)]+)\)/g),m=>m[1]).join(',')
const [marks,needs]=source.match(/const mark63=(\[[\d,]+\]),need63=(\[[\d,]+\])/).slice(1).map(a=>JSON.parse(a))
const actualGames=Array.from(games.matchAll(/'([^']+)'/g),([,title],n)=>{
 const qualityScore=marks[n],qualityNeeded=needs[n]
 function outcomes(group){
  const played=group.rows.flatMap(r=>audit(r).play.filter(g=>g.n===n&&g.rounds>0))
  for(const t of played){
   assert.equal(t.title,title)
   if(group===now)assert.deepEqual([t.qualityScore,t.qualityNeeded],[qualityScore,qualityNeeded])
  }
  return [played.length,played.filter(g=>g.legendAt!=null).length]
 }
 return {title,n,qualityScore,qualityNeeded,old:outcomes(before),current:outcomes(now)}
})
assert.equal(actualGames.length,10)
const count=data.runs
const details={...data,names,people,count,actualGames,positive:school.fresh.gifts.map(v=>v.name),negative:school.fresh.flaws.map(v=>v.name)}
const html=read('report.template.html').replace('__MARK__',()=>read('../../../identity/boncuk.svg'))
 .replace('__DATA__',()=>JSON.stringify(details).replaceAll('<','\\u003c'))
new Function(html.split('<script>')[1].split('</script>')[0])
fs.writeFileSync(path.join(out,'Kismet-6.3-Denge.html'),html)
fs.writeFileSync(path.join(out,'Kismet-6.3-Testler.csv'),'\ufeff'+lines.join('\r\n')+'\r\n')
console.log(people.length,'pairs',count,'lives')
