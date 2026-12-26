/** Mistakes that wait to be repeated, all together or by course. */

/** The selected filter is saved in P.rm. */
VIEW.mistakes = () => {
  const m = SH().includes(P.rm) || P.rm === 'w' ? P.rm : 'all',
    f = m === 'all' ? null : m,
    d = due(f),
    n = Math.min(15, d.length),
    g = {};
  for (const i of d) {
    const x = i.k + '|' + i.t;
    g[x] = (g[x] || 0) + 1;
  }
  const later = Object.keys(P.q).filter(
    (id) => P.q[id].x && ALL[id] && P.q[id].d > eod() && (!f || B[ALL[id].k].c === f) && seenTask(ALL[id]),
  ).length;
  return {
    tab: 'mistakes',
    title: t('Помилки'),
    h: `<section class="act" ${f ? `data-c="${f}"` : ''}><h1>${n ? (f ? t('{0}, лише {1}', pl(n, 'task'), COURSES[f].name) : t('{0} з усіх розділів упереміш', pl(n, 'task'))) : t('На сьогодні все виправлено')}</h1><p class="mute">${t('Помилка повертається через 1, 3 і 7 днів, а потім зникає з черги.')}${later ? ' ' + t('Пізніше повернуться: {0}.', later) : ''}</p>${n ? `<button class="btn ${f ? '' : 'dark'} wide" data-act="review" data-f="${m}">${t('Почати, приблизно {0}', mins(n))}</button>` : ''}</section>
 <div class="modes" role="group" aria-label="${t('Помилки')}">${[['all', t('Усе разом')], ...SH().map((c) => [c, t('Лише ' + COURSES[c].badge)]), ['w', t('Лише слова')]].map(([k, l]) => `<button data-rm="${k}" ${COURSES[k] ? `data-c="${k}"` : ''} aria-pressed="${m === k}"><b>${due(COURSES[k] ? k : null).length}</b><small>${l}</small></button>`).join('')}</div>
 ${
   d.length
     ? `<h2>${t('Де саме помилки')}</h2><div class="rows">${Object.entries(g)
         .sort((a, b) => b[1] - a[1])
         .map(([x, z]) => {
           const [k, y] = x.split('|');
           return row({
             c: B[k].c,
             n: esc(nameOf(k, y)),
             s: note(trOf(k, y)) + pl(z, 'mistake'),
             act: `data-act="reviewTopic" data-k="${k}" data-t="${y}"`,
           });
         })
         .join('')}</div>`
     : ''
 }`,
  };
};
