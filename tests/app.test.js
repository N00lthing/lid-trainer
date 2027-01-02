/**
 * Browser tests: every screen opens without an error, a learner can finish a round, and the app works offline.
 * They need Chrome. Set CHROME_PATH when it is not installed in the usual place.
 */
const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const { chromium } = require('playwright-core');
const { serve } = require('../tools/serve.js');

const PHONE = { width: 390, height: 844 };
const DESKTOP = { width: 1440, height: 900 };
/** Progress of a learner who has already chosen the levels and seen the tour. */
const RETURNING = { lang: 'en', lvd: 1, gd: 1 };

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

/** Opens the app and collects script errors and missing files. */
async function openApp({ viewport = PHONE, progress = RETURNING, serviceWorkers = 'block', path = '' } = {}) {
  const context = await browser.newContext({ viewport, serviceWorkers, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  if (progress)
    await page.addInitScript((saved) => {
      localStorage.getItem('deutsch-trainer-1') || localStorage.setItem('deutsch-trainer-1', saved);
    }, JSON.stringify(progress));
  await page.goto(address + path);
  await page.waitForFunction(() => document.getElementById('main').children.length > 0);
  return { context, page, errors };
}

/** Addresses of all screens, taken from the content of the app. */
const allScreens = () => {
  const screens = ['home', 'mistakes', 'achievements', 'tools', 'settings', 'about', 'find'];
  screens.push(...['learn', 'sets', 'dict', 'play', 'lid', 'stats', 'read/0'].map((tab) => 'words/' + tab));
  for (const course of KS) {
    screens.push(...['theory', 'practice', 'ref', 'prep'].map((tab) => `${course}/${tab}`));
    screens.push(...CHAPTERS[course].flat().map((chapter) => `theory/${course}/${chapter}`));
    screens.push(...PREP[course].map((page) => `prep/${course}/${page.id}`));
    screens.push(...STEPS[course].map((_, i) => `step/${course}/${i}`));
  }
  screens.push(...Object.keys(SETS).map((set) => 'words/set/' + set));
  screens.push('interview', 'interview/15', 'phrases', ...window.PHRASES.map((group) => 'phrases/group/' + group.id));
  screens.push('track', 'apply', ...window.JOB_AI.map((step) => 'apply/' + step.id));
  for (const { id, g } of window.JOB_TRACKS) screens.push('track/' + id, ...g.map((_, i) => `track/${id}/${i}`));
  screens.push(...B.lidb.order.map((topic) => 'answers/lidb/' + topic));
  return screens;
};

for (const [name, viewport] of Object.entries({ phone: PHONE, desktop: DESKTOP }))
  test(`every screen opens without errors (${name})`, async () => {
    const { context, page, errors } = await openApp({ viewport });
    const screens = await page.evaluate(allScreens);
    assert.ok(screens.length > 100, 'the list of screens is complete');
    for (const screen of screens) {
      const drawn = await page.evaluate((target) => {
        history.replaceState(history.state, '', '#' + target);
        route();
        return document.getElementById('main').innerText.trim().length;
      }, screen);
      assert.ok(drawn > 0, `#${screen} is empty`);
    }
    assert.deepEqual(errors, []);
    await context.close();
  });

test('first visit: settings, then the tour', async () => {
  const { context, page, errors } = await openApp({ progress: null });
  await page.locator('[data-act=setupTo]').click();
  await page.locator('[data-act=pickLevel]').first().waitFor();
  assert.equal(await page.locator('[data-act=pickLevel]').count(), 5);
  assert.ok(await page.locator('[data-act=setupTo].dark').isDisabled(), 'at least one level is needed');
  await page.locator('[data-act=pickLevel][data-c=b1]').click();
  await page.locator('[data-act=setupTo].dark').click();
  await page.locator('[data-act=setupDone][data-tour]').click();
  await page.locator('.guide .gcard').waitFor();
  for (let step = 0; step < 6; step++) await page.locator('[data-act=gNext]').click();
  await page.locator('.guide').waitFor({ state: 'detached' });
  assert.deepEqual(await page.evaluate(() => [P.lv, P.lvd, P.gd]), [['b1'], 1, 1]);
  assert.deepEqual(errors, []);
  await context.close();
});

test('the launch animation plays once and gives way to the app', async () => {
  const context = await browser.newContext({ viewport: PHONE, serviceWorkers: 'block' });
  const page = await context.newPage();
  await page.goto(address);
  await page.locator('#launch .mark').waitFor();
  await page.locator('#launch').waitFor({ state: 'detached', timeout: 10000 });
  await page.reload();
  await page.locator('.pick').waitFor();
  assert.equal(await page.locator('#launch').count(), 0);
  await context.close();
});

test('a round can be finished and the progress is saved', async () => {
  const { context, page, errors } = await openApp();
  await page.locator('.trip [data-act=topic]').click();
  await page.locator('.opt').first().waitFor();
  // a wrong answer comes back at the end, so choose the right one from the session itself
  while (await page.evaluate(() => !run.over)) {
    const right = await page.evaluate(() => run.L[run.i].o.findIndex((option) => option.ok));
    await page.locator(`.opt[data-o="${right}"]`).click();
    await page.locator('[data-act=next]').click();
  }
  await page.locator('.sum').waitFor();
  await page.reload();
  const answered = await page.evaluate(() => Object.values(P.q).filter((answer) => answer.l === 1).length);
  assert.equal(answered, 10);
  assert.deepEqual(errors, []);
  await context.close();
});

for (const path of ['', 'deutsch/'])
  test(`works offline after the first visit (/${path})`, async () => {
    const { context, page } = await openApp({ serviceWorkers: 'allow', path });
    await page.evaluate(() => navigator.serviceWorker.ready);
    await context.setOffline(true);
    await page.reload();
    await page.locator('.trip').waitFor();
    const image = await page.evaluate(async () => (await fetch('assets/img/21.webp')).ok);
    assert.ok(image, 'pictures of the official questions are saved');
    await context.close();
  });

test('the level Jobsuche is offered once to those who had chosen their levels and has a switch of its own', async () => {
  const cases = [
    // [saved levels, chosen by hand or not, shown after the start]
    [[], ['a1', 'b1', 'lid', 'b2', 'job']],
    [
      ['b1', 'b2'],
      ['b1', 'b2', 'job'],
    ],
    [
      ['a1', 'b1', 'lid'],
      ['a1', 'b1', 'lid'],
    ],
  ];
  for (const [lv, shown] of cases) {
    const context = await browser.newContext({ serviceWorkers: 'block' });
    const old = {
      v: 1,
      lang: 'ua',
      lvd: 1,
      gd: 1,
      wm: 1,
      dv: 1,
      lv,
      c: 'b1',
      q: { 'lidb:1': { s: 2, l: 1 } },
      dn: { 'b1a:praes': 1 },
    };
    await context.addInitScript(
      (p) => localStorage.getItem('deutsch-trainer-1') || localStorage.setItem('deutsch-trainer-1', p),
      JSON.stringify(old),
    );
    const page = await context.newPage();
    await page.goto(address);
    await page.locator('#main .home').waitFor();
    assert.deepEqual(await page.evaluate(() => SH()), shown);
    assert.deepEqual(await page.evaluate(() => [P.q['lidb:1'], P.dn['b1a:praes'], P.c]), [{ s: 2, l: 1 }, 1, 'b1']);
    if (shown.includes('job')) {
      await page.evaluate(() => ACT.levels());
      await page.locator('.lvr[data-c=job] [role=switch]').click();
      assert.deepEqual(await page.evaluate(() => SH()), shown.slice(0, -1));
      await page.reload();
      await page.locator('#main .home').waitFor();
      assert.deepEqual(await page.evaluate(() => SH()), shown.slice(0, -1), 'stays hidden');
    }
    await context.close();
  }
});
