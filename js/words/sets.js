/** Word trainer: main page with its tabs, thematic sets and folders. */

/** Tabs of the page: [address, label]. */
const WTABS = [
  ['learn', 'Картки'],
  ['sets', 'Добірки'],
  ['dict', 'Словник'],
  ['play', 'Вправи'],
];

/** The open tab. */
let wtab = 'learn';

/**
 * Sub-pages of the word trainer: #words/<name>/<argument> calls WV.name(argument). null falls back to the main page.
 */
const WV = {};

/** Entry point for all addresses under #words. */
VIEW.words = (a) => {
  const [p, ...r] = a.split('/'),
    x = r.join('/');
  if (p === 'lid') return catalogue();
  if (WV[p]) {
    const v = WV[p](x);
    if (v) return { tab: 'words', c: 'w', title: t('Слова'), ...v };
  }
  if (WTABS.some((y) => y[0] === p)) wtab = p;
  const n = Object.keys(W).filter((id) => !W[id].pack).length;
  return {
    tab: 'words',
    c: 'w',
    h: `<section class="hero"><h1>${t('Слова')}</h1><p class="sm">${t('{0} у словнику, {1} ти вже знаєш.', pl(n, 'word'), learned())}</p></section>${seg(
      'data-go="words" data-a',
      WTABS.map(([k, l]) => [k, t(l)]),
      wtab,
      t('Слова'),
    )}<div class="part">${{ learn: learnTab, sets: setsTab, dict: dictTab, play: playTab }[wtab]()}</div>`,
    after() {
      if (wtab === 'dict') dictList();
    },
  };
};

/** "Cards" tab: what is due, totals, options. */
function learnTab() {
  const { d, n, q } = queue(),
    D0 = deck(),
    c = { learn: 0, known: 0, done: 0 };
  for (const id in P.w)
    if (W[id]) {
      const s = status(id);
      c[s === 'new' ? 'learn' : s]++;
    }
  if (!Object.keys(P.w).some((id) => W[id]))
    return `<section class="card"><h2>${t('Збери перші картки')}</h2><p class="mute">${t('Обери свій рівень: візьмемо 20 слів. Або сам переглянь добірки й відбери тільки незнайоме.')}</p><div class="quick">${LEVELS_W.filter(
      (l, i) => wordsOn([0, 0, 1, 2][i]),
    )
      .map((l) => `<button class="btn" data-act="wQuick" data-l="${l}">${l}</button>`)
      .join(
        '',
      )}</div><button class="btn line wide" data-go="words" data-a="sets">${t('Переглянути добірки')}</button></section>${how()}`;
  const o = opt(),
    nx = D0.filter(inFilter)
      .map((id) => P.w[id])
      .filter((s) => s.d > Date.now())
      .map((s) => s.d)
      .sort((a, b) => a - b)[0],
    f = o.f && folder(o.f);
  return `<section class="card"><p class="r"><b class="h2 sp">${q.length ? t('На зараз: {0}', pl(q.length, 'card')) : t('На зараз усе повторено')}</b><button class="ico" data-act="wOpts" aria-label="${t('Налаштування карток')}">${ic('set')}</button></p>
 <p class="mute sm">${q.length ? t('Повторити: {0}. Нових: {1}.', Math.min(30, d.length), Math.min(n.length, o.n)) : nx ? t('Наступна картка {0}.', when(nx - Date.now())) : t('Додай нові слова з добірок.')}${f || o.l ? ' ' + t('Фільтр: {0}.', esc([f?.n, o.l].filter(Boolean).join(', '))) : ''}</p>
 ${q.length ? `<button class="btn wide" data-act="wStart">${t('Почати')}</button>` : `<button class="btn wide" data-act="wQuick" data-l="">${t('Додати ще 10 слів')}</button>`}</section>
 <div class="tri">${[
   ['learn', 'Вчу'],
   ['known', 'Знаю'],
   ['done', 'Вивчено'],
 ]
   .map(([k, l]) => `<button data-act="wStat" data-s="${k}"><b>${c[k]}</b><small>${t(l)}</small></button>`)
   .join('')}</div>
 ${row({ icon: 'chart', n: t('Статистика слів'), s: t('Рівні, повторення на тиждень, серія днів'), act: 'data-go="words" data-a="stats"' })}
 ${row({ icon: 'plus', n: t('Додати своє слово'), s: t('З перекладом, прикладом і картинкою'), act: 'data-act="wNew"' })}${how()}`;
}

