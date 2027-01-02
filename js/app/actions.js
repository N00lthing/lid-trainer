/**
 * Actions of the buttons. An element with data-act="name" calls ACT.name(dataset, element); js/app/events.js does the dispatching.
 */

/** Topics of a step, or of the whole course when i is ''. */
const stepTopics = (c, i) => (i === '' ? B[c + 'a'].order : STEPS[c][i].t);

// a passed topic: go through all of it again, only through the mistakes, or take tasks not seen yet
const onlyWrong = (k, xs) => {
  const n = wrong(k, xs).length;
  return n
    ? `<button class="btn line wide" data-act="wrong" data-k="${k}" data-t="${xs}">${t('Тільки помилки: {0}', n)}</button>`
    : `<p class="r mute sm">${ic('ok')}${t('Невиправлених помилок тут немає.')}</p>`;
};

/** Buttons for a passed topic. */
const repeats = (k, xs, i) =>
  `<button class="btn wide" data-act="all" data-k="${k}" data-t="${xs[0]}">${t('Повторити всю тему: {0}', pl(i.n, word(k)))}</button>${onlyWrong(k, xs)}${i.n > i.seen ? `<button class="btn line wide" data-act="fresh" data-k="${k}" data-t="${xs[0]}">${t('Ще не бачені: {0}', i.n - i.seen)}</button>` : ''}`;

/** Counts quick taps on the logo (a hidden achievement). */
const taps = { n: 0, t: 0 };

/** Install prompt of the browser, kept until the learner asks for it. */
let installEvent = null;
addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installEvent = e;
});
addEventListener('appinstalled', () => {
  P.inst = 1;
  save();
  toast(t('Додаток встановлено'));
  if (view !== 'session') render(1);
});

