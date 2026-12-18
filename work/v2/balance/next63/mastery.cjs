// Replay the existing mobile and economy checks without modifying their fixtures.
// Run on an assembled page in fresh, offline browser contexts.
'use strict'
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
let test=fs.readFileSync(path.join(__dirname,'../next61/mastery.cjs'),'utf8')
function replace(old,next){
 assert.ok(test.includes(old),old)
 test=test.replace(old,()=>next)
}
// 6.1's last win now needs four preceding stars for a promotion.
replace('g.training60[0]={wins,level61:level,pace:0}',"g.training60[0]={wins,level61:level,pace:0,form63:wins===74?'1111':''}")
replace("g.training60[0]={wins:74,level61:3,pace:3};gamePage(0,'')","g.training60[0]={wins:74,level61:3,pace:3,form63:'001001010010'};gamePage(0,'')")
replace(' assert.deepEqual(errors,[])',String.raw`
 const formTests=await ev(()=>{
  const check=(ok,why)=>{if(!ok)throw Error(why)}
  check(span63===12,'history window')
  const high=[7,5,6,23,3,5,40,4,5,9],count=[5,4,5,5,6,4,5,5,4,5]
  for(let n=0;n<games.length;n++){
   const read=()=>practice60(n),play=score=>noteGame60(n,score)
   check(mark63[n]===high[n]&&need63[n]===count[n]&&target(n)<high[n]&&high[n]<=scoreLimit[n],'rules '+n)
   g.training60[n]={wins:75,level61:4,pace:3}
   for(let t=0;t<15;t++)play(0)
   check(read().level===4&&read().bonus===45&&read().pace===0,'legacy legend '+n)
   g.training60[n]={wins:74,level61:3,pace:2}
   play(high[n])
   check(read().wins===75&&read().level===3&&read().stars63===1,'pre-6.3 partial Usta '+n)
   for(let t=0;t<12;t++)play(target(n))
   check(read().level===3&&read().form63==='000000000000','expired '+n)
   delete g.training60[n]
   for(let t=0;t<30;t++)play(high[n])
   check(read().level===3&&read().form63==='','before Usta '+n)
   for(let t=0;t<count[n];t++)play(high[n])
   check(read().level===3&&read().stars63===count[n],'before 75 '+n)
   for(let t=0;t<100;t++)play(high[n]-1)
   check(read().level===3&&read().stars63===0,'wins alone '+n)
   // Only the newest twelve completed rounds count. A miss displaces an old star.
   play(high[n])
   for(let t=0;t<12-count[n];t++)play(0)
   for(let t=0;t<count[n]-2;t++)play(high[n])
   play(0)
   check(read().form63.length===12&&read().stars63===count[n]-1,'full history '+n)
   play(high[n])
   check(read().stars63===count[n]-1&&read().level===3,'rolling history '+n)
   play(high[n])
   check(read().stars63===count[n]&&read().level===4,'promotion '+n)
   for(let t=0;t<12;t++)play(0)
   check(read().level===4&&read().stars63===0&&read().xp===16,'permanent rank '+n)
   check(gameTitle62(n).includes('legend62'),'automatic entry '+n)
  }
  Object.assign(g,{event:null,job:0,here:routesByJob[0],used:[],energy:100,money:100000,level:30})
  g.training60[0]={wins:74,level61:3,pace:3}
  for(let t=0;t<4;t++)noteGame60(0,7)
  g.training60[1]={wins:75,level61:4,pace:3}
  commit()
  return games.length
 })
 assert.equal(formTests,10)
 await page.reload();await tap('.resume')
 assert.deepEqual(await ev(()=>[practice60(0).level,practice60(0).wins,practice60(0).form63,practice60(1).level]),[3,78,'1111',4])
 await ev(()=>gamePage(0,''))
 await shot('quality')
 assert.equal(await page.locator('.form63 .hit63').count(),4)
 assert.equal(await page.locator('.dots63 span').count(),12)
 assert.match(await page.locator('.form63').innerText(),/Son 12 tur · 7\+ puan/)
 await tap('.brief .infoDot')
 assert.match(await page.locator('.tipBox').innerText(),/son 12 Usta turunda 5 yıldız/)
 await shot('quality-guide')
 await page.locator('.tipBox .btn').tap()
 await ev(()=>finish(0,7))
 assert.equal(await page.locator('.unlock61').count(),1)
 await page.reload();await tap('.resume')
 assert.deepEqual(await ev(()=>[practice60(0).level,practice60(0).stars63,practice60(1).level]),[4,5,4])
 await ev(()=>gamePage(0,''))
 await tap('#pane button.wide')
 assert.equal(await page.locator('#popup.playing .legend62').count(),1)
 await shot('automatic')
 await ev(()=>closePage())
 assert.deepEqual(errors,[])`)
new Function('require','__dirname',test)(require,__dirname)
