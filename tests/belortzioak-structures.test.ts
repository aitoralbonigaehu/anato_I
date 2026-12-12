import { describe, expect, test } from 'vitest';
import { BEL_ITEMS } from '@/content/belortzioak';
import links from '@/content/belortzioak-links.json';
import { buildStructures, figureLinks, figureRelations, neighbours, notesPattern, structKey, type BelLinks } from '@/lib/belortzioak-structures';
import { evaluateBelLocation } from '@/components/shell/Belortzioak';

/** Belortzioak by structure ("Egituraka"): one entry per structure, each with every figure that names it. */
const S = buildStructures(BEL_ITEMS);
const byKey = new Map(S.map((s) => [s.key, s]));
const data: Record<string, BelLinks> = links;

describe('Belortzioak by structure', () => {
  test('every figure item belongs to exactly one structure', () => {
    const plain = BEL_ITEMS.filter((x) => x.plate.system !== 'fusio');
    const copies = S.flatMap((s) => s.copies.map((c) => c.item.key));
    expect(new Set(copies).size).toBe(copies.length);
    expect(copies.length).toBe(plain.length);
  });

  test('repeated structures come first, and the two spellings of a double r are one structure', () => {
    const counts = S.map((s) => s.copies.length);
    expect([...counts].sort((a, b) => b - a)).toEqual(counts);
    expect(structKey('Trenkada urorrektala')).toBe(structKey('Trenkada urorektala'));
    expect(S.filter((s) => s.copies.length > 1).length).toBeGreaterThan(60);
  });

  test('tapping where a copy points counts as finding it (the practice can always be answered)', () => {
    for (const s of S)
      for (const c of s.copies) expect(evaluateBelLocation(c.plate, c.item, c.item.targets[0]).right, `${s.name} in ${c.plate.id}`).toBe(true);
  });

  test('neighbours are other structures of the same figure, never itself', () => {
    for (const s of S)
      for (const c of s.copies) {
        for (const o of c.near) {
          expect(c.plate.items).toContain(o);
          expect(structKey(o.name)).not.toBe(s.key);
        }
      }
    for (const s of S) expect(neighbours(s).every((n) => n.key !== s.key)).toBe(true);
  });

  test('the notes pattern finds a declined name', () => {
    expect(new RegExp(notesPattern('kloaka')).test('atzeko hestea kloakaraino iristen da')).toBe(true);
    expect(new RegExp(notesPattern('eskuineko zain kardinal komuna')).test('eskumako zain kardinal komunak')).toBe(true);
    expect(new RegExp(notesPattern('4 faringe arkua')).test('laugarren faringe arkuan')).toBe(true);
  });

  test('atlas references and legend peers have independent, verifiable sources', () => {
    const mesoderm = byKey.get(structKey('Mesodermo paraxiala'))!;
    const { atlas, groups } = figureRelations(mesoderm, byKey, data[mesoderm.key]);
    expect(atlas.get(structKey('Somitak'))).toBe('Somitak');
    expect(groups.get('Mesodermoa')?.has(structKey('Tarteko mesodermoa'))).toBe(true);
    expect(atlas.has(structKey('Tarteko mesodermoa'))).toBe(false);
    for (const s of S) {
      const info = figureLinks(s, data[s.key]);
      const result = figureRelations(s, byKey, info);
      for (const [k, label] of result.atlas) {
        expect(k).not.toBe(s.key);
        expect(info?.atlas?.related).toContain(label);
        expect(byKey.has(k)).toBe(true);
      }
      for (const [group, peers] of result.groups) {
        for (const k of peers.keys()) {
          expect(k).not.toBe(s.key);
          expect(s.copies.some(({ plate, item }) => item.group === group && plate.items.some((p) => p.group === group && structKey(p.name) === k))).toBe(true);
        }
      }
    }
  });

  test('homonyms from the wrong system cannot provide atlas links or simulator stages', () => {
    for (const name of ['Pedikulua', 'Istmoa', 'Erraboila']) {
      const s = byKey.get(structKey(name))!;
      const info = figureLinks(s, data[s.key])!;
      expect(info.atlas).toBeUndefined();
      expect(info.stage).toBeUndefined();
      expect(info.notes.length).toBeGreaterThan(0);
      if (name !== 'Pedikulua') expect(info.topics).toEqual([19]);
    }
  });
});
