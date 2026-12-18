// Basket at the neighbourhood court. One release per shot, measured in normalized court coordinates.
games.push('Saha 34')
rules.push('Topa dokun ve parmağını potaya doğru sürükle. Noktalar atışının izleyeceği yolu gösterir. Yönü ve mesafeyi ayarlayıp bırak. On atışta altı basket hedefle.')
acts.push('Serbest atış')
gameIcons.push('ball60')
placesFor.push('Saha')
scoreLimit.push(10)
function hoops(){
 modal(gameTitle62(9),hud+'<canvas id="court" aria-label="Topu çembere doğru sürükle ve bırak"></canvas><b id="courtHint">Topu potaya doğru kaydır ve bırak</b>',null,'playing courtGame')
 const canvas=$('court'),x=canvas.getContext('2d')
 const level=pace60(9),travel=[0,27,48,69][level],speed=[0,.82,1.06,1.25][level]
 const hoopAt=(t,n)=>level?180+travel*Math.sin(n*2.1+t*speed):[180,110,251,146,277,77,212,100,245,163][n%10]
 let ring=180,score=0,shots=0,drag=null,flight=null,clock=0,flash=0,caption=''
 const orange='#ff8640',ink='#152d44'
 const circle=(a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,Math.PI*2);x.fill()}
 function line(a,b,c,d,color,w=2){x.beginPath();x.strokeStyle=color;x.lineWidth=w;x.moveTo(a,b);x.lineTo(c,d);x.stroke()}
 function oval(a,b,w,h,c,size){x.beginPath();x.ellipse(a,b,w,h,0,0,2*Math.PI);x.lineWidth=size;x.strokeStyle=c;x.stroke()}
 const loc=e=>{const r=canvas.getBoundingClientRect();return {a:360*(e.clientX-r.left)/r.width,b:540*(e.clientY-r.top)/r.height}}
 const aim=e=>{
  const now=loc(e),dx=now.a-drag.start.a,dy=now.b-drag.start.b
  return {a:clamp(180+dx*1.32,360),b:Math.max(45,Math.min(462,462+dy*1.85))}
 }
 canvas.onpointerdown=e=>{
  if(flight||drag)return
  const {a,b}=loc(e);if(Math.hypot(a-180,b-462)>66)return
  canvas.setPointerCapture(e.pointerId);drag={a:180,b:462,start:{a,b},id:e.pointerId}
 }
 canvas.onpointermove=e=>{if(drag?.id===e.pointerId)Object.assign(drag,aim(e))}
 canvas.onpointercancel=()=>drag=null
 canvas.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return
  const point=aim(e);drag=null
  if(point.b>398)return
  flight={...point,t:0,hit:false,shot:shots};shots++;tone(300,.07)
 }
 function arc(p,t){return [180+(p.a-180)*t,462+(p.b-462)*t-585*t*(1-t)]}
 function ball(a,b,r,angle){
  x.save();x.translate(a,b);x.scale(1,canvas.width*1.5/canvas.height);x.rotate(angle);circle(0,0,r+1.7,ink);circle(0,0,r,orange)
  x.beginPath();x.arc(0,0,r,0,Math.PI*2);x.clip()
  line(-r,0,r,0,ink,1.8);line(0,-r,0,r,ink,1.8)
  oval(-1.13*r,0,.73*r,r,ink,1.8);oval(1.13*r,0,.73*r,r,ink,1.8)
  circle(-r*.46,-r*.5,r*.28,'#ffffff44');x.restore()
 }
 frameLoop(dt=>{
  clock+=dt;ring=hoopAt(clock,flight?.shot??shots);flash=Math.max(0,flash-dt)
  const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(2,devicePixelRatio||1)
  if(!w||!h)return
  if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
  x.setTransform(canvas.width/360,0,0,canvas.height/540,0,0)
  const sky=x.createLinearGradient(0,0,0,280);sky.addColorStop(0,'#70bcdc');sky.addColorStop(1,'#ffdfa4');x.fillStyle=sky;x.fillRect(0,0,360,300)
  x.save();x.translate(291,49);x.scale(1,canvas.width*1.5/canvas.height);circle(0,0,26,'#fff1bb');x.restore()
  for(let j=0;j<12;j++){
   const left=j*32-10,top=134+(j*67)%88
   x.fillStyle=['#c87869','#e6a57a','#f4c499','#9aacba'][j%4];x.fillRect(left,top,31,160)
   for(let a=0;a<2;a++)for(let b=top+9;b<278;b+=21){x.fillStyle='#34526f88';x.fillRect(left+5+13*a,b,8,13)}
   line(left-1,top,left+32,top,'#844650',4)
  }
  for(let a=0;a<400;a+=40){circle(a,274,34,'#397b68');circle(a+10,259,22,'#579564')}
  for(let a=0;a<380;a+=18)line(a,214,a,290,'#23394c66',1)
  line(0,214,360,214,ink,3)
  x.fillStyle='#327f8c';x.fillRect(0,288,360,252)
  x.fillStyle='#da704a';x.beginPath();x.moveTo(122,300);x.lineTo(238,300);x.lineTo(290,440);x.lineTo(70,440);x.closePath();x.fill();x.strokeStyle='#ffebc9';x.stroke()
  oval(180,440,110,45,'#fff3d2',3);line(0,300,360,300,'#fff3d2',3)
  line(ring,130,ring,288,ink,9)
  x.fillStyle='#fff9e9ed';x.fillRect(ring-63,92,126,83);x.strokeStyle=ink;x.lineWidth=4;x.strokeRect(ring-63,92,126,83)
  x.strokeStyle='#e35d39';x.strokeRect(ring-26,128,52,35)
  const net=flight?.hit&&flash>0?9*Math.sin(flash*21):0
  for(let j=-4;j<=4;j++){line(ring+j*6,170,ring+(j-1)*4+net,209,'#fff9ec',1.6);line(ring+j*6,170,ring+j*4+net,209,'#fff9ec',1.3)}
  oval(ring,170,27,7,'#db4626',4)
  if(drag&&level){const future=hoopAt(clock+1.05,shots);oval(future,170,21,6,'#693917',5);oval(future,170,21,6,'#ffdb56',3)}
  if(drag)for(let j=1;j<=12;j++){const [a,b]=arc(drag,j/12);circle(a,b,j===12?6:3,'#fff9dd')}
  if(!flight){oval(180,491,34,6,'#16395577',7);ball(180,462,30,0)}
  else{
   const f=flight,prior=f.t;f.t+=dt/1.05
   if(prior<1&&f.t>=1){
    const hitX=hoopAt(clock-(f.t-1)*1.05,f.shot)
    f.hit=Math.hypot((f.a-hitX)/(22+level),(f.b-170)/(30+level))<=1
    if(f.hit)score++
    caption=f.hit?'Basket!':f.b<151?'Fazla hızlı':f.b>189?'Kısa düştü':f.a<ring?'Soldan kaçtı':'Sağdan kaçtı'
    flash=.62;tone(f.hit?890:130,.16)
   }
   const [a,b]=arc(f,f.t),bounce=f.t>1&&!f.hit&&Math.abs(f.a-ring)<36&&Math.abs(f.b-170)<34
   const t=f.t-1
   ball(bounce?f.a+Math.sign(f.a-ring||1)*120*t:a,bounce?f.b-300*t+950*t*t:b,Math.max(12,30-18*f.t),f.t*7)
   if(f.hit){x.beginPath();x.ellipse(ring,170,27,7,0,0,Math.PI);x.strokeStyle='#df4626';x.lineWidth=5;x.stroke()}
   if(f.t>1.63){
    if(shots>=10){finish(9,score);return true}
    flight=null
   }
  }
  if(flash){x.fillStyle='#112745dc';x.fillRect(60,316,240,51);x.fillStyle='#fff';x.textAlign='center';x.font='900 22px system-ui';x.fillText(caption,180,350)}
  $('status').textContent='Atış '+Math.min(10,shots+(flight?0:1))+'/10';$('score').textContent=score+' basket'
 })
}
