// Only the player chooses this field. Existing saves never infer it from an avatar.
const genders68=['woman','man','other']
function cleanGender68(value){return genders68.includes(value)?value:''}
function genderLabel68(value,child=false){
 return [child?'Kız':'Kadın','Erkek','Diğer'][genders68.indexOf(value)]||''
}
function genderIcon68(value){
 const shape=value==='woman'?'<circle cx="12" cy="9" r="6.3"/><path d="M12 15.5v6M8.5 19h7"/>':
  value==='man'?'<circle cx="9.5" cy="14.5" r="6.3"/><path d="M14 10l7-7m-6 0h6v6"/>':
  '<circle cx="12" cy="15" r="6.3"/><path d="M12 8.7V2M9 3.5l6 3M9 6.5l6-3"/>'
 return '<svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffffb3" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shape+'</svg>'
}
function starterLook68(value){
 const a=look()
 if(value==='woman'){a.hair=3;a.eye=3}
 return a
}
function genderPicker68(target,child=false){
 function toggle(value){
  const preset=starterLook68(target.gender)
  const fresh=target===draft&&Object.keys(preset).every(k=>target.appearance[k]===preset[k])
  target.gender=target.gender===value?'':value
  // Never change a custom portrait, an heir or an existing player's appearance.
  if(fresh){
   target.appearance=starterLook68(target.gender)
   if(child)pop.querySelector('.photo54').innerHTML=avatar(target.appearance,6,74)
   else $('look').innerHTML=editor()
  }
  for(const b of pop.querySelectorAll('[data-gender68]'))b.setAttribute('aria-pressed',b.dataset.gender68===target.gender)
 }
 return '<div class="genderPicker68" role="group" aria-label="Cinsiyet">'+genders68.map(value=>
  '<button '+hook(()=>toggle(value))+' data-gender68="'+value+'" aria-pressed="'+(target.gender===value)+'">'+
  genderIcon68(value)+genderLabel68(value,child)+'<span>'+i('check',12)+'</span></button>'
 ).join('')+'</div>'
}
function profileGender68(page){
 const label=genderLabel68(g.gender)
 function edit(){
  const choice={gender:g.gender}
  const back=()=>character(page)
  modal('Cinsiyet',genderPicker68(choice)+btn('Kaydet',()=>{
   if(g.gender!==choice.gender){g.gender=choice.gender;writeLife()}
   back()
  }),back,'identity68')
 }
 return btn(avatar(g.appearance,age(),68)+'<span>'+(label||'Cinsiyet')+i('pencil',12)+'</span>',edit,'profileGender68',false,'Cinsiyeti düzenle'+(label?' · '+label:''))
}
