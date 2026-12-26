/** Word trainer: import from tables, export to CSV, sharing a folder by link. */

/**
 * Reads lines "word, translation, example, translation of it", separated by tab, semicolon or comma, with CSV quotes.
 * At most 1000 rows.
 */
function parseTable(s) {
  const out = [];
  for (const line of s.replace(/^\uFEFF/, '').split(/\r?\n/)) {
    if (!line.trim()) continue;
    const sep = line.includes('\t') ? '\t' : line.includes(';') ? ';' : ',',
      c = [];
    let q = 0,
      x = '';
    for (let i = 0; i < line.length; i++) {
      const h = line[i];
      if (h === '"') {
        if (q && line[i + 1] === '"') {
          x += '"';
          i++;
        } else q = !q;
      } else if (h === sep && !q) {
        c.push(x);
        x = '';
      } else x += h;
    }
    c.push(x);
    const [de, ua, ex, exu] = c.map((y) => y.trim());
    if (de && ua) out.push({ de, ua, ex, exu });
  }
  return out.slice(0, 1000);
}

/** Adds imported words to the cards; words that already exist are not doubled. */
function importWords(s, folder) {
  const l = parseTable(s);
  if (!l.length) {
    toast(t('Не бачу пар «слово і переклад»'), 'x');
    return;
  }
  let n = 0;
  const ids = [];
  for (const c of l) {
    const h = WL.find((id) => norm(id) === norm(c.de)) || P.my.find((m) => norm(m.de) === norm(c.de))?.id;
    if (h) {
      if (!P.w[h]) addWord(h);
      ids.push(h);
    } else {
      ids.push(putMy(c));
      n++;
    }
  }
  const f = P.wf.find((x) => x.id === folder);
  if (f) f.w = [...new Set([...f.w, ...ids])];
  save();
  if (D.open) D.close();
  fresh();
  toast(t('Додано слів: {0}', ids.length));
}

// a leading = + - @ would run as a formula in a spreadsheet
const cell = (x) => {
  x = String(x || '');
  if (/^[=+\-@]/.test(x)) x = "'" + x;
  return '"' + x.replace(/"/g, '""') + '"';
};

/** Words as CSV with a byte order mark, so that Excel recognises UTF-8. */
const csv = (ids) =>
  '\uFEFF' + ids.map((id) => [W[id].w, W[id].ua, W[id].ex, W[id].exu].map(cell).join(';')).join('\n');

/** Offers a text as a download. */
function saveFile(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5e3);
}

/** The largest shared folder in bytes. A tiny link could otherwise unpack to gigabytes and freeze the phone. */
const MAX_SHARED = 5e6;

/** Packs or unpacks bytes; S is CompressionStream or DecompressionStream. Fails when the result is too large. */
async function pipe(b, S) {
  const parts = [],
    reader = new Blob([b]).stream().pipeThrough(new S('deflate-raw')).getReader();
  for (let size = 0; ;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_SHARED) {
      reader.cancel().catch(() => {});
      throw Error('too large');
    }
    parts.push(value);
  }
  return new Uint8Array(await new Blob(parts).arrayBuffer());
}

/** Packs a folder into a link. The words travel in the part after #, which browsers never send to a server. */
async function shareFolder(f) {
  const o = {
    n: f.n,
    w: f.w.filter((id) => W[id] && !W[id].my),
    m: P.my.filter((c) => f.w.includes(c.id)).map((c) => [c.de, c.ua, c.ex, c.exu, c.lvl]),
  };
  let u;
  try {
    const z = await pipe(new TextEncoder().encode(JSON.stringify(o)), CompressionStream);
    let s = '';
    z.forEach((b) => (s += String.fromCharCode(b)));
    u =
      location.href.split(/[?#]/)[0] +
      '#words/add/' +
      btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch (e) {
    toast(t('Цей браузер не вміє створити посилання'), 'x');
    return;
  }
  if (navigator.share) {
    try {
      await navigator.share({ title: f.n, url: u });
      return;
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }
  sheetW(
    `${topX(t('Поділитися папкою'))}<p class="mute sm">${t('Хто відкриє посилання, зможе додати ці слова собі. Фото й нотатки в нього не потрапляють.')}</p><textarea id="shl" rows="4" readonly>${esc(u)}</textarea><button class="btn wide" data-act="wCopy">${t('Скопіювати')}</button>`,
  );
}

/** Folder from an opened link, waiting for confirmation. */
let got = null;

/** Opens a shared link. Its content is untrusted, so types and lengths are checked. */
WV.add = (x) => ({
  back: 'words/sets',
  title: t('Слова за посиланням'),
  h: `<section class="card" id="gotw"><p>${t('Відкриваю…')}</p></section>`,
  async after() {
    let o = null;
    try {
      const s = atob(x.replace(/-/g, '+').replace(/_/g, '/'));
      if (s.length < 2e5) {
        const o1 = JSON.parse(
          new TextDecoder().decode(
            await pipe(
              Uint8Array.from(s, (c) => c.charCodeAt(0)),
              DecompressionStream,
            ),
          ),
        );
        if (typeof o1.n === 'string' && Array.isArray(o1.w) && Array.isArray(o1.m))
          o = {
            n: o1.n.slice(0, 60),
            w: o1.w.filter((id) => typeof id === 'string' && has(W, id) && !W[id].my),
            m: o1.m
              .filter((c) => Array.isArray(c) && c.every((y) => typeof y === 'string') && c[0] && c[1])
              .slice(0, 1000),
          };
      }
    } catch (e) {}
    const el = $('gotw');
    if (!el) return;
    got = o;
    el.innerHTML = o
      ? `<h2>${esc(o.n)}</h2><p>${pl(o.w.length + o.m.length, 'word')}</p><ul>${[...o.w, ...o.m.map((c) => c[0])]
          .slice(0, 12)
          .map((y) => `<li lang="de">${esc(y)}</li>`)
          .join('')}</ul><button class="btn wide" data-act="wGot">${t('Додати собі')}</button>`
      : `<p>${t('Посилання пошкоджене або неповне.')}</p>`;
  },
});
