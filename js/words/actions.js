/** Word trainer: all its buttons, forms and keyboard shortcuts. */

/** Window with the card options. */
const optSheet = () => {
  const o = opt(),
    sw = (k, l, s) =>
      `<div class="card r"><span class="sp"><b>${l}</b>${s ? `<small>${s}</small>` : ''}</span>${switcher('wo-' + k, o[k], l)}</div>`;
  sheetW(`${topX(t('Налаштування карток'))}<p class="stepn">${t('Що спочатку')}</p>${seg(
    'data-wo-dir',
    [
      ['mix', t('Упереміш')],
      ['from', t('Німецьке')],
      ['to', t('Переклад')],
    ],
    o.dir,
    t('Що спочатку'),
  )}<p class="stepn">${t('Нових слів за коло')}</p>${seg(
    'data-wo-n',
    [
      [5, 5],
      [10, 10],
      [20, 20],
    ],
    o.n,
    t('Нових слів за коло'),
  )}
 ${sw('say', t('Озвучувати слова'))}${sw('ear', t('Картки на слух'), voice.de ? '' : t('Потрібен німецький голос у пристрої'))}${sw('all', t('Повторювати й вивчене'), t('Перевір себе перед іспитом'))}
 <div class="r wrap"><label class="fld sp"><small>${t('Рівень')}</small><select id="wol"><option value="">${t('Усі')}</option>${LEVELS_W.map((l) => `<option ${o.l === l ? 'selected' : ''}>${l}</option>`).join('')}</select></label>${`<label class="fld sp"><small>${t('Папка')}</small>${folderSel({ id: 'wof', all: 1, none: t('Усі'), v: o.f })}</label>`}</div>`);
};

/**
 * Actions of the word trainer: data-act="name" calls WACT.name(dataset, element). Merged into ACT in js/app/boot.js.
 */
