// Coordinates in the original district tile (percent). The pointer, not the label,
// touches the landmark. 'below' keeps the top skyline visible on short screens.
const landmarks64=[
 {station:[41,18],pier:[39,41],home:[81,31],borough:[74,57],project:[13,40],jobDesk:[38,64],bull:[63,70],garden:[32,86]}, // Kadıköy
 {home:[15,17],project:[53,11,'below'],jobDesk:[87,30],borough:[35,26],cafe:[75,58],palace:[43,67],fans:[76,18]}, // Beşiktaş
 {home:[17,74],project:[19,38],jobDesk:[81,28],borough:[43,20],roof:[57,45],shop:[79,60],rush:[49,68]}, // Levent
 {home:[19,26],project:[79,63],jobDesk:[84,25],borough:[55,34],stage:[27,42],trolley:[60,83]}, // Beyoğlu
 {home:[15,18],project:[54,74],jobDesk:[84,17],borough:[16,42],campus:[41,18],courtyard:[62,35],gulls:[80,49]}, // Üsküdar
 {home:[25,48],project:[69,20],jobDesk:[83,38],borough:[28,24],pavilion:[60,56],shore:[79,78]}, // Pendik
 {home:[34,24],project:[36,74],jobDesk:[64,45],borough:[17,64],pier:[62,79],bridge:[15,13,'below'],tea:[85,78]}, // Bebek
 {home:[79,83],project:[17,46],jobDesk:[72,23],borough:[47,35],metro:[87,49],tower:[37,18],garage:[26,81]}, // Maslak
 {home:[83,21],project:[66,81],jobDesk:[81,42],borough:[31,38],park:[24,67],lake:[56,56]}, // Sultangazi
 {home:[63,9,'below'],project:[82,63],jobDesk:[17,76],borough:[46,59],mosque:[42,21],pitch:[79,34]}, // Başakşehir
 {home:[78,37],project:[69,78],jobDesk:[31,45],borough:[54,56],stall:[40,82],square:[48,23]}, // Esenyurt
 {home:[87,32],project:[28,27],jobDesk:[24,74],borough:[29,46],underworld:[55,25],tram:[78,71],stop:[52,61]}, // Bağcılar
 {home:[14,31],project:[34,56],borough:[74,62],arcadeHall:[35,75],dome:[42,21],fountain:[60,75,'below']}, // Fatih
 {home:[43,43],project:[66,81],jobDesk:[48,91],borough:[34,70],pier:[85,62],fort:[57,12,'below']}, // Sarıyer
 {home:[25,22],project:[57,73],jobDesk:[36,58],borough:[82,71],show:[74,30],table:[16,43]}, // Gaziosmanpaşa
 {home:[17,19],project:[38,51],jobDesk:[70,20],borough:[14,67],stage:[37,34],gazebo:[83,81]}, // Nişantaşı
 {home:[15,85],project:[74,79],jobDesk:[54,17],borough:[59,48],band:[39,72],terrace:[19,33]}, // Bakırköy
 {home:[15,48],project:[76,24],jobDesk:[85,42],borough:[51,10,'below'],terminal:[77,59],flowers:[60,78]} // Sultanbeyli
]
function marker64([label,fn,cats,,,site]){
 const [x,y,side]=landmarks64[g.here][site]
 const fog=mapFilter&&!cats.includes(mapFilter)
 const icons=mapFilter&&!fog?[mapFilter]:cats.slice(0,2)
 const stamp=fn===borough&&!fog&&(!mapFilter||mapFilter===city[g.here][10])&&stampOpen63(g.here)
 // Match .districtArt's 1.5% overscan on all sides.
 const pos=v=>(v*1.03-1.5).toFixed(2)+'%'
 const cls='marker'+(side?' below64':'')+(fog?' fog':'')
 return '<button data-site="'+site+'" class="'+cls+'" '+(fog?'disabled ':'')+'aria-label="'+label+' · '+cats.map(k=>categories[k][1]).join(', ')+'" style="--x:'+pos(x)+';--y:'+pos(y)+'" '+hook(fn)+'>'+(stamp?'<span class="stampPin63">'+i('stamp',14)+'</span>':'')+label+'<span class="pinIcons">'+icons.map(k=>catIcon(k,14)).join('')+'</span></button>'
}
