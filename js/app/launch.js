/** Start of the app: a short animation of the logo on the cover that index.html shows while the app loads. */

const LAUNCH_PARTS = {
  way: '<i class="way"></i>',
  legs: '<path class="m1 leg ln-d" pathLength="1" d="M22 86C22 66 48 70 48 50"/><path class="m2 leg ln-d" pathLength="1" d="M74 86C74 66 48 70 48 50"/>',
  // the same lines from the hip down
  grown:
    '<path class="m1 ln-d" pathLength="1" d="M48 50C48 70 22 66 22 86"/><path class="m2 ln-d" pathLength="1" d="M48 50C48 70 74 66 74 86"/><path class="m2 ln-d neck" pathLength="1" d="M48 44V52"/>',
  head: '<circle class="m3" cx="48" cy="20" r="10"/>',
};

/** Variants: what is drawn on the cover. The motion is in app.css under the same names. */
const LAUNCH = {
  tracks: (p) =>
    `<svg class="mark" viewBox="-16 -16 128 128">${p.legs}<path class="m2 ln-d neck" pathLength="1" d="M48 52V44"/>${p.head}</svg>`,
  walk: (p) =>
    `${p.way}<svg class="mark" viewBox="0 0 96 96"><g class="body">${p.legs.replaceAll(' ln-d', '')}<path class="m2" d="M48 54V44"/>${p.head}</g></svg>`,
  station: (p) =>
    `${p.way}<svg class="mark" viewBox="0 0 96 96">${p.grown}<circle class="ring" cx="48" cy="20" r="10"/>${p.head}</svg>`,
};

/** The variant that is played. */
const LAUNCH_NAME = 'tracks';

/** Plays a variant and calls end when the app is visible again. A tap skips it. */
function launch(name, end) {
  $('launch')?.remove();
  const e = document.createElement('div');
  e.id = 'launch';
  e.className = name;
  e.setAttribute('aria-hidden', 'true');
  e.innerHTML = LAUNCH[name](LAUNCH_PARTS) + '<p>Integration App</p>';
  let gone = 0;
  const leave = () => {
    if (gone++) return;
    e.remove();
    end?.();
  };
  // the first screen rises while the cover opens; the drawing goes first, so that the two do not mix
  e.addEventListener('animationstart', (a) => {
    if (a.target !== e) return;
    if (name !== 'station')
      for (const c of e.children) c.animate({ opacity: [1, 0] }, { duration: 220, fill: 'forwards' });
    const m = $('main');
    m.classList.remove('in');
    void m.offsetWidth;
    m.classList.add('in');
  });
  e.addEventListener('animationend', (a) => a.target === e && leave());
  e.addEventListener('click', () => {
    e.animate({ opacity: [1, 0] }, { duration: 250, fill: 'forwards' }).finished.then(leave, leave);
  });
  document.body.prepend(e);
}

// Only when the app really starts: not after a reload for an update, not for a link to a certain page or a shared text
if ($('launch')) {
  const first = !sessionStorage.getItem('launched') && view === 'home' && !arg && !location.search;
  sessionStorage.setItem('launched', '1');
  if (first && !calm()) launch(LAUNCH_NAME);
  else $('launch').remove();
}
