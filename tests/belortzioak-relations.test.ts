import { describe, expect, it } from 'vitest';
import { BEL_ITEMS, BEL_MERGED_PLATES, BEL_PLATES, normalizeName } from '@/content/belortzioak';
import { nearOf } from '@/lib/belortzioak-structures';
import { buildRelations, otherDrawings, relationPool, retryRelations, visualClue } from '@/lib/belortzioak-relations';

const fixed = () => 0.3;

describe('Belortzioak · Loturak', () => {
  it('uses the original image and masks even when launched from a fusion or a system layer', () => {
    for (const plate of [...BEL_PLATES, ...BEL_MERGED_PLATES]) {
      const pool = relationPool('plate', plate, {});
      expect(pool.map((e) => e.item.key)).toEqual(plate.items.map((it) => it.key));
      for (const { plate: source, item } of pool) {
        expect(source.merge).toBeUndefined();
        expect(source.items).toContain(item);
        expect(item.area?.length).toBeGreaterThan(0);
      }
      const round = buildRelations(pool, {}, {}, fixed);
      expect(round.length).toBeGreaterThan(0);
      expect(round.length).toBeLessThanOrEqual(8);
      expect(new Set(round.map((q) => normalizeName(q.target.item.name))).size).toBe(round.length);
      for (const q of round) expect(pool).toContain(q.target);
    }
  });

  it('offers every structure, with a different near neighbour and only exact cross-plate matches', () => {
    for (const entry of BEL_ITEMS) {
      const { item, plate } = entry;
      const [q] = buildRelations([entry], {}, {}, fixed);
      expect(q, item.key).toBeDefined();
      expect(q.choices.filter((choice) => choice === item)).toHaveLength(1);
      expect(nearOf(plate, item, 3)).toContain(q.choices.find((choice) => choice !== item));
      expect(visualClue(q)).toBeTruthy();
      for (const ref of otherDrawings(entry)) {
        expect(ref.plate).not.toBe(plate);
        expect(normalizeName(ref.item.name)).toBe(normalizeName(item.name));
      }
      expect(Boolean(q.reference)).toBe(otherDrawings(entry).length > 0);
    }
    const round = buildRelations(BEL_ITEMS, {}, {}, fixed);
    expect(round).toHaveLength(8);
    expect(round.filter((q) => q.reference)).toHaveLength(4);
  });

  it('prioritises misses and red then orange flags, and reorders choices in a retry', () => {
    const plate = BEL_PLATES[0];
    expect(relationPool('marked', plate, {})).toEqual([]);
    expect(buildRelations([], {}, {})).toEqual([]);
    const [red, orange, miss] = plate.items;
    const marks = { [red.key]: 1, [orange.key]: 2 } as const;
    expect(relationPool('marked', plate, marks).map((e) => e.item)).toEqual([red, orange]);
    const round = buildRelations(BEL_ITEMS, marks, { [miss.key]: { last: 10, right: false } }, fixed);
    expect(round.slice(0, 3).map((q) => q.target.item)).toEqual([miss, red, orange]);
    const [retry] = retryRelations([round[0]], fixed);
    expect(retry.target).toBe(round[0].target);
    expect(retry.choices).toEqual([...round[0].choices].reverse());
  });
});
