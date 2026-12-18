const fs=require('fs'),crypto=require('crypto')
process.chdir(__dirname)
const read=f=>fs.readFileSync(f,'utf8').replace(/^\ufeff/,'').trim()
const sum=s=>crypto.createHash('sha256').update(s).digest('hex')
const label=process.argv[2]||'4.0.0'
if(!/^\d+\.\d+\.\d+$/.test(label))throw Error('version')
const out=process.argv[3]==='portable'?'../../outputs/Kismet-'+label+'-PWA/':process.argv[3]==='test'?'test-next/':'package/'
fs.mkdirSync(out,{recursive:true})
let boot=read('boot.txt').replace("register('./sw.js')","register('./sw.js',{updateViaCache:'none'})").replace('const page=await caches.match','setupUpdates();const page=await caches.match')
const {name,place}=require('../v2/title.json')
const body=read('body.txt')
let updates=read('updates.js').replace('__LABEL__',label)
let html=read('../../outputs/Kismet.html').replace('</head>',()=>read('setup.txt')+'<style>#releaseNotice{margin-bottom:12px}#versionActions:empty{display:none}</style></head>').replace('<div id="port">',()=>body+'<div id="port">').replace(/\ninit\(\)\s*<\/script>/,()=> '\n'+updates+'\n'+boot+'\n</script>')
html=html.replace("modal('Ayarlar',brandIdentity()+",()=>`modal('Ayarlar',brandIdentity()+option('refresh-cw','Güncellemeler','Sürüm '+currentLabel+(offered?' · Yeni sürüm var':''),updateCenter)+(hasLast()?option('rotate-ccw','Güncelleme öncesi kaydım','Son sürüm geçişinden önceki ilerleme',restoreLast):'')+`)
if(!html.includes("option('refresh-cw','Güncellemeler'")||!html.includes('function launch()'))throw Error('missing update screen')
const build=sum(html).slice(0,16);html=html.replace('__ID__',build)
const source=html.split('<script>')[1].split('</script>')[0].replace(/\r\n?/g,'\n')
new Function(source)
// Only the bundled script may execute, including when restored from the offline cache.
const hash=crypto.createHash('sha256').update(source).digest('base64')
const policy="default-src 'self'; script-src 'sha256-"+hash+"'; worker-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; object-src 'none'; base-uri 'none'; frame-src 'none'; form-action 'none'"
html=html.replace('<head>',()=>'<head><meta http-equiv="Content-Security-Policy" content="'+policy+'">')
fs.writeFileSync(out+'index.html',html)
// Keep the checked download separate from HTML that a host can decorate.
fs.writeFileSync(out+'oyun.bin',html)
const meta={label,build,sha:sum(html),bytes:Buffer.byteLength(html)}
fs.writeFileSync(out+'surum.json',JSON.stringify(meta))
for(const name of ['kismet-180.png','kismet-192.png','kismet-512.png'])fs.copyFileSync('web/'+name,out+name)
const manifest=JSON.parse(read('web/manifest.webmanifest'))
manifest.name=name;manifest.short_name=name;manifest.description=require('../v2/identity/brand.json').tr.description
fs.writeFileSync(out+'manifest.webmanifest',JSON.stringify(manifest))
fs.writeFileSync(out+'sw.js',read('worker-next.js').replace('__IDENTITY__',sum(['kismet-180.png','kismet-192.png','kismet-512.png','manifest.webmanifest'].map(f=>sum(fs.readFileSync(out+f))).join('')).slice(0,10)))
fs.writeFileSync(out+'_headers','/*\n  Cache-Control: private, no-cache, must-revalidate\n  Referrer-Policy: no-referrer\n  X-Content-Type-Options: nosniff\n  X-Robots-Tag: noindex, nofollow\n  Content-Security-Policy: '+policy+'\n')
console.log(meta)
