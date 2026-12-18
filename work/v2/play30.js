function beat(){
 modal(gameTitle62(6),hud+'<canvas id="music"></canvas><div id="drums">'+['A','S','D'].map((l,j)=>'<button style="background:'+['#b03d78','#006c84','#8151bb'][j]+'">'+l+'</button>').join('')+'</div>',null,'playing concert')
 const c=$('music'),x=c.getContext('2d'),pads=[...$('drums').children],palette=['#ff7eb7','#4fead6','#d4a0ff']
 let t=0,s=0,combo=0,pops=[],flashes=[0,0,0],next=0
 const pattern=[0,1,2,1,0,0,1,2,2,1,0,2,1,0,1,2, 0,2,0,1,2,1,1,0,1,0,2,0,2,1,0,1, 2,2,0,1,0,2,1,2,0,1,2,1,0,2,1,0]
 const notes=pattern.map((j,k)=>({j,time:1.8+k*.55/tempo60(6),done:false}))
 const windowSec=[.19,.18,.17,.16][pace60(6)],perfectSec=.068
 $('status').textContent='Şeritte yakala!'
 function flash(j,quality){
 const col=quality?palette[j]:'#ff405f'
 flashes[j]=quality?.26:-.26
 if(quality){s++;combo++}else combo=0
 const text=quality===2?'Kusursuz!':quality?'Güzel!':'Kaçtı!'
 $('status').textContent=text+(combo>1?' ×'+combo:'')
 pops.push({j,col,text,left:.48})
 tone(quality?[392,494,587][j]:100,.16)
 pads[j].animate([{boxShadow:'inset 0 0 25px '+col,transform:'scale(.91)'},{transform:'scale(1)'}],180)
 }
 function tap(j){
 const n=notes.find(n=>!n.done&&n.j===j&&Math.abs(t-n.time)<=windowSec)
 if(n){n.done=true;flash(j,Math.abs(t-n.time)<perfectSec?2:1)}else flash(j,0)
 }
 function key(e){const j=['KeyA','KeyS','KeyD'].indexOf(e.code);if(j>=0&&!e.repeat)tap(j)}
 document.addEventListener('keydown',key)
 pads.forEach((b,j)=>b.onpointerdown=e=>{e.preventDefault();tap(j)})
 c.onpointerdown=e=>{e.preventDefault();tap(Math.min(2,Math.floor(e.offsetX/c.clientWidth*3)))}
 frameLoop(dt=>{
 t+=dt
 const w=c.clientWidth,h=c.clientHeight,d=Math.min(3,devicePixelRatio||1),u=w/3
 if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d);x.scale(d,d)}
 const v=.5*h,strip=h*.77,band=h*.096,noteHeight=band*.92
 if(t>next){tone([196,247,294,247][Math.round(next/.55)%4],.18);next+=.55}
 x.fillStyle='#12132f';x.fillRect(0,0,w,h)
 for(let j=0;j<3;j++){
 const color=palette[j],a=u*j,f=flashes[j]
 x.fillStyle=color+'15';x.fillRect(a+2,0,u-4,h)
 x.fillStyle=(f<0?'#ff3344':color)+(Math.abs(f)>.07?'ae':'38');x.fillRect(a+2,strip-band/2,u-4,band)
 x.strokeStyle=color;x.lineWidth=2;x.strokeRect(a+2,strip-band/2,u-4,band)
 flashes[j]=Math.sign(f)*Math.max(0,Math.abs(f)-dt)
 }
 for(const n of notes){
 if(n.done)continue
 if(t-n.time>windowSec){n.done=true;flash(n.j,0);continue}
 const y=strip+v*(t-n.time)
 if(y< -noteHeight)continue
 x.fillStyle=x.shadowColor=palette[n.j];x.shadowBlur=18;x.beginPath();x.roundRect(u*n.j+10,y-noteHeight/2,u-20,noteHeight,Math.min(12,noteHeight/2));x.fill()
 x.shadowBlur=0;x.fillStyle='#ffffffad';x.fillRect(u*n.j+19,y-noteHeight*.3,u-38,3)
 }
 for(const p of pops){
 p.left-=dt;const r=(.48-p.left)*135,a=(p.j+.5)*u
 x.globalAlpha=clamp(p.left*4,1);x.fillStyle=p.col;x.font='900 17px system-ui';x.textAlign='center';x.fillText(p.text,a,strip-.12*h-r)
 for(let k=0;k<13;k++)x.fillRect(a+r*Math.cos(k*6.28/13),strip+r*Math.sin(k*6.28/13),5,5)
 x.globalAlpha=1
 }
 pops=pops.filter(p=>p.left>0)
 $('score').textContent=s+' / '+notes.length+' · '+Math.ceil(Math.max(0,notes.at(-1).time+.8-t))+' sn'
 if(t>notes.at(-1).time+.8){finish(6,s);return true}
 },()=>document.removeEventListener('keydown',key))
}
function cashier(){
 const cash=[5,10,20,50,100,200]
 let score=0,round=0,total,bill,sum,remain
 modal(gameTitle62(8),hud+'<div id="timerTrack"><div></div></div><div id="receipt" class="panel col"></div><div id="cashKeys">'+cash.map(v=>'<button class="tile">'+tl(v)+'</button>').join('')+'</div><b id="change">Para üstünü hazırla</b><div class="row">'+btn('Sıfırla',()=>{sum=0;draw()},'btn light fill')+btn('Teslim et',()=>deliver(false),'btn fill')+'</div>',null,'playing cashDesk')
 function draw(){$('receipt').innerHTML=pair('Alışveriş',tl(total))+pair('Verilen',tl(bill))+pair('Hazırladığın',tl(sum))}
 function start(){sum=0;remain=roundSeconds60(8);bill=pick([100,200,400,500]);total=5*(1+Math.floor(Math.random()*(bill/5-1)));$('score').textContent=score+' doğru';draw()}
 function deliver(timeout){
 const ok=!timeout&&sum===bill-total
 if(ok)score++
 tone(ok?760:142)
 if(++round===5){finish(8,score);return true}
 $('change').textContent=ok?'Tamam!':(timeout?'Süre bitti. ':'')+'Doğrusu '+tl(bill-total)+' idi.'
 start()
 }
 Array.from($('cashKeys').children).forEach((b,j)=>{
 const push=()=>{sum+=cash[j];draw();tone(410+45*j,.05)}
 b.onpointerdown=e=>{if(e.button===0){e.preventDefault();push()}}
 b.onclick=e=>{if(e.detail===0)push()}
 })
 start()
 frameLoop(dt=>{
 remain-=dt;if(remain<=0&&deliver(true))return true
 $('timerTrack').firstChild.style.width=remain*100/roundSeconds60(8)+'%'
 $('status').textContent='Müşteri '+(round+1)+'/5 · '+Math.ceil(remain)+' sn'
 })
}
