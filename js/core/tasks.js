/**
 * Turns the raw lesson data (data/) into one common task format in the current language.
 * Task: {id, k branch, t topic, de question, tr translation, o options [{t, ok, w why wrong}], why, rule, ex examples, f formula}.
 */

/**
 * B: branches by key: a1a, b1a, b2a (grammar), lida (LiD key facts), lidb (official catalogue),
 * joba (job search), wb (words, see js/words/).
 * A branch is {k key, c course, topics, zones, items tasks, order of the topics}. ALL: every task by its id.
 */
let B = {},
  ALL = {};

/** Short names for the raw data that the files in data/ put on window. */
const V = window.VOCAB,
  LV = window.LEVELS,
  LID = window.LID,
  TH = window.TH;

/** Builds B and ALL again. Runs at start and after every change of language or restored progress. */
function buildContent() {
  B = {};
  ALL = {};
  const de = P.lang === 'de',
    en = P.lang === 'en';
  const add = (k, c, topics, zones, items) => {
    B[k] = { k, c, topics, zones, items, order: zones.flatMap((z) => z.t) };
    for (const i of items) {
      i.k = k;
      ALL[i.id] = i;
    }
  };
  const exs = (a) =>
    (a || []).map((x) => {
      const [d, u] = Array.isArray(x) ? [x[0], [x[1], x[2], x[0]]] : x.split(' | ');
      return [d, de || !u ? '' : T(u)];
    });
  for (const c of ['a1', 'b1', 'b2']) {
    const g = LV[c],
      a = c + 'a';
    add(
      a,
      c,
      Object.fromEntries(
        Object.keys(g.topics).map((x) => [
          x,
          { n: DE(NAMES[x]), tr: noteTo(DE(NAMES[x]), T(GLOSS[x] || NAMES[x])), sub: T(g.topics[x].sub) },
        ]),
      ),
      STEPS[c],
      g.q.map((q) => ({
        id: a + ':' + q[0] + '-' + hash(q[1]),
        t: q[0],
        de: q[1],
        tr: de ? '' : T(q[2]),
        o: q[3].map((x, j) => ({ t: x, ok: !j, w: j ? T((q[7] || [])[j - 1]) : '' })),
        why: T(q[4]),
        rule: T(q[5]),
        ex: exs(q[6]),
        f: T(q[8]),
        nw: q[9],
      })),
    );
  }
  const nm = (z) =>
    Object.fromEntries(
      z.flatMap((x) => x.t).map((k) => [k, { n: DE(NAMES[k]), tr: noteTo(DE(NAMES[k]), T(NAMES[k])), sub: '' }]),
    );
  add(
    'lida',
    'lid',
    nm(STEPS.lid),
    STEPS.lid,
    LID.s.map((q, i) => ({
      id: 'lida:' + i,
      t: q[0],
      de: q[1],
      tr: de ? '' : en ? q[5] : q[2],
      o: q[3].map((x, j) => ({ t: x, ok: !j })),
      why: de ? q[7] : en ? q[6] : q[4],
    })),
  );
  add(
    'joba',
    'job',
    Object.fromEntries(window.JOB.map((x) => [x.id, { n: x.n, tr: de ? '' : T(x.tr), sub: T(x.sub) }])),
    STEPS.job,
    window.JOB.flatMap((x) =>
      x.q.map(([q, ua, en, o, why]) => ({
        id: `joba:${x.id}-${hash(q)}`,
        t: x.id,
        de: q,
        tr: T([ua, en, '']),
        o: o.split('|').map((y, j) => ({ t: y, ok: !j })),
        why: T(why),
        rule: T(x.r),
        ex: exs(x.f.slice(0, 3)),
      })),
    ),
  );
  add(
    'lidb',
    'lid',
    nm(CATALOG),
    CATALOG,
    LID.o.map((o) => ({
      id: 'lidb:' + o.n,
      num: o.n,
      fix: 1,
      t: o.n.startsWith('BW') ? 'c-bw' : CAT_TOPIC[o.t],
      de: o.q,
      tr: de ? '' : en ? o.qe : o.qu,
      o: o.a.map((x, j) => ({ t: x, u: de ? '' : (en ? o.ae : o.au)?.[j], ok: j === o.c })),
      why: de ? o.ed : en ? o.ee : o.e,
      img: o.img && 'assets/' + o.img, // the question list stores paths as img/<file>
    })),
  );
  buildWords(add);
}

// tasks of a topic; the lists are sorted out once for each set of tasks, every screen asks for them many times
const byTopic = new WeakMap(),
  of = (k, x) => {
    const a = B[k].items;
    let m = byTopic.get(a);
    if (!m) {
      m = new Map();
      for (const i of a) m.has(i.t) ? m.get(i.t).push(i) : m.set(i.t, [i]);
      byTopic.set(a, m);
    }
    return [...(m.get(x) || [])];
  };

/** Which noun counts the items of a branch: official and LiD items are questions, the rest are tasks. */
const word = (k) => (B[k].c === 'lid' ? 'question' : 'task');

/** Everything except the word trainer, which has its own idea of progress. */
const NOT_W = (k) => k !== 'wb';

// the levels a learner has chosen to see (P.lv, empty = all). Hidden ones keep their progress. Words follow their level; with only LiD or the job search chosen all words stay.
const SH = () => {
  const a = KS.filter((c) => P.lv.includes(c));
  return a.length ? a : KS;
};

/** Are the words of zone i (0 = A1–A2, 1 = B1, 2 = B2) shown for the chosen levels? */
const wordsOn = (i) => {
  const a = SH();
  return a.every((c) => c === 'lid' || c === 'job') || a.includes(['a1', 'b1', 'b2'][i]);
};

// all chosen levels are finished: the one to offer next
const nextLv = () => {
  const a = SH();
  if (a.length === KS.length || !a.every(courseDone)) return null;
  const h = KS.filter((c) => !a.includes(c) && !courseDone(c));
  return h.find((c) => KS.indexOf(c) > KS.indexOf(a.at(-1))) || h[0] || null;
};

/** Does this task belong to a level the learner has chosen to see? */
const seenTask = (i) => (B[i.k].c === 'w' ? wordsOn(SETS[i.t]?.z) : SH().includes(B[i.k].c));
