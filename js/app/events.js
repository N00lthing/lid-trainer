/** Global event listeners. Clicks are handled in one place, so redrawn HTML needs no listeners of its own. */

document.addEventListener('click', (e) => {
  if (e.target === D) {
    D.close();
    return;
  }
  const b = e.target.closest('button,a,summary,[data-act]');
  if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.act) ACT[d.act](d, b);
  else if (d.woDir || d.woN) {
    setOpt(d.woDir ? { dir: d.woDir } : { n: +d.woN });
    optSheet();
  } else if (d.go && b.closest('#tabs') && location.hash === '#' + d.go + (d.a ? '/' + d.a : '') && scrollY)
    scrollTo({ top: 0, behavior: smooth() });
  else if (d.go) {
    if (D.open) D.close();
    if (view === 'session' && !run?.over) leave('#' + d.go + (d.a ? '/' + d.a : ''));
    else go(d.go, d.a);
  } else if (d.o) answer(+d.o);
  else if (d.j) {
    run.i = +d.j;
    render(1);
  } else if (d.rm) {
    P.rm = d.rm;
    save();
    render(1);
  } else if (d.lang) {
    P.lang = d.lang;
    save();
    buildContent();
    morph('melt', () => {
      const m = D.open;
      render(1);
      if (m) ACT.menu();
    });
  } else if (d.z) {
    P.z = +d.z;
    save();
    morph('melt', () => {
      theme();
      mw = winSize();
      render(1);
    });
  } else if (d.mode) {
    P.mode = d.mode;
    save();
    morph('melt', () => render(1));
  } else if (b.id === 'themeBtn') ACT.dark();
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'lq') {
    lq = e.target.value;
    search();
  }
});
document.addEventListener('change', (e) => {
  if (e.target.id !== 'file' || !e.target.files[0]) return;
  e.target.files[0]
    .text()
    .then((x) => {
      const o = JSON.parse(x);
      if (!o || typeof o.q !== 'object' || typeof o.days !== 'object') throw 0;
      P = cleanCopy(o);
      forget(1);
      buildContent();
      moveWords();
      keepPassed();
      showJob();
      save();
      render();
      toast(t('Прогрес відновлено'));
    })
    .catch(() => toast(t('Це не схоже на копію прогресу'), 'x'));
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && view === 'home' && arg && !D.open) {
    go('home');
    return;
  }
  if (view !== 'session' || !run || run.over || D.open) return;
  const q = run.L[run.i];
  if (/^[1-4]$/.test(e.key) && q.o[e.key - 1]) answer(e.key - 1);
});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', theme);

/** Window size and root font size: the map is redrawn only when one of them really changed. */
const winSize = () => innerWidth + ' ' + unit();
let mw = winSize();
addEventListener('resize', () => {
  if (winSize() !== mw) {
    mw = winSize();
    if (view === 'home') drawMap();
  }
});
addEventListener('offline', () => toast(t('Немає мережі. Тренажер працює далі'), 'cloud'));
document.querySelectorAll('.lg-b').forEach((e) => (e.innerHTML = LOGO));

// first visit: the language chosen in the older trainer, otherwise the language of the device
function deviceLang() {
  const known = { uk: 'ua', ru: 'ua', de: 'de', en: 'en' };
  for (const l of navigator.languages || [navigator.language]) {
    const x = known[String(l).slice(0, 2).toLowerCase()];
    if (x) return x;
  }
  return 'en';
}
const oldLang = read('dtLang', null),
  isLang = (x) => LANGS.some((l) => l[0] === x);
if (!localStorage.getItem(KEY)) P.lang = isLang(oldLang) ? oldLang : deviceLang();
else if (!isLang(P.lang)) P.lang = 'ua';

// wide tables: a fade at the edge while there is more to see, and scrolling by keyboard
const seeTw = (e) => {
  const more = e.scrollWidth > e.clientWidth + 1;
  e.classList.toggle('scr', more);
  e.classList.toggle('end', e.scrollLeft + e.clientWidth >= e.scrollWidth - 2);
  if (more) {
    e.tabIndex = 0;
    e.setAttribute('role', 'region');
    e.setAttribute('aria-label', t('Таблиця, можна гортати вбік'));
  } else {
    e.removeAttribute('tabindex');
    e.removeAttribute('role');
    e.removeAttribute('aria-label');
  }
};

/** Watches the size of all tables, also of those added later. */
const twSize = new ResizeObserver((l) => l.forEach((x) => seeTw(x.target)));
new MutationObserver((l) => {
  for (const m of l)
    for (const n of m.addedNodes)
      if (n.nodeType === 1) {
        if (n.matches('.tw')) twSize.observe(n);
        n.querySelectorAll('.tw').forEach((e) => twSize.observe(e));
      }
}).observe(document.body, { childList: true, subtree: true });
document.addEventListener(
  'scroll',
  (e) => {
    if (e.target.classList?.contains('tw')) seeTw(e.target);
  },
  true,
);
