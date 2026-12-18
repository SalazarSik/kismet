function harbourArt(){
 const glint=(x,y,size,delay)=>'<span class="twinkle" style="left:'+x+'%;top:'+y+'%;width:'+size+'px;animation-delay:-'+delay+'s"></span>'
 return '<div class="nightSky">'+[[8,22,7,1],[24,14,12,2.7],[76,19,9,.2],[82,11,6,1.7],[11,32,5,2],[91,30,11,1.3],[32,8,4,2.3],[63,9,6,1.1],[69,26,4,0],[19,38,6,.3],[75,37,5,.9]].map(a=>glint(...a)).join('')+'</div>'
}
function charm(size){
 return '<img class="amulet" width="'+size+'" height="'+size+'" src="'+beadUrl+'" alt="" draggable="false">'
}
function titleArt(){
 return '<div class="kLockup">'+charm(110)+'<h1><img src="'+wordUrl+'" alt="'+esc(gameTitle)+'" draggable="false"></h1><p>'+esc(brand.tr.slogan)+'</p><span>'+esc(gamePlace.toLocaleUpperCase('tr-TR'))+'</span></div>'
}
function brandIdentity(){
 return '<div class="brandSignature">'+charm(49)+'<div><b>'+esc(gameTitle)+'</b><small>'+esc(brand.tr.slogan)+'</small></div></div>'
}
