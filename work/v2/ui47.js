// First glance, optional detail, and bounded lists. Keep actions in the original game callbacks.
function fold(icon,title,summary,body,extra=''){
 return '<details class="peek '+extra+'"><summary><span class="peekPic">'+(icon.startsWith('<')?icon:i(icon,21))+'</span><span class="fill"><b>'+title+'</b>'+(summary?'<small>'+summary+'</small>':'')+'</span>'+i('chevron-right',18)+'</summary><div class="peekBody">'+body+'</div></details>'
}
function metric(icon,name,value){
 return '<div class="metric"><small>'+i(icon,17)+name+'</small><b>'+value+'</b></div>'
}
function stepOfSeason(){
 const next=calendarSeason59(g,g.turn+1),year=calendarYear59(g,g.turn+1)
 return '<div class="seasonNext">'+i(seasonIcons[next],40)+'<div class="fill"><small>'+date()+'　→　1 tur · 3 ay</small><strong>'+seasons[next]+' '+year+'</strong></div>'+infoButton('Mevsim geçişi','<p>Etkinliklerin yenilenir. Yeni mevsimde bir karar verirsin.</p><p>Üç aylık bütçe tahminine çekiliş ve borç yapılandırması dahil değil.</p>')+'</div>'+
 '<div class="metrics">'+metric('energy','Enerji'+(powerLeft59()?' · +25 × '+powerLeft59():''),g.energy+' → '+clamp(g.energy+recovery()))+metric('heart','Sağlık',g.heart+' → '+clamp(g.heart-healthLoss()))+'</div>'
}
function traitPicker(d,key,options){
 const n=d[key],strongSide=key==='strong'
 const icons=strongSide?['people','skill','park','flower','trophy']:['user','money','star','winter','clock-3']
 return '<div class="traitGrid">'+options.map(([name],j)=>btn(i(icons[j],22)+name,()=>{d[key]=j;wizard(2)},'traitTile'+(n===j?' chosen':''))).join('')+'</div><div class="traitNote">'+i('circle-check',18)+options[n][1]+'</div>'
}
function shortLocation(){
 const places=[localId(),g.residence,g.here]
 return new Set(places).size===1?pair('Mahallen',town(g.here)):pair('Memleketin',town(localId()))+pair('Evin',town(g.residence))+pair('Şu an',town(g.here))
}
function activityIcon(key,amount){
 const icon=key
 return '<span class="statTag" role="img" aria-label="'+stats[key]+' '+(amount>0?'artı ':'eksi ')+Math.abs(amount)+'">'+i(icon,16)+'<span>'+(amount<0?'−':'+')+fmt(Math.abs(amount))+'</span><span class="statWord"> '+stats[key]+'</span></span>'
}
