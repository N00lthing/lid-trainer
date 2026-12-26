/**
 * One-time import from the two older trainers that lived at the same address (localStorage keys dtS_*, lidS, lidO).
 */

/** Answers found in the storage of the older trainers, converted to the format of P.q. Nothing is changed yet. */
function oldProgress() {
  const out = {};
  for (const [key, pre] of [
    ['dtS_b1', 'b1a:'],
    ['dtS_b2', 'b2a:'],
    ['dtS_b1v', 'b1b:'],
    ['dtS_b2v', 'b2b:'],
    ['lidS', 'lida:'],
    ['lidO', 'lidb:'],
  ])
    for (const [k, s] of Object.entries(read(key, {}) || {})) {
      let id = pre + k;
      if (!ALL[id]) id = HASHES[id.split('-').pop()] || id;
      if (s && s.last != null && ALL[id] && !P.q[id])
        out[id] = s.last ? { s: Math.max(1, Math.min(s.r || 1, 2)), l: 1 } : { s: 0, l: 0, x: 1, d: Date.now() };
    }
  return out;
}

/** Merges the old answers and read chapters into P and returns how many answers were taken over. */
function importOld() {
  const o = oldProgress(),
    r = read('dtRead', {}) || {};
  Object.assign(P.q, o);
  for (const c of ['b1', 'b2']) for (const id in r[c] || {}) P.read[c + '-' + id] = 1;
  P.old = 1;
  const c0 = Object.keys(o)
    .map((id) => B[ALL[id].k].c)
    .find((c) => c !== 'w');
  if (c0) P.c = c0;
  P.wm = 0;
  moveWords();
  P.dv = 0;
  keepPassed();
  for (const c of KS)
    STEPS[c].forEach((s, i) => {
      const [a, b] = stepDone(c, i);
      if (a === b) P.steps[c + '-' + i] = 1;
    });
  save();
  return Object.keys(o).length;
}
