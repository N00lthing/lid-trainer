/** The official BAMF catalogue for "Leben in Deutschland": topics, search, questions with answers. */

/** List of all catalogue topics: #words/lid. */
const catalogue = () => {
  const c = 'lid',
    k = 'lidb',
    b = B[k],
    now = cur(k);
  return {
    tab: c,
    c,
    back: 'lid/practice',
    title: t(COURSES[c].words),
    h: `<section class="hero"><h1>${t(COURSES[c].words)}</h1><p class="sm">${t('Впевнено {0} з {1} тем', done(k), b.order.length)}</p></section>${reference().replaceAll(t('Шукати форму або правило'), t('Шукати питання: слово або номер'))}${row({ icon: 'next', n: t('По порядку з №{0}', esc(LID.o[P.pos % LID.o.length].n)), s: t('20 питань поспіль, як у переліку'), act: 'data-act="seq"' })}
 ${b.zones.map((z) => `<p class="stepn">${t(z.n)}</p>${stations(k, z.t, now)}`).join('')}<p class="mute sm">${t('300 загальних питань і 10 про Баден-Вюртемберг, редакція BAMF від 07.05.2025.')}</p>`,
  };
};

/** All questions of a topic with the right answers: #answers/<branch>/<topic>. */
VIEW.answers = (a) => {
  const [k, x] = a.split('/');
  if (!B[k]?.topics[x]) return VIEW.lid();
  return {
    tab: 'lid',
    c: 'lid',
    back: k === 'lidb' ? 'words/lid' : 'lid/practice',
    title: t('Питання з відповідями'),
    h: `<article class="art"><h1 lang="de">${esc(nameOf(k, x))}</h1>${note(trOf(k, x), 'mute')}<section class="card"><ul class="qa">${of(
      k,
      x,
    )
      .map((i) =>
        i.num
          ? catRow(i)
          : `<li><p lang="de"><b>${esc(i.de)}</b></p>${i.tr ? `<p class="mute sm">${esc(i.tr)}</p>` : ''}<p class="good" lang="de">${esc(i.o[0].t)}</p><p class="sm">${esc(i.why)}</p></li>`,
      )
      .join(
        '',
      )}</ul></section><button class="btn wide" data-act="topic" data-k="${k}" data-t="${x}">${t('Тренувати цю тему')}</button></article>`,
  };
};
