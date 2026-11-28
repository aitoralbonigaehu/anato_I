import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import index from '@/content/course-figures-index.json';
import links from '@/content/belortzioak-links.json';

/**
 * content/course-figures-index.json (scripts/course-figures-index.py) feeds the "Irudi nagusiak" deck: the
 * course PDFs' figures, the drawings printed more than once, and the structures each one names.
 */
const figs = index.figures as { id: string; page: string; crop: number[]; copies: string[]; names: { n: string; k?: string; id?: string }[] }[];
const ids = new Set(figs.map((f) => f.id));

test('every figure is a page on disk, cropped inside it', () => {
  for (const f of figs) {
    expect(existsSync(join(__dirname, '..', 'public', 'irudiak-pdf', `${f.page}.jpg`)), f.page).toBe(true);
    const [l, t, r, b] = f.crop;
    expect(0 <= l && l < r && r <= 1 && 0 <= t && t < b && b <= 1, f.id).toBe(true);
  }
});

test('copies are mutual and never on the same page', () => {
  for (const f of figs)
    for (const c of f.copies) {
      expect(ids.has(c), c).toBe(true);
      const o = figs.find((x) => x.id === c)!;
      expect(o.copies).toContain(f.id);
      expect(o.page).not.toBe(f.page);
    }
  // the head-and-neck figures of this year's notes are printed again from the earlier documents
  expect(figs.filter((f) => f.copies.length).length).toBeGreaterThan(20);
});

test('names link to a Belortzioak structure or an atlas structure', () => {
  const meta = JSON.parse(readFileSync(join(__dirname, '..', 'content', 'registry-meta.json'), 'utf8')) as { structures: { id: string }[] };
  const atlas = new Set(meta.structures.map((s) => s.id));
  for (const f of figs)
    for (const n of f.names) {
      if (n.k) expect(n.k in links, n.k).toBe(true);
      else expect(atlas.has(n.id!), `${f.id} ${n.n}`).toBe(true);
    }
});
