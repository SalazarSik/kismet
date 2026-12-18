games.push('Kurye rotası','Tam kıvamında','Sokak ritmi','Renk atölyesi','Kasayı kapat')
rules.push('Kırmızı adrese doğru en kısa yolu bul. Çapraz gidemezsin. Kapalı sokaklara girmeden komşu karelere dokun. Her teslimatta en kısa yoldan bir adım fazla hakkın var. Üç farklı rota var.','İbre yeşil alana gelince tabağa dokun. Beş siparişte birer deneme hakkın var. Merkeze yakın isabet bonus bahşiş getirir.','Renkli notalar hedef şeridinin ortasındayken altlarındaki tuşlara dokun. Klavyede A, S, D tuşlarıyla da oynayabilirsin. 48 nota · yaklaşık 28 saniye.','Sol taraftaki hedef rengi yakala. Kırmızı, yeşil ve mavi ışık miktarlarını kaydır. Her kanalın hatası en fazla 32 olabilir. Dört deneme var.','Verilen tutardan fişi çıkar ve para üstünü banknotlara dokunarak hazırla. Her müşteriye 10 saniyen var. Yanlış tutarı Sıfırla ile temizle. Beş müşteriyi sırayla uğurla.')
const playCost=n=>[20,12,14,24,19,16,14,13,12,16][n]-(g.strong===2&&[2,3,4,9].includes(n)?6:0)-(n===4?routeSaving():0)
const careerOnly=[0,4,5,8]
function jobAccess(n){return jobs[g.job]?.game===n}
function gameLock(n){
 if(n===9)return g.here===14?'':'Gaziosmanpaşa → Saha'
 if(careerOnly.includes(n)&&!jobAccess(n))return 'Kariyer → '+jobs.find(j=>j.game===n).titles[0]+' ilanına başvur.'
 if(jobAccess(n))return g.here===routesByJob[g.job]?'':'İş yerin '+town(routesByJob[g.job])+' semtinde.'
 return [
 '',g.study||g.degree?'':'Öğrencilere ve mezunlara açık.',has('rod')?'':'Sarı Site → Ekipman’dan olta al.', '', '', '',
 !flag('rehearsed')?'Sahnede '+names[2]+' ile prova yap.':'',
 !flag('album')?'Haydarpaşa Garı’nda albümü hazırla.':g.skill<42?'42 bilgiye ulaş.':'',
 ''][n]}
