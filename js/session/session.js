/** A session: tasks one by one, an exam, and the summary at the end. */

/** run: the open session, null when there is none. tick: timer of the exam clock. */
let run = null,
  tick = 0;

/** Wraps a task for a session: options in random order (o), chosen answer (a). */
const mk = (it) => ({ it, o: it.fix ? it.o : shuf(it.o), a: null });

// o: {k branch, t topic, exam, min minutes, seq, tab, ret where to go back}
function start(items, o) {
  if (!items.length) return;
  clearInterval(tick);
  const k = o.k || items[0].k;
  run = {
    L: items.map(mk),
    i: 0,
    first: items.length,
    again: new Set(),
    t0: Date.now(),
    k,
    c: B[k].c,
    tab: B[k].c === 'w' ? 'words' : B[k].c,
    ret: location.hash.startsWith('#session') ? run?.ret || '#home' : location.hash || '#home',
    ...o,
    k,
  };
  run.before = o.t ? info(k, o.t) : null;
  if (o.min) {
    run.end = Date.now() + o.min * 6e4;
    tick = setInterval(() => {
      const l = Math.max(0, run.end - Date.now()),
        e = $('time');
      if (e) e.textContent = clock(l);
      if (!l) finish();
    }, 1000);
  }
  if (location.hash === '#session') render();
  else location.hash = '#session';
}

/** Milliseconds as m:ss. */
const clock = (l) => Math.floor(l / 6e4) + ':' + String(Math.floor(l / 1e3) % 60).padStart(2, '0');

/** The question with its gap; r fills the right answer in. */
const gapQ = (s, r) => {
  const h = fmt(s);
  return /_{3,}/.test(h) ? h.replace(/_{3,}/g, () => (r ? `<u class="ok">${esc(r)}</u>` : '<u>&nbsp;</u>')) : h;
};

/** Only a question with exactly one gap can show the answer inside it. */
const oneGap = (s) => (s.match(/_{3,}/g) || []).length === 1;

/** Text of an option. show: with translation. */
const optText = (o, show) =>
  `<span class="sp" lang="de">${esc(o.t)}${o.u && show ? `<small>${esc(o.u)}</small>` : ''}</span>`;

/** The current task, or the summary when the session is over. */
VIEW.session = () => {
  if (!run) return VIEW.home();
  if (run.over) return { tab: run.tab, c: run.c, h: summary() };
  const q = run.L[run.i],
    it = q.it,
    c = B[it.k].c,
    n = run.L.length,
    show = !run.exam && (P.hint || q.hint);
  return {
    tab: run.tab,
    c,
    quiz: 1,
    h: `<div class="qh"><button class="ico" data-act="quit" aria-label="${t('Вийти')}">${ic('close')}</button>${bar(run.exam ? run.L.filter((x) => x.a !== null).length : run.i, n)}${run.min ? `<b id="time">${clock(run.end - Date.now())}</b>` : `<b class="sm">${t('{0} з {1}', run.i + 1, n)}</b>`}${soundBtn()}</div>
 <div class="q"><p class="r"><span class="mute sm">${esc(nameOf(it.k, it.t))}${it.num ? ', №' + esc(it.num) : ''}${run.again.has(q) ? ' · ' + t('ще раз') : ''}</span></p>
 <h1 class="qs" lang="de">${gapQ(it.de)}</h1>${it.sub ? `<p class="mute">${esc(it.sub)}</p>` : ''}${it.tr && !run.exam ? `<div id="hint">${show ? hintText(it) : `<button class="hint" data-act="hint">${ic('bulb')}${t('Підказка')}</button>`}</div>` : ''}
 ${it.img ? `<img class="pic" src="${esc(it.img)}" alt="${t('Картинка до питання, варіанти Bild 1–4')}">` : ''}
 <div class="opts${!it.img && q.o.every((o) => o.t.length < 13 && !(o.u && o.u.length > 22)) ? ' two' : ''}">${q.o.map((o, j) => `<button class="opt${run.exam && q.a === j ? ' sel' : ''}" data-o="${j}">${optText(o, show)}</button>`).join('')}</div>
 ${run.exam ? `<div class="nums" role="group" aria-label="${t('Усі питання')}">${run.L.map((x, j) => `<button data-j="${j}" class="${x.a !== null ? 'a ' : ''}${j === run.i ? 'c ' : ''}${x.m ? 'm' : ''}">${j + 1}</button>`).join('')}</div>` : ''}</div>
 ${run.exam ? `<div class="foot"><button class="btn line" data-act="flag">${ic('flag')}${t(q.m ? 'Зняти' : 'Сумніваюсь')}</button>${run.i < n - 1 ? `<button class="btn line" data-act="submit">${t('Здати')}</button><button class="btn dark sp" data-act="fwd">${t('Далі')}</button>` : `<button class="btn dark sp" data-act="submit">${t('Здати')}</button>`}</div>` : ''}`,
  };
};

