import { groupLabels, revisedLabelPages, type LabelLine as Line } from './figure-label-groups';
import { studyKey } from './study/storage-scope';

export type Mark = 1 | 2;
export type Marks = Record<string, Mark>;
export type Known = Record<string, 1>;

interface PendingPage {
  marks: Marks;
  known: Known;
  grouping: 1 | 2;
}

export interface FigureProgress {
  marks: Marks;
  known: Known;
  pending: Record<string, PendingPage>;
  /** When each label's rating last changed (ms), so an account's devices merge to the latest rating
   * (lib/account/snapshot.ts): a "Badakit" on one device beats an older red on another. */
  at?: Record<string, number>;
}

const isTimes = (value: unknown): value is Record<string, number> =>
  isRecord(value) && Object.values(value).every(t => typeof t === 'number');

/** Stamp the labels whose rating changed between two versions. */
function stamped(before: FigureProgress, after: FigureProgress, now: number): FigureProgress {
  const ids = new Set([...Object.keys(before.marks), ...Object.keys(after.marks), ...Object.keys(before.known), ...Object.keys(after.known)]);
  let at: Record<string, number> | undefined;
  for (const id of ids)
    // a page moved out of `pending` (old box numbers) is not a new rating: it keeps no time, so any rated copy wins
    if (!Object.hasOwn(before.pending, id.slice(0, id.lastIndexOf('-'))) && (before.marks[id] !== after.marks[id] || before.known[id] !== after.known[id])) (at ??= { ...after.at })[id] = now;
  return at ? { ...after, at } : after;
}

export const COURSE_FIGURE_PROGRESS_KEY = 'irudiak-pdf-progress-v3';
const legacyMarksKey = 'irudiak-pdf-marks-v1';
const legacyKnownKey = 'irudiak-pdf-known-v1';
const legacyGroupingKey = 'irudiak-pdf-marks-grouping';

export const emptyFigureProgress: FigureProgress = { marks: {}, known: {}, pending: {} };

export function figureProgressKeys() {
  return {
    current: studyKey(COURSE_FIGURE_PROGRESS_KEY),
    marks: studyKey(legacyMarksKey),
    known: studyKey(legacyKnownKey),
    grouping: studyKey(legacyGroupingKey),
  };
}

type ProgressKeys = ReturnType<typeof figureProgressKeys>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function isMarks(value: unknown): value is Marks {
  return isRecord(value) && Object.values(value).every(mark => mark === 1 || mark === 2);
}

function isKnown(value: unknown): value is Known {
  return isRecord(value) && Object.values(value).every(mark => mark === 1);
}

function isPendingPage(value: unknown): value is PendingPage {
  return isRecord(value) && isMarks(value.marks) && isKnown(value.known) &&
    (value.grouping === 1 || value.grouping === 2);
}

function pageFor(key: string) {
  return /^([\w-]+)-\d+$/.exec(key)?.[1];
}

export function readFigureProgress(keys: ProgressKeys): FigureProgress | null {
  try {
    const saved = window.localStorage.getItem(keys.current);
    if (saved !== null) {
      const data: unknown = JSON.parse(saved);
      if (isRecord(data) && isMarks(data.marks) && isKnown(data.known) &&
        isRecord(data.pending) && Object.values(data.pending).every(isPendingPage)) {
        return { marks: data.marks, known: data.known, pending: data.pending as FigureProgress['pending'], ...(isTimes(data.at) ? { at: data.at } : {}) };
      }
      return null;
    }

    const marks: unknown = JSON.parse(window.localStorage.getItem(keys.marks) ?? '{}');
    const known: unknown = JSON.parse(window.localStorage.getItem(keys.known) ?? '{}');
    if (!isMarks(marks) || !isKnown(known)) return null;
    const grouping = window.localStorage.getItem(keys.grouping) === '2' ? 2 : 1;
    const pending = new Map<string, PendingPage>();
    const pendingFor = (page: string) => {
      const data = pending.get(page) ?? { marks: {}, known: {}, grouping };
      pending.set(page, data);
      return data;
    };
    for (const [key, mark] of Object.entries(marks)) {
      const page = pageFor(key);
      if (page && (grouping === 1 || revisedLabelPages.has(page))) {
        pendingFor(page).marks[key] = mark;
        delete marks[key];
      }
    }
    for (const [key, rating] of Object.entries(known)) {
      const page = pageFor(key);
      if (page && revisedLabelPages.has(page)) {
        pendingFor(page).known[key] = rating;
        delete known[key];
      }
    }
    return { marks, known, pending: Object.fromEntries(pending) };
  } catch {
    return null;
  }
}

