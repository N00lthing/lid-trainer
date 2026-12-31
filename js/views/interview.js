/**
 * Mock interview of the level "Jobsuche": one question per page, #interview/<number>. The learner answers aloud and then
 * compares the answer with a plan and a sample. Nothing is recorded, stored or graded.
 */

/** All questions: first one from each topic, as in a real interview, then the second ones. */
const ASKED = [0, 1].flatMap((n) => window.JOB.map((x) => ({ x: x.id, q: x.i[n] })));

/** Loudspeaker for any German text. */
const sayText = (s) =>
  TTS
    ? `<button class="ico" data-act="sayText" data-s="${esc(s)}" aria-label="${t('Послухати')}">${ic('vol')}</button>`
    : '';

VIEW.interview = (a) => {
  const n = /^\d+$/.test(a) && ASKED[+a] ? +a : 0,
    { x, q } = ASKED[n],
    [de, ua, en, plan, sample, sua, sen] = q,
    tr = (u, e) => (P.lang === 'de' ? '' : `<p class="mute sm">${esc(P.lang === 'en' ? e : u)}</p>`);
  return {
    tab: 'job',
    c: 'job',
    back: 'job/practice',
    title: t('Пробна співбесіда'),
    h: `<p class="r">${bar(n + 1, ASKED.length)}<b class="sm">${t('{0} з {1}', n + 1, ASKED.length)}</b></p>
 <section class="hero"><p class="mute sm" lang="de">${esc(nameOf('joba', x))}</p><div class="r"><h1 class="sp" lang="de">${esc(de)}</h1>${sayText(de)}</div>${tr(ua, en)}</section>
 <section class="card"><b class="h2">${t('Відповідай уголос')}</b><p>${esc(T(plan))}</p><p class="mute sm">${t('Говори про себе, а потім порівняй зі зразком. Нічого не записується.')}</p></section>
 <details class="acc"><summary><span class="sp"><b>${t('Зразок відповіді')}</b></span></summary><div class="fold"><p class="r"><b class="sp" lang="de">${esc(sample)}</b>${sayText(sample)}</p>${tr(sua, sen)}</div></details>
 ${n + 1 < ASKED.length ? `<button class="btn wide" data-go="interview" data-a="${n + 1}">${t('Наступне запитання')}</button>` : `<button class="btn wide" data-go="job" data-a="practice">${t('До маршруту')}</button>`}<button class="btn line wide" data-go="theory" data-a="job/${x}">${t('Фрази до цієї теми')}</button>`,
  };
};

/** The way into the mock interview from the level's pages. */
const askRow = () =>
  row({
    icon: 'mic',
    n: t('Пробна співбесіда'),
    s: t('{0} запитань: скажи вголос і порівняй зі зразком', ASKED.length),
    act: 'data-go="interview"',
  });
