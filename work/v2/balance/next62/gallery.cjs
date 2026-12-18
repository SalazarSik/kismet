// Local mobile UI gallery from the same build as the balance report.
const fs=require('node:fs'),path=require('node:path')
process.chdir(__dirname)
const panels=[
 ['İstanbul','webkit-390-atlas-city','Semtler ve etkinlik türleri'],
 ['Arama','webkit-390-atlas-search','Semt veya etkinlik adına göre bul'],
 ['Yol','webkit-390-atlas-quote','Üsküdar · Kampüs ve mahalle sofrası'],
 ['Efsane','webkit-390-atlas-legend','Aynı oyun · 75 başarıdan sonra'],
 ['Güven','webkit-390-social-trust','İlişkide güven ve verilen sözler'],
 ['Yüzleşme','webkit-390-social-found','Gizli buluşma duyulursa'],
 ['Kira','webkit-390-rent-contract','İlk ödeme ve depozito'],
 ['Eşinle konuş','webkit-390-rent-discuss','Taşınmaya birlikte karar verin'],
 ['Ev arkadaşı','webkit-390-rent-vacant','Boş odaya yeni birini bul']
]
const dest='../../../../outputs/Kismet-6.2-Onizleme.html'
const main=panels.map(([title,name,note],n)=>'<figure><img src="data:image/png;base64,'+fs.readFileSync(name+'.png','base64')+'" alt="'+title+'"><figcaption>'+note+'</figcaption></figure>').join('')
const nav=panels.map(([title],n)=>'<button onclick="page('+n+')">'+title+'</button>').join('')
fs.mkdirSync(path.dirname(dest),{recursive:true})
fs.writeFileSync(dest,'<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kısmet · 6.2</title><style>*{box-sizing:border-box}body{font:16px/1.35 system-ui,-apple-system,"Segoe UI",sans-serif;margin:0;background:#101f44;color:white;text-align:center}h1{font-size:20px;margin:10px}nav{display:flex;justify-content:center;flex-wrap:wrap;gap:5px;margin:6px auto}button{cursor:pointer;font:600 14px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;min-height:40px;background:#203969;color:#e9f3ff;border:none;border-radius:14px;padding:4px 11px}button[aria-pressed=true]{color:#122346;background:#ffcd68}figure{margin:10px auto 0}img{max-height:calc(100dvh - 238px);max-width:95vw;border-radius:18px}figcaption{color:#dceaff;font-weight:600}</style><h1>Kısmet · 6.2</h1><nav>'+nav+'</nav>'+main+'<script>function page(n){document.querySelectorAll("figure").forEach((x,i)=>x.hidden=i!==n);document.querySelectorAll("button").forEach((x,i)=>x.setAttribute("aria-pressed",i===n))}page(0)</script></html>')
