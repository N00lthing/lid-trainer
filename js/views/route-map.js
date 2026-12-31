/**
 * Interactive route map on the home screen: the whole route, or one section up close (address #home/b1).
 * The same line and stations move between both.
 */

/** Scroll behaviour that respects the wish for less motion. */
const smooth = () => (matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth');

/** mapFrame: running animation frame. mapNow: the section that is open, '' for the whole map. */
let mapFrame = 0,
  mapNow = '';

// the map is computed in design pixels; on large screens the root font size enlarges them
const unit = () => parseFloat(getComputedStyle(document.documentElement).fontSize) / 16,
  rem = (x) => x / 16 + 'rem';

/** Line above the map: a hint, or the button back to the whole map. */
const mapHint = (c) =>
  c
    ? `<div class="r wrap mapbar"><button class="mini r" data-go="home">${ic('back')}${t('Вся карта')}</button><span class="r sp">${badge(c)}<b class="h2 sp">${esc(COURSES[c].name)}</b></span></div><p class="r"><span class="mute sm sp">${t('Натисни на тему, щоб почати.')}</span><button class="mini" data-go="${c}">${t('Відкрити розділ')}</button></p>`
    : `<p class="mute sm">${t('Натисни на розділ, щоб наблизити його й побачити теми.')}</p>`;

// where the sections lie on the whole map, as parts of its width and height; B1 and LiD run side by side, the rest in one line
const PLACE = {
  a1: [0.03, 0.25, 0.5],
  b1: [0.36, 0.54, 0.26],
  lid: [0.36, 0.54, 0.78],
  b2: [0.65, 0.78, 0.5],
  job: [0.87, 0.97, 0.5],
};

/** Layout for the chosen levels: columns, junctions (hubs) and the place of each section. */
function places() {
  const a = SH(),
    cols = [['a1'], ['b1', 'lid'], ['b2'], ['job']].map((x) => x.filter((c) => a.includes(c))).filter((x) => x.length),
    pair = cols.some((x) => x[1]),
    n = cols.length,
    P1 = {};
  if (a.length === KS.length) return { cols, pair, hubs: [0.305, 0.595, 0.825], P: PLACE };
  const X =
      n === 1
        ? pair
          ? [[0.26, 0.74]]
          : [[0.04, 0.96]]
        : n === 2
          ? [
              [0.04, 0.4],
              [0.6, 0.96],
            ]
          : n === 3
            ? [
                [0.03, 0.29],
                [0.37, 0.63],
                [0.71, 0.97],
              ]
            : [
                [0.03, 0.2],
                [0.29, 0.46],
                [0.55, 0.72],
                [0.81, 0.97],
              ],
    hubs = n === 1 ? (pair ? [0.1, 0.9] : []) : n === 2 ? [0.5] : n === 3 ? [0.33, 0.67] : [0.245, 0.505, 0.765];
  cols.forEach((x, i) => x.forEach((c, j) => (P1[c] = [...X[i], x[1] ? [0.26, 0.78][j] : pair ? 0.5 : 0.62])));
  return { cols, pair, hubs, P: P1 };
}

// a line through points; k marks a corner that is rounded
const mapPath = (a) =>
  a
    .map((q, i) => {
      if (!i) return `M${q.x} ${q.y}`;
      if (!q.k || !a[i + 1]) return `L${q.x} ${q.y}`;
      const at = (n) => {
        const dx = n.x - q.x,
          dy = n.y - q.y,
          l = Math.hypot(dx, dy) || 1,
          r = Math.min(16, l / 2);
        return `${q.x + (dx / l) * r} ${q.y + (dy / l) * r}`;
      };
      return `L${at(a[i - 1])}Q${q.x} ${q.y} ${at(a[i + 1])}`;
    })
    .join('');

/**
 * Draws the map. z: section to show up close ('' = whole map). from: section it was in before; when given, the change
 * is animated.
 */
function drawMap(z = arg, from) {
  const el = $('map');
  if (!el || !el.offsetWidth) return;
  cancelAnimationFrame(mapFrame);
  if (!SH().includes(z)) z = '';
  if (from && !SH().includes(from)) from = '';
  const S0 = unit(),
    w = el.offsetWidth / S0,
    big = w >= 700,
    G = places(),
    PL = G.P,
    KV = SH(),
    H = G.pair ? (big ? 250 : 214) : big ? 150 : 128,
    c = z || from || '';
  // whole map: one line and small stops per section
  const pts = (k) => {
    const [x0, x1, y] = PL[k],
      o = B[k + 'a'].order;
    return o.map((x, i) => ({ x: w * (x0 + ((x1 - x0) * i) / (o.length - 1)), y: H * y, t: x }));
  };
  const upTo = (k) => {
    const n = B[k + 'a'].order.indexOf(cur(k + 'a'));
    return n < 0 ? B[k + 'a'].order.length - 1 : n;
  };
  const link = (x0, y0, x1, y1, k) => {
    const m = (x0 + x1) / 2;
    return `<path d="M${x0} ${y0}C${m} ${y0} ${m} ${y1} ${x1} ${y1}" stroke="var(--rule)"/>`;
  };
  const whole = (k) => {
    const a = pts(k),
      u = upTo(k);
    return `<g data-sec="${k}"><path d="M${a[0].x} ${a[0].y}H${a.at(-1).x}" stroke="var(--rule)"/>${u ? `<path class="dr" pathLength="1" d="M${a[0].x} ${a[0].y}H${a[u].x}" stroke="var(--ink)"/>` : ''}${a.map((q, i) => `<circle cx="${q.x}" cy="${q.y}" r="${i === u ? (big ? 8 : 5.5) : big ? 3.5 : 1.6}" ${i === u ? `stroke="var(--ink)" stroke-width="${big ? 5 : 4}"` : ''} fill="var(--up)"/>`).join('')}</g>`;
  };
  const mid = H * (G.pair ? 0.5 : 0.62),
    joins = G.hubs
      .map((h, i) => {
        const L = G.cols.length === 1 ? (i ? G.cols[0] : []) : G.cols[i],
          R = G.cols.length === 1 ? (i ? [] : G.cols[0]) : G.cols[i + 1];
        return (
          L.map((k) => link(w * PL[k][1], H * PL[k][2], w * h, mid, k)).join('') +
          R.map((k) => link(w * h, mid, w * PL[k][0], H * PL[k][2], k)).join('')
        );
      })
      .join('');
  const all =
    joins +
    KV.map(whole).join('') +
    G.hubs
      .map(
        (x) =>
          `<circle cx="${w * x}" cy="${mid}" r="${big ? 11 : 8}" fill="var(--up)" stroke="var(--ink)" stroke-width="4"/>`,
      )
      .join('');
  const secs = KV.map((k) => {
    const [x0, x1, y] = PL[k],
      // names below the line: LiD, and every second section when four stand side by side on a narrow map
      low =
        (k === 'lid' && G.pair && (!big || w < 900)) ||
        (G.cols.length > 3 &&
          (w < 900 || k === 'job') &&
          G.cols.findIndex((x) => x[0] === k) % 2 > 0 &&
          !G.cols.some((x) => x[1] && x.includes(k)) &&
          (!G.pair || k === 'job')),
      n = B[k + 'a'].order.length,
      bw = Math.max(w * (x1 - x0) + (big ? 40 : 16), big ? (k === 'lid' ? 260 : 190) : 92),
      x = Math.min(Math.max((w * (x0 + x1)) / 2 - bw / 2, 0), w - bw);
    return `<button class="mb${low ? ' low' : ''}" data-c="${k}" data-go="home" data-a="${k}" style="left:${rem(x)};top:${rem(H * y - (low ? 20 : 48))};width:${rem(bw)}" aria-description="${esc(t('Наблизити: {0}', COURSES[k].name))}"><span class="r">${badge(k)}${big ? `<b class="sm">${esc(COURSES[k].name)}</b>` : ''}<small>${done(k + 'a')} / ${n}</small></span></button>`;
  }).join('');
  // one section up close: rows of stations, the line turns at the edge like a serpentine
  let S = [],
    P1 = [],
    h = H,
    lab = '';
  if (c) {
    const a = pts(c),
      cols = w < 420 ? 3 : w < 700 ? 4 : w < 960 ? 5 : 6,
      cw = (w - 20) / cols,
      rh = big ? 134 : 120,
      u = upTo(c),
      start = {};
    let i = 0;
    for (const s of STEPS[c]) {
      start[i] = s.map;
      i += s.t.length;
    }
    a.forEach((q, i) => {
      const r = Math.floor(i / cols),
        j = i % cols,
        X = 10 + cw * (r % 2 ? cols - 1 - j : j) + cw / 2,
        Y = 40 + r * rh;
      S.push({ ...q, X, Y, i });
      P1.push(S.at(-1));
      if (j === cols - 1 && a[i + 1]) {
        const e = r % 2 ? 3 : w - 3,
          m = { x: (q.x + a[i + 1].x) / 2, y: q.y, X: e, k: 1 };
        P1.push({ ...m, Y }, { ...m, Y: Y + rh });
      }
    });
    h = 40 + Math.ceil(a.length / cols) * rh - 8;
    lab = S.map((q) => {
      const d = info(c + 'a', q.t).done;
      return `<button class="mst${d ? ' ok' : q.i === u ? ' now' : ''}" data-act="station" data-k="${c}a" data-t="${q.t}" style="left:${rem(q.X - cw / 2 + 5)};top:${rem(q.Y - 34)};width:${rem(cw - 10)};animation-delay:${q.i * 8}ms"><i>${start[q.i] ? t(start[q.i]) : ''}</i><b lang="de">${esc(nameOf(c + 'a', q.t))}</b>${big ? note(trOf(c + 'a', q.t)) : ''}</button>`;
    }).join('');
  }
  el.dataset.c = c;
  el.classList.toggle('near', !!z);
  $('mapbar').innerHTML = mapHint(z);
  el.innerHTML = `<svg width="${w * S0}" height="${Math.max(h, H) * S0}" viewBox="0 0 ${w} ${Math.max(h, H)}" aria-hidden="true"><g id="mAll">${all}</g>${c ? `<g id="mOne"><path stroke="var(--rule)"/><path stroke="var(--ink)"/>${S.map((q) => `<circle stroke="var(--ink)" fill="var(--${info(c + 'a', q.t).done ? 'af' : 'up'})"/>`).join('')}${S.map((q, i) => `<text x="${q.X}" y="${q.Y + 4.5}" text-anchor="middle" fill="var(--${info(c + 'a', q.t).done ? 'ao' : 'ink'})">${i + 1}</text>`).join('')}</g>` : ''}</svg><div class="msecs">${secs}</div><div class="msts" ${z ? '' : 'hidden'}>${lab}</div>`;
  const A = $('mAll'),
    O = $('mOne'),
    sec = el.querySelector('.msecs'),
    sts = el.querySelector('.msts'),
    fx = c ? (w * (PL[c][0] + PL[c][1])) / 2 : 0,
    fy = c ? H * PL[c][2] : 0,
    u = c ? upTo(c) : 0;
  // p: 0 is the whole map, 1 is the section up close
  const show = (p) => {
    el.style.height = rem(H + (h - H) * p);
    const tr = (u) => `translate(${(w / 2 - fx) * p * u}px,${(h / 2 - fy) * p * 0.4 * u}px) scale(${1 + p * 2.4})`;
    A.style.transformOrigin = `${fx}px ${fy}px`;
    sec.style.transformOrigin = `${fx * S0}px ${fy * S0}px`;
    A.style.transform = tr(1);
    sec.style.transform = tr(S0);
    A.style.opacity = sec.style.opacity = Math.max(0, 1 - p * 1.9);
    sec.style.visibility = p > 0.5 ? 'hidden' : '';
    if (!O) return;
    O.style.opacity = Math.min(1, p * 4);
    const at = (q) => ({ x: q.x + (q.X - q.x) * p, y: q.y + (q.Y - q.y) * p, k: q.k }),
      L = P1.map(at);
    const [a, b, ...x] = O.children,
      r = x.slice(0, S.length);
    x.slice(S.length).forEach((n) => (n.style.opacity = Math.max(0, p * 5 - 4)));
    a.setAttribute('d', mapPath(L));
    b.setAttribute('d', mapPath(L.slice(0, P1.indexOf(S[u]) + 1)));
    r.forEach((n, i) => {
      const q = at(S[i]);
      n.setAttribute('cx', q.x);
      n.setAttribute('cy', q.y);
      n.setAttribute('r', (big ? 3.5 : 1.6) + ((i === u ? 15 : 12) - (big ? 3.5 : 1.6)) * p);
      n.setAttribute('stroke-width', (i === u ? 5 : 2.5) * p);
    });
  };
  const still = from === undefined || matchMedia('(prefers-reduced-motion:reduce)').matches;
  mapNow = z;
  if (still) {
    show(z ? 1 : 0);
    return;
  }
  const t0 = performance.now(),
    ms = 650;
  sts.hidden = true;
  show(z ? 0 : 1);
  const step = (n) => {
    const x = Math.min(1, Math.max(0, (n - t0) / ms)),
      e = x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    show(z ? e : 1 - e);
    if (x < 1) mapFrame = requestAnimationFrame(step);
    else sts.hidden = !z;
  };
  mapFrame = requestAnimationFrame(step);
}

// follows the address: from the whole map to a section, back, or from one section to another
function zoomMap(z) {
  if (!SH().includes(z)) z = '';
  if (z === mapNow) return;
  if (z) {
    P.c = z;
    save();
  }
  drawMap(z, z ? '' : mapNow);
  document.querySelector('.route').scrollIntoView({ block: z ? 'start' : 'nearest', behavior: smooth() });
  (z ? document.querySelector('#mapbar button') : $('map').querySelector(`[data-a="${$('map').dataset.c}"]`))?.focus({
    preventScroll: true,
  });
}
