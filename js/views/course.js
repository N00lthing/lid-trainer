/** Course screen with its four tabs: theory, practice, reference, exam. */

/** Tab that was open last in each course. */
const PART = {};

/** "12 tasks, 2 mistakes": the small text under a topic. */
const topicNote = (k, x) => {
  const i = info(k, x),
    n = pl(i.n, word(k));
  return n + (i.bad ? ', ' + pl(i.bad, 'mistake') : i.seen && !i.done ? ', ' + t('знаєш {0}', i.ok) : '');
};

/** Notice on a page of a level that is hidden, with a button to show the level again. */
const hiddenLevel = (c) =>
  `<div class="card r wrap"><span class="sp"><b>${t('Цей рівень прихований')}</b><small>${t('У меню й на карті його зараз не видно.')}</small></span><button class="btn line fix" data-act="showLevel" data-c="${c}">${t('Показати')}</button></div>`;

/** One topic on the route. The current one is larger and has a start button. */
const station = (k, x, now) => {
  const i = info(k, x),
    me = x === now,
    b = `<button data-act="station" data-k="${k}" data-t="${x}"><span class="sp"><b lang="de">${esc(nameOf(k, x))}</b><small>${note(trOf(k, x))}${topicNote(k, x)}</small></span>${i.done ? `<small class="sure">${t('Впевнено')}</small>` : ''}${ic('next', 'go')}</button>`;
  return `<li class="st${i.done ? ' ok' : ''}${me ? ' now' : ''}">${me ? `<div class="stn">${b}<span class="r">${bar(i.ok, goal(k, i.n))}<span>${t('{0} з {1}', Math.min(i.ok, goal(k, i.n)), goal(k, i.n))}</span></span><button class="btn wide" data-act="topic" data-k="${k}" data-t="${x}">${t(i.seen ? 'Продовжити' : 'Почати')}</button></div>` : b}</li>`;
};

/** A list of topics as a line with stops. */
const stations = (k, list, now) => `<ul class="line">${list.map((x) => station(k, x, now)).join('')}</ul>`;

/** Subtitle of the advice row: depends on whether the step has films or songs. */
const adviceNote = (id) =>
  MUSIC[id] ? 'Що ти зможеш і що послухати' : WATCH[id] ? 'Що ти зможеш і що подивитися' : 'Що ти зможеш у житті';
for (const c of KS)
  VIEW[c] = (a) => {
    const parts = [
      ['theory', t('Теорія')],
      ['practice', t('Практика')],
    ];
    if (c !== 'lid') parts.push(['ref', t('Довідник')]);
    parts.push(['prep', t(c === 'job' ? 'Співбесіда' : 'Іспит')]);
    const p = (PART[c] = parts.some((x) => x[0] === a) ? a : PART[c] || 'practice'),
      C = COURSES[c],
      n = CHAPTERS[c].flat().length;
    const about =
      p === 'theory'
        ? t('Розділів: {0}, прочитано: {1}.', n, readN(c))
        : p === 'ref'
          ? t(c === 'job' ? 'Усі готові фрази в одному місці.' : 'Усі таблиці рівня в одному місці.')
          : p === 'prep'
            ? t(
                c === 'job'
                  ? 'Як проходить співбесіда, поради і готові фрази.'
                  : 'Етапи іспиту, поради і готові фрази.',
              )
            : t(C.about);
    return {
      tab: c,
      c,
      h: `<section class="hero"><h1>${C.name}</h1><p class="sm">${about}</p></section>${SH().includes(c) ? '' : hiddenLevel(c)}<div class="${SH().includes(c) ? 'm' : ''}">${seg(`data-go="${c}" data-a`, parts, p, C.name)}</div><div class="part">${{ theory: theoryList, practice, ref: reference, prep: prepList }[p](c)}</div>`,
    };
  };

/** Row that starts the test of a course, with the last result. */
const examRow = (c) =>
  row({
    icon: 'clock',
    n: t(COURSES[c].exam),
    s: P.ex[c]
      ? t('Останній результат: {0} з {1}', P.ex[c].g, P.ex[c].n)
      : t(c === 'lid' ? '33 питання, 60 хвилин, без перекладу' : '20 завдань, пояснення в кінці'),
    act: `data-act="exam" data-c="${c}"`,
  });

