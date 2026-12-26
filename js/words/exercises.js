/** Word trainer: choice of words for exercises, and the "pairs" game. */

// the first level among the shown ones
/** The first level among the shown ones. */
const topLvl = () => LEVELS_W.find((l, i) => wordsOn([0, 0, 1, 2][i]));

/** Words for an exercise: the learner's cards, filled up from the dictionary when there are too few. */
const pool = (min = 0) => {
  const d = deck().filter(inFilter);
  if (d.length >= Math.max(min, 8)) return d;
  const l = opt().l || topLvl(),
    x = allIds().filter((id) => !d.includes(id) && wordOn(id) && W[id].lvl === l);
  return [...d, ...shuf(x).slice(0, 30)];
};

/** "Exercises" tab. */
const playTab = () =>
  `<p class="mute sm">${t(deck().length >= 8 ? 'Вправи беруть слова з твоїх карток.' : 'Карток поки мало, тож додаємо слова зі словника.')}</p><div class="rows">${[
    ['word', 'Форми й артиклі', 'der, die чи das, множина, минулий час', 'data-act="wForms"'],
    ['ask', 'Речення з пропуском', 'Постав слово туди, де йому місце', 'data-act="wGaps"'],
    ['repeat', 'Пари', 'Зʼєднай слово з перекладом', 'data-go="words" data-a="pairs"'],
    ['vol', 'Слухати в дорозі', 'Слово, пауза, переклад. Руки вільні', 'data-go="words" data-a="listen"'],
    ['grid', 'Кросворд', 'Зі слів, які ти вчиш', 'data-go="words" data-a="cross"'],
    [
      'book',
      'Читати й збирати слова',
      'Торкнись слова в тексті, щоб узяти його в картки',
      'data-go="words" data-a="read"',
    ],
  ]
    .map(([i, n, s, a]) => row({ icon: i, n: t(n), s: t(s), act: a }))
    .join('')}</div>`;

/**
 * Up to ten tasks about these words: mistakes first, then new ones. gap: only "fill the gap" tasks, otherwise only the
 * others.
 */
function wTasks(ids, gap) {
  const s = new Set(ids),
    g = [[], [], []];
  for (const i of B.wb.items) {
    if (!s.has(i.wd) || !!i.gap !== gap) continue;
    const q = P.q[i.id];
    g[!q ? 1 : q.l ? 2 : 0].push(i);
  }
  // not more than two tasks about one word
  const n = {};
  return shuf(
    g
      .flatMap(shuf)
      .filter((i) => (n[i.wd] = (n[i.wd] || 0) + 1) <= (gap ? 1 : 2))
      .slice(0, 10),
  );
}

// words of one's own have no such tasks, so the dictionary helps out
function poolTasks(gap) {
  const l = wTasks(pool(), gap);
  if (l.length >= 5) return l;
  const lv = opt().l || topLvl(),
    s = new Set(l.map((i) => i.id));
  return [
    ...l,
    ...wTasks(
      WL.filter((id) => wordOn(id) && W[id].lvl === lv),
      gap,
    ).filter((i) => !s.has(i.id)),
  ].slice(0, 10);
}

// pairs
/** The pairs game: a and b columns, ok solved, p current choice. */
let M = null;
WV.pairs = () => {
  if (!M || M.over) newPairs();
  const c = (l, s) =>
    l
      .map(
        (id) =>
          `<button class="opt" data-act="wPair" data-s="${s}" data-w="${esc(id)}" ${M.ok.has(id) ? 'disabled' : ''} ${s === 'a' ? 'lang="de"' : ''}>${s === 'a' ? wordHtml(W[id]) : esc(W[id].ua)}</button>`,
      )
      .join('');
  return {
    back: 'words/play',
    title: t('Пари'),
    h: `<p class="mute">${t('Зʼєднай слово з перекладом')}</p><div class="pairs"><div>${c(M.a, 'a')}</div><div>${c(M.b, 'b')}</div></div>`,
  };
};

/** Five words with different translations. */
function newPairs() {
  const l = [],
    m = new Set();
  for (const id of shuf(pool(5))) {
    if (l.length < 5 && !m.has(W[id].ua)) {
      m.add(W[id].ua);
      l.push(id);
    }
  }
  M = { a: shuf(l), b: shuf(l), ok: new Set(), p: {}, over: 0 };
}

/** A tap on a word or a translation; checks the pair once both are chosen. */
function pair(d, b) {
  const o = d.s === 'a' ? 'b' : 'a';
  document.querySelectorAll(`.pairs [data-s="${d.s}"]`).forEach((x) => x.classList.remove('sel'));
  b.classList.add('sel');
  M.p[d.s] = d.w;
  if (d.s === 'a') speak(W[d.w].w);
  if (!M.p[o]) return;
  const good = M.p.a === M.p.b,
    els = [...document.querySelectorAll('.pairs .sel')];
  els.forEach((e) => {
    e.classList.remove('sel');
    e.classList.add(good ? 'ok' : 'bad');
    if (good) e.disabled = true;
    else setTimeout(() => e.classList.remove('bad'), 500);
  });
  play(good ? 'ok' : 'bad');
  if (good) {
    M.ok.add(d.w);
    count(1);
    checkAch();
  }
  M.p = {};
  if (M.ok.size === M.a.length) {
    M.over = 1;
    play('done');
    document
      .querySelector('.pairs')
      .insertAdjacentHTML('afterend', `<button class="btn wide" data-act="wPairs">${t('Ще пари')}</button>`);
  }
}
