/**
 * Word trainer, part 1: builds the dictionary from data/words/ and the exercises about words.
 * Saved in P: w {word: {b step, d due time, n answers, k already known}}, my own words, wf folders,
 * wp own picture and note, wo options, wc levels added as a whole.
 * After a right answer a card returns in 90 s, 30 min, 12 h, 2 days, 2 weeks, 2 months. A wrong answer goes two steps back.
 */

/** Waiting time per step in ms. LAST: the step at which a word counts as learned. */
const WAIT = [9e4, 18e5, 432e5, 2 * DAY, 14 * DAY, 60 * DAY],
  LAST = WAIT.length;

/** Word levels. They are independent of the course levels. */
const LEVELS_W = ['A1', 'A2', 'B1', 'B2'];

/** Sections of the "Sets" tab and the word levels in them. */
const ZONES_W = [
  { id: 'a', n: 'Слова A1–A2', l: ['A1', 'A2'] },
  { id: 'b1', n: 'Слова B1', l: ['B1'] },
  { id: 'b2', n: 'Слова B2, робота', l: ['B2'] },
];

/** Safe own-property check: ids come from addresses and shared links. */
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

/**
 * W: word by id. SETS: thematic sets. WL: ids of all built-in words. HASHES: task hash -> id. PACKS: meme packs. CORE:
 * one folder per level.
 */
let W = {},
  SETS = {},
  WL = [],
  HASHES = {},
  PACKS = [],
  CORE = [];

/** Level and default picture of every word, from data/words/word-meta.js. */
const META = {},
  PIC0 = {};
for (const l in window.WORD_META)
  for (const x of window.WORD_META[l].split(';')) {
    const [w, p] = x.split('=');
    META[w] = l;
    if (p) PIC0[w] = p;
  }

/** The word itself from a data line, without the mark for a separable prefix. */
const bare = (l) => l.split('|')[0].replace('·', '');

/** Builds the dictionary in the current language and hands the word exercises to buildContent(). */
function buildWords(add) {
  W = {};
  SETS = {};
  WL = [];
  const L = li(),
    de = P.lang === 'de',
    items = [],
    zones = ZONES_W.map((z) => ({ n: z.n, t: [] })),
    topics = {};
  const put = (set, id, o) => {
    if (!has(W, id)) {
      W[id] = { id, lvl: META[id], pic: PIC0[id], ...o, set };
      WL.push(id);
    }
    if (!SETS[set].w.includes(id)) SETS[set].w.push(id);
  };
  // tasks: the first set that has the word owns them, so no word is asked twice
  const tasks = (pre, v) => {
    for (const q of v.q) {
      const wd = q[9];
      if (W[wd].set !== q[0]) continue;
      items.push({
        id: pre + q[0] + '-' + hash(q[1]),
        wd,
        t: q[0],
        de: q[1],
        sub: q[2],
        o: q[3].map((x, j) => ({ t: x, ok: !j, w: j ? (q[7] || [])[j - 1] : '' })),
        why: q[4],
        rule: q[5],
        ex: (q[6] || []).map((x) => x.split(' | ')),
        f: q[8],
      });
    }
  };
  const zone = (i, id, n, tr, sub, th) => {
    zones[i].t.push(id);
    SETS[id] = { id, w: [], z: i, n, tr };
    topics[id] = { n, tr, sub, th };
  };
  const parts = (l) => {
    const p = l.split('|');
    return p;
  };
  ['a1', 'b1', 'b2'].forEach((c, i) => {
    const v = window.buildVocab(V[c], P.lang, T);
    for (const x in v.topics) {
      const raw = V[c].topics[x],
        n = DE(raw.n);
      zone(i, x, n, noteTo(n, v.topics[x].n), v.topics[x].sub, v.topics[x].th);
      for (const l of raw.verbs || []) {
        const p = parts(l);
        put(x, bare(l), {
          kind: 'v',
          w: bare(l),
          pr: p[1],
          pt: p[2],
          p2: p[3],
          aux: p[4],
          ua: T(p[5]),
          ex: p[6],
          exu: de ? '' : T(p[7]),
        });
      }
      for (const l of raw.nouns || []) {
        const p = parts(l);
        put(x, p[0], {
          kind: 'n',
          w: p[0],
          pl: p[1] === '—' ? '' : p[1],
          ua: T(p[2]),
          ex: p[3],
          exu: de ? '' : T(p[4]),
        });
      }
    }
    tasks(c + 'b:', v);
  });
  // data/words/words.js holds the translations in the line itself
  const raw = { topics: {} };
  let s;
  for (const l of window.WORDS.trim().split('\n')) {
    const p = parts(l);
    if (l[0] === '#') {
      const id = p[0].slice(1),
        n = p[4];
      s = raw.topics[id] = { n, sub: '', verbs: [], nouns: [], other: [] };
      zone(p[1][0] === 'A' ? 0 : p[1] === 'B1' ? 1 : 2, id, n, noteTo(n, p[2 + L]), '', []);
      s.id = id;
      continue;
    }
    const k = { 12: 'v', 9: 'n', 8: 'x' }[p.length],
      a = k === 'v' ? 5 : k === 'n' ? 2 : 1,
      ua = p[a + L],
      ex = p[a + 3],
      exu = de ? '' : p[a + 4 + L],
      id = bare(l);
    put(s.id, id, {
      kind: k,
      w: id,
      pic: p.at(-1),
      ua,
      ex,
      exu,
      ...(k === 'v' ? { pr: p[1], pt: p[2], p2: p[3], aux: p[4] } : k === 'n' ? { pl: p[1] } : {}),
    });
    s[k === 'v' ? 'verbs' : k === 'n' ? 'nouns' : 'other'].push([...p.slice(0, a), ua, ex, exu].join('|'));
  }
  tasks('wb:', window.buildVocab(raw, P.lang));
  for (const c of P.my)
    W[c.id] = { kind: 'm', w: c.de, ua: c.ua, ex: c.ex || '', exu: c.exu || '', lvl: c.lvl || '', my: 1, id: c.id };
  // meme packs: folders that come with the app, their words are copies with progress of their own
  PACKS = Object.entries(window.MEMES).map(([k, m]) => ({
    id: k,
    n: t(m.n),
    w: m.w.map(([w, ...m3]) => {
      const id = k + '_' + w,
        x = window.MEME_WORDS[w],
        me = [m3[0], de ? '' : m3[1 + L]];
      W[id] = x ? { ...x, w, ua: x.tr[L], exu: de ? '' : x.et[L] } : { ...W[w] };
      Object.assign(W[id], { id, set: '', me, pack: k });
      return id;
    }),
  }));
  for (const w in window.MEME_LINES)
    if (W[w] && CLIPS[w]?.[3]) {
      const m = window.MEME_LINES[w];
      W[w].me = [m[0], de ? '' : m[1 + L]];
    }
  // the main words of each level as a folder; the level of the words does not depend on the levels of the courses
  CORE = LEVELS_W.map((l) => ({
    id: 'core_' + l,
    lvl: l,
    n: t('Основні слова {0}', l),
    w: WL.filter((id) => W[id].lvl === l),
  }));
  // for a while there was also a pack mm: its progress goes to the ordinary words
  for (const id in P.w)
    if (id.startsWith('mm_')) {
      const w = id.slice(3);
      if (W[w] && !P.w[w]) P.w[w] = P.w[id];
      delete P.w[id];
    }
  if (P.wo?.f === 'mm') P.wo.f = '';
  P.wf = P.wf.filter((f) => !['memes', 'memesua'].includes(f.id));
  gapTasks(items);
  add('wb', 'w', topics, zones, items);
  HASHES = {};
  for (const i of items) HASHES[i.id.split('-').pop()] ??= i.id;
}

