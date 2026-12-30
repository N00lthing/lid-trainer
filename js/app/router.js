/** Routing by the part of the address after #, scroll positions, and screen changes. */

/** Draws the current screen. keep: stay at the same place, for changes within a screen. */
function render(keep) {
  now = VIEW[view](arg);
  const M = $('main'),
    same = view === shown,
    was = same ? picks(M) : [];
  shown = view;
  M.classList.remove('in', 'tab', 'swap', 'ask');
  const was0 = task,
    bar0 = same && now.quiz && M.querySelector('.qh .bar i')?.style.width;
  task = !!now.quiz;
  if (busyNow() && $('toast').className === 'on ach') $('toast').className = '';
  if (now.c) M.dataset.c = now.c;
  else delete M.dataset.c;
  const y0 = scrollY,
    old = (same || turn) && !calm() && !was0 && !now.quiz && M.firstChild ? lift(M) : null;
  past?.();
  M.style.minHeight = '';
  shell(now);
  M.innerHTML = now.h;
  if (!keep) {
    if (!now.quiz && !met.has(view)) {
      met.add(view);
      M.classList.add('in');
    } else if (now.quiz && !noFade) M.classList.add('ask');
    scrollTo(0, 0);
  }
  const tabbed = glide(M, was, old);
  if (tabbed && !keep && y0) {
    M.style.minHeight = y0 + innerHeight - M.offsetTop + 'px';
    scrollTo(0, y0);
  } else if (turn && old && !tabbed) slide(M, old, turn);
  // another page of the same section, or the end of a round
  if ((!keep || was0) && !now.quiz && !noFade && !M.matches('.in,.tab,.slide')) M.classList.add('swap');
  if (bar0 && !calm()) {
    const b = M.querySelector('.qh .bar i');
    if (b && b.style.width !== bar0)
      b.animate([{ width: bar0 }, { width: b.style.width }], { duration: 500, easing: 'cubic-bezier(.3,.35,.15,1)' });
  }
  if (!M.querySelector('h1'))
    M.insertAdjacentHTML('afterbegin', `<h1 class="vh">${esc(now.title || 'Integration App')}</h1>`);
  if (view === 'home') drawMap();
  if ($('res')) search();
  if (now.after) now.after();
}

/** Opens an address; opening the current one again redraws it. */
function go(v, a = '') {
  const h = '#' + v + (a ? '/' + a : '');
  if (location.hash === h) render();
  else location.hash = h;
}

/** Reads the address and shows its screen. Leaving a session ends it. */
function route() {
  if (D.open) D.close();
  let [v, ...r] = location.hash.slice(1).split('/');
  // names like "constructor" exist in every object and would pass for a screen or a course
  if ([v, ...r].some((x) => x in Object.prototype)) [v, r] = ['home', []];
  if (v === 'home' && view === 'home' && !run && $('map')) {
    arg = r.join('/');
    zoomMap(arg);
    return;
  }
  if (v === 'session' && !run) {
    history.replaceState(history.state, '', location.origin + location.pathname + '#home');
    return route();
  }
  if (v !== 'session' && run) {
    clearInterval(tick);
    run = null;
  }
  setTimeout(checkAch, 600);
  leaveWords(v + '/' + r.join('/'));
  leavePhrases(v + '/' + r.join('/'));
  const pv = view;
  view = VIEW[v] ? v : 'home';
  arg = r.join('/');
  if (pv !== view) lq = '';
  if (COURSES[view] && P.c !== view && SH().includes(view)) {
    P.c = view;
    save();
  }
  render();
}

// Every page of the browser history has a number: a higher one means forward, a lower one back. Going back returns to the place where the page was left.
history.scrollRestoration = 'manual';

/** hist: number of the current history entry. returning: the back button of the app was used. */
let hist = history.state?.n || 0,
  returning = 0;

/** spots: scroll position per entry. hashes: address per entry. spot0: position saved before a reload. */
const spots = {},
  hashes = {},
  spot0 = JSON.parse(sessionStorage.getItem('place') || 'null');
