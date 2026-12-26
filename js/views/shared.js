/**
 * Base of all screens. A screen is a function in VIEW that takes the part of the address after the slash and returns
 * {h: html, tab: active tab, c: course colour, back: address of the back button, title, quiz: hides the top bar, setup: hides all menus, after(): runs once shown}.
 */

/** Registry of screens: the address #name/argument calls VIEW.name(argument). */
const VIEW = {};

/** German name of a topic and its translation. */
const nameOf = (k, x) => B[k].topics[x].n,
  trOf = (k, x) => B[k].topics[x].tr;

/** Small translation under a German name. */
const note = (tr, cl = '') => (tr ? `<span class="note ${cl}">${esc(tr)}</span>` : '');

/** Small translation under the name of a theory chapter. */
const chapNote = (x) => noteTo(x.n[2], /[а-яіїєґ]/i.test(x.n[0]) || P.lang === 'en' ? T(x.n) : T(x.sub));

/** The course the home screen talks about: the last one used, or the first unfinished one. */
const curCourse = () => {
  const a = SH();
  return a.includes(P.c) && cur(P.c + 'a') ? P.c : a.find((c) => cur(c + 'a')) || (a.includes(P.c) ? P.c : a[0]);
};

/** Card with the fact of the day. "Next" moves P.fact. */
const fact = () => {
  const f = FACTS[(P.fact + Math.floor(daysAgo(0) / DAY)) % FACTS.length];
  return `<section class="card fact"><p class="r"><span class="r sp">${ic('spark')}<b class="sm">${t('Цікаві факти та поради')}</b></span><small>${t(f[0])}</small></p><h3>${t(f[1])}</h3><p class="mute sm">${t(f[2])}</p><p class="r wrap"><button class="mini" data-act="fact">${t('Ще одна')}</button>${f[3] ? `<a class="sm" href="${f[3]}" ${f[3][0] === '#' ? '' : 'target="_blank" rel="noopener"'}>${t('Дізнатися більше')}</a>` : ''}</p></section>`;
};

/** The streak in words, in the current language. */
const streakText = () => {
  const n = streak();
  return n < 2
    ? t(P.days[dkey()] ? 'Перший день є!' : 'Почни сьогодні')
    : P.lang === 'en'
      ? `${n} days in a row`
      : P.lang === 'de'
        ? `${n} Tage in Folge`
        : pl(n, 'day') + ' поспіль';
};

// DeepL blocks calls from a static site, so point to its own extension or phone app
const deepl = () => {
  const u = navigator.userAgent,
    app = /Android/.test(u) ? 'android' : /iPhone|iPad|iPod/.test(u) ? 'ios' : '';
  return row({
    icon: 'book',
    href:
      'https://www.deepl.com/en/' + (app ? app + '-app' : /Firefox/.test(u) ? 'firefox-extension' : 'chrome-extension'),
    n: t(app ? 'Застосунок DeepL' : 'Розширення DeepL'),
    s: t(
      app
        ? 'Безкоштовний. Скопіюй німецький текст і встав його в DeepL.'
        : 'Безкоштовне. Виділи німецький текст і натисни значок DeepL.',
    ),
  });
};

/** Streak badge. */
const pill = () => `<span class="pill">${ic('fire')}${streakText()}</span>`;

/** Activity chart of the last seven days. */
function week() {
  const loc = LANGS.find((l) => l[0] === P.lang)[2],
    d = [6, 5, 4, 3, 2, 1, 0].map((i) => P.days[dkey(daysAgo(i))] || 0),
    m = Math.max(...d, 1);
  return `<section class="blk weekc" data-act="achievements"><p class="r wrap"><b class="h2 sp">${t('Твій тиждень')}</b>${pill()}</p><div class="week">${d.map((n, j) => `<div${j === 6 ? ' class="td"' : ''}><small>${n || ''}</small><i style="height:${(n / m) * 100}%"></i><span>${j < 6 ? new Date(daysAgo(6 - j)).toLocaleDateString(loc, { weekday: 'short' }) : t('сьог.')}</span></div>`).join('')}</div></section>`;
}

/** How many tasks the next round of a topic will have, at most 10. */
const left = (k, x) => {
  const i = info(k, x);
  return Math.min(10, i.done ? i.n : i.n - i.ok);
};

/** Rough duration: half a minute per task. */
const mins = (n) => pl(Math.max(1, Math.round(n * 0.5)), 'min');
