/**
 * "Gerorako": images the student puts aside to review later (ids as in lib/image-priority.ts: `pdf:<figure>` or
 * `bel:<plate>`). Stored as `{ on, t }` per image so that removing one also reaches the account's other devices
 * (merge in lib/image-progress-sync.ts). Pages listen to LATER_EVENT (this tab) and 'storage' (other tabs, sync).
 */
import { LATER_KEY } from '@/lib/image-progress-sync';
import { studyKey } from '@/lib/study/storage-scope';

export const LATER_EVENT = 'enbrioatlas:gerorako';
type Later = Record<string, { on: boolean; t: number }>;

function read(): Later {
  try {
    const v: unknown = JSON.parse(window.localStorage.getItem(studyKey(LATER_KEY)) ?? '{}');
    return v && typeof v === 'object' && !Array.isArray(v) ? (v as Later) : {};
  } catch {
    return {};
  }
}

/** The images put aside, the latest first. */
export function readLater(): string[] {
  return Object.entries(read())
    .filter(([, v]) => v?.on)
    .sort((a, b) => b[1].t - a[1].t)
    .map(([id]) => id);
}

export function setLater(id: string, on: boolean) {
  const next = { ...read(), [id]: { on, t: Date.now() } };
  try {
    window.localStorage.setItem(studyKey(LATER_KEY), JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(LATER_EVENT));
}
