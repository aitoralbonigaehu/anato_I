import { useSyncExternalStore } from 'react';
import { studyKey } from './storage-scope';

/** Red / orange marks on Eratorriak scheme cells ("Eskemak"): click = red, again = orange, again = none. */
export const GRID_MARKS_KEY = 'enbrioatlas:grid-marks';

export type GridMarkState = 'red' | 'orange' | null;
export type GridMark = Readonly<{ state: GridMarkState; updatedAt: number }>;
type GridMarks = Readonly<Record<string, GridMark>>;

/**
 * A cell's mark key: topic, scheme, column and the cell's own wording, so the mark stays on the same cell in
 * both "Aurten emandakoa" and "Osoa" (row numbers differ between them).
 */
export const gridMarkKey = (week: number, scheme: string, col: number, text: string) => `${week}/${scheme}/${col}/${text.trim()}`;

/** A tree box's mark key (Eratorriak trees): the same structure in the same tree keeps one mark. */
export const treeMarkKey = (week: number, tree: string, node: { id?: string; label?: string }) =>
  `zuhaitza/${week}/${tree}/${node.id ?? node.label ?? ''}`;

function parseGridMarks(raw: unknown): Record<string, GridMark> {
  const marks: Record<string, GridMark> = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return marks;
  for (const [key, value] of Object.entries(raw)) {
    if (!key || !value || typeof value !== 'object') continue;
    const { state, updatedAt } = value as Partial<GridMark>;
    if ((state !== 'red' && state !== 'orange' && state !== null) ||
        typeof updatedAt !== 'number' || !Number.isSafeInteger(updatedAt) || updatedAt < 0) continue;
    marks[key] = { state, updatedAt };
  }
  return marks;
}

const priority = (state: GridMarkState) => (state === null ? 2 : state === 'orange' ? 1 : 0);

/** Cloud merge: per cell, the latest change wins (a cleared mark is kept so an old copy cannot bring it back). */
export function mergeGridMarks(local: unknown, remote: unknown): GridMarks {
  const merged = parseGridMarks(local);
  for (const [key, mark] of Object.entries(parseGridMarks(remote))) {
    const mine = merged[key];
    if (!mine || mark.updatedAt > mine.updatedAt || (mark.updatedAt === mine.updatedAt && priority(mark.state) > priority(mine.state))) {
      merged[key] = mark;
    }
  }
  return merged;
}

const EMPTY: GridMarks = {};
let cachedKey: string | undefined;
let cachedRaw: string | null | undefined;
let cachedMarks = EMPTY;
const listeners = new Set<() => void>();

function readMarks(refresh = false): GridMarks {
  const key = studyKey(GRID_MARKS_KEY);
  if (key !== cachedKey) {
    cachedKey = key;
    cachedRaw = undefined;
    cachedMarks = EMPTY;
  }
  if (refresh || cachedRaw === undefined) {
    let raw: string | null;
    try {
      raw = window.localStorage.getItem(key);
    } catch {
      return cachedMarks;
    }
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      try {
        cachedMarks = raw === null ? EMPTY : parseGridMarks(JSON.parse(raw));
      } catch {
        cachedMarks = EMPTY;
      }
    }
  }
  return cachedMarks;
}

const notify = () => listeners.forEach((listener) => listener());

const storageChanged = (event: StorageEvent) => {
  if (event.key !== null && event.key !== studyKey(GRID_MARKS_KEY)) return;
  readMarks(true);
  notify();
};

function subscribe(listener: () => void) {
  if (!listeners.size) {
    window.addEventListener('storage', storageChanged);
    readMarks(true);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) window.removeEventListener('storage', storageChanged);
  };
}

export const useGridMarks = () => useSyncExternalStore(subscribe, readMarks, () => EMPTY);

/** None → red → orange → none. */
export function cycleGridMark(key: string): GridMarkState {
  const marks = readMarks(true);
  const previous = marks[key];
  const state: GridMarkState = previous?.state === 'red' ? 'orange' : previous?.state === 'orange' ? null : 'red';
  const updatedAt = Math.max(Date.now(), (previous?.updatedAt ?? -1) + 1);
  cachedMarks = { ...marks, [key]: { state, updatedAt } };
  try {
    const raw = JSON.stringify(cachedMarks);
    window.localStorage.setItem(studyKey(GRID_MARKS_KEY), raw);
    cachedRaw = raw;
  } catch {
    // Keep the current page's marks when storage is unavailable.
  }
  notify();
  return state;
}
