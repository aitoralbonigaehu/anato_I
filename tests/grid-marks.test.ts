import { afterEach, expect, it, vi } from 'vitest';
import { mergeSnapshot } from '@/lib/account/snapshot';
import { cycleGridMark, GRID_MARKS_KEY, gridMarkKey, mergeGridMarks } from '@/lib/study/grid-marks';

afterEach(() => {
  vi.unstubAllGlobals();
});

it('cycles an Eratorriak scheme cell red → orange → none and saves it', () => {
  const storage = new Map<string, string>();
  vi.stubGlobal('window', {
    localStorage: { getItem: (k: string) => storage.get(k) ?? null, setItem: (k: string, v: string) => storage.set(k, v) },
  });
  const key = gridMarkKey(7, 'zeloma-lau-barrunbe', 1, 'Septum transversuma');
  expect([cycleGridMark(key), cycleGridMark(key), cycleGridMark(key), cycleGridMark(key)]).toEqual(['red', 'orange', null, 'red']);
  expect(JSON.parse(storage.get(GRID_MARKS_KEY)!)[key].state).toBe('red');
});

it('merges devices per cell, latest change wins, cleared marks stay cleared', () => {
  const local = { a: { state: null, updatedAt: 20 }, b: { state: 'red', updatedAt: 5 } };
  const remote = { a: { state: 'red', updatedAt: 10 }, b: { state: 'orange', updatedAt: 9 }, c: { state: 'orange', updatedAt: 1 }, bad: { state: 'blue', updatedAt: 1 } };
  expect(mergeGridMarks(local, remote)).toEqual({ a: { state: null, updatedAt: 20 }, b: { state: 'orange', updatedAt: 9 }, c: { state: 'orange', updatedAt: 1 } });
  expect(mergeSnapshot({ [GRID_MARKS_KEY]: local }, { [GRID_MARKS_KEY]: remote })[GRID_MARKS_KEY]).toEqual(mergeGridMarks(local, remote));
});
