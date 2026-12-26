/** Page after a finished step: a real-life challenge, new skills, films and songs. */

/** Address: #step/<course>/<number of the step>. */
VIEW.step = (a) => {
  const [c, i] = a.split('/'),
    s = /^\d+$/.test(i) && ADVICE[c]?.[+i];
  if (!s) return VIEW.a1('practice');
  const id = c + '-' + i,
    ok = stepDone(c, +i),
    won = ok[0] === ok[1] || P.steps[id],
    did = P.did[id],
    yt = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
  const title =
    c === 'lid'
      ? t(won ? 'Тему «{0}» пройдено!' : 'Після теми «{0}»', t(STEPS.lid[i].n))
      : won
        ? t('Крок {0} пройдено!', +i + 1)
        : t('Після кроку {0}', +i + 1);
  return {
    tab: c,
    c,
    back: c + '/practice',
    title: t('До маршруту'),
    h: `<div class="r head">${badge(c)}<h1>${title}</h1></div>${won ? '' : `<p class="mute">${t('Пройдено тем: {0} з {1}. Зазирнути можна вже зараз.', ...ok)}</p>`}
 <section class="hero try"><b class="r sm">${ic('cup')}${t('Спробуй сьогодні')}</b><h2>${t(s[2])}</h2><p class="say" lang="de">${esc(s[3])}</p><button class="btn ghost" data-act="did" data-id="${id}" aria-pressed="${!!did}">${did ? ic('ok') + t('Вдалося! Так тримати') : t('Зроблено')}</button></section>
 <section class="card"><h3>${t('Ти вже це можеш!')}</h3>${[s[4], s[5]].map((x) => `<p class="r can">${ic('ok')}<span>${t(x)}</span></p>`).join('')}</section>
 ${WATCH[id] ? `<div><h3>${t('Подивись німецькою')}</h3><p class="mute sm">${t('Твого рівня вже досить для цього.')}</p></div><div class="rows">${WATCH[id].map((x) => row({ icon: 'screen', n: esc(x[0]), s: t(x[1]), href: yt(x[2]) })).join('')}</div>` : ''}
 ${MUSIC[id] ? `<div><h3>${t('Послухай німецькою')}</h3><p class="mute sm">${t('Можна й підспівувати.')}</p></div><div class="rows">${MUSIC[id].map((x) => row({ icon: 'note', n: esc(x[0]), s: t(x[1]), href: yt(x[0].replace(':', '')) })).join('')}</div>` : ''}
 <button class="btn dark wide" data-go="${c}" data-a="practice">${t('До маршруту')}</button>`,
  };
};
