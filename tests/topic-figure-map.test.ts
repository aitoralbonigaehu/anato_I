import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { buildTopicFigureMap, MAP_WEEKS, type MapTopic } from '@/lib/topic-figure-map-build';
import figs from '@/content/course-figures-index.json';
import { BEL_PLATES } from '@/content/belortzioak';

/**
 * content/topic-figure-map.json (each notes section of topics 15+ with its theory, structures and figures) is
 * regenerated here: when it is stale, the test writes it and fails once.
 */
const file = join(__dirname, '..', 'content', 'topic-figure-map.json');

test('topic-figure-map.json matches the notes, the figures and the registry', () => {
  const fresh = `${JSON.stringify(buildTopicFigureMap())}\n`;
  let old = '';
  try {
    old = readFileSync(file, 'utf8');
  } catch {}
  if (old !== fresh) writeFileSync(file, fresh);
  expect(old === fresh, 'content/topic-figure-map.json was stale and has been regenerated: re-run the test').toBe(true);
}, 240_000);

test('every topic has sections with theory, and most sections have figures', () => {
  const map = JSON.parse(readFileSync(file, 'utf8')) as Record<string, MapTopic>;
  const figIds = new Set(figs.figures.map((f) => f.id));
  const plates = new Map(BEL_PLATES.map((p) => [p.id, p]));
  for (const wk of MAP_WEEKS) {
    const t = map[wk];
    expect(t, String(wk)).toBeTruthy();
    expect(t.sections.length).toBeGreaterThan(3);
    for (const s of t.sections) {
      expect(s.theory.length, `${wk} ${s.n}`).toBeGreaterThan(0);
      for (const id of s.pdf) expect(figIds.has(id), id).toBe(true);
      for (const b of s.bel) expect(plates.get(b.plate)?.items.some((i) => i.key === b.item), b.item).toBe(true);
      for (const e of s.ents) expect(t.entities[e.e], `${wk} ${s.n}`).toBeTruthy();
    }
    const withFigs = t.sections.filter((s) => s.pdf.length + s.bel.length > 0).length;
    expect(withFigs, `topic ${wk}: every section shows figures (its own, else a neighbour's)`).toBe(t.sections.length);
  }
});
