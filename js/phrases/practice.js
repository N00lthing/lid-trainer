/** Phrases: the round of today and free practice, with four kinds of exercises. */

/**
 * The open round: q queue of {id, x exercise}, i position, n length at the start, ok and bad counters, free = practice
 * outside the plan, ret = where it was started. The answer to the current exercise is kept in a: {ok, text}.
 */
let U = null;

/** Exercise for each step of the repetition, from recognising to speaking freely. */
const PH_STEP = ['mean', 'gap', 'back', 'write', 'say', 'gap', 'say'];

/** Is there an exercise on the screen? */
const phBusy = () => !!U && U.i < U.q.length;

/** Starts a round. */
function phOpenRun(q, free) {
  if (!q.length) return;
  U = { q, i: 0, ok: 0, bad: 0, free, a: null, ret: location.hash.slice(1) || 'phrases' };
  go('phrases', 'run');
}

/** The round of today: repetitions first, then new phrases: read them all, recognise them, fill the gap. */
function phDaily() {
  const { d, f } = phQueue();
  phOpenRun([
    ...d.map((id) => ({ id, x: PH_STEP[P.ph[id].b] })),
    ...f.map((id) => ({ id, x: 'new' })),
    ...shuf(f).map((id) => ({ id, x: 'mean' })),
    ...shuf(f).map((id) => ({ id, x: 'gap' })),
  ]);
}

/** Free practice of one exercise. It moves a phrase forward only when the phrase is due, see phAnswer(). */
function phPractice(x, g) {
  let l = g ? window.PHRASES.find((y) => y.id === g).p.map((p) => p.id) : phStarted();
  if (!g && l.length < PH_NEW) l = PH_ORDER;
  const n = x === 'write' || x === 'say' ? 5 : 10;
  phOpenRun(
    shuf(l)
      .slice(0, n)
      .map((id, i) => ({ id, x: x === 'mean' && i % 2 ? 'back' : x })),
    1,
  );
}

/** The address changes: a round ends when its page is left. */
const leavePhrases = (to) => {
  if (to !== 'phrases/run' && U) {
    U = null;
    if (TTS) speechSynthesis.cancel();
  }
};

/** Options of an exercise: [text, right]. Wrong meanings come from groups that do not mean something similar. */
function phOptions({ id, x }) {
  const p = PH[id];
  if (x === 'gap')
    return shuf(
      p.g0
        .split('|')
        .slice(1)
        .map((o, i) => [o, !i]),
    );
  const text = (q) => (x === 'mean' ? T(q.m) : q.de),
    far = shuf(window.PHRASES.filter((g) => g !== p.g && !p.g.far.includes(g.id) && !g.far.includes(p.g.id)));
  return shuf([[text(p), true], ...far.slice(0, 3).map((g) => [text(shuf(g.p)[0]), false])]);
}

/** Compares spellings: lower case, ä = ae, only letters, digits and %. */
const phWords = (s) =>
  norm(s)
    .split(/[^\p{L}\d%]+/u)
    .filter(Boolean);

/** Does the text contain the phrase? Compares the beginnings of the words in k, in any order. */
const phUsed = (p, text) => {
  const l = phWords(text);
  return p.k.split(' ').every((k) => k.split('/').some((y) => l.some((w) => w.startsWith(norm(y)))));
};

/** The exercise on the screen, or the end of the round. */
function phRun() {
  if (!U) return null;
  if (!phBusy()) return phEnd();
  const it = U.q[U.i],
    p = PH[it.id],
    ask = {
      new: 'Новий вираз',
      mean: 'Що це означає?',
      back: 'Як це сказати німецькою?',
      gap: 'Заповни пропуск',
      write: 'Склади своє речення',
      say: 'Скажи вголос німецькою',
    }[it.x],
    sit = `<p class="card">${esc(T(p.s))}</p>`;
  U.a = null;
  if (['mean', 'back', 'gap'].includes(it.x)) it.o ??= phOptions(it);
  const body = {
    new: () => `<section class="card">${phBody(p)}</section>`,
    mean: () => `<h1 class="qs" lang="de">${esc(p.de)}</h1>`,
    back: () => `<h1 class="qs">${esc(T(p.m))}</h1>`,
    gap: () => `<h1 class="qs" lang="de">${gapQ(p.g0.split('|')[0])}</h1>`,
    write: () =>
      `<h1 class="qs" lang="de">${esc(p.de)}</h1><p class="r">${phReg(p)}<span class="mute sp">${esc(T(p.m))}</span></p>${sit}<textarea id="phT" rows="3" lang="de" autocapitalize="sentences" spellcheck="false" maxlength="300" placeholder="${t('Напиши німецькою')}" aria-label="${t('Склади своє речення')}"></textarea>`,
    say: () =>
      `${sit}<p>${t('Вислови це так: {0}', `<b>${esc(T(p.m))}</b>`)}</p><div id="phH"><button class="hint" data-act="phHint">${ic('bulb')}${t('Підказка')}</button></div><p id="phHeard" class="sm" role="status"></p>`,
  }[it.x]();
  const foot = {
    new: `<button class="btn sp" data-act="phNext">${t('Далі')}</button>`,
    write: `<button class="btn line" data-act="phShow">${t('Показати зразок')}</button><button class="btn sp" data-act="phCheck">${t('Перевірити')}</button>`,
    say: `${SR ? `<button class="btn line" data-act="phMic">${ic('mic')}${t('Мікрофон')}</button>` : ''}<button class="btn sp" data-act="phShow">${t('Показати зразок')}</button>`,
  }[it.x];
  return {
    tab: 'phrases',
    c: 'b2',
    quiz: 1,
    title: t('Вирази'),
    h: `<div class="qh"><button class="ico" data-act="phQuit" aria-label="${t('Вийти')}">${ic('close')}</button>${bar(U.i, U.q.length)}<b class="sm">${t('{0} з {1}', U.i + 1, U.q.length)}</b>${soundBtn()}</div>
 <div class="q"><p class="mute sm">${t(ask)}</p>${body}${it.o ? `<div class="opts">${it.o.map(([x], j) => `<button class="opt" data-act="phPick" data-n="${j}"><span class="sp" ${it.x === 'mean' ? '' : 'lang="de"'}>${esc(x)}</span></button>`).join('')}</div>` : ''}</div>${foot ? `<div class="foot" id="phF">${foot}</div>` : ''}`,
  };
}

