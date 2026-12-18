'use strict'
const path=require('node:path'),{pathToFileURL}=require('node:url')
const {webkit,chromium}=require('playwright-core')
const assert=require('node:assert/strict')
process.chdir(__dirname)
const url=f=>pathToFileURL(path.resolve('../../../../outputs/Kismet-6.1-'+f+'.html')).href
async function test(engine,widths){
 const b=await engine.launch(require('../next60/browser.cjs')(engine))
 try{
 for(const width of widths){
  const pg=await b.newPage({isMobile:width<500,viewport:{width,height:844},offline:true,hasTouch:true})
  pg.setDefaultTimeout(8000)
  const errors=[]
  pg.on('pageerror',e=>errors.push(e.message))
  const check=async(id)=>{
   const [x,bad]=await pg.evaluate(()=>[document.documentElement.scrollWidth-document.documentElement.clientWidth,/undefined|NaN|\[object Object\]/.test(document.body.innerText)])
   assert.deepEqual(errors,[]);assert.equal(x,0,'overflow '+id+' '+x);assert.ok(!bad)
   if([390,1100].includes(width))await pg.screenshot({path:'report-'+width+'-'+id+'.png'})
  }
  await pg.goto(url('Denge'))
  assert.deepEqual(errors,[])
  for(let t=0;t<6;t++){
   await pg.locator('#pages button').nth(t).tap()
   if(t===2)await pg.selectOption('#track','Fen')
   if(t===4){
    assert.equal(await pg.locator('#profiles details').count(),333)
    await pg.selectOption('#plan','chat')
    await pg.selectOption('#origin','Aile dükkânı')
    assert.equal(await pg.locator('#profiles details').count(),1)
   }
   await check(t)
   if(t!==2&&t!==5){
    await pg.locator('#who button').nth(1).tap()
    await check(t+'paid')
    await pg.locator('#who button').nth(0).tap()
   }
  }
  await pg.goto(url('Onizleme'))
  for(let j=0;j<7;j++){
   await pg.locator('button').nth(j).tap()
   assert.equal(await pg.locator('figure:visible img').evaluate(img=>img.naturalWidth),390)
  }
  await check('screens')
  console.log('OK',engine.name(),width)
  await pg.close()
 }
 }finally{await b.close()}
}
;(async()=>{await test(webkit,[320,390]);await test(chromium,[1100])})().catch(e=>{console.error(e);process.exitCode=1})
