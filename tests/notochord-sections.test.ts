import { describe, expect, it } from 'vitest';
import { apply4, len, sub } from '@/lib/three-d/math';
import { B, NODE, PRE, notochordModel, notochordState } from '@/components/scenes/week3/notochord-model';
import { NB } from '@/components/scenes/week3/notochord-roll';

describe('the same notochord in A and B', () => {
  it('keeps the tracked cell cranial to the node and stops it at the line of section', () => {
    expect(notochordState(0.18).cross).toBe(0);
    expect(notochordState(0.36).cross).toBe(1);
    for (let k = 10; k <= 100; k++) {
      const s = notochordState(k / 100);
      for (const cell of s.column) {
        expect(cell.pos[0]).toBeGreaterThan(PRE);
        expect(cell.pos[0]).toBeLessThanOrEqual(NODE);
      }
    }
    const a = notochordModel(0.368);
    expect(a.pts['follow-cell'][0]).toBeCloseTo(B);
    expect(a.pts['first-cell'][0]).toBeLessThan(B);
    expect(a.pts['plaka-prekordala'][0]).toBeLessThan(a.pts['first-cell'][0]);
  });

  it('locates the temporary passage at the primitive pit and closes it fully', () => {
    expect(notochordModel(0.34).pts['hodi-neuroenterikoa']).toBeUndefined();
    const { pts } = notochordModel(0.46);
    expect(pts['canal-top'][0]).toBe(pts['hobitxo-primitiboa'][0]);
    expect(pts['canal-top'][1]).toBeGreaterThan(pts.ektodermoa[1]);
    expect(pts['canal-base'][1]).toBeLessThan(pts.endodermoa[1]);
    expect(notochordState(0.798).canal).toBe(0);
    expect(notochordModel(0.845).pts['hodi-neuroenterikoa']).toBeUndefined();
  });

  it('intercalates a flat row, proliferates, lifts a solid core, then closes the floor', () => {
    const row = notochordModel(0.59);
    const original = row.s.row.filter(c => c.scale > 0);
    expect(original).toHaveLength(6);
    expect(original.every(c => c.pos[1] === original[0].pos[1])).toBe(true);
    expect(row.s.gap).toBeGreaterThan(Math.abs(original[0].pos[0]));
    expect(row.items.find(i => i.key === 'b-solid')).toBeUndefined();
    const bend = notochordModel(0.653);
    expect(bend.s.row.filter(c => c.scale > 0)).toHaveLength(8);
    expect(bend.s.row[0].pos[1]).toBeGreaterThan(bend.s.row[6].pos[1]);
    const separate = notochordModel(NB.close);
    expect(separate.items.some(i => i.key === 'b-solid')).toBe(true);
    expect(separate.pts['rod-centre'][1]).toBeGreaterThan(separate.pts.endodermoa[1]);
    expect(separate.s.gap).toBeGreaterThan(0);
    const closed = notochordModel(0.795, true);
    expect(closed.s.gap).toBe(0);
    expect(len(sub(closed.pts['margin-left'], closed.pts['margin-right']))).toBe(0);
    expect(closed.items.find(i => i.key === 'b-ecto')?.mesh).toBe(row.items.find(i => i.key === 'b-ecto')?.mesh);
  });

  it('keeps the yellow nucleus on its cell in both views and when scrubbing backwards', () => {
    for (const t of [0.38, 0.565, 0.632, 0.675, 0.76, 0.875, 0.632, 0.38]) {
      const { b, pts, items } = notochordModel(t);
      const mark = items.find(it => it.key === (b > 0.5 ? 'b-follow' : 'a-follow'))!;
      const centre = apply4(mark.matrix!, [0, 0, 0]);
      for (let i = 0; i < 3; i++) expect(centre[i]).toBeCloseTo(pts['follow-cell'][i]);
    }
  });
});
