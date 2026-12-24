// The folder address (start_url of installed copies) may have no page of its own there, so index.html answers for it.
// Offline copy for the older preview address: its own page and the files of the live site. Network first, like the live sw.js.
const C='trainer-live-1',LIVE='https://n00lthing.github.io/lid-trainer/';
// raw.githack.com may answer with its own notice page, which must not replace the app
const page=async()=>{const n=await fetch('index.html');if(!n.ok||!(await n.clone().text()).includes('const LIVE='))throw n;return n};
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.put('index.html',await page());
 const list=JSON.parse((await (await fetch(LIVE+'sw.js',{cache:'no-cache'})).text()).match(/const F=(\[.*?\]);/s)[1]).filter(f=>f!=='./'&&!f.startsWith('deutsch/'));
 await c.addAll(['index.html',...list].map(f=>LIVE+f));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('trainer-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,nav=r.mode==='navigate',live=r.url.startsWith(LIVE);if(r.method!=='GET'||!live&&!r.url.startsWith(self.registration.scope))return;
 const key=nav?'index.html':r.url,saved=()=>caches.open(C).then(c=>c.match(key,{ignoreSearch:true}));
 const net=(nav?page():fetch(live?new Request(r.url,{mode:'cors',credentials:'omit',cache:r.cache}):r)).then(async n=>{n=new Response(await n.blob(),{status:n.status,headers:n.headers});if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(key,cp))}return n});
 // the whole file counts, not only its first bytes: in roaming a download can stop halfway
 const slow=new Promise(k=>setTimeout(k,3000)).then(saved);
 e.respondWith(Promise.race([net,slow.then(x=>x||net)]).catch(()=>saved().then(x=>x||Response.error())))});
