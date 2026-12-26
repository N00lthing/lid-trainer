/** Word trainer: reading texts in which known words can be tapped. */

/** Built-in texts: [level, title, text]. */
const TEXTS = [
  [
    'A1',
    'Mein Samstag',
    'Am Samstag stehe ich spät auf. Ich trinke Kaffee und lese die Zeitung. Dann gehe ich in die Stadt und kaufe Brot, Käse und Tomaten. Das Wetter ist schön, die Sonne scheint. Am Nachmittag treffe ich einen Freund. Wir spielen Fußball im Park. Am Abend koche ich eine Suppe und höre Musik.',
  ],
  [
    'A2',
    'Der neue Nachbar',
    'Gestern hat ein Mann an unsere Tür geklopft. Er heißt Marek und ist unser neuer Nachbar. Sein Umzug war schwer, denn der Aufzug ist kaputt. Meine Schwester hat ihm geholfen und einen Schrank nach oben getragen. Als Geschenk hat er uns einen Kuchen gebracht. Jetzt haben wir einen neuen Freund im Haus.',
  ],
  [
    'B1',
    'Ein Brief vom Amt',
    'Frau Demir hat einen Brief vom Amt bekommen. Sie hat einen Antrag gestellt, aber eine Bescheinigung fehlt. Die Frist endet schon am Freitag, deshalb ist sie nervös. Ihre Kollegin rät ihr, sofort anzurufen. Am Telefon ist der Mann sehr freundlich. Er erklärt alles geduldig und sagt, dass sie das Dokument auch per E-Mail senden kann. Endlich kann sie wieder ruhig schlafen.',
  ],
  [
    'B2',
    'Die Besprechung',
    'In der Besprechung geht es um die steigende Nachfrage. Die Abteilung schlägt vor, neue Fachkräfte einzustellen. Der Vorgesetzte weist jedoch darauf hin, dass die Kosten erheblich sind. Nach einer sachlichen Diskussion finden alle eine Lösung: Zuerst wird eine Schulung durchgeführt, danach überprüft das Team die Ergebnisse. Eine Mitarbeiterin übernimmt die Verantwortung für das Protokoll.',
  ],
];

/** Index of word forms for lookup(), built on first use: n nouns, o other words. */
let FORMS = null;

// nouns are found only when written with a capital letter
function lookup(tok) {
  if (!FORMS) {
    FORMS = { n: {}, o: {} };
    const add = (f, id) => {
      f = f.toLowerCase();
      if (f.length > 1) FORMS[W[id].kind === 'n' ? 'n' : 'o'][f] ??= id;
    };
    for (const id of allIds()) {
      const w = W[id];
      if (w.kind === 'm') add(w.w.replace(/^(der|die|das|sich) /, ''), id);
      else for (const f of formsOf(w)) if (f) add(f, id);
    }
    for (const id of WL) {
      const w = W[id];
      if (w.kind === 'v') {
        const s = w.w.replace(/^sich /, '').replace(/e?n$/, '');
        if (!/ /.test(w.pr)) ['e', 'st', 'est', 'en', 't', 'et'].forEach((e) => add(s + e, id));
        const [a] = w.pt.split(' ');
        ['n', 'en', 'st', 't'].forEach((e) => add(a + e, id));
        if (w.p2.endsWith('t') || w.p2.endsWith('n')) ['e', 'er', 'en', 'es', 'em'].forEach((e) => add(w.p2 + e, id));
      }
      if (w.kind === 'n') {
        const s = w.w.replace(/^\w+ /, '');
        if (s.length > 2) ['s', 'es', 'n', 'en'].forEach((e) => add(s + e, id));
        if (w.pl) add(w.pl.replace(/^die /, '') + 'n', id);
      }
    }
  }
  const k = tok.toLowerCase(),
    f = (o) => (has(o, k) ? o[k] : undefined);
  return (/^\p{Lu}/u.test(tok) ? f(FORMS.n) : undefined) ?? f(FORMS.o);
}

// a word and the punctuation around it stay on one line
const tokens = (s) =>
  s
    .split(/(\s+)/)
    .map((x) =>
      /\S/.test(x)
        ? `<span class="nw">${x
            .split(/([\p{L}]+(?:-[\p{L}]+)*)/u)
            .map((y, i) => {
              if (i % 2 === 0) return esc(y);
              const id = lookup(y);
              return `<button class="tk${id ? (P.w[id] ? ' in' : ' has') : ''}" data-act="wTok" data-v="${esc(y)}">${esc(y)}</button>`;
            })
            .join('')}</span>`
        : x,
    )
    .join('');

/** List of texts, or a text: #words/read/<number or "own">. */
WV.read = (x) => {
  const own = x === 'own',
    i = own ? -1 : /^[0-3]$/.test(x) ? +x : -2;
  FORMS = null;
  if (i === -2 && !own)
    return {
      back: 'words/play',
      title: t('Читати й збирати слова'),
      h: `<div class="rows">${TEXTS.map(([l, n], k) => row({ icon: 'book', n: `<span lang="de">${n}</span>`, s: l, act: `data-go="words" data-a="read/${k}"` })).join('')}</div><section class="card"><h3>${t('Свій текст')}</h3><p class="mute sm">${t('Встав лист, новину чи оголошення. Текст лишається у твоєму браузері.')}</p><textarea id="rt" rows="6" lang="de" aria-label="${t('Свій текст')}">${esc(P.rt || '')}</textarea><button class="btn wide" data-act="wRead">${t('Читати')}</button></section>`,
    };
  const [l, n, s] = own ? ['', t('Свій текст'), P.rt || ''] : TEXTS[i];
  return {
    back: 'words/read',
    title: t('Читати'),
    h: `<article class="art"><h1 lang="de">${esc(n)}</h1><p class="r">${l ? lv({ lvl: l }) : ''}${TTS ? `<button class="mini r" data-act="wReadSay">${ic('vol')}${t('Послухати')}</button>` : ''}</p><section class="card txt" id="rtx" lang="de">${s
      .split(/\n+/)
      .map((p) => `<p>${tokens(p)}</p>`)
      .join(
        '',
      )}</section><p class="mute sm">${t('Підкреслені слова є у словнику. Торкнись будь-якого, щоб побачити переклад або додати його.')}</p></article>`,
  };
};
