// Reuse the previous browser journey without modifying its snapshot or screenshots.
// --fast runs WebKit at 390px. Default covers 320/375/390/430 in both engines.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const base=path.resolve(__dirname,'../next60/school-test.cjs')
let test=fs.readFileSync(base,'utf8')
const replace=(a,b)=>{
 const updated=test.replace(a,b)
 assert.notEqual(updated,test,'Missing test hook '+a)
 test=updated
}
const snapshot=['next64','next63','next62'].find(name=>process.argv.includes('--'+name))||'next61'
replace(/function snapshot\(\)\{[\s\S]*?const html=snapshot\(\)/,"const html=fs.readFileSync('balance/"+snapshot+"/Kismet.html','utf8')")
replace('[20,100,447,8]','[20,100,442,8]')
replace("await screen('guide',true)", "await screen('guide',true);assert.match(await p.locator('.tipBox[open]').innerText(),/0\\/18 çalışma/)")
replace("await screen('middle')", "await screen('middle');assert.match(await p.locator('.dashboard60').innerText(),/22\\/80/)")
replace("await p.goto(legacyURL)",`
   // Transfer an actual 6.0 student with 3 study units, preserving 16/80 across reloads.
   const priorURL=pageURL+'prior'
   await p.route(priorURL,r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('balance/next60/Kismet.html','utf8')}))
   await p.goto(priorURL)
   await p.getByRole('button',{name:'Yeni hayat'}).tap()
   await tap('.a6');await tap('.child54 .btn.fill')
   assert.deepEqual(await advance(4,'map'),[4,'map'])
   await tap('.plesson');await tap('.desk53 .btn.wide');await tap('.pbook');await tap('.desk53 .btn.wide')
   assert.match(await p.locator('.dashboard60').innerText(),/16\\/80/)
   const prior=await p.evaluate(()=>JSON.stringify(g))
   await p.goto(pageURL)
   await p.evaluate(json=>{chooseSlot(1);localStorage.setItem(keyFor(1),json);openLife(1)},prior)
   await resume()
   assert.match(await p.locator('.dashboard60').innerText(),/16\\/80/)
   await p.evaluate(()=>localStorage.clear())
   await p.goto(legacyURL)`)
new Function('require','__dirname',test)(require('node:module').createRequire(base),__dirname)
