// Keep the 6.0 regression script frozen. Reach the same Usta pace with the new threshold.
'use strict'
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const file=process.argv.slice(2).find(a=>!a.startsWith('--'))
const html=file?path.resolve(file):path.join(__dirname,'Kismet.html')
let code=fs.readFileSync(path.resolve(__dirname,'../next60/game60.cjs'),'utf8')
for(const [old,next] of [
 ["require('./browser.cjs')","require('../next60/browser.cjs')"],
 ["path.resolve('Kismet.html')",'html'],
 ['i<10;i++){noteGame60','i<30;i++){noteGame60']
]){
 assert.ok(code.includes(old),old)
 code=code.replace(old,next)
}
new Function('require','__dirname','html',code)(require,__dirname,html)
