// study is the next academic term. Active enrollment time includes stalled terms.
// A leave stores that term separately, suspending all student-only benefits.
const universityLimit55=24,leaveLimit55=4
function initCollege55(s){
 const natural=Math.max(0,(s.study||0)-1)
 s.attended55=Math.max(natural,clamp(s.attended55|0,universityLimit55))
 s.leaveUsed55=clamp(s.leaveUsed55|0,leaveLimit55)
 s.held55=!s.study&&!s.degree&&s.leaveUsed55<leaveLimit55?clamp(s.held55|0,16):0
 s.expired55=!!s.expired55&&!s.study&&!s.held55&&!s.degree
 s.practice55=s.flags.includes('overcome')?4:clamp(s.practice55|0,3)
}
const scholar55=()=>!!g.study&&g.bg===2&&!g.locked&&(g.attended55||0)<16
const studentRecord55=()=>!!(g.study||g.held55||g.expired55)
function education55(){
 if(g.degree)return 'Üniversite mezunu'
 if(g.held55)return 'Kayıt donduruldu'
 if(g.expired55)return 'Süre doldu · Telafi'
 return g.study?'Üniversite · '+g.study+'/16':'Lise mezunu'
}
function graduate55(){
 g.degree=true;g.study=0;g.held55=0;g.expired55=false;g.skill=clamp(g.skill+20);gain(70)
}
function advanceUniversity55(inside,notes){
 if(g.held55){
  if(++g.leaveUsed55>=leaveLimit55){
   g.study=g.held55;g.held55=0;notes.push('Kayıt dondurma süren doldu. Kampüse döndün.')
  }
  return
 }
 if(!g.study||inside)return
 g.attended55=(g.attended55||0)+1
 const missing=Math.floor(g.study/4)*2-g.stampsStudy
 if(missing<=0){
  g.study++
  if(g.study>=17){graduate55();notes.push('Üniversite diploması · +20 bilgi · +70 DP');return}
  g.skill=clamp(g.skill+2)
 }else notes.push('Kampüs · '+missing+' kredi eksik.')
 if(g.attended55>=universityLimit55){
  g.expired55=true;g.study=0
  notes.push('Öğrencilik süren doldu. Kampüs → Telafi dersi.')
 }else if(g.bg===2&&g.attended55===16)notes.push('Dört yıllık bursun bitti.')
}
function target56(){
 const term=Math.ceil((g.study||g.held55)/4)*4
 return {term,need:Math.max(0,term/2-g.stampsStudy)}
}
function studentNotice55(){
 if(g.held55)return pair('Kayıt donduruldu',(leaveLimit55-g.leaveUsed55)+' mevsim')
 if(!g.study)return ''
 const missing=Math.floor(g.study/4)*2-g.stampsStudy,left=universityLimit55-g.attended55
 const alerts=[]
 if(missing>0)alerts.push(missing+' kredi eksik')
 else if(missing<=0&&target56().need>0&&target56().term-g.study+1<=target56().need)alerts.push('Kampüs · Bu mevsim 1 kredi al')
 if(left<=4)alerts.push('Son '+left+' mevsim')
 if(scholar55()&&g.attended55===15)alerts.push('Bursun son mevsimi')
 return alerts.length?'<div class="shock52">'+i('school',20)+alerts.join(' · ')+'</div>':''
}
function changeLeave55(){
 const resume=!!g.held55
 if(!resume&&(!g.study||g.leaveUsed55>=leaveLimit55))return
 const lock=once('enrollment55')?'Gelecek mevsim.':!resume&&(once('lesson')||once('studentWork55'))?'Bu mevsim kampüste çalıştın.':''
 const title=resume?'Okula dön':'Kaydı dondur'
 detail(title,pair('Kredi',g.stampsStudy+'/8')+pair('Dondurma hakkın',(leaveLimit55-g.leaveUsed55)+' mevsim')+
 '<small>'+(resume?'Ücret ve öğrencilik hakları bu mevsim başlar.':'Ücret, burs ve öğrenci hakları durur. Süre bitince otomatik dönersin.')+'</small>',lock,()=>{
  if(once('enrollment55')||resume!==!!g.held55||lock)return
  if(resume){g.study=g.held55;g.held55=0}
  else{g.held55=g.study;g.study=0}
  used('enrollment55');log(resume?'Okula döndün.':'Kaydını dondurdun.');commit();modal('Öğrenci işleri',collegePanel55())
 },title)
}
function collegePanel55(){
 const remaining=leaveLimit55-g.leaveUsed55,held=g.held55
 const info='<p>16 mevsim ve 8 krediyle mezun olursun. Her yıl 2 kredi gerekir. Kütüphane veya hafıza oyunuyla mevsimde 1 kredi alabilirsin.</p><p>En fazla 24 aktif mevsim. Toplam 4 mevsim ara verebilirsin. Süren biterse eksik kredilerini kampüste ücretli tamamla.</p>'+(g.bg===2?'<p>Lojman bursu ilk 16 aktif mevsim için aylık 3.000 ₺.</p>':'')
 const status=g.expired55?'Telafi':held?'Donduruldu':g.study+'. mevsim'
 return '<div class="panel"><div class="between"><strong>'+status+' · '+g.stampsStudy+'/8 kredi</strong>'+infoButton('Öğrenci işleri',info)+'</div>'+bar(g.stampsStudy*12.5,'#09796a')+
 (g.expired55?'<small>Öğrenci hakların sona erdi.</small>':pair(target56().term+'. mevsim hedefi',target56().need?target56().need+' kredi kaldı':'Tamam ✓')+pair('Kalan süre',(universityLimit55-g.attended55)+' mevsim')+
 (scholar55()?pair('Burs',(16-g.attended55)+' mevsim'):'')+
 (remaining?option('calendar-days',held?'Okula dön':'Kaydı dondur',remaining+' mevsim',changeLeave55,once('enrollment55')?'Gelecek mevsim.':''):''))
 +'</div>'
}
function registration55(){
 if(g.degree)return '<div class="panel">Diploman hazır.</div>'
 if(g.expired55)return collegePanel55()+mapAct62('school','Telafi dersi','Dışarıdan +1 kredi',24,6500,g.stampsStudy===7?'Diplomanı aldın. +20 bilgi · +70 DP':'Bir krediyi tamamladın.',{},()=>{
   if(++g.stampsStudy>=8)graduate55()
 })
 if(studentRecord55())return collegePanel55()
 return act('school','Üniversiteye kaydol','4 yıl · 8 kredi',10,tuition53(),'Üniversiteye kaydoldun. Yılda 2 kredi topla.',{skill:4},()=>{g.study=1;used('enrollment55')})
}
function campusWork55(){
 const lock=!g.study?'Aktif öğrenci ol.':g.job>=0||g.retired?'Düzenli çalışanlara kapalı.':once('studentWork55')?'Bu mevsim çalıştın.':''
 const shift=(icon,title,energy,pay,note,extra='')=>act(icon,title,'Bir kampüs vardiyası · '+note,energy,0,note,{money:pay},()=>used('studentWork55'),lock||extra)
 return shift('journal','Kütüphane nöbeti',21,12600,'İade edilen kitapları raflara yerleştirdin.')+
 shift('school','Ders asistanlığı',29,15800,'Yeni öğrencilere ilk projelerinde destek oldun.',g.stampsStudy<2?'2 kredi gerekli.':'')
}
