/**
 * Phrases (data/phrases/phrases.js): progress, overview, group pages and the window of one phrase.
 * They use the repetition steps of the words (WAIT, grade()) but keep their own progress in
 * P.ph {phrase: {b step, d due time, n answers, a day of the first answer}}.
 */

/** New phrases per day. */
const PH_NEW = 5;

/** Phrase by id; g is its group here, and g0 the gap task. */
const PH = {};
for (const g of window.PHRASES) for (const p of g.p) PH[p.id] = { ...p, g, g0: p.g };

/** Order of learning: one phrase from each group in turn, so that every day is mixed. */
const PH_ORDER = [];
for (let i = 0; PH_ORDER.length < Object.keys(PH).length; i++)
  for (const g of window.PHRASES) if (g.p[i]) PH_ORDER.push(g.p[i].id);

/** Labels for the register of a phrase. */
const REGISTER = { f: 'Формальний', n: 'Нейтральний', i: 'Розмовний' };

/** The phrases belong to B2: they are shown and hidden together with that level. Progress stays. */
const phOn = () => SH().includes('b2');

/** '' not started, learn, known, done: the same limits as for words. */
const phStatus = (id) => {
  const s = P.ph[id];
  return !s ? '' : s.b >= LAST ? 'done' : s.b >= 4 ? 'known' : 'learn';
};

/** Phrases that were answered at least once. */
const phStarted = () => PH_ORDER.filter((id) => P.ph[id]);

/** Number of phrases of the list with the status known or done. */
const phKnown = (l) => l.filter((id) => ['known', 'done'].includes(phStatus(id))).length;

/** What to do now: d due phrases, the oldest first, and f new ones, at most PH_NEW per day. */
function phQueue() {
  const now = Date.now(),
    today = phStarted().filter((id) => P.ph[id].a === dkey()).length;
  return {
    d: phStarted()
      .filter((id) => P.ph[id].d <= now)
      .sort((a, b) => P.ph[a].d - P.ph[b].d)
      .slice(0, 30),
    f: PH_ORDER.filter((id) => !P.ph[id]).slice(0, Math.max(0, PH_NEW - today)),
  };
}

/** Number of phrases waiting now, for the menu. New ones do not count, as with words. */
const phDue = () => phQueue().d.length;

/** Moves a phrase along the steps of the words and remembers the day it was started. */
function phGrade(id, ok) {
  const fresh = !P.ph[id];
  if (fresh) P.ph[id] = { b: 0, a: dkey() };
  grade(id, ok, P.ph);
}

/** Text under the title: what waits today, or when the next phrase comes. */
function phToday() {
  const { d, f } = phQueue();
  if (d.length || f.length) return t('Повторити: {0}. Нових: {1}.', d.length, f.length);
  // new phrases come again after midnight, whatever the next repetition is
  const next = Math.min(
    ...phStarted().map((id) => P.ph[id].d),
    phStarted().length < PH_ORDER.length ? eod() : Infinity,
  );
  return t('Наступні вирази {0}.', when(Math.max(0, next - Date.now())));
}

/** Small label with the register. */
const phReg = (p) => `<span class="reg" data-r="${p.r}">${t(REGISTER[p.r])}</span>`;

/** Loudspeaker for a phrase (f = de) or its example (f = ex). */
const phSay = (id, f) =>
  TTS
    ? `<button class="ico" data-act="phSay" data-p="${id}" data-f="${f}" aria-label="${t('Послухати')}">${ic('vol')}</button>`
    : '';

/** Everything about a phrase: meaning, register, hint, example. */
const phBody = (p) =>
  `<p class="r">${phReg(p)}<span class="sp"></span>${phSay(p.id, 'de')}</p><p class="h2" lang="de">${esc(p.de)}</p><p>${esc(T(p.m))}</p>
 <p class="r asc">${ic('bulb')}<span class="sp">${esc(T(p.h))}</span></p>
 <div class="exb"><p class="r"><b class="sp" lang="de">${esc(p.ex)}</b>${phSay(p.id, 'ex')}</p>${P.lang === 'de' ? '' : `<small>${esc(T([...p.et, '']))}</small>`}</div>`;

