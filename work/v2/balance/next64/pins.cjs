// Local, offline smoke on an assembled game. No persistent browser profile.
// node balance/next64/pins.cjs [Kismet.html] [--baseline] [--width=390]
'use strict'
const assert=require('node:assert/strict')
const {chromium,webkit}=require('playwright-core')
const {pathToFileURL}=require('node:url')
const {join,resolve}=require('node:path')
const headless=require('../next60/browser.cjs')
const args=process.argv.slice(2),file=args.find(arg=>!arg.startsWith('--'))
const url=pathToFileURL(file?resolve(file):join(__dirname,'Kismet.html')).href
const legacy=args.includes('--baseline')
const only=Number(args.find(s=>s.startsWith('--width='))?.split('=')[1])
const views=[
 [webkit,390,844],[chromium,320,568],[webkit,375,667],
 [webkit,568,320],[webkit,740,360],[webkit,844,390],
 [webkit,768,1024],[chromium,1440,900]
]

// Run in the live page. A missing/finished activity must never renumber the other signs.
function inspectTown({d,legacy}){
 const issues=new Set(),bad=why=>issues.add(why),base=new Map()
 const state=()=>({pins:0,clicks:0,frames:0,checks:0,moved:0,filters:0,jobs:0,upper:0,dx:0,dy:0})
 const totals=state()
 const round=v=>Math.round(v*10)/10,point=r=>[(r.left+r.right)/2,(r.top+r.bottom)/2]
 const id=row=>row[5]||row[1].name
 const route=routeIndex(d),leg=routeStep(route,d)
 const employed=jobs.map((_,j)=>j).filter(j=>routesByJob[j]===d)
 const setup=(j,home=true,proj=true,origin=false)=>{
  Object.assign(g,{here:d,job:j,residence:home?d:(d+1)%city.length,house:home?2:0,
   bg:origin&&d===9?3:0,home59:origin?d:0,flags:proj?['acceptedProject'+route]:[],
   trips:circuits.map((_,k)=>proj&&route===k?leg:0),stamps63:[],tickets63:0,
   used:[],ticket:-1,archive:0,stall:0,degree:false,expired55:false,study:0})
 }
 const choices=[...employed,-1].map(j=>{setup(j);return {j,size:around().length}})
 const best=choices.sort((a,b)=>b.size-a.size)[0]
 const selected=employed.length?choices.find(x=>x.j!==-1).j:-1
 const setFull=()=>setup(selected)
 setFull()
 mapFilter='';render()
 const district=town(d),scene=$('scene'),labels=$('labels')
 const bounds=labels.getBoundingClientRect(),art=scene.getBoundingClientRect()
 const tile=scene.querySelector('.districtArt').getBoundingClientRect()
 if(Math.max(...['top','bottom','left','right'].map(key=>Math.abs(bounds[key]-art[key])))>1)bad('background bounds differ')
 if(bounds.width<=0||bounds.height<=0||bounds.top< -1||bounds.left< -1||bounds.right>innerWidth+1||bounds.bottom>innerHeight+1)bad('map clipped')
 const visible=r=>r.width>0&&r.height>0
 const overlap=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>.75&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>.75
 const clips=r=>r.left<bounds.left-1||r.top<bounds.top-1||r.bottom>bounds.bottom+1||r.right>bounds.right+1
 const footprint=el=>[el,...el.querySelectorAll('.stampPin63')].map(node=>node.getBoundingClientRect()).filter(visible)
 function open(el,row,k){
  const key=id(row)
  const target=document.elementFromPoint(...point(el.getBoundingClientRect()))
  if(!el.contains(target))return
  target.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}))
  if(!pop.open||!pop.querySelector('.stack button,.stack .panel'))bad(key+' failed to open')
  if(k&&pop.classList.contains('venue')){
   const shown=Array.from(pop.querySelectorAll('.stack>.group>h3'),h=>h.textContent.trim())
   if(shown.length!==1||shown[0]!==categories[k][1])bad(key+' '+k+' wrong group '+shown.join(','))
  }
  if(g.here!==d)bad(key+' travelled on tap')
  closePage()
  totals.clicks++
 }
 function inspect(tag,click=false){
  const rows=around(),nodes=[...labels.querySelectorAll('button.marker')],k=mapFilter
  totals.frames++;totals.upper=Math.max(totals.upper,rows.length)
  if(rows.length!==nodes.length)bad('marker count '+nodes.length+' expected '+rows.length)
  const expected=new Map(rows.map(row=>[id(row),row]))
  const sites=new Set(),boxes=[]
  if(expected.size!==rows.length)bad('ambiguous site IDs')
  const some=rows.some(r=>!k||r[2].includes(k))
  const go=labels.querySelector('.findTown')
  if(!!go===some)bad('missing/extra city fallback '+k)
  if(go){
   const box=go.getBoundingClientRect()
   if(clips(box)||!go.contains(document.elementFromPoint(...point(box))))bad('fallback blocked '+k)
  }
  const location=$('mapfoot').querySelector('.location')
  if(location&&visible(location.getBoundingClientRect()))boxes.push(['location',footprint(location)])
  for(const [i,node] of nodes.entries()){
   const key=node.dataset.site||(legacy&&rows[i]?id(rows[i]):null)
   if(!key||sites.has(key)||!expected.has(key)){bad('unknown/duplicate site '+key);continue}
   const row=expected.get(key)
   sites.add(key)
   const active=!k||row[2].includes(k)
   if(!node.getAttribute('aria-label')?.includes(row[0]))bad(key+' wrong label')
   if(node.disabled===active||node.classList.contains('fog')===active)bad(key+' wrong filter state '+k)
   const shouldStamp=row[1]===borough&&stampOpen63(d)&&(!k||k===city[d][10])
   if(!!node.querySelector('.stampPin63')!==shouldStamp)bad(key+' wrong stamp visibility '+k)
   const box=node.getBoundingClientRect(),[cx,cy]=point(box),shape=footprint(node)
   const css=getComputedStyle(node),pct=name=>css.getPropertyValue('--'+name).trim()
   const sx=pct(legacy?'l':'x'),sy=pct(legacy?'t':'y')
   const x=parseFloat(sx),y=parseFloat(sy)
   const ax=bounds.left+bounds.width*x/100,ay=bounds.top+bounds.height*y/100
   const below=node.classList.contains('below64')
   const tip=legacy?0:parseFloat(getComputedStyle(node,'::before').borderTopWidth)
   const dx=Math.abs(ax-cx),dy=legacy?Math.abs(ay-cy):Math.abs(ay-(below?box.top-tip:box.bottom+tip))
   if(!legacy){
    // The visible art is slightly larger than the clipping frame. Check actual
    // image geometry rather than assuming a fixed amount of tile overscan.
    const [tx,ty,side]=landmarks64[d][key]||[]
    const mapped=Math.hypot(tile.left+tile.width*tx/100-ax,tile.top+tile.height*ty/100-ay)
    if(!(mapped<=1.5)||below!==(side==='below'))bad(key+' mismatched artwork anchor '+round(mapped))
    if(!(tip>0)||getComputedStyle(node,'::before').display==='none')bad(key+' missing tip')
    shape.push({left:cx-1,right:cx+1,top:below?box.top-tip:box.bottom,bottom:below?box.top:box.bottom+tip})
   }
   if(!sx.endsWith('%')||!sy.endsWith('%')||!(x>=0&&x<=100&&y>=0&&y<=100))bad(key+' invalid anchor')
   if(!(dx<=1.5&&dy<=1.5))bad(key+' tip offset '+round(dx)+'×'+round(dy))
   totals.dx=Math.max(totals.dx,round(dx));totals.dy=Math.max(totals.dy,round(dy))
   if(!visible(box)||shape.some(clips))bad(key+' outside map')
   if(active){
    const hit=document.elementFromPoint(cx,cy)
    if(!node.contains(hit))bad(key+' covered by '+(hit?.className||hit?.tagName||'nothing'))
   }
   for(const [other,rects] of boxes){
    if(rects.some(a=>shape.some(b=>overlap(a,b))))bad(key+' overlaps '+other)
   }
   boxes.push([key,shape])
   const prior=base.get(key)
   if(!prior)base.set(key,{x,y,cx,cy,label:row[0]})
   else{
    totals.checks++
    const delta=Math.hypot(cx-prior.cx,cy-prior.cy)
    if(prior.x!==x||prior.y!==y||(!k&&prior.label===row[0]&&delta>1)){
     totals.moved++
     bad(key+' moved ('+tag+')')
    }
   }
   totals.pins++
   if(click&&active)open(node,row,k)
  }
  return sites
 }
 const full=inspect('full',true)
 if(!full.has('home')||!full.has('project')||full.has('jobDesk')!==!!employed.length||!full.has('borough'))bad('missing primary stop')
 const filterKeys=Object.keys(categories).filter(key=>key!=='origin'||d===localId())
 for(const key of filterKeys){
  const chip=[...$('filterBar').querySelectorAll('button')].find(b=>b.textContent.trim()===categories[key][1])
  if(!chip){bad('missing category '+key);continue}
  chip.click()
  if(mapFilter!==key)bad('chip ignored '+key)
  inspect('filter '+key,true)
  totals.filters++
 }

 // Exercise every employment address. A new public mini game may move between
 // work and leisure when a job changes, even in the same district.
 for(const j of employed){
  setup(j);filterBy('')
  const sites=inspect('job '+j,j!==selected)
  if(!sites.has('jobDesk'))bad('missing job '+j)
  totals.jobs++
 }
 for(const j of new Set([selected,-1]))for(const home of [false,true])for(const proj of [false,true]){
  setup(j,home,proj);filterBy('')
  const sites=inspect('house '+home+' project '+proj+' job '+j)
  if(sites.has('home')!==home||sites.has('project')!==proj||sites.has('jobDesk')!==(j!==-1))bad('dynamic address')
 }
 setup(-1,true,true,true)
 if(d===4)g.study=1
 filterBy('');inspect('hometown',true)
 filterBy('origin');inspect('origin filter',true)
 if(leg===2){
  setFull();g.trips[route]=3;filterBy('')
  if(!inspect('repeat project',true).has('project'))bad('missing repeat project')
 }
 setFull()
 const stops=around()
 for(const row of stops){
  setFull()
  // Same seasonal keys read by pending62. Shift, ferry and completed archive
  // use distinct flags in addition to per-activity cooldowns.
  g.used=row[3].map(t=>'act:'+t)
  for(const [n,t] of acts.entries())if(row[3].includes(t))g.used.push('game'+n)
  if(!legacy)for(const s of localScenes64[d])if(s.id===id(row))g.used.push('local64:'+s.id)
  if(row[1]===jobDesk)g.used.push('shift','extra','game'+jobs[selected].game)
  if(row[1]===station)g.archive=3
  if(d===0&&row[1]===pier)g.used.push('ferry62')
  if(row[1]===arcadeHall)g.ticket=1
  filterBy('')
  if(inspect('remove '+id(row)).has(id(row)))bad('completed stop remains '+id(row))
 }
 setFull();mapFilter='';render()
 if(totals.upper<best.size)bad('upper capacity '+best.size+' untested')
 return {district,issues:[...issues],totals,ids:[...base.keys()],map:[bounds.width,bounds.height]}
}

