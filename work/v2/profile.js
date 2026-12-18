function statusMeters(){
 return '<div class="statusMeters">'+Object.entries(stats).map(([k,label],j)=>'<div class="lifeMeter" style="--ink:'+colors[j]+'"><span style="width:'+clamp(g[k])+'%"></span>'+i(k,19)+'<b>'+label+'</b><strong>'+g[k]+'</strong></div>').join('')+'</div>'
}
function aboutMe(){
 const challenge=weak[g.weak],gift=strong[g.strong],goal=goals[g.goal]
 return statusMeters()+'<div class="profileLinks">'+medalLink60()+storeLink58()+option('work','Projelerim',g.trips.filter((_,j)=>projectOpen(j)&&g.trips[j]<3).length+' aktif · '+g.trips.filter(n=>n===3).length+' bitti',myProjects)+familyLink()+shopShortcut()+'</div>'+
 dynastyProfile59()+chapterPanel57()+schoolBook()+fold('journal','Hikâyem',town(localId())+' · '+gift[0]+' · '+challenge[0],'<div class="profileBox"><p>'+esc(bio54())+'</p>'+
 pair('Aktif oyun süresi',playTime())+pair(parentLabel59(0),alive(0)?personAge(0)+' yaşında':'Vefat etti')+
 (g.ancestors59?.length&&!g.parent59?'':pair(parentLabel59(5),alive(5)?personAge(5)+' yaşında':'Vefat etti'))+
 pair('İlişki',g.partner<0?'Bekâr':(g.married?'Evli':'Birlikte')+' · '+names[g.partner])+
 (g.child>=0?pair('Çocuğun · '+heirName59(),personAge(4)+' yaşında'):'')+
 (has('cat')?pair('Kedin',(g.turn-g.catStart)*3+' aydır yanında'):'')+'</div>'+
 '<div class="profileBox"><h3>Kişilik</h3><div><b>'+gift[0]+'</b><small>'+gift[1]+'</small></div>'+challengePanel55()+'</div>')+
 fold('city','Semtler',town(g.here),shortLocation())+recordLink60()+
 fold('school','Okul ve iş',g.study?'Öğrenci':jobTitle(),''+pair('Eğitim',education55())+
 (studentRecord55()?collegePanel55():'')+(has('course')?pair('Sertifika','Ön muhasebe'):'')+pair('Meslek',jobTitle())+
 (g.served?pair('Cezaevinde geçen süre',g.served*3+' ay'):'')+pair('Toplam deneyim',g.worked*3+' ay')+(g.job>=0?pair('Kıdem',g.tenure*3+' ay')+pair('Performans',g.perf+' / 100')+pair('Vardiya',once('shift')?'Tamamlandı':'Bekliyor'):'')+(g.track>=0?pair('Kariyer hedefi',jobs[g.track].titles[0]):''))+
 option('star',goal[0]+(g.goalDone?' ✓':''),goal[1]+(g.goalDone?' Hayalini gerçekleştirdin.':' Ödül 100 DP.'),roadmap)
}
function skillPage(){
 const bonuses=skills.map((s,j)=>skillVal(j)>g.abilities[j]?s+' +'+(skillVal(j)-g.abilities[j])+' → '+skillVal(j):'').filter(Boolean)
 return '<div class="profileBox">'+pair('Seviye '+g.level,g.xp+' / '+xpNeed()+' DP')+bar(100*g.xp/xpNeed(),'#9171d9')+'</div>'+
 pair('Beceriler',g.points+' puan boşta')+abilityUI(g.abilities,g.points,()=>character(1))+
 (bonuses.length?'<small>Ekipmanla birlikte · '+bonuses.join(' · ')+'</small>':'')+
 fold('trophy','Rekorlarım',g.records.filter(Boolean).length+' oyun',games.map((t,j)=>pair(t,g.records[j]+' puan')).join(''))
}
function belongings(){
 const v=vehicle(),homeSale=houseSale(g.house),carSale=v?vehicleSale(v[2]):0
 const equipment=[['seal','Kaçak madde','Yeraltı · Madde ağı'],['mask','Ruhsatsız silah','Yeraltı · Silah ağı'],...Object.entries(kit).map(([k,v])=>[k,v.title,gearBonus(k,gearRank(k))]),['bed','Ortopedik yatak','Mevsimlik +10 enerji'],['studio','Ev stüdyosu','Müzik ve tasarım bonusu'],['renovation','Ev yenilemesi','+10 enerji · +2 mutluluk']]
 const items=equipment.filter(([k])=>has(k))
 return '<div class="profileBox totalWorth"><small>Tahmini net varlık</small><strong>'+tl(netAssets())+'</strong><small>Borçlar düşüldü</small></div>'+
 option('money','Cüzdanı aç',tl(g.money)+(debtTotal()?' · Borç '+tl(debtTotal()):''),wallet)+cafeLink()+tradeLink()+
 (g.bg===3?shopShortcut():'')+'<h3>Konut ve araç</h3>'+option(propertyArt(g.house),houses[g.house]+' · '+town(g.residence),(g.house>=3?'Satış değeri '+tl(homeSale):'Sana ait tapu yok')+'<br>'+tl(costs()['Konut ve faturalar'])+' / ay',housing)+
 (v?option(vehicleArt(g.vehicle),v[0],'Satış değeri '+tl(carSale)+'<br>'+tl(vehicleCost())+' / ay',()=>listing(g.vehicle)):option('car-front','Garajın boş','Araç ilanlarına göz at',()=>market(0)))+
 fold('shopping-bag','Eşyalarım',items.length+' eşya · Albüm '+g.archive+'/3',(items.map(([k,t,d])=>pair(gearLabel(k,t),d)).join('')||'<small>Henüz ekipmanın yok.</small>')+marketLink())
}
function character(page=0){
 const tabs=['Genel','Beceriler','Varlıklar']
 modal('Profil','<div class="profileId">'+avatar(g.appearance,age(),68)+'<div class="fill"><h2>'+esc(g.name)+'</h2><small>'+age()+' yaşında · '+originName54()+'</small><b>Seviye '+g.level+' · '+jobTitle()+'</b></div></div>'+
 '<div class="subTabs">'+tabs.map((t,j)=>btn(t+(j===1&&g.points?' +'+g.points:''),()=>character(j),j===page?'active':'')).join('')+'</div>'+
 [aboutMe,skillPage,belongings][page](),null,'profilePage')
}