/** Button that switches the sounds on and off. */
const soundBtn = () =>
  `<button class="ico" data-act="sound" aria-pressed="${!!P.sound}" aria-label="${t('Звуки')}">${ic(P.sound ? 'vol' : 'mute')}</button>`;

/** Translation shown as a hint. */
const hintText = (it) => `<p class="hint open">${ic('bulb')}<span>${esc(it.tr)}</span></p>`;

/**
 * The learner chose option j. In an exam it is only remembered, otherwise graded at once; a mistake comes back at the
 * end.
 */
function answer(j) {
  const q = run.L[run.i];
  if (!q || run.over) return;
  if (run.exam) {
    q.a = j;
    render(1);
    return;
  }
  if (q.a !== null) return;
  q.a = j;
  const ok = q.o[j].ok,
    it = q.it,
    good = it.o.find((o) => o.ok).t;
  play(ok ? 'ok' : 'bad');
  mark(it, ok);
  if (run.seq) {
    P.pos = (P.pos + 1) % LID.o.length;
    save();
  }
  if (!ok && !run.again.has(q) && !run.seq) {
    const r = mk(it);
    run.again.add(r);
    run.L.push(r);
  }
  // change the screen in place, so the colours and the sheet can animate
  document.querySelectorAll('.opt').forEach((b, i) => {
    b.disabled = true;
    const o = q.o[i];
    b.classList.add(o.ok ? 'ok' : i === j ? 'bad' : 'off');
    b.innerHTML = optText(o, 1) + (o.ok ? ic('ok') : i === j ? ic('x') : '');
  });
  if (oneGap(it.de)) document.querySelector('.qs').innerHTML = gapQ(it.de, good);
  const h = $('hint');
  if (h) h.innerHTML = hintText(it);
  const b = document.querySelector('.qh .bar i');
  b.style.width = ((run.i + 1) / run.L.length) * 100 + '%';
  $('main').insertAdjacentHTML('beforeend', sheet(q, good));
  if (!matchMedia('(pointer:coarse)').matches)
    $('main').querySelector('[data-act=next]').focus({ preventScroll: true });
  document.querySelector('.opt.bad,.opt.ok').scrollIntoView({ block: 'nearest' });
}

// in these tasks the right answer is the faulty word itself
const isFault = (it) => it.de.startsWith('Wo ist der Fehler');