// "Fill the gap" tasks made from the example sentences. The translation (or the German meaning) leaves one right answer.
const formsOf = (w) =>
  w.kind === 'v'
    ? [w.p2, ...[w.pr, w.pt].map((f) => f.split(' ')[0]), w.w, w.pr.split(' ')[0].replace(/t$/, '') + 'e']
    : w.kind === 'n'
      ? [w.pl.replace(/^die /, ''), w.w.replace(/^\w+ /, '')]
      : w.kind === 'x'
        ? [w.w, ...['e', 'er', 'en', 'es', 'em'].map((e) => w.w + e)]
        : [];

/** Escapes a text for use in a regular expression. */
const esr = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Finds a form of the word in its example sentence: [text, position] or null. */
function findForm(w) {
  for (const f of formsOf(w))
    if (f) {
      const m = w.ex.match(new RegExp('(?<![\\p{L}])' + esr(f) + '(?![\\p{L}])', 'iu'));
      if (m) return [m[0], m.index];
    }
  return null;
}

/** Adds one "fill the gap" task per word. The wrong options are words of the same kind from the same set. */
function gapTasks(items) {
  for (const id in SETS) {
    const l = SETS[id].w
      .map((x) => W[x])
      .filter((w) => w.set === id)
      .map((w) => [w, findForm(w)])
      .filter((x) => x[1]);
    for (const [w, [f, at]] of l) {
      const up = (/^\p{Lu}/u.test(f) && at > 0) || w.kind === 'n',
        o = [],
        first = at === 0;
      for (let j = 0, i = l.findIndex((x) => x[0] === w) + 1; j < l.length && o.length < 3; j++, i++) {
        const [x, [g]] = l[i % l.length],
          h = first ? g[0].toUpperCase() + g.slice(1) : x.kind === 'n' ? g : g[0].toLowerCase() + g.slice(1);
        if (
          x !== w &&
          x.kind === w.kind &&
          x.ua !== w.ua &&
          h !== f &&
          !o.some((y) => y.t === h) &&
          (up || first || !/^\p{Lu}/u.test(h))
        )
          o.push({ t: h, ok: false, w: t('це форма слова «{0}»: {1}.', x.w, x.ua) });
      }
      if (o.length < 3) continue;
      items.push({
        id: 'wg:' + id + '-' + hash('gap ' + w.id),
        wd: w.id,
        gap: 1,
        t: id,
        de: w.ex.slice(0, at) + '___' + w.ex.slice(at + f.length),
        sub: w.exu || w.ua,
        o: [{ t: f, ok: true, w: '' }, ...o],
        why: `**${w.w}**: ${w.ua}.`,
        rule: '',
        ex: [[w.ex, w.exu]],
        f: formLine(w),
      });
    }
  }
}

/** Basic forms in one line: "er geht · er ging · ist gegangen" or "das Haus · die Häuser". */
const formLine = (w) =>
  w.kind === 'v'
    ? `er ${w.pr} · er ${w.pt} · ${w.aux === 's' ? 'ist' : 'hat'} ${w.p2}`
    : w.kind === 'n'
      ? w.pl
        ? w.w + ' · ' + w.pl
        : w.w
      : '';
