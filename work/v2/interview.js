const fail=()=>-3-strain55(2,6)
function odds(s,n){return skills[s]+' becerin etkili'}
function roll(s,n,win,lose){(1+Math.floor(Math.random()*20)+skillVal(s)>=n?win:lose)()}
function hireChance(k,bonus=0){
 const j=jobs[k],levelGap=Math.min(4,g.level-j.level),extra=Math.min(5,skillVal(j.s)-j.min)
 return Math.min(enabled58('coach')?98:93,(enabled58('coach')?20:0)+Math.max(25,48-j.level*2+extra*5+levelGap*2+Math.min(10,g.worked*2)+(g.records[j.game]>=target(j.game)?6:0)+bonus))
}
function interview(k){
 if(applicationLock(k))return jobDetail(k)
 const j=jobs[k],job=j.titles[0],draw=interviewDraw65(k),[question,a,b,c]=interviewPrompt(k,draw)
 const row=(title,d,bonus,lock='',perf=10)=>{
 const chance=hireChance(k,bonus)
 return option(bonus?'star':'work',title,d,()=>detail('Yanıtını onayla','<b>'+title+'</b><p>'+d+'</p>'+(enabled58('coach')?pair('Koçla başarı şansı','%'+chance):'')+'<small>Ret halinde işin kalır. Sonraki mevsim tekrar dene.</small>'+spend(10),lock||need(10),()=>{
 if(need(10)||once('apply'+k)||once('hired'))return
 used('apply'+k);rememberTale65(draw)
 if(Math.random()*100>=chance)return result('Başvuru reddedildi',job+' pozisyonu için başka biri seçildi. '+skills[j.s]+' becerini geliştirip gelecek mevsim tekrar deneyebilirsin.',{energy:-10,mood:fail()},12)
 g.job=k;g.coached57=0;g.perf=perf;g.rank=g.miss=g.tenure=g.practiced=0;g.used=g.used.filter(x=>!['shift','played','act:Vardiyayı tamamla'].includes(x));used('hired');if(g.track===k)g.track=-1
 result('İşe alındın!',job+' olarak başladın. İlk vardiyan için '+town(routesByJob[k])+' semtine git. Aylık net '+tl(takeHome())+' · Başlangıç performansı '+perf+'.',{mood:8,energy:-10},25)
 },'Yanıtla'),lock,'inspect')
 }
 modal('İş görüşmesi','<div class="panel col"><b>'+job+'</b><p>“' + question + '”</p>'+spend(10)+'</div><small>'+skills[j.s]+' becerin ve uygulama deneyimin önemli. Hiçbir yanıt işe alımı garanti etmez.</small>'+
 row(a,'Standart değerlendirme',0)+
 row(b,'Girişken · +5 performans',16,g.strong!==0?'Girişken özelliği gerekli.':'',15)+
 row(c,'Deneyimli · +15 performans',25,g.worked<8?'24 ay deneyim gerekli.':'',25),()=>jobDetail(k))
}
