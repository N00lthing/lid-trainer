// Offline copy for the older preview address. Its own page is kept here, everything else is done by the service worker of the live site.
self.LIVE = 'https://n00lthing.github.io/lid-trainer/';
// its own address, so that a copy of sw.js left in the browser's cache by an earlier version is not taken
importScripts(self.LIVE + 'sw.js?preview');
// raw.githack.com may answer with its own notice page, which must not replace the app
const shell = async () => {
  const n = await load('index.html', { cache: 'no-cache' });
  if (!n.ok || !(await n.clone().text()).includes('const LIVE=')) throw n;
  await (await caches.open('shell')).put('index.html', n.clone());
  return n;
};
self.addEventListener('install', (e) => e.waitUntil(shell()));
// the folder address (start_url of installed copies) may have no page of its own there, so index.html answers for it
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    caches
      .open('shell')
      .then((c) => c.match('index.html'))
      .then((r) => r || shell())
      .catch((n) => (n instanceof Response ? n : Response.error())),
  );
});
