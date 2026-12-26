/** Guided tour of the home screen for new learners. */

// A short tour for a first visit: it lights up the real parts of the home screen one by one. It opens once, after the levels are chosen
// (ACT.pickDone in js/app/actions.js), can be refused at any step, and starts again from the settings. P.gd = 1: seen or refused.
const big = () => matchMedia('(min-width:900px)').matches;

// [what to light up, title, text]
const GUIDE = () => [
  ['.trip', t('Твоя наступна зупинка'), t('Не знаєш, з чого почати? Ця картка завжди веде до потрібної теми.')],
  [
    '.duo .sq[data-go=words]',
    t('Слова з картинками'),
    t('Картки повертаються саме тоді, коли слово ось-ось забудеться.'),
  ],
  ['.duo .sq[data-go=mistakes]', t('Помилки не губляться'), t('Вони збираються тут, щоб повторити їх окремо.')],
  ['.route', t('Карта рівнів'), t('Натисни на рівень, і побачиш усі його теми.')],
  big()
    ? ['#lvl', t('Перемикач рівнів'), t('Тут можна перейти на інший рівень або сховати зайвий.')]
    : [
        '#tabs',
        t('Рівні завжди внизу'),
        t('Тут теми, теорія й іспит кожного рівня. Зайвий рівень можна сховати в меню.'),
      ],
  big()
    ? [
        '#extra',
        t('Усе інше під рукою'),
        t(
          'Довідник із таблицями, корисні сервіси й налаштування. Пошук угорі знаходить слова, правила й питання тесту.',
        ),
      ]
    : [
        '#lead',
        t('Усе інше в меню'),
        t('Довідник із таблицями, корисні сервіси й налаштування. Лупа праворуч шукає слова, правила й питання тесту.'),
      ],
];

/** The open tour: d dialog, i number of the step (-1 = the question whether to start). */
let tour = null;

/** Opens the tour. */
function guide() {
  if (tour || view !== 'home' || !document.querySelector('.trip')) return;
  const d = document.createElement('dialog');
  d.className = 'guide';
  d.setAttribute('aria-labelledby', 'gt');
  document.body.append(d);
  tour = { d, i: -1 };
  d.addEventListener('close', () => {
    d.remove();
    tour = null;
    removeEventListener('resize', guidePlace);
    P.gd = 1;
    save();
  });
  addEventListener('resize', guidePlace);
  d.innerHTML = '<i class="spot"></i><section class="gcard"></section>';
  d.showModal();
  guideStep(-1);
}

/** Shows step i, or the opening question. */
function guideStep(i) {
  const G = GUIDE(),
    n = G.length,
    c = tour.d.querySelector('.gcard'),
    s = G[i];
  tour.i = i;
  tour.d.classList.toggle('intro', !s);
  c.innerHTML = s
    ? `<p class="r"><small class="sp">${t('{0} з {1}', i + 1, n)}</small><span class="dots" aria-hidden="true">${G.map((_, j) => `<i${j === i ? ' class="on"' : ''}></i>`).join('')}</span></p><h2 id="gt" tabindex="-1">${s[1]}</h2><p>${s[2]}</p><div class="r">${i ? `<button class="btn line" data-act="gBack">${t('Назад')}</button>` : ''}<button class="btn sp" data-act="gNext">${t(i < n - 1 ? 'Далі' : 'Поїхали!')}</button></div>${i < n - 1 ? `<button class="lk" data-act="gSkip">${t('Розберусь самостійно')}</button>` : ''}`
    : `${LOGO}<h2 id="gt" tabindex="-1">${t('Показати, що тут і де?')}</h2><p>${t('Шість коротких кроків. Пройти можна й пізніше, з налаштувань.')}</p><button class="btn wide" data-act="gNext">${t('Показати')}</button><button class="lk" data-act="gSkip">${t('Розберусь самостійно')}</button>`;
  c.classList.remove('in');
  void c.offsetWidth;
  c.classList.add('in');
  if (s) {
    const e = document.querySelector(s[0]);
    if (!e.closest('#tabs,.side,.top'))
      scrollTo({
        top:
          e.getBoundingClientRect().top +
          scrollY -
          (innerHeight - Math.min(e.offsetHeight, innerHeight * 0.5) - c.offsetHeight) / 2,
        behavior: 'instant',
      });
  }
  guidePlace();
  $('gt').focus({ preventScroll: true });
}

// the card goes under the lit part, or above it when there is more room; a very tall part is lit only as far as the card leaves it free
function guidePlace() {
  if (!tour) return;
  const s = GUIDE()[tour.i],
    c = tour.d.querySelector('.gcard'),
    o = tour.d.querySelector('.spot'),
    W = innerWidth,
    H = innerHeight,
    m = 12,
    ch = c.offsetHeight,
    cw = c.offsetWidth;
  if (!s) {
    c.style.cssText = o.style.cssText = '';
    return;
  }
  const r = document.querySelector(s[0]).getBoundingClientRect(),
    p = 6;
  let l = Math.max(p, r.left - p),
    a = Math.max(p, r.top - p),
    R = Math.min(W - p, r.right + p),
    b = Math.min(H - p, r.bottom + p),
    x,
    y;
  if (R + m + cw + m < W && R - l < W * 0.35) {
    x = R + m;
    y = Math.min(Math.max(m, a), H - ch - m);
  } else {
    x = Math.min(Math.max(m, (l + R - cw) / 2), W - cw - m);
    if (H - b >= ch + 2 * m) y = b + m;
    else if (a >= ch + 2 * m) y = a - ch - m;
    else {
      y = H - ch - m;
      b = Math.max(a + 40, y - m);
    }
  }
  o.style.cssText = `left:${l}px;top:${a}px;width:${R - l}px;height:${b - a}px`;
  c.style.cssText = `left:${x}px;top:${y}px`;
}
addEventListener('hashchange', () => tour?.d.close());
Object.assign(ACT, {
  gBack() {
    guideStep(tour.i - 1);
  },
  gNext() {
    if (tour.i < GUIDE().length - 1) guideStep(tour.i + 1);
    else {
      tour.d.close();
      scrollTo({ top: 0, behavior: smooth() });
    }
  },
  gSkip() {
    const n = tour.i;
    tour.d.close();
    if (n >= 0) scrollTo({ top: 0, behavior: smooth() });
    toast(t('Гайд чекає в налаштуваннях'));
  },
  guide() {
    go('home');
    setTimeout(guide, 700);
  },
});
