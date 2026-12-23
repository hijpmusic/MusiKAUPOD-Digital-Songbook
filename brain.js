/* Mika's search: understands requests in English, Tagalog and Minasbate. Runs on the phone, no internet needed. */
window.Brain=function(x){'use strict';
const {SONGS,search,norm,fold,near,partOf,order,O,seasonOf,plan,name,fmt,plural,satb}=x;
const list=(o)=>Object.entries(o).flatMap(([k,v])=>v.split('|').map(w=>[norm(w),k])).sort((a,b)=>b[0].length-a[0].length);
const PART=list({'Non-liturgical':'non liturgical|nonliturgical|not for mass|caroling|carolling|pangangaroling|karoling|carols|carol',Entrance:'entrance|opening song|opening|gathering|processional|pambungad|pagtuna|start of mass|entrada',Kyrie:'kyrie|lord have mercy|panginoon maawa ka|penitential',Gloria:'gloria|glorya|papuri|glory to god',Psalm:'psalm|psalms|salmo|responsorial|psalm tone|psalm tones','Gospel Acclamation':'gospel acclamation|before the gospel|alleluia|aleluya|halleluya|hallelujah|gospel|ebanghelyo',Offertory:'offertory|offering|offerings|presentation of gifts|preparation of gifts|pag aalay|paghalad|alay|ofertoryo',Sanctus:'sanctus|holy holy holy|holy holy|banal','Memorial Acclamation':'memorial acclamation|memorial|memoryal|mystery of faith|memoriale|acclamation',Amen:'great amen|amen',"Lord's Prayer":'lords prayer|our father|ama namon|ama namin|pater noster',Doxology:'doxology|doxolohiya|doxologia','Agnus Dei':'agnus dei|lamb of god|kordero ng diyos|kordero|cordero',Communion:'communion|komunyon|pakinabang|pagkaon|holy communion',Recessional:'recessional|closing song|closing|final song|last song|exit song|sending|pangwakas|pagtapos|end of mass'});
const SEA=list({Advent:'advent|adviento|adbiento|simbang gabi|misa de gallo|misa de aguinaldo',Christmas:'christmas|pasko|xmas|paskong|noel|nativity|carol|carols|belen',Easter:'easter|pasko ng pagkabuhay|paskwa|pagkabuhay|resurrection|risen|salubong',Lent:'lent|lenten|kuwaresma|kuaresma|cuaresma|kwaresma|holy week|semana santa|good friday|ash wednesday|palm sunday|viernes santo|mahal na araw','Ordinary Time':'ordinary time|ordinary|ordinaryo'});
const SEA2=list({Wedding:'wedding|weddings|kasal|kasalan|nuptial','Requiem Mass':'requiem mass|requiem|funeral|burial|patay|minatay|libing|all souls'});
const LANG=list({Minasbate:'minasbate|masbateno|masbatenyo|bisaya',Tagalog:'tagalog|filipino|pilipino',English:'english|ingles|inglis',Latin:'latin|latino|gregorian|chant'});
const HAS=list({ch:'chords|chord|guitar|gitara|kwerdas|kuwerdas|with chords',au:'tonal guide|tonal guides|audio|recording|recordings|mp3|melody|with guide|guides|guide|tono',sc:'score|scores|sheet music|notation|satb|pyesa|sheets|parts|choral',fav:'favorite|favorites|favourite|favourites|paborito|saved songs',mar:'marian|mama mary|virgin mary|blessed virgin|our lady|mary|maria|birhen|birheng|rosary|rosaryo'});
const THEME=Object.entries({
 'love':['love|loving|pag ibig|pagmamahal|pagkamoot|mahal|palangga|pagpalangga|wedding|weddings|kasal','pagkamoot pagpalangga palangga mamomot namomoot pag-ibig pagibig mahal nagmamahal love amor caritas'],
 'thanksgiving':['thanks|thank|thankful|thanksgiving|gratitude|grateful|pasasalamat|pasalamat|salamat','salamat pasalamat pasalamatan ginapasalamatan gratias thank thanks'],
 'the Eucharist':['eucharist|eucharistic|bread|wine|body and blood|body of christ|tinapay|blessed sacrament|adoration|holy hour|sakramento','tinapay lawas dugo kalis bino alak trigo ubas pan panis hostia sakramento bread wine pagkaon inumon'],
 'mercy and forgiveness':['mercy|merciful|forgiveness|forgive|sorry|repentance|repent|confession|kapatawaran|patawad|awa|sin|sins|kasalanan|pagbasol','maluoy kaluy-i kaluoy pagkaluoy patawad patawadon patawada pagpapatawad basol nagabasol magbasol sala kasal-an mercy miserere eleison peccata'],
 'joy':['joy|joyful|happy|rejoice|celebration|masaya|saya|kasiyahan|kalipay|malipay|upbeat|lively','maglipay kalipay malipay kalipayan kasadyaan magsadya maligaya masaya saya joy joyful rejoice nagalipay'],
 'the cross':['cross|krus|passion|crucified|suffering|sacrifice|sakripisyo','krus crucem cross sakripisyo pinako namatay kamatayon pagsakit'],
 'the Resurrection':['alive|victory|new life|bagong buhay','nabuhay nabuhay-liwat pagkabuhay liwat resurrectio resurrectionem risen kabuhi'],
 'the Holy Spirit':['holy spirit|spirit|pentecost|espiritu santo|espiritu|confirmation|kumpil','espiritu espirito spirit spiritus'],
 'light':['light|liwanag|ilaw|darkness|dilim|dulom','ilaw liwanag light lumen dulom kaduluman bituon bituin tala'],
 'peace':['peace|kapayapaan|katoninongan|calm|quiet|meditative|reflection|solemn','katoninongan kapayapaan peace pacem himbing'],
 'mission and service':['mission|service|serve|serving|servant|vocation|sent|go forth|paglilingkod|pagserbi|evangelization|proclaim','magserbi pagserbi pagserbihan ipahayag pagpahayag kumadto lakat maglakat sugo surmaton isugo'],
 'hope':['hope|trust|faith|pag asa|paglaom|tiwala|pagtuod|believe','paglaom magsarig pagsarig pagtuod pag-asa hope trust'],
 'praise':['praise|worship|glorify|papuri|pag omaw|omaw|pagsamba|sing|adore','omaw omawon mag-omaw pag-omaw kaomawan kantahon magkanta purihin papuri laudate laudamus praise samba sambahon adoramus adore'],
 'the faithful departed':['funeral|dead|departed|death|burial|wake|libing|patay|minatay|all souls|requiem|undas','minatay pagkamatay'],
 'the Good Shepherd':['shepherd|pastol|pastor|guide me|protection','pastor shepherd shepherds gigiyahan dalan'],
 'unity and community':['unity|community|together|family|church|komunidad|simbahan|pagkakaisa|pamilya|usad','usad kaupod komunidad simbahan tiripon magtiripon pakig-usad kapwa'],
 'self-offering':['offer myself|dedication|surrender|commitment|self offering','ihalad halad paghalad ginahalad alay handog maghalad inihalad'],
 'Christ the King':['king|hari|hadi|christ the king|kristong hadi|kristong hari|kingdom','hadi kahadean maghadi king kristong hari'],
 'children':['children|child|kids|bata|sanggol|baby','anak sanggol newborn bugtong child']
}).map(([k,[t,w]])=>({k,t:t.split('|').map(norm).sort((a,b)=>b.length-a.length),w:w.split(' ').map(v=>fold(norm(v)))}));
const STOP=new Set('a an the of for to in on at and or with about some any all my me i we us our you your is are was be do does can could would should will please pls find search show give get look looking want need like list song songs hymn hymns music kanta awit kantahin mga na ng sa san sin para po naman yung iyong ang may kag ug si ni kay ako ko mo ka that this these those which what when where who how good nice best suggest suggestion suggestions recommend mika hey hi hello something from it its lineup lineups sing mass misa theme themed tungkol have has got it s re m ll let lets us version'.split(' '));
const DAYS={sunday:0,domingo:0,linggo:0,dominggo:0,monday:1,lunes:1,tuesday:2,martes:2,wednesday:3,miyerkules:3,miercoles:3,thursday:4,huwebes:4,jueves:4,friday:5,biyernes:5,viernes:5,saturday:6,sabado:6};
const MON='january february march april may june july august september october november december'.split(' ');
const wordIn=(n,w)=>(' '+n+' ').includes(' '+w+' ');
/* words that carry a concept, allowing one typo in longer ones */
function take(st,table){for(const [w,k] of table)if(wordIn(st.n,w)){st.n=(' '+st.n+' ').replace(' '+w+' ',' ').trim();return k}
  for(const t of st.n.split(' '))if(t.length>5)for(const [w,k] of table)if(!w.includes(' ')&&w.length>5&&w[0]===t[0]&&near(t,w,1)){st.n=(' '+st.n+' ').replace(' '+t+' ',' ').trim();return k}return ''}
function when(st,cal){const T=O.today();const SP=[[/\bgood friday|viernes santo\b/,/Good Friday/],[/\bash wednesday\b/,/Ash Wednesday/],[/\bpalm sunday\b/,/Palm Sunday/],[/\bholy thursday|maundy thursday\b/,/Holy Thursday/],[/\beaster( sunday)?( day)?\b(?! (time|season|songs?))/,/^Easter Sunday/],[/\bpentecost( sunday)?\b/,/Pentecost/],[/\bchrist the king\b/,/King of the Universe/],[/\bholy family\b/,/Holy Family/],[/\bepiphany\b/,/Epiphany/],[/\bsanto nino\b/,/Santo Ni/],[/\bimmaculate conception\b/,/Immaculate Conception/],[/\btitular fiesta\b/,/Titular Fiesta/],[/\bguadalupe\b/,/Guadalupe/],[/\bascension\b/,/Ascension/]];const cut=r=>{st.n=st.n.replace(r,' ').replace(/\s+/g,' ').trim()};let m;for(const[a,b]of SP)if((m=st.n.match(a))&&(cal||!/easter|christ the king/.test(m[0]))){for(let i=0;i<370;i++){const z=O.add(T,i);if(b.test(O.ordo(z).title)){cut(m[0]);return z}}}
  if(m=st.n.match(/\b(today|ngayon|ngayong araw|yana)\b/)){cut(m[0]);return T}if(m=st.n.match(/\b(tomorrow|bukas)\b/)){cut(m[0]);return O.add(T,1)}
  if(m=st.n.match(/\bchristmas eve\b/)){cut(m[0]);return next(12,24)}if(m=st.n.match(/\b(christmas day|araw ng pasko)\b/)){cut(m[0]);return next(12,25)}
  const mon='('+MON.map(z=>z.slice(0,3)+'(?:'+z.slice(3)+')?').join('|')+')';
  if((m=st.n.match(new RegExp('\\b'+mon+' (\\d{1,2})\\b')))||(m=st.n.match(new RegExp('\\b(\\d{1,2}) '+mon+'\\b')))){const a=isNaN(m[1])?m[1]:m[2],d=+(isNaN(m[1])?m[2]:m[1]);const i=MON.findIndex(z=>z.startsWith(a.slice(0,3)));if(d>0&&d<32){cut(m[0]);return next(i+1,d)}}
  if(m=st.n.match(new RegExp('\\b(?:(this|next|sunod na|ngayong|coming|on) )?('+Object.keys(DAYS).join('|')+')\\b'))){cut(m[0]);let k=(DAYS[m[2]]-T.getDay()+7)%7;if((m[1]==='next'||m[1]==='sunod na')&&k===0)k=7;return O.add(T,k)}
  if(m=st.n.match(/\b(next mass|next week)\b/)){cut(m[0]);return O.add(T,(7-T.getDay())%7||7)}return null;
  function next(mo,d){const y=T.getFullYear();let r=new Date(y,mo-1,d);if(O.diff(r,T)<0)r=new Date(y+1,mo-1,d);return r}}
const idf={};SONGS.forEach(s=>s.lw.forEach(w=>idf[w]=(idf[w]||0)+1));const wt=w=>Math.log(1+SONGS.length/(idf[w]||1));
const themeScore=(s,t)=>t.w.reduce((a,w)=>a+(s.lw.includes(w)?wt(w):0)+(s.tw.includes(w)?6:0),0);
const themeLine=(s,t)=>s.ly.split('\n').find(l=>norm(l).split(' ').map(fold).some(w=>t.w.includes(w))||t.w.some(w=>w.includes(' ')&&norm(l).includes(w)))||'';
const hasIt=(s,k)=>k==='ch'?s.ci||s.ch:k==='mar'?(s.tags||[]).includes('marian')||/\b(maria|birhen|mary|santa maria)\b/.test(s.nt):k==='fav'?x.S.fav.includes(s.id):s[k];
const like=(s)=>{const v=new Map(s.lw.map(w=>[w,wt(w)]));return SONGS.filter(o=>o!==s&&o.nt!==s.nt).map(o=>({s:o,sc:o.lw.reduce((a,w)=>a+(v.get(w)||0),0)/Math.sqrt(o.lw.length+8)+(partOf(o)===partOf(s)?2:0)})).sort((a,b)=>b.sc-a.sc).slice(0,8)};
const HOW={ch:'with chords',au:'with a tonal guide',sc:'with a score',fav:'from your favorites',mar:'to Mary'};

return function ask(q,pool){
  const all=pool||SONGS,st={n:norm(q)},raw=st.n,out=(say,items,acts,face)=>({say,items:items||[],acts:acts||[],face:face||'happy'}),you=name();
  if(!raw)return null;
  let m;
  if(!pool){
    /* talk */
    if(/^(hi|hello|hey|good (morning|afternoon|evening)|kumusta|kamusta|musta|maayo(ng)? .*)( mika)?$/.test(raw))return out(`Hello${you?', '+you:''}! Tell me a title, a line you remember, or the kind of song you need.`,[],[],'joy');
    if(/(thank you|thanks|salamat) mika|^(thank you|thanks|ty)$/.test(raw))return out('You’re welcome! Sing well.',[],[],'joy');
    if(/\b(who are you|sino ka|sin o ka|your name)\b/.test(raw))return out('I’m Mika! I sing with the HIJP Music Ministry, and I know every song in this book.',[],[],'joy');
    if(/^(help|tulong|what can you do|how do i (use|search).*)$/.test(raw))return out('Try “Communion songs about love”, “Plan this Sunday”, “Songs like Dagos Kamo”, “Play Kyrie IV” or “What color is it on December 25?”',[],[['Show the tutorial','tourNow']]);
    /* pitch: "give me a G", "pitch F#" */
    if(m=q.trim().match(/^(?:give me (?:an? )?|pitch (?:of )?|play (?:an? )?|note )([A-Ga-g])\s?(#|b|sharp|flat)?$/)){const k=m[1].toUpperCase(),d=/^(#|sharp)$/.test(m[2]||'')?1:m[2]?-1:0,v=60+(({C:0,D:2,E:4,F:5,G:7,A:9,B:11})[k]+d+12)%12;return out(`Here’s your ${k}${d>0?'#':d<0?'b':''}.`,[],[[`Play ${k}${d>0?'#':d<0?'b':''}`,'tone',v],['Open the pitch pipe','pitch']],'sing')}
    if(/\b(pitch ?pipe|tuner|starting note)\b/.test(raw))return out('Need a note? Here’s the pitch pipe.',[],[['Open the pitch pipe','pitch']],'sing');
    if(/\b(settings|dark mode|change (my )?(name|voice|part))\b/.test(raw))return out('You can change that in Settings.',[],[['Open settings','go','settings']]);
    if(/\b(back ?up|restore)\b/.test(raw))return out('Backups are in Settings.',[],[['Open settings','go','settings']]);
    if(/\b(general|online|published|parish) lineups?\b/.test(raw))return out('These are the lineups the ministry has published online.',[],[['Open General Lineups','go','online']]);
    if(/\b(quiz|game|games|musikanam)\b/.test(raw))return out('Ready to test what you know?',[],[['Open MusiKanam','go','games']],'joy');
    if(/\b(prayers?|pangadyeon|dasal|panalangin)\b/.test(raw)&&!/lord|panalangin sa/.test(raw))return out('Our prayers are here, in seven languages.',[],[['Open prayers','go','prayers']]);
    if(/^how many (songs|kanta)/.test(raw))return out(`There are ${SONGS.length} songs in this book, and ${SONGS.filter(s=>s.lang==='Minasbate').length} are in Minasbate.`);
    if(/\b(mass mode|start (the )?mass)\b/.test(raw)){const l=x.nextLineup();return l?out(`Your next lineup is ${l.name}.`,[],[['Start Mass Mode','mass',l.id]]):out('You need a lineup first. Shall we plan one?',[],[['Plan the next Sunday','newOn','']])}
    if(/\b(my|next|our|show) (next )?(lineup|mass)\b/.test(raw)&&!/\b(plan|make|create)\b/.test(raw)){const l=x.nextLineup();return l?out(`Next is ${l.name}, ${fmt(O.parse(l.date))}.`,[],[['Open the lineup','lineup',l.id],['Start Mass Mode','mass',l.id]]):out('You have nothing planned yet.',[],[['Plan the next Sunday','newOn','']],'think')}
    /* calendar questions */
    if(!/non ?liturgical/.test(raw)&&/\b(colou?r|kulay|vestments?|liturgical|feast|what day|celebration|ordo|calendar|anong araw|is (the )?gloria|gloria sung|sing (the )?gloria)\b/.test(raw)){const d=when(st,1)||(function(){const k=take(st,SEA);return k==='Christmas'?O.parse(O.today().getFullYear()+'-12-25'):null})()||O.today(),o=O.ordo(d);
      if(/\b(requiem|funeral|burial|all souls|libing|patay)\b/.test(raw))return out('We wear black pauldrons at requiem Masses and on All Souls’ Day.');
      if(o.masses)return out(`${fmt(d,{weekday:'long',month:'long',day:'numeric'})} has ${o.masses.length===2?'two':'three'} Masses. ${o.masses.map(m=>`${m.title.replace(/^(\d)/,'The $1')}: ${m.colorLabel.toLowerCase()}`).join('. ')}.`,[],o.masses.map(m=>[{am:'Plan the Misa de Gallo',day:'Plan the Sunday Mass',mid:'Plan the midnight Mass'}[m.mass],'newOn',o.key+'|'+m.mass]));
      if(/white\/gold/.test(o.color))return out(`${fmt(d,{weekday:'long',month:'long',day:'numeric',year:'numeric'})} is Holy Saturday. The Easter Vigil is white, and the choir changes to gold pauldrons at the Gloria.`,[],[['Open the calendar','calDay',o.key],['Plan this day','newOn',o.key]]);
      if(/violet\/black/.test(o.color))return out(`${fmt(d,{weekday:'long',month:'long',day:'numeric',year:'numeric'})} is Good Friday. We wear violet for the Siete Palabras, then black from Ya Murio through the liturgy. There is no Gloria and no Alleluia.`,[],[['Open the calendar','calDay',o.key]]);
      return out(`${fmt(d,{weekday:'long',month:'long',day:'numeric',year:'numeric'})} is ${/^\d.* (Sunday|day) |^(Nativity|Titular|Commemoration|Immaculate)/.test(o.title)?'the ':''}${o.title.replace(/^December \d+, weekday/,'a weekday')}. The color is ${o.colorLabel.toLowerCase()}.${o.gloria?' The Gloria is sung.':o.gloria===false?' There is no Gloria.':''}${o.alleluia?'':' There is no Alleluia.'}`,[],[['Open the calendar','calDay',o.key],['Plan this day','newOn',o.key]])}
    /* planning */
    if(/\b(plan|make|create|build|prepare|gawa|gumawa|himo|maghimo|draft)\b/.test(raw)||/\blineup (for|sa|para)\b/.test(raw)){const mid=/\b(midnight|christmas eve|bisperas|noche buena)\b/.test(raw);let d=when(st,1)||(/\bmidnight mass\b/.test(raw)?O.parse(O.today().getFullYear()+'-12-24'):/\b(last|9th|ninth) (misa de gallo|simbang gabi)\b/.test(raw)?O.parse(O.today().getFullYear()+'-12-24'):null);const k=d?'':take(st,SEA);if(!d&&k)for(let i=0;i<370&&!d;i++){const z=O.add(O.today(),i),o=O.ordo(z);if(seasonOf(o)===k&&(k==='Christmas'?/Nativity/.test(o.title):z.getDay()===0))d=z}
      d=d||O.add(O.today(),(7-O.today().getDay())%7);const o=x.dayOf(O.key(d)+((a=>a?'|'+(mid&&a.some(m=>m.mass==='mid')?'mid':a.some(m=>m.mass==='day')&&!/gallo|simbang|aguinaldo|dawn/.test(raw)?'day':'am'):'')(O.ordo(d).masses))),ky=o.key+(o.mass?'|'+o.mass:''),p=plan(o);return out(`Here’s a lineup idea for ${o.title}, ${fmt(d)}. Change anything you like after saving it.`,p.map(([k2,id])=>({s:x.BY[id],line:'',slot:k2})),[['Save this lineup','makePlan',ky],['Start empty','newOn',ky]],'joy')}
    if(/\b(surprise me|random|kahit ano|bahala ka)\b/.test(raw)){const s=SONGS[Math.floor(Math.random()*SONGS.length)];return out('How about this one?',[{s}],[],'joy')}
    if(m=raw.match(/^(?:songs? |something |kanta )?(?:like|similar to|katulad ng|parang) (.+)$/)){const f=search(m[1],SONGS)[0];if(f&&f.sc>=60)return out(`If you like ${f.s.t}, try these.`,like(f.s));}
    if(m=raw.match(/^(play|patugtugin|i play|tugtugin|open|buksan|show|show me|chords? (?:of|for)|score (?:of|for)|lyrics (?:of|for|to)) (.+)$/)){const f=search(m[2],SONGS).filter(z=>z.sc>=60),v=m[1],s=f[0]&&f[0].s;
      if(s&&(f[0].sc>=85||f.length<4)){if(/play|tug/.test(v)){const a=f.find(z=>z.s.au);return a?out(`Ready to play ${a.s.t}.`,f.slice(0,6),[['Play','playOne',a.s.id]],'sing'):out(`${s.t} has no tonal guide yet.`,f.slice(0,6),[['Open the lyrics','song',s.id]],'oops')}
        if(/chord/.test(v))return s.ci||s.ch?out(`Here are the chords for ${s.t}.`,f.slice(0,6),[['Open the chords','songT',s.id+'|ch']]):out(`${s.t} has no chord sheet yet.`,f.slice(0,6),[],'oops');
        if(/score/.test(v))return s.sc?out(`Here’s the score for ${s.t}.`,f.slice(0,6),[['Open the score','songT',s.id+'|sc']]):out(satb()?`${s.t} has no score yet.`:'Scores are in SATB mode. You can switch in Settings.',f.slice(0,6),satb()?[]:[['Open settings','go','settings']],'oops');
        return out(`Here’s ${s.t}.`,f.slice(0,6),[['Open','song',s.id]])}}
  }
  /* a title comes before any clever reading */
  const direct=search(q,all),strong=direct.filter(r=>r.sc>=90),wc=raw.split(' ').length;
  if(strong.length&&(wc>1||strong[0].s.nt===raw)&&!/\b(songs?|kanta|about|with|for)\b/.test(raw)){return out(strong.length===1?`Found it: ${strong[0].s.t}.`:`I found ${plural(strong.length,'song')} with that title.`,direct.slice(0,80))}
  /* concepts */
  const date=when(st);const has=take(st,HAS);const occ=SEA2.filter(([w,k])=>SONGS.some(s=>s.sea===k));let sea=take(st,SEA)||take(st,occ);const part=take(st,PART),lang=take(st,LANG);const d=date&&O.ordo(date);if(d&&!sea)sea=seasonOf(d);
  const th=[];for(const t of THEME){const w=t.t.find(z=>wordIn(st.n,z));if(w){th.push(t);t.t.forEach(z=>{st.n=(' '+st.n+' ').replace(' '+z+' ',' ').trim()})}}
  const has2=take(st,HAS);const left=st.n.split(' ').filter(w=>w&&!STOP.has(w));
  if(!(has||has2||sea||part||lang||th.length)){
    if(direct.length){const ly=direct[0].sc<60;const e=direct[0];return out(ly?(e.sc>=50?`That line is from ${e.s.t}.`:`These lyrics come closest.`):e.sc>=90?(direct.length===1?`Found it: ${e.s.t}.`:`I found ${plural(direct.length,'song')}, titles first.`):`Did you mean ${e.s.t}?`,direct.slice(0,80),[],ly&&e.sc<50?'think':'happy')}
    /* drop words one by one until something matches */
    for(const w of left){const r=search(left.filter(z=>z!==w).join(' '),all);if(left.length>1&&r.length)return out(`Nothing has all of those words. These come close.`,r.slice(0,30),[],'think')}
    return out(`I can’t find that one${you?', '+you:''}. Try fewer words, or tell me the part of the Mass.`,[],[],'oops')}
  const cond={part,sea,lang,has,has2};
  const run=c=>{let r=all.filter(s=>(!c.part||partOf(s)===c.part)&&(!c.sea||s.sea===c.sea)&&(!c.lang||s.lang.includes(c.lang))&&(!c.has||hasIt(s,c.has))&&(!c.has2||hasIt(s,c.has2)));
    let z=r.map(s=>({s,sc:th.reduce((a,t)=>a+themeScore(s,t),0),line:''}));if(th.length)z=z.filter(o=>o.sc>1.500).map(o=>Object.assign(o,{line:themeLine(o.s,th[0]).trim()}));
    if(left.length){const f=new Map(search(left.join(' '),r).map(o=>[o.s.id,o]));const hit=z.filter(o=>f.has(o.s.id)).map(o=>({s:o.s,sc:o.sc+f.get(o.s.id).sc,line:f.get(o.s.id).line||o.line}));if(hit.length)z=hit;else run.miss=left.join(' ')}
    return z.sort((a,b)=>b.sc-a.sc||order(a.s,b.s))};
  let c=Object.assign({},cond),r=run(c),dropped='';
  for(const k of ['has2','has','lang','sea','part'])if(!r.length&&c[k]){dropped=dropped||(k[0]==='h'?HOW[c[k]]:k==='sea'?'for '+c[k]:'in '+c[k]);c[k]='';r=run(c)}
  if(!r.length&&direct.length)return out('These come closest.',direct.slice(0,40),[],'think');
  if(!r.length)return out('I don’t have a song like that yet. Try another theme or part of the Mass.',[],[],'oops');
  if(th.length)r=r.slice(0,25);
  const desc=[c.lang,c.part?(c.part==='Psalm'?'psalm tones':c.part+(r.length===1?' song':' songs')):(c.has==='mar'||c.has2==='mar'?'Marian ':'')+(r.length===1?'song':'songs'),th.length?'about '+th.map(t=>t.k).join(' and '):'',c.sea?'for '+c.sea:'',[c.has,c.has2].filter(k=>k&&k!=='mar').map(k=>HOW[k]).join(' and ')].filter(Boolean).join(' ');
  const say=(dropped?`Nothing matches ${dropped}, but `:'')+(dropped?'here ':'Here ')+(r.length===1?'is 1 ':`are ${r.length} `)+desc+'.'+(d?` ${fmt(date)} is ${d.title}.`:'');
  const acts=[];if(d)acts.push(['Plan this day','newOn',d.key]);if(r.filter(o=>o.s.au).length>1&&(has==='au'||has2==='au'))acts.push(['Play them all','playIds',r.filter(o=>o.s.au).slice(0,30).map(o=>o.s.id).join(',')]);
  return out(say,r,acts,dropped?'think':'happy');
}};
