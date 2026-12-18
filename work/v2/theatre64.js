// Local stage in the same 418 × 627 coordinate system as the illustrated square.
function theatre64(){
 const bay=x=>'<g transform="translate('+x+' 0)"><path fill="#9c6552" d="M0 80V50a9 9 0 0 1 18 0v30"/><path fill="url(#glass64)" stroke="#ffe5b0" stroke-width="1.4" d="M1 78V51a8 8 0 0 1 16 0v27Z"/><path stroke="#543f48" d="M9 43v35M1 53h16M1 62h16M1 75h16"/><path fill="#c78e6b" d="M-3 77h24v3H-3z"/></g>'
 const pillar=x=>'<g transform="translate('+x+' 0)"><path fill="#ab7155" d="M0 10h6v69H0z"/><path fill="url(#pillar64)" d="M0 9h5v68H0z"/><path fill="#fcdfb4" stroke="#ac775a" stroke-width=".6" d="M-1 10h8v5h-8zm0 64h8v6h-8z"/></g>'
 const banner=x=>'<g transform="translate('+x+' 10)"><path fill="#832335" d="M-1 0h20v41l-10-4-10 4Z"/><path fill="#c0383c" d="M0 0h15v39l-6-3-9 3Z"/><path d="M3 9q6 3 12 0c0 17-12 17-12 0" fill="#ffde89"/><path d="m5 13 3 1m2 0 3-1m-6 4q2 2 4 0" fill="none" stroke="#7b3228" stroke-width="1.2"/><path d="M3 28h12M4 31h10" stroke="#f7ad5a"/></g>'
 return `<svg class="theatre64" viewBox="0 0 418 627" preserveAspectRatio="none" aria-hidden="true">
 <defs>
 <linearGradient id="glass64" x2=".25" y2="1"><stop stop-color="#312c46"/><stop offset=".46" stop-color="#5e4e56"/><stop offset=".49" stop-color="#feae48"/><stop offset=".82" stop-color="#ffdf95"/><stop offset="1" stop-color="#5f3338"/></linearGradient>
 <linearGradient id="pillar64"><stop stop-color="#fff7d9"/><stop offset=".55" stop-color="#f6d4a3"/><stop offset="1" stop-color="#c0886c"/></linearGradient>
 <linearGradient id="facade64" x2=".05" y2="1"><stop stop-color="#b57153"/><stop offset=".19" stop-color="#ffddaa"/><stop offset=".83" stop-color="#efbe88"/><stop offset="1" stop-color="#b77453"/></linearGradient>
 </defs>
 <path d="M214 268 309 301 364 295 390 271 308 246Z" fill="#392946" opacity=".3"/>
 <g transform="matrix(1 .187 0 1 236 187)">
 <path d="M0 0h110v86H0z" fill="url(#facade64)"/>
 <path stroke="#b88060" opacity=".5" d="M0 22h110M0 32h110M0 41h110M0 51h110M0 61h110M0 71h110"/>
 <path d="M0 78h110v7H0z" fill="#aa6047"/>
 <path d="M0 81h110M0 84h110" stroke="#f2d2ac" stroke-width="1.7"/>
 ${[7,29,49,69,90].map(bay).join('')}
 ${[0,24,86,104].map(pillar).join('')}
 ${[8,86].map(banner).join('')}
 <path d="M31 27V6h54v21Z" fill="#78453d" stroke="#ffebc0"/>
 <path d="M33 8h49v17H33Z" fill="#34475b" stroke="#d6a66d"/>
 <g stroke="#d5a679" stroke-width=".85"><path d="M42 9v15m7-15v15m9-15v15m8-15v15m8-15v15"/></g>
 <path d="M25 30h66l-7 9H17z" fill="#9c2631"/>
 <path d="M25 30h66l-7 5H17z" fill="#e54540"/>
 <path d="M17 35h67v8H17z" fill="#712137" stroke="#edb05d"/>
 <path stroke="#ffdf8e" stroke-dasharray=".5 3" stroke-linecap="round" d="M19 37h64M19 41h64"/>
 <text fill="#fff5bf" stroke="#742238" paint-order="stroke" stroke-width="2.6" letter-spacing=".9" x="51" y="42" font-family="Georgia,serif" font-size="8" font-weight="bold" text-anchor="middle">TİYATRO</text>
 <path d="M31 80h53l-9 11H20z" fill="#e8bb99" stroke="#7f5148"/>
 <path d="M20 91h55m-52-3h55m-52-3h55m-52-3h55" stroke="#fff0d3" stroke-width="1.5"/>
 <path d="M49 80h18L57 92H38z" fill="#b33133"/>
 </g>
 <g transform="matrix(.43 -.27 0 1 346 207)">
 <path d="M0 0h89v87H0z" fill="#945b49"/>
 <path d="M2 7h85v72H2z" fill="#c48661"/>
 ${[5,35,65].map(bay).join('')}
 <path d="M4 15h81v21H4z" fill="#463842" stroke="#ffd69b" stroke-width="2"/>
 <path d="M15 15v20m14-20v20m14-20v20m14-20v20m14-20v20" stroke="#d9a36e" stroke-width="3"/>
 <path d="M1 5h89M1 40h89M1 80h89" stroke="#f5bd89" stroke-width="3"/>
 </g>
 <path fill="#fbe6c1" stroke="#be7759" d="M232 183 274 158 389 180 389 188 346 214 232 193Z"/>
 <path fill="#8c4c45" d="M346 207 389 180v7l-43 26Z"/>
 <path fill="#c06048" stroke="#f6ab77" d="m232 183 42-25 115 22-43 27Z"/>
 <path fill="#e38b68" d="m232 183 31-24 92 18-9 30Z"/>
 <path fill="#b74c37" d="m263 159 17-9 88 16-13 11Z"/>
 <path d="m232 183 31-24 92 18-9 30m9-30 13-11" fill="none" stroke="#ffc288" stroke-width="2"/>
 <path d="M234 189 346 211" stroke="#b07955" stroke-dasharray="2 3" stroke-width="2"/>
 <path fill="#fddaa6" stroke="#bc8260" d="m253 192 40-16 37 31z"/>
 <path fill="#b66f52" d="m263 191 30-11 28 22z"/><ellipse cx="292" cy="191" rx="5.5" ry="6" fill="#654542" stroke="#f8ce84" stroke-width="2"/>
 </svg>`
}
