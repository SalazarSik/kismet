// Rounded line art shares the map palette and 32-unit stroke grid.
Object.assign(art,{
 jail60:'<rect x="3" y="3" width="26" height="26" rx="5" fill="#999fcb"/><rect x="7" y="7" width="18" height="18" rx="1" fill="#424e79"/><path d="M11 7v18m5-18v18m5-18v18" stroke="#fff2c7"/><rect x="18" y="13" width="9" height="7" rx="1" fill="#ffb266"/>',
 lock60:'<rect x="8" y="3" width="16" height="20" rx="8" fill="#c8dafc"/><rect x="4" y="12" width="24" height="17" rx="4" fill="#ffd276"/><circle cx="16" cy="19" r="2.2" fill="#6c429c"/><path d="M16 19v5"/>',
 chip60:'<circle cx="16" cy="16" r="14" fill="#e65262"/><circle cx="16" cy="16" r="11.2" stroke="#fff0c1" stroke-width="4.4" stroke-dasharray="4.3 4.5" transform="rotate(-11 16 16)"/><circle cx="16" cy="16" r="8" fill="#752956"/><path d="M16 10l4 6-4 6-4-6Z" fill="#ffd970" stroke-width="1.3" stroke="#ffe89e"/>',
 cup60:'<path fill="#ffaf3f" d="M9 6H2q0 12 10 11m11-11h7q0 12-10 11M14 17h4v10h-4z"/><path fill="#ffda58" d="M7 3h18v7c0 15-18 15-18 0z"/><path d="M11 8v4" stroke="#fffbd4"/><path d="M9 25h14l2 4H7z" fill="#ed9750"/>',
 ball60:'<circle cx="16" cy="16" r="14" fill="#fe974b"/><path d="M3 10l26 12M10 29L22 3M6 6q13 10-3 15M26 26q-13-10 3-15"/><path d="M11 6l3-1" stroke="#ffdc92"/>',
 auto60:'<path fill="#76ccff" d="M5 17l4-10h14l4 10"/><path d="M5 20h5v7H5zm17 0h5v7h-5z" fill="#6d7290"/><rect x="2" y="14" width="28" height="10" rx="4" fill="#ff7268"/><path d="M6 18h3m14 0h3" stroke="#fff2b1"/>',
 van60:'<path fill="#ffc459" d="M2 6h17v17H2z"/><path d="M19 11h7l4 7v5H19z" fill="#75cbed"/><path d="M8 7v6h5V7" fill="#f67e59"/><circle cx="8" cy="24" r="4" fill="#9aa5cc"/><circle cx="24" cy="24" r="4" fill="#9aa5cc"/>',
 design60:'<path d="M4 28l3-10L23 2l7 7-16 16z" fill="#ffcd65"/><path d="M19 6l7 7M7 18l7 7M4 28l2-4 2 3z"/><path d="M20 22h9v7h-9z" fill="#ed80a8"/>',
 code60:'<rect x="3" y="4" width="26" height="20" rx="4" fill="#91d6fa"/><path fill="#9e9cfc" d="M12 24l-3 5h14l-3-5z"/><path d="M12 10l-4 4 4 4m8-8 4 4-4 4M17 9l-2 10"/>',
 lab60:'<path d="M11 3h10m-8 0v9L4 25q-1 4 4 4h16q5 0 4-4l-9-13V3" fill="#def6ff"/><path d="M9 18q5-4 14 0l5 8q0 3-4 3H8q-5 0-4-4z" fill="#55d5bf"/><path d="M12 23h1m5 2h1" stroke="#fff"/>',
 chef60:'<path fill="#ffe3b6" d="M6 18C-2 15 1 4 9 7c3-7 12-7 14 0 9-2 11 10 3 11v10H6z"/><path d="M6 23h20v5H6z" fill="#ff8372"/><path d="M11 18v-4m9 4v-4"/>',
 mic60:'<path d="M9 14l9 8-13 8-3-3Z" fill="#75cede"/><circle cx="20" cy="11" r="9" fill="#ff8da5"/><path d="M14 5l12 12M6 21l5 5"/>',
 tool60:'<path fill="#8bd6e9" d="M23 3a8 8 0 0 0-10 10L3 23a4 4 0 0 0 6 6l10-11A8 8 0 0 0 29 8l-6 5-5-5z"/><path stroke="#ffcb72" stroke-width="4" d="M6 26l7-7"/>',
 cinema60:'<rect x="3" y="10" width="26" height="18" rx="3" fill="#ff868b"/><path d="M3 14l-1-7 26-5 1 6z" fill="#a9a9f4"/><path d="M10 6l4 5m4-7 4 5M13 17v8l7-4z" fill="#ffe49e"/>',
 bell60:'<path d="M16 10V5m-3 0h6"/><path fill="#ffd059" d="M4 22a12 12 0 0 1 24 0z"/><path d="M2 22h28v5H2z" fill="#e48969"/><path d="M10 17l3-3" stroke="#fffce4"/>',
 medic60:'<rect x="10" y="4" width="12" height="9" rx="3" fill="#a1bdfc"/><rect x="2" y="9" width="28" height="19" rx="4" fill="#ff6d72"/><path stroke="white" stroke-width="4" d="M11 18h10m-5-5v10"/>',
 law60:'<path d="M16 3v25m-6 0h12M4 8h24M7 8l-5 11h10zm18 0-5 11h10z" fill="#adddfa"/><path d="M2 19a5 5 0 0 0 10 0zm18 0a5 5 0 0 0 10 0z" fill="#ffc961"/>',
 plane60:'<path fill="#a6d4ff" d="M13 11Q13 2 16 2t3 9l11 8v3l-11-3v5l4 4v2l-7-2-7 2v-2l4-4v-5L2 22v-3z"/><path d="M15 8h2" stroke="#485da7"/><path d="M8 16l3-2m13 2-3-2" stroke="#ee5962" stroke-width="3"/>',
 ticket60:'<path d="M2 6h28v7a3 3 0 0 0 0 6v7H2v-7a3 3 0 0 0 0-6z" fill="#ffdb83"/><path d="M22 7v18" stroke-dasharray="3 3"/><path fill="#f96268" d="m13 10 2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z"/>'
})
const jobIcon=j=>['cafe','van60','design60','code60','lab60','shop','chef60','mic60','ball60','sea','money','home','school','van60','people','tool60','cinema60','code60','bell60','park','medic60','law60','money','tool60','home','auto60','pad','plane60'][j]||'work'
const jobArt60=(j,size)=>i(jobIcon(j),size)
