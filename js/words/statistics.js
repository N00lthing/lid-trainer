/** Word trainer: totals per level and a forecast of repetitions for the coming week. */

WV.stats = () => {
  const day = (i) => {
      const d = new Date();
      d.setHours(23, 59, 59, 999);
      return +d + i * DAY;
    },
    D0 = deck().filter((id) => P.w[id].d),
    n = [0, 1, 2, 3, 4, 5, 6].map(
      (i) => D0.filter((id) => P.w[id].d <= day(i) && (!i || P.w[id].d > day(i - 1))).length,
    ),
    mx = Math.max(1, ...n),
    loc = LANGS.find((l) => l[0] === P.lang)[2];
  return {
    back: 'words/learn',
    title: t('Статистика слів'),
    h: `<section class="card" data-act="achievements">${pill()}<p>${t('Повторень усього: {0}. Сьогодні: {1}.', P.reps || 0, P.days[dkey()] || 0)}</p><p class="mute sm">${t('Один день відпочинку на тиждень не збиває стрік.')}</p></section>
 <section class="card"><h2>${t('Скільки слів знаєш')}</h2>${LEVELS_W.map((l) => {
   const a = WL.filter((id) => W[id].lvl === l),
     k = a.filter((id) => ['known', 'done'].includes(status(id))).length;
   return `<p class="mr"><span>${lv({ lvl: l })}</span>${bar(k, a.length)}<b>${k} / ${a.length}</b></p>`;
 }).join('')}</section>
 <section class="card"><h2>${t('Повторення на тиждень')}</h2><div class="fore">${n.map((x, i) => `<div><b>${x}</b><i style="height:${((x / mx) * 70 + 3) / 16}rem"></i><small>${i ? new Date(Date.now() + i * DAY).toLocaleDateString(loc, { weekday: 'short' }) : t('сьог.')}</small></div>`).join('')}</div></section>`,
  };
};
