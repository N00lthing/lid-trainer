/** Phrases: daily limit, repetition, exercises, and that the rest of the progress stays as it was. */
const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const { chromium } = require('playwright-core');
const { serve } = require('../tools/serve.js');

let browser;
let server;
let address;

before(async () => {
  server = await serve();
  address = `http://127.0.0.1:${server.address().port}/`;
  const { CHROME_PATH } = process.env;
  browser = await chromium.launch(CHROME_PATH ? { executablePath: CHROME_PATH } : { channel: 'chrome' });
});

after(async () => {
  await browser?.close();
  server?.close();
});

/** Progress saved by version 35, which knows nothing about phrases. */
const OLD = {
  v: 1,
  lang: 'ua',
  lvd: 1,
  gd: 1,
  wm: 1,
  dv: 1,
  c: 'b2',
  q: { 'lidb:1': { s: 2, l: 1 }, 'lidb:2': { s: 0, l: 0, x: 1, d: 1 } },
  w: { 'das Haus': { b: 3, d: 4e12, n: 4 }, 'der Zug': { b: 0 } },
  dn: { 'b1a:praes': 1 },
  days: { '2026-12-29': 12 },
  read: { 'b1-praes': 1 },
  reps: 40,
};

async function openApp(progress, hash = '#phrases') {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    serviceWorkers: 'block',
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.addInitScript((saved) => {
    localStorage.getItem('deutsch-trainer-1') || localStorage.setItem('deutsch-trainer-1', saved);
  }, JSON.stringify(progress));
  await page.goto(address + hash);
  await page.waitForFunction(() => document.getElementById('main').children.length > 0);
  return { context, page, errors };
}

/** Answers the exercise on the screen. */
async function answer(page, right = true) {
  const kind = await page.evaluate(() => U.q[U.i].x);
  if (kind === 'new') return page.locator('[data-act=phNext]').click();
  if (kind === 'write' || kind === 'say') {
    await page.locator('[data-act=phShow]').click();
    return page.locator(`[data-act=phRate][data-v="${+right}"]`).click();
  }
  const option = await page.evaluate((ok) => U.q[U.i].o.findIndex((o) => o[1] === ok), right);
  await page.locator(`.opt[data-n="${option}"]`).click();
  return page.locator('[data-act=phNext]').click();
}

test('old progress stays, five phrases a day, then the steps of the words', async () => {
  const { context, page, errors } = await openApp(OLD);
  await page.locator('[data-act=phStart]').click();
  await page.locator('.qh').waitFor();
  assert.equal(await page.evaluate(() => U.q.length), 15);
  while (await page.evaluate(() => phBusy())) await answer(page);
  await page.locator('.sum').waitFor();
  await page.reload();

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('deutsch-trainer-1')));
  for (const part of ['q', 'w', 'dn', 'read', 'reps']) assert.deepEqual(saved[part], OLD[part], part);
  assert.equal(saved.days['2026-12-29'], 12);
  assert.equal(Object.keys(saved.ph).length, 5);
  for (const phrase of Object.values(saved.ph)) assert.equal(phrase.b, 2);
  assert.equal(await page.evaluate(() => phQueue().f.length), 0, 'no more new phrases today');
  assert.equal(await page.evaluate(() => phQueue().d.length), 0);

  // the next day: the five old ones are due and five new ones come
  const next = await page.evaluate(() => {
    for (const id in P.ph) Object.assign(P.ph[id], { a: '2026-01-01', d: Date.now() - 1 });
    const { d, f } = phQueue();
    return [d.length, f.length];
  });
  assert.deepEqual(next, [5, 5]);
  assert.deepEqual(errors, []);
  await context.close();
});

test('every phrase works in every exercise, right and wrong', async () => {
  const { context, page, errors } = await openApp(OLD);
  const problems = await page.evaluate(() => {
    const bad = [];
    for (const lang of ['ua', 'en', 'de']) {
      P.lang = lang;
      for (const id of PH_ORDER) {
        if (!phUsed(PH[id], PH[id].ex)) bad.push('not found in its example: ' + id);
        for (const x of ['new', 'mean', 'back', 'gap', 'write', 'say']) {
          U = { q: [{ id, x }], i: 0, ok: 0, bad: 0, free: 1, a: null, ret: 'phrases' };
          const { h } = phRun();
          if (/undefined|null|NaN/.test(h)) bad.push(`${id} ${x} ${lang}`);
          const o = U.q[0].o;
          if (o && (o.length !== 4 || new Set(o.map((y) => y[0])).size !== 4 || o.filter((y) => y[1]).length !== 1))
            bad.push(`options ${id} ${x} ${lang}`);
        }
      }
    }
    U = null;
    return bad;
  });
  assert.deepEqual(problems, []);
  assert.deepEqual(errors, []);
  await context.close();
});

