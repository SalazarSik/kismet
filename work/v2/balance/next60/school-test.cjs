'use strict'
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
process.chdir(path.resolve(__dirname,'../..'))
const launchOptions=require('./browser.cjs')
const {chromium,webkit}=require('playwright-core')
function snapshot(){
 if(process.argv.includes('--built'))return fs.readFileSync('balance/next60/Kismet.html','utf8')
 let src=fs.readFileSync('build.cjs','utf8').replace("require('./identity/brand.cjs')",'').replace(/^fs\.writeFileSync.*$/m,'return file')
 for(const name of fs.readdirSync('.').filter(f=>/60\.(js|css)$/.test(f))){
  const base=name.split('.')[0]
  if(name.endsWith('.js')&&!src.includes("'"+base+"'"))src=src.replace("'school53'","'school53','"+base+"'")
  if(name.endsWith('.css')&&!src.includes("'"+name+"'"))src=src.replace("read('dynasty59.css')","read('dynasty59.css')+read('"+name+"')")
 }
 return new Function('require',src)(require('node:module').createRequire(path.resolve('build.cjs')))
}
const html=snapshot()
async function test(engine,browser,width){
 const height=width===320?568:width===375?667:844,errors=[]
 const p=await browser.newPage({offline:true,viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:'reduce'})
 p.on('pageerror',e=>{console.error(e.stack);errors.push(e.message)})
 p.setDefaultTimeout(9000)
 const pageURL='https://school.invalid/'
 const legacyURL=pageURL+'legacy'
 await p.route('**/*',r=>[pageURL,legacyURL].includes(r.request().url())?r.fulfill({contentType:'text/html; charset=utf-8',body:r.request().url()===legacyURL?fs.readFileSync('balance/next59/Kismet.html','utf8'):html}):r.abort())
 const tap=selector=>p.locator(selector).first().tap()
 const prefix=path.resolve(__dirname,'school-'+engine+'-'+width+'-')
 const screen=async(name,modal=false)=>{
  const metrics=await p.evaluate(()=>{
   const root=document.querySelector('dialog.tipBox[open]')||pop
   const nodes=[...root.querySelectorAll('div,span,button,.between')].filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+3)
   return {width:root.scrollWidth-root.clientWidth,scroll:root.scrollHeight-root.clientHeight,overflow:nodes.map(e=>e.className)}
  })
  if(width===390||width===320||metrics.scroll>2||metrics.overflow.length)await p.screenshot({path:prefix+name+'.png'})
  assert.equal(metrics.width,0,name)
  assert.deepEqual(metrics.overflow,[],name)
  if(!modal&&metrics.scroll>2)console.log(engine,width,'vertical scroll',metrics.scroll,name)
 }
 const resume=async()=>{await p.reload();await tap('.resume')}
 try{
  await p.goto(pageURL)
  await p.getByRole('button',{name:'Yeni hayat'}).tap()
  await tap('.a6')
  await tap('.child54 .btn.fill')
  await screen('campus')
  await tap('.hud53 .infoDot');await screen('guide',true);await tap('.tipBox .btn')
  await tap('.dashboard60 button');await screen('score',true);await tap('.tipBox .btn')
  if(width===390){
   await tap('.pbell');await screen('countdown')
   const seq=await p.locator('.bellSeq span').allTextContents()
   await p.locator('.pad52').first().waitFor()
   for(const val of seq)await p.locator('.pad52').nth(Number(val)-1).tap()
   assert.equal(await p.evaluate(()=>g.school52.played),1)
   await p.evaluate(()=>{g.school52.played=null;g.school52.campus.acts=[];schoolRefresh()})
  }
  await tap('.pfood');await tap('.answer53');await screen('canteen')
  assert.deepEqual(await p.evaluate(()=>{const c=g.school52.campus;return [c.cash,c.joy,...c.bonds]}),[130,2,3,0])
  await tap('.desk53 .btn.wide');await tap('.desk53 .btn.wide')
  await screen('quiz')
  assert.equal(await p.locator('.answer53.out60').count(),1)
  for(let n=0;n<2;n++){
   const pos=await p.evaluate(()=>question53(g.school52,g.school52.campus.answers.length).right)
   await p.locator('.answer53').nth(pos).tap()
   if(!n)await resume()
   await screen('feedback');await tap('.desk53 .btn.wide')
  }
  await screen('hunt')
  if(width===390){
   for(let j=0;j<16;j++){
    const pos=await p.evaluate(()=>{const b=g.school52,q=hunt56(b);return q.board.indexOf(q.order[b.campus.found])})
    if(j%4===0)await screen('hunt'+j)
    await p.locator('.token56').nth(pos).tap()
    if(!j)await resume()
   }
   assert.equal(await p.evaluate(()=>g.school52.campus.joy),4)
  }else{
   for(let n=0;n<3;n++){
    const pos=await p.evaluate(()=>{const b=g.school52,q=hunt56(b);return q.board.findIndex(j=>j!==q.order[b.campus.found])})
    await p.locator('.token56').nth(pos).tap()
   }
   assert.equal(await p.evaluate(()=>g.school52.campus.joy),2)
  }
  await tap('.desk53 .btn.wide');await screen('story')
  await tap('.hud53 .infoDot');await screen('short',true);await tap('.tipBox .btn')
  await p.locator('.answer53').nth(1).tap();await screen('storyResult')
  await tap('.desk53 .btn.wide')
  await tap('.pbook');await screen('book')
  assert.deepEqual(await p.evaluate(()=>{const b=g.school52,c=b.campus;return [c.prep,gradeBonus60(c),avg53(c)]}),[2,18,100])
  const advance=async(year,page)=>p.evaluate(([year,page])=>{
   const b=g.school52,c=b.campus
   for(let n=0;n<500;n++){
    if(!b.result&&year53(b)===year&&c.page===page)break
    if(b.result)newYear53(b)
    else if(c.page==='map')quiz53(b)
    else if(c.page==='quiz'&&!c.feedback)answer53(b,question53(b,c.answers.length).right)
    else if(c.page==='hunt')endHunt56(b)
    else if(c.page==='social')social53(b,1)
    else if(c.page==='habit')remember55(b,1)
    else if(c.page==='summer')chooseSummer54(b,1)
    else if(c.page==='story')classChoice(1)
    else continue53(b)
   }
   schoolRefresh()
   return [year53(b),c.page]
  },[year,page])
  assert.deepEqual(await advance(4,'map'),[4,'map'])
  await tap('.plesson');await tap('.desk53 .btn.wide');await tap('.pbook');await tap('.desk53 .btn.wide')
  await screen('middle')
  await tap('.desk53 .btn.wide')
  await screen('test')
  assert.deepEqual(await p.evaluate(()=>{const b=g.school52;return [questions54(b),new Set([0,1,2].map(k=>question53(b,k).subject)).size,mark56(b,2),mark56(b,3)]}),[3,3,97,100])
  assert.deepEqual(await advance(4,'habit'),[4,'habit'])
  await tap('.answer53');await screen('tendency')
  assert.ok((await p.locator('.awarded60').innerText()).includes('İçe kapanık'))
  assert.deepEqual(await advance(8,'story'),[8,'story'])
  await screen('stream');await tap('.hud53 .infoDot');await screen('streamHelp',true);await tap('.tipBox .btn')
  assert.deepEqual(await advance(11,'story'),[11,'story'])
  assert.deepEqual(await p.evaluate(()=>{const b=g.school52,c=b.campus;return [c.grades.length,avg53(c),c.score,c.answers.length]}),[20,100,447,8])
  await tap('.answer53');await screen('result');await tap('.desk53 .btn.wide')
  await screen('dream',true);await tap('.grad54 .btn.wide')
  assert.equal(await p.evaluate(()=>age()),18)
  if(width===390){
   // Real 5.9 save paused on a 1-question middle-school paper with a book bonus.
   await p.evaluate(()=>localStorage.clear())
   await p.goto(legacyURL)
   await p.getByRole('button',{name:'Yeni hayat'}).tap()
   await tap('.a6');await tap('.child54 .btn.fill')
   assert.deepEqual(await advance(4,'map'),[4,'map'])
   const old=await p.evaluate(()=>{
    const b=g.school52
    visit53(b,'book');quiz53(b)
    const q=question53(b,0)
    answer53(b,(q.right+1)%3)
    return {json:JSON.stringify(g),n:questions54(b),q}
   })
   assert.equal(old.n,1)
   await p.goto(pageURL)
   await p.evaluate(json=>{chooseSlot(1);localStorage.setItem(keyFor(1),json);openLife(1)},old.json)
   await resume()
   assert.deepEqual(await p.evaluate(()=>[questions54(g.school52),question53(g.school52,0)]),[1,old.q])
   await tap('.desk53 .btn.wide')
   assert.deepEqual(await p.evaluate(()=>{const b=g.school52;quiz53(b);return [b.campus.grades.at(-1),questions54(b)]}),[8,3])
  }
  assert.deepEqual(errors,[])
  console.log(engine,width,'school OK')
 }catch(e){await p.screenshot({path:prefix+'failed.png'});throw e}
 finally{await p.close()}
}
;(async()=>{
 for(const engine of process.argv.includes('--fast')?[webkit]:[webkit,chromium]){
  const b=await engine.launch(launchOptions(engine))
  try{for(const w of process.argv.includes('--fast')?[390]:[390,320,375,430])await test(engine.name(),b,w)}
  finally{await b.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1})
