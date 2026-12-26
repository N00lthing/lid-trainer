/** Word trainer: small pieces shared by its screens. */

/** Level label of a word. */
const lv = (w) =>
  w.lvl ? `<i class="lv" data-l="${esc(w.lvl[0] === 'A' ? 'a1' : w.lvl.toLowerCase())}">${esc(w.lvl)}</i>` : '';

/** Drawing by name from data/words/pics.js. */
const svgPic = (n) =>
  has(window.PICS, n) ? `<svg viewBox="0 0 32 32" aria-hidden="true">${window.PICS[n]}</svg>` : '';

/** Accepts only small embedded images, because pictures can also come from a restored file. */
const isPhoto = (p) => /^data:image\/(webp|jpeg|png);base64,[\w+/=]+$/.test(p || '');

/** Picture of a word: the learner's own one or the default. */
const picOf = (id) => P.wp[id]?.p ?? W[id]?.pic ?? '';

// a short funny clip in place of the drawing, only on large cards, unless the learner chose an own picture or wants less motion
const clipOf = (id) =>
  window.CLIPS?.[id] && !P.wp[id]?.p && (CLIPS[id][3] || !matchMedia('(prefers-reduced-motion:reduce)').matches)
    ? CLIPS[id]
    : null;

/** Picture of a word as HTML. cl: 'l' large (may be a clip), 'mid' for sets, '' for lists. */
function pic(id, cl = '') {
  const c = cl === 'l' && clipOf(id);
  if (c)
    return `<span class="wp l clip"${c[3] ? ` style="--r:${+c[3]}"` : ''}><img src="assets/clips/${c[0]}.webp" alt="" data-w="${esc(id)}"></span>`;
  const p = picOf(id);
  return isPhoto(p)
    ? `<span class="wp ${cl}"><img src="${p}" alt=""></span>`
    : `<span class="wp ${cl}">${String(p).split(' ').slice(0, 2).map(svgPic).join('') || ic('word')}</span>`;
}

/** The word with its article in the colour of the gender. */
const wordHtml = (w) => {
  const m = w.w.match(/^(der|die|das) (.+)$/);
  return m ? `<span class="art-${m[1]}">${m[1]}</span> ${esc(m[2])}` : esc(w.w);
};

/** Words selected in the dictionary (Set), or null when selection is off. */
let sel = null;

/** One word in a list. */
const wRow = (id) => {
  const w = W[id],
    s = status(id),
    on = sel && sel.has(id);
  return `<li class="wr${on ? ' on' : ''}"><button class="wr-m" data-act="${sel ? 'pickRow' : 'word'}" data-w="${esc(id)}" ${sel ? `aria-pressed="${!!on}"` : ''}>${pic(id, 's')}<span class="sp"><b lang="de">${wordHtml(w)}</b><small>${esc(w.ua)}</small></span>${s ? `<small class="wst ${s}">${t(STAT[s])}</small>` : ''}${lv(w)}</button>${sel ? '' : `<button class="ico" data-act="wToggle" data-w="${esc(id)}" aria-pressed="${!!s}" aria-label="${t(s ? 'Прибрати з карток' : 'Вчити це слово')}">${ic(s ? 'ok' : 'plus')}</button>`}</li>`;
};

/** List of words. */
const wList = (l) => `<ul class="wl">${l.map(wRow).join('')}</ul>`;

/** Drop-down list of folders. */
const folderSel = (o) =>
  `<select id="${o.id}">${o.none ? `<option value="">${o.none}</option>` : ''}${[...(o.all ? [...CORE, ...PACKS] : []), ...P.wf].map((f) => `<option value="${esc(f.id)}" ${f.id === o.v ? 'selected' : ''}>${esc(f.n)}</option>`).join('')}</select>`;

/** Labelled text field. de: a field for German text. */
const field = (id, l, v = '', de) =>
  `<label class="fld"><small>${l}</small><input id="${id}" value="${esc(v)}" autocomplete="off" ${de ? 'lang="de" autocapitalize="off" spellcheck="false"' : ''}></label>`;

/** Title of a window with a close button. */
const topX = (l) =>
  `<div class="r"><b class="h2 sp">${l}</b><button class="ico" data-act="shut" aria-label="${t('Закрити')}">${ic('close')}</button></div>`;

/** Opens a window in the colours of the word trainer. */
const sheetW = (h, cl = 'sheet') => {
  ask(h, cl);
  D.dataset.c = 'w';
};
