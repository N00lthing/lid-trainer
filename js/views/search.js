/** Global search over topics, words, theory and official questions. */

/** Text in the global search field. */
let fq = '';

/** The search screen. */
VIEW.find = () => ({
  tab: 'home',
  back: 'home',
  title: t('Пошук'),
  h: `<label class="find">${ic('find')}<input id="fq" type="search" autocomplete="off" placeholder="${t('Слово, тема або правило')}" aria-label="${t('Пошук')}" value="${esc(fq)}"></label><div id="fres" class="part"></div>`,
  after() {
    findAll();
    $('fq').focus();
  },
});

/** Fills the results. Runs on every key press. */
function findAll() {
  const el = $('fres');
  if (!el) return;
  const q = fq.trim().toLowerCase(),
    hit = (...a) => a.some((x) => plain(x).toLowerCase().includes(q)),
    a = SH();
  if (!q) {
    el.innerHTML = `<p class="mute">${t('Німецькою або своєю мовою.')}</p>`;
    return;
  }
  const tp = a
      .flatMap((c) => B[c + 'a'].order.map((x) => [c, x]))
      .filter(([c, x]) => hit(nameOf(c + 'a', x), trOf(c + 'a', x)))
      .slice(0, 8),
    ch = a
      .flatMap((c) => CHAPTERS[c].flat().map((id) => [c, chapter(c, id)]))
      .filter(([, x]) => hit(DE(x.n), T(x.n), T(x.sub)))
      .slice(0, 8),
    w = dictFind(fq, '', ''),
    of1 = a.includes('lid') ? B.lidb.items.filter((i) => hit(i.de, i.tr)) : [];
  const part = (n, h) => (h ? `<h2>${n}</h2>${h}` : ''),
    rows = (l) => (l.length ? `<div class="rows">${l.join('')}</div>` : '');
  el.innerHTML =
    part(
      t('Теми'),
      rows(
        tp.map(([c, x]) =>
          row({
            c,
            n: esc(nameOf(c + 'a', x)),
            s: esc(trOf(c + 'a', x)),
            act: `data-act="station" data-k="${c}a" data-t="${x}"`,
          }),
        ),
      ),
    ) +
      part(t('Слова'), w.length ? wList(w.slice(0, 12)) : '') +
      part(
        t('Вирази'),
        rows(
          phFind(q)
            .slice(0, 6)
            .map((id) =>
              row({
                icon: 'talk',
                n: `<span lang="de">${esc(PH[id].de)}</span>`,
                s: esc(T(PH[id].m)),
                act: `data-act="phOpen" data-p="${id}"`,
              }),
            ),
        ),
      ) +
      part(
        t('Теорія'),
        rows(
          ch.map(([c, x]) =>
            row({ c, n: esc(DE(x.n)), s: esc(chapNote(x)), act: `data-go="theory" data-a="${c}/${x.id}"` }),
          ),
        ),
      ) +
      part(
        t('Офіційні питання'),
        of1.length ? `<section class="card"><ul class="qa">${of1.slice(0, 5).map(catRow).join('')}</ul></section>` : '',
      ) || `<p class="mute">${t('Нічого не знайдено. Спробуй коротше слово або іншу форму.')}</p>`;
}
document.addEventListener('input', (e) => {
  if (e.target.id === 'fq') {
    fq = e.target.value;
    findAll();
  }
});