addEventListener(
  'scroll',
  () => {
    spots[hist] = scrollY;
  },
  { passive: true },
);
addEventListener('pagehide', () => sessionStorage.setItem('place', JSON.stringify([hist, scrollY])));

/** Finds out whether the learner went forward or back, and where to scroll. */
function move() {
  const h = location.hash || '#home',
    last = hist;
  let n = history.state?.n,
    back = returning,
    y = 0;
  returning = 0;
  if (n === undefined) {
    if (back)
      y =
        spots[
          Object.keys(hashes)
            .filter((k) => hashes[k] === h)
            .pop()
        ] || 0;
    n = last + 1;
    history.replaceState({ n }, '');
  } else {
    back = n < last;
    y = spots[n] || 0;
  }
  hist = n;
  hashes[n] = h;
  spots[n] = y;
  return { back, y };
}

// One picture of the page turns into the next. way: on, back (with a small step to the side) or melt (only a fade)
function morph(way, f, end) {
  if (!document.startViewTransition || document.hidden) {
    f();
    end?.();
    return;
  }
  document.documentElement.dataset.way = calm() ? 'melt' : way;
  const v = document.startViewTransition(() => {
    noFade = 1;
    try {
      f();
    } finally {
      noFade = 0;
    }
  });
  for (const p of [v.ready, v.updateCallbackDone, v.finished]) p.catch(() => {});
  if (end) v.finished.then(end, end);
}

// On phones all pages lie side by side: in the order of the bottom menu, and what opens from a page lies to its right. The bars stay still.
// Large screens, tasks (they hide the top bar) and pages opened from a window melt instead.
/** taskAt: addresses that show a task. phone: is this the phone layout? */
const taskAt = /^#(session|words\/(cards|pick)|phrases\/run)/,
  phone = () => matchMedia('(max-width:899px)').matches;

/** Runs on every change of the address and chooses the fitting transition. */
function travel() {
  const was = view,
    m = move(),
    show = () => {
      route();
      if (m.y) scrollTo(0, m.y);
    },
    to = location.hash.slice(1).split('/')[0] || 'home',
    tab = [...$('main').querySelectorAll('.seg>[data-go],.modes>[data-go]')].some(
      (b) => b.offsetWidth && '#' + b.dataset.go + (b.dataset.a ? '/' + b.dataset.a : '') === location.hash,
    );
  if ((to === 'home' && was === 'home') || (to === was && tab)) {
    show();
    return;
  }
  if ((to === 'find') !== (was === 'find') && !D.open && !taskAt.test(location.hash)) {
    met.add(VIEW[to] ? to : 'home');
    const field = () => $('main').querySelector('.find'),
      btn = () => $('findBtn'),
      open = to === 'find';
    linked('find', open ? btn() : field(), open ? field : btn, (f, end) => morph('melt', () => f(show), end));
    return;
  }
  if (phone() && !calm() && !D.open && !task && !taskAt.test(location.hash)) {
    const l = [...$('tabs').children].filter((b) => b.offsetWidth).map((b) => b.dataset.go),
      a = l.indexOf(now.tab),
      z = l.indexOf(to);
    turn = a >= 0 && z >= 0 && a !== z ? Math.sign(z - a) : m.back ? -1 : 1;
    met.add(VIEW[to] ? to : 'home');
    noFade = 1;
    try {
      show();
    } finally {
      noFade = turn = 0;
    }
    return;
  }
  if (document.startViewTransition && !document.hidden) met.add(VIEW[to] ? to : 'home');
  linked(
    'go',
    taskAt.test(location.hash) && !D.open ? justPressed() : null,
    () => $('main').querySelector('.qh .bar'),
    (f, end) => morph(D.open ? 'melt' : m.back ? 'back' : 'on', () => f(show), end),
  );
}
addEventListener('hashchange', travel);

// a clip that cannot load (first time without network) gives way to the usual drawing
addEventListener(
  'error',
  (e) => {
    const c = e.target.closest?.('.clip');
    if (c && window.CLIPS) {
      const id = e.target.dataset.w,
        k = CLIPS[id];
      delete CLIPS[id];
      c.outerHTML = pic(id, 'l');
      CLIPS[id] = k;
    }
  },
  true,
);
