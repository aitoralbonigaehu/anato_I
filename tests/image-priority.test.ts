import { expect, test } from 'vitest';
import { buildImagePriority } from '@/lib/image-priority';
import figs from '@/content/course-figures-index.json';
import { BEL_PLATES } from '@/content/belortzioak';

/** The one list of topic 15+ images (components/shell/ImagePriority.tsx), highest priority first. */
test('every topic 15+ image once, both kinds and every topic near the top', () => {
  const list = buildImagePriority();
  expect(new Set(list.map((x) => x.id)).size).toBe(list.length);
  const figIds = new Set(figs.figures.map((f) => f.id));
  const plates = new Set(BEL_PLATES.map((p) => p.id));
  for (const x of list) expect(x.kind === 'pdf' ? figIds.has(x.ref) : plates.has(x.ref), x.id).toBe(true);
  // the PDF images are the selection's, all of them
  expect(list.filter((x) => x.kind === 'pdf').map((x) => x.ref).sort()).toEqual([...figIds].filter((id) => id.startsWith('hautaketa-15-')).sort());
  expect(list.filter((x) => x.kind === 'bel').length).toBeGreaterThan(10);
  // tiers in order
  expect(list.map((x) => x.tier)).toEqual([...list.map((x) => x.tier)].sort((a, b) => a - b));
  const top = list.filter((x) => x.tier === 1);
  expect(top.some((x) => x.kind === 'pdf') && top.some((x) => x.kind === 'bel')).toBe(true);
  // the first two tiers cover every topic from 15 on
  const near = new Set(list.filter((x) => x.tier <= 2).flatMap((x) => x.topics));
  for (const t of [15, 16, 17, 18, 19, 20, 21, 22]) expect(near.has(t), `topic ${t}`).toBe(true);
  // a drawing printed more than once ranks above the median
  const rep = list.findIndex((x) => x.why.some((w) => /aldiz inprimatua/.test(w)));
  expect(rep).toBeLessThan(list.length / 2);
});
