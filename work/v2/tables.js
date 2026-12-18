const drawName='Kısmet Çekilişi'
function lotteryStand(){
 const bought=g.ticket>=0
 return option('ticket60',drawName,bought?'Biletin · '+digits(g.ticket)+' · '+date():'Bir mevsim · Bir bilet<span class="tags">'+impact({money:-350})+possibleIncome(50000)+'</span>',()=>lottery())
}
function arcadeHall(){
 venue('Mahalle meydanı',{fun:lotteryStand,social:()=>goodWorks()+option('people','Bir arkadaşını ara','Rehberini aç',people)})
}
const backTables=[
 ['Hi-Lo',100,5000,5,250,1.6,'İlk kartı gördükten sonra sıradaki kartın daha yüksek mi düşük mü olacağını seç. Kartlar 1–9 arası. Beraberlikte masa kazanır. Doğru tahmin toplam 1,6 kat öder.',highLow],
 ['Rulet',250,10000,8,500,12,'13 dilimin altısı kırmızı, altısı siyah, biri yeşil. Doğru renk için kırmızı ve siyah 2 kat, yeşil 12 kat öder.',roulette]
]
function tableEntry(k){
 const [name,min,max,en]=backTables[k]
 return option('chip60',name,tl(min)+' – '+tl(max)+' · Giriş'+spend(en),()=>wager(k))
}
function wager(k,amount=backTables[k][4],seated=false){
 if(k===1)return rouletteBet(amount,null,seated)
 const [name,min,max,entry,,mult,rules]=backTables[k],en=seated?0:entry
 const high=Math.max(min,Math.min(max,Math.floor(g.money/50)*50))
 amount=Math.max(min,Math.min(high,amount))
 const payment=()=>'Doğru tahmin '+tl(Math.round(amount*mult))
 const text=()=> 'Oyna · −'+tl(amount)
 const lock=need(en,amount)
 modal(name,'<div class="brief">'+i('chip60',30)+'<div class="fill"><strong>Bahis tutarı</strong><small>Bakiye '+tl(g.money)+'</small></div>'+infoButton(name,'<p>'+rules+'</p><small>Ödemeye bahis dahildir. Erken ayrılırsan ücret geri gelmez. Yalnızca oyun parası kullanılır.</small>')+'</div>'+
 '<div class="stake"><strong id="stakeSum">'+tl(amount)+'</strong><input id="amount" aria-label="Bahis tutarı" type="range" min="'+min+'" max="'+high+'" step="50" value="'+amount+'"><div class="between"><small>Min. '+tl(min)+'</small><small>Maks. '+tl(max)+'</small></div><div class="row">'+[min,amount-50,amount+50,high].map((v,j)=>btn(['Min','−50','+50','Maks'][j],()=>wager(k,j===1?amount-50:j===2?amount+50:v,seated),'btn light fill')).join('')+'</div></div><b id="payout">'+payment()+'</b><small>'+(en?'Giriş −'+en+' enerji':'Giriş ödendi')+' · +2 şüphe · Bahis kaybedilebilir</small>'+(lock?'<b class="bad">'+lock+'</b>':'')+btn(text(),()=>playTable(k,amount,seated),'btn wide',!!lock),cardRoom,'stakePage')
 $('amount').oninput=e=>{amount=+e.target.value;$('stakeSum').textContent=tl(amount);$('payout').textContent=payment();pop.querySelector('.btn.wide').textContent=text()}
}
function cardRoom(){
 modal('Arka Oda','<div class="velvet">'+pair('Kaçak masalar','Şüphe '+g.heat+'/100')+pair(g.energy+' enerji',tl(g.money))+'</div>'+tableEntry(0)+tableEntry(1)+'<small>Enerji yalnızca ilk elde · Her el +2 şüphe</small>',underworld)
}
function playTable(k,amount,seated=false){
 const [name,min,max,entry,,,,fn]=backTables[k],en=seated?0:entry
 if(!Number.isInteger(amount)||amount<min||amount>max||amount%50||need(en,amount))return
 g.heat=clamp(g.heat+2);g.money-=amount;g.energy-=en
 log('Arka Oda · '+name+' · −'+tl(amount)+(en?' · Giriş −'+en+' enerji':'')+' · Şüphe +2')
 commit();fn(amount,en)
}
function payTable(k,text,prize,amount){
 const name=backTables[k][0],net=prize-amount
 g.money+=prize
 log(name+' · '+text+' Net '+(net>0?'+':'')+tl(net)+'.');commit()
 return net
}
function settleTable(k,title,text,prize,amount,en){
 const net=payTable(k,text,prize,amount),lock=need(0,amount)
 modal(title,'<p>'+text+'</p><div class="tags">'+impact({money:net,energy:-en},true)+'</div>'+pair('Bakiye',tl(g.money))+(lock?'<small>'+lock+'</small>':'')+
 btn('Tekrar dene · −'+tl(amount),()=>playTable(k,amount,true),'btn wide',!!lock)+btn('Bahsi değiştir',()=>wager(k,amount,true),'btn light')+btn('Masadan ayrıl',cardRoom,'plain'))
}
