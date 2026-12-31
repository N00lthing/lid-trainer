/** Frame around the screens: windows, theme, menus. */

/** view: name of the open screen. arg: the rest of its address. */
let view = 'home',
  arg = '';

/** The one <dialog> used for all windows. */
const D = $('dlg');

/** Opens a window with this HTML, or replaces the content of the open one. */
function ask(h, cls = '') {
  const was = D.open ? picks(D) : [];
  D.className = cls + (D.open ? ' new' : '');
  D.innerHTML = h;
  glide(D, was);
  D.dataset.c = run?.c || P.c;
  if (!D.open) D.showModal();
}

/** Is the dark theme on, chosen or taken from the system? */
const isDark = () => P.mode === 'dark' || (P.mode === 'auto' && matchMedia('(prefers-color-scheme:dark)').matches);

// Android paints the strip under an installed app in the manifest's theme_color, which cannot depend on the theme. So the app
// links the manifest of the chosen theme (same id, still the same app); on "auto" there is no colour and the phone's own theme decides.
const MAN = document.querySelector('link[rel=manifest]'),
  MAN0 = MAN?.getAttribute('href');

/** Applies theme and interface size. */
function theme() {
  const d = isDark(),
    mf = MAN0 && (['light', 'dark'].includes(P.mode) ? MAN0.replace('manifest.', `manifest-${P.mode}.`) : MAN0);
  if (mf && MAN.getAttribute('href') !== mf) MAN.setAttribute('href', mf);
  document.documentElement.style.setProperty('--z', P.z || 1);
  document.documentElement.dataset.theme = d ? 'dark' : 'light';
  document.querySelector('meta[name=theme-color]').content = d ? '#132b3a' : '#c3d6dc';
  $('themeBtn').innerHTML = ic(d ? 'sun' : 'moon');
  $('themeBtn').setAttribute('aria-label', t(d ? 'Світла тема' : 'Темна тема'));
}

// the level the menu shows right now
const levelNow = () => {
  const L = SH();
  return COURSES[view] && view !== 'w' ? view : L.includes(P.c) ? P.c : L[0];
};

/** Draws the top bar and the menus for a screen. */
function shell(v) {
  const n = due().length,
    k = cardsDue(),
    L = SH(),
    pc = levelNow(),
    up = { theory: 'theory', prep: 'prep', step: 'practice', answers: 'theory' }[view],
    part = up || (COURSES[view] ? PART[view] : ''),
    at = up ? pc : view;
  // phones: home, the levels, words, mistakes. Large screens: the level is chosen above, its parts are in the menu
  const T1 = (go, i, s, l, o = {}) =>
      `<button data-go="${go}" ${o.a ? `data-a="${o.a}"` : ''} class="${o.cl || ''}" ${(o.a ? at === go && part === o.a : v.tab === go && !['tools', 'achievements', 'settings', 'about', 'find'].includes(view)) ? 'aria-current="page"' : ''}>${i}<span class="sh">${s}</span><span class="lg">${l}</span>${o.n ? `<i class="n">${o.n > 99 ? '99+' : o.n}</i>` : ''}</button>`,
    part1 = (a, i, l) => T1(pc, ic(i), '', t(l), { a, cl: 'do' }),
    pills = ['tabs', 'extra'].map((x) => [x, pillAt(x)]);
  $('tabs').innerHTML =
    `<p class="glab">${t('Навчання')}</p>` +
    T1('home', ic('home'), t('Головна'), t('Головна')) +
    part1('practice', 'route', 'Маршрут') +
    part1('theory', 'book', 'Теорія') +
    L.map((c) => T1(c, badge(c), t(COURSES[c].tab), '', { cl: 'mo' })).join('') +
    T1('words', ic('word'), t('Слова'), t('Слова'), { n: k }) +
    (phOn() ? T1('phrases', ic('talk'), '', t('Вирази'), { cl: 'do', n: phDue() }) : '') +
    T1('mistakes', ic('repeat'), t('Помилки'), t('Помилки'), { n }) +
    part1('prep', 'exam', 'Іспит') +
    (phOn() ? T1('job', ic('case'), '', t('Пошук роботи'), { cl: 'do' }) : '');
  $('tabs').style.setProperty('--n', L.length + 3);
  $('tabs').classList.toggle('many', L.length > 2);
  $('tabs').setAttribute('aria-label', t('Розділи'));
  $('extra').setAttribute('aria-label', t('Під рукою'));
  $('lvl').innerHTML =
    `${badge(pc)}<span class="sp"><b>${esc(COURSES[pc].name)}</b><small>${t('{0} з {1} тем', done(pc + 'a'), B[pc + 'a'].order.length)}</small></span>${ic('updown')}`;
  $('extra').innerHTML =
    `<p class="glab">${t('Під рукою')}</p>` +
    (pc === 'lid' ? '' : part1('ref', 'table', 'Довідник')) +
    [
      ['tools', 'link', 'Корисності'],
      ['achievements', 'cup2', 'Досягнення'],
      ['settings', 'set', 'Налаштування'],
    ]
      .map(
        ([k, i, l]) =>
          `<button data-go="${k}" ${view === k ? 'aria-current="page"' : ''}>${ic(i)}<span class="lg">${t(l)}</span></button>`,
      )
      .join('') +
    (standalone()
      ? ''
      : `<button data-act="install">${ic('phone')}<span class="lg">${t('Встановити як додаток')}</span></button>`);
  $('findBtn').style.visibility = view === 'find' ? 'hidden' : '';
  $('findBtn').innerHTML = ic('find') + `<span>${t('Знайди слово, тему або правило')}</span>`;
  $('findBtn').setAttribute('aria-label', t('Пошук'));
  $('lead').innerHTML = v.back
    ? `<button class="ico" data-act="back" aria-label="${t('Назад')}">${ic('back')}</button>`
    : `<button class="ico" data-act="menu" aria-label="${t('Меню')}">${ic('menu')}</button>`;
  pills.forEach((x) => pillGo(...x));
  $('ttl').textContent = v.title || 'Integration App';
  $('ttl').parentElement.classList.toggle('named', !v.title);
  document.title = (v.title ? v.title + ' · ' : '') + 'Integration App';
  document.documentElement.lang = LANGS.find((l) => l[0] === P.lang)[2];
  document.body.classList.toggle('quiz', !!v.quiz);
  document.body.classList.toggle('setup', !!v.setup);
  theme();
}
