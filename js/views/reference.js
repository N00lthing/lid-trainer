/** "Reference" tab: grammar tables, irregular verbs, search in both and in the official questions. */

// irregular verbs a beginner needs first
const FIRST = new Set(
  'sein haben werden können müssen dürfen wollen sollen mögen wissen gehen fahren kommen fliegen laufen bleiben essen trinken schlafen lesen sehen schreiben sprechen verstehen helfen geben nehmen finden bringen denken waschen beginnen stehen sitzen liegen treffen tragen heißen'.split(
    ' ',
  ),
);

/** Does an irregular verb belong to the level of course c? */
const lvl = (c, v) => c === 'b2' || (c === 'a1' ? FIRST.has(v[0]) : v[6] === '1');

/** Irregular verbs as arrays, format in data/theory/theory-verbs.js. */
const VERBS = window.IRREG.trim()
  .split('\n')
  .map((l) => l.split('|'));

// marks the part of a form that differs from the infinitive: gehen, ging, gegangen → g[ing], geg[ang]en
function diff(stem, form) {
  let a = 0,
    z = 0;
  while (a < stem.length && a < form.length && stem[a] === form[a]) a++;
  while (z < stem.length - a && z < form.length - a && stem.at(-1 - z) === form.at(-1 - z)) z++;
  if (a + z >= form.length && z && a < stem.length) z--;
  return a === stem.length
    ? esc(form)
    : esc(form.slice(0, a)) + '<em>' + esc(form.slice(a, form.length - z)) + '</em>' + esc(z ? form.slice(-z) : '');
}

/** HTML of [Präteritum, Perfekt] of a verb with the changed letters marked. */
function verbForms(v) {
  const [inf, pr, pe] = [v[0].replace(' (sich)', ''), v[2], v[3]],
    sep = pr.includes(' ') ? pr.split(' ').pop() : '',
    base = sep && inf.startsWith(sep) ? inf.slice(sep.length) : inf,
    stem = base.replace(/e?n$/, '');
  const p1 = pr
    .split(' / ')
    .map((f) => {
      const [h, ...r] = f.split(' ');
      return diff(stem, h) + (r.length ? ' ' + esc(r.join(' ')) : '');
    })
    .join(' / ');
  const m = pe.match(/^((?:hat|ist)(?: \/ (?:hat|ist))?)( sich)? (.+)$/),
    aux = m ? m[1].replace('ist', '<b>ist</b>') + (m[2] || '') + ' ' : '';
  const p2 =
    aux +
    (m ? m[3] : pe)
      .split(' / ')
      .map((x) => {
        let pre = '',
          mid = x,
          end = '';
        if (sep && mid.startsWith(sep)) {
          pre = sep;
          mid = mid.slice(sep.length);
        }
        if ((mid.startsWith('ge') && !stem.startsWith('ge')) || mid.startsWith('gege')) {
          pre += 'ge';
          mid = mid.slice(2);
        }
        if (mid.endsWith('en') && !mid.endsWith('ien')) {
          end = 'en';
          mid = mid.slice(0, -2);
        }
        return esc(pre) + diff(stem, mid) + esc(end);
      })
      .join(' / ');
  return [p1, p2];
}

/** Table of irregular verbs. */
const verbTable = (list) =>
  `<div class="tw"><table class="vb"><thead><tr><th>Infinitiv</th><th>Präteritum</th><th>Perfekt</th></tr></thead><tbody>${list
    .map((v) => {
      const [a, b] = verbForms(v),
        tr = P.lang === 'ua' ? v[4] : P.lang === 'en' ? v[5] : '';
      return `<tr><td>${esc(v[0])}<small>${esc(v[1])}${tr ? ' · ' + esc(tr) : ''}</small></td><td>${a}</td><td>${b}</td></tr>`;
    })
    .join('')}</tbody></table></div>`;

/** Collects all tables from the theory chapters of a course. */
function refData(c) {
  if (c === 'job')
    return window.JOB.map((x) => ({
      g: 'Готові фрази',
      n: x.n,
      tr: T([...x.tr, '']),
      t: [
        {
          c: '',
          h: ['Deutsch', t('Значення')].slice(0, P.lang === 'de' ? 1 : 2),
          r: [...x.f, ...x.a].map(([d, u, e]) => (P.lang === 'de' ? [d] : [d, P.lang === 'en' ? e : u])),
        },
      ],
      l: 'job/' + x.id,
    }));
  const out = [];
  CHAPTERS[c].flat().forEach((id) => {
    const x = chapter(c, id),
      tb = [];
    let h = '';
    for (const [k, y] of x.b) {
      if (k === 'h') h = T(y);
      if (k === 'tbl') tb.push({ c: h, h: y.h.map(T), r: y.r.map((r) => r.map(T)) });
    }
    if (tb.length) out.push({ g: 'Граматика', n: DE(x.n), tr: chapNote(x), t: tb, l: c + '/' + id });
  });
  return out;
}

