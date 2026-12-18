const games=['Sipariş saati','Hafıza atölyesi','Olta zamanı','Park koşusu'],rules=[
'Tarifteki malzemelere soldan sağa sırayla dokun. Yanlış seçim sadece o bardağı sıfırlar. 25 saniyede 8 siparişe kadar hazırla. Her bardak 390 ₺.',
'Yanan kareleri izle. Sıra sana gelince aynı karelere aynı sırayla dokun. Beş turun her birinde dizi biraz uzar. Her doğru dizi +3 bilgi.',
'Balıkları izle. Ekrana dokunduğun noktadan olta dikey inecek. Balığın hareketini hesaba kat. 7 atışın var.',
'Koşucu kendiliğinden ilerler. Engeller yaklaşınca dokun veya boşluğa bas. Basılı tutarsan daha yükseğe zıplarsın. Parkur hızlanır. 24 engel veya 3 çarpışma sonunda koşu biter.']
const hud='<div class="between"><b id="status"></b><span class="badge" id="score"></span></div>'
function coffee(){
let foods=['Kahve','Süt','Kakao','Buz','Şurup','Krema'],recipes=[['Latte',0,1,5],['Buzlu mocha',3,0,1,2],['Frappe',0,3,4,5],['Sıcak çikolata',1,2,5],['Vanilyalı latte',4,0,1],['Buzlu kahve',3,1,0],['Kakaolu süt',2,1,4],['Kremalı mocha',0,2,1,5]],s=0,pos=1,recipe,until
let cups=foods.map((f,j)=>'<svg viewBox="0 0 50 50" width="42" height="42" stroke="#302940" stroke-width="2.6" stroke-linejoin="round">'+[
'<path d="M35 17Q58 18 35 32" fill="#fff"/><path d="M5 15H38L35 34Q21 48 8 34Z" fill="#ffce7c"/><ellipse cx="21" cy="15" rx="16" ry="6" fill="#864c39"/>',
'<path fill="#fff" d="M16 6H34V15L39 21V44H11V21L16 15Z"/><path fill="#8dceff" d="M11 23H39V36H11ZM15 6H35V13H15Z"/>',
'<path d="M11 7H39V44H11Z" fill="#976043"/><path d="M25 7V42M11 19H39M11 31H39"/><path fill="#ff8983" d="M8 29L41 25V45H8Z"/>',
'<path d="M8 12L31 4 44 16 40 40 17 46 5 36Z" fill="#98dff7"/><path d="M8 12L20 22 44 16M20 22L17 46" fill="none"/><path d="M25 27L34 25" stroke="white"/>',
'<path d="M20 9H30V20Q41 21 41 31V44H9V31Q9 21 20 20Z" fill="#ed869b"/><path d="M17 5H33V12H17ZM10 28H40V38H10Z" fill="#ffd395"/>',
'<path d="M10 31C2 19 27 21 23 5Q36 12 32 18Q46 20 40 31" fill="white"/><path d="M6 29H44Q39 45 25 45T6 29Z" fill="#98d7ac"/>'
][j]+'</svg>')
modal(gameTitle62(0),hud+'<div class="panel col" style="text-align:center"><h2 id="dish"></h2><div id="cups" class="row"></div><small id="hint">Malzemeleri sırayla ekle.</small></div><div class="board">'+foods.map((t,j)=>btn(cups[j]+t,()=>add(j),'tile')).join('')+'</div>',null,'playing')
function order(){let old=recipe;do{recipe=pick(recipes)}while(old===recipe);pos=1;$('dish').textContent=recipe[0];paint()}
function paint(){$('cups').innerHTML=recipe.slice(1).map((f,j)=>'<div class="ingredient '+(j+1<pos?'done':'')+'">'+cups[f]+foods[f]+'</div>').join('');$('score').textContent=s+' / 8'}
function add(j){if(j!==recipe[pos]){pos=1;$('hint').textContent='Karıştı! Bu bardağa baştan başla.';tone(140);paint();return}
$('hint').textContent='Sıradaki malzemeyi ekle.';pos++;tone(390+pos*90);if(pos===recipe.length){s++;if(s===scoreLimit[0])return finish(0,s);order();$('hint').textContent='Servis edildi! Sıradaki sipariş…'}else paint()}
order();let remain=roundSeconds60(0),last=performance.now()
function tick(){let now=performance.now();if(!document.hidden)remain-=Math.min(200,now-last)/1000;last=now;$('status').textContent=Math.ceil(remain)+' saniye';if(remain<=0)return finish(0,s);until=requestAnimationFrame(tick)}
stopGame=()=>cancelAnimationFrame(until);tick()}
function memory(){
const beatMs=[750,650,590,530][pace60(1)]
let round=0,s=0,seq=[],active=false,pos=0,timers=[]
modal(gameTitle62(1),hud+'<div class="board memo">'+Array.from({length:9},(_,j)=>btn(j+1,()=>press(j),'tile')).join('')+'</div><div class="panel" id="hint">Diziyi izle.</div>',null,'playing')
let cells=Array.from(pop.querySelectorAll('.tile'))
const wait=(fn,ms)=>timers.push(setTimeout(fn,ms))
function light(j,ms){cells[j].classList.add('flash');tone(310+j*60,.2);wait(()=>cells[j].classList.remove('flash'),ms)}
function turn(){if(round===scoreLimit[1])return finish(1,s)
seq=Array.from({length:round+3},()=>Math.floor(Math.random()*9));pos=0;active=false
$('hint').textContent='Diziyi izle.';$('status').textContent='Tur '+(round+1)+' / 5';$('score').textContent=s+' doğru'
seq.forEach((v,k)=>wait(()=>light(v,Math.round(beatMs*.64)),350+k*beatMs))
wait(()=>{active=true;$('hint').textContent='Sıra sende · '+seq.length+' kare'},340+seq.length*beatMs)}
function press(j){if(!active)return;light(j,160)
if(j!==seq[pos]){tone(130);$('hint').textContent='Doğru sıra · '+seq.map(n=>n+1).join(' – ')}
else if(++pos===seq.length){s++;$('hint').textContent='Harika! Diziyi hatırladın.'}else{$('hint').textContent=pos+' / '+seq.length;return}
active=false;round++;wait(turn,1200)}
stopGame=()=>timers.forEach(clearTimeout)
const overlay=document.createElement('div')
$('status').textContent='Tur 1 / 5';$('score').textContent='0 doğru'
overlay.className='count60';overlay.setAttribute('role','status')
pop.querySelector('.memo').append(overlay)
let count=3
function countdown(){
 if(!count){overlay.remove();turn();return}
 overlay.textContent=count--;$('hint').textContent='Hazır ol';tone(440,.06);wait(countdown,600)
}
countdown()}
function arcade(n){
let fish=n===2
modal(gameTitle62(n),hud+'<canvas width="360" height="245" id="field" tabindex="0" aria-label="'+games[n]+'"></canvas><small>'+(fish?'Oltayı bırakacağın sütuna dokun.':'Süre yok. 24 engeli tamamla. Üçüncü çarpışmada koşu biter. Yüksek zıplamak için basılı tut.')+'</small>'+btn(fish?'Ortadan olta at':'Zıpla',()=>action(180)),null,'playing')
let c=$('field'),x=c.getContext('2d'),frame,prev=performance.now(),t=0,s=0,max=scoreLimit[n],ink='#302941',hit=0,life=3,steps=0,jump=0,vy=0,dist=0,v=173,line=null,bites=[],sand='#f5ca80'
let extraSky=0
function fitField(){
const w=c.clientWidth,h=c.clientHeight,scale=Math.max(w/360,Math.min(h/245,w/300)),height=Math.max(245,h/scale)
c.width=720;c.height=Math.round(height*2);extraSky=(height-245)*.72;x.setTransform(2,0,0,2,0,2*extraSky);x.imageSmoothingEnabled=false
}
fitField()
const rect=(a,b,w,h,color)=>{x.fillStyle=color;x.fillRect(Math.round(a),Math.round(b),w,h)}
const box=(a,b,w,h,color)=>{rect(a,b,w,h,ink);rect(a+2,b+2,w-4,h-4,color)}
const dot=(a,b,r,color)=>{x.fillStyle=color;x.beginPath();x.arc(a,b,r,0,7);x.fill()}
function scene(){
rect(0,-extraSky,360,245+extraSky,'#88dbfb');dot(288,34-extraSky*.5,19,'#ffe995')
rect(0,244,360,extraSky+2,fish?sand:'#e4ac7b')
for(let j=0;j<extraSky/40;j++){let b=-extraSky+18+j*39,a=(j*125+450-t*10%440)%440-60;rect(a,b,62,9,'#d6f5ff');rect(a+13,b-8,29,9,'#d6f5ff')}
for(let j=0;j<5;j++){let a=((j*121+500-(fish?t*5:dist*.07)%500)%500)-80,b=16+(j*19)%38;rect(a,b,58,7,'white');rect(a+12,b-7,24,9,'white')}
let y=fish?52:139
for(let j=0;j<25;j++){let a=j*17-(fish?0:(dist*.18)%17)-16,h=8+(j*31)%(fish?16:51);rect(a,y-h,17,h,'#78b3cc');rect(a+3,y-h+3,4,4,'#b8e7e8')}
rect(0,y,360,245-y,'#4fc4dc')
for(let j=0;j<24;j++)rect((j*89+t*19)%380-20,y+3+j%15,11,2,'#cefff6')
}
function swimmer(a,b,d,color){
x.save();x.translate(Math.round(a),Math.round(b));x.scale(d,1)
box(-12,-7,25,15,color);rect(-17,-6,6,13,ink);rect(-15,-3,5,6,color);rect(-5,-9,9,3,ink);rect(-5,5,9,3,ink);rect(4,-3,4,4,ink);rect(-7,-3,6,2,'#ffffcc');x.restore()}
for(let j=0;j<6;j++)bites.push({a:25+j*57,b:83+(j%3)*44,d:j%2?1:-1,v:(33+(j%3)*19+Math.random()*11)*tempo60(2),color:['#ff9b55','#fada59','#ff858d'][j%3]})
function lake(dt){
rect(0,100,360,148,'#329ec7');rect(0,150,360,98,'#277fae');rect(0,203,360,42,'#27628f')
for(let j=0;j<15;j++){let a=j*63%360;dot(a,218-(t*13+j*53)%143,2,'#7adddf');rect(a,222,32,25,sand);for(let z=0;z<3;z++)rect(a+z*5,224-(j*7+z*11)%24,4,29,'#238778')}
for(let b of bites){if(b.caught)continue;b.a+=dt*b.v*b.d;if(b.a>390)b.a=-25;if(b.a< -30)b.a=380;swimmer(b.a,b.b,b.d,b.color)}
if(!line)return
let l=line;l.b+=dt*(l.up?-270:200)
rect(l.a,0,2,l.b,'#fefae6');rect(l.a-6,50,14,7,'#f65949');rect(l.a-6,57,14,5,'white');rect(l.a-5,l.b,7,3,ink);rect(l.a-6,l.b-5,3,6,ink)
if(!l.up)for(let b of bites)if(Math.abs(l.b-b.b)<10&&Math.abs(l.a-b.a)<17){l.up=true;l.got=b;b.caught=true;tone(885,.2);break}
if(l.got)swimmer(l.a,l.b,1,l.got.color)
if(l.b>222)l.up=true
if(l.b<30){if(l.got){s++;l.got.caught=false;l.got.a=l.got.d===1?-18:378}
line=null;if(++steps===max)return true}
}
let obstacles=[],nextX=350,spawned=0,held=false,buffer=0
function spawn(){
 while(nextX<440&&spawned<max){
 const kind=spawned<2?0:pick(spawned>6?[0,1,2,3,2,3]:[0,1,2])
 const w=[22,33,39,49][kind],h=[27,34,40,27][kind]
 obstacles.push({x:nextX,w,h,kind,hit:false,passed:false})
 spawned++
 nextX+=w+Math.max(157,v*(.92+Math.random()*.42))
 }
}
function track(dt){
v=Math.min(322,173+steps*6.8)*tempo60(3)
 if(buffer>0&&jump<=0){vy=425;buffer=0;tone(480)}
 buffer-=dt
 dist+=v*dt;nextX-=v*dt
 vy-=(held&&vy>0?1130:1510)*dt;jump=Math.max(0,jump+vy*dt);if(!jump)vy=0
 for(const ob of obstacles)ob.x-=v*dt
 spawn()
rect(0,163,360,82,'#92cf81')
for(let j=0;j<6;j++){let a=j*85-(dist*.55)%85;rect(a,115,10,55,'#795055');dot(a+5,105,29,'#267663');dot(a+3,97,25,'#58b96b');dot(a-6,91,15,'#9cdb68')}
rect(0,182,360,62,'#e59463');rect(0,186,360,4,sand);rect(0,225,360,4,sand)
for(let j=0;j<9;j++)rect(j*56-dist%56,207,27,3,'#ffdbad')
let y=197-jump,pose=jump?7:Math.sin(dist*.15)*6
rect(53,197,29,4,'#985b54')
box(58+pose,y-15,10,16,'#5c5894');box(63+pose,y-6,11,6,'white');box(63-pose,y-15,10,16,'#5c5894');box(67-pose,y-6,10,6,'white')
box(55,y-34,22,22,hit>t?'#ff7272':'#46cfa9');box(52-pose,y-29,12,13,'#ffc390')
box(54,y-54,25,24,'#ffc390');rect(52,y-57,23,11,ink);rect(55,y-60,12,4,ink);rect(52,y-50,10,11,ink);rect(72,y-44,3,5,ink)
for(const ob of obstacles){
 const a=ob.x,w=ob.w,h=ob.h,b=197-h
 rect(a-3,197,w+6,3,'#975044')
 if(ob.kind===0||ob.kind===3){
 for(let j=0;j<(ob.kind===3?2:1);j++){let px=a+j*27
 box(px,190,22,7,'#ed5e39');box(px+4,180,14,12,'#ff693a');box(px+6,170,10,12,'#ff623a');rect(px+6,180,10,4,'white')}
 }else if(ob.kind===1){
 box(a+2,b+7,w-4,h-7,'#975d3d');box(a,b,w,h-8,'#ba7744')
 rect(a+5,b+10,w-10,4,'#ffcb7c');rect(a+14,b+2,5,h-12,'#8d4632')
 }else{
 box(a+3,b+8,7,h-8,'#f8d05c');box(a+w-10,b+8,7,h-8,'#f8d05c')
 box(a,b,w,18,'#fff4cc')
 for(let k=0;k<3;k++)rect(a+5+k*11,b+2,6,14,'#dc4d35')
 }
 if(!ob.hit&&a<75&&a+w>57&&jump<h-3){ob.hit=true;life--;hit=t+.23;tone(135,.12);if(!life)return true}
 if(!ob.passed&&a+w<55){ob.passed=true;steps++;if(!ob.hit){s++;tone(790,.05)}if(steps===max)return true}
 }
 obstacles=obstacles.filter(o=>o.x+o.w>=-4)
}
function loop(now){let dt=Math.min((now-prev)/1000,.04);prev=now;if(document.hidden)dt=0;t+=dt;scene();let done=fish?lake(dt):track(dt);$('status').textContent=fish?'Atış '+Math.min(steps+1,7)+' / 7':'Engel '+steps+' / '+max+' · '+life+' can';$('score').textContent=fish?s+' balık':s+' başarılı · '+(v/173).toFixed(1).replace('.',',')+'× hız';if(done)return finish(n,s);frame=requestAnimationFrame(loop)}
function action(a){if(fish){if(!line)line={a:clamp(a,358),b:31};else return}else if(jump<16)buffer=.105;else return;if(fish)tone(460)}
function key(e){if(e.code==='Space'){e.preventDefault();if(!e.repeat){held=true;action(180)}}}
c.onpointerdown=e=>{e.preventDefault();held=true;let b=c.getBoundingClientRect();action((e.clientX-b.left)*360/b.width)}
function release(){held=false}
if(!fish){
 const jumpBtn=pop.querySelector('.stack .btn')
 jumpBtn.onpointerdown=e=>{e.preventDefault();held=true;action(180)}
 jumpBtn.onclick=e=>{if(e.detail>0)e.stopPropagation()}
 jumpBtn.style.touchAction='none'
}
document.addEventListener('keyup',release);document.addEventListener('pointerup',release);document.addEventListener('pointercancel',release)
document.addEventListener('keydown',key)
stopGame=()=>{cancelAnimationFrame(frame);document.removeEventListener('keyup',release);document.removeEventListener('pointerup',release);document.removeEventListener('pointercancel',release);document.removeEventListener('keydown',key)};frame=requestAnimationFrame(loop)}

