/** Home screen: greeting, next stop, words and mistakes, route map, overview for large screens. */

// the line of the current course: the last topic, the current one and what comes next
function tripLine(k, x, over) {
  const o = B[k].order,
    i = o.indexOf(x);
  return `<div class="ln${i ? '' : ' first'}${over || i === o.length - 1 ? ' last' : ''}" aria-hidden="true">${[-1, 0, 1].map((d) => `<span class="s${d + 1}">${o[i + d] && !(over && d > 0) ? `<i></i><small lang="${d ? 'de' : ''}">${d ? esc(nameOf(k, o[i + d])) : t(over ? 'Кінцева' : 'Ти тут')}</small>` : ''}</span>`).join('')}</div>`;
}

/** The main card: the next topic of the route, or what to do when the course is finished. */
function trip() {
  const c = curCourse(),
    k = c + 'a',
    x = cur(k),
    nx = nextLv();
  if (!x) {
    const l = B[k].order.at(-1);
    return `<section class="trip"><span class="k">${COURSES[c].name}</span><h2>${t('Маршрут пройдено!')}</h2><p class="tr">${t(nx ? 'Можна їхати далі: наступний рівень зараз прихований.' : 'Усі теми позаду. Повторюй помилки й слова, щоб не забути.')}</p>${tripLine(k, l, 1)}<div class="push">${nx ? `<button class="btn" data-act="showLevel" data-c="${nx}">${t('Показати: {0}', COURSES[nx].name)}</button>` : `<button class="btn" data-go="mistakes">${t('До помилок')}</button>`}</div></section>`;
  }
  const tr = trOf(k, x),
    n = left(k, x),
    i = info(k, x),
    th = theoryLink(k, x),
    l = c === 'lid' ? null : logicOf(x);
  return `<section class="trip"><span class="k">${t(started() ? 'Далі за маршрутом' : 'Перша зупинка')}, ${COURSES[c].name}</span><h2 lang="de">${esc(nameOf(k, x))}</h2>${tr ? `<p class="tr">${esc(tr)}</p>` : ''}${tripLine(k, x)}
 <div class="d"><p class="chip" style="margin-top:1.25rem">${ic('clock')}${t('{0}, приблизно {1}', pl(n, word(k)), mins(n))}</p>${
   l
     ? `<div class="gist"><p class="mute sm">${t('Суть теми')}</p><p class="g" lang="de">${l.ex
         .slice(0, 2)
         .map((e) => esc(e[0]))
         .join('<br>')}</p><p>${fmt(T(l.t))}</p></div>`
     : ''
 }</div>
 ${i.bad ? `<p class="alert d">${ic('warn')}<span>${t('Помилки в цій темі: {0}', i.bad)}</span></p>` : ''}
 <div class="push"><button class="btn" data-act="topic" data-k="${k}" data-t="${x}">${t(started() ? 'Продовжити' : 'Почати')}</button>${th ? `<button class="btn line d" data-go="${th}">${t('Спершу теорія')}</button>` : ''}</div></section>`;
}

