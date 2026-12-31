/** Start of the app: runs once, after all other files are loaded. */

Object.assign(ACT, WACT, PHACT);
buildContent();
moveWords();
keepPassed();
showJob();
hist || history.replaceState({ n: (hist = 1) }, '');
hashes[hist] = location.hash || '#home';
route();
if (spot0?.[0] === hist) scrollTo(0, spot0[1]);
sharedText();

// The app opens from its saved copy. When a new version has arrived in the background it is shown at once if nothing was touched yet, otherwise when the app is left on the home screen, or at the next opening.
if (navigator.serviceWorker?.controller) {
  let fresh = 0,
    used = 0;
  const calm = () => view === 'home' && !document.querySelector('dialog[open]');
  for (const k of ['pointerdown', 'keydown', 'wheel'])
    addEventListener(k, () => (used = 1), { capture: true, passive: true });
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!used && calm()) location.reload();
    else fresh = 1;
  });
  let asked = Date.now();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (fresh && calm()) location.reload();
    } else if (Date.now() - asked > 36e5) {
      asked = Date.now();
      navigator.serviceWorker
        .getRegistration()
        .then((r) => r?.update())
        .catch(() => {});
    }
  });
}

// then the clips for the word cards, so that everything works without a connection; not while the phone saves data
if (navigator.serviceWorker)
  setTimeout(() => {
    if (!navigator.connection?.saveData) navigator.serviceWorker.ready.then((r) => r.active?.postMessage('clips'));
  }, 8000);

// the older preview page (tools/preview) loads these files from the live site but has its own service worker
if ('serviceWorker' in navigator && location.protocol.startsWith('http'))
  navigator.serviceWorker
    .register(document.baseURI.startsWith(location.origin) ? 'sw.js' : new URL('sw.js', location.href))
    .catch(() => {});

// a tap on a clip shows it on the whole screen, the next tap closes it
addEventListener(
  'click',
  (e) => {
    const i = e.target.closest?.('.back>.clip img,.wd .clip img');
    if (!i || $('fc')?.dataset.drag) return;
    e.stopPropagation();
    const z = document.createElement('dialog');
    z.className = 'zoom';
    z.style.cssText = i.parentElement.style.cssText;
    z.innerHTML = `<img src="${i.getAttribute('src')}" alt=""><button class="ico" aria-label="${t('Закрити')}">${ic('close')}</button>`;
    z.onclick = () => z.close();
    z.onclose = () => z.remove();
    document.body.append(z);
    z.showModal();
  },
  true,
);
