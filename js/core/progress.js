/** Learning progress: grading answers, passed topics, mistakes to repeat, streak, achievements. */

/**
 * Grades one answer. Progress of a task is P.q[id]: s right answers in a row, l last answer (1 right, 0 wrong),
 * x still in the mistakes queue, d when it is due. A mistake returns after 1, 3 and 7 days and leaves the queue after that.
 */
function mark(it, ok) {
  const s = P.q[it.id] || { s: 0 },
    now = Date.now(),
    h = new Date().getHours();
  if (ok && s.x && s.l && s.d > eod()); // repeated before its day: the return after 1, 3 and 7 days stays
  else if (ok) {
    if (s.l === 0) P.fix++;
    s.s++;
    s.l = 1;
    if (s.x) {
      if (s.s <= INT.length) s.d = now + INT[s.s - 1] * DAY;
      else {
        delete s.x;
        delete s.d;
      }
    }
  } else {
    s.s = 0;
    s.l = 0;
    s.x = 1;
    s.d = now;
  }
  P.q[it.id] = s;
  if (NOT_W(it.k) && info(it.k, it.t).done) P.dn[it.k + ':' + it.t] = 1;
  P.days[dkey()] = (P.days[dkey()] || 0) + 1;
  P.best = Math.max(P.best, streak());
  if (h >= 23 || h < 4) P.night = 1;
  if (!navigator.onLine) P.off = 1;
  if (ok && s.x && !Object.keys(P.q).some((id) => ALL[id] && P.q[id].x && P.q[id].d <= eod())) P.clear = 1;
  save();
}

/** Numbers of a topic: n tasks, seen, ok and bad by last answer, done = passed. */
function info(k, x) {
  const a = of(k, x);
  let seen = 0,
    ok = 0,
    bad = 0;
  for (const i of a) {
    const s = P.q[i.id];
    if (!s) continue;
    seen++;
    s.l ? ok++ : bad++;
  }
  return { n: a.length, seen, ok, bad, done: !!P.dn[k + ':' + x] || passed(k, a.length, seen, ok) };
}

// a grammar topic is passed with 80 % right answers in a dozen tasks, the rest is extra practice; once passed it stays passed
const goal = (k, n) => (B[k].c === 'lid' ? n : Math.min(n, 12));

/** The rule for a passed topic. LiD counts every question, grammar at most twelve tasks. */
const passed = (k, n, seen, ok) => n > 0 && ok >= goal(k, n) * 0.8 && (B[k].c === 'lid' || ok / seen >= 0.8);

// topics that were passed before more tasks were added (once)
function keepPassed() {
  if (P.dv) return;
  P.dv = 1;
  for (const k in B)
    if (NOT_W(k))
      for (const x of B[k].order) {
        const a = of(k, x).filter((i) => !i.nw);
        if (a.length && a.filter((i) => P.q[i.id]?.l).length / a.length >= 0.8) P.dn[k + ':' + x] = 1;
      }
  save();
}

// the level "Jobsuche" came later: whoever chose single levels and learns B2 sees it too, once
function showJob() {
  if (P.jb) return;
  P.jb = 1;
  if (P.lv.includes('b2') && !P.lv.includes('job')) P.lv = SH().concat('job');
  if (P.lv.length === KS.length) P.lv = [];
  save();
}

// mistakes that are not yet fixed for good, whatever their date
const wrong = (k, xs) => B[k].items.filter((i) => xs.includes(i.t) && P.q[i.id]?.x);

// a mix from several topics: one task from each in turn
function mix(k, xs, n) {
  const g = shuf(xs).map((x) => pick(k, x, n)),
    o = [];
  for (let i = 0; o.length < n && g.some((a) => a[i]); i++) for (const a of g) if (a[i] && o.length < n) o.push(a[i]);
  return o;
}

/** First topic of the branch that is not passed yet, or null: the next stop on the route. */
const cur = (k) => B[k].order.find((x) => !info(k, x).done) || null;

/** Number of passed topics in a branch. */
const done = (k) => B[k].order.filter((x) => info(k, x).done).length;

/** Number of passed topics in all courses, without words. */
const doneAll = () =>
  Object.keys(B)
    .filter(NOT_W)
    .reduce((a, k) => a + done(k), 0);

/** [passed, total] topics of one step. */
const stepDone = (c, i) => {
  const s = STEPS[c][i].t;
  return [s.filter((x) => info(c + 'a', x).done).length, s.length];
};

/** True when every topic of the course is passed. */
const courseDone = (c) => done(c + 'a') === B[c + 'a'].order.length;

/** Number of tasks whose last answer was right. */
const know = (k) => B[k].items.filter((i) => P.q[i.id]?.l).length;

/** Number of theory chapters already read. */
const readN = (c) => CHAPTERS[c].flat().filter((x) => P.read[c + '-' + x]).length;

/** Progress of a course in units (chapters and topics): p = [done, total] per part, a = done, n = total. */
const units = (c) => {
  const p = [
    [readN(c), CHAPTERS[c].flat().length],
    [done(c + 'a'), B[c + 'a'].order.length],
  ];
  if (c === 'lid') p.push([done('lidb'), B.lidb.order.length]);
  return { p, a: p.reduce((s, x) => s + x[0], 0), n: p.reduce((s, x) => s + x[1], 0) };
};

/** Mistakes to repeat until the given time, the oldest first. Without c: all levels that are shown. */
const due = (c, end = eod()) =>
  Object.keys(P.q)
    .filter(
      (id) =>
        ALL[id] &&
        P.q[id].x &&
        P.q[id].d <= end &&
        (c ? B[ALL[id].k].c === c && (c !== 'w' || seenTask(ALL[id])) : seenTask(ALL[id])),
    )
    .sort((a, b) => P.q[a].d - P.q[b].d)
    .map((id) => ALL[id]);

/** Has the learner done anything yet? Decides between the first visit and the normal home screen. */
const started = () => Object.keys(P.q).length + Object.keys(P.w).length + Object.keys(P.ph).length > 0;

// Days in a row. One day off within any seven days does not break it; today counts only once something is done.
function streak() {
  const on = (i) => P.days[dkey(daysAgo(i))] > 0;
  let n = 0,
    gap = -9,
    i = on(0) ? 0 : 1;
  for (; i < 5000; i++) {
    if (on(i)) n++;
    else {
      if (i - gap < 7 || !on(i + 1)) break;
      gap = i;
    }
  }
  return n;
}

// Tasks for a session: last answered wrong first, then new ones, then the rest.
function pick(k, x, n) {
  const g = [[], [], []];
  for (const i of of(k, x)) {
    const s = P.q[i.id];
    g[!s ? 1 : s.l ? 2 : 0].push(i);
  }
  return g.flatMap(shuf).slice(0, n);
}

/** Gives out newly earned achievements and returns them. quiet: no message, the summary shows them itself. */
function checkAch(quiet) {
  const got = [];
  if (!quiet && busyNow()) return got;
  if (!toastOn && toasts.length) nextToast();
  for (const [, list] of ACH)
    for (const [id, n, , , f] of list) {
      if (P.ach[id]) continue;
      const [a, b] = f();
      if (a >= b) {
        P.ach[id] = Date.now();
        save();
        got.push([id, n]);
        if (!quiet) {
          play('ach');
          toast(t('Нове досягнення: {0}', T(n)), 'cup2', () => go('achievements'));
        }
      }
    }
  return got;
}

/** Numbers of earned and of all achievements. */
const achN = () => Object.keys(P.ach).length,
  achAll = () => ACH.reduce((a, x) => a + x[1].length, 0);
