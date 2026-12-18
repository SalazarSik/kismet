// Each tendency appears in three different contexts. The last two fields
// are the recurring behaviour and a skill practised in that scene.
const crossroads55={
 4:['İlk kulüp günü','Tanışma turu başlıyor.',
  ['Bir köşede eskiz çiz','Defterindeki çizim kulübün amblemi oldu.',0,2],
  ['En gösterişli rozeti al','Rozetin parlıyor. Harçlık listende artık başka bir şey yok.',1,0],
  ['Hemen sahaya çık','İsimleri öğrenmeden oyuna girdin. İlk pası kaleciye verdin.',4,3]],
 5:['Sınıf forması','Formayı yarın teslim edeceksiniz.',
  ['Dikişleri baştan yap','Üçüncü denemede bütün çizgiler buluştu.',2,4],
  ['Gece boyunca desen çiz','Sabaha karşı son çizgiyi çektin.',3,2],
  ['Evde tek başına çalış','Ölçüleri sessizce hesaplayıp kalıbı bitirdin.',0,1]],
 6:['Maç sabahı','Takımın finale hazırlanıyor.',
  ['Yeni bilekliklere özen','Standın önünde bütçeni unuttun. Takım artık aynı renkleri taşıyor.',1,0],
  ['Isınmadan maça koş','İlk dakikada topu kaptın, devre arasında nefes nefeseydin.',4,3],
  ['Her pası tekrar çalış','Yanlış giden tek pası bile bırakmadın.',2,3]],
 7:['Radyo kulübü','İlk yayınınız yarın.',
  ['Gece yarısı kayıt al','Sokaklar sessizleşince vapur düdüğünü yakaladın.',3,2],
  ['Her cümleyi yeniden oku','Kayıt kusursuz oldu ama teneffüsü kaçırdın.',2,4],
  ['Pahalı mikrofonu iste','Yeni mikrofon için bütçeyi aştın. Sesin ilk kez bu kadar net.',1,1]],
 9:['Okul gezisi','Kampta son akşam.',
  ['Beklemeden parkura geç','Arkadaşların gelmeden ilk turu bitirdin.',4,3],
  ['Sessizce kıyıyı çiz','Kalabalıktan uzakta kendi kartpostalını yaptın.',0,2],
  ['Yıldızları sabaha dek izle','Güneş doğarken gökyüzü haritan tamamlandı.',3,1]]
}
function remember55(b,n){
 const c=campusState(b),y=year53(b),row=crossroads55[y]?.[n+2]
 if(c.page!=='habit'||!row||c.memories[y]!=null)return
 c.memories[y]=n;c.page='story'
 g.log.unshift(['Okul · '+(2014+y),y+6,row[1]])
}
const prepGoal61=18
const prepUnits61=c=>Math.min(prepGoal61,c.prep+(c.legacyPrep61||0)*(prepGoal61-15)/15)
const prep55=c=>Math.round(80*prepUnits61(c)/prepGoal61)
function growth54(b){
 const c=campusState(b),{scores,stars}=schoolTotals(b)
 // Adjust for unequal numbers of opportunities across the twelve annual scenes.
 const rate=[2.65,2.85,3.15,3.55,2.85]
 const points=scores.map((v,j)=>v*rate[j])
 const [study,yard,club,food,book,bell,skip]=c.habits
 const tendency=[0,0,0,0,0],why=['Yalnız çalışmayı seçtin.','Bütçeni sık sık aştın.','Ayrıntılara çok zaman ayırdın.','Geç saatlere kadar çalıştın.','İşleri hemen bitirmek istedin.']
 const examples=[]
 for(const [y,scene] of Object.entries(crossroads55)){
  const n=c.memories?.[y]
  if(n==null)continue
  const [label,,w,s]=scene[n+2]
  points[s]+=1.1
  tendency[w]+=4
  examples[w]=label
 }
 if(c.summer!=null)points[origins54[g.bg][5+3*c.summer]]+=3
 points[0]+=Math.min(5,.45*(club+food))
 points[1]+=Math.min(5,.45*(study+book))
 points[2]+=Math.min(4,bell*.36)
 points[3]+=Math.min(6,yard*.75)
 points[4]+=Math.min(5,study*.4+stars*.32)
 // Practice after joining a club and the subsequent school team or film crew.
 const major=[1,2,3][b.picks[4]],team=[3,2,4][b.picks[9]]
 if(major!=null)points[major]+=Math.min(3,club*.5)
 if(team!=null)points[team]+=2
 const history=b.picks.map((n,y)=>schoolScenes[y][n+2][0])
 const order=points.map((_,j)=>j).sort((a,z)=>points[z]-points[a]||history.lastIndexOf(z)-history.lastIndexOf(a)||z-a)
 const gift=[0,1,3,2,4][order[0]]
 const abilities=points.map((_,j)=>[4,3,3,3,2][order.indexOf(j)])
 const home=bg[g.bg];abilities[home.talent]+=home.bonus||1
 const p=b.picks
 tendency[0]+=Math.max(0,2-(club+food)/4)+(p[0] ? .8 : 0)
 tendency[1]+=(p[11] ? .65 : 0)+Math.min(1.5,food*.12)
 tendency[2]+=(p[7]===0?1.5:0)+(p[10]===0?1:0)
 tendency[3]+=(p[9]===1?1:0)+(p[6]===0?.65:0)
 tendency[4]+=Math.min(3,skip*.14)+(p[1]===0?.7:0)
 if(gift===0)tendency[0]=-1
 const flaw=tendency.indexOf(Math.max(...tendency))
 return {gift,flaw,abilities,why:examples[flaw]?'Okuldan bir anı · '+examples[flaw]:why[flaw]}
}
function progress55(){return flag('overcome')?4:clamp(g.practice55|0,3)}
function strain55(k,amount){return g.weak===k?Math.round(amount*(4-progress55())/4):0}
function grow55(){
 const n=progress55()
 if(n===4||g.lastPractice55===g.turn)return
 g.lastPractice55=g.turn;g.practice55=n+1
 if(n===3){mark('overcome');g.abilities[4]=Math.min(10,g.abilities[4]+1)}
}
function challengePanel55(){
 const n=progress55(),k=g.weak
 const detailText=['Sosyal plan · +'+strain55(0,5)+' enerji','Ek gider · '+tl(strain55(1,1500))+'/ay','Başarısızlık · −'+strain55(2,6)+' ek mutluluk','Mevsim · −'+strain55(3,8)+' enerji','Öğrencilik · −'+strain55(4,3)+' mutluluk'][k]
 return '<div class="between"><b>'+weak[k][0]+' · '+(n===4?'Aştın':n+'/4')+'</b>'+infoButton('Kişisel gelişim','<p>Zorlandığın anlarda adım attıkça bu özelliğin etkisi azalır. Dört başarıda tamamen kalkar ve iraden 1 artar.</p>')+'</div>'+bar(n*25,'#238478')+'<small>'+(n===4?'Ek etkisi kalmadı.':detailText)+'</small>'
}
const nextChallenge55=[
 [['Yeni bir masa','Öğle arasında tanımadığın bir ekip yanına çağırıyor.','Masaya katıl'],['Açık mikrofon','Fikrini duyurmak için bir dakikan var.','Söz iste'],['Hoş geldin','Yeni biri kapıda tek başına duruyor.','İlk adımı sen at']],
 [['Sepette kalanlar','Telefonun bir indirim bildirimiyle yandı.','Bir gün bekle'],['Hesap günü','Dışarıda yemek bütçeni aşmak üzeresin.','Evde hazırla'],['Son taksit','Bir hevesle yeni bir telefon almak istiyorsun.','Eskisini onar']],
 [['Son rötuş','Baskıya gidecek afişte bir çizgi gözüne takıldı.','Baskıya gönder'],['İlk taslak','Ekibin taslağı merak ediyor.','Olduğu gibi paylaş'],['Teslim günü','Bitirdiğin işe yeniden başlamak üzeresin.','Dosyayı teslim et']],
 [['Bir bölüm daha','Sonraki bölüm başlıyor. Sabah erken kalkacaksın.','Ekranı kapat'],['Gece mesajları','Grup sohbeti gece yarısı canlandı.','Sessize al'],['Erken kahvaltı','İlk vapura yetişmek istiyorsun.','Erken yat']],
 [['Sabır taşı','Yeni parçayı öğrenmek beklediğinden uzun sürüyor.','Bir ölçü daha dene'],['Sıra sende','Seramik fırınının başında bekliyorsun.','Süreyi tamamla'],['Yarı yolda','Uzun süren çalışmanın son sayfasındasın.','Son satırı bitir']]
]
