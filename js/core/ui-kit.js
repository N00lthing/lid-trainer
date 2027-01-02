/** Reusable pieces of interface. They return HTML strings; user input inside them must be escaped with esc(). */

/** Line icons as SVG paths on a 24 x 24 grid. */
const ICON = {
  route:
    'M6 17 A2 2 0 1 1 5.990 17 Z M18 3 A2 2 0 1 1 17.990 3 Z M8 19 H15 A3.500 3.500 0 0 0 15 12 H9 A3.500 3.500 0 0 1 9 5 H16',
  exam: 'M7 4 H17 A2 2 0 0 1 19 6 V18 A2 2 0 0 1 17 20 H7 A2 2 0 0 1 5 18 V6 A2 2 0 0 1 7 4 Z M9 9 H15 M9 13 H15 M9 17 H12',
  table: 'M6 5 H18 A2 2 0 0 1 20 7 V17 A2 2 0 0 1 18 19 H6 A2 2 0 0 1 4 17 V7 A2 2 0 0 1 6 5 Z M4 10 H20 M10 10 V19',
  warn: 'M12 4 L21 20 H3 Z M12 10 V14.500 M12 17.200 V17.300',
  updown: 'M8 10 L12 6 L16 10 M8 14 L12 18 L16 14',
  home: 'M4 11 12 4 20 11 M6 9.5 V20 H18 V9.5 M10 20 V14 H14 V20',
  repeat: 'M4 12 A8 8 0 0 1 18.5 7.5 M19 3.5 V8 H14.5 M20 12 A8 8 0 0 1 5.5 16.5 M5 20.5 V16 H9.500',
  back: 'M15 5 L8 12 L15 19',
  next: 'M9 5 L16 12 L9 19',
  close: 'M6 6 L18 18 M18 6 L6 18',
  ok: 'M5 12.5 L10 17.5 L19 7',
  x: 'M7 7 L17 17 M17 7 L7 17',
  bell: 'M6 16 V11 A6 6 0 0 1 18 11 V16 L20 18 H4 Z M10 21 H14',
  set: 'M4 7 H13 M17 7 H20 M15 5 V9 M4 17 H7 M11 17 H20 M9 15 V19',
  moon: 'M19 14.5 A8 8 0 1 1 9.5 5 A6.5 6.5 0 0 0 19 14.5 Z',
  sun: 'M12 8 A4 4 0 1 1 11.99 8 Z M12 2.500 V4.500 M12 19.500 V21.500 M2.500 12 H4.500 M19.500 12 H21.500 M5.300 5.300 L6.700 6.700 M17.300 17.300 L18.700 18.700 M18.700 5.300 L17.300 6.700 M6.700 17.300 L5.300 18.700',
  find: 'M10.5 4 A6.5 6.5 0 1 1 10.49 4 Z M15.5 15.5 L20 20',
  phone: 'M8 3 H16 A2 2 0 0 1 18 5 V19 A2 2 0 0 1 16 21 H8 A2 2 0 0 1 6 19 V5 A2 2 0 0 1 8 3 Z M11 18 H13',
  cloud: 'M7 18 A4 4 0 0 1 7 10 A5 5 0 0 1 16.5 9 A4.5 4.5 0 0 1 17 18 Z M4 4 L20 21',
  book: 'M12 6 C10 4.5 7 4 4 4.5 V18.5 C7 18 10 18.5 12 20 C14 18.5 17 18 20 18.5 V4.5 C17 4 14 4.5 12 6 V20',
  clock: 'M12 4 A8 8 0 1 1 11.99 4 Z M12 8 V12.5 L15 14.5',
  bulb: 'M9 17 C9 14.5 6.5 13.5 6.5 10 A5.5 5.5 0 0 1 17.5 10 C17.5 13.5 15 14.5 15 17 Z M10 20.5 H14',
  fire: 'M12 3.5 C13 7 17.5 9 17.5 14 A5.5 5.5 0 0 1 6.5 14 C6.5 12 7.5 10.5 8.5 9.5 C9 11 9.8 11.5 10.5 11.5 C11.5 9.5 11 6 12 3.5 Z',
  cup2: 'M8 4 H16 V10 A4 4 0 0 1 8 10 Z M8 6 H4.5 C4.5 9 6 10.5 8.2 10.8 M16 6 H19.5 C19.5 9 18 10.5 15.8 10.8 M12 14 V19 M8.5 20 H15.5',
  ask: 'M8.5 9 A3.5 3.5 0 1 1 13.5 12.2 C12.4 12.8 12 13.4 12 14.8 M12 18.6 V18.8',
  word: 'M4 18 L8.5 6 L13 18 M5.7 14 H11.3 M20 11 V18 M20 14.5 A3 3 0 1 1 14 14.5 A3 3 0 1 1 20 14.5',
  flag: 'M6 21 V4 H18 L15 8.5 L18 13 H6',
  menu: 'M4 7 H20 M4 12 H20 M4 17 H14',
  spark:
    'M11 4 C11.6 9 13 10.4 18 11 C13 11.6 11.6 13 11 18 C10.4 13 9 11.6 4 11 C9 10.4 10.4 9 11 4 Z M18.5 16 V21 M16 18.5 H21',
  cup: 'M5 9 H16 V14 A5 5 0 0 1 11 19 H10 A5 5 0 0 1 5 14 Z M16 10.5 H18 A2.5 2.5 0 0 1 18 15.5 H15.8 M8.5 3.5 V6 M12.5 3.5 V6',
  screen: 'M4 5 H20 V17 H4 Z M8.5 20.5 H15.5 M10.5 8.5 L14.5 11 L10.5 13.5 Z',
  note: 'M9 18 V6 L19 4 V16 M9 18 A2.5 2.5 0 1 1 4 18 A2.5 2.5 0 1 1 9 18 M19 16 A2.5 2.5 0 1 1 14 16 A2.5 2.5 0 1 1 19 16 M9 10 L19 8',
  vol: 'M4 9.500 H7.500 L12 5.500 V18.500 L7.500 14.500 H4 Z M15 9 A4.200 4.200 0 0 1 15 15 M17.500 6.500 A7.800 7.800 0 0 1 17.500 17.500',
  mute: 'M4 9.500 H7.500 L12 5.500 V18.500 L7.500 14.500 H4 Z M15.500 9.500 L20.500 14.500 M20.500 9.500 L15.500 14.500',
  link: 'M10 5 H5 V19 H19 V14 M13 4.500 H19.500 V11 M19 5 L11 13',
  talk: 'M4 5 H20 V16 H12 L7.500 20 V16 H4 Z M8 9 H16 M8 12 H13',
  dot: 'M12 8 A4 4 0 1 1 11.990 8 Z',
  plus: 'M12 5 V19 M5 12 H19',
  folder: 'M4 6 H10 L12 8.500 H20 V19 H4 Z',
  chart: 'M5 20 V12 M12 20 V5 M19 20 V9',
  grid: 'M4 4 H20 V20 H4 Z M4 12 H20 M12 4 V20',
  undo: 'M9 5 L4.500 9.500 L9 14 M5 9.500 H14 A5 5 0 0 1 14 19.500 H9',
  key: 'M3 6 H21 V18 H3 Z M7 10 H7.100 M11 10 H11.100 M15 10 H15.100 M8 14 H16',
  mic: 'M12 3.500 A3 3 0 0 1 15 6.500 V11 A3 3 0 0 1 9 11 V6.500 A3 3 0 0 1 12 3.500 Z M6 11 A6 6 0 0 0 18 11 M12 17 V20.500',
  case: 'M5 8 H19 A1.500 1.500 0 0 1 20.500 9.500 V18 A1.500 1.500 0 0 1 19 19.500 H5 A1.500 1.500 0 0 1 3.500 18 V9.500 A1.500 1.500 0 0 1 5 8 Z M9 8 V5 H15 V8 M3.500 13 H20.500',
  save: 'M12 4 V15 M7.500 10.500 L12 15 L16.500 10.500 M5 19.500 H19',
};

