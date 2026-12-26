/** Word trainer: dictionary with search and filters. */

/** Search text, level filter, status filter, number of rows shown. */
let dq = '',
  dl = '',
  ds = '',
  dn = 40;

/** "Dictionary" tab: search field and filters. */
const dictTab =
  () => `<label class="find">${ic('find')}<input id="dq" type="search" autocomplete="off" placeholder="${t('Німецькою або своєю мовою')}" aria-label="${t('Шукати слово')}" value="${esc(dq)}"></label>
 <div class="chips" role="group" aria-label="${t('Рівень')}">${LEVELS_W.map((l) => `<button data-act="wLvl" data-l="${l}" aria-pressed="${dl === l}">${l}</button>`).join('')}${[
   ['learn', 'Вчу'],
   ['known', 'Знаю'],
   ['done', 'Вивчено'],
   ['none', 'Не взяті'],
   ['my', 'Мої'],
 ]
   .map(([k, l]) => `<button data-act="wStat" data-s="${k}" aria-pressed="${ds === k}">${t(l)}</button>`)
   .join('')}</div>
 <div class="r wrap"><button class="mini r" data-act="wNew">${ic('plus')}${t('Додати слово')}</button><button class="mini" data-act="wSel">${t(sel ? 'Скасувати вибір' : 'Вибрати кілька')}</button><button class="mini" data-act="wMore">${t('Імпорт і експорт')}</button></div><div id="dict"></div>`;

/** Makes spellings comparable: ä = ae, ß = ss, no apostrophes, lower case. */
const norm = (s) =>
  String(s)
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/[ʼ'’`]/g, '')
    .trim();

/**
 * Search in three ranks: the word begins with the text, the translation does, the text is somewhere inside or in
 * another form.
 */
function dictFind(x = dq, lvl = dl, stat = ds) {
  const q = norm(x),
    r = [[], [], []];
  for (const id of allIds()) {
    const w = W[id],
      s = status(id);
    if (lvl && w.lvl !== lvl) continue;
    if (stat === 'my' ? !w.my : stat === 'none' ? s : stat && (s === 'new' ? 'learn' : s) !== stat) continue;
    if (!q) {
      r[0].push(id);
      continue;
    }
    const a = norm(w.w.replace(/^(der|die|das|sich) /, '')),
      b = norm(w.ua);
    if (a.startsWith(q) || norm(w.w) === q) r[0].push(id);
    else if (b.split(/[ ,(]+/).some((x) => x.startsWith(q)) || b.startsWith(q)) r[1].push(id);
    else if (a.includes(q) || formsOf(w).some((f) => f && norm(f).startsWith(q))) r[2].push(id);
  }
  return r.flat();
}

/** Redraws only the results, so that the search field keeps the focus. */
function dictList() {
  const el = $('dict');
  if (!el) return;
  const l = dictFind();
  el.innerHTML =
    (l.length
      ? `<p class="mute sm">${t('Знайдено: {0}', l.length)}</p>${wList(l.slice(0, dn))}${l.length > dn ? `<button class="btn line wide" data-act="wMoreRows">${t('Показати ще')}</button>` : ''}`
      : `<section class="card"><p>${t('Такого слова тут ще немає.')}</p>${dq.trim() ? `<button class="btn wide" data-act="wNew" data-v="${esc(dq.trim())}">${t('Додати «{0}» як своє', esc(dq.trim()))}</button>` : ''}</section>`) +
    (sel
      ? `<div class="foot bulk"><b class="sp">${sel.size}</b><button class="btn" data-act="wBulk" data-b="learn">${t('Вчити')}</button><button class="btn line" data-act="wBulk" data-b="know">${t('Знаю')}</button><button class="btn line" data-act="wBulk" data-b="folder">${t('До папки')}</button><button class="btn line" data-act="wBulk" data-b="out">${t('Прибрати')}</button></div>`
      : '');
}
