/**
 * Security tests: progress copies, shared links and imported tables come from outside, so nothing in them may become
 * part of the page. The content policy in index.html is the second line of defence.
 */
const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const { deflateRawSync } = require('node:zlib');
const { chromium } = require('playwright-core');
const { serve } = require('../tools/serve.js');

/** Markup that shows up as an element when a text is not escaped. The quotes also break out of attributes. */
const EVIL = `x'"><img src=x class=evil onerror="window.hacked=1">`;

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

/** Opens the app as a returning learner and collects script errors and violations of the content policy. */
async function openApp(hash = '') {
  const context = await browser.newContext({ serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.addInitScript(() => {
    localStorage.getItem('deutsch-trainer-1') ||
      localStorage.setItem('deutsch-trainer-1', JSON.stringify({ lang: 'en', lvd: 1, gd: 1 }));
    window.blocked = [];
    document.addEventListener('securitypolicyviolation', (e) => window.blocked.push(e.violatedDirective));
  });
  await page.goto(address + hash);
  await page.waitForFunction(() => document.getElementById('main').children.length > 0);
  return { context, page, errors };
}

/** Did foreign markup get into the page, or even run? */
const infected = () => !!window.hacked || !!document.querySelector('.evil');

/** Draws every screen that shows saved data and returns the addresses of those with foreign markup. */
const infectedScreens = () => {
  const screens = ['home', 'mistakes', 'achievements', 'settings', 'find', 'words/cards', 'words/read/own'];
  screens.push(...['learn', 'sets', 'dict', 'play', 'lid', 'stats'].map((tab) => 'words/' + tab));
  screens.push(...P.wf.map((folder) => 'words/folder/' + folder.id));
  for (const course of KS) {
    screens.push(...['theory', 'practice', 'ref', 'prep'].map((tab) => `${course}/${tab}`));
    screens.push(...STEPS[course].map((_, i) => `step/${course}/${i}`));
  }
  const bad = () => !!window.hacked || !!document.querySelector('.evil');
  const found = screens.filter((screen) => {
    history.replaceState(history.state, '', '#' + screen);
    route();
    return bad();
  });
  for (const word of P.my) {
    wordSheet(word.id);
    if (bad()) found.push('window of the word ' + word.id);
    D.close();
  }
  return found;
};

test('a manipulated progress copy cannot bring markup into the page', async () => {
  const { context, page, errors } = await openApp('#settings');
  const copy = await page.evaluate((evil) => {
    const answer = { s: evil, l: evil, x: evil, d: evil };
    const today = dkey();
    const copy = Object.fromEntries(Object.keys(blank()).map((key) => [key, evil]));
    const word = Object.keys(W)[0];
    return {
      ...copy,
      q: Object.fromEntries(
        Object.keys(ALL)
          .filter((_, i) => i % 7 === 0)
          .map((id) => [id, answer]),
      ),
      days: { [today]: evil, [evil]: 5 },
      ex: Object.fromEntries(KS.map((course) => [course, { g: evil, n: evil, t: evil }])),
      ach: Object.fromEntries(ACH.flatMap((group) => group[1]).map((a) => [a[0], evil])),
      steps: Object.fromEntries(KS.map((course) => [course + '-0', evil])),
      read: { [evil]: evil },
      did: { [evil]: evil, 0: evil },
      dn: { [evil]: evil },
      my: [
        { id: 'my_1', de: evil, ua: evil, ex: evil, exu: evil, lvl: evil },
        { id: 'my_' + evil, de: evil, ua: evil },
      ],
      wf: [
        { id: 'f1', n: evil, w: ['my_1', word, evil] },
        { id: evil, n: evil, w: [word] },
      ],
      w: { my_1: { b: evil, d: 1, n: evil }, [word]: { b: 2, d: evil, n: evil }, [evil]: { b: evil } },
      wp: { my_1: { p: 'data:image/png;base64,AAAA' + evil, n: evil }, [word]: { p: evil, n: evil } },
      wo: { dir: evil, n: evil, l: evil, f: evil },
      ...Object.fromEntries(['rt', 'z', 'hint', 'logo', 'night', 'off', 'clear', 'inst', 'old'].map((k) => [k, evil])),
    };
  }, EVIL);
  await page.setInputFiles('#file', {
    name: 'copy.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(copy)),
  });
  await page.waitForFunction(() => P.my.length === 1);
  assert.deepEqual(await page.evaluate(infectedScreens), []);
  assert.deepEqual(await page.evaluate(() => window.blocked), []);
  assert.deepEqual(errors, []);
  await context.close();
});

test('a manipulated link to a folder cannot bring markup into the page', async () => {
  const folder = { n: EVIL, w: [EVIL, '__proto__', 'constructor'], m: [[EVIL, EVIL, EVIL, EVIL, EVIL]] };
  const packed = deflateRawSync(JSON.stringify(folder)).toString('base64url');
  const { context, page, errors } = await openApp('#words/add/' + packed);
  await page.locator('[data-act=wGot]').waitFor();
  assert.equal(await page.evaluate(infected), false);
  await page.locator('[data-act=wGot]').click();
  await page.waitForFunction(() => P.my.length === 1);
  assert.deepEqual(await page.evaluate(infectedScreens), []);
  assert.deepEqual(await page.evaluate(() => window.blocked), []);
  assert.deepEqual(errors, []);
  await context.close();
});

test('a link that unpacks to a huge size is refused', async () => {
  const packed = deflateRawSync(Buffer.alloc(5e7, ' ')).toString('base64url');
  assert.ok(packed.length < 1e5);
  const { context, page, errors } = await openApp('#words/add/' + packed);
  const most = await page.evaluate(async (text) => {
    const bytes = Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
    return pipe(bytes, DecompressionStream).then(
      (result) => result.length,
      () => 0,
    );
  }, packed);
  assert.equal(most, 0);
  assert.equal(await page.locator('[data-act=wGot]').count(), 0);
  assert.deepEqual(errors, []);
  await context.close();
});

test('imported tables and shared texts are shown as plain text', async () => {
  const { context, page, errors } = await openApp('?text=' + encodeURIComponent(EVIL.replace(/ /g, '/')));
  await page.locator('#nde').waitFor();
  assert.equal(await page.evaluate(infected), false);
  await page.evaluate((evil) => importWords(`${evil}\t${evil}\t${evil}\t${evil}`), EVIL);
  assert.deepEqual(await page.evaluate(infectedScreens), []);
  assert.deepEqual(await page.evaluate(() => window.blocked), []);
  assert.deepEqual(errors, []);
  await context.close();
});

test('unknown addresses open a normal page', async () => {
  for (const hash of [
    'constructor',
    'theory/constructor',
    'prep/__proto__/x',
    'step/lid/',
    '__proto__',
    'toString/x',
    'words/constructor',
    'words/__proto__/x',
    EVIL,
  ]) {
    const { context, page, errors } = await openApp('#' + encodeURI(hash));
    assert.ok((await page.locator('#main').innerText()).trim().length > 0, hash);
    assert.equal(await page.evaluate(infected), false);
    assert.deepEqual(errors, [], hash);
    await context.close();
  }
});

test('the content policy stops foreign code but not the app', async () => {
  const { context, page, errors } = await openApp();
  assert.deepEqual(await page.evaluate(() => window.blocked), []);
  const ran = await page.evaluate(async (evil) => {
    document.body.insertAdjacentHTML('beforeend', evil);
    const script = document.createElement('script');
    script.textContent = 'window.hacked = 1';
    document.body.append(script);
    await fetch('https://example.com/').catch(() => {});
    await new Promise((resolve) => setTimeout(resolve, 300));
    return !!window.hacked;
  }, EVIL);
  assert.equal(ran, false);
  const blocked = await page.evaluate(() => window.blocked);
  for (const rule of ['script-src-attr', 'script-src-elem', 'connect-src']) assert.ok(blocked.includes(rule), rule);
  assert.deepEqual(errors, []);
  await context.close();
});
