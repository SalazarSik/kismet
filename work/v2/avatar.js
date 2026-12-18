const toneSets={
 skin:['#ffdfc6','#f8be91','#dc956a','#bd7650','#945337','#653b30'],
 hair:['#242235','#56342e','#97462e','#ca7744','#ecc06c','#b5b3c3','#8a508e','#236372'],
 iris:['#54392d','#18766e','#3877ad','#7e8739','#8f59b8','#a96a23'],
 cloth:['#138885','#e96753','#7755b7','#eda52a','#435c93','#323348','#d36095','#95a25d'],
 acc:['#353153','#6a3a24','#c3455b','#d39532','#1c8375','#4369be']
}
const parts=[
['hair','Saç',['Dağınık','Küt','Kıvırcık','Dalgalı','Kısa','Topuz','Ayrık','Kazınmış','Uzun','Kel'],'hair'],
['jaw','Yüz',['Oval','Yuvarlak','Köşeli','Sivri'],'skin'],
['brow','Kaş',['Kavisli','Düz','Köşeli','İnce','Kalkık'],'browColor'],
['eye','Göz',['Badem','İri','Çekik','Kirpikli','Uykulu'],'iris'],
['nose','Burun',['Minik','Kemerli','Yuvarlak','Uzun','Düğme']],
['mouth','Dudak',['Tebessüm','Gülüş','Ciddi','Gamzeli','Dolgun']],
['beard','Sakal',['Yok','Kirli','Tam','Bıyık','Keçi'],'chin'],
['addon','Aksesuar',['Yok','Yuvarlak','Köşeli','Güneş','Küpe','Kulaklık','Çil','Halka'],'acc'],
['outfit','Kıyafet',['Kapüşonlu','Tişört','Ceket','Gömlek'],'cloth']]
toneSets.browColor=toneSets.chin=toneSets.hair
function look(seed=0){let a={};for(let [k,,opts,color] of parts){a[k]=0;if(color)a[color]=0}
Object.assign(a,{hairColor:[1,2,0,0,1,4,2,0][seed],browColor:1,chin:1,skin:[1,0,2,0,4,0,1,3][seed],hair:[0,3,2,1,5,6,8,7][seed],eye:seed%2?3:0,cloth:seed});return a}
const hueKey=(p)=>p==='hair'?'hairColor':p
function cleanLook(s){let a=look(s.face);for(let [k,v] of Object.entries(s.appearance||{})){let max=parts.find(p=>p[0]===k)?.[2].length||toneSets[k==='hairColor'?'hair':k]?.length;if(Number.isInteger(v)&&v>=0&&v<max&&Object.hasOwn(a,k))a[k]=v}return a}
function avatar(a,years=18,size=72,zoom=''){
let skin=toneSets.skin[a.skin],h=years>=68?'#e2dbcf':toneSets.hair[a.hairColor],ink='#29243a',eye=toneSets.iris[a.iris],cl=toneSets.cloth[a.cloth],ac=toneSets.acc[a.acc],brow=years>=68?'#837675':toneSets.hair[a.browColor],beard=years>=62?'#b2a9a1':toneSets.hair[a.chin]
const path=(d,f='none',s=ink,w=1.6)=>'<path stroke-linecap="round" stroke-linejoin="round" fill="'+f+'" d="'+d+'" stroke="'+s+'" stroke-width="'+w+'"/>',ell=(x,y,rx,ry,c,st='none',w=1.5)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+st+'" stroke-width="'+w+'"/>',mirror=v=>v+'<g transform="translate(120 0) scale(-1 1)">'+v+'</g>'
let long=[1,3,5,8].includes(a.hair),out=long?path(a.hair===5?'M23 48Q9 14 48 17C54 -10 93 0 89 23Q110 28 95 72L26 73Z':a.hair===1?'M21 83C8 -12 111 -12 99 84Q57 95 21 83':'M14 106Q22 98 16 85C13 72 24 60 19 49Q17 9 58 9T101 48C97 69 116 78 104 92L111 105Q57 117 14 106',h,ink,2):''
const youth=Math.max(0,Math.min(1,(18-years)/12))
if(youth)out+='<g transform="translate(60 92) scale('+(1-.23*youth)+' 1) translate(-60 -92)">'
out+=path('M10 125Q11 99 43 94L47 85H73L77 94Q109 99 110 125',cl,ink,2)+path('M47 78V96Q60 113 73 96V78Z',skin)+path('M48 81H72V95Q58 100 48 93Z','#93382650','none')
out+=[mirror(path('M43 91Q19 83 18 100L55 115L60 108Z',cl)+path('M43 109v10','none','white',2.6)),path('M40 96Q59 123 80 96','none','#ffffffaa',3),path('M36 96L47 88L60 106L73 88L84 96L74 123H46Z','#fffaf0')+mirror(path('M42 89L55 120L32 107L38 103L29 100Z',cl)),mirror(path('M47 88L59 104L43 110L35 96Z','#fff8eb'))+path('M60 106V120')][a.outfit]
if(youth)out+='</g><g transform="translate(60 60) scale('+(1+.08*youth)+' 1) translate(-60 -60)">'
out+=mirror(ell(27,62,8,10,skin,ink)+path('M22 61q3-5 6 3','none','#8a423d',1.6))
let jaw=['Q28 83 46 90Q60 98 74 90Q92 83 92 65','Q23 95 60 95T92 65','L32 82L48 93H72L88 82L92 65','Q33 82 56 94Q60 96 64 94Q87 82 92 65'][a.jaw]
if(years<10)jaw='Q25 91 60 93Q95 91 92 65'
out+=path('M28 65'+jaw+'Q100 14 60 14Q20 14 28 65Z',skin,ink,2)
out+=path('M29 64Q35 88 67 92Q51 98 37 83Z','#973b252b','none')
let iris=ell(44,58,5,6,eye,ink,1)+ell(44,58,2.5,4,ink)+ell(45.5,55.5,1.7,1.7,'white')
let eyeShape=[path('M35 58q7-12 17 0q-8 9-17 0','white')+iris,ell(44,58,8,8,'white',ink)+iris,path('M35 55q10-2 17 3q-10 9-17-3','white')+iris,path('M33 53q12-3 19 5q-12 12-19-5','white')+iris+path('M33 51l4 3m1-4 2 3'),path('M35 56h17q-8 11-17 0','white')+ell(44,58,4,3,eye,ink)+ell(45,57,1,1,'white')][a.eye]
if(youth)eyeShape='<g transform="translate(44 58) scale('+(1+.18*youth)+') translate(-44 -58)">'+eyeShape+'</g>'
out+=mirror(ell(37,67,6,3,'#e05c535e')+eyeShape+path(['M35 47Q42 43 51 47','M35 47L51 47','M34 46L40 44L51 48','M36 47Q45 41 51 45','M35 49Q41 43 51 43'][a.brow],'none',brow,[3,4,3.5,1.6,3][a.brow]))
out+=path(['M60 62l-2 5 4 1','M60 60l-4 8 6 1','M58 64q-7 6 3 6q6-1 3-4','M59 58l-2 12 6-1','M57 68q3-4 6 0'][a.nose],'none','#8f483d',1.7)
out+=[ '',path('M30 72Q58 105 90 72Q84 93 60 94Q36 92 30 72',beard,'none'),path('M28 60Q38 82 48 79L60 86L72 79Q82 82 92 60Q91 93 60 97Q29 92 28 60Z',beard),path('M60 72Q54 69 45 80L60 75L75 80Q66 69 60 72',beard,beard),path('M49 82Q60 87 71 82L68 93L60 96L52 93Z',beard)][a.beard]
out+=[path('M52 76Q60 82 68 76'),path('M49 75Q60 78 71 75Q60 93 49 75','white'),path('M53 78h14'),path('M50 76Q61 84 70 75M48 75l3-2m18 0 3 2'),path('M50 77L57 74L60 75L63 74L70 77Q60 86 50 77Z','#d96969','#983d47',1.1)][a.mouth]
if(years>=48)out+=mirror(path('M34 62l-3 2m5 1-3 2m14 5-3 5','none','#ae6a58',1))
let hair=[
'M28 58Q17 47 22 34L15 37Q17 24 30 20L26 12L44 14Q59 2 73 10L87 6L83 16Q109 22 96 53L91 58L89 39Q77 37 73 27Q60 42 41 39L49 30Q37 38 30 40Z',
'M21 65Q10 8 60 9Q107 8 98 74L88 82V41L75 40L72 34L71 40L32 40L30 82L21 76Z',
'M27 57Q14 55 19 41Q9 29 26 23Q26 10 40 13Q50 0 62 11Q75 2 83 16Q103 11 99 29Q110 41 94 52L90 57L85 38Q77 42 72 34Q60 45 51 35Q35 48 32 38Z',
'M22 86C32 70 5 48 26 24Q44 2 64 12Q101 5 99 55Q102 75 95 85Q86 77 89 62Q98 45 66 28C63 44 20 32 31 68Q35 78 22 86',
'M27 53Q11 6 60 12Q107 12 93 53L86 37L79 32Q57 35 37 32Z',
'M27 53C4 18 43 10 63 16Q106 10 94 54Q89 27 65 26Q55 38 28 41Z',
'M27 54Q10 24 42 14Q52 6 61 15Q94 4 98 38L92 54L87 38Q70 39 60 23Q55 39 32 39Z',
'M26 47Q20 13 60 13Q99 13 94 47L84 31Q60 24 36 31Z',
'M20 94Q17 39 23 29Q34 6 60 13Q91 3 100 39L99 95L91 102Q96 40 60 26Q25 34 29 99Z',''][a.hair]
if(hair)out+=path(hair,h,ink,2)+path(a.hair===5?'M36 27Q44 21 54 21':a.hair===2?'M29 30Q28 23 36 22M42 20Q46 15 51 19':'M33 28Q39 21 50 21','none',years>=48?'#fff9dfaa':'#fff4cc45',3)
if(a.addon>0&&a.addon<4)out+=mirror(a.addon===1?ell(43,58,12,11,'#ffffff30',ac,2.7):path('M30 51Q43 49 55 52L54 63Q45 70 33 64Z',a.addon===3?ac:'#ffffff20',ac,2.4)) +path('M55 56Q60 53 65 56M31 55L26 53M89 55L94 53','none',ac,2.5)
if(a.addon===4)out+=mirror(ell(23,71,3,3,ac,ink))
if(a.addon===5)out+=path('M16 60Q10 9 59 7Q109 9 104 60','none',ac,6)+mirror(ell(20,60,8,14,ac,ink,2))
if(a.addon===6)out+=mirror(ell(40,66,1,1,ac)+ell(44,69,1,1,ac)+ell(47,66,1,1,ac))
if(a.addon===7)out+=mirror(ell(23,76,4,6,'none',ac,2.5))
if(youth)out+='</g>'
let view=({eye:'25 39 70 38',brow:'25 30 70 46',mouth:'35 62 50 30',nose:'40 50 40 30',beard:'24 56 72 42',outfit:'10 70 100 50'})[zoom]||'0 0 120 120'
return '<svg class="portrait" width="'+size+'" height="'+size+'" viewBox="'+view+'" xmlns="http://www.w3.org/2000/svg">'+out+'</svg>'}
let tabPart=0
function editor(a=draft.appearance,years=18){
let [k,label,choices,c]=parts[tabPart]
const refresh=()=>{let y=pop.scrollTop;$('look').innerHTML=editor(a,years);pop.scrollTop=y}
let group=parts.map(([prop,l],j)=>prop==='beard'&&years<16?'':btn(l,()=>{tabPart=j;refresh()},j===tabPart?'sel':'')).join('')
return '<div class="preview">'+avatar(a,years,years<18?116:144)+btn(i('shuffle')+' Karıştır',()=>{for(let [p,,opts,col] of parts){if(p==='beard'&&years<16){a.beard=0;continue}a[p]=Math.floor(Math.random()*opts.length);if(col)a[hueKey(col)]=Math.floor(Math.random()*toneSets[col].length)}refresh()},'shuffle')+'</div><div class="pTabs">'+group+'</div><div class="between"><strong>'+label+'</strong><small>'+choices[a[k]]+'</small></div><div class="palette">'+choices.map((v,j)=>btn(avatar({...a,[k]:j},years,55,k),()=>{a[k]=j;refresh()},a[k]===j?'sel':'',false,v)).join('')+'</div>'+(c?'<div class="swatches">'+toneSets[c].map((v,j)=>btn('<span style="background:'+v+'"></span>',()=>{a[hueKey(c)]=j;refresh()},a[hueKey(c)]===j?'sel':'',false,label+' rengi '+(j+1))).join('')+'</div>':'')
}

