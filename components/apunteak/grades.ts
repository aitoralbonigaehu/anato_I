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
