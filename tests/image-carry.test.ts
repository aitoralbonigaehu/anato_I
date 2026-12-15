import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import carry from '@/content/course-figure-carry.json';
import index from '@/content/course-figures-index.json';
import { figureProgressKeys, readFigureProgress } from '@/lib/course-figure-progress';
import { groupLabels } from '@/lib/figure-label-groups';
import { carryImageProgress } from '@/lib/image-carry';
import { LATER_KEY, PDF_SCORE_KEY } from '@/lib/image-progress-sync';
import { initializeStudyOwner, studyKey } from '@/lib/study/storage-scope';

/** Answers given on the earlier PDFs of topics 15+ reach the same drawing of the selection (lib/image-carry.ts). */
const stored = new Map<string, string>();
const write = vi.fn((key: string, value: string) => { stored.set(key, value); });
beforeEach(() => {
  stored.clear();
  write.mockClear();
  initializeStudyOwner('image-carry-test');
  vi.stubGlobal('window', { localStorage: { getItem: (key: string) => stored.get(key) ?? null, setItem: write }, navigator: {} });
});
afterEach(() => {
  initializeStudyOwner(null);
  vi.unstubAllGlobals();
});

const labels = Object.entries(carry.labels as Record<string, string[]>);
const figures = Object.entries(carry.figures as Record<string, string[]>);
const put = (key: string, value: unknown) => stored.set(key, JSON.stringify(value));

test('every pair is a label on disk, with the same name give or take the scan', () => {
  const boxes = new Map<string, string[]>();
  const name = (id: string) => {
    const at = id.lastIndexOf('-');
    const page = id.slice(0, at);
    if (!boxes.has(page)) boxes.set(page, groupLabels(JSON.parse(readFileSync(join(__dirname, '..', 'public', 'irudiak-pdf', `${page}.jpg.json`), 'utf8').replace(/^﻿/, '')).lines).map((b) => b.text));
    return boxes.get(page)![Number(id.slice(at + 1))];
  };
  const letters = (s: string) => new Set(s.toLowerCase().replace(/[^a-zñ]/g, ''));
  for (const [id, from] of labels)
    for (const o of from) {
      expect(name(id) && name(o), `${id} ← ${o}`).toBeTruthy();
      const a = letters(name(id));
      const b = letters(name(o));
      expect([...a].filter((c) => b.has(c)).length / a.size, `${name(id)} ← ${name(o)}`).toBeGreaterThan(0.6);
    }
  const ids = new Set(index.figures.map((f) => f.id));
  for (const [id] of figures) expect(ids.has(id), id).toBe(true);
});

test('carries ratings once, keeps the earlier ones and never overrides the selection', () => {
  const keys = figureProgressKeys();
  const [a, b, c, d] = labels;
  const twice = labels.find(([, from]) => from.length > 1)!;
  put(keys.current, {
    marks: { [a[1][0]]: 1, [b[1][0]]: 2, [d[1][0]]: 1, [twice[1][0]]: 1 },
    known: { [c[1][0]]: 1, [b[0]]: 1, [twice[1][1]]: 1 },
    pending: {},
    // d: its rating was taken off on the selection; twice: the later answer is the known one
    at: { [a[1][0]]: 50, [d[0]]: 70, [twice[1][0]]: 10, [twice[1][1]]: 20 },
  });
  carryImageProgress();
  const p = readFigureProgress(keys)!;
  expect(p.marks[a[0]]).toBe(1);
  expect(p.at![a[0]]).toBe(50);
  expect(p.marks[a[1][0]]).toBe(1);
  expect([p.marks[b[0]], p.known[b[0]]]).toEqual([undefined, 1]);
  expect(p.known[c[0]]).toBe(1);
  expect([p.marks[d[0]], p.known[d[0]]]).toEqual([undefined, undefined]);
  expect([p.marks[twice[0]], p.known[twice[0]]]).toEqual([undefined, 1]);
  write.mockClear();
  carryImageProgress();
  expect(write).not.toHaveBeenCalled();
});

test('carries figure answers and "Gerorako", and leaves unreadable stores alone', () => {
  const [a, b] = figures;
  put(studyKey(PDF_SCORE_KEY), { [a[1][0]]: { last: 'miss', ok: 0, n: 1, t: 5 }, [b[1][0]]: { last: 'miss', ok: 0, n: 1, t: 9 }, [b[0]]: { last: 'ok', ok: 1, n: 1, t: 2 } });
  put(studyKey(LATER_KEY), { [`pdf:${a[1][0]}`]: { on: true, t: 3 } });
  stored.set(figureProgressKeys().current, '{broken');
  carryImageProgress();
  const score = JSON.parse(stored.get(studyKey(PDF_SCORE_KEY))!);
  expect(score[a[0]].last).toBe('miss');
  expect(score[b[0]].last).toBe('ok');
  expect(JSON.parse(stored.get(studyKey(LATER_KEY))!)[`pdf:${a[0]}`]).toEqual({ on: true, t: 3 });
  expect(stored.get(figureProgressKeys().current)).toBe('{broken');
});