/** The four exercises: [type, icon, name, description]. */
const PH_PLAY = [
  ['mean', 'ask', 'Впізнати значення', 'Вибери правильний переклад або вираз'],
  ['gap', 'word', 'Заповнити пропуск', 'Відмінок, прийменник, порядок слів'],
  ['write', 'key', 'Скласти речення', 'Напиши своє речення з виразом'],
  ['say', 'talk', 'Сказати вголос', 'Є ситуація, відповідь скажи сам'],
];

/** Rows that start one exercise, for a group or (g = '') for the phrases already started. */
const phPlay = (g) =>
  `<div class="rows">${PH_PLAY.map(([x, i, n, s]) =>
    row({ icon: i, n: t(n), s: t(s), act: `data-act="phFree" data-x="${x}" data-g="${g}"` }),
  ).join('')}</div>`;

/** Name of a group in German with its translation. */
const phName = (g) => `<span lang="de">${esc(g.n)}</span>`,
  phNote = (g) => (P.lang === 'de' ? '' : note(T([...g.tr, ''])));

/** Overview of all phrases, #phrases. */
function phHome() {
  const { d, f } = phQueue(),
    n = phStarted().length;
  return {
    tab: 'phrases',
    c: 'b2',
    title: t('Вирази'),
    back: 'home',
    h: `<section class="hero"><h1>${t('Вирази')}</h1><p class="sm">${t('Redemittel B2 для розмов, іспиту й роботи. Знаєш {0} з {1}.', phKnown(PH_ORDER), PH_ORDER.length)}</p></section>${phOn() ? '' : hiddenLevel('b2')}
 <section class="card"><b class="h2">${t(d.length || f.length ? 'На сьогодні' : 'На зараз усе повторено')}</b><p class="mute sm">${phToday()}</p>${d.length || f.length ? `<button class="btn wide" data-act="phStart">${t('Почати')}</button>` : ''}</section>
 <p class="stepn">${t('Групи')}</p><div class="rows">${window.PHRASES.map((g) => {
   const ids = g.p.map((p) => p.id);
   return row({
     icon: 'talk',
     n: phName(g),
     s: phNote(g) + t('Знаєш {0} з {1}', phKnown(ids), ids.length),
     act: `data-go="phrases" data-a="group/${g.id}"`,
   });
 }).join('')}</div>
 <p class="stepn">${t('Вправи')}</p><p class="mute sm">${t(n < PH_NEW ? 'Поки що беремо вирази з усіх груп.' : 'Беремо вирази, які ти вже вчиш.')}</p>${phPlay('')}
 <details class="acc"><summary><span class="sp"><b>${t('Як це працює')}</b></span></summary><div class="fold"><ul><li>${t('Щодня до {0} нових виразів, по одному з різних груп.', PH_NEW)}</li><li>${t('Повторення таке саме, як у слів: 90 секунд, 30 хвилин, 12 годин, 2 дні, 2 тижні, 2 місяці.')}</li><li>${t('Вправа щоразу складніша: значення, пропуск, власне речення, вголос за ситуацією.')}</li><li>${t('Не вдалося: вираз відходить на два кроки назад.')}</li></ul></div></details>`,
  };
}

/** Page of a group, #phrases/group/<id>. */
function phGroup(id) {
  const g = window.PHRASES.find((x) => x.id === id);
  if (!g) return null;
  return {
    tab: 'phrases',
    c: 'b2',
    title: t('Вирази'),
    back: 'phrases',
    h: `<section class="hero"><h1 lang="de">${esc(g.n)}</h1>${phNote(g)}</section>
 <div class="list">${g.p
   .map((p) => {
     const s = phStatus(p.id);
     return `<button class="li" data-act="phOpen" data-p="${p.id}"><span class="sp"><b lang="de">${esc(p.de)}</b><small>${esc(T(p.m))}</small><small class="r">${phReg(p)}${s ? `<span class="wst ${s}">${t(STAT[s])}</span>` : ''}</small></span>${ic('next', 'go')}</button>`;
   })
   .join('')}</div><p class="stepn">${t('Вправи з цією групою')}</p>${phPlay(g.id)}`,
  };
}

/** All addresses under #phrases. An unknown one shows the overview. */
VIEW.phrases = (a) => {
  const [p, id] = a.split('/');
  return (p === 'group' && phGroup(id)) || (p === 'run' && phRun()) || phHome();
};

/** Phrases that contain the text, for the global search. */
const phFind = (q) =>
  PH_ORDER.filter((id) => [PH[id].de, T(PH[id].m), T(PH[id].g.tr)].some((x) => x && x.toLowerCase().includes(q)));
