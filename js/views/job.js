/** Job search, #job: the last section, after B2. So far only its plan (data/job/job.js), the content comes later. */

/** Title of the section with its place in the course. Shown and hidden together with B2, like the phrases. */
const jobRow = (f = row) =>
  f({ icon: 'case', n: t('Пошук роботи'), s: t('Після B2'), act: 'data-go="job"', x: '<span></span>', v: ' ' });

VIEW.job = () => ({
  tab: 'job',
  c: 'b2',
  title: t('Пошук роботи'),
  back: 'home',
  h: `<section class="hero"><h1>${t('Пошук роботи')}</h1><p class="sm">${t('Співбесіда й розмови з роботодавцем німецькою.')}</p><p class="r asc"><span class="reg" data-r="f">${t('Після B2')}</span></p></section>${phOn() ? '' : hiddenLevel('b2')}
 <section class="card"><b class="h2">${t('Поки що тут план')}</b><p class="mute sm">${t('Фрази, зразки відповідей і вправи зʼявляться згодом. А поки допоможуть «Вирази».')}</p><button class="btn line wide" data-go="phrases">${t('До виразів')}</button></section>
 <p class="stepn">${t('Теми')}</p>${window.JOB.map(
   (x, i) =>
     `<details class="acc"><summary><span class="sp"><b>${i + 1}. <span lang="de">${esc(x.n)}</span></b><small>${P.lang === 'de' ? '' : esc(T([...x.tr, '']))}</small></span></summary><div class="fold"><p class="mute sm">${t('Що тут буде')}</p><ul>${x.p.map((y) => `<li>${esc(T(y))}</li>`).join('')}</ul></div></details>`,
 ).join('')}`,
});
