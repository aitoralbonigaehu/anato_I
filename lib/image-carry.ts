/**
 * From topic 15 on the course images are one selection (`hautaketa-15`, lib/course-doc-topics.ts). Most of its
 * drawings were already studied in the earlier PDFs of those topics, now out of the list, so what the student
 * answered there is carried to the same label or figure of the selection (content/course-figure-carry.json:
 * new id → the earlier ids of the same drawing). An answer given on the selection itself is never touched, and the
 * earlier ones are kept. Runs each time a page reads its progress, so it also covers what a sync brings later.
 */
import carryJson from '@/content/course-figure-carry.json';
import { figureProgressKeys, readFigureProgress, type FigureProgress } from '@/lib/course-figure-progress';
import { DECK_SCORE_KEY, LATER_KEY, PDF_SCORE_KEY } from '@/lib/image-progress-sync';
import { studyKey } from '@/lib/study/storage-scope';

const CARRY = carryJson as { labels: Record<string, string[]>; figures: Record<string, string[]> };

/** How many of the earlier PDFs' figures show the same drawing. */
export const earlierPrintings = (figure: string) => CARRY.figures[figure]?.length ?? 0;

/** Ratings per label: the latest earlier one, else the weakest (red, orange, known). Same object if nothing moves. */
export function carryLabels(p: FigureProgress): FigureProgress {
  const marks = { ...p.marks };
  const known = { ...p.known };
  const at = { ...p.at };
  let moved = false;
  for (const [id, from] of Object.entries(CARRY.labels)) {
    // rated here, or its rating taken off here (a time without a rating)
    if (p.marks[id] || p.known[id] || p.at?.[id]) continue;
    const best = from
      .filter((o) => p.marks[o] || p.known[o])
      .sort((a, b) => (p.at?.[b] ?? 0) - (p.at?.[a] ?? 0) || (p.marks[a] ?? 3) - (p.marks[b] ?? 3))[0];
    if (!best) continue;
    if (p.marks[best]) marks[id] = p.marks[best];
    else known[id] = 1;
    if (p.at?.[best]) at[id] = p.at[best];
    moved = true;
  }
  return moved ? { ...p, marks, known, ...(Object.keys(at).length ? { at } : {}) } : p;
}

/** A store keyed by figure: a figure without an entry takes the earlier one that `better` puts first. */
function carryFigures(key: string, prefix: string, better: (a: Entry, b: Entry) => number) {
  const raw = window.localStorage.getItem(studyKey(key));
  if (!raw) return;
  const store = JSON.parse(raw) as Record<string, Entry>;
  if (!store || typeof store !== 'object' || Array.isArray(store)) return;
  let moved = false;
  for (const [id, from] of Object.entries(CARRY.figures)) {
    if (store[prefix + id]) continue;
    const best = from.map((o) => store[prefix + o]).filter(Boolean).sort(better)[0];
    if (best) (store[prefix + id] = best), (moved = true);
  }
  if (moved) window.localStorage.setItem(studyKey(key), JSON.stringify(store));
}
interface Entry { t?: number; n?: number }
const latest = (a: Entry, b: Entry) => (b.t ?? 0) - (a.t ?? 0) || (b.n ?? 0) - (a.n ?? 0);

/** Call before reading the image progress. */
export function carryImageProgress() {
  const steps = [
    () => {
      const keys = figureProgressKeys();
      const p = readFigureProgress(keys);
      const next = p && carryLabels(p);
      if (next && next !== p) window.localStorage.setItem(keys.current, JSON.stringify(next));
    },
    () => carryFigures(PDF_SCORE_KEY, '', latest),
    () => carryFigures(DECK_SCORE_KEY, '', latest),
    () => carryFigures(LATER_KEY, 'pdf:', latest),
  ];
  for (const step of steps)
    try {
      step();
    } catch {
      /* storage unavailable or unreadable: the pages read what there is */
    }
}
