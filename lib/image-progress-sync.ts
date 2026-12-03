/**
 * Image study progress in the account's synced document (lib/account/snapshot.ts): the stores' keys and how two
 * devices' copies merge. Pure functions (no window), so they are tested in tests/image-progress-sync.test.ts.
 *  - PDF tab ratings per label (lib/course-figure-progress.ts): the latest rating per label wins (`at`);
 *  - "Irudiak lehentasunez" answers per figure, the figure deck's scores, Irudi-eskema answers per structure;
 *  - "Gerorako": images put aside to review later.
 */
import { COURSE_FIGURE_PROGRESS_KEY } from '@/lib/course-figure-progress';

export const PDF_SCORE_KEY = 'enbrioatlas:irudiak:lehentasunak';
export const DECK_SCORE_KEY = 'enbrioatlas:irudiak:nagusiak';
export const LATER_KEY = 'enbrioatlas:irudiak:gerorako';
export const eskemaKey = (week: number) => `enbrioatlas:irudi-eskema:${week}`;
/** Irudi-eskema weeks (topic-figure-map.json keys; a few spare, absent keys are skipped). */
export const ESKEMA_WEEKS = Array.from({ length: 16 }, (_, i) => 15 + i);

export const IMAGE_SYNC_KEYS = [COURSE_FIGURE_PROGRESS_KEY, PDF_SCORE_KEY, DECK_SCORE_KEY, LATER_KEY, ...ESKEMA_WEEKS.map(eskemaKey)];

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => !!v && typeof v === 'object' && !Array.isArray(v);
const num = (v: unknown, k: string) => (isObj(v) && typeof v[k] === 'number' ? (v[k] as number) : 0);

/** Per entry of a record: both sides' entry, the chosen one wins. */
function byEntry(a: unknown, b: unknown, pick: (x: unknown, y: unknown) => unknown): unknown {
  if (!isObj(a)) return isObj(b) ? b : a;
  if (!isObj(b)) return a;
  const out: Obj = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) out[k] = !(k in a) ? b[k] : !(k in b) ? a[k] : pick(a[k], b[k]);
  return out;
}

/** PDF tab ratings: per label, the copy rated last wins (no time on either: red beats orange beats known). */
export function mergeFigureProgress(a: unknown, b: unknown): unknown {
  if (!isObj(a)) return isObj(b) ? b : a;
  if (!isObj(b)) return a;
  const side = (s: Obj) => ({
    marks: (isObj(s.marks) ? s.marks : {}) as Obj,
    known: (isObj(s.known) ? s.known : {}) as Obj,
    pending: (isObj(s.pending) ? s.pending : {}) as Obj,
    at: (isObj(s.at) ? s.at : {}) as Obj,
  });
  const x = side(a);
  const y = side(b);
  const marks: Obj = {};
  const known: Obj = {};
  const at: Obj = {};
  const ids = new Set([...Object.keys(x.marks), ...Object.keys(y.marks), ...Object.keys(x.known), ...Object.keys(y.known), ...Object.keys(x.at), ...Object.keys(y.at)]);
  for (const id of ids) {
    const tx = num(x.at, id);
    const ty = num(y.at, id);
    if (tx !== ty) {
      const w = tx > ty ? x : y;
      if (w.marks[id] !== undefined) marks[id] = w.marks[id];
      if (w.known[id] !== undefined && w.marks[id] === undefined) known[id] = w.known[id];
    } else {
      const m = [x.marks[id], y.marks[id]].filter((v): v is number => v === 1 || v === 2);
      if (m.length) marks[id] = Math.min(...m);
      else if (x.known[id] !== undefined || y.known[id] !== undefined) known[id] = 1;
    }
    if (Math.max(tx, ty)) at[id] = Math.max(tx, ty);
  }
  return { marks, known, pending: { ...y.pending, ...x.pending }, at };
}

/** A figure's last answer in "Irudiak lehentasunez": the later one (`t`), else the one answered more often. */
export const mergePdfScore = (a: unknown, b: unknown) =>
  byEntry(a, b, (x, y) => (num(y, 't') > num(x, 't') || (num(y, 't') === num(x, 't') && num(y, 'n') > num(x, 'n')) ? y : x));

/** The figure deck's tally: the copy answered more often. */
export const mergeDeckScore = (a: unknown, b: unknown) => byEntry(a, b, (x, y) => (num(y, 'n') > num(x, 'n') ? y : x));

/** Irudi-eskema answers ('ok' | 'miss' per structure): this device's answer, the other fills the rest. */
export const mergeEskema = (a: unknown, b: unknown) => byEntry(a, b, (x) => x);

/** "Gerorako": `{ on, t }` per image, removals kept as `on: false`, so the later choice wins on every device. */
export const mergeLater = (a: unknown, b: unknown) => byEntry(a, b, (x, y) => (num(y, 't') > num(x, 't') ? y : x));

export const IMAGE_MERGE: Record<string, (local: unknown, remote: unknown) => unknown> = {
  [COURSE_FIGURE_PROGRESS_KEY]: mergeFigureProgress,
  [PDF_SCORE_KEY]: mergePdfScore,
  [DECK_SCORE_KEY]: mergeDeckScore,
  [LATER_KEY]: mergeLater,
  ...Object.fromEntries(ESKEMA_WEEKS.map((w) => [eskemaKey(w), mergeEskema])),
};
