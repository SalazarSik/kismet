// Childhood starts with a setting. The player's own experiences supply the adult biography.
const origins54=[
 ['Mahalle avlusu','Mahalle sineması','Avluda film gecesi var.','Perdeyi ger','Komşularınla avluyu açık hava sinemasına çevirdin.',0,'Afişi çiz','Çizdiğin afiş mahalledeki bütün dükkânlara asıldı.',2],
 ['Kalabalık ev','Evde dayanışma','Bu yaz evde masraflar arttı.','Bütçeyi çıkar','Hesap defterini annenle tutmaya başladın.',1,'Mutfağa gir','Komşular ilk siparişlerini verdi. Ailece yemek hazırladınız.',4],
 ['Okul lojmanı','Burs başvurusu','Okulun bir üniversite bursu var.','Deneyini sun','Kendi yaptığın devreyi burs jürisine gösterdin.',1,'Sahneye çık','Burs görüşmesinde okul şenliğini nasıl yönettiğini anlattın.',0],
 ['Aile dükkânı','Vitrin değişiyor','Baban vitrini sana bırakıyor.','Vitrini boya','Yaptığın resim dükkânın simgesi oldu.',2,'Ürünleri diz','En çok sorulan ürünleri ön rafa yerleştirdin.',4],
 ['Çarşı içi','Çarşıda yaz','Ayakkabıcının eski tabela boyası dökülüyor.','Tabelayı yenile','Usta, çizdiğin ayakkabıyı dükkânın yeni tabelasına taşıdı.',2,'Esnafı topla','Çarşıdaki dükkânlar birlikte boyandı. Usta ilk fırçayı sana verdi.',0],
 ['İskele yanı','İlk olta','Baban yazın eski oltasını sana verdi.','Düğüm öğren','Misina artık elinden kaymıyor. Oltanı kendin hazırladın.',4,'Kıyıya in','İlk balığını babanla iskelede tuttun.',3],
 ['Prova odası','İlk gitar','Okul grubuna ikinci el bir gitar geldi.','Ritim tut','İlk provada ritmi sen tuttun.',3,'Beste yap','Yazdığın ilk nakaratı okul grubuyla prova ettin.',2],
 ['Sahafın üstü','Eski sandık','Dedenin sandığında gar fotoğrafları var.','Tarihlere bak','Fotoğrafları yıllara ayırıp bir gar albümü yaptın.',1,'Kapak çiz','Gar albümünün kapağında artık senin çizimin var.',2],
 ['Yeni apartman','Son taşınma','Evin girişinde yine koliler var.','Komşularla tanış','Yeni evin ilk akşamı komşularla çay içtin.',0,'Odanı kur','Yeni odanda okul fotoğraflarına bir köşe ayırdın.',4]
]
function originName54(){if(g.ancestors59?.length)return 'Hanedan · '+(g.ancestors59.length+1)+'. nesil';return g.yearbook52?origins54[g.bg][0]:bg[g.bg].title}
function bio54(){
 if(g.ancestors59?.length)return 'Ailenin mirasıyla kendi yolunu çiziyorsun.'
 if(!g.yearbook52)return bg[g.bg].story
 const n=g.yearbook52.campus?.summer
 return town(localId())+' · '+(n===0||n===1?origins54[g.bg][4+3*n]:'Okul yıllarından iki arkadaşın hâlâ yanında.')
}
function startAge54(){
 tabPart=0
 modal('','<div class="between"><h2 id="title">Ne zaman başlayalım?</h2>'+iconBtn('x','Kayıtlarım',backFromWizard,'plain')+'</div>'+
 [6,18].map((age,n)=>btn(avatar(look(),age,74)+'<span>'+age+' yaş<small>'+(n?'Hızlı başlangıç':'Okul yılları')+'</small></span>'+i('chevron-right',21),()=>{
   draft.fromSix=!n
   if(n){delete draft.growing54;wizard(0);return}
   draft.growing54=true
   draft.appearance.beard=0
   childSetup54()
 },'start54 a'+age)).join(''),null,'creator')
}
function portraitEditor54(target,age,done){
 tabPart=0
 const copy={...target.appearance}
 if(age<16)copy.beard=0
 modal('Görünüşün','<div id="look">'+editor(copy,age)+'</div><div class="row">'+btn('Vazgeç',done,'btn light')+btn('Kaydet',()=>{target.appearance=copy;done()},'btn fill')+'</div>',null,'creator fitting54')
}
function childSetup54(){
 const d=draft
 modal('','<div class="between"><h2 id="title">6 yaş</h2>'+iconBtn('x','Vazgeç',backFromWizard,'plain')+'</div>'+
 '<div class="row">'+btn(avatar(d.appearance,6,74),()=>portraitEditor54(d,6,childSetup54),'photo54',false,'Görünüşünü değiştir')+
 '<label class="nameBox fill">Adın ve soyadın<input autocomplete="off" maxlength="24" id="name" value="'+esc(d.name)+'" placeholder="İsim gir"></label></div>'+
 '<h3>Çocukluğun nerede başlıyor?</h3><div class="originGrid">'+origins54.map(([label],j)=>btn(i(bg[j].icon,26)+'<span>'+label+'</span><small>'+town(hometownByStory[j])+'</small>',()=>{
 const scroll=pop.scrollTop;d.bg=j;childSetup54();pop.scrollTop=scroll
 },'originTile home54'+(d.bg===j?' selected54':''))).join('')+'</div><div class="row">'+
 iconBtn('arrow-left','Başlangıç yaşı',startAge54)+btn('Okula başla'+i('arrow-right',18),()=>{
 if(!d.name.trim())return $('name').focus()
 Object.assign(d,{strong:0,weak:3,goal:0,abilities:[2,2,2,2,2]})
 acceptDraft()
 },'btn fill')+'</div>',null,'creator child54')
 $('name').oninput=e=>d.name=e.target.value
 $('name').onfocus=e=>e.target.select()
}
function chooseSummer54(b,n){
 const c=campusState(b),o=origins54[g.bg]
 if(c.page!=='summer'||year53(b)!==10||![0,1].includes(n))return
 c.summer=n;c.page='story'
 g.log.unshift(['Okul · 2024',16,o[4+3*n]])
}
function graduation54(){
 const b=g.school52
 if(!b?.result||b.picks.length!==12)return
 const grown=g.growing54?growth54(b):{gift:g.strong,flaw:g.weak}
 const {gift,flaw}=grown
 const why=grown.why
 const info='<p>'+strong[gift][0]+' · '+strong[gift][1]+'</p><p>'+weak[flaw][0]+' · '+weak[flaw][1]+'</p>'+(g.growing54?'<p>'+why+' bu yönünü etkiledi.</p>':'')
 const finish=()=>{
  if(g.school52!==b)return
  leaveSchool();g.guide54=true
  log(bio54()+' Hayalin “'+goals[g.goal][0]+'”.')
  mapFilter='';commit();reply()
 }
 modal('18 yaş','<div class="row">'+btn(avatar(g.appearance,18,78),()=>portraitEditor54(g,18,()=>{save();graduation54()}),'photo54',false,'Görünüşünü değiştir')+
 '<div class="fill"><b>'+esc(g.name)+'</b><small>'+strong[gift][0]+' · '+weak[flaw][0]+'</small></div>'+infoButton('Kişiliğin',info)+'</div>'+
 (g.growing54?'<h3>Hayalin ne?</h3><div class="dream54">'+goals.map(([t,d],n)=>btn(t+(g.goal===n?i('check',17):''),()=>{g.goal=n;save();graduation54()},'answer53'+(g.goal===n?' selected54':''))).join('')+'</div><small>'+goals[g.goal][1]+'</small>':'')+
 btn('İstanbul’a geç'+i('arrow-right',18),finish,'btn wide'),null,'grad54')
}
function welcome54(){
 modal('Yeni bir dönem','<div class="welcome54"><b>18 yaşındasın.</b><small>'+ (g.study?'Üniversiteye kayıtlısın.':'Okumak da çalışmak da sana bağlı.')+'</small></div>'+
 [['city','Haritada bir yere dokun.'],['work','Mor Site’den iş ara.'],['chevrons-right','Ortadaki tuşla mevsimi geç.']].map(([k,t])=>'<div class="row guide54">'+i(k,23)+t+'</div>').join('')+
 btn('Başlayalım',()=>{delete g.guide54;save();reply()},'btn wide'),null,'intro54')
}
