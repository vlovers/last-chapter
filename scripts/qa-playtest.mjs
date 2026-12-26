import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { launchQaBrowser, runCases } from './qa-browser.mjs';
import { chooseById } from './qa-dialogue.mjs';

/** The tester's path: open the link, jump to Thomas, choose, copy the summary, leave no trace. */
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.BASE_URL || 'http://127.0.0.1:5173';
const output = resolve(process.env.QA_OUTPUT || '/private/tmp/last-chapter-playtest-qa');
await mkdir(output, { recursive: true });
const fixture = await launchQaBrowser(chromium);

async function run([width, height]) {
  const touch = width < 1024;
  const context = await fixture.browser.newContext({
    viewport: { width, height },
    hasTouch: touch,
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  const shot = (name) => page.screenshot({ path: `${output}/${width}-${name}.png` });
  const save = () => page.evaluate(() => localStorage.getItem('last-chapter:save:v1'));
  const enter = page.locator('#enter:not([disabled])');
  const openDialogue = async () => {
    await enter.click();
    await page.locator('#story-continue').click();
    await page.locator('#dialogue:not([hidden])').waitFor();
  };
  const fits = async () =>
    assert.ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= width + 1);

  // The tester already has a game of their own.
  await page.goto(base);
  await openDialogue();
  await chooseById(page, 'greet', { touch });
  const personal = await save();
  assert.ok(personal);

  await page.goto(`${base}/?playtest`);
  const thomas = page.getByRole('button', { name: 'Одразу до сцени з Томасом' });
  await thomas.waitFor();
  assert.equal(await page.locator('#enter').isVisible(), false, 'Choose a start first');
  await fits();
  await shot('start');
  await Promise.all([page.waitForEvent('load'), thomas.click()]);
  await page.getByText('Що було раніше').waitFor();
  await enter.waitFor();
  assert.ok(await enter.isVisible());
  const box = await enter.boundingBox();
  assert.ok(box.y >= 0 && box.y + box.height <= height, 'The way in is on screen');
  await fits();
  await shot('recap');
  await openDialogue();
  assert.equal(await page.evaluate(() => window.__lastChapterStory.stage), 'thomas');
  for (const id of ['greet', 'thomas-envelope', 'thomas-envelope-leave', 'thomas-order'])
    await chooseById(page, id, { touch });
  for (const id of ['thomas-give-letters', 'thomas-book-explain', 'thomas-book-explained-back'])
    await chooseById(page, id, { touch });

  // The session survives closing the tab.
  await page.reload();
  await enter.waitFor();
  assert.equal(await page.getByText('Що було раніше').count(), 0);
  await page.getByRole('button', { name: 'Підсумок плейтесту' }).click();
  const summary = await page.locator('.playtest-summary textarea').inputValue();
  for (const line of ['сцена Томаса', '«Листи до незнайомця»', 'сказано Томасові', '1 з 6'])
    assert.ok(summary.includes(line), `${line}\n${summary}`);
  await fits();
  await shot('summary');
  await page.getByRole('button', { name: 'Повернутися до гри' }).click();

  // The ordinary address gives the tester their own game back.
  await page.goto(base);
  await enter.waitFor();
  assert.equal(await save(), personal);
  assert.equal(await page.locator('.playtest-open').count(), 0);

  // Starting over from Day 1.
  await page.goto(`${base}/?playtest`);
  await page.getByRole('button', { name: 'Почати плейтест заново' }).click();
  await Promise.all([
    page.waitForEvent('load'),
    page.getByRole('button', { name: 'Нова гра з першого дня' }).click(),
  ]);
  await enter.waitFor();
  assert.equal(await page.evaluate(() => window.__lastChapterStory.stage), 'miller');
  assert.deepEqual(errors, []);
  await context.close();
  console.log(`Playtest QA PASS ${width}x${height}`);
  return { width, height, summary };
}

try {
  const results = await runCases(
    [
      [1440, 900],
      [390, 844],
      [320, 568],
      [844, 390],
    ],
    run,
  );
  await writeFile(`${output}/results.json`, JSON.stringify({ results }, null, 2));
} finally {
  await fixture.close();
}