const WACT = {
  word(d) {
    wordSheet(d.w);
  },
  say(d) {
    speak(W[d.w].w, d.slow);
  },
  /** Round button in a list. A word with progress is not removed by one tap, its window opens instead. */
  wToggle(d, b) {
    const s = P.w[d.w];
    if (s && (s.n || s.k)) {
      wordSheet(d.w);
      return;
    }
    if (s) delete P.w[d.w];
    else addWord(d.w);
    save();
    const li = b.closest('li'),
      at = [...li.parentElement.children].indexOf(li),
      ul = li.parentElement;
    li.outerHTML = wRow(d.w);
    if (!s) pour(ul.children[at]);
  },
  /** Learn the word (again). */
  wLearn(d) {
    const s = P.w[d.w];
    if (s?.k || s?.b >= LAST) P.w[d.w] = { b: 2, d: Date.now(), n: s.n };
    else addWord(d.w);
    save();
    toast(t('Додано до карток'));
    near(d.w);
    fresh();
  },
  /** Mark as already known. */
  wKnow(d) {
    P.w[d.w] = { ...(P.w[d.w] || { b: 0 }), k: 1 };
    save();
    near(d.w);
    fresh();
  },
  /** Remove from the cards, also from the open round. */
  wOut(d) {
    if (C && C.q[C.i] === d.w) {
      D.close();
      WACT.wCardOut();
      return;
    }
    if (C) C.q = C.q.filter((x, i) => i < C.i || x !== d.w);
    delete P.w[d.w];
    save();
    near(d.w);
    fresh();
  },
  wReset(d) {
    P.w[d.w] = { b: 0 };
    save();
    near(d.w);
    fresh();
  },
  /** Quick start: takes new words of a level, or of the learner's own level when none is given. */
  wQuick(d) {
    let l = d.l;
    const n = l ? 20 : 10,
      free = (x) => WL.filter((id) => W[id].lvl === x && !P.w[id] && wordOn(id));
    if (!l) {
      const u = deck()
        .filter((id) => !W[id].my && wordOn(id))
        .map((id) => W[id].lvl)
        .sort();
      l = [opt().l || u[u.length >> 1] || topLvl(), ...LEVELS_W].find((x) => free(x).length);
    }
    if (!l) return go('words', 'sets');
    if (opt().f || (opt().l && opt().l !== l)) P.wo = { ...opt(), f: '', l: '' };
    const a = free(l).slice(0, n);
    a.forEach(addWord);
    save();
    toast(t('Додано слів: {0}', a.length));
    if (view === 'words' && arg === 'cards') {
      C = null;
      go('words', 'learn');
    } else render(1);
  },
  /** Start a round with everything that is due now. */
  wStart() {
    K = null;
    const q = queue().q;
    if (q.length) startCards(q);
    else {
      toast(t('На зараз усе повторено'));
      go('words', 'learn');
    }
  },
  wQuit() {
    C = null;
    if (TTS) speechSynthesis.cancel();
    go('words', 'learn');
  },
  wFlip() {
    if ($('fc')?.dataset.drag) return;
    flip();
  },
  wYes() {
    rate(1);
  },
  wNo() {
    rate(0);
  },
  wUndo() {
    undo();
  },
  wType() {
    C.type = C.type ? 0 : 1;
    render(1);
  },
  wMic() {
    mic();
  },
  wMicOk() {
    setOpt({ mic: 1 });
    D.close();
    mic();
  },
  /** Remove the current card from the round and the deck; undo brings it back. */
  wCardOut() {
    if (cardsOver() || C.busy) return;
    const id = C.q[C.i],
      s = P.w[id];
    delete P.w[id];
    save();
    C.undo.push({
      i: C.i,
      id,
      prev: s,
      q: [...C.q],
      ok: C.ok,
      bad: C.bad,
      day: P.days[dkey()] || 0,
      reps: P.reps || 0,
    });
    C.q = C.q.filter((x, i) => i < C.i || x !== id);
    toast(t('Прибрано з карток. «Назад» поверне.'));
    render(1);
  },
  wOpts() {
    optSheet();
  },
  wStat(d) {
    ds = view === 'words' && wtab === 'dict' && ds === d.s ? '' : d.s;
    dn = 40;
    if (wtab === 'dict') render(1);
    else go('words', 'dict');
  },
  wLvl(d) {
    dl = dl === d.l ? '' : d.l;
    dn = 40;
    render(1);
  },
  wMoreRows() {
    dn += 60;
    dictList();
  },
  wSel() {
    sel = sel ? null : new Set();
    render(1);
  },
  pickRow(d, b) {
    if (!sel) return;
    sel.has(d.w) ? sel.delete(d.w) : sel.add(d.w);
    b.closest('li').outerHTML = wRow(d.w);
    const n = document.querySelector('.bulk b');
    if (n) n.textContent = sel.size;
  },
  /** Buttons for several selected words. */
  wBulk(d) {
    if (!sel.size) return;
    if (d.b === 'folder') {
      if (!P.wf.length) return newFolder('', [...sel]);
      sheetW(
        `${topX(t('До якої папки?'))}<div class="rows">${P.wf.map((f) => row({ icon: 'folder', n: esc(f.n), act: `data-act="wBulkF" data-f="${esc(f.id)}"` })).join('')}${row({ icon: 'plus', n: t('Нова папка'), act: 'data-act="wBulkF"' })}</div>`,
      );
      return;
    }
    for (const id of sel)
      if (d.b === 'learn') addWord(id);
      else if (d.b === 'know') P.w[id] = { ...(P.w[id] || { b: 0 }), k: 1 };
      else delete P.w[id];
    save();
    toast(t('Готово: {0}', pl(sel.size, 'word')));
    sel = null;
    render(1);
  },
  wBulkF(d) {
    if (!d.f) return newFolder('', [...sel]);
    const f = P.wf.find((x) => x.id === d.f);
    f.w = [...new Set([...f.w, ...sel])];
    save();
    sel = null;
    D.close();
    render(1);
    toast(t('Додано до папки'));
  },
  wNew(d) {
    newWord({ de: d.v || '' });
  },
  wEdit(d) {
    newWord(
      P.my.find((c) => c.id === d.w),
      d.w,
    );
  },
  /** Save the form of a new or edited word. */
  wSave(d) {
    const v = (k) => $(k)?.value.trim() || '',
      c = { de: v('nde'), ua: v('nua'), ex: v('nex'), exu: v('nexu'), lvl: v('nl') };
    if (!c.de || !c.ua) {
      toast(t('Потрібні слово й переклад'), 'x');
      return;
    }
    let id = d.w;
    if (id) {
      Object.assign(
        P.my.find((x) => x.id === id),
        c,
      );
      Object.assign(W[id], { w: c.de, ua: c.ua, ex: c.ex, exu: c.exu, lvl: c.lvl });
    } else {
      id = putMy(c);
      const f = P.wf.find((x) => x.id === v('nf'));
      if (f) f.w.push(id);
    }
    save();
    toast(t('Збережено'));
    fresh();
    picPick(id);
  },
  wDel(d) {
    sheetW(
      `<h2>${t('Видалити «{0}»?', esc(W[d.w].w))}</h2><p>${t('Слово, його картинка й прогрес зникнуть.')}</p><button class="btn wide hold" data-act="wDelOk" data-w="${esc(d.w)}">${ic('close')}<span>${t('Утримуй, щоб видалити')}</span></button><button class="btn line wide" data-act="word" data-w="${esc(d.w)}">${t('Повернутися')}</button>`,
    );
  },
  /** Delete an own word everywhere. */
  wDelOk(d) {
    const id = d.w;
    P.my = P.my.filter((c) => c.id !== id);
    P.wf.forEach((f) => (f.w = f.w.filter((x) => x !== id)));
    delete P.w[id];
    delete P.wp[id];
    delete W[id];
    forget();
    if (C) {
      C.q = C.q.filter((x, i) => i < C.i || x !== id);
      C.undo = [];
    }
    save();
    D.close();
    render(1);
  },
  wPics(d) {
    picPick(d.w);
  },
  /** Choose a drawing; the last two chosen are kept. */
  wPic(d, b) {
    let l = isPhoto(picOf(d.w)) || !P.wp[d.w]?.p ? [] : picOf(d.w).split(' ').filter(Boolean);
    l = l.includes(d.n) ? l.filter((x) => x !== d.n) : [...l, d.n].slice(-2);
    setWp(d.w, { p: l.join(' ') });
    D.querySelectorAll('.pics button').forEach((x) => x.setAttribute('aria-pressed', l.includes(x.dataset.n)));
    fresh();
  },
  wPicOff(d) {
    setWp(d.w, { p: '' });
    near(d.w);
    fresh();
  },
  wPhoto() {
    $('wphoto').click();
  },
  wInF(d, b) {
    const f = P.wf.find((x) => x.id === d.f);
    f.w = f.w.includes(d.w) ? f.w.filter((x) => x !== d.w) : [...f.w, d.w];
    save();
    b.setAttribute('aria-pressed', f.w.includes(d.w));
    fresh();
  },
  wFolder(d) {
    newFolder(d.f);
  },
  wFolderSave(d) {
    const n = $('fn').value.trim().slice(0, 60);
    if (!n) return;
    let f = P.wf.find((x) => x.id === d.f);
    if (f) f.n = n;
    else {
      f = { id: newId('f'), n, w: folderAdd || [] };
      P.wf.push(f);
    }
    folderAdd = null;
    sel = null;
    save();
    D.close();
    render(1);
  },
  wFolderDel(d) {
    sheetW(
      `<h2>${t('Видалити папку?')}</h2><p>${t('Слова й прогрес залишаться, зникне лише папка.')}</p><button class="btn wide hold" data-act="wFolderDelOk" data-f="${esc(d.f)}">${ic('close')}<span>${t('Утримуй, щоб видалити')}</span></button><button class="btn line wide" data-act="shut">${t('Повернутися')}</button>`,
    );
  },
  wFolderDelOk(d) {
    P.wf = P.wf.filter((f) => f.id !== d.f);
    if (opt().f === d.f) P.wo.f = '';
    save();
    D.close();
    go('words', 'sets');
  },
  /** Learn only the words of one folder. */
  wLearnF(d) {
    const c0 = coreOf(d.f);
    if (c0) P.wc[c0.lvl] = 1;
    folder(d.f).w.forEach((id) => {
      if (W[id] && !P.w[id]) addWord(id);
    });
    setOpt({ f: d.f });
    const q = queue().q;
    if (q.length) startCards(q);
    else {
      toast(t('На зараз усе повторено'));
      go('words', 'learn');
    }
  },
  wShare(d) {
    shareFolder(P.wf.find((f) => f.id === d.f));
  },
  wCopy() {
    const e = $('shl');
    e.select();
    navigator.clipboard?.writeText(e.value).then(
      () => toast(t('Скопійовано')),
      () => document.execCommand('copy'),
    );
  },
  /** Accept a shared folder. */
  wGot() {
    const o = got;
    if (!o) return;
    const ids = [
      ...o.w,
      ...o.m.map(
        ([de, ua, ex, exu, lvl]) => P.my.find((m) => norm(m.de) === norm(de))?.id || putMy({ de, ua, ex, exu, lvl }),
      ),
    ];
    o.w.forEach((id) => {
      if (!P.w[id]) addWord(id);
    });
    const f = { id: newId('f'), n: o.n || t('Нова папка'), w: [...new Set(ids)] };
    P.wf.push(f);
    got = null;
    save();
    go('words', 'folder/' + f.id);
  },
  /** Add all words of a level to the cards. */
  wAddCore(d) {
    const f = coreOf(d.f),
      l = f.w.filter((id) => !P.w[id]);
    l.forEach(addWord);
    P.wc[f.lvl] = 1;
    save();
    toast(t('Додано слів: {0}', l.length));
    morph('melt', () => render(1));
  },
  /** Remove those words of a level that have not been answered yet. */
  wDropCore(d) {
    const f = coreOf(d.f),
      l = f.w.filter((id) => P.w[id] && !P.w[id].n && !P.w[id].k);
    l.forEach((id) => delete P.w[id]);
    if (!f.w.some((id) => P.w[id])) delete P.wc[f.lvl];
    save();
    toast(t('Прибрано слів: {0}', l.length));
    morph('melt', () => render(1));
  },
  wAddSet(d) {
    const l = SETS[d.s].w.filter((id) => !P.w[id]);
    l.forEach(addWord);
    save();
    toast(t('Додано слів: {0}', l.length));
    morph('melt', () => render(1));
  },
  /** Decision in the word picker. */
  wPick(d) {
    const id = K.q[K.i];
    flyOff($('fc'), +d.v ? 1 : -1, d.vx);
    if (+d.v) P.w[id] = { b: 0, k: 1 };
    else {
      addWord(id);
      K.a++;
      const f = coreOf(K.s);
      if (f) P.wc[f.lvl] = 1;
    }
    save();
    K.i++;
    render(1);
    checkAch();
  },
  wForms(d) {
    start(d.s ? wTasks(SETS[d.s].w, false) : poolTasks(false), { k: 'wb' });
  },
  wGaps() {
    start(poolTasks(true), { k: 'wb' });
  },
  wPair(d, b) {
    pair(d, b);
  },
  wPairs() {
    newPairs();
    render(1);
  },
  wPlay() {
    if (H.on) {
      hStop();
      render(1);
    } else hGo();
  },
  wSkip() {
    const on = H.on;
    hStop();
    H.i = (H.i + 1) % H.l.length;
    on ? hGo() : render(1);
  },
  wCross() {
    X = newCross();
    render(1);
  },
  wClue(d) {
    X.s = +d.k;
    render(1);
    $('cwi')?.focus();
  },
  wUml(d) {
    const e = $('cwi');
    e.value += d.c1;
    e.focus();
  },
  wTell() {
    crossTry(1);
  },
  wRead() {
    P.rt = $('rt').value.slice(0, 2e4);
    save();
    if (P.rt.trim()) go('words', 'read/own');
  },
  /** Read the text aloud sentence by sentence, or stop. */
  wReadSay() {
    const s = speechSynthesis.speaking;
    speechSynthesis.cancel();
    if (!s)
      $('rtx')
        .innerText.replace(/\s+/g, ' ')
        .split(/(?<=[.!?])\s/)
        .forEach((x) => speak(x, 0, 'de', () => {}));
  },
  /** Tap on a word in a text: its window, or a form for a new word. */
  wTok(d) {
    const id = lookup(d.v);
    if (id) return wordSheet(id);
    newWord({ de: d.v, ex: sentence(d.v) });
  },
  wMore() {
    sheetW(
      `${topX(t('Імпорт і експорт'))}<p class="mute sm">${t('Скопіюй стовпці з Excel або вибери файл CSV чи TXT. Порядок: німецьке слово, переклад, приклад, переклад прикладу.')}</p><textarea id="imp" rows="5" placeholder="der Hammer; молоток" aria-label="${t('Слова для імпорту')}"></textarea>${P.wf.length ? `<label class="fld"><small>${t('Папка')}</small>${folderSel({ id: 'impf', none: t('Без папки') })}</label>` : ''}<div class="r wrap"><button class="btn sp" data-act="wImp">${t('Додати слова')}</button><button class="btn line sp" data-act="wImpF">${t('Вибрати файл')}</button></div><input type="file" id="impfile" accept=".csv,.txt,.tsv,text/plain,text/csv" hidden><hr>${row({ icon: 'save', n: t('Зберегти мої картки як CSV'), s: pl(deck().length, 'word'), act: 'data-act="wExp"' })}`,
    );
  },
  wImp() {
    importWords($('imp').value, $('impf')?.value);
  },
  wImpF() {
    $('impfile').click();
  },
  wExp() {
    saveFile('woerter-' + dkey() + '.csv', csv(deck()), 'text/csv');
  },
};
for (const k of ['say', 'ear', 'all'])
  WACT['wo-' + k] = (d, b) => {
    setOpt({ [k]: opt()[k] ? 0 : 1 });
    b.setAttribute('aria-checked', !!opt()[k]);
  };

