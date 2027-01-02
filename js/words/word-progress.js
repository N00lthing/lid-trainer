/** Word trainer, part 2: spaced repetition, filters, and checks for restored copies. */

/** Saved progress of a word, or undefined. */
const st = (id) => P.w[id];

/** Is the word among the cards that are being learned? */
const inDeck = (id) => !!P.w[id] && !P.w[id].k;

/** '' not taken, new, learn, known, done (learned or marked as known). */
const status = (id) => {
  const s = P.w[id];
  return !s ? '' : s.k || s.b >= LAST ? 'done' : s.b >= 4 ? 'known' : s.d ? 'learn' : 'new';
};

/** Labels for status(). */
const STAT = { new: 'Нове', learn: 'Вчу', known: 'Знаю', done: 'Вивчено' };

/** Own words first, then the built-in ones. */
const allIds = () => [...P.my.map((c) => c.id), ...WL];

/** All words that are being learned. */
const deck = () => Object.keys(P.w).filter((id) => W[id] && !P.w[id].k);

/** Words answered at least once or marked as known. Counts for achievements. */
const wordsKnown = () => Object.keys(P.w).filter((id) => W[id] && (P.w[id].k || P.w[id].n > 0)).length;

/** Words with the status known or done. */
const learned = () => Object.keys(P.w).filter((id) => W[id] && ['known', 'done'].includes(status(id))).length;

/**
 * Card options with defaults: dir direction, ear listening cards, say read aloud, n new words per round, f folder, l
 * level, all also repeat early.
 */
const opt = () => ({ dir: 'mix', ear: 1, say: 1, n: 10, f: '', l: '', all: 0, ...P.wo });

/** Saves changed options and redraws the page. */
const setOpt = (o) => {
  P.wo = { ...opt(), ...o };
  save();
  fresh();
};

// words are gone or replaced: the open round and the exercises must not point at them
function forget(all) {
  hStop();
  H = M = X = K = FORMS = null;
  if (all) C = sel = null;
}

// the address changes: stop what belongs to the page that is left
function leaveWords(to) {
  if (to !== 'words/dict') sel = null;
  if (view === 'words' && arg === 'listen') {
    hStop();
    H = null;
  }
  if (TTS && view === 'words' && arg.startsWith('read')) speechSynthesis.cancel();
  if (!to.startsWith('words/pick/')) K = null;
  if (to !== 'words/cards') C = null;
}

// a progress copy comes from a file, so take only what has the expected form
function cleanCopy(o) {
  const b = blank(),
    r = { ...b, ...o },
    obj = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {}),
    num = (x) => +x || 0,
    str = (x, n) => (typeof x === 'string' ? x.slice(0, n) : ''),
    ok = /^[\w-]{1,40}$/;
  for (const k in b)
    if (typeof b[k] === 'number') r[k] = num(r[k]);
    else if (typeof b[k] === 'object' && !Array.isArray(b[k])) r[k] = { ...obj(r[k]) };
  for (const k in r.days) r.days[k] = num(r.days[k]);
  for (const k in r.q) {
    const x = obj(r.q[k]);
    r.q[k] = { s: num(x.s), l: x.l ? 1 : 0, ...(x.x ? { x: 1 } : {}), ...(x.d ? { d: num(x.d) } : {}) };
  }
  for (const k in r.ex) {
    const x = obj(r.ex[k]);
    r.ex[k] = { g: num(x.g), n: num(x.n), t: num(x.t) };
  }
  if (!LANGS.some((l) => l[0] === r.lang)) r.lang = 'ua';
  if (!KS.includes(r.c)) r.c = 'a1';
  const arr = (x) => (Array.isArray(x) ? x.filter((y) => y && typeof y === 'object') : []);
  r.my = arr(r.my)
    .filter((x) => ok.test(x.id) && /^my_/.test(x.id) && x.de && x.ua)
    .map((x) => ({
      id: x.id,
      de: str(x.de, 120),
      ua: str(x.ua, 200),
      ex: str(x.ex, 300),
      exu: str(x.exu, 300),
      lvl: LEVELS_W.includes(x.lvl) ? x.lvl : '',
    }));
  r.wf = arr(r.wf)
    .filter((x) => ok.test(x.id))
    .map((x) => ({ id: x.id, n: str(x.n, 60), w: Array.isArray(x.w) ? x.w.filter((y) => typeof y === 'string') : [] }));
  for (const k in r.w) {
    const x = obj(r.w[k]);
    r.w[k] = {
      b: Math.max(0, Math.min(LAST, num(x.b) | 0)),
      ...(x.d ? { d: num(x.d) } : {}),
      ...(x.n ? { n: num(x.n) } : {}),
      ...(x.k ? { k: 1 } : {}),
    };
  }
  for (const k in r.ph) {
    const x = obj(r.ph[k]);
    if (!has(PH, k)) delete r.ph[k];
    else
      r.ph[k] = {
        b: Math.max(0, Math.min(LAST, num(x.b) | 0)),
        d: num(x.d),
        n: num(x.n),
        a: /^\d{4}-\d\d-\d\d$/.test(x.a) ? x.a : '',
      };
  }
  if (!trackOf(r.jt)) r.jt = '';
  for (const k in r.jk)
    if (JOB_TICKS.has(k) && r.jk[k]) r.jk[k] = 1;
    else delete r.jk[k];
  for (const k in r.wp) {
    const x = obj(r.wp[k]),
      p = str(x.p, 2e5),
      n = str(x.n, 200);
    r.wp[k] = { ...(p && (isPhoto(p) || /^[a-z0-9 -]+$/.test(p)) ? { p } : {}), ...(n ? { n } : {}) };
  }
  const q = r.wo;
  r.wo = {};
  for (const [k, l] of [
    ['dir', ['mix', 'from', 'to']],
    ['n', [5, 10, 20]],
    ['l', LEVELS_W],
    ['ear', [0, 1]],
    ['say', [0, 1]],
    ['all', [0, 1]],
    ['mic', [1]],
    ['f', [...r.wf, ...CORE, ...PACKS].map((f) => f.id)],
  ])
    if (l.includes(q[k])) r.wo[k] = q[k];
  r.wc = Object.fromEntries(LEVELS_W.filter((l) => obj(o.wc)[l]).map((l) => [l, 1]));
  r.rt = str(r.rt, 2e4);
  r.lv = Array.isArray(o.lv) ? KS.filter((c) => o.lv.includes(c)) : [];
  r.lvd = 1;
  return r;
}

