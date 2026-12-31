/** Theory chapters, the comparison with the learner's own language, and the exam preparation pages. */

/** List of example sentences with translations. */
const exs = (a) =>
  `<ul class="exs">${a.map(([d, u]) => `<li><b lang="de">${fmt(d).replace(/<\/?b>/g, '')}</b>${u ? `<span>${esc(u)}</span>` : ''}</li>`).join('')}</ul>`;

/** Renderers for the block types of the lesson data; the types are described in data/theory/theory-b1a.js. */
const BL = {
  p: (x) => `<p>${fmt(T(x))}</p>`,
  f: (x) => `<p class="fml" lang="de">${fmt(T(x))}</p>`,
  ul: (x) => `<ul>${x.map((y) => `<li>${fmt(T(y))}</li>`).join('')}</ul>`,
  tip: (x) => `<div class="tip"><b>${t('Запамʼятай')}</b><p>${fmt(T(x))}</p></div>`,
  warn: (x) => `<div class="tip bad"><b>${t('Типова помилка')}</b><p>${fmt(T(x))}</p></div>`,
  tbl: (x) => table(x.h, x.r),
  say: (x) =>
    `<ul class="exs say">${x.map(([d, u, e]) => `<li class="r"><span class="sp"><b lang="de">${esc(d)}</b>${P.lang === 'de' ? '' : `<span>${esc(P.lang === 'en' ? e : u)}</span>`}</span>${sayText(d)}</li>`).join('')}</ul>`,
  verbs: (x, c) =>
    verbTable(VERBS.filter((v) => lvl(c, v))) +
    `<p class="mute sm">${t('Кольором: зміна в корені. Жирним: Perfekt із sein.')}</p>`,
  ex: (x) => exs(x.map((y) => [y[0], P.lang === 'de' ? '' : P.lang === 'en' ? y[2] : y[1]])),
};

/** HTML of a chapter: every heading starts a new card. */
function chapterBody(c, x) {
  let h = '',
    open = 0;
  for (const [k, y] of x.b) {
    if (k === 'h') {
      h += (open ? '</section>' : '') + `<section class="card"><h2>${fmt(T(y))}</h2>`;
      open = 1;
    } else {
      if (!open) {
        h += '<section class="card">';
        open = 1;
      }
      h += BL[k] ? BL[k](y, c) : '';
    }
  }
  return h + (open ? '</section>' : '');
}

// how the topic compares with the learner's own language and with English
/** Theory chapters and word sets whose comparison is filed under the id of another topic. */
const LOGIC_OF = {
  perfekt: ['perf'],
  praet: ['prat'],
  satz: ['neben'],
  passiv: ['pass'],
  passiv2: ['pass2'],
  vprep: ['refl', 'vprep'],
};

/** Labels for the three kinds of comparison. */
const LOGIC_V = { same: 'Логіка та сама', part: 'Схоже, але є різниця', diff: 'Логіка інша' };

/** Comparison of one topic. */
function logicHtml(x) {
  const l = logicOf(x);
  if (!l) return '';
  const say = (k, s) => (s ? `<span><i>${t(k)}:</i> ${esc(s)}</span>` : '');
  return `<p><b class="lgv ${l.v}">${t(LOGIC_V[l.v])}</b></p><p>${fmt(T(l.t))}</p><ul class="exs">${l.ex.map(([d, u, e]) => `<li><b lang="de">${esc(d)}</b>${P.lang === 'ua' ? say('Українською', u) : ''}${say('Англійською', e)}</li>`).join('')}</ul>`;
}

/** Card with the comparisons of several topics, or '' when there are none. */
const logicCard = (ids) => {
  const h = ids.map(logicHtml).filter(Boolean);
  return h.length ? `<section class="card logic"><h2>${t('З логіки нашої мови')}</h2>${h.join('<hr>')}</section>` : '';
};

/** A chapter: #theory/<course>/<chapter>. It counts as read when its end has been on the screen. */
VIEW.theory = (a) => {
  const [c, id] = a.split('/'),
    x = TH[c] && chapter(c, id);
  if (!x) return VIEW.a1('theory');
  const L = CHAPTERS[c].flat(),
    nx = L[L.indexOf(id) + 1],
    g = x.go.filter((y) => B[c + 'a'].topics[y]);
  return {
    tab: c,
    c,
    back: c + '/theory',
    title: t('Теорія {0}', COURSES[c].badge),
    h: `<article class="art"><h1 lang="de">${esc(DE(x.n))}</h1><p class="mute">${note(noteTo(DE(x.n), T(x.n)))}${esc(T(x.sub))}</p>${c === 'lid' ? '' : logicCard(LOGIC_OF[id] || [id])}${chapterBody(c, x)}<div id="end"></div>${c === 'job' ? `<button class="btn line wide" data-go="interview" data-a="${ASKED.findIndex((y) => y.x === id)}">${t('Відповісти вголос')}</button>` : ''}${g.map((y, i) => `<button class="btn wide" data-act="topic" data-k="${c}a" data-t="${y}">${g.length > 1 ? t('Тренувати: {0}', esc(nameOf(c + 'a', y))) : t('Тренувати цю тему')}</button>`).join('')}${nx ? `<button class="btn line wide" data-go="theory" data-a="${c}/${nx}">${t('Далі: {0}', esc(DE(chapter(c, nx).n).split(':')[0]))}</button>` : ''}</article>`,
    after() {
      const o = new IntersectionObserver((e) => {
        if (e.some((y) => y.isIntersecting)) {
          o.disconnect();
          if (!P.read[c + '-' + id]) {
            P.read[c + '-' + id] = 1;
            save();
          }
        }
      });
      o.observe($('end'));
    },
  };
};

/** Exam preparation: #prep/<course>/<page>. */
VIEW.prep = (a) => {
  const [c, id] = a.split('/'),
    L = PREP[c],
    x = L && L.find((y) => y.id === id);
  if (!x) return VIEW[L ? c : 'a1']('prep');
  const ex = c !== 'lid' && (id === 'write' || id === 'speak'),
    N = (n) => (ex ? DE(n) : T(n)),
    S = (n) => (ex && Array.isArray(n) ? note(noteTo(n[2], T(n))) : ''); /* parts of the exam keep their German names */
  const nx = L[L.indexOf(x) + 1],
    bl = (b) => b.map(([k, y]) => BL[k](y, c)).join('');
  return {
    tab: c,
    c,
    back: c + '/prep',
    title: t(c === 'job' ? 'Підготовка до співбесіди' : 'Підготовка до іспиту'),
    h: `<article class="art"><h1 lang="${ex ? 'de' : ''}">${N(x.n)}</h1><p class="mute">${S(x.n)}${T(x.s)}</p>${x.b.length ? `<section class="card">${bl(x.b)}</section>` : ''}<div class="rows">${x.i.map((y) => `<details class="acc" name="prep"><summary><span class="sp"><b>${N(y.n)}</b><small>${S(y.n)}${T(y.s)}</small></span></summary><div class="fold">${bl(y.b)}</div></details>`).join('')}</div>${x.l ? `<h2>${t(c === 'job' ? 'Додатково' : 'Офіційні матеріали')}</h2><div class="rows">${x.l.map((y) => row({ icon: 'book', n: T(y[0]), s: T(y[1]), href: y[2] })).join('')}</div>` : ''}${nx ? `<button class="btn line wide" data-go="prep" data-a="${c}/${nx.id}">${t('Далі: {0}', T(nx.n).split(':')[0])}</button>` : ''}</article>`,
  };
};