// greeting and line of the home screen: they follow the hour, the learning and the level, and stay the same until one of them changes
function hello() {
  const d = new Date(),
    h = d.getHours(),
    w = d.getDay(),
    work = w > 0 && w < 6,
    seed = Math.floor(daysAgo(0) / DAY),
    pick = (a, s) => a[(seed + s) % a.length],
    part =
      h < 4 || h >= 22
        ? 'night'
        : h < 11
          ? 'morning'
          : h < 14
            ? 'noon'
            : h < 17
              ? 'day'
              : h < 20 && work
                ? 'after'
                : 'evening',
    g = pick(
      GREET[d.getMonth() + 1 + '-' + d.getDate()] ||
        (part !== 'night' && part !== 'evening' && (w === 6 ? GREET.sat : w === 0 && GREET.sun)) ||
        GREET[part],
      0,
    ),
    n = P.days[dkey()] || 0,
    s = streak(),
    bad = due().length,
    kw = learned(),
    c = curCourse(),
    y = cur(c + 'a'),
    i = y && info(c + 'a', y),
    need = i ? goal(c + 'a', i.n) : 0,
    last = Object.keys(P.days).filter((k) => P.days[k] && k !== dkey()).length,
    L = [],
    add = (k, v, x = 1) => {
      for (const l of LINES[k] || []) for (let j = 0; j < x; j++) L.push([l, v]);
    };
  let line;
  if (!started()) line = [pick(LINES.first, 0)];
  else if (n && !(g[1] && Math.floor(n / 10) % 2))
    line = [pick(n >= 30 ? LINES.much : LINES.today, Math.floor(n / 10)), n];
  else if (last && ![1, 2, 3].some((k) => P.days[dkey(daysAgo(k))])) line = [pick(LINES.back, 0)];
  else if (g[1]) line = [g[1]];
  else {
    if (s > 2) add('streak', s, 2);
    if (bad > 9) add('bad', bad, 2);
    if (need && i.ok >= need * 0.6 && !i.done) add('near', nameOf(c + 'a', y), 2);
    if (kw > 49) add('words', kw, 2);
    add(c);
    add(part === 'after' ? 'evening' : part);
    add('any');
    line = pick(L, h >> 2);
  }
  const date = d.toLocaleDateString(LANGS.find((l) => l[0] === P.lang)[2], {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  return `<header class="hi"><h1 lang="de">${g[0]}</h1><p>${date[0].toUpperCase() + date.slice(1)}. ${esc(T(line[0]).replace('{0}', line[1]))}</p></header>`;
}

// pictures of the next words look out from behind the card
const peeks = (ids) => {
  const l = [];
  for (const id of [...ids, 'der Umzug', 'das Haus', 'der Zug', ...WL]) {
    const p = picOf(id);
    if (l.length > 2) break;
    if (p && !isPhoto(p)) {
      const n = p.split(' ')[0];
      if (has(window.PICS, n) && !l.includes(n)) l.push(n);
    }
  }
  return `<span class="peeks" aria-hidden="true">${l.map(svgPic).join('')}</span>`;
};

/** Offer to import progress from the older trainers, shown until it is accepted or declined. */
const oldCard = () => {
  const old = !P.old && Object.keys(oldProgress()).length;
  return old
    ? `<section class="card oldc"><h3>${t('Знайдено прогрес зі старих тренажерів')}</h3><p class="mute sm">${t('Можна перенести: {0}.', pl(old, 'task'))}</p><p class="r"><button class="btn dark" data-act="importOld">${t('Перенести')}</button><button class="btn line" data-act="skipOld">${t('Не треба')}</button></p></section>`
    : '';
};

// first visit: which levels to show
let picked = null;

/** First visit: choice of levels. */
function chooser() {
  if (!picked)
    picked = new Set(
      P.old
        ? []
        : Object.keys(oldProgress())
            .map((id) => B[ALL[id].k].c)
            .filter((c) => KS.includes(c)),
    );
  return {
    tab: 'home',
    h: `${oldCard()}<section class="pick"><h1>${t('Що ти зараз вчиш?')}</h1><p class="mute">${t('Можна вибрати кілька. Решту сховаємо, щоб не заважала. Змінити вибір можна будь-коли в меню «Мої рівні».')}</p>
 <div class="list">${KS.map((c) => `<button class="li" role="checkbox" aria-checked="${picked.has(c)}" data-act="pickLevel" data-c="${c}">${badge(c)}<span class="sp"><b>${COURSES[c].name}</b><small>${t(COURSES[c].about)}</small></span><span class="tk-b">${ic('ok')}</span></button>`).join('')}</div>
 <button class="btn dark wide" data-act="pickDone" ${picked.size ? '' : 'disabled'}>${t('Готово')}</button><button class="lk" data-act="pickAll">${t('Показати все')}</button></section>${seg(
   'data-lang',
   LANGS.map((l) => [l[0], l[1]]),
   P.lang,
   t('Мова інтерфейсу й підказок'),
 )}`,
  };
}

/** The home screen itself. */
VIEW.home = () => {
  if (!P.lvd && (picked || !started())) return chooser();
  const a = SH(),
    BK = Object.keys(B).filter((k) => NOT_W(k) && a.includes(B[k].c)),
    total = BK.reduce((s, k) => s + B[k].items.length, 0),
    known = BK.reduce((s, k) => s + know(k), 0),
    wq = queue(),
    n = due().length,
    any = deck().length;
  const weak = Object.keys(B)
      .filter((k) => B[k].c === 'w' || a.includes(B[k].c))
      .flatMap((k) => B[k].order.filter((y) => k !== 'wb' || wordsOn(SETS[y].z)).map((y) => [k, y, info(k, y).bad]))
      .filter((y) => y[2])
      .sort((p, q) => q[2] - p[2])
      .slice(0, 3),
    by = [...a, 'w'].map((k) => [k, due(k).length]).filter((y) => y[1]);
  return {
    tab: 'home',
    h: `<div class="home"><div class="h-a">${hello()}${oldCard()}
 <div class="duo"><div class="tilew">${peeks(wq.q)}<button class="sq" data-go="words"><b>${t('Слова')}</b><small>${any ? (!wq.q.length ? t('На зараз усе повторено') : t('Повторити: {0}. Нових: {1}.', Math.min(30, wq.d.length), Math.min(wq.n.length, opt().n))) : t('Картки з картинками')}</small><span class="num">${any ? wq.q.length || ic('ok') : WL.length}</span></button></div>
 <button class="sq" data-go="mistakes"><b>${t('Помилки')}</b><small>${n ? by.map(([k, y]) => COURSES[k].badge + ': ' + y).join(', ') : t('Колія вільна, можна їхати далі.')}</small><span class="num">${n}</span></button></div>${week()}</div>${trip()}</div>
 <section class="route"><p class="tot"><b class="num">${known}</b> ${t('з {0} завдань ти вже знаєш', total)}</p><div id="mapbar"></div><div id="map" role="group" aria-label="${t('Карта маршруту')}"></div></section>
 <div class="list d crs">${a
   .map((k) => {
     const y = cur(k + 'a'),
       [p, q] = units(k).p[1];
     return li2({
       c: k,
       n: COURSES[k].name,
       s: y ? t('Далі: {0}', esc(nameOf(k + 'a', y))) : t('Маршрут пройдено!'),
       x: `<span class="cb" data-c="${k}">${bar(p, q)}</span>`,
       v: `${p} / ${q}`,
       act: `data-go="${k}"`,
     });
   })
   .join('')}</div>
 <div class="three b3 d"><section class="blk d"><b class="h2">${t('Слабкі місця')}</b>${weak.length ? `<div class="list">${weak.map(([k, y, z]) => li2({ c: B[k].c, n: esc(nameOf(k, y)), s: note(trOf(k, y)) + pl(z, 'mistake'), act: `data-act="topic" data-k="${k}" data-t="${y}"` })).join('')}</div>` : `<p class="mute sm">${t('Поки що немає помилок.')}</p>`}</section>
 <section class="blk d" data-act="achievements"><b class="h2">${t('Досягнення')}</b><p class="mute sm">${t('{0} з {1} отримано', achN(), achAll())}</p><p class="medals">${
   ACH.flatMap((a) => a[1])
     .filter((a) => P.ach[a[0]])
     .slice(-5)
     .map((a) => `<span class="medal got">${ic(a[3])}</span>`)
     .join('') || `<span class="medal">${ic('flag')}</span>`
 }</p></section>${fact()}</div>
 <div class="m">${fact()}</div>
 <div class="list m">${li2({ icon: 'link', n: t('Корисності'), s: t('Перевірка текстів, словники, новини'), act: 'data-go="tools"' })}${P.inst || standalone() ? '' : li2({ icon: 'phone', n: t('Встановити як додаток'), s: t('Своя іконка, відкривається без браузера і працює без мережі.'), act: 'data-act="install"' })}</div>`,
  };
};