/** Words that go into the folder being created. */
let folderAdd = null;

/** Form for a new folder or a new name. */
function newFolder(id = '', add = null) {
  folderAdd = add;
  const f = P.wf.find((x) => x.id === id);
  sheetW(
    `${topX(t(f ? 'Перейменувати' : 'Нова папка'))}${field('fn', t('Назва папки'), f?.n || '')}<button class="btn wide" data-act="wFolderSave" data-f="${esc(id || '')}">${t('Зберегти')}</button>`,
  );
  $('fn').focus();
}

/** The sentence of the text that contains the word, used as its example. */
const sentence = (v) =>
  ($('rtx')?.innerText || '')
    .split(/(?<=[.!?])\s+|\n+/)
    .find((s) => new RegExp('(?<!\\p{L})' + esr(v) + '(?!\\p{L})', 'u').test(s))
    ?.trim()
    .slice(0, 300) || '';
document.addEventListener('submit', (e) => {
  e.preventDefault();
  if (e.target.id === 'typ') typed();
  if (e.target.id === 'cwf') crossTry();
});
document.addEventListener('input', (e) => {
  const i = e.target.id;
  if (i === 'dq') {
    dq = e.target.value;
    dn = 40;
    dictList();
  } else if (i === 'nde') newHint();
  else if (i === 'wnote') setWp(e.target.dataset.w, { n: e.target.value.trim() });
});
document.addEventListener('change', (e) => {
  const x = e.target,
    i = x.id;
  if (i === 'wol') setOpt({ l: x.value });
  else if (i === 'wof') setOpt({ f: x.value });
  else if (i === 'wphoto' && x.files[0]) photo(x.files[0], x.dataset.w);
  else if (i === 'impfile' && x.files[0]) {
    const f = $('impf')?.value;
    x.files[0].text().then((s) => importWords(s, f));
  }
});
document.addEventListener('keydown', (e) => {
  if (view !== 'words' || D.open || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (arg === 'cards' && C && !cardsOver()) {
    const k = e.key;
    if (k === ' ') {
      if (e.target.closest('button:not(.front)')) return;
      flip();
    } else if (k === 'ArrowRight') C.open ? rate(1) : flip();
    else if (k === 'ArrowLeft') C.open ? rate(0) : flip();
    else if (k === 'ArrowDown') WACT.wCardOut();
    else if (k === 'Backspace' || (k === 'z' && (e.ctrlKey || e.metaKey))) undo();
    else if (k === 'k' && !e.ctrlKey && !e.metaKey) WACT.wType();
    else return;
    e.preventDefault();
  } else if (arg.startsWith('pick/') && K?.q[K.i] && (e.key === 'ArrowRight' || e.key === 'ArrowLeft'))
    WACT.wPick({ v: e.key === 'ArrowRight' ? 1 : 0 });
});

// press and hold the loudspeaker: slow speech
let hold = 0;
document.addEventListener('pointerdown', (e) => {
  const b = e.target.closest?.('.say-b');
  if (!b) return;
  hold = setTimeout(() => {
    hold = 0;
    speak(W[b.dataset.w].w, 1);
    b.dataset.held = 1;
  }, 450);
});
document.addEventListener('pointerup', () => {
  clearTimeout(hold);
});
document.addEventListener(
  'click',
  (e) => {
    const b = e.target.closest?.('.say-b');
    if (b?.dataset.held) {
      delete b.dataset.held;
      e.stopPropagation();
      e.preventDefault();
    }
  },
  true,
);

// text shared from another app (Android, installed version) opens as a new word
function sharedText() {
  const s = new URLSearchParams(location.search).get('text');
  if (!s) return;
  history.replaceState(history.state, '', location.origin + location.pathname + '#words/dict');
  const v = s
    .trim()
    .split(/\s+https?:/)[0]
    .trim()
    .replace(/^["„“”«]+|["“”»]+$/g, '')
    .trim();
  route();
  v.split(/\s+/).length <= 4 ? newWord({ de: v }) : ((P.rt = v.slice(0, 2e4)), save(), go('words', 'read/own'));
}
