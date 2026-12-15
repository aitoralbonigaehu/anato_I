import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { BEL_PLATES } from '@/content/belortzioak';
import figs from '@/content/course-figures-index.json';
import { grade } from '@/lib/belortzioakCards';
import { buildQuickFigures } from '@/lib/quick-figures-build';
import { askedIn, belNames, belState, buildSession, isName, pdfState, PER_IMAGE, QUICK_BLOCKS, tally, type QImage, type QName, type QuickFigure } from '@/lib/quick-session';

/**
 * "Saio azkarra" (components/shell/QuickSession.tsx). content/quick-figures.json (the course figures with their
 * label boxes) is regenerated here: when it is stale, the test writes it and fails once.
 */
const root = join(__dirname, '..');
const file = join(root, 'content', 'quick-figures.json');

test('quick-figures.json matches the course figures and their label boxes', () => {
  const fresh = `${JSON.stringify(buildQuickFigures(root))}\n`;
  let old = '';
  try {
    old = readFileSync(file, 'utf8');
  } catch {}
  if (old !== fresh) writeFileSync(file, fresh);
  expect(old === fresh, 'content/quick-figures.json was stale and has been regenerated: re-run the test').toBe(true);
});

test('every part of the course has images, and every image belongs to one part', () => {
  const list = JSON.parse(readFileSync(file, 'utf8')) as QuickFigure[];
  const ids = new Set(figs.figures.map((f) => f.id));
  expect(new Set(list.map((f) => f.id)).size).toBe(list.length);
  for (const f of list) {
    expect(ids.has(f.id), f.id).toBe(true);
    expect(QUICK_BLOCKS.some((b) => b.id === f.block), f.id).toBe(true);
    // a box is inside its figure, and numbered once
    expect(new Set(f.boxes.map((b) => b.i)).size).toBe(f.boxes.length);
    for (const b of f.boxes) {
      expect(b.x + b.w / 2).toBeGreaterThanOrEqual(f.crop[0]);
      expect(b.x + b.w / 2).toBeLessThan(f.crop[2]);
    }
  }
  // most labels are names to ask
  const boxes = list.flatMap((f) => f.boxes);
  expect(boxes.filter((b) => isName(b.text)).length).toBeGreaterThan(0.9 * boxes.length);
  for (const b of QUICK_BLOCKS) {
    const pdf = list.filter((f) => f.block === b.id).length;
    const bel = BEL_PLATES.filter((p) => b.systems.includes(p.system as never)).length;
    expect(pdf, `${b.id}: course figures`).toBeGreaterThan(0);
    expect(pdf + bel, b.id).toBeGreaterThan(2);
  }
  // every Belortzioak figure is in one part
  for (const p of BEL_PLATES) expect(QUICK_BLOCKS.filter((b) => b.systems.includes(p.system as never)).length, p.id).toBe(1);
});

const names = (prefix: string, states: QName['state'][], t = 0): QName[] => states.map((state, i) => ({ key: `${prefix}-${i}`, state, t: t + i }));
const img = (id: string, kind: 'pdf' | 'bel', order: number, states: QName['state'][], t = 0): QImage => ({ id, kind, ref: id, block: 'x', order, names: names(id, states, t) });

test('a session asks what was missed first, then new names, then the oldest known', () => {
  const images = [
    img('new-a', 'pdf', 0, ['new', 'new', 'new']),
    img('known-old', 'pdf', 1, ['known', 'known'], 10),
    img('known-older', 'bel', 0, ['known', 'known'], 1),
    img('weak-1', 'pdf', 2, ['known', 'miss', 'new']),
    img('weak-2', 'bel', 1, ['half', 'miss', 'known', 'miss']),
  ];
  const stops = buildSession(images, { size: 100, mode: 'smart' });
  expect(stops.map((s) => s.image)).toEqual(['weak-1', 'weak-2', 'new-a', 'known-old', 'known-older']);
  // within an image: missed, then due, then new; what is known is left alone while there is something weak
  expect(stops[0].ask).toEqual(['weak-1-1', 'weak-1-2']);
  expect(stops[1].ask).toEqual(['weak-2-1', 'weak-2-3', 'weak-2-0']);
  expect(askedIn(stops)).toBe(2 + 3 + 3 + 2 + 2);

  // only the gaps
  const weak = buildSession(images, { size: 100, mode: 'weak' });
  expect(weak.map((s) => s.image)).toEqual(['weak-1', 'weak-2']);
  expect(weak[0].ask).toEqual(['weak-1-1']);

  // the size is kept, and an image never asks more than PER_IMAGE names
  expect(askedIn(buildSession(images, { size: 4, mode: 'smart' }))).toBe(4);
  const big = buildSession([img('big', 'pdf', 0, Array.from({ length: 30 }, () => 'new' as const))], { size: 100, mode: 'smart' });
  expect(big[0].ask.length).toBe(PER_IMAGE);
  // no name twice
  const all = stops.flatMap((s) => s.ask);
  expect(new Set(all).size).toBe(all.length);
});

test('course figures and Belortzioak figures alternate', () => {
  const images = [...[0, 1, 2].map((i) => img(`p${i}`, 'pdf', i, ['new'])), ...[0, 1, 2].map((i) => img(`b${i}`, 'bel', i, ['new']))];
  expect(buildSession(images, { size: 100, mode: 'smart' }).map((s) => s.image)).toEqual(['p0', 'b0', 'p1', 'b1', 'p2', 'b2']);
});

test('the states come from the stores the other pages write', () => {
  expect(pdfState(1, undefined)).toBe('miss');
  expect(pdfState(2, 1)).toBe('half');
  expect(pdfState(undefined, 1)).toBe('known');
  expect(pdfState(undefined, undefined)).toBe('new');
  const now = 1_000_000_000;
  const once = grade(undefined, true, now);
  const twice = grade(once, true, now);
  expect(belState(undefined, now)).toBe('new');
  // a miss comes back at once; a right answer waits for its review, then is due
  expect(belState(grade(twice, false, now), now)).toBe('miss');
  expect(belState(once, now)).toBe('known');
  expect(belState(once, once.due + 1)).toBe('miss');
  expect(belState(twice, now)).toBe('known');
  expect(belState(twice, twice.due + 1)).toBe('half');
  const t = tally([{ id: 'a', kind: 'bel', ref: 'a', block: 'x', order: 0, names: belNames(['k1', 'k2', 'k3'], { k1: twice, k2: grade(twice, false, now) }, now) }]);
  expect(t).toEqual({ weak: 1, fresh: 1, known: 1 });
});
