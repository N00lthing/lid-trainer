/** Word trainer: hands-free listening. Word, pause, translation, example, next word. */

/**
 * Player: l words, i position, on, t timer, run number of the start. A stopped run sees another number and does
 * nothing more.
 */
let H = null;
WV.listen = () => {
  if (!TTS)
    return {
      back: 'words/play',
      h: `<section class="card"><p>${t('Цей браузер не вміє озвучувати слова.')}</p></section>`,
    };
  if (!H) H = { l: shuf(pool()).slice(0, 40), i: 0, on: 0, t: 0, run: 0 };
  const id = H.l[H.i],
    w = W[id];
  return {
    back: 'words/play',
    title: t('Слухати в дорозі'),
    h: `<section class="card lis">${pic(id, 'l')}<b class="big" lang="de">${wordHtml(w)}</b><p id="lm" ${H.on === 1 ? 'style="visibility:hidden"' : ''}>${esc(w.ua)}</p>${w.ex ? `<small lang="de">${esc(w.ex)}</small>` : ''}<p class="mute sm">${t('{0} з {1}', H.i + 1, H.l.length)}</p></section><div class="r"><button class="btn sp" data-act="wPlay">${t(H.on ? 'Пауза' : 'Слухати')}</button><button class="btn line sp" data-act="wSkip">${t('Далі')}</button></div><p class="mute sm">${t('Екран має лишатися ввімкненим.')}</p>`,
  };
};

/** Stops playing and lets the screen turn off again. */
function hStop() {
  if (!H) return;
  H.on = 0;
  H.run++;
  clearTimeout(H.t);
  H.lock?.release?.().catch(() => {});
  H.lock = null;
  if (TTS) speechSynthesis.cancel();
}

/** Plays one word, then moves on by itself. */
function hStep() {
  if (!H?.on || view !== 'words' || arg !== 'listen') return hStop();
  const h = H,
    n = h.run,
    w = W[h.l[h.i]],
    nat = P.lang === 'ua' ? 'uk' : P.lang,
    wait = (ms, f) => {
      if (H !== h || h.run !== n) return;
      h.t = setTimeout(() => {
        if (H === h && h.run === n) f();
      }, ms);
    };
  h.on = 1;
  render(1);
  speak(w.w, 0, 'de', () =>
    wait(1800, () => {
      const m = $('lm');
      if (m) m.style.visibility = '';
      const ex = () => wait(700, () => (w.ex ? speak(w.ex, 0, 'de', () => wait(1400, nextH)) : nextH()));
      voice[nat] ? speak(w.ua, 0, nat, ex) : ex();
    }),
  );
}

/** Starts playing and keeps the screen on. */
function hGo() {
  const h = H,
    n = h.run;
  h.on = 1;
  navigator.wakeLock?.request('screen').then(
    (l) => {
      if (H === h && h.run === n) h.lock = l;
      else l.release().catch(() => {});
    },
    () => {},
  );
  hStep();
}

/** Next word. */
function nextH() {
  H.i = (H.i + 1) % H.l.length;
  count(1);
  hStep();
}
