let mapFilter=''
const amenityList=[
 ['Gar',station,['learn']],['Kampüs',campus,['learn','earn']],['İskele',pier,['earn','fun']],['Çarşı',shop,['earn','care','fun']],
 ['Meydan',boga,['earn','social']],['Park',park,['care','social']],['Kafe',cafe,['earn','care','social']],['Sahne',stage,['earn','social']]
]
const amenities=[[0,2,5,6,7,4],[7,2,6],[6,3],[7,6,4],[1,2,5],[2,4,3],[2,6,5],[1,6],[5,4],[3,4,6],[3,4,5],[3,6],[1,3,4],[2,5],[7,5,4],[7,3,6],[2,3,7],[5,6]]
function around(d=g.here){
 const c=city[d],rows=amenities[d].map(j=>{
  const [label,fn,cats]=amenityList[j]
  return [d===0&&j===5?'Moda':d===0&&j===4?'Boğa':label,fn,j===7&&[1,3].includes(d)?[...cats,'fun']:cats]
 })
 rows.unshift([g.bg===3&&d===localId()?'Dükkân':c[5],borough,[c[10],...(d===localId()?['origin']:[])]])
 if(d===g.residence)rows.push(['Evim',home,['care','social','learn','fun']])
 if(projectAt(d))rows.push(['Proje',project,['earn']]) 
 rows.push(['Mahalle',arcadeHall,['fun','social']],['Yeraltı',underworld,['dark']])
 if(g.job>=0&&d===routesByJob[g.job])rows.push(['İş yerim',jobDesk,['earn']])
 return rows
}
function areaArt(d){return '<div class="districtArt sheet'+Math.floor(d/6)+'" style="background-position:'+(d%3*50)+'% '+(d%6>=3?100:0)+'%"></div>'}
function cityButtons(){
 const rows=around(),len=rows.length,cols=len<=8?2:3,lines=Math.ceil(len/cols)
 const pins=rows.map(([label,fn,cats],idx)=>{
  const fog=mapFilter&&!cats.includes(mapFilter),r=Math.floor(idx/cols),count=Math.min(cols,len-r*cols)
  let x=(idx%cols+.5)*100/count+(cols===2?(r%2?5:-5):0),y=12+r*65/(lines-1)+(idx%2?2:-1)
  if(g.here===0){[x,y]=new Map([[borough,[82,35]],[station,[48,12]],[pier,[15,12]],[park,[16,36]],[cafe,[48,35]],[stage,[83,12]],[boga,[84,77]],[home,[17,57]],[project,[82,56]],[arcadeHall,[33,79]],[underworld,[48,55]],[jobDesk,[59,79]]]).get(fn)||[x,y]}
  if(g.here===14){[x,y]=new Map([[borough,[82,71]],[stage,[76,39]],[park,[28,29]],[boga,[32,59]],[arcadeHall,[24,81]],[underworld,[50,11]],[jobDesk,[82,12]],[home,[15,10]],[project,[52,80]]]).get(fn)||[x,y]}
  const icons=mapFilter&&!fog?[mapFilter]:cats.slice(0,2)
  return '<button class="marker'+(fog?' fog" disabled':'"')+' aria-label="'+label+' · '+cats.map(k=>categories[k][1]).join(', ')+'" style="--l:'+x+'%;--t:'+y+'%" '+hook(fn)+'>'+label+'<span class="pinIcons">'+icons.map(k=>catIcon(k,14)).join('')+'</span></button>'
 }).join('')
 return pins+(mapFilter&&!rows.some(r=>r[2].includes(mapFilter))?btn(categories[mapFilter][1]+' olan semtler '+i('arrow-right',16),cityMap,'btn findTown'):'')
}
function filterBy(k){
 mapFilter=k;mapChips();$('labels').innerHTML=cityButtons()
}
function mapChips(){
 const filters=['earn','learn','care','social','fun','dark',...(g.here===localId()?['origin']:[])]
 $('filterBar').innerHTML=filters.map(k=>btn(catIcon(k,16)+categories[k][1],()=>filterBy(mapFilter===k?'':k),mapFilter===k?'active':'')).join('')
}
function venue(title,cats){
 const keys=Object.keys(cats),focus=mapFilter&&keys.includes(mapFilter)?mapFilter:''
 const rest=keys.filter(k=>k!==focus)
 const hint=focus&&rest.length?'<div class="outside"><span>'+rest.map(k=>catIcon(k,16)+categories[k][1]).join(' ')+'</span>'+btn('Tümünü göster',()=>{filterBy('');venue(title,cats)},'plain')+'</div>':''
 modal(title,(focus?[focus]:keys).map(k=>group(k,cats[k]())).join('')+hint,null,'venue')
}