/** Review prioritization needs page IDs, so it can include the ratings whose label indexes are still pending. */
export function readCourseFigureMarks(): Marks {
  const saved = readFigureProgress(figureProgressKeys());
  return saved ? Object.assign({}, ...Object.values(saved.pending).map(page => page.marks), saved.marks) : {};
}

/**
 * Serialize reads and writes across tabs where Web Locks is available. The version, pending input and both
 * types of ratings are written together, leaving the original legacy values intact.
 */
export async function updateFigureProgress(
  keys: ProgressKeys,
  fallback: FigureProgress,
  update: (progress: FigureProgress) => FigureProgress,
): Promise<{ value: FigureProgress; saved: boolean }> {
  const write = () => {
    if (keys.current !== figureProgressKeys().current) return { value: fallback, saved: false };
    const stored = readFigureProgress(keys);
    const current = stored ?? fallback;
    const updated = update(current);
    const next = updated === current ? current : stamped(current, updated, Date.now());
    if (!stored) return { value: next, saved: false };
    try {
      if (next !== current) window.localStorage.setItem(keys.current, JSON.stringify(next));
      return { value: next, saved: true };
    } catch {
      return { value: next, saved: false };
    }
  };
  const locks = window.navigator.locks;
  if (locks) {
    try {
      return await locks.request(keys.current, write);
    } catch {
      // Some embedded browsing contexts provide the API but reject requests.
    }
  }
  return write();
}

/** Reproduce the old boxes in their original order, recording their constituent OCR line indexes. */
function legacyGroups(lines: Line[]): number[][] {
  const remaining = lines.map((line, i) => ({ ...line, i })).sort((a, b) => a.y - b.y || a.x - b.x);
  const grouped: number[][] = [];
  while (remaining.length) {
    const first = remaining.shift()!;
    const parts = [first.i];
    let length = first.text.length;
    let last = first;
    for (let count = 1; count < 3 && length < 50; count++) {
      if (last.text.trim().split(/\s+/).length > 3) break;
      const index = remaining.findIndex(next => {
        const gap = next.y - (last.y + last.h);
        const height = Math.max(last.h, next.h);
        return gap >= 0 && gap <= height * 0.55 && Math.abs(next.x - last.x) <= 0.012 &&
          next.text.trim().split(/\s+/).length <= 3 && Math.abs(next.h - last.h) < height * 0.45;
      });
      if (index < 0) break;
      const next = remaining.splice(index, 1)[0];
      parts.push(next.i);
      length += 1 + next.text.length;
      last = next;
    }
    grouped.push(parts);
  }
  return grouped;
}

export function migrateFigurePage(progress: FigureProgress, page: string, lines: Line[]): FigureProgress {
  if (!Object.hasOwn(progress.pending, page) || lines.length === 0) return progress;
  const source = progress.pending[page];
  const previous = source.grouping === 2 || Object.keys(source.known).length > 0
    ? groupLabels(lines, 2).map(group => group.parts)
    : [];
  const old = source.grouping === 2 ? previous : legacyGroups(lines);
  const current = new Map<number, number>();
  groupLabels(lines).forEach((group, index) => group.parts.forEach(part => current.set(part, index)));
  const marks = { ...progress.marks };
  const known = { ...progress.known };
  for (const [key, rating] of Object.entries(source.marks)) {
    const index = Number(key.slice(page.length + 1));
    // A split carries the rating to both labels. If the labels merge, red takes precedence.
    for (const part of old[index] ?? []) {
      const next = current.get(part);
      if (next === undefined) continue;
      const id = `${page}-${next}`;
      marks[id] = marks[id] === 1 || rating === 1 ? 1 : 2;
      delete known[id];
    }
  }
  for (const key of Object.keys(source.known)) {
    const index = Number(key.slice(page.length + 1));
    for (const part of previous[index] ?? []) {
      const next = current.get(part);
      if (next === undefined) continue;
      const id = `${page}-${next}`;
      if (!marks[id]) known[id] = 1;
    }
  }
  const pending = { ...progress.pending };
  delete pending[page];
  return { marks, known, pending };
}