const placesFor=['Kafe','Kampüs','İskele','Park','Meydan','Kafe','Sahne','Stüdyo','Çarşı']
const target=n=>[3,2,2,4,1,2,12,2,3,6][n]
// Each activity pays on the full run, including tips, before rounding.
const scoreLimit=[8,5,7,24,3,5,48,4,5],plateTip=180
const unitPay=n=>[390,0,n===2?fishValue():0,0,950,470,50,620,380,0][n]
// Keep all three percentages integral until the final payout. 7 × 390 × 1.4 must pay 3,822.
const scalePay61=n=>(g.strong===3?125:100)*(n===7&&flag('album')?125:100)*(100+practice60(n).bonus)
const payFactor=n=>scalePay61(n)/1000000
const runPay=(n,s,tips=0)=>Math.floor((s*unitPay(n)+tips)*scalePay61(n)/1000000)
const maxPay=n=>runPay(n,scoreLimit[n],n===5?scoreLimit[n]*plateTip:0)
function finish(n,s,bonus=0){
const practice=practice60(n),xp60=s?practice.xp:0
let rec=s>g.records[n],duty=jobs[g.job]?.game===n,done=s>=target(n)

let e=[{mood:s>3?7:2},{skill:s*3,mood:s>=3?8:2},{mood:s+3},{heart:Math.round(s*1.4)+2,mood:s+2},{heart:s*2},{mood:s+2},{mood:Math.ceil(s/3)},{skill:s*2,mood:0},{skill:s},{heart:3+s,mood:2+s}][n]
if(unitPay(n))e.money=runPay(n,s,bonus)
if(has('studio')&&[6,7].includes(n)&&done){e.mood+=8;e.skill=(e.skill||0)+4}
if(!s&&strain55(2,6))e.mood=-strain55(2,6)
if(duty&&done)onDuty(26,true)
let lesson=n===1&&s>0&&credit();if(n===1&&g.study&&s>=4)e.skill+=3
if(n!==9&&done&&!flag('won'+n)){mark('won'+n);g.stamps++;later('badge'+n,1)}
const trained=noteGame60(n,s),legend=practice.level<4&&practice60(n).level===4
g.records[n]=Math.max(s,g.records[n])
tone(legend?1175:rec?980:640,legend?.35:.22)
result(rec?'Yeni rekor!':'Etkinlik bitti',games[n]+' · '+s+' '+['sipariş hazırladın.','diziyi hatırladın.','balık yakaladın.','engeli aştın.','teslimat yaptın.','tabak hazırladın.','vuruş tutturdun.','renk eşleştirdin.','müşteriye doğru para üstü verdin.','basket attın.'][n]+(duty?(done?' İş görevin tamamlandı.':' İş hedefini kaçırdın. Normal vardiya yapabilirsin.'):'')+(lesson?' Bir ders kredisi kazandın.':'')+trained,e,8+xp60+Math.min(s*4,32)+(g.strong===4?3:0),0,closePage,'Haritaya dön',playCost(n))
if(legend&&pop.open)pop.querySelector('#pane>.stack').insertAdjacentHTML('afterbegin',practicePanel60(n,true))
}
function route(){
let round=0,score=0,remaining,pos,grid,visited
modal(gameTitle62(4),hud+'<div id="grid"></div><small>Komşu kareye dokun. Kırmızı eve ulaş.</small><div id="routeFeedback" class="panel"></div>',null,'playing')
function start(){
if(round===scoreLimit[4])return finish(4,score)
let d
do{grid=Array.from({length:25},(_,j)=>j!==0&&j!==24&&Math.random()<[.19,.23,.27,.29][pace60(4)]);d=[0];let q=[0];for(let v of q)for(let w of near(v))if(!grid[w]&&d[w]==null){d[w]=d[v]+1;q.push(w)}}while(!d[24]||grid.filter(Boolean).length<5)
remaining=d[24]+routeSteps60();pos=0;visited=[0];draw()}
function near(v){return [v-5,v+5,v%5?v-1:-1,v%5!==4?v+1:-1].filter(x=>x>=0&&x<25)}
function draw(){
$('status').textContent='Rota '+(round+1)+' / 3';$('score').textContent=remaining+' adım'
$('grid').innerHTML=grid.map((v,j)=>btn(v?i('park',26):j===pos?i('bike',25):j===24?i('home',28):visited.includes(j)?'•':'',()=>{pos=j;remaining--;visited.push(j);if(j===24||!remaining){if(j===24)score++;round++;if(round===scoreLimit[4])return finish(4,score);$('routeFeedback').textContent=j===24?'Teslim edildi! Yeni rota açıldı.':'Adımların tükendi. Sonraki rota açıldı.';start()}else draw()},'cell '+(v?'wall':j===pos?'pos':j===24?'end':''),v||!near(pos).includes(j),'Kare '+(j+1))).join('')
if(!$('routeFeedback').textContent)$('routeFeedback').textContent='Yalnızca aydınlık komşu karelere ilerleyebilirsin.'}
start()}
function frameLoop(fn,cleanup=()=>{}){let prev=performance.now(),frame
function run(now){let dt=Math.min(.055,(now-prev)/1000);prev=now;if(!document.hidden&&fn(dt))return;frame=requestAnimationFrame(run)}
stopGame=()=>{cancelAnimationFrame(frame);cleanup()};frame=requestAnimationFrame(run)}
function kitchen(){
let round=0,s=0,t=0,x=0,center=55,width=28,pause=.6,tips=0
modal(gameTitle62(5),hud+'<div class="stove">'+i('chef-hat',66)+'<h2 id="plate"></h2><div class="linebar"><div id="goalzone"></div><div id="needle"></div></div></div><b id="judge"></b>'+btn('Tabağı çıkar',()=>{if(pause>0)return
let err=Math.abs(x-center),ok=err<=width/2;if(ok)s++;if(err<4)tips+=plateTip
$('judge').textContent=err<4?'Kusursuz! +'+tl(plateTip*payFactor(5))+' bahşiş':ok?'Tam kıvamında!':x<center?'Erken aldın.':'Geç kaldın.'
tone(ok?720:150);pause=.72;round++;if(round===scoreLimit[5])return finish(5,s,tips);order()},'btn bigtap'),null,'playing')
function order(){center=22+Math.random()*56;width=34-round*3-pace60(5)*2;$('goalzone').style.cssText='left:'+(center-width/2)+'%;width:'+width+'%';$('plate').textContent=['Tost','Omlet','Krep','Mantı','Sufle'][round];$('status').textContent='Servis '+(round+1)+' / 5';$('score').textContent=s+' isabet';t=0}
order();$('judge').textContent='İbre yeşildeyken dokun.'
frameLoop(dt=>{pause-=dt;if(pause>0)return;t+=dt;x=50-49*Math.cos(t*((2.45+round*.47)*tempo60(5)));$('needle').style.left=x+'%'})}
function pigment(){
let round=0,s=0,goal,mix
modal(gameTitle62(7),hud+'<div class="row"><div class="paint" id="goalpaint">Hedef</div><div class="paint" id="mix">Karışım</div></div>'+['Kırmızı','Yeşil','Mavi'].map((v,j)=>'<label>'+v+'<input type="range" min="0" max="255" id="c'+j+'" style="accent-color:'+['#e95849','#18a66b','#317cde'][j]+'"></label>').join('')+'<small id="diff">İki rengi eşleştir.</small>'+btn('Rengi gönder',()=>{let d=goal.map((v,k)=>Math.abs(v-mix[k]));let ok=Math.max(...d)<=tolerance60();if(ok)s++;$('diff').textContent=(ok?'Eşleşti! ':'Olmadı. ')+'Kanal farkları '+d.join(' · ');if(++round===scoreLimit[7])return finish(7,s);draw()}),null,'playing')
function draw(){goal=Array.from({length:3},()=>Math.floor(Math.random()*220)+15);mix=[128,128,128];$('status').textContent='Palet '+(round+1)+' / 4';$('score').textContent=s+' eşleşme';$('goalpaint').style.background='rgb('+goal+')';$('mix').style.background='rgb('+mix+')'
mix.forEach((_,j)=>{let el=$('c'+j);el.value=128;el.oninput=()=>{mix[j]=+el.value;$('mix').style.background='rgb('+mix+')'}})}
draw()}
