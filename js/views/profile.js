/** Achievements, useful services, settings, about the app. */

/** Secret achievements show only a hint until they are earned. */
VIEW.achievements = () => ({
  tab: 'home',
  back: 'home',
  title: t('Досягнення'),
  h: `<section class="card">${pill()}<p class="mute sm">${t('Один день відпочинку на тиждень не збиває стрік.')}</p><b>${t('{0} з {1} отримано', achN(), achAll())}</b>${bar(achN(), achAll())}</section>
 ${ACH.map(
   ([g, l]) =>
     `<h2>${t(g)}</h2><div class="tiles">${l
       .map(([id, n, d, i, f, secret]) => {
         const got = P.ach[id],
           [a, b] = f();
         return `<div class="tile${got ? ' got' : secret ? ' sec' : ''}"><span class="medal${got ? ' got' : secret ? ' sec' : ''}">${ic(secret && !got ? 'ask' : i)}</span><b>${secret && !got ? '???' : t(n)}</b><small>${t(d)}</small>${got ? ic('ok', 'chk') : id === 'clear' ? `<small><b>${due().length} → 0</b></small>` : b > 1 ? `<small><b>${Math.min(a, b)} / ${b}</b></small>` : ''}</div>`;
       })
       .join('')}</div>`,
 ).join('')}`,
});

/** Useful external apps and sites from data/guides/tools.js. */
VIEW.tools = () => ({
  tab: 'home',
  back: 'home',
  title: t('Корисності'),
  h: `<section class="hero"><h1>${t('Корисності')}</h1><p class="sm">${t('Застосунки й сайти, які справді допомагають з німецькою.')}</p></section>
 <div class="card tip"><b>${t('Спершу напиши, потім перевір')}</b><p>${t('Напиши текст без підказок, тоді дивись виправлення й шукай правило. На іспиті помічників не буде. Імена, адреси й номери документів у такі сервіси не вставляй.')}</p></div>
 ${TOOLS.map((g) => `<h2>${T(g.n)}</h2><div class="rows">${g.i.map(([n, s, p, u]) => row({ icon: 'link', n: esc(n), s: esc(T(s)) + `<span class="note price">${esc(T(p))}</span>`, href: Array.isArray(u) ? T(u) : u })).join('')}</div>`).join('')}
 <p class="mute sm">${t('Сервіси перевірено у грудні 2026. Ціни й умови можуть змінитися. Це не реклама.')}</p>`,
});

/** On/off switch. act is the action in ACT that it triggers. */
const switcher = (act, on, label) =>
  `<button class="sw" role="switch" aria-checked="${!!on}" data-act="${act}" aria-label="${esc(label)}"><i></i></button>`;

/** Language, appearance, size, levels, sounds, backup and reset. */
VIEW.settings = () => ({
  tab: 'home',
  back: 'home',
  title: t('Налаштування'),
  h: `<h2>${t('Мова інтерфейсу й підказок')}</h2>${seg(
    'data-lang',
    LANGS.map((l) => [l[0], l[1]]),
    P.lang,
    t('Мова інтерфейсу й підказок'),
  )}<p class="mute sm">${t('Німецькі завдання й приклади лишаються німецькою.')}</p>
 <h2>${t('Вигляд')}</h2>${seg(
   'data-mode',
   [
     ['auto', t('Як у системі')],
     ['light', t('Світла')],
     ['dark', t('Темна')],
   ],
   P.mode,
   t('Вигляд'),
 )}<div class="d"><div class="part"><p class="stepn">${t('Розмір інтерфейсу')}</p>${seg(
   'data-z',
   [
     [0.9, t('Менший')],
     [1, t('Авто')],
     [1.15, t('Більший')],
     [1.3, t('Найбільший')],
   ],
   P.z || 1,
   t('Розмір інтерфейсу'),
 )}<p class="mute sm">${t('Авто підлаштовується під розмір вікна.')}</p></div></div>
 <h2>${t('Навчання')}</h2>
 ${P.lang === 'de' ? '' : `<div class="card r"><span class="sp"><b>${t('Одразу показувати переклад')}</b><small>${t('Інакше він захований під «Підказка».')}</small></span>${switcher('hintAlways', P.hint, t('Одразу показувати переклад'))}</div>`}
 <div class="card r"><span class="sp"><b>${t('Звуки')}</b><small>${t('Після відповіді, наприкінці вправи і для досягнень.')}</small></span>${switcher('sound', P.sound, t('Звуки'))}</div>
 <h2>${t('Застосунок')}</h2>${row({ icon: 'route', n: t('Показати гайд'), s: t('Шість кроків: що тут і де'), act: 'data-act="guide"' })}${row({ icon: 'phone', n: t('Встановити як додаток'), s: t(standalone() ? 'Уже встановлено' : 'Відкривається без браузера і працює без мережі'), act: 'data-act="install"' })}${row({ icon: 'ask', n: t('Про застосунок'), s: t('Джерела, приватність, контакт'), act: 'data-go="about"' })}
 <div class="card r start">${ic('bell')}<span><b>${t('Нагадування на телефон')}</b><small>${t('Ще не працюють: для них потрібен невеликий сервер. Це наступний крок.')}</small></span></div>
 <h2>${t('Незрозуміле слово?')}</h2>${deepl()}
 <h2>${t('Прогрес')}</h2><p class="mute sm">${t('Прогрес зберігається лише в цьому браузері. Щоб перенести його на інший пристрій, збережи копію.')}</p><div class="rows">${row({ icon: 'save', n: t('Зберегти копію прогресу'), act: 'data-act="backup"' })}${row({ icon: 'repeat', n: t('Відновити з копії'), act: 'data-act="restore"' })}${Object.keys(oldProgress()).length ? row({ icon: 'next', n: t('Перенести зі старих тренажерів'), s: pl(Object.keys(oldProgress()).length, 'task'), act: 'data-act="importOld"' }) : ''}${row({ icon: 'close', n: t('Почати з нуля'), act: 'data-act="wipe"' })}</div><input type="file" id="file" accept=".json,application/json" hidden>`,
});

/** What the app is, its sources, privacy, contact and version. Texts: data/guides/about.js. */
VIEW.about = () => {
  const authors = Object.values(CLIPS)
      .filter((c) => c[2])
      .map((c) => c[1])
      .join(', '),
    version = document.querySelector('script[src*="?v="]').src.split('?v=')[1];
  return {
    tab: 'home',
    back: 'settings',
    title: t('Про застосунок'),
    h: `${ABOUT.map((s) => `<h2>${esc(T(s.n))}</h2><section class="card">${s.p.map((p) => `<p>${esc(T(p).replace('{clips}', authors))}</p>`).join('')}</section>`).join('')}
 <h2>${t('Контакт')}</h2>${row({ icon: 'link', n: t('Написати на GitHub'), s: t('Про помилку або права на матеріал. Потрібен акаунт GitHub, повідомлення видно всім.'), href: REPO + '/issues' })}
 <p class="mute sm">${t('Версія {0}', esc(version))}</p>`,
  };
};

/** Is the app running as an installed app? */
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
