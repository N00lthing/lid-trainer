/**
 * Start of the app: two tracks meet and become the logo, then the logo travels to its place on the first screen.
 * It is drawn on the cover that index.html shows while the app loads; the motion of the drawing is in app.css (#launch).
 */

/** How long the finished logo stays before it leaves, and how long its way takes, in ms. */
const LAUNCH_REST = 350,
  LAUNCH_WAY = 800;

/** The logo and the name on the screen behind the cover: first settings, side menu, or top bar on phones. */
const launchPlace = () =>
  [
    ['.pick .logo', '.pick .lname b'],
    ['.brand .logo', '.brand b'],
    ['.top .logo', '#ttl'],
  ]
    .map((p) => p.map((x) => document.querySelector(x)))
    .find((p) => p.every((x) => x?.getBoundingClientRect().width));

/** Plays the animation. A tap skips to the way back to the app. */
function launch() {
  $('launch')?.remove();
  const e = document.createElement('div');
  e.id = 'launch';
  e.setAttribute('aria-hidden', 'true');
  e.innerHTML =
    '<i></i><svg class="mark" viewBox="-16 -16 128 128"><path class="m1 ln-d" pathLength="1" d="M22 86C22 66 48 70 48 50"/><path class="m2 ln-d" pathLength="1" d="M74 86C74 66 48 70 48 50"/><path class="m2 ln-d neck" pathLength="1" d="M48 52V44"/><circle class="m3" cx="48" cy="20" r="10"/></svg><p><b>Integration App</b></p>';
  document.body.prepend(e);
  const [cover, mark, word] = [e.children[0], e.children[1], e.querySelector('b')];
  let left = 0;

  const leave = () => {
    if (left++) return;
    e.getAnimations({ subtree: true }).forEach((a) => a.finish());
    e.style.pointerEvents = 'none';
    // the places are measured before the first screen starts to rise
    const m = $('main');
    m.classList.remove('in');
    const place = launchPlace() || [],
      way = [mark, word].map((x, i) => {
        const to = place[i]?.getBoundingClientRect(),
          from = x.getBoundingClientRect();
        return to
          ? {
              transform: `translate(${to.left - from.left}px,${to.top + to.height / 2 - from.top - from.height / 2}px) scale(${i ? parseFloat(getComputedStyle(place[1]).fontSize) / parseFloat(getComputedStyle(word).fontSize) : to.width / from.width})`,
            }
          : { opacity: 0 };
      });
    // the screen shows up on the second half of the way, so that the logo does not fly over texts
    setTimeout(() => m.classList.add('in'), LAUNCH_WAY * 0.45);
    place.forEach((x) => (x.style.visibility = 'hidden'));
    cover.animate(
      { opacity: [1, 0] },
      { delay: LAUNCH_WAY * 0.45, duration: LAUNCH_WAY * 0.55, easing: 'ease-out', fill: 'both' },
    );
    const done = () => {
      place.forEach((x) => (x.style.visibility = ''));
      e.remove();
    };
    Promise.all(
      [mark, word].map(
        (x, i) =>
          x.animate(way[i], { duration: LAUNCH_WAY, easing: 'cubic-bezier(.45,.05,.2,1)', fill: 'forwards' }).finished,
      ),
    ).then(done, done);
  };
  e.lastChild.addEventListener('animationend', () => setTimeout(leave, LAUNCH_REST));
  e.addEventListener('click', leave);
}

// Only when the app really starts: not after a reload for an update, not for a link to a certain page or a shared text
if ($('launch')) {
  const first = !sessionStorage.getItem('launched') && view === 'home' && !arg && !location.search;
  sessionStorage.setItem('launched', '1');
  if (first && !calm()) launch();
  else $('launch').remove();
}
