/** Word trainer: a round of cards, with flipping, swiping, typing and pronunciation. */

/** The current round: q queue, i position, undo history, ok and bad counters, type = answers are typed. */
let C = null;

/** Is there no card left? */
const cardsOver = () => !C || C.i >= C.q.length;

/**
 * What the front shows: from = German, to = translation, ear = only sound. "mix" changes with the step of the word.
 */
function dirOf(id) {
  const o = opt(),
    b = P.w[id]?.b || 0;
  if (C.type) return 'to';
  if (o.dir !== 'mix') return o.dir;
  if (!P.w[id]?.d) return 'from';
  return ['from', 'to', o.ear && voice.de ? 'ear' : 'from'][b % 3];
}

/** Starts a round with these words. */
function startCards(q) {
  C = {
    q: [...q],
    i: 0,
    n: q.length,
    undo: [],
    ok: 0,
    bad: 0,
    open: 0,
    type: C?.type || 0,
    ret: location.hash || '#words',
  };
  if (!q.length) {
    C = null;
    return;
  }
  if (location.hash === '#words/cards') render();
  else go('words', 'cards');
}

/** The card on the screen. The next one is already drawn under it. */
WV.cards = () => {
  if (!C) {
    return null;
  }
  if (cardsOver()) return { quiz: 0, back: 'words/learn', h: cardsEnd() };
  const id = C.q[C.i],
    w = W[id];
  C.dir = dirOf(id);
  C.open = 0;
  C.typed = null;
  return {
    quiz: 1,
    h: `<div class="qh"><button class="ico" data-act="wQuit" aria-label="${t('Вийти')}">${ic('close')}</button>${bar(C.i, C.q.length)}<b class="sm">${t('{0} з {1}', C.i + 1, C.q.length)}</b><button class="ico" data-act="wOpts" aria-label="${t('Налаштування карток')}">${ic('set')}</button></div>
 <div class="deck">${nextCard(C.q[C.i + 1] && W[C.q[C.i + 1]] ? frontFace(C.q[C.i + 1], dirOf(C.q[C.i + 1])) : '')}<div class="fc" id="fc" data-w="${esc(id)}">${frontFace(id, C.dir)}<div class="face back" hidden>${backSide(w, id)}</div><b class="stamp yes">${t('Знаю')}</b><b class="stamp no">${t('Ще вчу')}</b></div></div>
 ${C.type ? `<form class="r typ" id="typ"><input id="tin" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${t('Напиши німецькою')}" aria-label="${t('Напиши німецькою')}"><button class="btn">${t('Перевірити')}</button></form>` : ''}
 <p id="heard" class="sm" role="status"></p>
 <div class="r rate"><button class="btn no sp" data-act="wNo">${ic('x')}${t('Ще вчу')}</button><button class="btn yes sp" data-act="wYes">${ic('ok')}${t('Знаю')}</button></div>
 <div class="tools"><button data-act="wUndo" ${C.undo.length ? '' : 'disabled'}>${ic('undo')}<small>${t('Назад')}</small></button><button data-act="wType" aria-pressed="${!!C.type}">${ic('key')}<small>${t('Писати')}</small></button>${SR ? `<button data-act="wMic">${ic('mic')}<small>${t('Вимовити')}</small></button>` : ''}<button data-act="word" data-w="${esc(id)}">${ic('book')}<small>${t('Про слово')}</small></button><button data-act="wCardOut">${ic('close')}<small>${t('Прибрати')}</small></button></div>`,
    after() {
      swipe($('fc'));
      for (const k of [id, C.q[C.i + 1]]) {
        const c = clipOf(k);
        if (c) new Image().src = `assets/clips/${c[0]}.webp`;
      }
      if (C.type && !matchMedia('(pointer:coarse)').matches) $('tin').focus();
      const o = opt();
      if (C.dir === 'ear' || (C.dir === 'from' && o.say)) speak(w.w);
    },
  };
};

/** Front of a card with its frame. */
const frontFace = (id, dir) => {
  const w = W[id];
  return `<button class="face front" data-act="wFlip"><span class="r">${lv(w)}<small class="sp">${t(P.w[id]?.d || P.w[id]?.k ? 'Повторення' : 'Нове слово')}</small></span>${front(w, id, dir)}<small class="mute">${t('Торкнись, щоб перевернути')}</small></button>`;
};

/** Content of the front for each direction. */
const front = (w, id, dir) =>
  dir === 'ear'
    ? `<span class="big ear">${ic('vol')}</span><span class="mute">${t('Послухай і згадай значення')}</span>`
    : dir === 'to'
      ? `${pic(id, 'l')}<b class="big">${esc(w.ua)}</b>`
      : `<b class="big" lang="de">${wordHtml(w)}</b>`;

/** Back of a card: picture, word, forms, examples, own note. */
const backSide = (w, id) =>
  `${pic(id, 'l')}<div class="fcard"><div class="r">${lv(w)}<span class="sp"></span>${sayBtn(id)}</div><b class="big" lang="de">${wordHtml(w)}</b><p>${esc(w.ua)}</p>${formLine(w) ? `<p class="sm forms" lang="de">${esc(formLine(w))}</p>` : ''}${w.me ? `<div class="exb"><b lang="de">${esc(w.me[0])}</b>${w.me[1] ? `<small>${esc(w.me[1])}</small>` : ''}</div>` : ''}${w.ex ? `<div class="exb"><b lang="de">${esc(w.ex)}</b>${w.exu ? `<small>${esc(w.exu)}</small>` : ''}</div>` : ''}${P.wp[id]?.n ? `<p class="sm asc">${ic('bulb')}<span>${esc(P.wp[id].n)}</span></p>` : ''}</div>`;

/** Turns the card over. */
function flip() {
  const f = $('fc');
  if (!f) return;
  C.open = !C.open;
  f.classList.remove('turn');
  void f.offsetWidth;
  f.classList.add('turn');
  f.querySelector('.front').hidden = !!C.open;
  f.querySelector('.back').hidden = !C.open;
  if (C.open && opt().say && C.dir !== 'ear') speak(W[C.q[C.i]].w);
}

// v: speed of a swipe; buttons and keys wait a moment, so that a double tap does not grade the next card unseen
function rate(ok, v) {
  if (cardsOver() || (C.busy && v === undefined)) return;
  const id = C.q[C.i],
    prev = P.w[id] ? { ...P.w[id] } : null,
    f = $('fc');
  C.undo.push({
    i: C.i,
    id,
    prev,
    q: [...C.q],
    ok: C.ok,
    bad: C.bad,
    day: P.days[dkey()] || 0,
    reps: P.reps || 0,
    out: ok ? 1 : -1,
  });
  if (C.undo.length > 20) C.undo.shift();
  const first = !prev?.d && !prev?.k;
  grade(id, ok);
  ok ? C.ok++ : C.bad++;
  play(ok ? 'ok' : 'bad');
  // a wrong card comes back after a few others, a new one once more at the end
  if (!ok) C.q.splice(Math.min(C.q.length, C.i + 5), 0, id);
  else if (first) C.q.push(id);
  flyOff(f, ok ? 1 : -1, v);
  const c = C;
  C.busy = 1;
  setTimeout(() => (c.busy = 0), 240);
  C.i++;
  if (cardsOver()) play('done');
  render(1);
  checkAch();
}

/** Takes back the last answer with everything it changed. */
function undo() {
  if (!C || C.busy) return;
  const u = C.undo.pop();
  if (!u) return;
  rise = [0, u.out || 0];
  if (u.prev) P.w[u.id] = u.prev;
  else delete P.w[u.id];
  C.q = u.q;
  C.i = u.i;
  C.ok = u.ok;
  C.bad = u.bad;
  P.days[dkey()] = u.day;
  P.reps = u.reps;
  save();
  render(1);
}

/** Page at the end of a round. */
function cardsEnd() {
  const nx = deck()
      .filter(inFilter)
      .map((id) => P.w[id])
      .filter((s) => s.d)
      .map((s) => s.d)
      .sort((a, b) => a - b)[0],
    more = queue().q.length;
  return `<div class="sum">${ARRIVE}<h1>${t('Коло пройдено!')}</h1><p class="mute">${t('«Знаю»: {0}, «Ще вчу»: {1}.', C.ok, C.bad)}${nx ? ' ' + t('Наступна картка {0}.', when(Math.max(0, nx - Date.now()))) : ''}</p></div>
 ${more ? `<button class="btn wide" data-act="wStart">${t('Ще коло: {0}', pl(more, 'card'))}</button>` : `<button class="btn wide" data-act="wQuick" data-l="">${t('Додати ще 10 слів')}</button>`}${C.undo.length ? `<button class="btn line wide" data-act="wUndo">${ic('undo')}${t('Назад')}</button>` : ''}<button class="btn line wide" data-go="words" data-a="play">${t('До вправ')}</button><button class="btn line wide" data-go="words" data-a="learn">${t('До карток')}</button>`;
}

// Drag to the side: right means "I know it", left "still learning". Under the finger the card follows it exactly.
// When released it either flies on with the speed of the finger, or a spring brings it back; both can be caught again.
/** Has the learner asked the system for less motion? */
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

/** The next card, lying under the current one. */
const nextCard = (id) => (id ? `<div class="fc under" aria-hidden="true" inert>${id}</div>` : '');

/** How the next card appears: [how far it was already uncovered, side it comes back from after undo]. */
let rise = null;
function swipe(el) {
  if (!el) return;
  const under = el.parentElement.querySelector('.under'),
    yes = el.querySelector('.stamp.yes'),
    no = el.querySelector('.stamp.no'),
    W0 = el.offsetWidth;
  let id = null,
    on = 0,
    sx = 0,
    sy = 0,
    x = 0,
    y = 0,
    vx = 0,
    tilt = 1,
    log = [],
    raf = 0;
  const put = () => {
    const p = Math.min(1, Math.abs(x) / (W0 * 0.45));
    el.style.transform =
      x || y ? `translate3d(${x}px,${y}px,0) rotate(${Math.max(-14, Math.min(14, x / 24)) * tilt}deg)` : '';
    yes.style.opacity = Math.max(0, Math.min(1, (x - 12) / 70));
    no.style.opacity = Math.max(0, Math.min(1, (-x - 12) / 70));
    if (under) {
      under.style.opacity = Math.min(1, p * 2.5);
      under.style.transform = `scale(${0.92 + 0.08 * p})`;
    }
    el.p = p;
  };
  const still = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const back = () => {
    if (calm()) {
      x = y = 0;
      put();
      return;
    }
    let vy = 0,
      t0 = performance.now();
    const step = (t) => {
      let d = Math.min(0.032, (t - t0) / 1e3);
      t0 = t;
      for (; d > 0; d -= 0.004) {
        const h = Math.min(d, 0.004);
        vx += (-340 * x - 27 * vx) * h;
        x += vx * h;
        vy += (-340 * y - 32 * vy) * h;
        y += vy * h;
      }
      if (Math.abs(x) < 0.4 && Math.abs(vx) < 8 && Math.abs(y) < 0.4) {
        x = y = 0;
        put();
        raf = 0;
        return;
      }
      put();
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  // the new card grows out of the place where it was waiting under the old one
  if (rise && !calm()) {
    const [p, side] = rise;
    el.animate(
      [
        side
          ? { transform: `translate3d(${side * (W0 + 60)}px,0,0) rotate(${side * 12}deg)` }
          : { transform: `scale(${0.92 + 0.08 * p})`, opacity: Math.min(1, 0.4 + p * 2.5) },
        { transform: 'none', opacity: 1 },
      ],
      { duration: side ? 520 : 420, easing: 'cubic-bezier(.3,.35,.15,1)' },
    );
  }
  rise = null;
  el.addEventListener('pointerdown', (e) => {
    if (id !== null || e.button || e.target.closest('.say-b')) return;
    id = e.pointerId;
    on = 0;
    if (raf) {
      still();
      on = 1;
      el.setPointerCapture(id);
    }
    sx = e.clientX - x;
    sy = e.clientY - y;
    const b = el.getBoundingClientRect();
    if (!on) tilt = e.clientY - b.top > b.height * 0.6 ? -1 : 1;
    log = [[e.timeStamp, e.clientX]];
  });
  el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return;
    const dx = e.clientX - sx,
      dy = e.clientY - sy;
    if (!on) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
      on = 1;
      el.setPointerCapture(id);
      el.classList.remove('turn');
      el.getAnimations().forEach((a) => a.cancel());
      sx += Math.sign(dx) * 8;
      sy = e.clientY;
    }
    x = e.clientX - sx;
    y = (e.clientY - sy) * 0.35;
    log.push([e.timeStamp, e.clientX]);
    while (log.length > 2 && e.timeStamp - log[0][0] > 90) log.shift();
    put();
  });
  const end = (e, off) => {
    if (e.pointerId !== id) return;
    id = null;
    if (!on) return;
    const [t, q] = log[0],
      dt = e.timeStamp - t,
      v = dt > 0 ? (e.clientX - q) / dt : 0;
    vx = off ? 0 : v * 1e3;
    el.dataset.drag = 1;
    setTimeout(() => delete el.dataset.drag, 60);
    const far =
      !off &&
      ((Math.abs(x) > Math.min(110, W0 * 0.3) && v * Math.sign(x) > -0.25) ||
        (Math.abs(x) > 14 && v * Math.sign(x) > 0.4));
    if (!far) {
      back();
      return;
    }
    still();
    const d = x > 0 ? 1 : 0;
    if (el.dataset.act2) ACT[el.dataset.act2]({ v: d, vx: Math.abs(v) });
    else rate(d, Math.abs(v));
  };
  el.addEventListener('dragstart', (e) => e.preventDefault());
  el.addEventListener('pointerup', (e) => end(e));
  el.addEventListener('pointercancel', (e) => end(e, 1));
}

// The old card flies away on a layer of its own, so the next one is ready at once. v: speed of the finger in px per ms, 0 for a button.
function flyOff(el, side, v = 0) {
  rise = [el?.p || 0, 0];
  if (!el || calm()) return;
  const b = el.parentElement.getBoundingClientRect(),
    pad = parseFloat(getComputedStyle(el.parentElement).paddingLeft),
    top = b.top + parseFloat(getComputedStyle(el.parentElement).paddingTop),
    from = el.style.transform || 'none',
    m = new DOMMatrix(getComputedStyle(el).transform),
    w = el.offsetWidth,
    to = side * (innerWidth / 2 + w * 0.75),
    dist = Math.abs(to - m.e);
  const L = document.createElement('div');
  L.className = 'fly';
  L.setAttribute('aria-hidden', 'true');
  L.inert = true;
  el.removeAttribute('id');
  el.classList.remove('turn');
  Object.assign(el.style, {
    position: 'absolute',
    left: b.left + pad + 'px',
    top: top + 'px',
    width: w + 'px',
    transition: 'none',
  });
  const s = el.querySelector(side > 0 ? '.stamp.yes' : '.stamp.no');
  if (s) s.style.opacity = 1;
  L.append(el);
  document.body.append(L);
  const ms = v ? Math.max(300, Math.min(560, (3 * dist) / Math.max(v, 0.9))) : 540,
    a = el.animate(
      [
        { transform: from === 'none' ? 'translate3d(0,0,0) rotate(0deg)' : from },
        {
          transform: `translate3d(${to}px,${m.f * 2.2}px,0) rotate(${side * 16 * (Math.sign(m.b || side) === side ? 1 : -1)}deg)`,
        },
      ],
      { duration: ms, easing: v ? 'cubic-bezier(.25,.65,.5,1)' : 'cubic-bezier(.45,.05,.4,1)', fill: 'forwards' },
    );
  a.onfinish = a.oncancel = () => L.remove();
  setTimeout(() => L.remove(), ms + 300);
}

/** Compares an answer with the word: 2 exact, 1 without the article, 0 wrong. */
const same = (a, w) => {
  const x = norm(a).replace(/[.!?,]/g, ''),
    y = norm(w).replace(/[.!?,]/g, ''),
    z = y.replace(/^(der|die|das|sich) /, '');
  return x === y ? 2 : x === z ? 1 : 0;
};

/** Checks a typed answer. */
function typed() {
  const v = $('tin').value;
  if (!v.trim() || C.typed !== null) return;
  const w = W[C.q[C.i]],
    r = same(v, w.w);
  C.typed = r;
  if (!C.open) flip();
  $('heard').innerHTML =
    r === 2
      ? `<b class="good">${t('Правильно!')}</b>`
      : r
        ? `<b class="good">${t('Правильно, але вчи разом з артиклем: {0}', esc(w.w))}</b>`
        : `<b class="badt">${t('Ти: «{0}». Треба: «{1}».', esc(v), esc(w.w))}</b>`;
  document.querySelector(r ? '.rate .yes' : '.rate .no').focus();
}

// speech recognition is done by the browser, in Chrome on Google's servers
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

/**
 * Checks pronunciation. The first time it asks for consent, because the browser may send the recording to a server.
 */
function mic() {
  if (!P.wo?.mic) {
    sheetW(
      `${topX(t('Перевірка вимови'))}<p>${t('Скажи слово німецькою, а браузер його розпізнає. Для цього запис твого голосу може піти на сервери розробника браузера, наприклад Google.')}</p><button class="btn wide" data-act="wMicOk">${t('Дозволити й почати')}</button><button class="btn line wide" data-act="shut">${t('Не зараз')}</button>`,
    );
    return;
  }
  const h = $('heard'),
    w = W[C.q[C.i]],
    r = new SR();
  r.lang = 'de-DE';
  r.maxAlternatives = 5;
  h.textContent = t('Слухаю…');
  r.onresult = (e) => {
    const a = [...e.results[0]].map((x) => x.transcript),
      ok = a.some(
        (x) =>
          same(x, w.w) ||
          norm(x)
            .split(' ')
            .includes(norm(w.w.replace(/^(der|die|das|sich) /, ''))),
      );
    if (!$('heard')) return;
    $('heard').innerHTML = ok
      ? `<b class="good">${t('Чую «{0}». Чудово!', esc(a[0]))}</b>`
      : `<b class="badt">${t('Чую «{0}». Послухай і спробуй ще.', esc(a[0]))}</b>`;
    if (!ok) speak(w.w, 1);
  };
  r.onerror = () => {
    if ($('heard')) $('heard').textContent = t('Не вийшло почути. Перевір мікрофон і мережу.');
  };
  r.onend = () => {
    if ($('heard')?.textContent === t('Слухаю…')) $('heard').textContent = '';
  };
  try {
    r.start();
  } catch (e) {}
}