/** Feedback under the task: right or wrong, reason, rule, examples. */
function sheet(q, good) {
  const it = q.it,
    p = q.o[q.a],
    ok = p.ok,
    sen = it.why.split(/(?<=[.!?])\s+(?=[\p{Lu}*«„“])/u),
    long = it.why.length > 240 && sen.length > 2,
    why = long ? sen.slice(0, 2).join(' ') : it.why,
    rest = long ? sen.slice(2).join(' ') : '',
    oth = it.o.filter((o) => !o.ok && o !== p && o.w),
    th = theoryLink(it.k, it.t);
  run.praise = (run.praise ?? Math.floor(Math.random() * 8)) + 1;
  const more = `${rest ? `<p>${fmt(rest)}</p>` : ''}${it.rule ? `<h3>${t('Правило')}</h3><p>${fmt(it.rule)}</p>` : ''}${B[it.k].c !== 'lid' && logicOf(it.t) ? `<h3>${t('З логіки нашої мови')}</h3>${logicHtml(it.t)}` : ''}${it.ex?.length ? `<h3>${t('Приклади')}</h3>${exs(it.ex)}` : ''}${oth.length ? `<h3>${t('Чому не інші варіанти')}</h3><ul>${oth.map((o) => `<li><b lang="de">${esc(o.t)}</b>: ${fmt(o.w)}</li>`).join('')}</ul>` : ''}${th ? `<button class="btn line" data-act="peek" data-h="${th}">${t('Відкрити теорію')}</button>` : ''}`;
  return `<section class="fb ${ok ? 'ok' : 'bad'}" aria-live="polite"><div class="txt"><h2>${ic(ok ? 'ok' : 'x')}${ok ? t(PRAISE[run.praise % 8]) : isFault(it) ? t('Помилка тут: «{0}»', esc(good)) : good.length < 22 ? t('Fast! Треба «{0}»', esc(good)) : t('Майже! Правильна відповідь зелена')}</h2>
 ${it.f ? `<p class="key">${fmt(it.f)}</p>` : ''}${!ok && p.w ? `<p class="no"><b lang="de">${esc(p.t)}</b>: ${fmt(p.w)}</p>` : ''}<p>${fmt(why)}</p><div class="rule" hidden>${more}</div></div>
 <div class="acts">${more ? `<button class="btn txt-b" data-act="rule" aria-expanded="false">${t(it.rule ? 'Правило' : 'Докладніше')}</button>` : ''}<button class="btn sp" data-act="next">${t(run.i < run.L.length - 1 ? 'Далі' : 'Підсумок')}</button></div></section>`;
}

/** Address of the theory for a topic, or ''. */
function theoryLink(k, x) {
  const c = B[k].c;
  if (c === 'w') return 'words/set/' + x;
  const y = CAT_CHAPTER[x] || x,
    h = TH[c].find((z) => z.id !== 'verbs' && z.go.includes(y));
  return h ? 'theory/' + c + '/' + h.id : '';
}

/** Ends the session, grades an exam, and notes finished steps. */
function finish() {
  clearInterval(tick);
  const r = run,
    base = r.L.slice(0, r.first);
  r.over = 1;
  r.time = Date.now() - r.t0;
  r.good = base.filter((q) => q.a !== null && q.o[q.a].ok).length;
  r.miss = base.filter((q) => q.a === null || !q.o[q.a].ok);
  if (r.exam) {
    if (!done(r.c + 'a')) P.ride = 1;
    for (const q of base) mark(q.it, q.a !== null && q.o[q.a].ok);
    P.ex[r.c] = { g: r.good, n: base.length, t: Date.now() };
  }
  // a step counts as completed the first time all its topics are confident
  r.step = null;
  for (const c of KS)
    STEPS[c].forEach((s, i) => {
      const [a, b] = stepDone(c, i),
        id = c + '-' + i;
      if (a === b && !P.steps[id]) {
        P.steps[id] = Date.now();
        if (ADVICE[c][i]) r.step = c + '/' + i;
      }
    });
  save();
  r.ach = checkAch(1);
  render();
  play('done');
  if (r.ach.length) setTimeout(() => play('ach'), 700);
}

// arriving at a station: the line, the stop with a tick, the next stop
const ARRIVE = `<div class="arr" aria-hidden="true"><i class="on"></i><i class="nxt"></i><span><svg viewBox="0 0 92 92"><path pathLength="1" d="M26 47l14 14 27-29"/></svg></span></div>`;