/** Feedback under an exercise. own: the learner judges the answer, because the app cannot check free sentences. */
function phSheet(title, ok, own, extra = '') {
  const it = U.q[U.i],
    p = PH[it.id];
  $('phF')?.remove();
  $('main').insertAdjacentHTML(
    'beforeend',
    `<section class="fb ${ok ? 'ok' : 'bad'}" aria-live="polite"><div class="txt"><h2>${ic(ok ? 'ok' : own ? 'bulb' : 'x')}${title}</h2>${extra}
 <p class="r"><span class="sp"><b lang="de">${esc(p.de)}</b><br>${esc(T(p.m))}</span>${phSay(p.id, 'de')}</p><p class="r asc">${ic('bulb')}<span class="sp">${esc(T(p.h))}</span></p>
 <div class="exb"><small>${t(own ? 'Зразок' : 'Приклад')}</small><p class="r"><b class="sp" lang="de">${esc(p.ex)}</b>${phSay(p.id, 'ex')}</p>${P.lang === 'de' ? '' : `<small>${esc(T([...p.et, '']))}</small>`}</div>
 ${own ? `<p class="mute sm">${t('Граматику застосунок не перевіряє. Порівняй порядок слів і відмінок зі зразком та оціни себе.')}</p>` : ''}</div>
 <div class="acts">${own ? `<button class="btn line sp" data-act="phRate" data-v="0">${t('Ще повторю')}</button><button class="btn sp" data-act="phRate" data-v="1">${t('Вийшло')}</button>` : `<button class="btn sp" data-act="phNext">${t('Далі')}</button>`}</div></section>`,
  );
  if (!matchMedia('(pointer:coarse)').matches)
    $('main').querySelector('.acts .btn:last-child').focus({ preventScroll: true });
}

/** Counts an answer. A wrong one is asked again at the end, once more for every mistake. */
function phAnswer(ok) {
  const it = U.q[U.i],
    s = P.ph[it.id];
  play(ok ? 'ok' : 'bad');
  ok ? U.ok++ : U.bad++;
  if (!ok) U.q.push({ id: it.id, x: it.x });
  // practice outside the plan: a phrase not started stays new, a right answer before the day does not move it on
  if (U.free && (!s || (ok && s.d > Date.now()))) count(1, 0);
  else phGrade(it.id, ok);
}

/** Next exercise. */
function phGoOn() {
  if (!phBusy()) return;
  if (TTS) speechSynthesis.cancel();
  U.i++;
  if (!phBusy()) play('done');
  render();
  if (!phBusy()) checkAch();
}

/** Page at the end of a round. */
function phEnd() {
  const { d, f } = phQueue();
  return {
    tab: 'phrases',
    c: 'b2',
    title: t('Вирази'),
    back: 'phrases',
    h: `<div class="sum">${ARRIVE}<h1>${t('Коло пройдено!')}</h1><p class="mute">${t('Правильно: {0}, ще повторити: {1}.', U.ok, U.bad)} ${phToday()}</p></div>
 ${d.length || f.length ? `<button class="btn wide" data-act="phStart">${t('Продовжити')}</button>` : ''}<button class="btn line wide" data-go="${esc(U.ret === 'phrases/run' ? 'phrases' : U.ret)}">${t('До виразів')}</button>`,
  };
}

