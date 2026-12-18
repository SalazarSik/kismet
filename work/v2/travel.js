let mapFilter=''
function areaArt(d){
 if(d===7||d===3)return '<div class="districtArt corridors65" style="background-position:'+(d===7?0:100)+'% 0"></div>'
 return '<div class="districtArt sheet'+Math.floor(d/6)+'" style="background-position:'+(d%3*50)+'% '+(d%6>=3?100:0)+'%">'+(d===14?theatre64():'')+'</div>'
}
function cityButtons(){
 const rows=around(),pins=rows.map(marker64).join('')
 return !rows.length?btn('Sıradaki durak '+i('arrow-right',16),cityMap,'btn findTown'):pins+(mapFilter&&!rows.some(r=>r[2].includes(mapFilter))?btn(categories[mapFilter][1]+' olan semtler '+i('arrow-right',16),cityMap,'btn findTown'):'')
}
function filterBy(k){
 mapFilter=k;mapChips();$('labels').innerHTML=cityButtons()
}
function mapChips(){
 const filters=['earn','learn','care','social','fun','dark',...(g.here===localId()?['origin']:[])]
 $('filterBar').innerHTML=filters.map(k=>btn(catIcon(k,16)+categories[k][1],()=>filterBy(mapFilter===k?'':k),mapFilter===k?'active':'')).join('')
}
function venue(title,cats){
 const bodies=Object.fromEntries(Object.entries(cats).map(([k,get])=>[k,get()]))
 const keys=Object.keys(bodies).filter(k=>bodies[k]),focus=mapFilter&&keys.includes(mapFilter)?mapFilter:''
 const rest=keys.filter(k=>k!==focus)
 const hint=focus&&rest.length?'<div class="outside"><span>'+rest.map(k=>catIcon(k,16)+categories[k][1]).join(' ')+'</span>'+btn('Tümünü göster',()=>{filterBy('');venue(title,cats)},'plain')+'</div>':''
 const body=(focus?[focus]:keys).map(k=>group(k,bodies[k])).join('')
 modal(title,body?body+hint:btn('Sıradaki durak '+i('arrow-right',16),cityMap),null,'venue')
}
