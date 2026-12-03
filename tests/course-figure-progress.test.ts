import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import {
  emptyFigureProgress,
  figureProgressKeys,
  migrateFigurePage,
  readCourseFigureMarks,
  readFigureProgress,
  updateFigureProgress,
} from '@/lib/course-figure-progress';
import { groupLabels, type LabelLine } from '@/lib/figure-label-groups';
import { initializeStudyOwner } from '@/lib/study/storage-scope';

const stored = new Map<string, string>();
const write = vi.fn((key: string, value: string) => { stored.set(key, value); });
const line = (text: string, x: number, y: number, w: number): LabelLine => ({ text, x, y, w, h: 0.02 });
const lines = [
  line('Hodi', 0.3, 0.1, 0.06),
  line('mesonefrikoa', 0.24, 0.124, 0.18),
  line('Zeloma', 0.2, 0.3, 0.08),
  line('Hestea', 0.2, 0.324, 0.08),
];

beforeEach(() => {
  stored.clear();
  write.mockClear();
  initializeStudyOwner('course-figures-test');
  vi.stubGlobal('window', {
    localStorage: { getItem: (key: string) => stored.get(key) ?? null, setItem: write },
    navigator: {},
  });
});

afterEach(() => {
  initializeStudyOwner(null);
  vi.unstubAllGlobals();
});

test('resolves legacy splits and merges while leaving an unreadable page pending for retry', async () => {
  const keys = figureProgressKeys();
  const raw = JSON.stringify({ 'a-1-0': 2, 'a-1-1': 1, 'a-1-2': 2, 'b-1-0': 2 });
  stored.set(keys.marks, raw);

  const migrate = (page: string, ocr: LabelLine[]) => updateFigureProgress(keys, emptyFigureProgress, current =>
    migrateFigurePage(current, page, ocr),
  );
  await migrate('a-1', lines);
  await migrate('b-1', []);
  expect(readFigureProgress(keys)).toEqual({
    marks: { 'a-1-0': 1, 'a-1-1': 2, 'a-1-2': 2 },
    known: {},
    pending: { 'b-1': { grouping: 1, marks: { 'b-1-0': 2 }, known: {} } },
  });
  expect(readCourseFigureMarks()['b-1-0']).toBe(2);

  await migrate('b-1', lines);
  await migrate('a-1', lines);
  expect(readFigureProgress(keys)?.pending).toEqual({});
  expect(readCourseFigureMarks()).toEqual({ 'a-1-0': 1, 'a-1-1': 2, 'a-1-2': 2, 'b-1-0': 2 });
  expect(stored.get(keys.marks)).toBe(raw);
  expect(write).toHaveBeenCalledTimes(2);
});

test('remaps version 2 green ratings on revised pages and retains ratings elsewhere', async () => {
  const keys = figureProgressKeys();
  const page = 'gernu-sistema-2';
  const path = new URL(`../public/irudiak-pdf/${page}.jpg.json`, import.meta.url);
  const ocr: LabelLine[] = JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, '')).lines;
  const oldIndex = groupLabels(ocr, 2).findIndex(box => box.text === 'Atzeko z. kardinala Hodi mesonefrikoa');
  expect(oldIndex).toBeGreaterThanOrEqual(0);
  stored.set(keys.grouping, '2');
  stored.set(keys.marks, JSON.stringify({ '1-1-3': 2 }));
  stored.set(keys.known, JSON.stringify({ [`${page}-${oldIndex}`]: 1 }));

  const result = await updateFigureProgress(keys, emptyFigureProgress, current => migrateFigurePage(current, page, ocr));
  const current = groupLabels(ocr);
  expect(Object.keys(result.value.known).map(key => current[Number(key.slice(page.length + 1))].text))
    .toEqual(['Atzeko z. kardinala', 'Hodi mesonefrikoa']);
  expect(result.value.marks).toEqual({ '1-1-3': 2 });
  expect(result.value.pending).toEqual({});
});

test('uses one write for fresh ratings and keeps legacy data available after a failed write', async () => {
  const keys = figureProgressKeys();
  stored.set(keys.marks, JSON.stringify({ 'a-1-1': 1 }));
  write.mockImplementationOnce(() => { throw new Error('storage quota'); });
  const migrate = () => updateFigureProgress(keys, emptyFigureProgress, current => migrateFigurePage(current, 'a-1', lines));

  expect((await migrate()).saved).toBe(false);
  expect(stored.has(keys.current)).toBe(false);
  expect(readFigureProgress(keys)?.pending['a-1'].marks).toEqual({ 'a-1-1': 1 });
  expect((await migrate()).saved).toBe(true);
  expect(readFigureProgress(keys)?.marks).toEqual({ 'a-1-0': 1 });

  stored.clear();
  const fresh = await updateFigureProgress(keys, emptyFigureProgress, current => ({
    ...current, marks: { 'a-1-1': 1 }, known: { 'a-1-2': 1 },
  }));
  expect(fresh.saved).toBe(true);
  expect(readFigureProgress(keys)).toEqual({
    marks: { 'a-1-1': 1 }, known: { 'a-1-2': 1 }, pending: {},
    // each changed label is stamped, so an account's devices merge to the latest rating
    at: { 'a-1-1': expect.any(Number), 'a-1-2': expect.any(Number) },
  });
});
