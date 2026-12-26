/** Word trainer: going through a set quickly, "I know it" or "to learn". */

/** Current pass: s set, q words not taken yet, i position, a number added. */
let K = null;
WV.pick = (id) => {
  const s = has(SETS, id) ? SETS[id] : coreOf(id),
    at = (s?.lvl && s.id ? 'folder/' : 'set/') + id;
  if (!s) return null;
  if (K?.s !== id) K = { s: id, q: s.w.filter((x) => !P.w[x]), i: 0, a: 0 };
  const w = K.q[K.i];
  if (!w)
    return {
      back: 'words/' + at,
      h: `<section class="card"><h2>${t('Добірку переглянуто')}</h2><p>${t('До карток додано: {0}.', K.a)}</p>${K.a ? `<button class="btn wide" data-act="wStart">${t('Почати вчити')}</button>` : ''}<button class="btn line wide" data-go="words" data-a="sets">${t('До добірок')}</button></section>`,
    };
  const x = W[w];
  return {
    quiz: 1,
    h: `<div class="qh"><button class="ico" data-go="words" data-a="${at}" aria-label="${t('Вийти')}">${ic('close')}</button>${bar(K.i, K.q.length)}<b class="sm">${t('{0} з {1}', K.i + 1, K.q.length)}</b></div>
 <p class="mute sm">${t('Знаєш це слово?')}</p><div class="deck">${nextCard(K.q[K.i + 1] ? `<div class="face back">${backSide(W[K.q[K.i + 1]], K.q[K.i + 1])}</div>` : '')}<div class="fc" id="fc" data-act2="wPick"><div class="face back">${backSide(x, w)}</div><b class="stamp yes">${t('Знаю')}</b><b class="stamp no">${t('Вчити')}</b></div></div><div class="r rate"><button class="btn sp" data-act="wPick" data-v="0">${ic('plus')}${t('Вчити')}</button><button class="btn line sp" data-act="wPick" data-v="1">${ic('ok')}${t('Уже знаю')}</button></div>`,
    after() {
      swipe($('fc'));
      if (opt().say) speak(x.w);
    },
  };
};
