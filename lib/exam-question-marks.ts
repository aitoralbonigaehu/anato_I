'use client';

import { useSyncExternalStore } from 'react';
import { studyKey } from './study/storage-scope';

const key = 'enbrioatlas:azterketa:galdera-markak:v1';
const changed = 'exam-question-marks';
type Snapshot = { marked: ReadonlySet<string>; temporary: boolean; ready: boolean };
const server: Snapshot = { marked: new Set(), temporary: false, ready: false };
let ownerKey = '';
let saved: string | undefined;
let current = server;

function parse(raw: string): Set<string> {
  try {
    const values: unknown = JSON.parse(raw);
    if (Array.isArray(values)) {
      return new Set(values.filter((id): id is string => typeof id === 'string' && id.length > 0));
    }
  } catch { /* Start with an empty list if the saved record is damaged. */ }
  return new Set();
}

function snapshot(): Snapshot {
  const scoped = studyKey(key);
  if (ownerKey !== scoped) {
    ownerKey = scoped;
    saved = undefined;
    current = server;
  }
  // Keep failed writes available when navigating between the topic and review.
  if (current.temporary) return current;
  try {
    const raw = window.localStorage.getItem(scoped) ?? '[]';
    if (raw !== saved) {
      saved = raw;
      current = { marked: parse(raw), temporary: false, ready: true };
    }
  } catch {
    current = { marked: current.marked, temporary: true, ready: true };
  }
  return current;
}

function subscribe(notify: () => void) {
  const storage = (event: StorageEvent) => {
    if (event.key === null || event.key === studyKey(key)) notify();
  };
  window.addEventListener('storage', storage);
  window.addEventListener(changed, notify);
  return () => {
    window.removeEventListener('storage', storage);
    window.removeEventListener(changed, notify);
  };
}

function toggle(id: string) {
  if (!id) return;
  // Refresh from storage first so a different tab's recent marks survive.
  const { marked, temporary } = snapshot();
  const next = new Set(marked);
  if (!next.delete(id)) next.add(id);
  const raw = JSON.stringify([...next]);
  // Never overwrite unreadable storage with the in-memory fallback.
  let localOnly = temporary;
  if (!temporary) {
    try {
      window.localStorage.setItem(ownerKey, raw);
      saved = raw;
    } catch { localOnly = true; }
  }
  current = { marked: next, temporary: localOnly, ready: true };
  window.dispatchEvent(new Event(changed));
}

export function useQuestionMarks() {
  const state = useSyncExternalStore(subscribe, snapshot, () => server);
  return { ...state, toggle };
}