async function verify([engine,width,height]){
 const browser=await engine.launch(headless(engine))
 try{
  const mobile=width<1200
  const page=await browser.newPage({offline:true,viewport:{width,height},isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'})
  page.setDefaultTimeout(15000)
  const errors=[]
  page.on('pageerror',err=>errors.push(err.message))
  await page.goto(url)
  // New synthetic adult in this ephemeral context only.
  await page.locator('.newLife').click();await page.locator('.a18').click()
  for(let n=0;n<5;n++)await page.locator('.creator .btn').last().click()
  const catalog=await page.evaluate(()=>{
   sound=false
   Object.assign(g,{event:null,turn:9,used:[],job:-1,level:10,energy:94,money:125000,goalDone:true})
   closePage()
   return {count:city.length,jobs:jobs.length}
  })
  assert.equal(catalog.count,18)
  const reports=[]
  for(let d=0;d<catalog.count;d++){
   const report=await page.evaluate(inspectTown,{d,legacy})
   reports.push(report)
   if(!legacy&&width===390){
    await page.screenshot({path:join(__dirname,'webkit-390-town-'+d+'.png'),fullPage:true})
   }
   if(!legacy&&[0,9,17].includes(d)){
    const first=page.locator('#labels [data-site="borough"]')
    if(mobile)await first.tap();else await first.click()
    await page.waitForSelector('#popup[open]')
    await page.evaluate(()=>closePage())
   }
  }
  const sum=k=>reports.reduce((s,r)=>s+r.totals[k],0)
  const max=k=>Math.max(...reports.map(r=>r.totals[k]))
  const failures=reports.filter(r=>r.issues.length)
  const summary={view:engine.name()+' '+width+'×'+height,map:reports[0].map,towns:reports.length,jobs:sum('jobs'),maxPins:max('upper'),types:new Set(reports.flatMap(r=>r.ids)).size,
   frames:sum('frames'),pins:sum('pins'),opens:sum('clicks'),filters:sum('filters'),stable:sum('checks')-sum('moved'),moved:sum('moved'),worstOffset:[max('dx'),max('dy')],failures:failures.length}
  console.log(JSON.stringify(summary))
  if(legacy)console.log('Baseline layout issues:',[...new Set(failures.flatMap(r=>r.issues.filter(msg=>!msg.includes(' moved '))))].slice(0,5))
  else for(const r of failures)console.error(r.district,r.issues.slice(0,12).join('; '))
  assert.deepEqual(errors,[])
  assert.equal(sum('jobs'),catalog.jobs)
  return legacy||failures.length===0
 }finally{await browser.close()}
}
;(async()=>{
 const selected=views.filter(([,w])=>!only||only===w)
 assert.ok(selected.length,'invalid --width')
 for(const view of selected)if(!await verify(view))process.exitCode=1
})().catch(err=>{console.error(err);process.exitCode=1})
