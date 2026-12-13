import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ExamPlan } from '@/components/shell/ExamPlan';
import { POST } from '@/app/api/azterketa/beste-batzuk/route';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));

const origin = 'https://atlas.test';
const valid = { pin: '4821' };
const invalid = { pin: '7934' };
function send(value: unknown, headers: Record<string, string> = {}) {
  return POST(new Request(origin + '/api/azterketa/beste-batzuk', {
    method: 'POST',
    headers: { origin, 'content-type': 'application/json', 'sec-fetch-site': 'same-origin', ...headers },
    body: typeof value === 'string' ? value : JSON.stringify(value),
  }));
}

async function denied(response: Response, status: number) {
  expect(response.status).toBe(status);
  expect(response.headers.get('cache-control')).toContain('no-store');
  expect(response.headers.has('set-cookie')).toBe(false);
  expect(await response.text()).toBe('');
}

describe('Beste batzuk', () => {
  beforeEach(() => {
    vi.stubEnv('EXAM_CLASS_PIN', valid.pin);
    vi.stubEnv('VERCEL', '1');
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.useRealTimers();
  });

  it('renders only the same locked screen for every direct entry to the exam page', () => {
    const render = (section?: string) => renderToStaticMarkup(createElement(ExamPlan, { section, group: 'gaia-14' }));
    const locked = render();
    expect(locked).toContain('Beste batzuk');
    expect(locked).toContain('Sarbide-kodea');
    expect(locked).toContain('type="password"');
    expect(locked).toContain('Ikasgelara');
    expect(locked).not.toContain(valid.pin);
    for (const section of ['errepasoa', 'loturak', 'analisia', 'proba', 'gurutzaketak', 'geziak', 'ibilbidea',
      '15min', 'irudiak', 'pistak', 'transkripzioak', 'aurkikuntzak', 'azterketa-pistak', 'galderak', 'berrikusteko', '40min', 'unknown']) {
      expect(render(section)).toBe(locked);
    }
  });

  it('only returns study data on a valid submission and does not create a session', async () => {
    await denied(await send(invalid), 401);
    const response = await send(valid);
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toContain('no-store');
    expect(response.headers.has('set-cookie')).toBe(false);
    const data = await response.json();
    expect(Object.keys(data).sort()).toEqual(['clues', 'emphasis', 'highlights', 'signals', 'topics', 'transfer']);
    for (const [rows, keys] of [
      [data.emphasis, ['code', 'kind', 'label', 'session', 'time', 'why']],
      [data.transfer, ['bank', 'code', 'label', 'parts', 'tests', 'why']],
    ] as const) {
      expect(rows).toHaveLength(22);
      for (const row of rows) {
        expect(Object.keys(row).sort()).toEqual(['items', 'topic']);
        expect(Array.isArray(row.items)).toBe(true);
        for (const item of row.items) expect(Object.keys(item).sort()).toEqual(keys);
      }
    }
    expect(Array.isArray(data.signals)).toBe(true);
    expect(data.clues.length).toBeGreaterThan(0);
    expect(data.topics).toHaveLength(22);
    expect(Object.keys(data.highlights).length).toBeGreaterThan(0);
    await denied(await send({}), 400);
  });

  it('fails closed on absent or invalid configuration', async () => {
    for (const setting of [undefined, '', '12', '12345', 'abcd']) {
      vi.stubEnv('EXAM_CLASS_PIN', setting);
      await denied(await send(valid), 503);
    }
  });

  it('requires a valid same-origin POST even for the correct code', async () => {
    for (const source of ['', 'null', 'https://sub.atlas.test', 'http://atlas.test']) {
      await denied(await send(valid, { origin: source }), 403);
    }
    await denied(await send(valid, { 'sec-fetch-site': 'cross-site' }), 403);
    await denied(await send(valid, { 'content-type': 'text/plain' }), 415);
  });

  it('checks size, JSON syntax, type and exact digit count', async () => {
    for (const value of ['{', null, { pin: 4821 }, { pin: '482' }, { pin: '48211' }, { ...valid, extra: 1 }]) {
      await denied(await send(value), 400);
    }
    await denied(await send(' '.repeat(129)), 413);
  });

  it('limits repeated failures until expiry without blocking the next network', async () => {
    vi.useFakeTimers();
    const from = { 'x-vercel-forwarded-for': '192.0.2.1' };
    for (let i = 0; i < 5; i++) await denied(await send(invalid, from), 401);
    const blocked = await send(valid, { ...from, 'x-forwarded-for': '192.0.2.3' });
    await denied(blocked, 429);
    expect(blocked.headers.get('retry-after')).toBe('60');
    expect((await send(valid, { 'x-vercel-forwarded-for': '192.0.2.2' })).ok).toBe(true);
    vi.advanceTimersByTime(60_000);
    expect((await send(valid, from)).ok).toBe(true);
  });
});