/** Short explanation of the repetition system. */
const how = () =>
  `<details class="acc"><summary><span class="sp"><b>${t('Як це працює')}</b></span></summary><div class="fold"><ul><li>${t('Перевернув картку, чесно оцінив: свайп праворуч «Знаю», ліворуч «Ще вчу».')}</li><li>${t('Знаєш: слово повернеться за 90 секунд, 30 хвилин, 12 годин, 2 дні, 2 тижні, 2 місяці.')}</li><li>${t('Не знаєш: картка відходить на два кроки назад і повернеться ще сьогодні.')}</li><li>${t('Слово питаємо в обидва боки, а інколи лише на слух.')}</li><li>${t('Рівні A1, A2, B1 взято зі списків слів Goethe-Institut. Інші слова мають рівень своєї добірки.')}</li></ul></div></details>`;

/** [learned, total] of a list of words. */
const setPart = (l) => {
  const n = l.filter((id) => ['known', 'done'].includes(status(id))).length;
  return [n, l.length];
};

/** Tile of a set or folder with its progress. */
const setCard = (f, go, h, tr) => {
  const [a, b] = setPart(f.w);
  return `<button class="set" data-go="words" data-a="${go}">${h}${tr}<span class="grow"></span>${bar(a, b)}<small>${a} / ${b}</small></button>`;
};

/** "Sets" tab: level folders, own folders, packs, thematic sets. */
const setsTab =
  () => `<p class="stepn">${t('Основні слова за рівнями')}</p><p class="mute sm">${t('Рівень слів може бути іншим, ніж рівень курсу. Обери той, який зараз твій.')}</p><div class="sets core">${CORE.map(
    (f) => {
      const n = f.w.filter((id) => P.w[id]).length;
      return setCard(
        f,
        'folder/' + f.id,
        `<span class="r">${ic('folder')}<span class="sp"></span>${lv(f)}</span><b>${esc(f.n)}</b>`,
        `<small class="note">${n === f.w.length ? t('Усі в картках') : n ? t('У картках: {0}', n) : pl(f.w.length, 'word')}</small>`,
      );
    },
  ).join('')}</div>
 <div class="rows">${PACKS.map((f) => row({ icon: 'folder', n: esc(f.n), s: pl(f.w.length, 'word'), act: `data-go="words" data-a="folder/${f.id}"` })).join('')}</div><p class="stepn">${t('Мої папки')}</p><div class="rows">${P.wf.map((f) => row({ icon: 'folder', n: esc(f.n), s: pl(f.w.filter((id) => W[id]).length, 'word'), act: `data-go="words" data-a="folder/${esc(f.id)}"` })).join('')}${row({ icon: 'plus', n: t('Нова папка'), s: t('Збери слова до теми, уроку чи іспиту'), act: 'data-act="wFolder"' })}</div>
 ${ZONES_W.map((z, i) =>
   !wordsOn(i)
     ? ''
     : `<p class="stepn">${t(z.n)}</p><div class="sets">${B.wb.zones[i].t
         .map((id) => {
           const s = SETS[id];
           return setCard(s, 'set/' + id, `${pic(s.w[0], 'mid')}<b lang="de">${esc(s.n)}</b>`, note(s.tr));
         })
         .join('')}</div>`,
 ).join('')}`;