/** Listens to the answer. The first time it asks for consent, like the pronunciation check of the word cards. */
function phMic() {
  if (!P.wo?.mic) {
    ask(
      `${topX(t('Перевірка вимови'))}<p>${t('Скажи речення німецькою, а браузер його розпізнає. Для цього запис твого голосу може піти на сервери розробника браузера, наприклад Google.')}</p><button class="btn wide" data-act="phMicOk">${t('Дозволити й почати')}</button><button class="btn line wide" data-act="shut">${t('Не зараз')}</button>`,
      'sheet',
    );
    return;
  }
  const r = new SR(),
    it = U.q[U.i],
    p = PH[it.id],
    say = (h) => {
      // the learner may have gone on in the meantime
      if (U && U.q[U.i] === it && $('phHeard')) $('phHeard').innerHTML = h;
    };
  r.lang = 'de-DE';
  r.maxAlternatives = 3;
  say(t('Слухаю…'));
  r.onresult = (e) => {
    const a = [...e.results[0]].map((x) => x.transcript),
      good = a.find((x) => phUsed(p, x));
    say(
      good
        ? `<b class="good">${t('Чую «{0}». Вираз на місці!', esc(good))}</b>`
        : `<b class="badt">${t('Чую «{0}». Цього виразу не чутно, спробуй ще.', esc(a[0]))}</b>`,
    );
  };
  r.onerror = () => say(t('Не вийшло почути. Перевір мікрофон і мережу.'));
  r.onend = () => {
    if ($('phHeard')?.textContent === t('Слухаю…')) say('');
  };
  try {
    r.start();
  } catch (e) {}
}

/** Buttons of the phrases. Merged into ACT in js/app/boot.js. */
const PHACT = {
  phStart() {
    phDaily();
  },
  phFree(d) {
    phPractice(d.x, d.g);
  },
  phQuit() {
    go(...(U?.ret || 'phrases').split(/\/(.*)/));
  },
  /** Window of one phrase. */
  phOpen(d) {
    const s = P.ph[d.p],
      x = phStatus(d.p);
    ask(
      `${topX(t('Вираз'))}${s ? `<small class="wst ${x}">${t(STAT[x])}, ${when(Math.max(0, s.d - Date.now()))}</small>` : ''}${phBody(PH[d.p])}`,
      'sheet',
    );
    D.dataset.c = 'b2';
  },
  phSay(d) {
    // "…" is only a gap on paper
    speak(PH[d.p][d.f].replace(/\s*…\s*/g, ', ').replace(/^, |[, ]+$/g, ''));
  },
  /** Choice of an option. */
  phPick(d) {
    const it = U.q[U.i],
      j = +d.n;
    if (U.a) return;
    U.a = 1;
    const ok = it.o[j][1];
    phAnswer(ok);
    document.querySelectorAll('.opt').forEach((b, i) => {
      b.disabled = true;
      b.classList.add(it.o[i][1] ? 'ok' : i === j ? 'bad' : 'off');
      if (it.o[i][1] || i === j) b.insertAdjacentHTML('beforeend', ic(it.o[i][1] ? 'ok' : 'x'));
    });
    if (it.x === 'gap')
      document.querySelector('.qs').innerHTML = gapQ(PH[it.id].g0.split('|')[0], it.o.find((o) => o[1])[0]);
    phSheet(t(ok ? 'Правильно!' : 'Правильно так:'), ok);
  },
  phNext() {
    phGoOn();
  },
  phHint() {
    $('phH').innerHTML = `<p class="hint open">${ic('bulb')}<span lang="de">${esc(PH[U.q[U.i].id].de)}</span></p>`;
  },
  /** Checks whether the phrase is in the sentence. An empty field is left alone. */
  phCheck() {
    const el = $('phT'),
      v = el.value.trim();
    if (!v) {
      el.focus();
      return;
    }
    el.disabled = true;
    const ok = phUsed(PH[U.q[U.i].id], v);
    phSheet(
      t(ok ? 'Вираз на місці!' : 'Не бачу всього виразу'),
      ok,
      1,
      ok ? '' : `<p class="no">${t('Порівняй своє речення з виразом: можливо, бракує слова або є одрук.')}</p>`,
    );
  },
  phShow() {
    if ($('phT')) $('phT').disabled = true;
    phSheet(t('Порівняй зі зразком'), 1, 1);
  },
  /** The learner's own judgement about a free sentence. */
  phRate(d) {
    if (U.a) return;
    U.a = 1;
    phAnswer(!!+d.v);
    phGoOn();
  },
  phMic() {
    phMic();
  },
  phMicOk() {
    setOpt({ mic: 1 });
    D.close();
    phMic();
  },
};

document.addEventListener('keydown', (e) => {
  if (view !== 'phrases' || !phBusy() || U.a || D.open || !/^[1-4]$/.test(e.key)) return;
  const o = U.q[U.i].o;
  if (o?.[e.key - 1]) PHACT.phPick({ n: e.key - 1 });
});