// cards of hidden levels wait until the level is shown again; own words, folders and levels taken as a whole (P.wc) are always there
const wordOn = (id) => !W[id]?.pack && (!!W[id]?.my || !!P.wc[W[id]?.lvl] || wordsOn(SETS[W[id]?.set]?.z));

/** Built-in folder of a level by its id. */
const coreOf = (id) => CORE.find((f) => f.id === id);

/** Any folder by id: level, meme pack or own. */
const folder = (id) => coreOf(id) || PACKS.find((f) => f.id === id) || P.wf.find((f) => f.id === id);

/** Does the word match the folder and level chosen in the options? */
const inFilter = (id) => {
  const o = opt();
  return (o.f || wordOn(id)) && (!o.f || (folder(o.f)?.w || []).includes(id)) && (!o.l || W[id].lvl === o.l);
};

// what to show now: words that are due, then new ones
function queue() {
  const o = opt(),
    now = Date.now(),
    ids = deck().filter(inFilter),
    d = ids.filter((id) => P.w[id].d && P.w[id].d <= now).sort((a, b) => P.w[a].d - P.w[b].d),
    n = ids.filter((id) => !P.w[id].d);
  const k = o.all ? Object.keys(P.w).filter((id) => W[id] && inFilter(id) && (P.w[id].k || P.w[id].d > now)) : [];
  return { d, n, k, q: [...d.slice(0, 30), ...n.slice(0, o.n), ...shuf(k).slice(0, 20)] };
}

/** Number of cards due now, shown on the menu. */
const cardsDue = () => {
  const now = Date.now();
  return deck().filter((id) => wordOn(id) && P.w[id].d && P.w[id].d <= now).length;
};

/** Adds a word to the cards, or brings back one that was marked as known. */
const addWord = (id) => {
  if (!P.w[id]) P.w[id] = { b: 0 };
  else delete P.w[id].k;
};

/**
 * Moves a word along the steps after an answer. A "known" word that was forgotten starts from the beginning.
 * all: where the progress is kept; the phrases use the same steps with P.ph.
 */
function grade(id, ok, all = P.w) {
  const s = all[id] || (all[id] = { b: 0 }),
    now = Date.now();
  if (s.k) {
    if (ok) {
      count(1);
      return;
    }
    delete s.k;
    s.b = 2;
  }
  if (ok) {
    s.d = now + WAIT[Math.min(s.b, LAST - 1)];
    s.b = Math.min(LAST, s.b + 1);
  } else {
    s.b = Math.max(0, s.b - 2);
    s.d = now;
  }
  s.n = (s.n || 0) + 1;
  count(1, all === P.w ? 1 : 0);
}

/** Counts n answers for the calendar, the streak and secret achievements, and saves. reps: how many were words. */
function count(n, reps = n) {
  const h = new Date().getHours();
  P.days[dkey()] = (P.days[dkey()] || 0) + n;
  P.reps = (P.reps || 0) + reps;
  P.best = Math.max(P.best, streak());
  if (h >= 23 || h < 4) P.night = 1;
  if (!navigator.onLine) P.off = 1;
  save();
}

/** A waiting time in words: "in 12 h". */
const when = (ms) => {
  const m = ms / 6e4;
  return m < 1
    ? t('зараз')
    : m < 60
      ? t('за {0} хв', Math.round(m))
      : m < 1440
        ? t('за {0} год', Math.round(m / 60))
        : t('за {0} дн.', Math.round(m / 1440));
};

// answers given in the earlier word exercises become steps of the cards (once)
function moveWords() {
  if (P.wm) return;
  P.wm = 1;
  const g = {};
  for (const id of Object.keys(P.q)) {
    if (!/^(a1|b1|b2)b:/.test(id)) continue;
    let to = id;
    if (!ALL[id]) {
      to = HASHES[id.split('-').pop()];
      if (to && !P.q[to]) P.q[to] = P.q[id];
      delete P.q[id];
    }
    if (to && ALL[to]) (g[ALL[to].wd] ??= []).push(P.q[to].l);
  }
  for (const wd in g) {
    if (P.w[wd]) continue;
    const l = g[wd],
      bad = l.some((x) => !x);
    P.w[wd] = { b: bad ? 1 : l.length > 1 ? 4 : 2, d: Date.now() + (bad || l.length < 2 ? 0 : 2 * DAY), n: l.length };
  }
  save();
}
