/**
 * Small animations that answer the finger: switches, held buttons, menu marker, progress bar.
 * All of them are optional and are left out when the system asks for less motion (see calm()).
 */

const EASE = 'cubic-bezier(.3,.35,.15,1)';

// a switch: the knob stretches on its way
/** Finds a switch again after the page has been redrawn. */
const swOf = (d, c) =>
  [...document.querySelectorAll(`.sw[data-act="${d}"]`)].find((e) => (e.dataset.c || '') === c && !e.closest('.past'));
addEventListener(
  'click',
  (e) => {
    const b = e.target.closest?.('.sw');
    if (!b || calm()) return;
    const was = b.getAttribute('aria-checked'),
      a = b.dataset.act,
      c = b.dataset.c || '';
    let n = 20;
    // the page may be drawn anew before the switch shows its new state, so wait for it
    const look = () => {
      const s = swOf(a, c);
      if (s && s.getAttribute('aria-checked') !== was) {
        const on = was !== 'true',
          k = (x, w) => ({ transform: `translateX(${x}rem)`, width: w + 'rem' }),
          l = [k(0, 1.5), k(0.15, 2.25), k(1.25, 1.5)];
        s.firstElementChild.animate(
          on ? [l[0], { ...l[1], offset: 0.4 }, l[2]] : [l[2], { ...k(0.35, 2.25), offset: 0.4 }, l[0]],
          { duration: 440, easing: 'cubic-bezier(.4,.1,.2,1)' },
        );
      } else if (n--) requestAnimationFrame(look);
    };
    requestAnimationFrame(look);
  },
  true,
);

// what cannot be undone is held down until the button is full
const HOLD = 1100;

/** The button being held down and its timer. */
let held = null;

/** Cancels holding. */
const drop = () => {
  if (!held) return;
  clearTimeout(held.t);
  held.b.classList.remove('on');
  held = null;
};
addEventListener('pointerdown', (e) => {
  const b = e.target.closest?.('.hold');
  if (!b || e.button) return;
  drop();
  b.classList.add('on');
  held = {
    b,
    t: setTimeout(() => {
      const d = b.dataset;
      drop();
      b.disabled = true;
      navigator.vibrate?.(20);
      ACT[d.act](d, b);
    }, HOLD),
  };
});
for (const k of ['pointerup', 'pointercancel', 'blur']) addEventListener(k, drop);
addEventListener('pointermove', (e) => {
  if (held) {
    const r = held.b.getBoundingClientRect();
    if (e.clientX < r.left - 12 || e.clientX > r.right + 12 || e.clientY < r.top - 12 || e.clientY > r.bottom + 12)
      drop();
  }
});
addEventListener('contextmenu', (e) => {
  if (e.target.closest?.('.hold')) e.preventDefault();
});

// a short tap does nothing but show that the button wants to be held; the keyboard and screen readers confirm at once
addEventListener(
  'click',
  (e) => {
    const b = e.target.closest?.('.hold');
    if (!b || !e.detail) return;
    e.stopPropagation();
    if (!calm() && !b.disabled)
      b.animate(
        [
          { transform: 'none' },
          { transform: 'translateX(-.3rem)' },
          { transform: 'translateX(.25rem)' },
          { transform: 'none' },
        ],
        { duration: 320, easing: 'ease-out' },
      );
  },
  true,
);

// the main button leans a little towards the mouse
let mag = null;

/** Puts the leaning button back. */
const magOff = () => {
  if (mag) mag.style.translate = '';
  mag = null;
};
if (matchMedia('(hover:hover) and (pointer:fine)').matches)
  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      const b = e.target.closest?.('.trip .btn,.now .btn,[data-act=wStart],[data-act=wAddCore],.sum~.ends .btn');
      if (b !== mag) magOff();
      if (!b || calm()) return;
      mag = b;
      b.classList.add('mag');
      const r = b.getBoundingClientRect(),
        [tx = 0, ty = 0] = (b.style.translate || '0').split(' ').map(parseFloat),
        lim = (v, m) => Math.max(-m, Math.min(m, v));
      b.style.translate = `${lim((e.clientX - r.left + tx - r.width / 2) * 0.08, 8)}px ${lim((e.clientY - r.top + ty - r.height / 2) * 0.18, 5)}px`;
    },
    { passive: true },
  );

// the pill of the menu slides to the new place
/** Place of the marker in a menu. */
const pillAt = (id) => {
  const b = $(id).querySelector('[aria-current]');
  return b && b.offsetWidth ? { x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth } : null;
};

/** Moves the marker from its old place (o) to the current entry. */
function pillGo(id, o) {
  const n = pillAt(id);
  if (!o || !n || calm() || (o.x === n.x && o.y === n.y && o.w === n.w)) return;
  $(id)
    .querySelector('[aria-current]')
    .animate([{ transform: `translate(${o.x - n.x}px,${o.y - n.y}px) scaleX(${o.w / n.w})` }, { transform: 'none' }], {
      duration: 460,
      easing: EASE,
      pseudoElement: '::before',
    });
}

// one thing turns into another while the screen changes
// The pressed button becomes the progress bar of the round, the magnifier becomes the search field. link(a,b): the old and the new element.
let pressed = null;
addEventListener(
  'click',
  (e) => {
    const b = e.target.closest?.('.btn');
    pressed = b ? { b, t: Date.now() } : null;
  },
  true,
);

/** The button pressed within the last 0.9 s, if it is still on the page. */
const justPressed = () => (pressed && Date.now() - pressed.t < 900 && pressed.b.isConnected ? pressed.b : null);

/** Lets element a turn into element b() during a screen change. run starts the change. */
function linked(name, a, b, run) {
  if (!a || !a.offsetWidth || calm()) {
    run((f) => f());
    return;
  }
  a.style.viewTransitionName = name;
  let n = null;
  run(
    (f) => {
      a.style.viewTransitionName = '';
      f();
      n = b();
      if (n) n.style.viewTransitionName = name;
    },
    () => {
      a.style.viewTransitionName = '';
      if (n) n.style.viewTransitionName = '';
    },
  );
}

// a picture that is still on its way: a soft shine, then it comes into focus
new MutationObserver((l) => {
  for (const m of l)
    for (const n of m.addedNodes)
      if (n.nodeType === 1)
        for (const i of n.querySelectorAll('.clip img'))
          if (!i.complete)
            setTimeout(() => {
              if (!i.complete) i.classList.add('wait');
            }, 70);
}).observe(document.body, { childList: true, subtree: true });
addEventListener(
  'load',
  (e) => {
    const i = e.target;
    if (!i.classList?.contains('wait')) return;
    i.classList.remove('wait');
    if (!calm())
      i.animate(
        [
          { filter: 'blur(14px)', opacity: 0.3 },
          { filter: 'blur(0)', opacity: 1 },
        ],
        { duration: 480, easing: 'ease-out' },
      );
  },
  true,
);

// a word goes to the cards: the round button fills up like a glass
function pour(li) {
  const b = li?.querySelector('[data-act=wToggle]');
  if (b && !calm()) {
    b.classList.add('wet');
    setTimeout(() => b.classList.remove('wet'), 1000);
  }
}
