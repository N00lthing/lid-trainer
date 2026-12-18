// Network first, cache as offline fallback: updates to the trainer show up right away when online.
const C='deutsch-v6';const F=["./","index.html","data-b1.js","data-b2.js","i18n.js","vocab.js","vocab-b1.js","vocab-b2.js","theory-verbs.js","theory-b1a.js","theory-b1b.js","theory-b2a.js","theory-b2b.js","manifest.webmanifest","icon-192.png","icon-512.png","icon-180.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('deutsch-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp))}return n}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
