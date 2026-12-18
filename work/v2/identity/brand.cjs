// Render a single source of vector artwork on the web, in the PWA and for standalone delivery.
const fs=require('fs'),{Resvg}=require('@resvg/resvg-js'),dir=__dirname+'/',out=dir+'../../../outputs/Kismet/'
const read=f=>fs.readFileSync(dir+f,'utf8').trim()
const png=(svg,width)=>new Resvg(svg,{fitTo:{mode:'width',value:width}}).render().asPng()
fs.mkdirSync(out,{recursive:true})
const mark=read('boncuk.svg'),word=read('kismet.svg')
const app=mark.replace('<defs>',`<defs><radialGradient id="sky" cx=".34" cy=".15" r="1"><stop stop-color="#217edf"/><stop offset=".57" stop-color="#103cb2"/><stop offset="1" stop-color="#041643"/></radialGradient>`).replace('</defs>',`</defs><path fill="url(#sky)" d="M0 0H256V256H0Z"/><path fill="#6fc6ff" d="M19 112l4 -4 4 4 -4 4zM165 224l3 -3 3 3 -3 3zM157 20l3 -3 3 3 -3 3z"/>`)
for(const [key,s,w] of [['Kismet',word,2400],['Boncuk',mark,1200],['AppIcon',app,1024]]){
 fs.writeFileSync(out+key+'.svg',s)
 fs.writeFileSync(out+key+'.png',png(s,w))
}
for(const w of [180,192,512])fs.writeFileSync(dir+'../../iphone/web/kismet-'+w+'.png',png(app,w))
fs.writeFileSync(dir+'word-preview.png',png(word,570))