/** A thematic set. */
WV.set = (id) => {
  const s = has(SETS, id) && SETS[id];
  if (!s) return null;
  const y = B.wb.topics[id],
    [a, b] = setPart(s.w),
    fresh = s.w.filter((x) => !P.w[x]).length;
  const th = y.th.filter((z) => !z.tbl);
  return {
    back: 'words/sets',
    h: `<article class="art"><h1 lang="de">${esc(s.n)}</h1><p class="mute">${note(s.tr)}${esc(y.sub)}</p><section class="card"><p class="r"><b class="sp">${t('Знаєш {0} з {1}', a, b)}</b></p>${bar(a, b)}${fresh ? `<button class="btn wide" data-go="words" data-a="pick/${id}">${t('Відібрати незнайомі: {0}', fresh)}</button><button class="btn line wide" data-act="wAddSet" data-s="${id}">${t('Додати всі до карток')}</button>` : ''}<button class="btn line wide" data-act="wForms" data-s="${id}">${t('Вправи з цими словами')}</button></section>
 ${logicCard([id])}${th.length ? `<section class="card">${th.map((z) => (typeof z === 'string' ? `<p>${fmt(z)}</p>` : z.f ? `<p class="fml">${fmt(z.f)}</p>` : z.ul ? `<ul>${z.ul.map((q) => `<li>${fmt(q)}</li>`).join('')}</ul>` : '')).join('')}</section>` : ''}${wList(s.w)}</article>`,
  };
};

// a level folder: everything goes to the cards with one button, the list is split by theme
function coreView(f) {
  const [a, b] = setPart(f.w),
    fresh = f.w.filter((x) => !P.w[x]).length,
    out = f.w.filter((x) => P.w[x] && !P.w[x].n && !P.w[x].k).length,
    by = {};
  for (const x of f.w) (by[W[x].set] ??= []).push(x);
  // large themes first, themes with only a few words of this level together at the end
  const ks = Object.keys(by).sort((x, y) => by[y].length - by[x].length),
    big = ks.filter((s) => by[s].length > 3),
    rest = ks.filter((s) => by[s].length < 4).flatMap((s) => by[s]),
    part = (h, l) =>
      `<details class="acc"><summary><span class="sp">${h}</span><small class="mute">${l.length}</small></summary><div class="fold">${wList(l)}</div></details>`;
  return {
    back: 'words/sets',
    h: `<article class="art"><h1>${esc(f.n)}</h1><p class="mute">${t('Обери рівень за своїм словниковим запасом, а не за курсом. Нові слова приходитимуть порціями, по {0} за раз.', opt().n)}</p><section class="card"><p class="r"><b class="sp">${t('Знаєш {0} з {1}', a, b)}</b>${lv(f)}</p>${bar(a, b)}
 ${fresh ? `<button class="btn wide" data-act="wAddCore" data-f="${f.id}">${ic('plus')}${t('Додати всі до карток: {0}', fresh)}</button><button class="btn line wide" data-go="words" data-a="pick/${f.id}">${t('Відібрати незнайомі: {0}', fresh)}</button>` : `<button class="btn wide" data-act="wLearnF" data-f="${f.id}">${t('Вчити цю папку')}</button>`}${out ? `<button class="btn line wide" data-act="wDropCore" data-f="${f.id}">${t('Прибрати ще не початі: {0}', out)}</button>` : ''}</section>
 ${big.map((s) => part(`<b lang="de">${esc(SETS[s].n)}</b>${note(SETS[s].tr)}`, by[s])).join('')}${rest.length ? part(`<b>${t('Інші слова')}</b>`, rest) : ''}</article>`,
  };
}

/** A folder: a level, a pack or an own one. */
WV.folder = (id) => {
  const f = folder(id),
    own = P.wf.includes(f);
  if (!f) return null;
  if (f.lvl) return coreView(f);
  const l = f.w.filter((x) => W[x]);
  return {
    back: 'words/sets',
    h: `<article class="art"><h1>${esc(f.n)}</h1><p class="mute">${pl(l.length, 'word')}</p>${l.length ? `<div class="r wrap"><button class="btn sp" data-act="wLearnF" data-f="${id}">${t('Вчити цю папку')}</button>${own ? `<button class="btn line" data-act="wShare" data-f="${id}">${t('Поділитися')}</button>` : ''}</div>${wList(l)}` : `<section class="card"><p>${t('Папка порожня. Відкрий слово у словнику й познач цю папку.')}</p><button class="btn wide" data-go="words" data-a="dict">${t('До словника')}</button></section>`}${own ? `<div class="r wrap"><button class="mini" data-act="wFolder" data-f="${id}">${t('Перейменувати')}</button><button class="mini" data-act="wFolderDel" data-f="${id}">${t('Видалити папку')}</button></div>` : ''}</article>`,
  };
};