/** SVG markup of an icon from ICON. */
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;

/**
 * The app logo: two lines that meet at one station, or a little person on the way. The tile and the colours are in app.css
 * (.logo, .mark); icons/icon.svg is the same drawing for the home screen of a phone.
 */
const LOGO =
  '<svg class="logo mark" viewBox="-16 -16 128 128" aria-hidden="true"><path class="m1" d="M22 86C22 66 48 70 48 50"/><path class="m2" d="M74 86C74 66 48 70 48 50M48 54V44"/><circle class="m3" cx="48" cy="20" r="10"/></svg>';

/** Small badge with the short name of a course. */
const badge = (c) => `<span class="badge" data-c="${c}">${COURSES[c].badge}</span>`;

/** Progress bar: a of n. A tiny value still shows a visible piece. */
const bar = (a, n) => `<span class="bar"><i style="width:${n ? Math.max(a ? 4 : 0, (a / n) * 100) : 0}%"></i></span>`;

// One list row: icon or badge, title, small text, arrow
const row = (o) =>
  `<${o.href ? `a href="${esc(o.href)}" target="_blank" rel="noopener"` : 'button'} class="row" ${o.act || ''}>${o.icon ? ic(o.icon, o.on ? 'on' : '') : o.c ? badge(o.c) : ''}<span class="sp"><b>${o.n}</b>${o.s ? `<small>${o.s}</small>` : ''}</span>${ic('next', 'go')}</${o.href ? 'a' : 'button'}>`;

