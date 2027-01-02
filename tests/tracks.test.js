/** Job search: choosing a field, saved ticks, the guide to applications with AI, and that old progress stays. */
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

/** Progress saved by version 37, which knows nothing about fields. */
const OLD = {
  v: 1,
  lang: 'ua',
  lvd: 1,
  gd: 1,
  wm: 1,
  dv: 1,
  jb: 1,
  c: 'job',
  q: { 'lidb:1': { s: 2, l: 1 }, 'lidb:2': { s: 0, l: 0, x: 1, d: 1 } },
  w: { 'das Haus': { b: 3, d: 4e12, n: 4 } },
  ph: { meinung: { b: 2, d: 1, n: 2, a: '2026-01-01' } },
  dn: { 'b1a:praes': 1 },
  days: { '2026-12-31': 12 },
  read: { 'b1-praes': 1 },
  reps: 40,
};

async function openApp(hash) {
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
  }, JSON.stringify(OLD));
  await page.goto(address + hash);
  await page.waitForFunction(() => document.getElementById('main').children.length > 0);
  return { context, page, errors };
}

const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('deutsch-trainer-1')));

test('a field is chosen, ticked, changed and dropped; ticks and old progress stay', async () => {
  const { context, page, errors } = await openApp('#job/practice');
  await page.locator('#main [data-go=track]').click();
  await page.locator('[data-act=jobTrack][data-k=care]').click();
  await page.locator('#main [data-a="care/0"]').click();
  const box = page.locator('[data-act=jobTick]').first();
  await box.click();
  assert.equal(await box.getAttribute('aria-checked'), 'true');
  await page.reload();
  assert.equal(await box.getAttribute('aria-checked'), 'true', 'still ticked after a reload');
  assert.equal(await page.locator('[data-act=jobTick][aria-checked=true]').count(), 1);

  // a point that every field has stays ticked in another field
  await page.evaluate(() => go('track'));
  await page.locator('[data-act=jobTrack][data-k=it]').click();
  await page.locator('#main [data-a="it/0"]').click();
  assert.equal(await box.getAttribute('aria-checked'), 'true');
  assert.equal((await saved(page)).jt, 'it');

  await page.evaluate(() => go('track'));
  await page.locator('[data-act=jobTrack][data-k=""]').click();
  await page.locator('#main [data-go=track]').waitFor();
  const now = await saved(page);
  assert.equal(now.jt, '');
  assert.equal(Object.keys(now.jk).length, 1);
  for (const part of ['q', 'w', 'ph', 'dn', 'read', 'reps', 'days']) assert.deepEqual(now[part], OLD[part], part);

  await page.evaluate(() => go('track', 'it/0'));
  await box.click();
  assert.deepEqual((await saved(page)).jk, {}, 'a tick can be taken away');
  assert.deepEqual(errors, []);
  await context.close();
});

test('every field and every step is complete in all languages', async () => {
  const { context, page, errors } = await openApp('#track');
  const problems = await page.evaluate(() => {
    const bad = [];
    const look = (name, h) => /undefined|\[object|NaN|null/.test(h) && bad.push(`${name} ${P.lang}`);
    for (const lang of ['ua', 'en', 'de']) {
      P.lang = lang;
      look('track', VIEW.track('').h);
      look('apply', VIEW.apply('').h);
      for (const x of JOB_TRACKS) {
        look(x.id, VIEW.track(x.id).h);
        x.g.forEach((_, i) => look(x.id + i, VIEW.track(x.id + '/' + i).h));
      }
      for (const s of JOB_AI) look(s.id, VIEW.apply(s.id).h);
    }
    return bad;
  });
  assert.deepEqual(problems, []);
  assert.deepEqual(errors, []);
  await context.close();
});

test('the prompt is copied as it is shown, or selected when copying is refused', async () => {
  const { context, page, errors } = await openApp('#apply/advert');
  const text = await page.locator('.prompt').first().textContent();
  await page.evaluate(() => {
    navigator.clipboard.writeText = async (x) => void (window.copied = x);
  });
  await page.locator('[data-act=copyPrompt]').first().click();
  assert.equal(await page.evaluate(() => window.copied), text);
  await page.evaluate(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error('refused'));
  });
  await page.locator('[data-act=copyPrompt]').first().click();
  await page.waitForFunction((x) => getSelection().toString().trim() === x.trim(), text);
  assert.deepEqual(errors, []);
  await context.close();
});

test('a copy of the progress keeps the field and its ticks and refuses foreign data', async () => {
  const { context, page } = await openApp('#home');
  const clean = (o) =>
    page.evaluate((x) => {
      const { jt, jk } = cleanCopy({ q: {}, days: {}, ...x });
      return { jt, jk };
    }, o);
  assert.deepEqual(await clean({ jt: 'care', jk: { cv: 5, 'ai-off': 1, evil: 1, terms: 0 } }), {
    jt: 'care',
    jk: { cv: 1, 'ai-off': 1 },
  });
  assert.deepEqual(await clean({ jt: '<b>', jk: 'x' }), { jt: '', jk: {} });
  assert.deepEqual(await clean({}), { jt: '', jk: {} });
  await context.close();
});
