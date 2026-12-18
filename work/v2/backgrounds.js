// IDs are stored in save slots. Append new origins without reordering the old ones.
const bg=[
 {title:'Mahalle çocuğu',icon:'people',mother:true,father:true,cash:18500,talent:0,bonds:[65,30],
  roles:['Çocukluk arkadaşın','Sokaktan komşun'],
  story:'Aynı sokakta büyüdüğün arkadaşın hâlâ en yakın sırdaşın. Mahallede seni tanımayan yok.'},
 {title:'Evin direği',icon:'home',mother:true,father:false,cash:9000,talent:4,bonus:2,bonds:[48,42],
  roles:['Eski iş arkadaşın','Komşun'],
  story:'Geçim derdi seni erken büyüttü. Her ay eve 2.000 ₺ veriyorsun.'},
 {title:'Burslu öğrenci',icon:'school',mother:true,father:true,cash:12000,talent:1,knowledge:52,study:1,bonds:[55,46],
  roles:['Sınıf arkadaşın','Müzik kulübünden'],
  story:'Üniversiteye kayıtlı başlarsın. İlk 16 aktif mevsim boyunca aylık 3.000 ₺ burs alırsın.'},
 {title:'Aile işletmesi',icon:'shop',mother:false,father:true,cash:45000,talent:2,bonds:[42,56],
  roles:['Dükkândan arkadaşın','Esnaf komşun'],
  story:'Okul çıkışlarında hep dükkâna koştun. Artık kepengi kendi anahtarınla açmanın vakti geldi.'},
 {title:'Sokak çocuğu',icon:'city',mother:false,father:false,cash:6500,talent:3,bonus:2,bonds:[78,51],
  roles:['Can yoldaşın','Eski mahalleden'],
  story:'Çarşıda getir götür yaparken ara sokakları ve kime güveneceğini öğrendin.'},
 {title:'İskele çırağı',icon:'sea',mother:false,father:true,cash:10500,talent:4,items:['rod'],bonds:[58,40],
  roles:['İskeleden arkadaşın','Balıkçı komşun'],
  story:'Çocukluğundan beri gün doğmadan iskeleye inerdin. İlk oltan hâlâ sende, hemen balık tutabilirsin.'},
 {title:'Sokak müzisyeni',icon:'star',mother:true,father:false,cash:8500,talent:2,flags:['rehearsed'],bonds:[39,72],
  roles:['Ses teknisyeni arkadaşın','Grup arkadaşın'],
  story:'İkinci el bir gitarla ilk provanı yaptın. Sahnede hemen müzik yapabilirsin.'},
 {title:'Sahafın torunu',icon:'journal',mother:true,father:true,cash:13500,talent:1,knowledge:43,flags:['album'],bonds:[47,43],
  roles:['Okuma kulübünden','Çizer arkadaşın'],
  story:'Dedenin sandığından eski bir gar albümü çıktı. Sahnede afiş tasarlayacak kadar bilgin var.'},
 {title:'Göçebe aile',icon:'sunrise',mother:true,father:true,cash:16000,talent:0,bonus:2,bonds:[33,28],
  roles:['Eski okulundan','Yeni komşun'],
  story:'Sık taşındığın için altı kez okul değiştirdin. İnsanlarla kolay tanışıyorsun ama Maslak’ta henüz yakın bir dostun yok.'}
]
function backgroundCards(d){
 const b=bg[d.bg]
 return '<div class="originGrid">'+bg.map(({title,icon},j)=>'<button aria-pressed="'+(j===d.bg)+'" class="originTile" '+hook(()=>{d.bg=j;wizard(1)})+'>'+i(icon,30)+'<span>'+title+'</span></button>').join('')+'</div>'+
 '<div class="originStory" aria-live="polite"><div class="row">'+i(b.icon,25)+'<b>'+b.title+'</b></div><p>'+b.story+'</p><div class="tags"><b>'+town(hometownByStory[d.bg])+'</b><b>'+tl(b.cash)+'</b><b>'+skills[b.talent]+' +'+(b.bonus||1)+'</b></div></div>'
}
