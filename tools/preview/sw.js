// The folder address (start_url of installed copies) may have no page of its own there, so index.html answers for it.
// Offline copy for the older preview address: its own page and the files of the live site. Network first, like the live sw.js.
const C='trainer-live-1',LIVE='https://n00lthing.github.io/lid-trainer/';
const own=['index.html','manifest.webmanifest','icons/icon-192.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(own);
 const list=JSON.parse((await (await fetch(LIVE+'sw.js',{cache:'no-cache'})).text()).match(/const F=(\[.*?\]);/s)[1]).filter(f=>f!=='./'&&!f.startsWith('deutsch/'));
 await c.addAll(['index.html',...list].map(f=>LIVE+f));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('trainer-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,nav=r.mode==='navigate',live=r.url.startsWith(LIVE);if(r.method!=='GET'||!live&&!r.url.startsWith(self.registration.scope))return;
 const key=nav?'index.html':r.url,saved=()=>caches.open(C).then(c=>c.match(key,{ignoreSearch:true}));
 const net=fetch(live?new Request(r.url,{mode:'cors',credentials:'omit',cache:r.cache}):nav?'index.html':r).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(key,cp))}else if(nav)throw n;return n});
 const slow=new Promise(k=>setTimeout(k,3000)).then(saved);
 e.respondWith(Promise.race([net,slow.then(x=>x||net)]).catch(()=>saved().then(x=>x||Response.error())))});
