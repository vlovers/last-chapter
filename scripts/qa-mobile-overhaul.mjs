import { chooseById, revealAnswer } from './qa-dialogue.mjs';
import { launchQaBrowser } from './qa-browser.mjs';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.BASE_URL || 'http://127.0.0.1:5173';
const output = process.env.QA_OUTPUT || 'docs/qa/mobile-overhaul';
await mkdir(output, { recursive: true });
const fixture = await launchQaBrowser(chromium);
const browser = fixture.browser;
const errors = [],
  results = [];
const snapshot = (page) =>
  page.evaluate(async () => {
    const { game } = await import('/phaser-prototype/scene.js');
    const scene = game.scene.getScene('bookshop');
    const canvas = game.canvas.getBoundingClientRect();
    return {
      canvas: { x: canvas.x, y: canvas.y, width: canvas.width, height: canvas.height },
      scale: scene.cameras.main.zoom,
      player: { x: scene.characters.player.x, y: scene.characters.player.y },
      failed: scene.failed,
      fps: game.loop.actualFps,
      lowEffects: scene.frameBudget.reduced,
      nodes: scene.children.length,
    };
  });
const choose = (page, id) => chooseById(page, id);
const shot = async (page, name) => {
  await page.waitForTimeout(1050);
  return page.screenshot({ path: `${output}/${name}.png` });
};
let page;
try {
  const viewports = [
    [320, 568],
    [360, 780],
    [375, 667],
    [375, 812],
    [390, 844],
    [430, 932],
    [768, 1024],
    [1440, 900],
    [844, 390],
    [956, 440], // iPhone 16 Pro Max landscape: primary handheld target
  ].filter(([width]) => !process.env.QA_WIDTH || String(width) === process.env.QA_WIDTH);
  assert.ok(viewports.length > 0, 'Known mobile QA viewport required');
  for (const [width, height] of viewports) {
    console.log(`Mobile QA viewport: ${width}x${height}`);
    page = await browser.newPage({ viewport: { width, height }, hasTouch: width < 900 });
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(base);
    await page.getByRole('button', { name: 'Відчинити книгарню' }).click();
    await page.waitForTimeout(900);
    const before = await snapshot(page);
    assert.equal(before.failed, false);
    assert.ok(Number.isInteger(before.scale));
    await shot(page, `${width}-room`);
    // Real touch movement, measured through the running scene and shared collision model.
    const target = await page.evaluate(async () => {
      const { game } = await import('/phaser-prototype/scene.js');
      const { canStand, findPath } = await import('/phaser-prototype/world.js');
      const s = game.scene.getScene('bookshop');
      const c = s.cameras.main;
      const p = s.characters.player;
      const goal = { x: p.x + 32, y: p.y };
      // Observe the actual Phaser input, not just the synthetic browser tap.
      // Registered after the game handler so its recorded route is the result.
      window.__qaPointer = null;
      s.input.once('pointerdown', (pointer) => {
        window.__qaPointer = {
          x: pointer.x,
          y: pointer.y,
          canExplore: s.canExplore(),
          routeLength: s.path.length,
        };
      });
      return {
        x: (goal.x - c.scrollX) * c.zoom,
        y: (goal.y - c.scrollY) * c.zoom,
        walkable: canStand(goal),
        routeLength: findPath(p, goal).length,
      };
    });
    assert.ok(
      target.walkable && target.routeLength > 0,
      `Touch target must have a walkable route at ${width}x${height}: ${JSON.stringify(target)}`,
    );
    if (width < 900)
      await page.touchscreen.tap(before.canvas.x + target.x, before.canvas.y + target.y);
    else await page.mouse.click(before.canvas.x + target.x, before.canvas.y + target.y);
    await page.waitForFunction(() => Boolean(window.__qaPointer), null, { timeout: 2000 });
    const pointer = await page.evaluate(() => window.__qaPointer);
    assert.ok(
      pointer.canExplore && pointer.routeLength > 0,
      `Phaser must accept the tap and start a route at ${width}x${height}: ${JSON.stringify({ target, pointer })}`,
    );
    // A transient waypoint can cross the threshold before the route finishes.
    // Assert the settled position, and include input/route diagnostics on failure.
    try {
      await page.waitForFunction(
        async (initialX) => {
          const { game } = await import('/phaser-prototype/scene.js');
          const scene = game.scene.getScene('bookshop');
          return scene.path.length === 0 && scene.characters.player.x > initialX + 10;
        },
        before.player.x,
        { timeout: 4000 },
      );
    } catch (error) {
      const actual = await snapshot(page);
      throw new Error(
        `Touch movement did not settle at ${width}x${height}: ${JSON.stringify({ before: before.player, target, pointer, actual: actual.player })}`,
        { cause: error },
      );
    }
    await page.locator('#game').focus();
    const x = (await snapshot(page)).player.x;
    await page.keyboard.down('ArrowRight');
    await page.waitForTimeout(200);
    await page.keyboard.up('ArrowRight');
    assert.ok((await snapshot(page)).player.x > x);
    const stable = await snapshot(page);
    await page.locator('#journal-toggle').click();
    await page.getByRole('button', { name: 'Чутки', exact: true }).click();
    assert.equal(await page.getByText('Ви ще не чули чуток.', { exact: true }).count(), 1);
    await page.keyboard.press('Escape');
    await page.locator('#story-continue').click();
    await page.locator('#dialogue:not([hidden])').waitFor();
    assert.deepEqual((await snapshot(page)).canvas, stable.canvas);
    assert.equal((await snapshot(page)).scale, stable.scale);
    await shot(page, `${width}-dialogue`);
    await page.keyboard.press('Tab');
    assert.ok(await page.locator('#dialogue :focus').count());
    // Keep character conversations at a stable size across short and long replies.
    await choose(page, 'greet');
    const dock = await page.locator('#dialogue').boundingBox();
    for (const reply of ['town', 'gossip', 'what-saw', 'challenge']) {
      await choose(page, reply);
      const nextDock = await page.locator('#dialogue').boundingBox();
      assert.deepEqual(
        (await snapshot(page)).canvas,
        stable.canvas,
        'Dialogue must not resize the scene',
      );
      assert.deepEqual(nextDock, dock, 'Character dock dimensions must stay stable');
      const buttons = page.locator('#choices button');
      assert.ok((await buttons.count()) <= 4);
      for (const button of await buttons.all()) {
        await revealAnswer(page, button);
        await button.scrollIntoViewIfNeeded();
        const bounds = await button.boundingBox();
        assert.ok(bounds && bounds.width >= 44 && bounds.height >= 44, '44px touch targets');
        assert.ok(bounds.x >= -1 && bounds.x + bounds.width <= width + 1, 'No clipped choice');
        assert.ok(
          bounds.y >= -1 && bounds.y + bounds.height <= height + 1,
          'Choice can be reached',
        );
      }
    }
    if (width === 390 || width === 1440) {
      await shot(page, `${width}-portrait`);
      assert.deepEqual((await snapshot(page)).canvas, stable.canvas);
    }
    await page.keyboard.press('Escape');
    await page.locator('#catalog-toggle').click();
    await page.getByRole('heading', { name: 'Книжки на полицях' }).waitFor();
    assert.deepEqual((await snapshot(page)).canvas, stable.canvas);
    // Search must not replace the focused input: on a phone that dismisses
    // the virtual keyboard and breaks text composition between keystrokes.
    await page.evaluate(() => {
      window.__qaCatalogSearch = document.querySelector('.catalog-search');
    });
    await page.getByRole('searchbox').fill('сад');
    assert.equal(await page.locator('.story-book').count(), 1);
    assert.equal(
      await page.evaluate(
        () => document.querySelector('.catalog-search') === window.__qaCatalogSearch,
      ),
      true,
      'Filtering must preserve the original catalog search input',
    );
    assert.equal(
      await page.evaluate(() => document.activeElement === window.__qaCatalogSearch),
      true,
      'Filtering must keep the mobile search keyboard focused',
    );
    await page.getByRole('searchbox').fill('невідома назва');
    assert.equal(await page.locator('.story-book').count(), 0);
    assert.equal(
      await page.getByText('За цим запитом книжок немає. Спробуйте інше слово.').count(),
      1,
    );
    await page.getByRole('searchbox').fill('');
    assert.equal(await page.locator('.story-book').count(), 8);
    assert.equal(
      await page.evaluate(
        () => document.querySelector('.catalog-search') === window.__qaCatalogSearch,
      ),
      true,
      'Clearing search must not replace the field',
    );
    // Shift+Tab from the first control must wrap to the last visible book summary.
    // Closed <details> content is not a valid keyboard destination.
    await page.locator('#story-panel .panel-close').focus();
    await page.keyboard.press('Shift+Tab');
    assert.equal(
      await page.evaluate(() => document.activeElement?.tagName),
      'SUMMARY',
      'Catalog focus trap must wrap to the last visible book summary',
    );
    // A nested summary is in the DOM but hidden by its outer closed details.
    // Shift+Tab must wrap to the visible summary, not the invisible descendant.
    if (width === 390) {
      // Exercise real selector matching and native focus, not the unit DOM double.
      await page.evaluate(async () => {
        const { panelTabStops, focusPanelUpdate, restorePanelFocus } =
          await import('/src/phaser/panel-focus.ts');
        const root = document.createElement('div');
        root.innerHTML = `<button id="rc-close">Закрити</button>
          <section class="conversation-exchange" tabindex="-1">Розмова</section>
          <section class="conversation-exchange" tabindex="-1" hidden>Приховано</section>
          <details><summary id="rc-first">Розділ</summary>
            <summary id="rc-second" tabindex="0">Не заголовок розділу</summary>
            <details><summary id="rc-nested">Вкладений розділ</summary></details>
            <button id="rc-choice">Вибір</button><button id="rc-hidden" hidden>Приховано</button></details>`;
        document.body.append(root);
        const assert = (condition, message) => {
          if (!condition) throw new Error(message);
        };
        try {
          const fallback = root.querySelector('#rc-close');
          const exchange = root.querySelector('.conversation-exchange');
          assert(!exchange.matches('button'), 'Section must not match button selector');
          assert(!panelTabStops(root).includes(exchange), 'tabindex -1 is not a tab stop');
          focusPanelUpdate(root, fallback);
          assert(document.activeElement === exchange, 'Conversation section receives focus');
          exchange.hidden = true;
          focusPanelUpdate(root, fallback);
          assert(document.activeElement === fallback, 'Hidden sections never receive focus');
          assert(
            panelTabStops(root)
              .map((node) => node.id)
              .join(',') === 'rc-close,rc-first',
            'Only the first summary of a closed details is reachable',
          );
          restorePanelFocus(root.querySelector('#rc-second'), fallback);
          assert(
            document.activeElement === fallback,
            'Second summary cannot receive restored focus',
          );
          root.querySelector('details').open = true;
          assert(
            panelTabStops(root).some((node) => node.id === 'rc-nested'),
            'Expanded parent exposes nested summary',
          );
          assert(
            !panelTabStops(root).some((node) => node.id === 'rc-hidden'),
            'Hidden choices stay excluded',
          );
        } finally {
          root.remove();
        }
      });
      await page.evaluate(() => {
        const outer = document.createElement('details');
        outer.dataset.qaNestedDetails = 'true';
        const visibleSummary = document.createElement('summary');
        visibleSummary.textContent = 'Видимий розділ';
        const inner = document.createElement('details');
        const hiddenSummary = document.createElement('summary');
        hiddenSummary.textContent = 'Прихований розділ';
        inner.append(hiddenSummary);
        outer.append(visibleSummary, inner);
        const shelf = document.querySelector('#story-panel .story-book-grid');
        if (!shelf) throw new Error('Missing catalog shelf');
        shelf.append(outer);
      });
      await page.locator('#story-panel .panel-close').focus();
      await page.keyboard.press('Shift+Tab');
      assert.equal(
        await page.locator('#story-panel [data-qa-nested-details] > summary:focus').count(),
        1,
        'Focus trap must skip a nested summary hidden by an outer closed details group',
      );
      await page.evaluate(() => document.querySelector('[data-qa-nested-details]')?.remove());
      await page.locator('#story-panel .panel-close').focus();
    }
    await shot(page, `${width}-catalog`);
    await page.keyboard.press('Escape');
    // Order-driven opening does not originate from the catalog toolbar.
    // Escape must still restore focus to a visible control.
    await page.evaluate(() => window.dispatchEvent(new Event('last-chapter:catalog-open')));
    assert.equal(
      await page.locator('#story-panel .catalog-search:focus').count(),
      1,
      'Automatically opened catalog must focus its search field',
    );
    await page.keyboard.press('Escape');
    assert.equal(
      await page.locator('#catalog-toggle:focus').count(),
      1,
      'Closing an automatically opened catalog must restore toolbar focus',
    );
    await page.locator('#journal-toggle').click();
    if (width === 390) {
      // Independently discovered clues need distinct labels and reliable focus.
      // Collecting a clue rebuilds the journal and removes the clicked button.
      await page.evaluate(() => {
        window.__lastChapterStory.inspect('window');
        window.__lastChapterStory.inspect('counter');
        window.__lastChapterRefresh?.();
      });
      const cluesTab = page.getByRole('button', { name: 'Знахідки', exact: true });
      await cluesTab.click();
      const bookmark = page.getByRole('button', {
        name: 'Дослідити: Закладка біля вікна',
        exact: true,
      });
      const stamp = page.getByRole('button', {
        name: 'Дослідити: Старий штамп',
        exact: true,
      });
      assert.equal(await bookmark.count(), 1);
      assert.equal(await stamp.count(), 1);
      await bookmark.click();
      assert.equal(
        await stamp.evaluate((button) => document.activeElement === button),
        true,
        'Collecting a clue must focus the next available clue',
      );
      await stamp.click();
      assert.equal(
        await cluesTab.evaluate((button) => document.activeElement === button),
        true,
        'Collecting the last clue must return focus to the active journal tab',
      );
      const flags = await page.evaluate(() =>
        window.__lastChapterStory.evidence.filter((clue) => clue.collected).map((clue) => clue.id),
      );
      assert.deepEqual(flags, ['bookmark', 'stamp']);
    }
    await page.getByRole('button', { name: 'Чутки', exact: true }).click();
    assert.equal(await page.getByText('Ви ще не чули чуток.', { exact: true }).count(), 0);
    assert.equal(await page.getByText(/Чутка: пані Міллер бачила Томаса/).count(), 1);
    await page.getByRole('button', { name: 'Мої записи', exact: true }).click();
    await page.getByLabel('Ваші думки й запитання').fill('Перевірити час у журналі ремонту.');
    await page.locator('#story-panel .panel-close').focus();
    await page.keyboard.press('Shift+Tab');
    assert.equal(
      await page.evaluate(() => document.activeElement?.id),
      'personal-notes',
      'Journal focus trap must include the notes textarea',
    );
    await page.getByRole('button', { name: 'Люди', exact: true }).click();
    assert.equal(
      await page
        .locator('#story-panel')
        .getByRole('heading', { name: 'Айріс', exact: true })
        .count(),
      0,
    );
    assert.deepEqual((await snapshot(page)).canvas, stable.canvas);
    await shot(page, `${width}-journal`);
    await page.keyboard.press('Escape');
    assert.ok(
      await page.locator('#journal-toggle:focus').count(),
      'Closing the journal returns focus to its opener',
    );
    if (width === 390) {
      // Leave a nondefault journal tab and a personal note in the old game.
      await page.locator('#journal-toggle').click();
      await page.getByRole('button', { name: 'Мої записи', exact: true }).click();
      await page.getByLabel('Ваші думки й запитання').fill('Стара нотатка.');
      await page.keyboard.press('Escape');
      // Escape during IME composition must not dismiss the dock or lose input.
      await page.locator('#catalog-toggle').click();
      await page.getByRole('searchbox').focus();
      await page.evaluate(() => {
        document.querySelector('.catalog-search').dispatchEvent(
          new KeyboardEvent('keydown', {
            key: 'Escape',
            bubbles: true,
            cancelable: true,
            isComposing: true,
          }),
        );
      });
      assert.equal(await page.locator('#story-panel:not([hidden])').count(), 1);
      await page.getByRole('searchbox').fill('сад');
      await page.getByRole('button', { name: 'Детективи', exact: true }).click();
      assert.equal(await page.getByRole('searchbox').inputValue(), 'сад');

      // Starting over must not carry the previous game's search, genre,
      // journal tab, notes or modal focus destination into a fresh run.
      await page.evaluate(() => window.dispatchEvent(new Event('last-chapter:new-game')));
      assert.equal(await page.locator('#story-panel[hidden]').count(), 1);
      await page.locator('#catalog-toggle').click();
      assert.equal(await page.getByRole('searchbox').inputValue(), '');
      assert.equal(await page.locator('.story-book').count(), 8);
      assert.equal(
        await page.getByRole('button', { name: 'Усі', exact: true }).getAttribute('aria-pressed'),
        'true',
      );
      await page.keyboard.press('Escape');
      await page.locator('#journal-toggle').click();
      assert.equal(
        await page.getByRole('button', { name: 'Люди', exact: true }).getAttribute('aria-pressed'),
        'true',
      );
      assert.equal(
        await page.evaluate(() => localStorage.getItem('last-chapter:notes:v1') ?? ''),
        '',
      );

      // An opener can become disabled during a story transition. The modal
      // must restore focus to an available toolbar control instead.
      await page.evaluate(() => {
        document.querySelector('#journal-toggle').disabled = true;
      });
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('#catalog-toggle:focus').count(), 1);
      await page.evaluate(() => {
        document.querySelector('#journal-toggle').disabled = false;
      });
    }
    if (width === 390) {
      await page.setViewportSize({ width: 844, height: 390 });
      await page.waitForTimeout(350);
      assert.equal((await snapshot(page)).canvas.width, 844);
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(350);
      assert.deepEqual((await snapshot(page)).canvas, stable.canvas);
    }
    if (height === 390) {
      await page.locator('#game').focus();
      await page.keyboard.down('ArrowRight');
      await page.waitForTimeout(650);
      await page.keyboard.up('ArrowRight');
      await page.keyboard.down('ArrowDown');
      await page.waitForTimeout(1600);
      await page.keyboard.up('ArrowDown');
      const visible = await page.evaluate(async () => {
        const { game } = await import('/phaser-prototype/scene.js');
        const scene = game.scene.getScene('bookshop');
        const camera = scene.cameras.main;
        return {
          top: (scene.characters.player.y - 46 - camera.scrollY) * camera.zoom,
          bottom: (scene.characters.player.y - camera.scrollY) * camera.zoom,
          height: camera.height,
          y: scene.characters.player.y,
        };
      });
      assert.ok(visible.y > 300);
      assert.ok(visible.top >= 0 && visible.bottom <= visible.height);
    }
    const overflow = await page.evaluate(() => ({
      x: document.documentElement.scrollWidth > innerWidth,
      y: document.documentElement.scrollHeight > innerHeight,
    }));
    assert.deepEqual(overflow, { x: false, y: false });
    results.push({ width, height, before, stable, overflow });
    await page.close();
  }
  // Complete real catalog loops for three customers, then all 20 narrative checkpoints.
  page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(base);
  await page.getByRole('button', { name: 'Відчинити книгарню' }).click();
  const visited = [],
    orders = [];
  for (let step = 0; step < 20; step++) {
    if (await page.evaluate(() => window.__lastChapterStory.actor === 'mara')) {
      // On phones the Mara button is the final toolbar action. A former
      // last-child CSS rule hid it entirely, cutting off optional dialogue.
      const talk = page.getByRole('button', { name: 'Поговорити з Марою' });
      const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      assert.ok(documentWidth <= 390, `Mobile toolbar overflow: ${documentWidth}px`);
      assert.ok(await talk.isVisible(), 'Mara conversation must be visible on a phone');
      assert.ok(await talk.isEnabled(), 'Mara conversation must be enabled when she is present');
      const bounds = await talk.boundingBox();
      const fits =
        bounds !== null &&
        bounds.width >= 44 &&
        bounds.height >= 44 &&
        bounds.x >= 0 &&
        bounds.x + bounds.width <= 390;
      assert.ok(
        fits,
        `Mara touch target must fit inside the 390px viewport: ${JSON.stringify(bounds)}`,
      );
      await talk.tap();
      await page.getByRole('heading', { name: 'Розмова з Марою' }).waitFor();
      if (await page.evaluate(() => window.__lastChapterStory.day === 4)) {
        const earlierTopic = page
          .locator('#story-panel .story-filters button')
          .filter({ hasText: /^Мара повертається$/u });
        assert.equal(await earlierTopic.count(), 1);
        const selectResolution = async () => {
          await page.locator('#story-panel .conversation-topics summary').tap();
          await page
            .getByRole('button', { name: 'Лист, на який не обов’язково відповідати', exact: true })
            .tap();
        };
        await selectResolution();
        await page.getByRole('button', { name: 'Розкажеш, якщо хочеш?', exact: true }).tap();
        await page
          .locator('.conversation-exchange')
          .filter({ hasText: 'не готова до зустрічі' })
          .waitFor();
        assert.equal(
          await earlierTopic.count(),
          0,
          'A later meeting must retire earlier uncertainty',
        );
        await page.keyboard.press('Escape');
        await page.reload();
        await page.getByRole('button', { name: 'Відчинити книгарню' }).tap();
        await page.getByRole('button', { name: 'Поговорити з Марою' }).tap();
        assert.equal(await earlierTopic.count(), 0, 'Reload must retain the meeting order');
        await selectResolution();
        await page
          .locator('.conversation-exchange')
          .filter({ hasText: 'не готова до зустрічі' })
          .waitFor();
        assert.equal(await page.locator('.conversation-replies button').count(), 4);
        await shot(page, '390-mara-letter-restored');
      }
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('#story-panel[hidden]').count(), 1);
    }
    // A day transition or reload can leave a dialogue open. Close it through the
    // actual UI control before checking whether the toolbar receives pointer input.
    if (await page.locator('#dialogue:not([hidden])').count()) {
      await page.locator('#close-dialogue').click();
      await page.locator('#dialogue').waitFor({ state: 'hidden' });
    }
    // The continuation must be physically tappable after closing a conversation.
    // A visible button can still sit beneath the stage or an unclosed overlay.
    const continueHitTarget = await page.evaluate(() => {
      const button = document.querySelector('#story-continue');
      const bounds = button.getBoundingClientRect();
      const x = bounds.left + bounds.width / 2;
      const y = bounds.top + bounds.height / 2;
      const target = document.elementFromPoint(x, y);
      return {
        stage: window.__lastChapterStory.stage,
        button: { x, y, width: bounds.width, height: bounds.height },
        target: target?.id || target?.tagName || null,
        hit: target === button || button.contains(target),
        dialogueHidden: document.querySelector('#dialogue').hidden,
        panelHidden: document.querySelector('#story-panel').hidden,
        viewport: { width: innerWidth, height: innerHeight },
      };
    });
    assert.ok(
      continueHitTarget.hit,
      `Story continue must receive real pointer input: ${JSON.stringify(continueHitTarget)}`,
    );
    await page.locator('#story-continue').click();
    const plan = await page.evaluate(async () => {
      const { stageStory, chooseChapterOption } = await import('/src/game/chapter.ts');
      const { availableOptions } = await import('/src/game/dialogue.ts');
      const { decodeSave, SAVE_KEY } = await import('/src/game/save.ts');
      const story = window.__lastChapterStory,
        stage = story.stage;
      if (
        ['complete', 'day2-complete', 'day3-complete', 'day4-complete', 'season-complete'].includes(
          stage,
        )
      )
        return { stage, route: [] };
      // Prefer an order node for the three serviced visitors, otherwise a terminal.
      const service = ['miller', 'mara', 'anna'].includes(stage);
      const initial =
        decodeSave(localStorage.getItem(SAVE_KEY)) ||
        (await import('/src/game/chapter.ts')).startChapter();
      const queue = [{ state: initial, route: [] }],
        seen = new Set();
      for (let i = 0; i < queue.length && i < 8000; i++) {
        const e = queue[i],
          sig = JSON.stringify([
            e.state.dialogue.node,
            [...e.state.flags].sort(),
            e.state.dialogue.completed,
          ]);
        if (seen.has(sig)) continue;
        seen.add(sig);
        const opts = availableOptions(stageStory(stage), e.state.dialogue);
        if (
          service ? e.state.dialogue.node === (stage === 'anna' ? 'books' : 'order') : !opts.length
        )
          return { stage, route: e.route, service };
        for (const c of opts)
          queue.push({ state: chooseChapterOption(e.state, c.id), route: [...e.route, c.id] });
      }
      throw Error('Missing route ' + stage);
    });
    visited.push(plan.stage);
    console.log(`Mobile QA story checkpoint ${step + 1}/20: ${plan.stage}`);
    for (const id of plan.route) await choose(page, id);
    if (plan.service) {
      await page.locator('#browse-order').click();
      await page.locator('#story-panel .evidence-card button').first().click();
      // A poor suggestion remains open and survives reloading.
      if (plan.stage === 'miller') {
        await page
          .getByRole('button', { name: 'Запропонувати «Скляна станція»', exact: true })
          .click();
        await page.getByText('Шукаємо далі', { exact: true }).waitFor();
        const save = await page.evaluate(() => localStorage.getItem('last-chapter:save:v1'));
        await page.reload();
        await page.getByRole('button', { name: 'Відчинити книгарню' }).click();
        assert.equal(await page.evaluate(() => localStorage.getItem('last-chapter:save:v1')), save);
        await page.locator('#catalog-toggle').click();
      }
      const title = {
        miller: 'Опівнічний сад',
        mara: 'Скляна станція',
        anna: 'Мапи незавершених доріг',
      }[plan.stage];
      await page.getByRole('button', { name: `Запропонувати «${title}»`, exact: true }).click();
      await page.getByText('Замовлення виконано', { exact: true }).waitFor();
      await shot(page, `order-${plan.stage}`);
      orders.push({
        stage: plan.stage,
        count: await page.evaluate(() => window.__lastChapterStory.orders.length),
      });
      await page.reload();
      await page.getByRole('button', { name: 'Відчинити книгарню' }).click();
      assert.equal(
        await page.evaluate(() => window.__lastChapterStory.orders.length),
        orders.at(-1).count,
      );
      await page.locator('#story-continue').click();
      while (
        await page.locator('#choices button[data-choice]:not([data-choice="__advance"])').count()
      ) {
        const id = await page
          .locator('#choices button[data-choice]:not([data-choice="__advance"])')
          .first()
          .getAttribute('data-choice');
        await choose(page, id);
      }
    }
    if (plan.stage === 'season-complete') {
      await shot(page, 'five-day-finale');
      const finale = await page.evaluate(() => ({
        save: localStorage.getItem('last-chapter:save:v1'),
        stage: window.__lastChapterStory.stage,
        ending: window.__lastChapterStory.open().text,
      }));
      assert.ok(finale.save);
      assert.equal(finale.stage, 'season-complete');
      await page.reload();
      await page.getByRole('button', { name: 'Відчинити книгарню' }).click();
      const restored = await page.evaluate(() => ({
        save: localStorage.getItem('last-chapter:save:v1'),
        stage: window.__lastChapterStory.stage,
        ending: window.__lastChapterStory.open().text,
      }));
      assert.deepEqual(restored, finale, 'The finale must survive a mobile reload');
      await page.locator('#story-continue').tap();
      await page.locator('#dialogue:not([hidden])').waitFor();
      break;
    }
    const nextDay = {
      complete: 'iris',
      'day2-complete': 'eleanor',
      'day3-complete': 'day4-iris',
      'day4-complete': 'day5-reading',
    }[plan.stage];
    if (nextDay) {
      // Exercise the actual touch target used to start the next day.
      await page.waitForTimeout(240);
      if (plan.stage === 'complete') {
        // A second activation of the same detached button must not replay the
        // checkpoint transition or throw while the next scene is loading.
        const transition = await page.evaluate(() => {
          const button = document.querySelector('#choices button[data-choice="__advance"]');
          const before = window.__lastChapterStory.stage;
          button.click();
          const afterFirst = window.__lastChapterStory.stage;
          button.click();
          return { before, afterFirst, afterSecond: window.__lastChapterStory.stage };
        });
        assert.deepEqual(transition, {
          before: 'complete',
          afterFirst: 'iris',
          afterSecond: 'iris',
        });
      } else {
        await page.locator('#choices button[data-choice="__advance"]').tap();
      }
    } else {
      await choose(page, '__advance');
    }
    if (await page.locator('#dialogue:not([hidden])').count()) {
      await page.locator('#close-dialogue').click();
      await page.locator('#dialogue').waitFor({ state: 'hidden' });
    }
    if (nextDay) {
      // A day transition must survive a full mobile page reload, not just
      // in-memory dialogue state. Check the visible choices and order ledger.
      const checkpoint = await page.evaluate(() => {
        const story = window.__lastChapterStory;
        return {
          save: localStorage.getItem('last-chapter:save:v1'),
          stage: story.stage,
          day: story.day,
          orders: story.orders.map((order) => order.book.id),
          notes: story.notes,
          view: story.open(),
        };
      });
      assert.equal(checkpoint.stage, nextDay);
      assert.ok(checkpoint.save);
      await page.reload();
      await page.getByRole('button', { name: 'Відчинити книгарню' }).click();
      const restored = await page.evaluate(() => {
        const story = window.__lastChapterStory;
        return {
          save: localStorage.getItem('last-chapter:save:v1'),
          stage: story.stage,
          day: story.day,
          orders: story.orders.map((order) => order.book.id),
          notes: story.notes,
          view: story.open(),
        };
      });
      assert.deepEqual(restored, checkpoint, `Day transition ${plan.stage} must restore`);
      await page.locator('#story-continue').tap();
      await page.locator('#dialogue:not([hidden])').waitFor();
      await page.locator('#close-dialogue').click();
      await page.locator('#dialogue').waitFor({ state: 'hidden' });
    }
  }
  assert.deepEqual(visited, [
    'miller',
    'mara',
    'evening',
    'complete',
    'iris',
    'anna',
    'leo',
    'day2-complete',
    'eleanor',
    'thomas',
    'nora',
    'book-club',
    'day3-complete',
    'day4-iris',
    'day4-mara',
    'day4-leo',
    'day4-evening',
    'day4-complete',
    'day5-reading',
    'season-complete',
  ]);
  assert.equal(orders.length, 3);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(2500);
  const perf = await snapshot(page);
  assert.equal(perf.failed, false);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(200);
  assert.ok(await page.locator('body.reduced').count());
  results.push({ visited, orders, performance: perf });
  assert.deepEqual(errors, []);
  await writeFile(`${output}/results.json`, JSON.stringify({ results, errors }, null, 2));
  console.log(JSON.stringify({ results, errors, output }, null, 2));
} catch (e) {
  if (page && !page.isClosed()) await shot(page, 'failure');
  throw e;
} finally {
  await fixture.close();
}
