/* MusiKaupod web version 5.0.0 */
const APP='mk-app-730f78f1',SHEETS='mk-sheets',GUIDES='guides';
const MUST=["./", "index.html", "data.js", "ordo.js", "mika.js", "scenes.js", "lect.js", "brain.js", "app.js", "app.css", "icon.png", "manifest.webmanifest", "fonts/alegreya-latin-400-italic.woff2", "fonts/alegreya-latin-400-normal.woff2", "fonts/alegreya-latin-500-normal.woff2", "fonts/alegreya-latin-700-normal.woff2", "fonts/alegreya-latin-ext-400-italic.woff2", "fonts/alegreya-latin-ext-400-normal.woff2", "fonts/alegreya-latin-ext-500-normal.woff2", "fonts/alegreya-latin-ext-700-normal.woff2", "fonts/alegreya-sans-latin-400-normal.woff2", "fonts/alegreya-sans-latin-500-normal.woff2", "fonts/alegreya-sans-latin-700-normal.woff2", "fonts/alegreya-sans-latin-ext-400-normal.woff2", "fonts/alegreya-sans-latin-ext-500-normal.woff2", "fonts/alegreya-sans-latin-ext-700-normal.woff2", "fonts/gelasio-400.woff2", "fonts/gelasio-400i.woff2", "fonts/gelasio-700.woff2"];
const EXTRA=["pdf.min.js", "pdf.worker.min.js", "pptxgen.bundle.js", "mp3enc.js", "mp3enc.wasm", "bible.json", "lib/chants.json", "lib/neumes.json", "lib/exsurge.min.js", "lib/stretch.js", "snd/music.bin", "snd/v-core.bin", "snd/v-intro.bin", "snd/v-tap.bin", "snd/v-trivia.bin", "snd/v-warm.bin", "img/advent-chords_page-01.webp", "img/advent-chords_page-02.webp", "img/advent-chords_page-03.webp", "img/advent-chords_page-04.webp", "img/advent-chords_page-05.webp", "img/advent-chords_page-06.webp", "img/advent-chords_page-07.webp", "img/advent-chords_page-09.webp", "img/advent-chords_page-10.webp", "img/chords-pdf-reference_page-01.webp", "img/chords-pdf-reference_page-02.webp", "img/chords-pdf-reference_page-06.webp", "img/chords-pdf-reference_page-07.webp", "img/chords-pdf-reference_page-08.webp", "img/chords-pdf-reference_page-09.webp", "img/chords-pdf-reference_page-10.webp", "img/chords-pdf-reference_page-11.webp", "img/chords-pdf-reference_page-12.webp", "img/chords-pdf-reference_page-13.webp", "img/chords-pdf-reference_page-14.webp", "img/chords-pdf-reference_page-15.webp", "img/psalm-chords_page-01.webp", "img/psalm-chords_page-02.webp", "img/psalm-chords_page-03.webp", "img/psalm-chords_page-04.webp", "img/psalm-chords_page-05.webp", "img/psalm-chords_page-06.webp"];
const fresh=u=>new Request(u,{cache:'reload'});
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(APP);await c.addAll(MUST.map(fresh));
  await Promise.all(EXTRA.map(u=>c.add(fresh(u)).catch(()=>{})));
  if(!self.registration.active)await self.skipWaiting();
})()));
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys()){
    if(k===APP||k===SHEETS||k===GUIDES)continue;
    /* keep the recordings and music sheets that version 1 already saved on this phone */
    if(k.startsWith('musikaupod-pwa'))try{const o=await caches.open(k),g=await caches.open(GUIDES),s=await caches.open(SHEETS);
      for(const q of await o.keys()){const p=new URL(q.url).pathname,to=/\.(mp3|m4a)$/.test(p)?g:/\.pdf$/.test(p)?s:null;if(to&&!await to.match(q.url)){const r=await o.match(q);if(r)await to.put(q.url,r)}}}catch(_){}
    if(/^(musikaupod-|mk-app-)/.test(k))await caches.delete(k)}
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url),base=new URL('./',self.registration.scope).pathname;
  if(q.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(base))return;
  const p=u.pathname.slice(base.length);
  if(/^l\/|^version\.json$|^sw\.js$|\.apk$|\.(mp3|m4a)$/.test(p))return;
  e.respondWith((async()=>{
    const c=await caches.open(APP),hit=await c.match(q.mode==='navigate'?'./':q,{ignoreSearch:true});if(hit)return hit;
    /* the text reader is kept after the first use */
    if(/^ocr\//.test(p)){const s=await caches.open('mk-ocr-1'),h=await s.match(u.href);if(h)return h;const r=await fetch(u.href);if(r.status===200)try{await s.put(u.href,r.clone())}catch(_){}return r}
    if(/\.pdf$/.test(p)){const s=await caches.open(SHEETS),h=await s.match(u.href);if(h)return h;const r=await fetch(u.href);if(r.status===200)try{await s.put(u.href,r.clone())}catch(_){}return r}
    const r=await fetch(q);if(r.status===200&&/^(img|snd)\//.test(p))c.put(q,r.clone()).catch(()=>{});return r;
  })());
});
