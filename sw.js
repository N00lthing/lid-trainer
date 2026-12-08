const C='lid-v1';const F=["./", "index.html", "questions.json", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-180.png", "img/130.webp", "img/176.webp", "img/181.webp", "img/187.webp", "img/209.webp", "img/21.webp", "img/216.webp", "img/226.webp", "img/235.webp", "img/55.webp", "img/70.webp", "img/BW-1.webp", "img/BW-8.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{if(n.ok&&new URL(e.request.url).origin===location.origin){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp))}return n}).catch(()=>caches.match('index.html'))))});
