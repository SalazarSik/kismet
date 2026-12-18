// Offline review of the most crowded configurations. No access to player saves.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const read=name=>fs.readFileSync(path.join(__dirname,name+'.png'),'base64')
const districts=['Kadıköy','Beşiktaş','Levent','Beyoğlu','Üsküdar','Pendik','Bebek','Maslak','Sultangazi','Başakşehir','Esenyurt','Bağcılar','Fatih','Sarıyer','Gaziosmanpaşa','Nişantaşı','Bakırköy','Sultanbeyli']
const scenes=new Function(fs.readFileSync(path.join(__dirname,'../../neighborhood64.js'),'utf8')+'\nreturn localScenes64')()
assert.equal(scenes.length,districts.length)
const details={pitch:'webkit-390-pitch-aim',show:'places-theatre-webkit-390',metro:'visit-metro',garage:'visit-garage',mosque:'visit-mosque',trolley:'visit-trolley'}
function preview(id){
 if(!details[id])return null
 if(id==='pitch'||id==='show')return ['data:image/png;base64,'+read(details[id])]
 return Array.from({length:id==='metro'?13:5},(_,j)=>'data:image/jpeg;base64,'+fs.readFileSync(path.join(__dirname,'visit-'+id+'-'+j+'.jpg'),'base64'))
}
const screens=districts.map((name,d)=>({name,image:read('webkit-390-town-'+d),stops:scenes[d].map(({title,label,en,price,id})=>({title:id==='metro'?'Metroda 13 farklı karşılaşma':title,label,en,price,detail:preview(id)}))}))
const count=scenes.flat().length
const dest=path.resolve(__dirname,'../../../../outputs/Kismet-6.5-Haritalar.html')
fs.mkdirSync(path.dirname(dest),{recursive:true})
fs.writeFileSync(dest,`<!doctype html>
<html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kısmet · 18 semt</title>
<style>
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 75% 38%,#2d569a,#152c5b 51%,#0b1c41);color:#fff;font:16px/1.35 system-ui,sans-serif;min-height:100dvh}
main{min-height:100dvh;max-width:920px;margin:auto;padding:20px;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:42px}
header{color:#ffce70;letter-spacing:2px;font-size:.78rem;font-weight:800}h1{font-size:2.1rem;letter-spacing:-1px;margin:10px 0 4px}
p{color:#c3d5ef;margin:0 0 24px}nav{display:flex;gap:8px}
button,select{font:inherit;font-weight:700;border:0;color:white;background:#324c7e;border-radius:13px;min-height:44px;padding:8px 12px;cursor:pointer}
button:hover{background:#4264a5}select{min-width:0;flex:1;font-size:1.1rem;color:#182d59;background-color:#eff6ff;-webkit-text-fill-color:#182d59}nav button{width:45px;background:#3167d0}
aside{display:grid;gap:9px;margin:20px 0}article{background:#ffffff0e;border:1px solid #ffffff27;padding:14px;border-radius:16px}
article div{display:flex;gap:5px;align-items:baseline;justify-content:space-between;font-weight:700}
article small{color:#ffda91;font-size:.79rem;font-weight:700}article b{display:block;margin-top:6px}article button{flex:1;line-height:1.2;margin:10px 0 0;background:#ffcd6f;color:#172f57;font-size:.95rem;width:100%}
article button:hover{background:#ffdd99}footer{color:#b9ceef;font-size:.86rem}
figure{margin:0;display:grid;justify-items:center}img{display:block;max-width:100%;max-height:calc(100dvh - 40px);height:auto;box-shadow:0 18px 48px #0004;border-radius:22px}
@media(max-width:680px){main{height:100dvh;padding:8px 12px;gap:8px;display:flex;flex-direction:column;justify-content:center}section{display:contents}header,h1,p,footer{display:none}
nav,aside{flex:none}aside:has(article.active) article:not(.active){display:none}nav{order:-1;width:min(100%,400px)}figure{order:0;min-height:0;flex:1;width:100%;display:flex;justify-content:center;align-items:center}img{max-height:100%;border-radius:15px}aside{margin:0;order:1;width:min(100%,400px);gap:6px}article{padding:8px 12px;font-size:.9rem}article b{margin-top:2px}article button{margin:4px 0 0;min-height:37px}footer{order:2;font-size:.74rem}}
</style>
<main><section><header>KISMET　/　6.5</header><h1>İstanbul’un semtleri</h1><p>18 semt · ${count} ek etkinlik</p>
<nav><button aria-label="Önceki semt" id="prev">←</button><select id="town" aria-label="Semt"></select><button aria-label="Sonraki semt" id="next">→</button></nav>
<aside id="stops" aria-live="polite"></aside><footer>Örnek kayıtlar · Ev, iş ve proje konumları karaktere göre değişir.</footer></section>
<figure><img id="screen" alt="Semt haritası" width="390" height="844" style="width:auto"></figure></main>
<script>
const screens=${JSON.stringify(screens)},town=document.querySelector('#town'),shot=document.querySelector('#screen'),stops=document.querySelector('#stops')
screens.forEach(({name},n)=>town.add(new Option(name,n)))
function draw(i,selected=-1,scene=0){
 i=(i+screens.length)%screens.length
 const s=screens[i],extra=s.stops[selected]
 town.selectedIndex=i
 shot.alt=s.name+' · '+(extra?.title||'Harita')
 shot.src=extra?.detail?.[scene]||'data:image/png;base64,'+s.image
 stops.innerHTML=s.stops.map(({title,label,en,price,detail},j)=>'<article class="'+(j===selected?'active':'')+'"><div><small>'+label+'</small><small>−'+en+' enerji'+(price?' · −'+price+' ₺':'')+'</small></div><b>'+title+'</b><div>'+(j===selected&&detail?.length>1?'<button style="background:#d2e7ff" onclick="draw('+i+','+j+','+((scene+1)%detail.length)+')">Sahne '+(scene+1)+'/'+detail.length+' →</button>':'')+(detail?'<button onclick="draw('+i+','+(j===selected?-1:j)+')">'+(j===selected?'Haritayı göster':'Etkinliği göster')+'</button>':'')+'</div></article>').join('')
 history.replaceState(null,'','#'+i)
}
town.onchange=()=>draw(town.selectedIndex)
document.querySelector('#prev').onclick=()=>draw(town.selectedIndex-1)
document.querySelector('#next').onclick=()=>draw(town.selectedIndex+1)
document.onkeydown=e=>{if(e.target!==town&&['ArrowLeft','ArrowRight'].includes(e.key))draw(town.selectedIndex+(e.key==='ArrowLeft'?-1:1))}
draw(location.hash?Math.max(0,Number.parseInt(location.hash.slice(1))||0):7)
</script></html>`)
console.log(dest,count,'etkinlik')
