// Local mobile UI gallery from the same build as the balance report.
const fs=require('node:fs'),path=require('node:path')
process.chdir(__dirname)
const panels=[
 ['Efsane hedefi','webkit-390-mastery-quality','Kahve · son 12 Usta turunda en az 5 yıldız'],
 ['Efsane modu','webkit-390-mastery-automatic','Aynı etkinlikte otomatik açılır'],
 ['Harita','webkit-390-discover-atlas','Harita → Keşif'],
 ['İstanbul defteri','webkit-390-discover-start','18 semt · 18 farklı etkinlik'],
 ['Yolculuk','webkit-390-discover-destination','Etkinlik ve ulaşım giderleri ayrı'],
 ['İlk damga','webkit-390-discover-first','Semte özgü etkinliği bitir'],
 ['Biletler','webkit-390-discover-tickets','3 damga · 3 ücretsiz biniş'],
 ['İndirim','webkit-390-discover-reward-12','12 damga · tek binişlerde %25 indirim'],
 ['Tamamlandı','webkit-390-discover-complete','18 damga · yolculuk başına 2 enerjiye kadar tasarruf']
]
const dest='../../../../outputs/Kismet-6.3-Onizleme.html'
const main=panels.map(([title,name,note],n)=>'<figure><img src="data:image/png;base64,'+fs.readFileSync(name+'.png','base64')+'" alt="'+title+'"><figcaption>'+note+'</figcaption></figure>').join('')
const nav=panels.map(([title],n)=>'<button onclick="page('+n+')">'+title+'</button>').join('')
fs.mkdirSync(path.dirname(dest),{recursive:true})
fs.writeFileSync(dest,'<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kısmet · 6.3</title><style>*{box-sizing:border-box}body{font:16px/1.35 system-ui,-apple-system,"Segoe UI",sans-serif;margin:0;background:#101f44;color:white;text-align:center}h1{font-size:20px;margin:10px}nav{display:flex;justify-content:center;flex-wrap:wrap;gap:5px;margin:6px auto}button{cursor:pointer;font:600 14px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;min-height:40px;background:#203969;color:#e9f3ff;border:none;border-radius:14px;padding:4px 11px}button[aria-pressed=true]{color:#122346;background:#ffcd68}figure{margin:10px auto 0}img{max-height:calc(100dvh - 238px);max-width:95vw;border-radius:18px}figcaption{color:#dceaff;font-weight:600}</style><h1>Kısmet · 6.3</h1><nav>'+nav+'</nav>'+main+'<script>function page(n){document.querySelectorAll("figure").forEach((x,i)=>x.hidden=i!==n);document.querySelectorAll("button").forEach((x,i)=>x.setAttribute("aria-pressed",i===n))}page(0)</script></html>')
