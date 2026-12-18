'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto')
process.chdir(__dirname)
const read=f=>fs.readFileSync(f,'utf8')
const out=path.resolve('../../../../../outputs')
const data=require('./summary61.json'),school=require('../school-summary.json')
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
assert.ok(data.independentSchoolCheck)
assert.equal(data.hashes[61],hash('../Kismet.html'))
assert.equal(data.hashes[61],hash(path.join(out,'Kismet.html')))
assert.equal(data.hashes[60],hash('../../next60/Kismet.html'))
const labels=['Şube açma','Şubeler · müdür','Şubeler · aktif','Şubeler · uyarlamalı','Aile · ortak bütçe','Yeraltı · temkinli','Yeraltı · düşük risk','Teknoloji · villa','Kafe · villa','Akademi','Ek vardiya · dinlenme','Ek vardiya · enerji sınırı','Okul · temkinli','Enerji sınırı · bakımsız','Terfi sonrası yavaşla','Araç · mini oyun','Araç · maaş','Hareketsiz','Yalnızca bakım','Sadece vardiya','Seyrek vardiya','Sağlığı ihmal','Kafe · acemi','Kafe · orta','Kafe · uzman','Kesintisiz ek vardiya','Park görevlisi','Tezgahtar','Aile · kiracı','Aile · düşük kira','Aile · ev sahibi','Önce üniversite','İş ve üniversite','Teknoloji','Teknoloji · projeler','Yeraltı · yüksek risk','Emekliliksiz']
const codes='expand managed hands adapt chat steady light rich richCafe academic extraCare limitCare safe limit coast car basicCar idle care shift skip ignore weak cafe expert hustle park cashier rent budget buy study both tech projects dark late'.split(' ')
const {plans}=require('./free61.json')
assert.deepEqual(Object.keys(plans),codes)
const names=Object.fromEntries(codes.map((c,i)=>[c,labels[i]]))
const all={},series=['free60','free61','paid60','paid61','fixed60','fixed61','noClaims60','noClaims61']
const rows=name=>require((name.endsWith('60')?'../../next60/endgame/':'./')+name+'.json').rows
const count=(a,fn)=>a.filter(fn).length
const mean=(a,f)=>a.reduce((n,r)=>n+f(r),0)/a.length
const mid=(a,f)=>{const v=a.map(f).filter(Number.isFinite).sort((a,b)=>a-b);return v.length?(v[(v.length-1)>>1]+v[v.length>>1])/2:null}
const age=t=>t==null?null:18+Math.floor(t/4)
const winner=(a,k)=>age(a.play.map(p=>p[k]).filter(Number.isFinite).sort((x,y)=>x-y)[0])
function mini(r){
 const z=r.audit61||r.audit60,t=r.time61||r.time60
 return {w:r.wealth,d:r.wealth30,m:+t[1].total.toFixed(2),s:+t[1].school.toFixed(2),y:r.life,u:winner(z,'masterAt'),e:winner(z,'legendAt'),h:r.exam,g:r.grant,
  a:z.partnerAt,b:z.marriedAt,k:r.child,x:Number(r.resets>0),v:age(r.villa),o:age(r.rank3),p:r.games,n:r.wins,c:r.bankrupt,rej:z.dateRejects,friends:z.finalFriends,fit:z.profile?.fit,style:z.profile?.label,sep:z.losses}
}
for(const name of series){
 const r=rows(name),s=data.sets[name],v=r.map(mini)
 assert.equal(r.length,333)
 assert.equal(r.filter(x=>x.dead).length,333)
 assert.equal(v.filter(x=>x.u!=null).length,s.mastery.n)
 assert.equal(v.filter(x=>x.e!=null).length,s.legend.n)
 s.n30=count(v,x=>x.d!=null)
 s.paces=[0,1,2].map(i=>mean(r,x=>(x.time60||x.time61)[i].total))
 s.unlocked=[25,30,40,60].map(n=>[n,count(v,x=>x.u!=null&&x.u<=n),count(v,x=>x.e!=null&&x.e<=n)])
 s.profiles=['weak','cafe','expert','park','cashier'].map(tag=>{
  const b=v.filter((x,i)=>r[i].tag===tag)
  return [names[tag],mid(b,x=>x.u),mid(b,x=>x.e)]
 })
 s.villaAge=mid(v,x=>x.v);s.topAge=mid(v,x=>x.o)
 all[name]=v
}
const people=rows('free61').map((r,i)=>{
 const old=rows('free60')[i]
 assert.deepEqual([old.seed,old.tag,old.origin,old.gift,old.flaw],[r.seed,r.tag,r.origin,r.gift,r.flaw])
 return {tag:r.tag,id:r.tag+'-'+r.b,origin:r.origin,seed:r.seed,track:school.byTrack[r.field].label,gift:school.fresh.gifts[r.gift].name,flaw:school.fresh.flaws[r.flaw].name,
   runs:series.slice(0,4).map(n=>all[n][i])}
})
for(const key of ['effort','neglect','rentRetry']){
 const test=rows(key+'61')
 assert.equal(test.length,36);assert.ok(test.every(r=>r.dead))
}
const fields={y:'Son yaş',s:'Okul dk',m:'Toplam dk',g:'Burs TL',h:'Sınav',d:'30 yaş net TL',w:'Son varlık TL',o:'Son kademe yaşı',v:'Villa yaşı',x:'Yapılandırma yaşadı',c:'İflas sayısı',p:'Oyun turu',n:'Kazanılan tur',u:'İlk Usta yaşı',e:'İlk Efsane yaşı',style:'Mizaç',fit:'Uyum',rej:'Buluşma reddi',a:'Sevgili turu',b:'Evlilik turu',k:'Çocuk turu',sep:'Ayrılık'}
const csv=a=>a.map(x=>x==null?'':typeof x==='number'?String(x).replace('.',','):'"'+String(x).replaceAll('"','""')+'"').join(';')
const headings=['6.0','6.1','6.0 Koç ve Yatırımcı','6.1 Koç ve Yatırımcı']
const lines=[csv(['Kod','Plan','Köken','Tohum','Alan','Güçlü yön','Zayıf yön','Son varlık farkı TL','Süre farkı dk',...headings.flatMap(h=>Object.values(fields).map(v=>h+' '+v))])]
for(const p of people){
 const [a,b]=p.runs
 lines.push(csv([p.id,names[p.tag],p.origin,p.seed,p.track,p.gift,p.flaw,b.w-a.w,+(b.m-a.m).toFixed(2),...p.runs.flatMap(r=>Object.keys(fields).map(k=>r[k]))]))
}
fs.writeFileSync(path.join(out,'Kismet-6.1-Testler.csv'),'\ufeff'+lines.join('\r\n')+'\r\n')
const css=read('../../next60/endgame/dashboard.template.html').split('<style>')[1].split('</style>')[0]
const html=read('report.template.html').replace('__CSS__',()=>css).replace('__LOGO__',()=>read('../../../identity/boncuk.svg'))
 .replace('__DATA__',()=>JSON.stringify({...data,names,people,school}).replaceAll('<','\\u003c'))
new Function(html.split('<script>')[1].split('</script>')[0])
fs.writeFileSync(path.join(out,'Kismet-6.1-Denge.html'),html)
console.log('Paired rows',people.length,'total 6.1 lives',Object.entries(data.sets).filter(([k])=>k.endsWith('61')).reduce((s,[k,v])=>s+v.dead,0))
console.log(JSON.stringify(data.sets.free61))