/** Text in the search field, kept while the learner moves between tabs. */
let lq = '';

/** Search field and the container that search() fills. */
const reference = () =>
  `<label class="find">${ic('find')}<input id="lq" type="search" autocomplete="off" placeholder="${t('Шукати форму або правило')}" aria-label="${t('Шукати форму або правило')}" value="${esc(lq)}"></label><div id="res"></div>`;

/** One official question with its right answer. */
const catRow = (i) =>
  `<li><p class="mute sm">№${esc(i.num)}, ${esc(nameOf('lidb', i.t))}</p><p lang="de"><b>${esc(i.de)}</b></p>${i.tr ? `<p class="mute sm">${esc(i.tr)}</p>` : ''}${i.img ? `<img src="${esc(i.img)}" alt="" loading="lazy">` : ''}<p class="good" lang="de">${esc(i.o.find((o) => o.ok).t)}</p></li>`;

/** Fills the results for the text in lq. Runs on every key press. */
function search() {
  const el = $('res');
  if (!el) return;
  const q = lq.trim().toLowerCase(),
    has = (x) => plain(x).toLowerCase().includes(q),
    no = `<p class="mute">${t('Нічого не знайдено. Спробуй коротше слово або іншу форму.')}</p>`;
  if (view === 'words') {
    if (arg !== 'lid') return;
    if (!q) {
      el.innerHTML = '';
      return;
    }
    const num = q.replace('№', ''),
      f = B.lidb.items.filter(
        (i) =>
          i.num.toLowerCase() === num || (!/^\d+$/.test(num) && (has(i.de) || has(i.tr) || i.o.some((o) => has(o.t)))),
      );
    el.innerHTML = f.length
      ? `<section class="card"><h3>${t('Знайдено: {0}', f.length)}</h3><ul class="qa">${f.slice(0, 20).map(catRow).join('')}</ul></section>`
      : no;
    return;
  }
  const c = view,
    job = c === 'job',
    A = refData(c),
    vs = job ? [] : VERBS.filter((v) => (q || lvl(c, v)) && (!q || v.slice(0, 6).some(has))),
    key = `<p class="mute sm">${t('Кольором: зміна в корені. Жирним: Perfekt із sein.')}</p>`;
  if (q) {
    const f = A.map((x) => ({
      ...x,
      t:
        has(x.n) || has(x.tr)
          ? x.t
          : x.t.map((y) => ({ ...y, r: y.r.filter((r) => r.some(has)) })).filter((y) => y.r.length),
    })).filter((x) => x.t.length);
    el.innerHTML =
      (vs.length ? `<h2>${t('Неправильні дієслова')}</h2>${verbTable(vs.slice(0, 40))}${key}` : '') +
        f
          .map((x) => `<h2 lang="de">${esc(x.n)}</h2>${x.t.map((y) => table(y.h, y.r.slice(0, 30))).join('')}`)
          .join('') || no;
    return;
  }
  el.innerHTML =
    (job
      ? ''
      : `<h2>${t('Неправильні дієслова')}</h2>${verbTable(vs.slice(0, 6))}<details class="more"><summary>${t('Усі дієслова: {0}', vs.length)}</summary>${verbTable(vs.slice(6))}</details>${key}`) +
    [job ? 'Готові фрази' : 'Граматика']
      .map(
        (g) =>
          `<h2>${t(g)}</h2><div class="rows">${A.filter((x) => x.g === g)
            .map(
              (x) =>
                `<details class="acc"><summary><span class="sp"><b lang="de">${esc(x.n)}</b><small>${note(x.tr)}${job ? '' : pl(x.t.length, 'table')}</small></span></summary>${x.t.map((y) => (y.c ? `<h3>${fmt(y.c)}</h3>` : '') + table(y.h, y.r)).join('')}${x.l ? `<button class="btn line" data-go="theory" data-a="${x.l}">${t(job ? 'До теорії' : 'Пояснення до таблиць')}</button>` : ''}</details>`,
            )
            .join('')}</div>`,
      )
      .join('') +
    row({
      c: 'w',
      n: t('Словник'),
      s: t('Слова з артиклем, множиною й формами'),
      act: 'data-go="words" data-a="dict"',
    });
}