/** Page with the result and the next useful step. */
function summary() {
  const r = run,
    n = r.first,
    af = r.t && info(r.k, r.t),
    mn = pl(Math.max(1, Math.round(r.time / 6e4)), 'min'),
    p = af ? Math.min(100, Math.round((af.ok / goal(r.k, af.n)) * 100)) : 0,
    share = r.good / n,
    nx =
      r.t && af.done && (r.k === 'wb' ? B.wb.order.find((x) => wordsOn(SETS[x].z) && !info('wb', x).done) : cur(r.k));
  const h = r.min
    ? t(
        r.good >= 17
          ? 'Складено, вистачає і для громадянства'
          : r.good >= 15
            ? 'Складено, для громадянства треба 17'
            : 'Поки не складено',
      )
    : af && af.done && !r.before.done
      ? t('Пройдено!')
      : t(share >= 0.8 ? 'Чудово!' : share >= 0.5 ? 'Добрий поступ!' : 'Початок є!');
  const again = r.miss.filter((q) => P.q[q.it.id]?.x);
  const nl = !nx && !r.step && !r.exam && nextLv(),
    links = [
      r.miss.length && !r.exam
        ? `<button class="lk" data-act="again">${t('Повторити помилки зараз: {0}', r.miss.length)}</button>`
        : '',
      `<button class="lk" data-act="close">${t(r.ret.startsWith('#home') ? 'На головну' : 'Назад')}</button>`,
    ];
  return `<div class="sum">${ARRIVE}<h1>${h}</h1><p class="mute">${r.t ? esc(nameOf(r.k, r.t)) + ', ' : ''}${mn}</p></div>
 ${r.min ? `<div class="scale"><i style="width:${(r.good / 33) * 100}%"></i><span style="left:${(15 / 33) * 100}%"><em>15 LiD</em></span><span style="left:${(17 / 33) * 100}%"><em>${t('17 громадянство')}</em></span></div>` : ''}
 <div class="list res"><div class="li"><b class="sp">${t('Правильно')}</b><span class="v">${t('{0} з {1}', r.good, n)}</span></div>
 ${af ? `<div class="li"><b class="sp">${t('Впевненість у темі')}</b><span class="v">${p} %</span></div>` : ''}
 ${again.length ? `<details><summary class="li"><span class="sp"><b>${t('Повернуться на повторення: {0}', again.length)}</b><small>${t('Завтра, а потім через 3 і 7 днів')}</small></span></summary><ul class="qa">${again.map((q) => `<li><p lang="de">${gapQ(q.it.de).replace('<u>&nbsp;</u>', '…')}</p>${isFault(q.it) ? `<p class="sm">${t('Помилка тут: «{0}»', esc(q.it.o.find((o) => o.ok).t))}<br>${fmt(q.it.why)}</p>` : `<p class="good" lang="de">${esc(q.it.o.find((o) => o.ok).t)}</p>`}${r.exam ? `<p class="sm">${fmt(q.it.why)}</p>` : ''}</li>`).join('')}</ul></details>` : ''}
 ${(r.ach || []).map(([id, x]) => `<button class="li" data-go="achievements"><span class="medal got">${ic(ACH.flatMap((a) => a[1]).find((a) => a[0] === id)[3])}</span><span class="sp"><small>${t('Нове досягнення')}</small><b>${t(x)}</b></span>${ic('next', 'go')}</button>`).join('')}</div>
 <div class="ends">${r.step ? `<button class="btn wide" data-act="toStep">${t('Крок завершено, дивись що далі')}</button>` : nx ? `<button class="btn wide" data-act="topic" data-k="${r.k}" data-t="${nx}">${t('Далі: {0}', esc(nameOf(r.k, nx)))}</button>` : nl ? `<button class="btn wide" data-act="showLevel" data-c="${nl}">${t('Показати: {0}', COURSES[nl].name)}</button>` : r.t ? `<button class="btn wide" data-act="topic" data-k="${r.k}" data-t="${r.t}">${t('Ще раз ця тема')}</button>` : r.seq ? `<button class="btn wide" data-act="seq">${t('Наступні 20')}</button>` : ''}<div class="lks">${links.join('')}</div></div>`;
}
