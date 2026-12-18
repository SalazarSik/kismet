function switchAudio(){
 sound=!sound;try{localStorage.setItem('omur-sound',sound?'on':'off')}catch{}
 settings();tone(760)
}
function renderCity(season){
 const tabs=[['user','Profil',character],['people','İlişkiler',people],['city','Harita',cityMap],['chevrons-right','Mevsimi geç',nextPage],['ms','Kariyer',openCareers],['sp','Alışveriş',()=>market()],['journal','Günlük',diary]]
 $('nav').classList.toggle('medalReady60',available60().length>0||g.points>0)
 $('nav').innerHTML=tabs.map(([k,t,f],n)=>btn('<span>'+(n===0?avatar(g.appearance,age(),27):n===5?spIcon:n===4?morLogo:i(k,n===3?34:24))+'</span>'+t,f,n===3?'goSeason':'',false,n===5?'Alışveriş · Sarı Site':n===4?'Kariyer · Mor Site':n===0&&$('nav').classList.contains('medalReady60')?'Profil · Bildirim':t)).join('')
 $('profile').innerHTML=btn(Object.entries(stats).map(([k,name],j)=>'<span class="ring" style="--v:'+clamp(g[k])+'%;--c:'+colors[j]+'">'+i(k,19)+'</span>').join(''),character,'rings',false,'Durum · '+Object.entries(stats).map(([k,t])=>t+' '+g[k]).join(', '))+
 btn('<b class="'+(g.money<0?'bad':'')+'">'+tl(g.money)+'</b><small>'+date()+'</small>',wallet,'bank',false,'Cüzdan · '+tl(g.money))+iconBtn('settings','Ayarlar',settings,'square updateSettings66'+(hasUpdate66()?' pending66':''))
 $('map').dataset.season=season;$('map').setAttribute('aria-label',town(g.here)+' haritası')
 mapChips();$('labels').innerHTML=cityButtons()
 $('scene').innerHTML=areaArt(g.here)+(season===1?'':Array.from({length:season===3?38:12},(_,j)=>'<span class="pet" style="left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*14+'s;animation-duration:'+(7+Math.random()*8)+'s;background:'+['#ffc2dc','','#ffcb65','white'][season]+'"></span>').join(''))
 mapFoot()
}
