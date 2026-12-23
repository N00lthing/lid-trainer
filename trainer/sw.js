// Works offline. Network first (so a new version shows up at once), the saved copy when the network is missing or slower than 3 s.
// tools/check.js compares F with the files on disk. Raise the number in C when files are added or removed.
const C='trainer-v5';
const F=["./","app.css","manifest.webmanifest","js/texts.js","js/content.js","js/core.js","js/sound.js","js/views.js","js/session.js","js/main.js","data/i18n.js","data/data-b1.js","data/data-b2.js","data/data-a1.js","data/vocab.js","data/vocab-b1.js","data/vocab-b2.js","data/vocab-a1.js","data/lid.js","data/theory-verbs.js","data/theory-b1a.js","data/theory-b1b.js","data/theory-b2a.js","data/theory-b2b.js","data/theory-a1.js","data/theory-lid.js","data/logic.js","data/tools.js","data/prep.js","data/extra-b1.js","fonts/fira-sans-latin-400-normal.woff2","fonts/fira-sans-latin-600-normal.woff2","fonts/fira-sans-cyrillic-400-normal.woff2","fonts/fira-sans-cyrillic-600-normal.woff2","fonts/fira-sans-condensed-latin-600-normal.woff2","fonts/fira-sans-condensed-cyrillic-600-normal.woff2","icons/icon.svg","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","img/21.webp","img/55.webp","img/70.webp","img/130.webp","img/176.webp","img/181.webp","img/187.webp","img/209.webp","img/216.webp","img/226.webp","img/235.webp","img/BW-1.webp","img/BW-8.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('trainer-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const key=e.request.mode==='navigate'?'./':e.request,saved=()=>caches.open(C).then(c=>c.match(key,{ignoreSearch:true}));
 const net=fetch(e.request).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(key,cp))}return n});
 const slow=new Promise(r=>setTimeout(r,3000)).then(saved);
 e.respondWith(Promise.race([net,slow.then(r=>r||net)]).catch(()=>saved().then(r=>r||Response.error())))});
