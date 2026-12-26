/** Word trainer: window of one word, own words, own pictures. */

/** Everything about one word: forms, examples, progress, picture, note, folders. */
function wordSheet(id) {
  const w = W[id];
  if (!w) return;
  const s = P.w[id],
    x = status(id),
    me = P.wp[id] || {},
    v = w.w.replace(/^(der|die|das|sich) /, '');
  sheetW(`<div class="r">${lv(w)}${x ? `<small class="wst ${x}">${t(STAT[x])}${s.d && !s.k ? ', ' + when(Math.max(0, s.d - Date.now())) : ''}</small>` : ''}<span class="sp"></span><button class="ico" data-act="shut" aria-label="${t('Закрити')}">${ic('close')}</button></div>
 <div class="wd">${pic(id, 'l')}<div class="sp"><b class="h2" lang="de">${wordHtml(w)}</b><p>${esc(w.ua)}</p><p class="r">${sayBtn(id)}${TTS ? `<button class="mini" data-act="say" data-w="${esc(id)}" data-slow="1">${t('Повільно')}</button>` : ''}</p></div></div>
 ${formLine(w) ? `<p class="fml" lang="de">${esc(formLine(w))}</p>` : ''}${w.ex ? exs([...(w.me ? [w.me] : []), [w.ex, w.exu]]) : ''}
 <div class="r wrap">${inDeck(id) ? `<button class="btn line sp" data-act="wOut" data-w="${esc(id)}">${t('Прибрати з карток')}</button>${s.d ? `<button class="btn line sp" data-act="wReset" data-w="${esc(id)}">${t('Почати спочатку')}</button>` : ''}` : `<button class="btn sp" data-act="wLearn" data-w="${esc(id)}">${t('Вчити')}</button>`}${x === 'done' ? '' : `<button class="btn line sp" data-act="wKnow" data-w="${esc(id)}">${t('Уже знаю')}</button>`}</div>
 <label class="fld"><small>${t('Моя асоціація')}</small><input id="wnote" data-w="${esc(id)}" maxlength="200" value="${esc(me.n || '')}" placeholder="${t('На що схоже? Що спадає на думку?')}"></label>
 <div class="r wrap"><button class="mini" data-act="wPics" data-w="${esc(id)}">${t('Змінити картинку')}</button>${w.my ? `<button class="mini" data-act="wEdit" data-w="${esc(id)}">${t('Змінити слово')}</button><button class="mini" data-act="wDel" data-w="${esc(id)}">${t('Видалити')}</button>` : !w.set ? '' : `<button class="mini" data-go="words" data-a="set/${w.set}">${t('Добірка: {0}', esc(SETS[w.set].n))}</button>`}<a class="mini r" target="_blank" rel="noopener" href="https://de.wiktionary.org/wiki/${encodeURIComponent(v)}">Wiktionary</a></div>
 ${P.wf.length ? `<p class="stepn">${t('Папки')}</p><div class="chips">${P.wf.map((f) => `<button data-act="wInF" data-w="${esc(id)}" data-f="${esc(f.id)}" aria-pressed="${f.w.includes(id)}">${esc(f.n)}</button>`).join('')}</div>` : ''}`);
}

/** Shows the word again after a change. */
const near = (id) => {
  wordSheet(id);
};

// after a change: refresh what lies under the dialog
const fresh = () => {
  if (view === 'words' && !C) render(1);
};

/** Form for a new word, or for editing the own word with this id. */
function newWord(v = {}, id = '') {
  sheetW(`${topX(t(id ? 'Змінити слово' : 'Нове слово'))}${field('nde', t('Німецькою, іменник з артиклем'), v.de, 1)}<p id="nhas" class="sm"></p>${field('nua', t('Переклад'), v.ua)}<a class="sm lnk" id="ndl" target="_blank" rel="noopener" href="https://www.deepl.com/translator">${t('Перекласти в DeepL')}</a>${field('nex', t('Приклад німецькою'), v.ex, 1)}${field('nexu', t('Переклад прикладу'), v.exu)}
 <div class="r wrap"><label class="fld sp"><small>${t('Рівень')}</small><select id="nl"><option value="">${t('Не знаю')}</option>${LEVELS_W.map((l) => `<option ${v.lvl === l ? 'selected' : ''}>${l}</option>`).join('')}</select></label>${P.wf.length && !id ? `<label class="fld sp"><small>${t('Папка')}</small>${folderSel({ id: 'nf', none: t('Без папки') })}</label>` : ''}</div>
 <button class="btn wide" data-act="wSave" data-w="${esc(id)}">${t('Зберегти')}</button>`);
  newHint();
}

