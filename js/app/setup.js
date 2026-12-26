/** First visit: language and look, levels, habits. Then the guided tour (js/app/guide.js). */

/** picked: the levels ticked so far, null when the choice is not open. setupStep: 0, 1 or 2. */
let picked = null,
  setupStep = 0;

/** Names of the steps, shown as stations. */
const SETUP_STOPS = ['Мова', 'Рівні', 'Звички'];

/** Content of the steps. end: the main button, and a quieter one below it. */
const SETUP = [
  () => ({
    n: t('Налаштуймо все під тебе'),
    s: t('Три короткі кроки. Усе це можна змінити пізніше в налаштуваннях.'),
    h: `<h2>${t('Мова інтерфейсу й підказок')}</h2>${seg(
      'data-lang',
      LANGS.map((l) => [l[0], l[1]]),
      P.lang,
      t('Мова інтерфейсу й підказок'),
    )}<h2>${t('Вигляд')}</h2>${seg(
      'data-mode',
      [
        ['auto', t('Як у системі')],
        ['light', t('Світла')],
        ['dark', t('Темна')],
      ],
      P.mode,
      t('Вигляд'),
    )}`,
    end: [`<button class="btn dark wide" data-act="setupTo" data-i="1">${t('Далі')}</button>`],
  }),
  () => ({
    top: oldCard(),
    n: t('Що ти зараз вчиш?'),
    s: t('Можна вибрати кілька. Решту сховаємо, щоб не заважала. Змінити вибір можна будь-коли в меню «Мої рівні».'),
    h: `<div class="list">${KS.map((c) => `<button class="li" role="checkbox" aria-checked="${picked.has(c)}" data-act="pickLevel" data-c="${c}">${badge(c)}<span class="sp"><b>${COURSES[c].name}</b><small>${t(COURSES[c].about)}</small></span><span class="tk-b">${ic('ok')}</span></button>`).join('')}</div>`,
    end: [
      `<button class="btn dark wide" data-act="setupTo" data-i="2" ${picked.size ? '' : 'disabled'}>${t('Далі')}</button>`,
      `<button class="lk" data-act="pickAll">${t('Показати все')}</button>`,
    ],
  }),
  () => ({
    n: t('Як тобі зручніше вчитися?'),
    s: t('Останній крок, і можна їхати.'),
    h: `${P.lang === 'de' ? '' : `<div class="card r"><span class="sp"><b>${t('Одразу показувати переклад')}</b><small>${t('Інакше він захований під «Підказка».')}</small></span>${switcher('hintAlways', P.hint, t('Одразу показувати переклад'))}</div>`}
 <div class="card r"><span class="sp"><b>${t('Звуки')}</b><small>${t('Після відповіді, наприкінці вправи і для досягнень.')}</small></span>${switcher('sound', P.sound, t('Звуки'))}</div>
 ${P.inst || standalone() ? '' : row({ icon: 'phone', n: t('Встановити як додаток'), s: t('Відкривається без браузера і працює без мережі'), act: 'data-act="install"' })}`,
    end: P.gd
      ? [`<button class="btn dark wide" data-act="setupDone">${t('Готово')}</button>`]
      : [
          `<button class="btn dark wide" data-act="setupDone" data-tour="1">${t('Показати застосунок')}</button>`,
          `<button class="lk" data-act="setupDone">${t('Розберусь самостійно')}</button>`,
        ],
  }),
];

/** The open step. Shown by VIEW.home until the levels have been chosen. */
function setup() {
  // levels with progress from the older trainers are ticked already
  if (!picked)
    picked = new Set(
      P.old
        ? []
        : Object.keys(oldProgress())
            .map((id) => B[ALL[id].k].c)
            .filter((c) => KS.includes(c)),
    );
  const s = SETUP[setupStep]();

  return {
    tab: 'home',
    setup: 1,
    h: `<section class="pick"><div class="lname">${LOGO}<span class="sp"><b>Integration App</b><small>${t('Німецька від A1 до B2')}</small></span></div><ol class="stops">${SETUP_STOPS.map((x, i) => `<li class="${i < setupStep ? 'past-s ' : ''}${i && i <= setupStep ? 'done-w' : ''}" ${i === setupStep ? 'aria-current="step"' : ''}>${t(x)}</li>`).join('')}</ol>${s.top || ''}<h1 tabindex="-1">${s.n}</h1><p class="mute">${s.s}</p>${s.h}<div class="ends">${setupStep ? `<div class="r"><button class="btn line" data-act="setupTo" data-i="${setupStep - 1}">${t('Назад')}</button>${s.end[0]}</div>` : s.end[0]}${s.end[1] || ''}</div></section>`,
  };
}

Object.assign(ACT, {
  setupTo({ i }) {
    const back = +i < setupStep;
    setupStep = +i;
    morph(back ? 'back' : 'on', () => {
      render();
      $('main').querySelector('h1').focus({ preventScroll: true });
    });
  },
  pickLevel(d, b) {
    picked.has(d.c) ? picked.delete(d.c) : picked.add(d.c);
    b.setAttribute('aria-checked', picked.has(d.c));
    document.querySelector('[data-act=setupTo].dark').disabled = !picked.size;
  },
  pickAll() {
    picked = new Set(KS);
    ACT.setupTo({ i: 2 });
  },
  /** The choice is saved, the app opens, and the tour starts at once if it was asked for. */
  setupDone({ tour: show }) {
    P.lv = picked.size === KS.length ? [] : KS.filter((c) => picked.has(c));
    P.lvd = 1;
    P.c = SH()[0];
    if (!show) P.gd = 1;
    picked = null;
    setupStep = 0;
    save();
    morph('on', () => render());
    if (show) setTimeout(guide, 700);
    else toast(t('Гайд чекає в налаштуваннях'));
  },
});