// one line of a plain list: icon or badge, title, small text, a number at the end
const li2 = (o) =>
  `<button class="li" ${o.act || ''}>${o.icon ? `<span class="lw">${ic(o.icon)}</span>` : badge(o.c)}<span class="sp"><b>${o.n}</b>${o.s ? `<small>${o.s}</small>` : ''}</span>${o.x || ''}${o.v !== undefined ? `<span class="v">${o.v}</span>` : ''}${ic('next', 'go')}</button>`;

/** Segmented switch. attr is the data attribute that carries the value, on is the selected value. */
const seg = (attr, opts, on, label) =>
  `<div class="seg" role="group" aria-label="${esc(label)}">${opts.map(([v, l]) => `<button ${attr}="${v}" aria-pressed="${String(v) === String(on)}">${l}</button>`).join('')}</div>`;

/** Table in a wrapper that scrolls sideways on narrow screens (watched by seeTw in js/app/events.js). */
const table = (h, r, cls = '') =>
  `<div class="tw"><table class="${cls || (h.length < 4 ? 'fit' : '')}"><thead><tr>${h.map((x) => `<th>${fmt(T(x))}</th>`).join('')}</tr></thead><tbody>${r.map((y) => `<tr>${y.map((x) => `<td>${fmt(T(x))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/** Queue of short messages, shown one after another. */
let toasts = [],
  toastOn = 0;

/** Shows a short message at the edge of the screen. act runs when it is tapped. */
function toast(text, icon = 'ok', act) {
  toasts.push([text, icon, act]);
  if (!toastOn) nextToast();
}

// Achievement notes wait until the exercise is over
const busyNow = () => (run && !run.over) || (C && view === 'words' && !cardsOver()) || (view === 'phrases' && phBusy());

/** Shows the next message that is allowed to appear now. */
function nextToast() {
  const i = toasts.findIndex((x) => x[1] !== 'cup2' || !busyNow()),
    x = i < 0 ? 0 : toasts.splice(i, 1)[0],
    el = $('toast');
  if (!x) {
    toastOn = 0;
    return;
  }
  toastOn = 1;
  el.innerHTML = `<button>${ic(x[1])}<span>${esc(x[0])}</span></button>`;
  el.firstChild.onclick = () => {
    el.className = '';
    x[2] && x[2]();
  };
  el.className = x[1] === 'cup2' ? 'on ach' : 'on';
  setTimeout(() => {
    el.className = '';
    setTimeout(nextToast, 300);
  }, 3200);
}