/** Registry of actions. The word trainer and the tour add their own. */
const ACT = {
  /** Back to the parent page; uses the browser history when it leads there, so that the scroll position returns. */
  back() {
    const h = '#' + now.back;
    if (hashes[hist - 1] === h) history.back();
    else {
      returning = 1;
      go(now.back);
    }
  },
  /** Menu on phones. */
  menu() {
    ask(
      `<div class="r head"><button data-act="logo" class="lg-b" aria-label="Integration App">${LOGO}</button><b class="h2 sp">Integration App</b><button class="ico" data-act="shut" aria-label="${t('Закрити')}">${ic('close')}</button></div>
  ${row({ c: levelNow(), n: t('Мої рівні'), s: t('Перемкнути, показати або сховати'), act: 'data-act="levels"' })}${phOn() ? row({ icon: 'talk', n: t('Вирази'), s: phToday(), act: 'data-go="phrases"' }) : ''}${row({ icon: 'cup2', n: t('Досягнення'), s: t('{0} з {1} отримано', achN(), achAll()), act: 'data-go="achievements"' })}${row({ icon: 'book', n: t('Довідник'), s: t('Таблиці форм і відмінків'), act: `data-go="${P.c !== 'lid' && SH().includes(P.c) ? P.c : SH().find((c) => c !== 'lid') || 'b1'}" data-a="ref"` })}${row({ icon: 'link', n: t('Корисності'), s: t('Перевірка текстів, словники, новини'), act: 'data-go="tools"' })}${row({ icon: 'set', n: t('Налаштування'), s: t('Мова, вигляд, копія прогресу'), act: 'data-go="settings"' })}${standalone() ? '' : row({ icon: 'phone', n: t('Встановити як додаток'), s: t('Працює і без мережі'), act: 'data-act="install"' })}
  <div class="card r"><span class="sp"><b>${t('Темна тема')}</b><small>${t('Легше для очей увечері')}</small></span>${switcher('dark', isDark(), t('Темна тема'))}</div><span class="grow"></span>${seg(
    'data-lang',
    LANGS.map((l) => [l[0], l[1]]),
    P.lang,
    t('Мова інтерфейсу й підказок'),
  )}`,
      'drawer',
    );
  },
  /** Close the window. */
  shut() {
    D.close();
  },
  dark() {
    P.mode = isDark() ? 'light' : 'dark';
    save();
    morph('melt', () => {
      theme();
      if (D.open) D.querySelector('[data-act=dark]')?.setAttribute('aria-checked', isDark());
    });
  },
  /** The logo hops; seven quick taps earn a hidden achievement. */
  logo() {
    const n = Date.now();
    taps.n = n - taps.t < 900 ? taps.n + 1 : 1;
    taps.t = n;
    document.querySelectorAll('.lg-b .logo').forEach((e) => {
      e.classList.remove('hop');
      void e.getBoundingClientRect();
      e.classList.add('hop');
    });
    if (taps.n >= 7) {
      P.logo = 1;
      save();
      if (D.open) D.close();
      checkAch();
    }
  },
  fact() {
    P.fact = (P.fact + 1) % FACTS.length;
    save();
    document.querySelectorAll('.fact').forEach((e) => {
      e.outerHTML = fact();
    });
  },
  /** Reads a German text aloud. */
  sayText({ s }) {
    speak(s.replace(/…/g, ' '));
  },
  /** Ticks a point of a checklist, or takes the tick away. */
  jobTick({ k }, b) {
    if (P.jk[k]) delete P.jk[k];
    else P.jk[k] = 1;
    save();
    b.setAttribute('aria-checked', !!P.jk[k]);
  },
  /** Chooses the field of work; '' goes on without one. */
  jobTrack({ k }) {
    P.jt = k;
    save();
    go(k ? 'track' : 'job', k || 'practice');
  },
  /** Copies the prompt above the button, or selects it where the browser does not allow copying. */
  copyPrompt(d, b) {
    const e = b.parentElement.querySelector('.prompt'),
      pick = () => {
        getSelection().selectAllChildren(e);
        toast(t('Текст виділено, скопіюй його'), 'note');
      };
    if (!navigator.clipboard) return pick();
    navigator.clipboard.writeText(e.textContent).then(() => toast(t('Скопійовано')), pick);
  },
  achievements() {
    go('achievements');
  },
  /** Panel for switching, showing and hiding levels. */
  levels() {
    const b = $('lvl').getBoundingClientRect(),
      now = levelNow();
    D.style.setProperty('--x', b.left + 'px');
    D.style.setProperty('--y', b.bottom + 'px');
    ask(
      `<div class="r"><b class="h2 sp">${t('Мої рівні')}</b><button class="ico" data-act="shut" aria-label="${t('Закрити')}">${ic('close')}</button></div><div class="lvs">${KS.map(
        (c) => {
          const on = SH().includes(c),
            p = done(c + 'a'),
            n = B[c + 'a'].order.length;
          return `<div class="lvr${on ? '' : ' off'}" data-c="${c}"><button class="to" data-act="toLevel" data-c="${c}" ${c === now ? 'aria-current="true"' : ''}>${badge(c)}<span class="sp"><b>${esc(COURSES[c].name)}</b><span class="r">${bar(p, n)}<small>${p} / ${n}</small></span></span></button><button class="sw" role="switch" data-act="level" data-c="${c}" aria-checked="${on}" aria-label="${esc(t('Показувати {0}', COURSES[c].name))}"><i></i></button></div>`;
        },
      ).join(
        '',
      )}</div><p class="mute sm">${t('Прихований рівень зникає з меню, карти, слів і помилок. Прогрес лишається.')} ${t('Разом із B2 вмикаються й «Вирази».')}</p>`,
      'sheet drop',
    );
  },
  // switch the course: a course page opens the same part of the other level, any other page stays where it is
  toLevel({ c }) {
    const part =
        COURSES[view] && view !== 'w'
          ? PART[view] || 'practice'
          : { theory: 'theory', prep: 'prep', step: 'practice', answers: 'theory' }[view],
      a = SH();
    D.close();
    if (!a.includes(c)) {
      P.lv = KS.filter((k) => a.includes(k) || k === c);
      if (P.lv.length === KS.length) P.lv = [];
    }
    P.lvd = 1;
    P.c = c;
    save();
    if (view === 'session') {
      if (run && !run.over) leave('#' + c);
      else go(c, 'practice');
    } else if (part || (!matchMedia('(min-width:900px)').matches && view !== 'home'))
      go(c, part === 'ref' && c === 'lid' ? 'practice' : part || 'practice');
    else if (view === 'home' && arg) go('home', c);
    else render(1);
  },
  /** Window of a topic: progress, start, theory. */
  station(d) {
    const { k, t: x } = d,
      i = info(k, x),
      th = theoryLink(k, x),
      lid = B[k].c === 'lid';
    D.dataset.c = B[k].c;
    ask(
      `<div class="r">${badge(B[k].c)}<span class="sp"><b class="h2" lang="de">${esc(nameOf(k, x))}</b>${note(trOf(k, x), 'mute sm')}</span><button class="ico" data-act="shut" aria-label="${t('Закрити')}">${ic('close')}</button></div>${B[k].topics[x].sub ? `<p class="mute sm">${esc(B[k].topics[x].sub)}</p>` : ''}<p class="sm">${t('Знаєш {0} з {1}', i.ok, i.n)}${i.bad ? ' · ' + pl(i.bad, 'mistake') : ''}</p>${bar(i.ok, i.n)}${i.done ? repeats(k, [x], i) : `<button class="btn wide" data-act="topic" data-k="${k}" data-t="${x}">${t(i.seen ? 'Продовжити' : 'Почати')}</button>${wrong(k, [x]).length ? onlyWrong(k, [x]) : ''}`}${th ? `<button class="btn line wide" data-go="${th}">${t(th[0] === 'w' ? 'Усі слова' : 'Теорія')}</button>` : ''}${lid ? `<button class="btn line wide" data-go="answers" data-a="${k}/${x}">${t('Питання з відповідями')}</button>` : ''}`,
      'sheet',
    );
    D.dataset.c = B[k].c;
  },
  /** Window for repeating a step or the whole course. */
  steps(d) {
    const k = d.c + 'a',
      xs = stepTopics(d.c, d.i);
    ask(
      `<div class="r"><span class="sp"><b class="h2">${t(d.i === '' ? 'Усі теми разом' : STEPS[d.c][d.i].n)}</b></span><button class="ico" data-act="shut" aria-label="${t('Закрити')}">${ic('close')}</button></div><p class="mute sm">${t('Завдання з різних тем упереміш. Так легше навчитися розрізняти правила.')}</p><button class="btn wide" data-act="mix" data-c="${d.c}" data-i="${d.i}">${t('Упереміш: {0}', pl(Math.min(20, B[k].items.filter((i) => xs.includes(i.t)).length), word(k)))}</button>${onlyWrong(k, xs)}`,
      'sheet',
    );
    D.dataset.c = d.c;
  },
  /** Mixed tasks from a step. */
  mix(d) {
    if (D.open) D.close();
    start(mix(d.c + 'a', stepTopics(d.c, d.i), 20), { k: d.c + 'a' });
  },
  /** The whole topic again. */
  all(d) {
    if (D.open) D.close();
    start(shuf(of(d.k, d.t)), { k: d.k, t: d.t });
  },
  /** Tasks not seen yet. */
  fresh(d) {
    if (D.open) D.close();
    start(shuf(of(d.k, d.t).filter((i) => !P.q[i.id])).slice(0, 10), { k: d.k, t: d.t });
  },
  /** Only mistakes that are not fixed yet. */
  wrong(d) {
    if (D.open) D.close();
    const xs = d.t.split(',');
    start(shuf(wrong(d.k, xs)).slice(0, 20), { k: d.k, ...(xs.length === 1 ? { t: xs[0] } : {}) });
  },
  again() {
    start(shuf(run.miss.map((q) => q.it)), { k: run.k, t: run.t, tab: run.tab, ret: run.ret });
  },
  topic(d) {
    if (D.open) D.close();
    start(pick(d.k, d.t, 10), { k: d.k, t: d.t });
  },
  /** Mistakes due today; without a filter one from each course in turn. */
  review(d) {
    if (COURSES[d.f]) {
      start(due(d.f).slice(0, 15), { tab: 'mistakes' });
      return;
    }
    const g = [...SH(), 'w'].map((c) => due(c)),
      o = [];
    for (let i = 0; o.length < 15 && g.some((x) => x[i]); i++)
      for (const x of g) if (x[i] && o.length < 15) o.push(x[i]);
    start(shuf(o), { tab: 'mistakes' });
  },
  reviewTopic(d) {
    start(
      due()
        .filter((i) => i.k === d.k && i.t === d.t)
        .slice(0, 15),
      { k: d.k, tab: 'mistakes' },
    );
  },
  /** Official questions one after another, going on where the learner stopped. */
  seq() {
    start(
      [...LID.o.keys()].slice(0, 20).map((i) => ALL['lidb:' + LID.o[(P.pos + i) % LID.o.length].n]),
      { k: 'lidb', seq: 1 },
    );
  },
  /** Explains the test before it starts. */
  exam(d) {
    const c = d.c;
    ask(
      `<h2>${t(COURSES[c].exam)}</h2><p>${t(c === 'lid' ? '33 питання: 30 загальних і 3 про Баден-Вюртемберг. 60 хвилин, без перекладу. Для тесту потрібно 15 правильних, для громадянства 17.' : c === 'job' ? '20 завдань з усіх тем цього рівня упереміш. Пояснення будуть у кінці.' : '20 завдань з усіх тем граматики упереміш. Пояснення будуть у кінці. Це перевірка тем, а не копія справжнього іспиту.')}</p><button class="btn wide" data-act="goExam" data-c="${c}">${t('Почати')}</button><button class="btn line wide" data-act="shut">${t('Не зараз')}</button>`,
      'sheet',
    );
    D.dataset.c = c;
  },
  /** LiD: 30 general and 3 state questions in 60 minutes. Other courses: 20 tasks from all topics. */
  goExam(d) {
    D.close();
    const c = d.c;
    if (c === 'lid') {
      const g = B.lidb.items;
      start(
        [...shuf(g.filter((i) => i.t !== 'c-bw')).slice(0, 30), ...shuf(g.filter((i) => i.t === 'c-bw')).slice(0, 3)],
        { k: 'lidb', exam: 1, min: 60 },
      );
    } else start(shuf(B[c + 'a'].items).slice(0, 20), { k: c + 'a', exam: 1 });
  },
  hint() {
    const q = run.L[run.i];
    q.hint = 1;
    $('hint').innerHTML = hintText(q.it);
    document.querySelectorAll('.opt').forEach((b, i) => (b.innerHTML = optText(q.o[i], 1)));
  },
  rule(d, b) {
    const r = document.querySelector('.fb .rule'),
      o = r.hidden;
    r.hidden = !o;
    b.setAttribute('aria-expanded', o);
    document.querySelector('.fb').classList.toggle('open', o);
    if (o) r.scrollIntoView({ block: 'nearest', behavior: smooth() });
  },
  next() {
    if (run.i < run.L.length - 1) {
      run.i++;
      render();
    } else finish();
  },
  fwd() {
    run.i++;
    render();
  },
  flag() {
    const q = run.L[run.i];
    q.m = !q.m;
    render(1);
  },
  submit() {
    const l = run.L.filter((q) => q.a === null).length;
    ask(
      `<h2>${t('Здати роботу?')}</h2><p>${l ? t('Без відповіді: {0}. Вони зарахуються як помилки.', l) : t('На всі питання є відповідь.')}</p><button class="btn wide" data-act="doSubmit">${t('Здати')}</button><button class="btn line wide" data-act="shut">${t('Повернутися')}</button>`,
      'sheet',
    );
  },
  doSubmit() {
    D.close();
    finish();
  },
  quit() {
    leave(run.ret);
  },
  close() {
    location.hash = run.ret;
  },
  leave(d) {
    D.close();
    location.hash = d.h;
  },
  toStep() {
    go('step', run.step);
  },
  /** Shows a theory page in a window without leaving the task. */
  peek(d) {
    const [v, ...a] = d.h.split('/'),
      x = document.createElement('div');
    x.innerHTML = VIEW[v](a.join('/')).h;
    x.querySelectorAll('.wide,#end').forEach((e) => e.remove());
    ask(`${x.innerHTML}<button class="btn dark wide stick" data-act="shut">${t('До завдання')}</button>`, 'peek');
    D.scrollTop = 0;
  },
  did(d) {
    if (P.did[d.id]) delete P.did[d.id];
    else P.did[d.id] = Date.now();
    save();
    render(1);
  },
  hintAlways() {
    P.hint = P.hint ? 0 : 1;
    save();
    render(1);
  },
  sound(d, b) {
    P.sound = P.sound ? 0 : 1;
    save();
    play('ok');
    if (view === 'session') b.outerHTML = soundBtn();
    else render(1);
  },
  /** Shows or hides a level. The last visible one cannot be hidden. */
  level(d) {
    const a = SH(),
      n = a.includes(d.c) ? a.filter((c) => c !== d.c) : KS.filter((c) => a.includes(c) || c === d.c);
    if (!n.length) {
      toast(t('Хоча б один рівень має лишатися'), 'x');
      return;
    }
    P.lv = n.length === KS.length ? [] : n;
    P.lvd = 1;
    if (!n.includes(P.c)) P.c = n[0];
    save();
    if (COURSES[view] && view !== 'w' && !n.includes(view)) {
      const x = PART[view] || 'practice';
      view = P.c;
      arg = x === 'ref' && view === 'lid' ? 'practice' : x;
      history.replaceState(history.state, '', '#' + view + '/' + arg);
    }
    if (run) shell(now);
    else render(1);
    const w = levelNow();
    D.querySelectorAll('.lvr').forEach((e) => {
      const on = n.includes(e.dataset.c),
        b = e.firstElementChild;
      e.classList.toggle('off', !on);
      e.lastElementChild.setAttribute('aria-checked', on);
      if (e.dataset.c === w) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
  },
  showLevel(d) {
    const a = SH();
    P.lv = KS.filter((c) => a.includes(c) || c === d.c);
    if (P.lv.length === KS.length) P.lv = [];
    P.lvd = 1;
    P.c = d.c;
    save();
    if (run) go(d.c);
    else render();
    toast(t('Рівень показано: {0}', COURSES[d.c].name));
  },
  importOld() {
    const n = importOld();
    toast(t('Перенесено: {0}', pl(n, 'task')));
    render(1);
    checkAch();
  },
  skipOld() {
    P.old = 1;
    save();
    render(1);
  },
  /** Native install prompt where there is one, otherwise instructions. */
  async install() {
    if (installEvent) {
      if (D.open) D.close();
      installEvent.prompt();
      installEvent = null;
      return;
    }
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
    ask(
      `<h2>${t('Встановити як додаток')}</h2><p>${t('Тренажер відкриватиметься як звичайний застосунок і працюватиме без мережі.')}</p><p>${t(standalone() ? 'Уже встановлено' : ios ? 'Safari: кнопка «Поділитися» внизу екрана, потім «На початковий екран».' : 'Меню браузера, потім «Встановити застосунок» або «Додати на головний екран».')}</p><button class="btn dark wide" data-act="shut">${t('Зрозуміло')}</button>`,
      'sheet',
    );
  },
  /** Downloads the progress as a JSON file. */
  backup() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(P)], { type: 'application/json' }));
    a.download = 'integration-app-' + dkey() + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5e3);
  },
  restore() {
    $('file').click();
  },
  /** Asks before everything is deleted. */
  wipe() {
    ask(
      `<h2>${t('Почати з нуля?')}</h2><p>${t('Увесь прогрес у цьому браузері буде видалено. Повернути його можна лише з копії.')} ${t('Твої слова, папки й фото теж.')}</p><button class="btn wide hold" data-act="doWipe">${ic('close')}<span>${t('Утримуй, щоб видалити')}</span></button><button class="btn line wide" data-act="shut">${t('Повернутися')}</button>`,
      'sheet',
    );
  },
  /** Deletes the progress but keeps the settings. */
  doWipe() {
    const { lang, mode, hint, sound, inst, gd } = P;
    P = { ...blank(), lang, mode, hint, sound, inst, gd, old: 1, jb: 1, wm: 1, dv: 1, z: P.z };
    save();
    forget(1);
    buildContent();
    D.close();
    go('home');
  },
};

// leaving an unfinished exam loses the attempt, so ask first
function leave(h) {
  if (run && run.exam && !run.over && run.L.some((q) => q.a !== null))
    ask(
      `<h2>${t('Вийти без результату?')}</h2><p>${t('Відповіді цієї спроби не збережуться.')}</p><button class="btn dark wide" data-act="leave" data-h="${esc(h)}">${t('Вийти')}</button><button class="btn line wide" data-act="shut">${t('Продовжити')}</button>`,
      'sheet',
    );
  else location.hash = h;
}
