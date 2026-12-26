/** Transitions between tabs and neighbouring pages. */

// a view slides in only the first time it is opened, later it just fades in; questions do neither
let now = {},
  shown = '',
  noFade = 0,
  task = 0,
  turn = 0;

/** Screens that have been opened before. */
const met = new Set();

// tab switchers: the marker slides from the old choice to the new one, and what the tab shows comes in from that side
const picks = (R) =>
  [...R.querySelectorAll('.seg,.modes')].map((s) => {
    const l = [...s.children],
      i = l.findIndex((b) => b.getAttribute('aria-pressed') === 'true'),
      b = l[i];
    return { s, b, i, n: l.length, x: b ? b.offsetLeft : 0, w: b ? b.offsetWidth : 0 };
  });

/** Moves the marker of tab switchers in R. was: result of picks() before redrawing. */
function glide(R, was, old) {
  let turned = 0;
  picks(R).forEach((p, k) => {
    const o = was[k];
    if (!o || !o.b || !p.b || o.n !== p.n || o.i === p.i) return;
    if (p.s.matches('.seg')) {
      p.b.style.setProperty('--dx', o.x - p.x + 'px');
      p.b.style.setProperty('--sx', o.w / p.w);
      p.b.classList.add('glide');
    }
    if (p.b.dataset.go || p.b.dataset.rm) {
      let e = p.s;
      while (e.parentElement !== R) e = e.parentElement;
      if (old && !turned && p.w) {
        turned = 1;
        slide(R, old, p.i > o.i ? 1 : -1, [...R.children].indexOf(e) + 1);
      } else {
        R.style.setProperty('--from', p.i > o.i ? '1rem' : '-1rem');
        R.classList.add('tab');
      }
    }
  });
  return turned;
}

// Neighbouring pages: the old one leaves to one side while the new one comes in from the other, edge to edge. n: how many first
// blocks (title, tab switcher) stay where they are. The old page is the real one, moved to a layer of its own under the bars.
let past = null;

/** Takes the content of the page out, so that it can leave as a layer of its own. */
const lift = (M) => {
  const b = M.getBoundingClientRect(),
    el = M.cloneNode(false);
  el.removeAttribute('id');
  el.classList.remove('in', 'tab', 'swap', 'ask');
  el.append(...M.childNodes);
  return { b, el };
};

/** Slides the old page out and the new one in. d: 1 from the right, -1 from the left. */
function slide(M, { b, el }, d, n = 0) {
  past?.();
  const L = document.createElement('div'),
    k = { duration: 460, easing: 'cubic-bezier(.35,.1,.15,1)', fill: 'both' },
    w = b.width;
  L.className = 'past';
  L.inert = true;
  L.setAttribute('aria-hidden', 'true');
  L.style.cssText = `left:${b.left}px;width:${w}px`;
  el.style.cssText += `;position:absolute;left:0;top:${b.top}px;width:${w}px;min-height:0`;
  [...el.children].slice(0, n).forEach((e) => (e.style.visibility = 'hidden'));
  L.append(el);
  const a = [...M.children]
      .slice(n)
      .map((e) => e.animate([{ transform: `translateX(${d * w}px)` }, { transform: 'none' }], k)),
    o = el.animate([{ transform: 'none' }, { transform: `translateX(${-d * w}px)` }], k);
  M.classList.add('slide');
  past = () => {
    past = null;
    clearTimeout(T);
    a.forEach((x) => x.cancel());
    o.cancel();
    L.remove();
    M.classList.remove('slide');
  };
  const T = setTimeout(() => past?.(), k.duration + 20);
  queueMicrotask(() => document.body.append(L));
}
