/**
 * Word trainer: crossword made from the learner's words. Words cross at common letters, the clue is the translation.
 */

/** The crossword: L words with place and direction (v = down), w and h size, ok solved, s selected. */
let X = null;

/**
 * Tries up to 30 random layouts and keeps the one with the most words (at most 8). null when there are fewer than 3.
 */
function newCross() {
  const src = shuf(pool(12))
    .map((id) => ({
      id,
      w: W[id].w
        .replace(/^(der|die|das|sich) /, '')
        .toUpperCase()
        .replace(/ß/g, 'ẞ'),
    }))
    .filter((x) => /^[A-ZÄÖÜẞ]{3,10}$/.test(x.w));
  let best = null;
  for (let k = 0; k < 30; k++) {
    const g = {},
      L = [],
      l = shuf(src)
        .slice(0, 24)
        .sort((a, b) => b.w.length - a.w.length),
      at = (x, y) => g[x + ',' + y];
    const fits = (w, x, y, v) => {
      let c = 0;
      const s = (a, b) => at(a, b);
      if (v ? s(x, y - 1) || s(x, y + w.length) : s(x - 1, y) || s(x + w.length, y)) return 0;
      for (let i = 0; i < w.length; i++) {
        const X1 = v ? x : x + i,
          Y1 = v ? y + i : y,
          z = s(X1, Y1);
        if (z) {
          if (z !== w[i]) return 0;
          c++;
        } else if (v ? s(X1 - 1, Y1) || s(X1 + 1, Y1) : s(X1, Y1 - 1) || s(X1, Y1 + 1)) return 0;
      }
      return c;
    };
    const lay = (o, x, y, v) => {
      L.push({ ...o, x, y, v });
      [...o.w].forEach((c, i) => (g[(v ? x : x + i) + ',' + (v ? y + i : y)] = c));
    };
    const box = () => {
      const p = Object.keys(g).map((s) => s.split(',').map(Number));
      return [
        Math.min(...p.map((q) => q[0])),
        Math.max(...p.map((q) => q[0])),
        Math.min(...p.map((q) => q[1])),
        Math.max(...p.map((q) => q[1])),
      ];
    };
    if (!l.length) break;
    lay(l[0], 0, 0, 0);
    for (const o of l.slice(1)) {
      if (L.length >= 8 || L.some((z) => z.w === o.w)) continue;
      let done = 0;
      for (const p of L) {
        for (let i = 0; i < p.w.length && !done; i++)
          for (let j = 0; j < o.w.length && !done; j++)
            if (p.w[i] === o.w[j]) {
              const v = !p.v,
                x = p.v ? p.x - j : p.x + i,
                y = p.v ? p.y + i : p.y - j;
              if (fits(o.w, x, y, v)) {
                const [a, b, c, d] = box(),
                  nx = Math.max(b, v ? x : x + o.w.length - 1) - Math.min(a, x),
                  ny = Math.max(d, v ? y + o.w.length - 1 : y) - Math.min(c, y);
                if (nx < 10 && ny < 13) {
                  lay(o, x, y, v);
                  done = 1;
                }
              }
            }
        if (done) break;
      }
    }
    if (!best || L.length > best.L.length) {
      const [a, b, c, d] = box();
      best = { L: L.map((q) => ({ ...q, x: q.x - a, y: q.y - c })), w: b - a + 1, h: d - c + 1 };
    }
    if (best.L.length >= 8) break;
  }
  if (!best || best.L.length < 3) return null;
  best.L.sort((a, b) => a.y - b.y || a.x - b.x);
  let n = 0;
  const num = {};
  for (const q of best.L) q.n = num[q.x + ',' + q.y] ??= ++n;
  best.L.sort((a, b) => a.v - b.v || a.n - b.n);
  return { ...best, ok: new Set(), s: 0 };
}

/** The crossword on the screen. */
WV.cross = () => {
  X = X && !X.end ? X : newCross();
  if (!X)
    return {
      back: 'words/play',
      h: `<section class="card"><p>${t('Для кросворда замало слів. Додай ще кілька карток.')}</p></section>`,
    };
  const g = {};
  X.L.forEach((q, k) =>
    [...q.w].forEach((c, i) => {
      const p = (q.v ? q.x : q.x + i) + ',' + (q.v ? q.y + i : q.y),
        o = (g[p] ??= { c });
      if (!i) o.n = q.n;
      if (X.ok.has(k)) o.o = 1;
      if (k === X.s) o.s = 1;
    }),
  );
  const S = X.L[X.s],
    clue = (q, k) =>
      `<li><button data-act="wClue" data-k="${k}" aria-pressed="${k === X.s}" class="${X.ok.has(k) ? 'ok' : ''}"><b>${q.n}</b> ${esc(W[q.id].ua)} (${q.w.length})</button></li>`,
    all = X.ok.size === X.L.length;
  if (all) X.end = 1;
  return {
    back: 'words/play',
    title: t('Кросворд'),
    h: `<div class="cw" style="--n:${X.w}">${Array.from({ length: X.w * X.h }, (_, i) => {
      const o = g[(i % X.w) + ',' + Math.floor(i / X.w)];
      return o
        ? `<i class="${o.o ? 'ok' : ''}${o.s ? ' s' : ''}">${o.n ? `<sup>${o.n}</sup>` : ''}${o.o ? o.c : ''}</i>`
        : '<u></u>';
    }).join('')}</div>
 ${all ? `<h2>${t('Кросворд розгадано!')}</h2><button class="btn wide" data-act="wCross">${t('Новий кросворд')}</button>` : `<section class="card"><p><b>${S.n}.</b> ${esc(W[S.id].ua)}, ${t('літер: {0}', S.w.length)}</p><form class="r typ" id="cwf"><input id="cwi" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="${S.w.length + 1}" aria-label="${t('Напиши німецькою')}" placeholder="${t('Без артикля')}"><button class="btn">${t('Вписати')}</button></form><p class="r uml">${['ä', 'ö', 'ü', 'ß'].map((c) => `<button class="mini" data-act="wUml" data-c1="${c}">${c}</button>`).join('')}<button class="mini" data-act="wTell">${t('Підказати слово')}</button></p></section>`}
 ${[0, 1].map((v) => `<p class="stepn">${t(v ? 'Згори вниз' : 'Зліва направо')}</p><ol class="clues">${X.L.map((q, k) => (!!q.v === !!v ? clue(q, k) : '')).join('')}</ol>`).join('')}`,
  };
};

/** Checks the typed word. tell: the learner asked for the solution, so it does not count as an answer. */
function crossTry(tell) {
  const q = X.L[X.s],
    v = $('cwi').value;
  if (!tell && norm(v) !== norm(q.w.replace(/ẞ/g, 'ß'))) {
    play('bad');
    $('cwi').select();
    toast(t('Ще не те слово'), 'x');
    return;
  }
  X.ok.add(X.s);
  if (!tell) {
    play(X.ok.size === X.L.length ? 'done' : 'ok');
    count(1);
  }
  const n = X.L.findIndex((_, k) => !X.ok.has(k));
  if (n >= 0) X.s = n;
  render(1);
  checkAch();
  if ($('cwi') && !matchMedia('(pointer:coarse)').matches) $('cwi').focus();
}
