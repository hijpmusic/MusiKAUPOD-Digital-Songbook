/* Mika, the MusiKaupod mascot. Drawn as SVG so her collar can follow the liturgical color. */
(function(){
const INK='#4a2f2a', SK='#ffe0c9', SK2='#f7c3a4', HA='#4a2b22', HA2='#6d4233', HA3='#93604a';
const faces={
 happy:{eye:'open',mouth:'M-9 0Q0 10 9 0Q0 4-9 0Z'},
 talk:{eye:'open',mouth:'M-7-1Q0-4 7-1Q6 11 0 11Q-6 11-7-1Z'},
 sing:{eye:'closed',mouth:'M-6-3Q0-7 6-3Q8 11 0 12Q-8 11-6-3Z'},
 think:{eye:'up',mouth:'M-5 3Q0 0 6 3'},
 joy:{eye:'closed',mouth:'M-11-2Q0-5 11-2Q9 13 0 13Q-9 13-11-2Z'},
 oops:{eye:'open',mouth:'M-5 5Q0 0 5 5'},
 wink:{eye:'wink',mouth:'M-10-1Q0 10 10-1Q0 4-10-1Z'},
 wow:{eye:'open',mouth:'M-5 0Q0-6 5 0Q6 11 0 12Q-6 11-5 0Z'},
 sleep:{eye:'closed',mouth:'M-5 3Q0 7 5 3'},
 dizzy:{eye:'spiral',mouth:'M-9 3q3-5 6 0t6 0t6 0'}};
function eye(x,k,f){ if(k==='wink')k=f?'closed':'open';if(k==='spiral')return `<path class="mk-spi" d="M${x} 156q4-3 5 2q-1 7-8 5q-8-4-4-13q7-8 16-1q7 10-1 19q-11 8-21-1" fill="none" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/>`;if(k==='closed')return `<path d="M${x-13} 158q13-13 26 0" fill="none" stroke="${INK}" stroke-width="4.500" stroke-linecap="round"/>`;
 const dy=k==='up'?-4:0;return `<g class="mk-eye"><ellipse cx="${x}" cy="156" rx="13" ry="16.500" fill="#fff"/><g transform="translate(${k==='up'?4:0} ${dy})"><ellipse cx="${x}" cy="157" rx="11" ry="14.500" fill="#5a3420"/><path d="M${x-9.500} 162a11 14.500 0 0 0 19 0q-9.500-8-19 0z" fill="#b8793f"/><ellipse cx="${x}" cy="156" rx="5" ry="7" fill="#2a1510"/><ellipse cx="${x-4}" cy="150" rx="4.200" ry="5" fill="#fff"/><circle cx="${x+4.500}" cy="163" r="2.300" fill="#fff"/></g><path d="M${x-14} 150q14-17 28 0" fill="none" stroke="${INK}" stroke-width="4.500" stroke-linecap="round"/><path d="${f?`M${x+13} 149l6-4`:`M${x-13} 149l-6-4`}" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/></g>`}
/* small seasonal things worn in place of the hair ribbon */
const OUT=`stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const LOOK={
 star:`<path d="M0-24L7-8L24-6L11 5L15 22L0 13L-15 22L-11 5L-24-6L-7-8Z" fill="#f4c542" ${OUT}/><path d="M-3-12L-9-3" stroke="#fff3c4" stroke-width="4" stroke-linecap="round"/>`,
 candle:`<path d="M-22 12q22 12 44 0q2 9-6 12q-16 5-32 0q-8-3-6-12z" fill="#3f7d4e" ${OUT}/><path d="M-6 14V-8H6V14z" fill="#8a5cc0" ${OUT}/><path class="mk-flame" d="M0-27q9 10 0 17q-9-7 0-17z" fill="#ffb52e" ${OUT}/>`,
 palm:`<path d="M-22 22Q-4 6 20-24" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-22 22Q-4 6 20-24" fill="none" stroke="#4f9a55" stroke-width="4" stroke-linecap="round"/><path d="M14-18q16-2 20 8q-14 4-24-3zM6-8q16 0 19 11q-14 3-23-6zM-3 2q14 1 16 12q-12 2-20-7zM12-19q-6-13-18-12q0 13 12 18zM3-8q-7-12-18-10q1 12 12 16zM-6 3q-7-10-16-7q2 10 11 13z" fill="#6fbf6b" ${OUT}/>`,
 lily:`<path d="M0 4Q-20-6-20-24Q-7-22 0-8Q7-22 20-24Q20-6 0 4Z" fill="#fffdf8" ${OUT}/><path d="M0 4Q-26 4-28 20Q-10 22 0 6Q10 22 28 20Q26 4 0 4Z" fill="#fffdf8" ${OUT}/><circle cy="3" r="6" fill="#f4c542" ${OUT}/>`,
 flame:`<path class="mk-flame" d="M0-30Q20-10 16 8Q12 22 0 22Q-12 22-16 8Q-16-4-6-10Q-6-2 0 0Q6-12 0-30Z" fill="#f0592a" ${OUT}/><path d="M0 0Q9 8 6 15Q3 19 0 19Q-5 19-6 14Q-6 8 0 0Z" fill="#ffc83d"/>`,
 crown:`<path d="M-24 14L-28-12L-13 0L0-22L13 0L28-12L24 14Z" fill="#f4c542" ${OUT}/><path d="M-23 8Q0 15 23 8" fill="none" stroke="#b0202d" stroke-width="5"/><circle cy="-22" r="4" fill="#b0202d" ${OUT}/>`,
 note:`<path d="M-8 14V-20L18-25V9" fill="none" stroke="#e6bd5c" stroke-width="7" stroke-linejoin="round"/><ellipse cx="-15" cy="15" rx="10" ry="8" fill="#e6bd5c" ${OUT}/><ellipse cx="11" cy="10" rx="10" ry="8" fill="#e6bd5c" ${OUT}/>`,
 rose:`<path d="M-24 8Q-14-2-8 8Q-16 18-24 8ZM24 8Q14-2 8 8Q16 18 24 8Z" fill="#4f9a55" ${OUT}/><circle r="17" fill="#f08fb0" ${OUT}/><path d="M-6-3q6-9 11 0q2 8-6 8q-10-1-9-11q6-9 15-3" fill="none" stroke="#a63f64" stroke-width="3" stroke-linecap="round"/>`,
 light:`<path d="M-7 22V-4H7V22z" fill="#fffdf8" ${OUT}/><path class="mk-flame" d="M0-26q10 11 0 19q-10-8 0-19z" fill="#ffb52e" ${OUT}/><path d="M-13 22H13" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
 party:`<path d="M-20 18L2-30L22 14Q0 24-20 18Z" fill="#5fa8d3" ${OUT}/><path d="M-12 3L13-4M-16 12L18 5" stroke="#fff3c4" stroke-width="5"/><circle cx="2" cy="-31" r="7" fill="#f08fb0" ${OUT}/>`};
/* pose: wave | sing | point | rest | conduct */
function mika(o){o=o||{};const look=o.look!==undefined?o.look:window.MikaLook,LK=LOOK[look]||'';const f=faces[o.face||'happy'],p=o.pose||'wave',c=o.color||'var(--robe)',c2=o.shade||'var(--robe2)',band=o.band||'var(--band)';
const sleeveL=p==='sing'?'M112 226Q92 246 98 272Q108 288 132 282L150 262Q138 244 142 226Z':p==='wave'||p==='point'?'M112 226Q86 252 74 292Q92 308 118 300L136 262Z':'M112 226Q86 252 74 292Q92 308 118 300L136 262Z';
const handL=p==='sing'?'':`<ellipse cx="95" cy="303" rx="10" ry="11" fill="${SK}" stroke="${INK}" stroke-width="3"/>`;
const armR=p==='conduct'?`<g class="mk-cond"><path d="M246 170L286 116" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M246 170L286 116" stroke="#fff3d6" stroke-width="3.500" stroke-linecap="round"/><ellipse cx="244" cy="172" rx="12" ry="12" fill="${SK}" stroke="${INK}" stroke-width="3"/><path d="M188 226Q214 218 228 180Q248 172 262 190Q256 236 206 262Z" fill="#fff" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/><path d="M200 248q34-20 44-48" fill="none" stroke="#e4dfe8" stroke-width="4" stroke-linecap="round"/></g>`:p==='wave'?`<g class="mk-wave"><ellipse cx="243" cy="163" rx="11.500" ry="12" fill="${SK}" stroke="${INK}" stroke-width="3"/><path d="M236 154l-3-9M243 151v-10M250 154l4-8" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M236 154l-3-9M243 151v-10M250 154l4-8" stroke="${SK}" stroke-width="5" stroke-linecap="round"/><path d="M188 226Q214 214 226 172Q246 164 262 182Q258 232 206 262Z" fill="#fff" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/><path d="M228 176q16-4 30 9" fill="none" stroke="#d9d3dd" stroke-width="3"/><path d="M200 248q34-20 44-52" fill="none" stroke="#e4dfe8" stroke-width="4" stroke-linecap="round"/></g>`
 :p==='point'?`<g><path d="M262 224l18-5" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><ellipse cx="256" cy="226" rx="12" ry="11" fill="${SK}" stroke="${INK}" stroke-width="3"/><path d="M262 224l17-5" stroke="${SK}" stroke-width="7" stroke-linecap="round"/><path d="M188 224Q222 214 246 208Q258 224 250 246Q222 262 196 266Z" fill="#fff" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/><path d="M204 252q24-4 42-14" fill="none" stroke="#e4dfe8" stroke-width="4" stroke-linecap="round"/></g>`
 :p==='sing'?`<g><path d="M108 262L148 270V306L108 297Z" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M192 262L152 270V306L192 297Z" fill="${c2}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M150 269v38" stroke="${INK}" stroke-width="3"/><path d="M125 275v14M119 282h12" stroke="${band}" stroke-width="4"/><ellipse cx="106" cy="284" rx="8" ry="10" fill="${SK}" stroke="${INK}" stroke-width="3"/><ellipse cx="194" cy="284" rx="8" ry="10" fill="${SK}" stroke="${INK}" stroke-width="3"/></g>`
 :`<ellipse cx="205" cy="303" rx="10" ry="11" fill="${SK}" stroke="${INK}" stroke-width="3"/><path d="M188 226Q214 252 226 292Q208 308 182 300L164 262Z" fill="#fff" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/>`;
const wing=`<path d="M0 0C-14-34-50-52-72-38C-84-30-78-18-68-14C-82-10-82 6-68 8C-76 16-68 28-54 24C-34 24-12 16 0 0Z" fill="#fffdf8" stroke="#cbb58a" stroke-width="3" stroke-linejoin="round"/><path d="M-64-14Q-44-16-28-6M-64 8Q-44 6-26 4" fill="none" stroke="#e2d3b2" stroke-width="3" stroke-linecap="round"/>`;
return `<svg class="mika ${o.cls||''}" viewBox="${o.crop==='half'?'46 10 250 250':o.crop?'52 14 196 196':'0 0 300 390'}" ${o.crop?'aria-hidden="true"':'role="img" aria-label="Mika"'}><g class="mk-body">
 <g transform="translate(116 246)"><g class="mk-wl">${wing}</g></g><g transform="translate(184 246) scale(-1 1)"><g class="mk-wl">${wing}</g></g>
 <path d="M84 120Q60 170 76 232Q84 246 98 236L112 200ZM216 120Q240 170 224 232Q216 246 202 236L188 200Z" fill="${HA}" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/>
 <path d="M80 190q2 24 12 38M220 190q-2 24-12 38" fill="none" stroke="${HA2}" stroke-width="4" stroke-linecap="round"/>
 <g class="mk-feet"><path d="M126 352q-2 18-12 20q-4 8 12 8h16v-28zM174 352q2 18 12 20q4 8-12 8h-16v-28z" fill="#5b3a30" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/></g>
 <path class="mk-robe" d="M116 220Q100 290 86 350Q92 362 110 358Q124 368 138 360Q150 368 162 360Q176 368 190 358Q208 362 214 350Q200 290 184 220Z" fill="#fff" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/>
 <path d="M126 290Q120 326 114 354M150 292v66M174 290q6 36 12 64" fill="none" stroke="#e2dce6" stroke-width="4" stroke-linecap="round"/><path d="M188 262q14 46 20 86q-8 6-18 4q0-50-12-88z" fill="#f1edf3"/>
 ${handL}<path d="${sleeveL}" fill="#fff" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/>${p==='sing'?'':`<path d="M80 289q18 11 37 5" fill="none" stroke="#d9d3dd" stroke-width="3"/>`}
 ${p==='sing'?`<path d="M188 226Q208 246 202 272Q192 288 168 282L150 262Q162 244 158 226Z" fill="#fff" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/>`:armR}
 <path d="M104 214Q92 224 88 240Q116 260 150 290Q184 260 212 240Q208 224 196 214Q150 200 104 214Z" fill="${c}" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/>
 <path d="M100 218L150 262L200 218L208 230L150 279L92 230Z" fill="${band}"/><path d="M88 240Q116 260 150 290Q184 260 212 240" fill="none" stroke="${c2}" stroke-width="5" opacity=".6"/><path d="M104 214Q92 224 88 240Q116 260 150 290Q184 260 212 240Q208 224 196 214" fill="none" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/>
 <path d="M150 226v20M140 236h20" stroke="${band}" stroke-width="7"/>
 ${p==='sing'?armR:''}
 <path d="M124 206Q150 218 176 206L178 219Q150 231 122 219Z" fill="#fff" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/>
 <g class="mk-head"><path d="M150 42C92 42 70 88 72 132C74 182 108 212 150 212C192 212 226 182 228 132C230 88 208 42 150 42Z" fill="${HA}" stroke="${INK}" stroke-width="3.500"/>
 <path d="M84 146C82 184 114 206 150 206C186 206 218 184 216 146C214 108 190 92 150 92C110 92 86 108 84 146Z" fill="${SK}"/>
 <path d="M96 184Q120 206 150 206Q180 206 204 184Q184 197 150 197Q116 197 96 184Z" fill="${SK2}" opacity=".55"/>
 <ellipse cx="100" cy="176" rx="12" ry="7.500" fill="#ff9d94" opacity=".6"/><ellipse cx="200" cy="176" rx="12" ry="7.500" fill="#ff9d94" opacity=".6"/>
 ${eye(120,f.eye,0)}${eye(180,f.eye,1)}
 <path d="M108 131q11-6 22-1M170 130q11-5 22 1" fill="none" stroke="${HA2}" stroke-width="4" stroke-linecap="round"/><path d="M148 172q2 2 4 0" fill="none" stroke="#d98d72" stroke-width="3" stroke-linecap="round"/>
 <g class="mk-mouth" transform="translate(150 183)"><path d="${f.mouth}" fill="${o.face==='think'||o.face==='oops'||o.face==='sleep'?'none':'#a83244'}" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></g>
 <path d="M150 42C96 42 72 84 74 136C74 156 78 166 84 172C84 150 90 132 100 122C118 122 136 112 146 96C144 108 140 114 134 120C160 120 180 110 188 96C194 116 210 124 214 146C216 156 216 164 216 172C224 164 226 150 226 136C228 84 204 42 150 42Z" fill="${HA}" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/>
 <path d="M96 92Q112 62 146 58M178 62Q200 72 208 98" fill="none" stroke="${HA3}" stroke-width="6" stroke-linecap="round" opacity=".75"/><path d="M106 102q8-14 22-22" fill="none" stroke="${HA2}" stroke-width="4" stroke-linecap="round"/>
 <path class="mk-ahoge" d="M150 44Q148 24 166 20Q160 30 164 40" fill="${HA}" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/>
 ${LK?`<g class="mk-look" transform="translate(${look==='party'?'178 44) rotate(16':'206 76) rotate(12'}) scale(${look==='party'?1.35:1.1})">${LK}</g>`:`<g transform="translate(206 78) rotate(18)"><path d="M0 0C-10-18-30-16-28 0C-30 16-10 18 0 0C10-18 30-16 28 0C30 16 10 18 0 0Z" fill="${c}" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/><circle r="7" fill="#e6bd5c" stroke="${INK}" stroke-width="3"/><path d="M-20-5l8 3M20-5l-8 3" stroke="${c2}" stroke-width="3" stroke-linecap="round"/></g>`}</g>
</g></svg>`}
window.Mika=mika;
})();