// exam preparation: list of pages, then a page with one fold-out per stage or case
const prepList = (c) =>
  `<div class="rows">${c === 'job' ? askRow() : ''}${PREP[c].map((x) => row({ icon: x.icon, n: T(x.n), s: T(x.s), act: `data-go="prep" data-a="${c}/${x.id}"` })).join('')}</div><p class="stepn">${t('Перевір себе')}</p>${examRow(c)}`;

/** Row that opens a mixed repetition of a step, or of the whole course (i = ''). */
const mixRow = (c, i, k, xs) => {
  const n = wrong(k, xs).length;
  return row({
    icon: 'repeat',
    n: t(i === '' ? 'Усі теми разом' : xs.every((x) => info(k, x).done) ? 'Повторити весь крок' : 'Крок упереміш'),
    s: n ? t('Тільки помилки: {0}', n) : t('Завдання з різних тем'),
    act: `data-act="steps" data-c="${c}" data-i="${i}"`,
  });
};

/** "Practice" tab: steps with their topics, advice, tests. */
function practice(c) {
  const k = c + 'a',
    now = cur(k);
  return (
    (c === 'b2'
      ? `<div class="phr">${row({ icon: 'talk', n: t('Вирази'), s: phToday(), act: 'data-go="phrases"' })}</div>`
      : '') +
    (c === 'job' ? trackRows() : '') +
    STEPS[c]
      .map(
        (s, i) =>
          `<p class="stepn">${t(s.n)}</p>${stations(k, s.t, now)}${s.t.length > 1 && s.t.some((x) => info(k, x).seen) ? mixRow(c, i, k, s.t) : ''}${ADVICE[c][i] ? row({ icon: ADVICE[c][i][1], n: t(ADVICE[c][i][0]), s: t(adviceNote(c + '-' + i)), act: `data-go="step" data-a="${c}/${i}"`, on: P.steps[c + '-' + i] }) : ''}`,
      )
      .join('') +
    (c === 'lid'
      ? `<p class="stepn">${t('Офіційні питання')}</p>` +
        row({
          icon: 'book',
          n: t(COURSES.lid.words),
          s: t('310 питань з офіційного переліку'),
          act: 'data-go="words" data-a="lid"',
        })
      : '') +
    (c === 'job' ? askRow() : '') +
    (B[k].items.some((i) => P.q[i.id]) ? mixRow(c, '', k, B[k].order) : '') +
    examRow(c) +
    row({
      icon: 'talk',
      n: t(c === 'job' ? 'Підготовка до співбесіди' : 'Підготовка до іспиту'),
      s: t(
        c === 'lid'
          ? 'Як проходить тест, поради, план'
          : c === 'job'
            ? 'Як проходить, складні моменти, план'
            : 'Етапи, партнер, фрази, план',
      ),
      act: `data-go="${c}" data-a="prep"`,
    })
  );
}

/** Finds a theory chapter by course and id. */
const chapter = (c, id) => TH[c].find((x) => x.id === id);

/** German name of a chapter. */
const chapName = (c, x) => DE(x.n);
const readMin = (x) => Math.max(1, Math.round(JSON.stringify(x.b).length / 3 / 900)); // every text is stored in three languages

/** "Theory" tab: chapters by step, the next unread one marked. */
const theoryList = (c) => {
  const next = CHAPTERS[c].flat().find((x) => !P.read[c + '-' + x]);
  return CHAPTERS[c]
    .map(
      (ids, i) =>
        `<p class="stepn">${t(STEPS[c][i].n)}</p><div class="rows">${ids
          .map((id) => {
            const x = chapter(c, id),
              d = P.read[c + '-' + id],
              m = t('{0} хв', readMin(x));
            return row({
              icon: d ? 'ok' : 'book',
              on: d,
              n: esc(chapName(c, x)),
              s: note(chapNote(x)) + (d ? t('Прочитано') : id === next && readN(c) ? t('Читати далі, {0}', m) : m),
              act: `data-go="theory" data-a="${c}/${id}"`,
            });
          })
          .join('')}</div>`,
    )
    .join('');
};