test('own sentence, a mistake comes back, free practice does not start or skip steps', async () => {
  const { context, page, errors } = await openApp(OLD);
  await page.locator('[data-act=phFree][data-x=write]').click();
  await page.locator('#phT').fill('<img src=x onerror=alert(1)> foo');
  await page.locator('[data-act=phCheck]').click();
  assert.equal(await page.locator('.fb.bad').count(), 1);
  await page.locator('[data-act=phRate][data-v="0"]').click();
  assert.equal(await page.evaluate(() => U.q.length), 6, 'asked again at the end');
  await page.locator('#phT').fill(await page.evaluate(() => PH[U.q[U.i].id].ex));
  await page.locator('[data-act=phCheck]').click();
  assert.equal(await page.locator('.fb.ok').count(), 1);
  await page.locator('[data-act=phRate][data-v="1"]').click();
  assert.deepEqual(await page.evaluate(() => P.ph), {});

  await page.locator('[data-act=phQuit]').click();
  await page.locator('.hero').waitFor();
  assert.equal(await page.evaluate(() => U), null);
  assert.deepEqual(errors, []);
  await context.close();
});

test('a copy of the progress keeps phrases and refuses foreign data', async () => {
  const { context, page } = await openApp(OLD);
  const ph = await page.evaluate(
    () =>
      cleanCopy({
        q: {},
        days: {},
        ph: { meinung: { b: 99, d: 5, n: 2, a: '<b>' }, evil: { b: 1 }, nach: { b: 3, d: 7, n: 3, a: '2026-12-30' } },
      }).ph,
  );
  assert.deepEqual(ph, { meinung: { b: 6, d: 5, n: 2, a: '' }, nach: { b: 3, d: 7, n: 3, a: '2026-12-30' } });
  assert.deepEqual(await page.evaluate(() => cleanCopy({ q: {}, days: {} }).ph), {});
  await context.close();
});

test('phrases are shown and hidden together with B2, and keep their progress', async () => {
  const ph = { meinung: { b: 2, d: 1, n: 2, a: '2026-01-01' } };
  const { context, page, errors } = await openApp({ ...OLD, ph }, '#home');
  const entries = () => page.evaluate(() => document.querySelectorAll('[data-go=phrases]').length);
  const inDrawer = async () => {
    await page.evaluate(() => ACT.menu());
    const n = await page.locator('dialog [data-go=phrases]').count();
    await page.evaluate(() => D.close());
    return n;
  };
  assert.equal(await entries(), 2, 'home and side menu');
  assert.equal(await inDrawer(), 1);

  await page.evaluate(() => go('b2', 'practice'));
  // the old screen has the same elements, and a late change of the screen would close the panel below
  await page.waitForFunction(() => view === 'b2');
  await page.locator('#main [data-go=phrases]').waitFor();
  await page.evaluate(() => go('home'));
  await page.waitForFunction(() => view === 'home');
  await page.locator('#main .home').waitFor();

  // the switch in «Мої рівні»
  await page.evaluate(() => ACT.levels());
  await page.locator('.lvr[data-c=b2] [role=switch]').click();
  await page.evaluate(() => D.close());
  assert.equal(await entries(), 0);
  assert.equal(await inDrawer(), 0);
  assert.deepEqual(await page.evaluate(() => P.ph), ph);

  // an old address still opens and offers to show the level again
  await page.evaluate(() => go('phrases'));
  await page.locator('#main [data-act=showLevel]').click();
  await page.waitForFunction(() => SH().includes('b2') && !document.querySelector('#main [data-act=showLevel]'));
  assert.equal(await inDrawer(), 1);
  assert.deepEqual(await page.evaluate(() => P.ph), ph);
  assert.deepEqual(errors, []);
  await context.close();
});
