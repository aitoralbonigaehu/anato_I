'use client';

import { useSyncExternalStore } from 'react';

/** How well each slide is known (Ez dakit / Zalantza / Badakit), per topic, kept in this browser. */
export type Grade = 'ez' | 'zalantza' | 'bai';

const listeners = new Set<() => void>();
const keyOf = (week: number) => `enbrioatlas:apunteak-${week}`;

function read(week: number): string {
  try {
    return localStorage.getItem(keyOf(week)) ?? '{}';
  } catch {
    return '{}';
  }
}

function parse(raw: string): Record<string, Grade> {
  try {
    const v: unknown = JSON.parse(raw);
    if (!v || typeof v !== 'object') return {};
    return Object.fromEntries(Object.entries(v).filter(([, g]) => g === 'ez' || g === 'zalantza' || g === 'bai')) as Record<string, Grade>;
  } catch {
    return {};
  }
}

export function useGrades(week: number): Record<string, Grade> {
  const raw = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      window.addEventListener('storage', cb);
      return () => {
        listeners.delete(cb);
        window.removeEventListener('storage', cb);
      };
    },
    () => read(week),
    () => '{}',
  );
  return parse(raw);
}

export const gradeOf = (grades: Record<string, Grade>, id: string): Grade | null => grades[id] ?? null;

export function setGrade(week: number, slideId: string, grade: Grade | null) {
  const all = parse(read(week));
  if (grade) all[slideId] = grade;
  else delete all[slideId];
  try {
    localStorage.setItem(keyOf(week), JSON.stringify(all));
  } catch {
    /* private mode: the mark just does not stay */
  }
  listeners.forEach((f) => f());
}

/* ——— «Aurten emandakoa» (default) or «Osoa»: whether the blue notes (not mentioned this year) unfold. ——— */
const FULL_KEY = 'enbrioatlas:apunteak-osoa';
const fullListeners = new Set<() => void>();
const readFull = () => {
  try {
    return localStorage.getItem(FULL_KEY) === '1';
  } catch {
    return false;
  }
};

export function useFullNotes(): boolean {
  return useSyncExternalStore(
    (cb) => {
      fullListeners.add(cb);
      return () => fullListeners.delete(cb);
    },
    readFull,
    () => false,
  );
}

export function setFullNotes(full: boolean) {
  try {
    if (full) localStorage.setItem(FULL_KEY, '1');
    else localStorage.removeItem(FULL_KEY);
  } catch {
    /* private mode */
  }
  fullListeners.forEach((f) => f());
}

/* ——— Reading layout: «Fokua» hides the top bar; the index rail can fold away. Both remembered. ——— */
const prefListeners = new Set<() => void>();
const readPref = (key: string) => {
  try {
    return localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
};

function usePref(key: string): boolean {
  return useSyncExternalStore(
    (cb) => {
      prefListeners.add(cb);
      return () => prefListeners.delete(cb);
    },
    () => readPref(key),
    () => false,
  );
}

function setPref(key: string, on: boolean) {
  try {
    if (on) localStorage.setItem(key, '1');
    else localStorage.removeItem(key);
  } catch {
    /* private mode */
  }
  prefListeners.forEach((f) => f());
}

const FOCUS_KEY = 'enbrioatlas:apunteak-fokua';
const FOLD_KEY = 'enbrioatlas:apunteak-aurkibidea-tolestuta';
const READING_KEY = 'enbrioatlas:apunteak-irakurketa';
export const useReadingMode = () => usePref(READING_KEY);
export const setReadingMode = (on: boolean) => setPref(READING_KEY, on);
export const useFocusMode = () => usePref(FOCUS_KEY);
export const setFocusMode = (on: boolean) => setPref(FOCUS_KEY, on);
export const useRailFolded = () => usePref(FOLD_KEY);
export const setRailFolded = (on: boolean) => setPref(FOLD_KEY, on);

/** The grades of several topics at once (the topic picker shows how far each one is known). */
export function useGradesOf(weeks: readonly number[]): Record<number, Record<string, Grade>> {
  const raw = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      window.addEventListener('storage', cb);
      return () => {
        listeners.delete(cb);
        window.removeEventListener('storage', cb);
      };
    },
    () => weeks.map(read).join('\u0000'),
    () => weeks.map(() => '{}').join('\u0000'),
  );
  const parts = raw.split('\u0000');
  return Object.fromEntries(weeks.map((w, i) => [w, parse(parts[i] ?? '{}')]));
}