/** While typing: tells whether the word is already in the dictionary and updates the DeepL link. */
function newHint() {
  const v = $('nde')?.value.trim();
  if (v === undefined) return;
  const q = norm(v),
    h = v && WL.find((id) => norm(id) === q || norm(id.replace(/^(der|die|das|sich) /, '')) === q);
  $('nhas').innerHTML = h
    ? `<button class="lnk" data-act="word" data-w="${esc(h)}">${t('Це слово вже є у словнику: {0}', esc(h))}</button>`
    : '';
  $('ndl').href =
    'https://www.deepl.com/translator#de/' + (P.lang === 'en' ? 'en' : 'uk') + '/' + encodeURIComponent(v);
}

/** Unique id for own words and folders. */
const newId = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/**
 * Saves an own word, adds it to the cards and returns its id. Lengths are limited because words can be imported.
 */
function putMy(c) {
  const id = newId('my_');
  P.my.unshift({
    id,
    de: c.de.slice(0, 120),
    ua: c.ua.slice(0, 200),
    ex: (c.ex || '').slice(0, 300),
    exu: (c.exu || '').slice(0, 300),
    lvl: LEVELS_W.includes(c.lvl) ? c.lvl : '',
  });
  const m = P.my[0];
  W[id] = { kind: 'm', w: m.de, ua: m.ua, ex: m.ex, exu: m.exu, lvl: m.lvl, my: 1, id };
  addWord(id);
  return id;
}

/** Window for choosing up to two drawings or a photo. */
function picPick(id) {
  const cur = isPhoto(picOf(id)) ? '' : picOf(id);
  sheetW(
    `${topX(t('Картинка-асоціація'))}<p class="mute sm">${t('Обери одну або дві. Чим дивніший звʼязок, тим краще запамʼятається.')}</p><div class="r wrap"><button class="mini" data-act="wPhoto" data-w="${esc(id)}">${t('Своє фото')}</button><button class="mini" data-act="wPicOff" data-w="${esc(id)}">${t('Як було')}</button><button class="btn" data-act="word" data-w="${esc(id)}">${t('Готово')}</button></div><div class="pics">${Object.keys(
      window.PICS,
    )
      .map(
        (n) =>
          `<button data-act="wPic" data-w="${esc(id)}" data-n="${n}" aria-label="${n.replace(/-/g, ' ')}" aria-pressed="${cur.split(' ').includes(n)}">${svgPic(n)}</button>`,
      )
      .join('')}</div><input type="file" id="wphoto" data-w="${esc(id)}" accept="image/*" hidden>`,
    'peek',
  );
}

/** Changes the own picture (p) or note (n) of a word and removes empty entries. */
const setWp = (id, o) => {
  const x = { ...P.wp[id], ...o };
  for (const k in x) if (x[k] === '' || x[k] === undefined) delete x[k];
  if (Object.keys(x).length) P.wp[id] = x;
  else delete P.wp[id];
  save();
};

// a photo stays in this browser, reduced to about 10 KB
async function photo(file, id) {
  try {
    const b = await createImageBitmap(file),
      k = Math.min(1, 320 / Math.max(b.width, b.height)),
      c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(b.width * k));
    c.height = Math.max(1, Math.round(b.height * k));
    const g = c.getContext('2d');
    g.fillStyle = '#fff';
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(b, 0, 0, c.width, c.height);
    setWp(id, { p: c.toDataURL('image/jpeg', 0.72) });
    wordSheet(id);
    fresh();
  } catch (e) {
    toast(t('Не вдалося відкрити це фото'), 'x');
  }
}
