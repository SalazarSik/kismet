// Başakşehir pickup match. The venue owns the price, season limit and initial save.
const pitchWins64=()=>Number.isSafeInteger(g?.pitch64)?clamp(g.pitch64,999):0
const pitchLevel64=()=>[2,6,12].filter(n=>pitchWins64()>=n).length
const pitchReward64=goals=>({heart:2+goals,mood:2+2*goals+(goals>=2?2:0)})
function pitch64(paid=14){
 modal('Halı saha maçı',
  '<canvas id="pitchField64" aria-hidden="true"></canvas>'+
  '<button id="pitchGoal64" aria-label="Topu kaleye sürükle. Klavyede sağ ve sol ile yönü, yukarı ve aşağı ile gücü ayarla. Enter ile vur."></button>'+
  '<div class="pitchHud64"><div><b id="pitchShot64">Şut 1/3</b><i></i><i></i><i></i><span id="pitchScore64">0 gol</span></div>'+
  '<button id="pitchPause64" aria-label="Duraklat"><svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor"><rect x="3" y="2" width="4" height="14" rx="1"/><rect x="11" y="2" width="4" height="14" rx="1"/></svg></button></div>'+
  '<div id="pitchPower64" role="meter" aria-label="Şut gücü" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><b>Güç</b><div><i></i></div><strong>%0</strong></div>'+
  '<span role="status" id="pitchHint64">Topu kaleye sürükle</span>'+
  '<div id="pitchShade64" hidden>Oyun durdu<button id="pitchResume64">Devam et</button></div>',null,'playing pitch64')
 const canvas=$('pitchField64'),goal=$('pitchGoal64'),hint=$('pitchHint64'),shade=$('pitchShade64')
 const powerBar=$('pitchPower64'),powerLabel=powerBar.querySelector('strong')
 const pause=$('pitchPause64'),resume=$('pitchResume64'),lights=Array.from(pop.querySelectorAll('.pitchHud64 i'))
 const background=document.createElement('canvas'),ink='#112044',tau=Math.PI*2,tier=pitchLevel64()
 const ctx=canvas.getContext('2d'),art=background.getContext('2d'),results=[]
 let x=ctx,w,h,pixel,left,top,gw,gh,floor,s,now=0,goals=0,flight=null,done=false,aim=null,drag=null
 const rect=(a,b,c,d,color)=>{x.fillStyle=color;x.fillRect(a,b,c,d)}
 function oval(a,b,r,q,color){
  x.beginPath();x.ellipse(a,b,r,q,0,0,tau);x.fillStyle=color;x.fill()
 }
 const disk=(a,b,r,color)=>oval(a,b,r,r,color)
 function line(a,b,c,d,color,size=1){
  x.strokeStyle=color;x.lineWidth=size;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()
 }
 function poly(points,color){
  x.fillStyle=color;x.beginPath()
  for(const [a,b] of points)x.lineTo(a,b)
  x.closePath();x.fill()
 }
 function fade(a,b,...palette){
  const f=x.createLinearGradient(0,a,0,b)
  palette.forEach((c,i)=>f.addColorStop(i/(palette.length-1),c))
  return f
 }
 function glow(a,b,r,c){
  const f=x.createRadialGradient(a,b,0,a,b,r)
  f.addColorStop(0,c);f.addColorStop(1,'#ffefbd00');disk(a,b,r,f)
 }
 function scene(){
  const edge=floor-.21*gh
  x=art;x.setTransform(pixel,0,0,pixel,0,0)
  rect(0,0,w,edge,fade(0,edge,'#111d3f','#3a4d91','#a363a2','#ff996b'))
  for(let j=0;j<41;j++)disk((j*.738%1)*w,((j*j+17)%149/149)*edge*.73,.42+.28*(j%3),'#fff8ceaa')
  const moon=w*.68,my=top*.43
  glow(moon,my,34*s,'#fff0ca50')
  x.save();x.translate(moon,my);x.scale(s,s);x.rotate(-.35)
  x.beginPath();x.arc(0,0,10,.35,4.64);x.arc(3.3,-3.4,9.1,4.32,.88,true);x.fillStyle='#ffeec0';x.fill();x.restore()
  for(let r=0;r<2;r++){
   const step=w/(r?14:20)
   for(let j=0;j<21;j++){
    const a=j*step,b=edge-(.2+((j*7+r*5)%13)/24)*Math.min(gh*1.3,edge*.78)
    const wall=r?'#292b51':'#524579'
    rect(a,b,step-.4,edge-b,wall);rect(a+step*.13,b-5,step*.54,5,wall)
    if(j%4===0)line(a+step*.34,b,a+step*.34,b-16,wall,1.5)
    for(let k=0;k<4;k++)for(let m=0;b+9+m*9<edge;m++)
     if((k*j+17*j+m*7+k*3+r)%9<4)rect(a+step*(.09+k*.22),b+6+m*9,step*.12,4,(k+m+j)%3?'#ffca7c99':'#ffdcaeef')
   }
  }
  for(const dir of [-1,1]){
   const a=w*(.5+.402*dir),y=Math.max(22,top*.59)
   line(a,y,a,edge,'#112145',4*s)
   poly([[a-18*s,y],[a+18*s,y],[a+40*s,edge],[a-78*s*dir,edge]],'#fff8ee0f')
   x.save();x.translate(a,y);x.scale(s,s);x.rotate(-dir*.12)
   rect(-21,-8,42,17,ink)
   for(let j=-2;j<=2;j++)for(const t of [-3,4])disk(8*j,t,2.7,'#fffcdd')
   glow(0,0,51,'#fff7cfb0');x.restore()
  }
  rect(0,edge,w,h-edge,fade(edge,h,'#348878','#188861','#096354','#104b4a'))
  for(let j=0;j<7;j+=2)rect(0,edge+(h-edge)*(j/8)**1.55,w,(h-edge)*(((j+1)/8)**1.55-(j/8)**1.55),'#91ffd91b')
  for(let j=0;j<1100;j++)rect((j*.6137%1)*w,edge+(j*j*.32119%1)*(h-edge),1.2+(j%4),.9,j%2?'#e1ffc115':'#07184616')
  line(0,edge-43*s,w,edge-43*s,ink,2)
  for(let a=-54;a<w+54;a+=16*s){
   line(a,edge-43*s,a+36*s,edge,ink+'88',.8)
   line(a,edge-43*s,a-36*s,edge,ink+'88',.8)
  }
  for(let a=0;a<w;a+=10*s){
   const b=edge-(18+(a/s)%6)*s
   disk(a,b,4.6*s,ink);oval(a,b+12*s,7*s,10*s,'#192549')
   rect(a-5*s,b+5*s,10*s,4*s,['#e04e6a','#dac68f','#36709e'][Math.round(a/(10*s))%3])
  }
  rect(0,edge-14*s,w,14*s,'#28335f')
  for(let a=1;a<w;a+=62*s)rect(a,edge-10*s,60*s,6*s,'#6bc8cd')
  line(0,floor,w,floor,'#f5ffd8bb',2*s)
  for(const dir of [-1,1])line(w/2+dir*gw*.57,floor,w/2+dir*gw*.83,h,'#e0ffc8aa',2*s)
  line(0,floor+(h-floor)*.24,w,floor+(h-floor)*.24,'#e0ffc8aa',2*s)
  x.beginPath();x.ellipse(w/2,h*.855,gw*.46,h*.137,0,.2,Math.PI-.2);x.lineWidth=3*s;x.strokeStyle='#e0ffc8ab';x.stroke()
  oval(w/2,h*.855,19*s,6*s,'#fffde2')
  // Recessed back net, side mesh, then the painted front posts.
  rect(left,top,gw,gh,fade(top,floor,'#101e43da','#152846aa','#123e4e98'))
  const a=left+.055*gw,b=top+.07*gh,ww=.89*gw,hh=.82*gh
  const net='#b6daf15c'
  for(let j=0;j<=22;j++){
   line(a+j*ww/22,b,a+j*ww/22,b+hh,net)
   line(a+j*ww/22,b,left+j*gw/22,top,net)
  }
  for(let j=0;j<=7;j++){
   line(a,b+j*hh/7,a+ww,b+j*hh/7,net)
   line(a,b+j*hh/7,left,top+j*gh/7,net)
   line(a+ww,b+j*hh/7,left+gw,top+j*gh/7,net)
  }
  for(const [color,weight] of [[ink,9],['#b1bfd7',7],['#fffde9',4]]){
   line(left,top,left,floor,color,weight*s)
   line(left+gw,top,left+gw,floor,color,weight*s)
   line(left-weight*s/2,top,left+gw+weight*s/2,top,color,weight*s)
  }
  x=ctx
 }
 function size(){
  const a=canvas.clientWidth,b=canvas.clientHeight,d=Math.min(2,devicePixelRatio||1)
  if(!a||!b)return false
  if(a===w&&b===h&&d===pixel)return true
  w=a;h=b;pixel=d
  canvas.width=background.width=Math.round(w*d);canvas.height=background.height=Math.round(h*d)
  gw=Math.min(w*.825,h*.96);gh=gw/2.68;left=(w-gw)/2
  floor=h*.54;top=floor-gh;s=gw/310
  const radius=Math.min(h*.21,Math.max(42,40*s))
  Object.assign(goal.style,{left:w/2-radius+'px',top:origin()-radius+'px',width:2*radius+'px',height:2*radius+'px'})
  if(drag||aim)resetAim()
  scene()
  return true
 }
 function keeper(at){
  const dir=(g.turn+pitchWins64())%2?-1:1
  return .5+dir*.342*Math.sin(at*[1.83,2.24,2.72,3.1][tier]+.68+2.16*results.length+.45*Math.sin(at*1.71))
 }
 function player(center,f){
  const dive=f?Math.sin(Math.PI*.5*clamp((f.age-.10)/(f.time-.10),1))*(1-clamp((f.age-f.time-.29)/.35,1)):0
  const x0=left+gw*center
  const dx=f?(f.u-f.center)*gw:0,dy=f?(clamp(f.v,1)-.55)*gh:0
  const absolute=Math.min(Math.abs(dx),Math.max(0,(f?.reach||0)*gw))
  const slide=Math.sign(dx)*Math.max(0,absolute-25*s)*dive
  const bob=1.8*Math.sin(now*9)*(1-dive),jump=dy*dive
  const hip=x0+slide,waist=floor-32*s+Math.min(-jump*.16,jump*.49)+bob*s
  oval(hip,floor+2*s,28*s,5*s,'#111c3659')
  x.save();x.translate(hip,waist);x.scale(s,s);x.lineCap='round'
  const limb=(a,b,c,d,color,r)=>{line(a,b,c,d,ink,r+3);line(a,b,c,d,color,r)}
  for(const dir of [-1,1]){
   const kick=dir*14-slide*.26/s
   const toe=dir*17-slide*.38/s
   limb(dir*5,1,kick,12,'#1e3458',10)
   limb(kick,12,toe,29-bob-8*dive,'#ef9c39',7)
   limb(toe,29-bob-8*dive,toe+dir*4,29-bob-8*dive,'#f3f6ff',5)
  }
  for(const dir of [-1,1]){
   const hand=(dir===Math.sign(dx)?(Math.sign(dx)*absolute*dive-slide)/s:(dir*26+slide*.15/s)*dive)+dir*(26+bob)*(1-dive)
   const lift=dir===Math.sign(dx)?(floor-gh*.45+jump-waist)/s:-18-9*dive
   const palm=-19+bob+(lift+19-bob)*dive
   limb(dir*8,-17,hand,palm,'#f68926',8)
   disk(hand,palm,6.9,ink);disk(hand,palm,5.4,'#fcffe6');disk(hand,palm+1,2,'#91ddd3')
  }
  x.rotate(slide*.005/s)
  line(0,-18,0,-1,ink,26);line(0,-18,0,-1,'#ffac37',22)
  line(-9,-13,0,-9,'#fff3a2',2);line(0,-9,9,-13,'#fff3a2',2)
  rect(-10,-2,20,8,'#20385f')
  disk(0,-34,15,ink);disk(0,-33,12.5,'#eaad7e')
  oval(-1,-43,13,6,'#172344');disk(-10,-39,4,'#172344')
  for(const dir of [-1,1])disk(5*dir,-33,1.7,ink)
  line(-2,-27,2,-27,'#8a443d',1.5)
  x.restore()
 }
 function ball(a,b,r,angle){
  x.save();x.translate(a,b);x.rotate(angle)
  disk(0,0,r+1.5*s,ink);disk(0,0,r,'#fffbeb')
  x.beginPath();x.arc(0,0,r,0,tau);x.clip()
  const side=(u,v,a)=>poly(Array.from({length:5},(_,j)=>[u+.38*r*Math.cos(a+j*tau/5),v+.38*r*Math.sin(a+j*tau/5)]),ink)
  for(let j=0;j<5;j++){
   const t=j*tau/5-.42,m=r*Math.cos(t),n=r*Math.sin(t)
   line(0,0,m,n,ink,Math.max(1,r*.045));side(m,n,t+Math.PI)
  }
  side(0,0,-.42)
  const shade=x.createRadialGradient(-r*.38,-r*.4,0,0,0,r*1.06)
  shade.addColorStop(0,'#fff4');shade.addColorStop(.5,'#fff1');shade.addColorStop(1,'#35457982')
  disk(0,0,r,shade);x.restore()
 }
 function ring(u,v,r,color){
  x.strokeStyle=color;x.lineWidth=2*s;x.beginPath();x.arc(u,v,r,0,tau);x.stroke()
 }
 function origin(){return h*.855-28*s}
 function target(a){
  const b=a.power<.42?floor+(origin()-floor)*(.42-a.power)*2:top+gh*a.v
  return [left+gw*a.u,b]
 }
 function arc(a,t){
  const [px,py]=target(a)
  return [w/2+(px-w/2)*t,origin()+(py-origin())*t-4*gh*(a.power*.25)*t*(1-t)]
 }
 function guide(a){
  const [u,v]=target(a),[tx,ty]=arc(a,.35)
  const size=Math.min(1.3,s),dist=Math.hypot(u-w/2,v-origin())
  const color=a.power<.42?'#ffcf65':a.power>.84?'#ff8e8a':'#89ffbb'
  const reach=Math.min(dist*.67,(56+a.power*67)*size)
  x.save();x.lineCap='round'
  for(let j=1;j<14;j++){
   const [a0,b0]=arc(a,j/14)
   if(Math.hypot(a0-w/2,b0-origin())>reach+3){
    disk(a0,b0,3.7*size,ink+'bb');disk(a0,b0,2.5*size,'#fff8cf')
   }
  }
  if(reach>32*s){
   x.save();x.translate(w/2,origin());x.rotate(Math.atan2(ty-origin(),tx-w/2))
   const arrow=[[0,-5],[reach-18*size,-5],[reach-18*size,-13*size],[reach,0],[reach-18*size,13*size],[reach-18*size,5],[0,5]]
   x.lineJoin='round';poly(arrow,color);x.strokeStyle=ink;x.lineWidth=2.5;x.stroke()
   line(0,-2,reach-19*size,-2,'#ffffffb0',2);x.restore()
  }
  disk(u,v,12*size,ink+'9a')
  ring(u,v,10*size,color)
  line(u-4*size,v,u+4*size,v,'#fff',1.8)
  line(u,v-4*size,u,v+4*size,'#fff',1.8)
  x.restore()
 }
 function render(){
  x.setTransform(1,0,0,1,0,0);x.drawImage(background,0,0)
  x.setTransform(pixel,0,0,pixel,0,0)
  const f=flight,returning=f?clamp((f.age-f.time-.23)/.41,1):0
  const c=f?f.start+(f.center-f.start)*Math.min(f.age/f.reaction,1)+(keeper(now)-f.center)*returning:keeper(now)
  player(c,f)
  if(!f){
   oval(w/2,h*.855,36*s,8*s,'#10224082')
   if(aim)guide(aim)
   else if(h>480){
    const up=origin()-s*(41+3*Math.sin(now*4))
    for(let j=0;j<2;j++)for(const dir of [-1,1])line(w/2,up-j*8*s,w/2+dir*9*s,up+(5-j*8)*s,'#fff7cecd',3*s)
   }
   ball(w/2,origin(),29*s,.25)
   return
  }
  const t=Math.min(f.age/f.time,1),p=t/(.64+.36*t)
  const [a,b]=target(f),[cx,cy]=arc(f,p)
  const bounce=clamp((f.age-f.time)/.55,1),rebound=f.outcome==='save'||f.outcome==='post'
  let px=cx,py=cy,r=s*(29-21*p),ground=h*.855+(floor-h*.855)*p
  if(f.outcome==='short'){
   ground+=p*(b-floor);r+=s*14*p*(.42-f.power)/.30
   py-=bounce*8*s+Math.sin(bounce*Math.PI)*12*s
  }else if(rebound){
   px+=(w/2-a)*bounce*.36;py+=gh*(bounce*1.22-.48*Math.sin(bounce*Math.PI))
   ground+=bounce*gh*.96;r+=bounce*6*s
  }else if(f.outcome==='goal')py+=bounce**2*(floor-b-6*s)
  else{
   px+=(a-w/2)*bounce*.24;py+=bounce*gh*(bounce-.18)
   r*=1-.55*bounce
  }
  oval(px,ground,r,r*.2,'#10224060')
  if(t<1){
   ring(a,b,13*s,'#fff7a4')
   line(a-4*s,b,a+4*s,b,'#fff7a4',2*s);line(a,b-4*s,a,b+4*s,'#fff7a4',2*s)
  }else{
   x.save();x.globalAlpha=1-bounce
   ring(a,b,(15+24*bounce)*s,f.outcome==='goal'?'#bcffd7':'#ff9e98')
   if(f.outcome==='goal')for(let j=0;j<18;j++){
    const angle=tau*j/18,k=(18+66*bounce*(.7+j%3*.23))*s
    disk(a+k*Math.cos(angle),b+k*Math.sin(angle)+bounce*bounce*40*s,2.8*s,['#ffdb74','#b6ffcd','#ff8ff7'][j%3])
   }
   x.restore()
  }
  ball(px,py,r,t*6+bounce*3)
 }
 function hud64(){
  $('pitchShot64').textContent='Şut '+Math.min(3,results.length+1)+'/3'
  $('pitchScore64').textContent=goals+' gol'
  lights.forEach((node,j)=>node.className=results[j]||(j===results.length?'turn':''))
 }
 function announce(state,text){
  hint.dataset.state=state;hint.textContent=text
 }
 const verdict={goal:'Gol!',save:'Kurtardı!',short:'Şut zayıf kaldı',high:'Üstten dışarı!',wide:'Yandan dışarı!',post:'Direkten döndü!'}
 function meter(power){
  const percent=Math.round(power*100)
  powerBar.setAttribute('aria-valuenow',percent)
  powerBar.style.setProperty('--shot',percent+'%')
  powerLabel.textContent='%'+percent
 }
 function resetAim(){
  drag=aim=null
  if(goal.hasAttribute('data-drag'))goal.removeAttribute('data-drag')
  meter(0);announce('aim',results.length===2?'Son şut · Sürükle':'Topu kaleye sürükle')
 }
 // Forward travel controls lift and speed. Sideways travel only steers the shot.
 // The green part of the meter spans the usable height, clear of the crossbar.
 function tune(u,power){
  power=Math.round(clamp(power,1)*100)/100
  aim=power<.12?null:{u:clamp(u+.15,1.3)-.15,v:.945-(power-.42)*(.89/.42),power}
  meter(power)
  if(aim)announce('drag','')
  else announce('aim','Topu kaleye sürükle')
 }
 function shoot(){
  if(done||flight||!shade.hidden||document.hidden)return
  if(!aim)return resetAim()
  const {u,v,power}=aim
  const reaction=.1+(1-power)*.2,time=.64-.29*power
  const start=keeper(now),center=keeper(now+reaction)
  // Faster shots leave the keeper less time to travel across the goal.
  const reach=[.225,.245,.268,.29][tier]-.08*Math.abs(v-.52)+(.68-power)*.28
  const side=Math.min(u,1-u)
  const outcome=power<.42?'short':side<-.036?'wide':v<-.055?'high':
   side<=.036||power>.84?'post':Math.abs(u-center)<=reach?'save':'goal'
  flight={u,v,power,start,center,reach,reaction,time,age:0,outcome}
  aim=null;announce('kick','');tone(130+power*80,.09)
 }
 function steer(e){
  tune(.5+(e.clientX-drag.x)/(gw*.76),(drag.y-e.clientY)/Math.min(280,h*.4))
 }
 goal.onpointerdown=e=>{
  if(done||flight||drag||!shade.hidden||!e.isPrimary||e.button!==0)return
  e.preventDefault()
  goal.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY}
  goal.dataset.drag='1';tune(.5,0)
 }
 goal.onpointermove=e=>{if(e.pointerId===drag?.id)steer(e)}
 goal.onpointercancel=goal.onlostpointercapture=e=>{if(e.pointerId===drag?.id)resetAim()}
 goal.onpointerup=e=>{
  if(e.pointerId!==drag?.id)return
  steer(e);drag=null;goal.removeAttribute('data-drag')
  shoot()
 }
 goal.onkeydown=e=>{
  if(done||drag||flight||!shade.hidden)return
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Enter'].includes(e.key))return
  e.preventDefault()
  if([' ','Enter'].includes(e.key)){if(!e.repeat)shoot();return}
  const {u,power}=aim||{u:.5,power:.60}
  tune(u+(e.key==='ArrowLeft'?-.05:e.key==='ArrowRight'?.05:0),Math.max(.12,power+(e.key==='ArrowUp'?.04:e.key==='ArrowDown'?-.04:0)))
 }
 pause.onclick=()=>{if(!flight)resetAim();shade.hidden=false;goal.disabled=true;pause.disabled=true;resume.focus({preventScroll:true})}
 resume.onclick=()=>{shade.hidden=true;goal.disabled=false;pause.disabled=false}
 const suspend=()=>{if(document.hidden&&!done)pause.onclick()}
 document.addEventListener('visibilitychange',suspend)
 function finishMatch(){
  done=true
  if(goals>=2)g.pitch64=Math.min(999,pitchWins64()+1)
  const line=['Bu kez gol bulamadın.','Tek gol yetmedi.','Son düdük çaldı. Maç sizin!','Üçte üç! Takım arkadaşların seni omuzlarına aldı.'][goals]
  result('Halı saha maçı',goals+'/3 gol · '+line,pitchReward64(goals),8+goals*3,1,closePage,'Haritaya dön',paid)
 }
 hud64();resetAim()
 if(size())render()
 frameLoop(dt=>{
  if(done)return true
  if(!size())return
  if(shade.hidden){
   now+=flight?Math.min(Math.max(0,flight.reaction-flight.age),Math.max(0,dt)):Math.max(0,dt)
   if(flight){
    const f=flight;f.age+=Math.max(0,dt)
    if(f.age>=f.time&&!f.resolved){
     f.resolved=true
     if(f.outcome==='goal')goals++
     results.push(f.outcome)
     lights[results.length-1].className=results.at(-1)
     $('pitchScore64').textContent=goals+' gol'
     announce(f.outcome,verdict[f.outcome])
     tone(f.outcome==='goal'?900:f.outcome==='post'?505:128,.21)
    }
    if(f.age>=f.time+.75){
     if(results.length===3){finishMatch();return true}
     flight=null;hud64();resetAim()
    }
   }
  }
  render()
 },()=>{done=true;document.removeEventListener('visibilitychange',suspend)})
}
