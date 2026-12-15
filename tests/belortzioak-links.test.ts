import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { buildBelLinks } from '@/lib/belortzioak-links-build';
import { BEL_ITEMS } from '@/content/belortzioak';
import { buildStructures, linkKeys } from '@/lib/belortzioak-structures';

/**
 * content/belortzioak-links.json (notes sentences, atlas entry and simulator stage of every structure the
 * Belortzioak figures name) is regenerated here: when it is stale, the test writes it and fails once.
 */
const file = join(__dirname, '..', 'content', 'belortzioak-links.json');

test('belortzioak-links.json matches the figures, the notes and the registry', () => {
  const fresh = `${JSON.stringify(buildBelLinks(), null, 1)}\n`;
  let old = '';
  try {
    old = readFileSync(file, 'utf8');
  } catch {}
  if (old !== fresh) writeFileSync(file, fresh);
  expect(old === fresh, 'content/belortzioak-links.json was stale and has been regenerated: re-run the test').toBe(true);
}, 180_000);

test('every structure of the figures has an entry, and most are in the notes', () => {
  const links = JSON.parse(readFileSync(file, 'utf8')) as Record<string, { notes: unknown[] }>;
  const keys = [...linkKeys(BEL_ITEMS).keys()];
  for (const k of keys) expect(links[k], k).toBeTruthy();
  const s = buildStructures(BEL_ITEMS);
  const found = s.filter((x) => links[x.key]?.notes.length).length;
  expect(found / s.length).toBeGreaterThan(0.65);
});
