/**
 * Level "Jobsuche": the field of work a learner prepares for, and the guide to applications with free AI.
 * #track (choice), #track/<field>, #track/<field>/<stage>, #apply (steps), #apply/<step>. Data: data/job/tracks.js, data/job/ai.js.
 */

/** Ids of all points that can be ticked. */
const JOB_TICKS = new Set([...Object.keys(window.JOB_ITEMS), ...window.JOB_AI.flatMap((s) => s.c.map((x) => x[0]))]);

const trackOf = (id) => window.JOB_TRACKS.find((x) => x.id === id);

/** One stage of a field: what every field has, then what is special here. */
const stageOf = (x, i) => {
  const s = window.JOB_STAGES[i],
    g = x.g[i],
    all = (k) => [...s[k], ...(g[k] || [])];
  return { n: s.n, m: all('m'), b: all('b'), say: all('say'), l: all('l') };
};

/** Ids of the points of a stage, or of the whole field. */
const stageTicks = (x, i) => [...stageOf(x, i).m, ...stageOf(x, i).b];
const trackTicks = (x) => x.g.flatMap((_, i) => stageTicks(x, i));
const ticked = (ids) => ids.filter((k) => P.jk[k]).length;

/** Point of a checklist. */
const tickPoint = (k, text) =>
  `<button class="tick" role="checkbox" aria-checked="${!!P.jk[k]}" data-act="jobTick" data-k="${k}"><i>${ic('ok')}</i><span>${fmt(T(text))}</span></button>`;

const tickCard = (title, ids) =>
  ids.length
    ? `<section class="card"><h2>${title}</h2><div>${ids.map((k) => tickPoint(k, window.JOB_ITEMS[k])).join('')}</div></section>`
    : '';

/** Row of a list with points: how many are ticked. */
const tickRow = (ids, name, act) => {
  const n = ticked(ids);
  return row({
    icon: n === ids.length ? 'ok' : 'dot',
    on: n === ids.length,
    n: name,
    s: n === ids.length ? t('Готово') : n ? t('Зроблено {0} з {1}', n, ids.length) : pl(ids.length, 'point'),
    act,
  });
};

/** Official pages as rows. */
const linkRows = (l) =>
  l.length
    ? `<h2>${t('Офіційні сторінки')}</h2><div class="rows">${l.map((y) => row({ icon: 'link', n: T(y[0]), s: T(y[1]), href: y[2] })).join('')}</div>`
    : '';

/** The two ways in, at the top of the level's route. */
const trackRows = () => {
  const x = trackOf(P.jt);
  return `<div class="rows">${row({
    icon: 'case',
    n: x ? T(x.n) : t('Обери свій напрям'),
    s: x
      ? t('Твій напрям, зроблено {0} з {1}', ticked(trackTicks(x)), trackTicks(x).length)
      : t('Папери, співбесіда й запитання саме для твоєї галузі'),
    act: `data-go="track" data-a="${x ? x.id : ''}"`,
  })}${row({ icon: 'spark', n: t('Заявки з безкоштовним ШІ'), s: t('Від оголошення до листа за 8 кроків'), act: 'data-go="apply"' })}</div>`;
};

const factsNote = () =>
  `<p class="mute sm">${t('Загальна інформація, не юридична порада. Перевірено {0}.', '02.01.2027')}</p>`;

