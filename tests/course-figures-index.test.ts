import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import index from '@/content/course-figures-index.json';
import links from '@/content/belortzioak-links.json';
import { pageTopics } from '@/lib/course-doc-topics';
import { groupLabels, revisedLabelPages, type LabelLine } from '@/lib/figure-label-groups';

/**
 * content/course-figures-index.json (scripts/course-figures-index.py) feeds the "Irudi nagusiak" deck: the
 * course PDFs' figures, the drawings printed more than once, and the structures each one names.
 */
const figs = index.figures as { id: string; page: string; crop: number[]; copies: string[]; names: { n: string; k?: string; id?: string }[] }[];
const ids = new Set(figs.map((f) => f.id));

function ocrLines(page: string): LabelLine[] {
  const path = join(__dirname, '..', 'public', 'irudiak-pdf', `${page}.jpg.json`);
  return JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, '')).lines;
}

test('PDF figures group multiline anatomy names and separate neighboring arrows', () => {
  const firstPage = groupLabels(ocrLines('gernu-sistema-1'));
  const ductLabels = firstPage.filter(label => label.text === 'Hodi mesonefrikoa');
  expect(ductLabels).toHaveLength(3);
  expect(ductLabels.every(label => label.parts.length === 2)).toBe(true);

  const mesonephros = groupLabels(ocrLines('gernu-sistema-2')).map(label => label.text);
  expect(mesonephros).toEqual(expect.arrayContaining(['Atzeko z. kardinala', 'Hodi mesonefrikoa', 'Gandor genitala', 'Zeloma', 'Hestea']));
  expect(mesonephros.filter(name => name.includes('Hodi mesonefrikoa'))).toEqual(['Hodi mesonefrikoa', 'Hodi mesonefrikoa']);
  expect(mesonephros.filter(name => name.includes('Zeloma') || name.includes('Hestea'))).toEqual(['Zeloma', 'Hestea']);
  const genital = groupLabels(ocrLines('sistema-genitala-1')).map(label => label.text);
  expect(genital).toContain('Hodi mesonefrikoa (hodi deferentea)');
});

test('the exam selection keeps only printed labels, each inside a single figure', () => {
  const selection = index.figures.filter(f => f.page.startsWith('hautaketa-15-'));
  expect(selection).toHaveLength(59);
  expect(selection.reduce((count, f) => count + f.labels, 0)).toBe(494);
  expect(selection.find(f => f.id === 'hautaketa-15-1#0')?.labels).toBe(6);
  for (const page of new Set(selection.map(f => f.page))) {
    const lines = ocrLines(page);
    const boxes = groupLabels(lines);
    const pageFigures = selection.filter(f => f.page === page);
    for (const box of boxes) {
      const containing = pageFigures.filter(({ crop: [l, t, r, b] }) =>
        box.x >= l && box.y >= t && box.x + box.w <= r && box.y + box.h <= b);
      expect(containing, `${page} ${box.text}`).toHaveLength(1);
    }
    expect(pageFigures.reduce((total, f) => total + f.labels, 0)).toBe(boxes.length);
  }
  expect(groupLabels(ocrLines('hautaketa-15-12'))[26].text).toBe('Mesodermozko geruza');
  expect(groupLabels(ocrLines('hautaketa-15-14'))[14].text).toBe('Aurreko adarra');
});

test('only the declared pages need their version 2 indexes migrated', () => {
  const changed = new Set<string>();
  // every page on disk: the ones out of the list still hold ratings to carry over (lib/image-carry.ts)
  for (const file of readdirSync(join(__dirname, '..', 'public', 'irudiak-pdf'))) {
    if (!file.endsWith('.jpg.json')) continue;
    const page = file.slice(0, -'.jpg.json'.length);
    const lines = ocrLines(page);
    if (JSON.stringify(groupLabels(lines, 2)) !== JSON.stringify(groupLabels(lines))) changed.add(page);
  }
  expect(changed).toEqual(revisedLabelPages);
});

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
  expect(figs.some((f) => f.copies.length)).toBe(true);
});

test('from topic 15 on only the selection is in the list, and every page of it has its topics', () => {
  const earlier = /^(gernu-sistema|sistema-genitala|17|18|burua-lepoa|nerbio-sistema)/;
  expect(figs.filter((f) => earlier.test(f.page)).map((f) => f.id)).toEqual([]);
  const selection = new Set(figs.map((f) => f.page).filter((p) => p.startsWith('hautaketa-15-')));
  expect(selection.size).toBe(16);
  for (const p of selection) expect(pageTopics(p).length, p).toBeGreaterThan(0);
  expect(new Set(figs.flatMap((f) => pageTopics(f.page)))).toEqual(new Set([15, 16, 17, 18, 19, 20, 21, 22]));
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
