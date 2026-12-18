'use strict'
// Reconstruct the original 5.9 input on these 333 × 2 plans only. No game-state edits.
// The archived 5.9 totals retain their old 25/18/28/25 second budgets. Replace just
// those durations, holding the same action, school and navigation budgets.
const assert=require('node:assert/strict')
const {time59}=require('./timing.cjs')
function seed59(n){
 return ()=>{n=(n+0x6D2B79F5)|0;let x=Math.imul(n^(n>>>15),1|n);x^=x+Math.imul(x^(x>>>7),61|x);return ((x^(x>>>14))>>>0)/4294967296}
}
function games59(r){
 if(!r.games)return []
 if(r.tag==='cashier')return Array(r.games).fill(8)
 if(r.tag==='park')return Array(r.games).fill(3)
 // Only coffee and memory remain. The archive records gameSecs as 25C+18M.
 const m=(25*r.games-r.gameSecs)/7,c=r.games-m
 // On the academic path, memory precedes coffee in every season between
 // graduation and the research job. Confirmed by a 5.9 replay of all 18 paths.
 const overlap=r.tag==='academic'?r.prof-r.degree:0
 return [...Array(c-overlap).fill(0),...Array(overlap).fill([1,0]).flat(),...Array(m-overlap).fill(1)]
}
function adjusted59(r){
 const old=r.time59||time59(r),rand=seed59(r.seed+2000000)
 const rate=r.tag==='weak'?.2:r.tag==='expert'?.9:.55
 let fixed=0,hand=0,wins=0,legacy=0
 for(const n of games59(r)){
  const tries=[8,5,0,24,0,0,0,0,5][n]
  let s=0
  for(let k=0;k<tries;k++)s+=rand()<rate
  wins+=Number(s>=[3,2,0,4,0,0,0,0,3][n])
  legacy+=[25,18,0,28,0,0,0,0,25][n]
  if(n===0){if(s===8)hand+=.85*25;else fixed+=25}
  if(n===1){fixed+=5*(.55+1.2)+25*.65;hand+=.4*25*(.5+.5*s/5)}
  if(n===3)fixed+=1.76+(Math.min(24,s+3)-1)*(1.13+.17)
  if(n===8){hand+=s*4+(5-s)*2.5;fixed+=(5-s)*.5*10}
 }
 assert.equal(wins,r.wins,r.tag+'-'+r.b+' score replay')
 assert.equal(legacy,r.gameSecs||0)
 return old.map((t,i)=>t.total+(fixed+(hand-legacy)*[.8,1,1.25][i])/60)
}
module.exports={adjusted59}
if(require.main===module){
 for(const variant of ['free','paid']){
  const rows=require('./'+variant+'59.json').rows
  const mean=f=>rows.reduce((s,r)=>s+f(r),0)/rows.length
  console.log(variant,rows.length,'previous',mean(r=>(r.time59||time59(r))[1].total),'adjusted',mean(r=>adjusted59(r)[1]))
 }
}
