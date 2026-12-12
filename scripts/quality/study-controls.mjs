// Regression checks against a running simulator. Optional CHROME overrides Playwright's binary.
//   node scripts/quality/study-controls.mjs [http://127.0.0.1:3000]
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const base = process.argv[2] ?? 'http://127.0.0.1:3000';

async function checkCaption(page, slider) {
  // Only the direct child is the live caption. Hidden sizing copies share its markup.
  const caption = page.locator('.cap-stack > .cap-text');
  const step = parseInt(await slider.getAttribute('aria-valuetext'), 10);
  const idea = await caption.locator('.cap-idea').innerText();
  await caption.getByRole('button', { name: 'Gehiago', exact: true }).tap();
  await caption.locator('.cap-more-btn[aria-expanded="true"]').waitFor();
  const offsets = await caption.evaluate((el) => {
    const stack = el.closest('.cap-stack');
    const body = el.closest('.cap-body');
    for (const box of [stack, body]) box.scrollTop = box.scrollHeight;
    return [stack.scrollTop, body.scrollTop];
  });
  assert.ok(offsets.some((top) => top > 0), 'Expanded caption did not scroll');
  await page.keyboard.press('ArrowLeft');
  await page.locator(`.dock:not(.is-travel) .scrub[aria-valuetext="${step - 1}. urratsa"]`).waitFor();
  assert.notEqual(await caption.locator('.cap-idea').innerText(), idea, 'Caption did not change');
  const result = await caption.evaluate((el) => {
    const stack = el.closest('.cap-stack');
    const body = el.closest('.cap-body');
    const top = el.getBoundingClientRect().top;
    const visible = top >= 0 && top < innerHeight && [stack, body].every((box) => {
      const rect = box.getBoundingClientRect();
      return top >= rect.top - 1 && top < rect.bottom;
    });
    return { stack: stack.scrollTop, body: body.scrollTop, visible };
  });
  assert.deepEqual(result, { stack: 0, body: 0, visible: true });
  console.log(`  Step ${step} -> ${step - 1}, stack/body scroll ${offsets.join('/')} -> 0/0`);
}

async function checkTimeline(page, slider, touch) {
  const bar = await slider.boundingBox();
  const x = (t) => Math.round(bar.x + t * bar.width);
  const y = Math.round(bar.y + bar.height / 2);
  const path = [0.15, 0.33, 0.41, 0.42, 0.49, 0.79, 0.91, 0.94, 0.87, 0.7, 0.62];
  const check = async (action, expected) => {
    // Let pending pointer work and the next paint finish before measuring the released position.
    const actual = await slider.evaluate(async (el) => {
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      return parseFloat(el.querySelector('.scrub-head').style.left) / 100;
    });
    assert.ok(Math.abs(actual - expected) <= 0.005, `${action}: expected ${expected}, got ${actual}`);
  };
  if (touch) {
    const session = await page.context().newCDPSession(page);
    for (const [i, t] of path.entries()) {
      await session.send('Input.dispatchTouchEvent', {
        type: i ? 'touchMove' : 'touchStart', touchPoints: [{ x: x(t), y }],
      });
    }
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  } else {
    await page.mouse.move(x(path[0]), y);
    await page.mouse.down();
    for (const t of path.slice(1)) await page.mouse.move(x(t), y, { steps: 2 });
    await page.mouse.up();
  }
  await check('drag', 0.62);
  if (touch) await page.touchscreen.tap(x(0.29), y);
  else await page.mouse.click(x(0.29), y);
  await check(touch ? 'tap' : 'click', 0.29);
  await slider.press('Home');
  await check('Home', 0);
  await slider.press('End');
  await check('End', 1);
}

const divisions = new Map([[0.94, '16 → 32'], [0.4, '2 → 4'], [0.66, '8']]);

async function checkDivision(page, slider, _touch, time) {
  const head = slider.locator('.scrub-head');
  const position = await head.evaluate((el) => el.style.left);
  const count = page.locator('.viewport [data-cleavage]:visible');
  const model = page.locator('.viewport .stage3d.is-gl:visible');
  for (const [i, view] of [1, 2, 1].entries()) {
    const name = view === 1 ? '3D eredua' : 'Zatiketak';
    const tab = `.view-switch [role="tab"]:nth-child(${view})`;
    if (i) await page.locator(tab).click();
    await page.locator(`${tab}[aria-selected="true"]`).waitFor();
    // Both readouts coexist during the crossfade.
    await page.locator('.viewport .scene-ghost').waitFor({ state: 'detached' });
    await model.waitFor({ state: view === 1 ? 'visible' : 'hidden' });
    assert.equal(await count.getAttribute('data-cleavage'), divisions.get(time), name);
    assert.equal(await head.evaluate((el) => el.style.left), position, `${name} changed the paused time`);
  }
  console.log(`  3D -> 2D -> 3D at ${position}: ${divisions.get(time)}`);
}

async function run(browser, width, height, week, stage, time, test, touch = true) {
  const label = `${test.name} ${width}x${height} T${week}/${stage} @ ${time}`;
  console.log(label);
  const page = await browser.newPage({ viewport: { width, height }, isMobile: touch, hasTouch: touch });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error));
  page.on('console', (message) => {
    if (message.type() === 'error' && !message.text().startsWith('Failed to load resource:')) {
      errors.push(new Error(message.text()));
    }
  });
  try {
    await page.addInitScript(() => {
      window.__perf = {};
      sessionStorage.setItem('enbrioatlas:kimu-animo', '1');
      for (const key of ['ongietorri:v1', 'film:v2']) localStorage.setItem('enbrioatlas:' + key, '1');
      for (const key of ['guided', 'notes', 'outline', 'panel']) localStorage.setItem('enbrioatlas:' + key, '0');
    });
    const url = new URL(`/astea/${week}?etapa=${stage}&une=${time}&ikuspegia=3d`, base);
    await page.goto(url.href, { waitUntil: 'domcontentloaded', timeout: 150000 });
    await page.locator('.stage3d.is-gl:visible').first().waitFor({ timeout: 60000 });
    await page.waitForFunction((t) =>
      Math.abs(parseFloat(document.querySelector('.scrub-head')?.style.left) / 100 - t) < 0.0002, time);
    await page.evaluate(() => document.fonts.ready);
    const dismiss = page.getByRole('button', { name: 'Ulertuta', exact: true }).first();
    if (await dismiss.isVisible()) await dismiss.click();
    const slider = page.locator('.scrub:visible');
    await slider.waitFor();
    await test(page, slider, touch, time);
  } catch (error) {
    errors.push(error);
  } finally {
    await page.close();
  }
  if (errors.length) throw new AggregateError(errors, label);
  console.log('  PASS');
}

const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--enable-unsafe-swiftshader'] });
try {
  for (const time of divisions.keys()) await run(browser, 1440, 880, 1, 'segmentazioa', time, checkDivision, false);
  for (const time of [0.91, 0.74]) await run(browser, 600, 850, 14, 'area', time, checkCaption);
  for (const [width, height] of [[600, 850], [768, 1024], [1180, 820]]) {
    await run(browser, width, height, 14, 'area', 0.91, checkTimeline);
  }
  await run(browser, 1440, 880, 1, 'segmentazioa', 0.94, checkTimeline, false);
} finally {
  await browser.close();
}
