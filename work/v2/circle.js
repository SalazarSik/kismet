const friendPool=['İpek','Kaan','Derya','Eren','Mina','Aras','Öykü','Emir','Seda','Can','Zeynep','Umut','Selin','Doruk','Melis','Sarp','Yağmur','Ege','Buse','Ömer','Berrak','Elif','Cem','İlke']
function randomPortrait(){
 let a=look()
 for(const [key,,opts,col] of parts){a[key]=Math.floor(Math.random()*opts.length);if(col)a[hueKey(col)]=Math.floor(Math.random()*toneSets[col].length)}
 a.beard=Math.random()<.78?0:pick([1,2,3]);a.addon=pick([0,0,0,1,2,4,6]);a.browColor=a.chin=a.hairColor
 return a
}
function generateCircle(d,legacy=false){
 const subset=Array.from({length:6},(_,k)=>friendPool[(d.bg*5+k)%friendPool.length])
 const eligible=t=>t!==d.exclude&&!d.name.startsWith(t+' ')
 const pool=subset.filter(eligible),next=()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0]
 const names=legacy?['Ece','Mert','Ada']:[next(),next(),pick(friendPool.filter(t=>!subset.includes(t)&&eligible(t)))]
 const faces=Array.from({length:6},(_,i)=>legacy?look([1,3,2,4,5,0][i]):randomPortrait())
 faces[0].beard=0;faces[0].hair=pick([1,3,5,6,8]);faces[5].hair=pick([0,4,7,9]);faces[5].beard=pick([1,2,3]);faces[4].beard=0
 if(legacy){faces[0]=look(1);faces[5]=look(0)}
 const parents=legacy?d:bg[d.bg]
 return {names,faces,mother:parents.mother===false?0:legacy?56:pick([53,58,64,71]),father:parents.father===false?0:legacy?52:pick([48,55,61,67])}
}
function ensureCircle(s){
 const r=s.circle
 if(!r||!Array.isArray(r.names)||r.names.length!==3||r.names.some(t=>!friendPool.includes(t)&&!['Ece','Mert','Ada'].includes(t))||!Array.isArray(r.faces)||r.faces.length!==6||![r.mother,r.father].every(Number.isSafeInteger))s.circle=generateCircle(s,true)
 else s.circle={names:r.names,mother:r.mother,father:r.father,faces:r.faces.map((appearance,j)=>cleanLook({appearance,face:j}))}
 if(s.rel.length===5)s.rel.push(64)
 return s
}
const names=['Annen','','','','Çocuğun','Baban']
function syncCircle(){
 rememberChild59()
 names[0]=g.ancestors59?.length?'Ebeveynin':'Annen'
 names[5]=g.ancestors59?.length?parentName59(g.parent59?.name):'Baban'
 names[4]=heirName59(g)
 for(let j=1;j<=3;j++)names[j]=g.circle.names[j-1]
 names.splice(6,Infinity,...g.matches.map(m=>m.name))
}
function personAge(j){
 if(j>=6)return Math.max(18,age()+g.matches[j-6].born)
 if(j===0)return family59().at(-1)?.age??age()+27
 if(j===5)return Number.isInteger(g.parent59?.gap)?Math.min(85,age()+g.parent59.gap):age()+30
 return j===4?Math.floor((g.turn-g.child)/4):age()
}
const alive=j=>j===0?g.circle.mother>age():j===5?g.circle.father>age():true
const familyIndex=()=>alive(0)?0:alive(5)?5:1
const personArt=(j,s)=>j===4&&personAge(j)<18?i('heart',s):avatar(j>=6?g.matches[j-6].face:g.circle.faces[j],personAge(j),s)
function role(j){
 if(!j||j===5)return g.ancestors59?.length?'Ebeveynin':'Aile'
 if(j===4)return 'Çocuğun'
 if(g.partner===j)return g.married?'Eşin':'Sevgilin'
 if(j>=6)return 'Kıvılcım · '+town(g.matches[j-6].area)
 return j===3?'Fotoğraf grubundan':g.yearbook52?(j===1?'Sıra arkadaşın':'Okul arkadaşın'):bg[g.bg].roles[j-1]
}
function people(){
 function card(j){
 if(j===5&&g.ancestors59?.length&&!g.parent59)return ''
  if(!alive(j))return '<div class="row memorial">'+personArt(j,40)+'<div>'+parentLabel59(j)+'<small>Vefat etti</small></div></div>'
  const own=j===g.partner,pair=own?pairRead62():null
  const pending=pair&&(pair.exposed||pair.pact||pair.repair&&!once('repair61'))
  return option(personArt(j,own?50:42),names[j]+(own?' · '+role(j):''),bondBadge60(j),()=>meet(j),'','bond60 contact60-'+j+(own?' couple60':'')+(pending?' notice66':''))
 }
 const section=(title,ids)=>ids.length?'<h3>'+title+'</h3>'+ids.map(card).join(''):''
 const friends=[1,2,...(flag('ada')?[3]:[])].filter(j=>j!==g.partner)
 const matches=g.matches.map((m,j)=>j+6).filter(j=>j!==g.partner)
 modal('İlişkiler','<div class="kinGrid relations60">'+option('heart','Kıvılcım','',dating,'','spark60')+
  (g.partner>=0?card(g.partner):'')+section('Ailen',[0,5,...(g.child<0?[]:[4])])+section('Yakın çevren',friends)+
  (flag('ada')?'':option('park','Yeni biriyle tanış',g.here===8?'':town(8),()=>{mapFilter='';render();park()},'','new60'))+
  section('Eşleşmelerin',matches)+'</div>',null,'kinSheet')
}
function storyCopy(str){
 const guardian=alive(0)?'Annen':alive(5)?(g.parent59?'Ebeveynin':'Baban'):'Teyzen'
 return str.replaceAll('Annen',guardian).replaceAll('annen',guardian.toLocaleLowerCase('tr-TR'))
 .replaceAll('Ece’den mesaj',names[1]+' · Mesaj').replaceAll('Mert’ten mesaj',names[2]+' · Mesaj')
 .replaceAll('Ece’nin paketi','Paket geldi · '+names[1]).replaceAll('Ece’ye haber ver.',names[1]+' ile haberleş.')
 .replaceAll('Ece’ye bıraktın',names[1]+' ile paylaştın').replaceAll('Ece',names[1]).replaceAll('Mert',names[2])
}
function adaptStory(ev){
 let e={...ev,title:storyCopy(ev.title),text:storyCopy(ev.text)}
 if(e.face===3)e.person=1
 if(e.face===2)e.person=2
 if(g.event==='family'){
 const j=familyIndex()
 e.person=j
 e.text=j===1?names[1]+' eski bir tarif defteri buldu. Birlikte denemek ister misin?':names[j]+' eski bir tarifi birlikte yapmayı öneriyor.'
 }
 if((g.event==='intro1'||g.event==='intro3')&&!alive(0)&&!alive(5)){
 e.title=g.event==='intro1'?'Teyzenin faturaları':'Miras kalan dükkân'
 e.text=g.event==='intro1'?'Seni büyüten teyzen bu ay faturaları ödeyemiyor. Ona nasıl yardım edebilirsin?':'Ailenden kalan dükkânı teyzen işletiyor. Bu yaz dükkânı sana emanet etmek istiyor.'
 }
 e.choices=ev.choices.map(c=>{
 const out={...c}
 for(const k of ['label','desc','msg','loss','block'])if(typeof out[k]==='string')out[k]=storyCopy(out[k])
 for(const k of ['e','le'])if(c[k]?.rel0!=null&&!alive(0)){
 const {rel0,...rest}=c[k];if(alive(5))rest.rel5=rel0;else if(g.event==='family')rest.rel1=rel0;else rest.mood=(rest.mood||0)+Math.trunc(rel0/3)
 out[k]=rest
 }
 return out
 })
 return e
}
function familyMoment(){
 const both=alive(0)&&alive(5),j=familyIndex()
 const title=both?'Eski bir vapur bileti':j===1?'Aile albümü':'İki kişilik sofra'
 const text=both?'Annenle baban ilk kez tanıştıkları vapur hattında bir gezi planlıyor. Sen de gelir misin?':j===1?'Teyzen eski bir kutu buldu. Anne babanın gençlik fotoğraflarını birlikte ayıklamak istiyor.':names[j]+' bugün eski günleri özlediğini söyledi. Birlikte yemek yapmayı teklif ediyor.'
 return {title,text,icon:'home',choices:[{label:both?'Geziye katıl':j===1?'Anıları düzenle':'Mutfağa gir',desc:'Birlikte zaman geçir.',msg:both?'Ailece güvertede fotoğraf çektirdiniz.':j===1?'Teyzenle fotoğrafların arkasına tarih düştünüz.':'Birlikte eski tarifleri denediniz.',e:both?{rel0:10,rel5:10,mood:8}:j===1?{mood:14,skill:5}:{['rel'+j]:15,mood:10}},{label:'Başka bir gün',desc:'Bugün dinlen.',msg:'Bugünü kendine ayırdın.',e:{energy:8}}]}
}
function eventPortrait(e,size){return e.person!=null?personArt(e.person,size):e.face!=null?portrait(e.face,e.age||age(),size):i(e.icon||'journal',size-10)}
