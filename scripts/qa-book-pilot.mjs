import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { launchQaBrowser, runCases } from './qa-browser.mjs';
import { chooseById, readReply } from './qa-dialogue.mjs';

/**
 * Three real playthroughs of the recommendation pilot, from Thomas's visit on
 * Day 3 to the epilogue. Each picks another book and must read other scenes.
 */
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.BASE_URL || 'http://127.0.0.1:5173';
const output = resolve(process.env.QA_OUTPUT || '/private/tmp/last-chapter-book-pilot-qa');
const video = process.env.QA_VIDEO === '1';
const between = {
  nora: ['hello', 'end', '__advance'],
  'book-club': ['welcome', 'close', '__advance'],
  'day3-complete': ['__advance'],
  'day4-iris': ['welcome', 'leave', '__advance'],
  'day4-mara': ['greet', 'finish', '__advance'],
  'day4-leo': ['welcome', 'finish', '__advance'],
};
const routes = [
  {
    id: 'kitchen-unexplained',
    viewport: { width: 1440, height: 900 },
    book: 'kitchen',
    manner: ['thomas-book-wrap', 'thomas-book-wrapped-back'],
    answer: ['thomas-return-sorry', 'thomas-return-sorry-back'],
    expect: {
      evening: 'Можна було сказати',
      anna: 'почерків там два',
      finale: 'Попередьте людину',
    },
    ending: 'Коробку з цвяхами',
  },
  {
    id: 'lighthouse-explained',
    viewport: { width: 390, height: 844 },
    book: 'lighthouse',
    manner: ['thomas-book-explain', 'thomas-book-explained-back'],
    answer: ['thomas-return-lighthouse'],
    expect: { evening: 'Не гаразд', anna: 'навколо площі', finale: 'Одинадцять кіл' },
    ending: 'все гаразд',
  },
  {
    id: 'roads-explained',
    viewport: { width: 844, height: 390 },
    book: 'roads',
    manner: ['thomas-book-explain', 'thomas-book-explained-back'],
    answer: ['thomas-return-listen'],
    expect: { evening: 'добудувати', anna: 'знову сховав', finale: 'домалювали річку' },
    ending: 'Конверт досі чекає',
  },
].filter((route) => !process.env.QA_ROUTE || route.id === process.env.QA_ROUTE);
assert.ok(routes.length, 'Known pilot route required');

await mkdir(output, { recursive: true });
const fixture = await launchQaBrowser(chromium);

async function play(route) {
  const touch = route.viewport.width < 1024;
  const context = await fixture.browser.newContext({
    viewport: route.viewport,
    hasTouch: touch,
    ...(video ? { recordVideo: { dir: `${output}/video-${route.id}`, size: route.viewport } } : {}),
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  const flags = ['saw_envelope'];
  await page.addInitScript(
    (save) => {
      if (sessionStorage.getItem('pilot')) return;
      sessionStorage.setItem('pilot', '1');
      localStorage.setItem('last-chapter:save:v1', save);
    },
    JSON.stringify({
      version: 1,
      stage: 'thomas',
      node: 'arrival',
      flags,
      history: [],
      completed: [],
      pending: [],
    }),
  );
  const shot = (name) => page.screenshot({ path: `${output}/${route.id}-${name}.png` });
  const choose = async (...ids) => {
    for (const id of ids) await chooseById(page, id, { touch });
  };
  const reads = async (text) => assert.ok((await readReply(page)).includes(text), text);
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('last-chapter:save:v1')));
  const enter = async () => {
    await page.locator('#enter:not([disabled])').click();
    await page.locator('#story-continue').click();
    await page.locator('#dialogue:not([hidden])').waitFor();
  };
  try {
    await page.goto(base);
    await enter();
    await choose('greet', 'thomas-envelope', 'thomas-envelope-leave', 'thomas-order');
    await readReply(page);
    await shot('1-request');
    // The catalog lists what the bookseller noticed, never which book is right.
    await page.locator('#browse-order').click();
    const notes = page.locator('.request-observations');
    assert.ok((await notes.innerText()).includes('конверті'));
    await shot('1b-catalog');
    await page.getByRole('button', { name: 'Повернутися до розмови' }).click();
    await page.locator('#story-panel').waitFor({ state: 'hidden' });
    await page.locator('#dialogue:not([hidden])').waitFor();
    await choose(`thomas-give-${route.book}`);
    await readReply(page);
    await shot('2-given');
    await choose(...route.manner, 'finish', '__advance');
    for (let stage = (await saved()).stage; stage !== 'day4-evening'; stage = (await saved()).stage)
      await choose(...between[stage]);
    await choose('prep-start');
    // The evening must survive closing the tab.
    await page.reload();
    await enter();
    await choose('thomas-return');
    await reads(route.expect.evening);
    await shot('3-evening');
    await choose(...route.answer, 'anna-after-book');
    await reads(route.expect.anna);
    await shot('4-anna');
    await choose('anna-after-book-back', 'prep-close', '__advance', '__advance', 'open');
    await readReply(page);
    await page.waitForTimeout(900);
    await shot('5-finale');
    await choose('final-thomas-book');
    await reads(route.expect.finale);
    await shot('6-consequence');
    await choose('final-thomas-book-back', 'close', '__advance');
    await reads(route.ending);
    await shot('7-epilogue');
    const end = await saved();
    assert.equal(end.stage, 'season-complete');
    assert.ok(end.flags.includes(`thomas_book_${route.book}`));
    assert.ok(
      (await page.evaluate(() => document.documentElement.scrollWidth)) <= route.viewport.width + 1,
    );
    assert.deepEqual(errors, []);
    console.log('PASS', route.id, JSON.stringify(route.viewport));
    return { route: route.id, viewport: route.viewport, errors };
  } catch (error) {
    await shot('failure').catch(() => {});
    throw new Error(`${route.id}: ${error.message}`, { cause: error });
  } finally {
    const recording = page.video();
    await context.close();
    await recording?.saveAs(`${output}/${route.id}.webm`);
  }
}

try {
  const results = await runCases(routes, play);
  await writeFile(`${output}/results.json`, JSON.stringify({ results }, null, 2));
} finally {
  await fixture.close();
}
