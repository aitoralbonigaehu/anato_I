'use client';

import { useSyncExternalStore } from 'react';

/**
 * Names the learner did not know in an Eskema "Probatu" (per topic, kept in this browser). Rows for
 * them carry a small mark while watching, until a later Probatu answers "Banekien".
 */
const listeners = new Set<() => void>();
const keyOf = (week: number) => `eskema-ahaztuak-${week}`;

function read(week: number): string {
  try {
    return localStorage.getItem(keyOf(week)) ?? '[]';
  } catch {
    return '[]';
  }
}

function parse(raw: string): string[] {
  try {
    const v: unknown = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function useWeakNames(week: number): ReadonlySet<string> {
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
    () => '[]',
  );
  return new Set(parse(raw));
}

/** Record an answer: not known → kept as weak; known → removed. */
export function markWeak(week: number, nodeId: string, weak: boolean) {
  const set = new Set(parse(read(week)));
  if (weak) set.add(nodeId);
  else set.delete(nodeId);
  try {
    localStorage.setItem(keyOf(week), JSON.stringify([...set]));
  } catch {}
  listeners.forEach((f) => f());
}
