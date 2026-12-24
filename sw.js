// Works offline. Network first (so a new version shows up at once), the saved copy when the network is missing or slower than 3 s.
// tools/check.js compares F with the files on disk. Raise the number in C and every ?v= in index.html together with each release: old and new files must never mix.
const C='trainer-v14';
const F=["./","fonts/jost-latin.woff2","fonts/jost-latin-ext.woff2","fonts/jost-cyrillic.woff2","deutsch/","deutsch/manifest.webmanifest","app.css","manifest.webmanifest","js/texts.js","js/content.js","js/core.js","js/sound.js","js/views.js","js/words.js","js/session.js","js/main.js","data/i18n.js","data/data-b1.js","data/data-b2.js","data/data-a1.js","data/vocab.js","data/vocab-b1.js","data/vocab-b2.js","data/vocab-a1.js","data/words.js","data/word-meta.js","data/pics.js","data/lid.js","data/theory-verbs.js","data/theory-b1a.js","data/theory-b1b.js","data/theory-b2a.js","data/theory-b2b.js","data/theory-a1.js","data/theory-lid.js","data/logic.js","data/more.js","data/more-a1.js","data/more-b1.js","data/more-b2.js","data/tools.js","data/prep.js","data/extra-b1.js","icons/icon.svg","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","img/21.webp","img/55.webp","img/70.webp","img/130.webp","img/176.webp","img/181.webp","img/187.webp","img/209.webp","img/216.webp","img/226.webp","img/235.webp","img/BW-1.webp","img/BW-8.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
// 'lid-' is the offline copy of the older trainer that lived at this address: remove it and reload the pages that still show it
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=await caches.keys(),old=k.some(x=>x.startsWith('lid-'));
 await Promise.all(k.filter(x=>/^(trainer|lid)-/.test(x)&&x!==C).map(x=>caches.delete(x)));await self.clients.claim();
 if(old)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{})})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const u=new URL(e.request.url),home=new URL('./',self.registration.scope).pathname,page=e.request.mode==='navigate'&&{'':'./','deutsch/':'deutsch/'}[u.pathname.slice(home.length).replace(/index\.html$/,'')],key=page||e.request,saved=()=>caches.open(C).then(c=>c.match(key,{ignoreSearch:true}));
 const net=fetch(e.request,{cache:'no-cache'}).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(key,cp))}return n});
 const slow=new Promise(r=>setTimeout(r,3000)).then(saved);
 e.respondWith(Promise.race([net,slow.then(r=>r||net)]).catch(()=>saved().then(r=>r||(e.request.mode==='navigate'&&!page?Response.redirect(home):Response.error()))))});
