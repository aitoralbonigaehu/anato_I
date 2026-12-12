import { createRequire } from 'node:module';
const require = createRequire('C:/Users/aitor/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/');
const { chromium } = require('playwright');
const [base, week, list, secs = '25', from = '0.02'] = process.argv.slice(2);
const b = await chromium.launch({ headless: true, executablePath: 'C:/Users/aitor/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe', args: ['--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: 1536, height: 800 }, deviceScaleFactor: 1.25 });
await ctx.addInitScript(() => {
  window.__perf = {};
  try { sessionStorage.setItem('enbrioatlas:kimu-animo', '1'); localStorage.setItem('enbrioatlas:ongietorri:v1', '1'); localStorage.setItem('enbrioatlas:film:v2', '1'); localStorage.setItem('enbrioatlas:asks','0'); localStorage.setItem('enbrioatlas:fsAsk','0'); } catch {}
  Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: undefined });
  window.__gaps = []; let l = 0; const f = (t) => { if (l) window.__gaps.push(t - l); l = t; requestAnimationFrame(f); }; requestAnimationFrame(f);
});
const page = await ctx.newPage();
page.on('pageerror', (e) => console.log('ERR', e.message.slice(0, 200)));
await page.goto(`${base}/astea/${week}`, { waitUntil: 'load' }); await page.waitForSelector('.stage3d.is-gl', { timeout: 60000 }).catch(() => {}); await page.waitForTimeout(3000);
console.log(await page.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); const e = g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(e.UNMASKED_RENDERER_WEBGL); }));
const sum = (g) => ({ frames: g.length, fps: +(1000 * g.length / g.reduce((a, b) => a + b, 0)).toFixed(0), over50: g.filter((x) => x > 50).length, over100: g.filter((x) => x > 100).length, max: Math.round(Math.max(...g)), frozen: Math.round(g.filter((x) => x > 50).reduce((a, b) => a + b, 0)) });
for (const s of list.split(',')) {
  const t0 = Date.now();
  await page.goto(`${base}/astea/${week}?etapa=${s}&une=${from}&jolastu=1`, { waitUntil: 'load' });
  await page.waitForSelector('.stage3d.is-gl', { timeout: 60000 }).catch(() => console.log('no gl')); const ready = Date.now() - t0;
  const load = sum(await page.evaluate(() => window.__gaps.splice(0)));
  await page.waitForTimeout(600);
  for (const b of await page.getByText('Simulazioa bakarrik').all()) await b.click().catch(() => {});
  await page.waitForTimeout(500);
  if (process.env.PLAY) await page.locator('button[aria-label*="rreproduzitu"], button[aria-label*="Jolastu"], button[aria-label*="Hasi"]').first().click({ timeout: 2000 }).catch(() => console.log('no play'));
  await page.evaluate(() => { window.__gaps.length = 0; window.__perf = {}; });
  const end = Date.now() + secs * 1000;
  const W=[]; let last=0, tl=Date.now(); while (Date.now() < end) { await page.waitForTimeout(400); { const n = await page.evaluate(() => window.__perf.glRender ?? 0), q = Date.now(); W.push(Math.round((n - last) * 1000 / (q - tl))); last = n; tl = q; } await page.evaluate(() => document.querySelector('.cap-next.is-wait')?.click()); }
  const r = await page.evaluate(() => ({ g: window.__gaps, p: window.__perf, t: (document.querySelector('[role=slider]')?.getAttribute('aria-valuenow') ?? '') + ' ' + [...document.querySelectorAll('button')].map((b) => b.getAttribute('aria-label')).filter(Boolean).slice(0, 60).join('|').slice(0, 900) }));
  console.log('gl/s', W.join(' ')); console.log(s.padEnd(24), 'ready', ready, 'loadmax', load.max, JSON.stringify(sum(r.g)), 'at', r.t, 'sim/s', ((r.p.simFrame ?? 0) / secs).toFixed(0), 'gl/s', ((r.p.glRender ?? 0) / secs).toFixed(0));
}
await b.close();