VIEW.track = (a) => {
  const [id, n] = a.split('/'),
    x = trackOf(id),
    page = { tab: 'job', c: 'job', back: 'job/practice', title: t('Твій напрям') };
  if (!x)
    return {
      ...page,
      h: `<section class="hero"><h1>${t('Обери напрям')}</h1><p class="sm">${t('Від нього залежить, які папери потрібні й що питають. Змінити можна будь-коли, позначки збережуться.')}</p></section><div class="rows">${window.JOB_TRACKS.map(
        (y) =>
          row({
            icon: y.id === P.jt ? 'ok' : 'dot',
            on: y.id === P.jt,
            n: T(y.n),
            s: T(y.s),
            act: `data-act="jobTrack" data-k="${y.id}"${y.id === P.jt ? ' aria-current="true"' : ''}`,
          }),
      ).join('')}</div><button class="btn line wide" data-act="jobTrack" data-k="">${t('Без напряму')}</button>`,
    };
  if (!/^[0-4]$/.test(n)) {
    const ids = trackTicks(x),
      done = ticked(ids);
    return {
      ...page,
      h: `<article class="art"><h1>${T(x.n)}</h1>${P.lang === 'de' ? '' : `<p class="mute" lang="de">${DE(x.n)}</p>`}<section class="card"><h2>${t('Чи потрібен дозвіл?')}</h2><p>${T(x.p)}</p></section><p class="r">${bar(done, ids.length)}<span>${t('{0} з {1}', done, ids.length)}</span></p><div class="rows">${x.g.map((_, i) => tickRow(stageTicks(x, i), `${i + 1}. ${T(window.JOB_STAGES[i].n)}`, `data-go="track" data-a="${x.id}/${i}"`)).join('')}</div><button class="btn line wide" data-go="track">${t('Змінити напрям')}</button>${factsNote()}</article>`,
    };
  }
  const i = +n,
    s = stageOf(x, i),
    next = window.JOB_STAGES[i + 1];
  return {
    ...page,
    back: 'track/' + x.id,
    title: T(x.n),
    h: `<article class="art"><h1>${T(s.n)}</h1><p class="mute">${t('{0}, етап {1} з {2}', T(x.n), i + 1, x.g.length)}</p>${tickCard(t(i === 1 ? 'Обовʼязково' : 'Що зробити'), s.m)}${tickCard(t(i === 1 ? 'Краще мати' : 'Якщо це про тебе'), s.b)}<section class="card"><h2>${t('Готові фрази')}</h2>${BL.say(s.say)}</section>${i === 3 ? `<section class="card"><h2>${t('Що можуть спитати')}</h2>${BL.say(x.q)}</section>${askRow()}` : ''}${linkRows(s.l.map((k) => window.JOB_LINKS[k]))}${next ? `<button class="btn wide" data-go="track" data-a="${x.id}/${i + 1}">${t('Далі: {0}', T(next.n))}</button>` : `<button class="btn wide" data-go="apply">${t('Заявки з безкоштовним ШІ')}</button>`}</article>`,
  };
};

VIEW.apply = (a) => {
  const all = window.JOB_AI,
    i = all.findIndex((s) => s.id === a),
    s = all[i],
    page = { tab: 'job', c: 'job', back: s ? 'apply' : 'job/practice', title: t('Заявки з безкоштовним ШІ') };
  if (!s)
    return {
      ...page,
      h: `<article class="art"><h1>${t('Заявки з безкоштовним ШІ')}</h1><p class="mute">${t('ШІ пише чернетку. Ти перевіряєш кожне слово й надсилаєш сам / сама. Застосунок нічого не відправляє.')}</p><div class="rows">${all
        .map((y, j) =>
          row({
            icon: y.c.every((c) => P.jk[c[0]]) ? 'ok' : 'dot',
            on: y.c.every((c) => P.jk[c[0]]),
            n: `${j + 1}. ${T(y.n)}`,
            s: T(y.s),
            act: `data-go="apply" data-a="${y.id}"`,
          }),
        )
        .join('')}</div>${factsNote()}</article>`,
    };
  const next = all[i + 1];
  return {
    ...page,
    h: `<article class="art"><h1>${T(s.n)}</h1><p class="mute">${t('Крок {0} з {1}', i + 1, all.length)}</p><section class="card">${s.b.map(([k, y]) => BL[k](y)).join('')}</section>${(s.q || []).map(([q, about]) => `<section class="card"><h2>${t('Готовий запит')}</h2><p class="prompt" lang="de">${esc(q)}</p>${P.lang === 'de' ? '' : `<p class="mute sm">${T(about)}</p>`}<button class="btn wide" data-act="copyPrompt">${t('Скопіювати запит')}</button></section>`).join('')}<section class="card"><h2>${t('Перевір себе')}</h2><div>${s.c.map(([k, text]) => tickPoint(k, text)).join('')}</div></section>${linkRows(s.l || [])}<button class="btn line wide" data-go="${next ? 'apply' : 'job'}" data-a="${next ? next.id : 'practice'}">${next ? t('Далі: {0}', T(next.n)) : t('До маршруту')}</button></article>`,
  };
};
