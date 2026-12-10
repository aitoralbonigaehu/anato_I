// Screenshots of every slide of an «Apunte bisualak» deck, each at its LAST step (all names on the plate),
// with headless Chrome over CDP (no Playwright in the repo). Needs the dev server on :3000.
//
//   node scripts/apunteak/plate-shots.mjs <week> <out dir> [width] [height] [--first]
//
// --first shoots the first step instead. --steps shoots the drawing alone at EVERY step (NN-id-sK.png),
// to check that each step has its own picture. Prints one line per slide: id, title and any page error.
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const [week, outDir, w = '1440', h = '900'] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const first = process.argv.includes('--first');
const everyStep = process.argv.includes('--steps');
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7).split(',');
if (!week || !outDir) throw new Error('usage: node scripts/apunteak/plate-shots.mjs <week> <out dir> [width] [height] [--first]');
const src = readFileSync(resolve(`content/apunteak/w${week}.ts`), 'utf8');
const ids = [...src.matchAll(/kind: 'slide',\s*id: '([^']+)'/g)].map((m) => m[1]).filter((id) => !only || only.includes(id));
mkdirSync(outDir, { recursive: true });

const PORT = 9334;
const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${join(tmpdir(), 'apunteak-shots-profile')}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let list = [];
for (let i = 0; i < 60 && !list.length; i++) {
  try { list = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).filter((t) => t.type === 'page'); } catch {}
  await sleep(250);
}
const ws = new WebSocket(list[0].webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let n = 0;
const pending = new Map();
const errors = [];
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); }
  if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description ?? d.params.exceptionDetails.text);
  if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push(d.params.args.map((a) => a.value ?? a.description).join(' '));
};
const send = (method, params = {}) => new Promise((r) => { const i = ++n; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result?.result?.value;
await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: +w, height: +h, deviceScaleFactor: 1, mobile: false });

// A fresh profile shows the welcome film: mark it seen first.
await send('Page.navigate', { url: `http://localhost:3000/apunteak/${week}` });
await sleep(6000);
await evaluate("localStorage.setItem('enbrioatlas:ongietorri:v1','1'); localStorage.setItem('enbrioatlas:film:v2-plus','1'); sessionStorage.setItem('enbrioatlas:intro','1')");

const lastStep = `(async () => { for (let i = 0; i < 3; i++) { const b = [...document.querySelectorAll('button')].filter((x) => /^[0-9]+$/.test(x.textContent.trim())); b.at(-1)?.click(); await new Promise((r) => setTimeout(r, 500)); } })()`;
for (const [k, id] of ids.entries()) {
  errors.length = 0;
  await send('Page.navigate', { url: 'about:blank' });
  await sleep(150);
  await send('Page.navigate', { url: `http://localhost:3000/apunteak/${week}#${id}` });
  await sleep(k === 0 ? 7000 : 4500);
  if (everyStep) {
    const count = await evaluate("[...document.querySelectorAll('button')].filter((x) => /^[0-9]+$/.test(x.textContent.trim())).length");
    for (let st = 1; st <= count; st++) {
      await evaluate(`[...document.querySelectorAll('button')].filter((x) => /^[0-9]+$/.test(x.textContent.trim()))[${st - 1}].click()`);
      await sleep(1600);
      const r = await evaluate("(() => { const b = document.querySelector('[class*=plateBox]')?.getBoundingClientRect(); return b && { x: b.x, y: b.y, width: b.width, height: b.height + 40 }; })()");
      const step = await send('Page.captureScreenshot', { format: 'png', ...(r ? { clip: { ...r, scale: 1 } } : {}) });
      writeFileSync(join(outDir, `${String(k + 1).padStart(2, '0')}-${id}-s${st}.png`), Buffer.from(step.result.data, 'base64'));
    }
    console.log(`${id}\t${count} steps\t${errors.length ? 'ERRORS: ' + errors.join(' | ') : 'ok'}`);
    continue;
  }
  if (!first) await evaluate(lastStep);
  await sleep(2800);
  const title = await evaluate("document.querySelector('main h1, main h2')?.textContent ?? '(no title)'");
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  const file = join(outDir, `${String(k + 1).padStart(2, '0')}-${id}${first ? '-first' : ''}.png`);
  writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
  console.log(`${id}\t${title}\t${errors.length ? 'ERRORS: ' + errors.join(' | ') : 'ok'}`);
}
ws.close();
chrome.kill();
process.exit(0);
