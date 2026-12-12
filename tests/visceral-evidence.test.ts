import { describe, expect, it } from 'vitest';
import { A0, atriumModel } from '@/components/scenes/week10/atrium3d';
import { CN0, canalModel, septalOpening } from '@/components/scenes/week11/canal3d';
import { septumStage } from '@/components/scenes/week11/VentricleSeptum3D';
import { TP0, trunkModel } from '@/components/scenes/week12/trunk-model';
import { LS0, lymphModel } from '@/components/scenes/week13/Lymph3D';
import { CP0, cloacaModel } from '@/components/scenes/week14/cloaca-model';
import type { Item3 } from '@/lib/three-d/scene';

function extent(items: Item3[], key: string, axis: number) {
  const { pos } = items.find(it => it.key === key)!.mesh;
  const values = pos.filter((_, i) => i % 3 === axis);
  return [Math.min(...values), Math.max(...values)];
}

describe('visible tissue boundaries, topics 10–14', () => {
  it('carries the lower right valve into both leaflets, each next to its own opening', () => {
    const pose = (lowSplit: number) => atriumModel({ ...A0, valves: 1, holes: 1, rightTopGone: 1, lowSplit });
    const start = pose(0);
    const middle = pose(0.5);
    const end = pose(1);
    for (const [key, id, vein] of [
      ['ivc-valve', 'beheko-kabaren-balbula', 'beheko-kaba-zaina'],
      ['cs-valve', 'sinu-koronarioaren-balbula', 'sinu-koronarioa'],
    ]) {
      expect(start.items.find(it => it.key === key)?.id).toBe('eskuineko-zain-balbula');
      expect(end.items.find(it => it.key === key)?.id).toBe(id);
      expect(middle.pts[id][1]).toBeGreaterThan(end.pts[id][1]);
      expect(end.pts[id][1]).toBeGreaterThan(end.pts[vein][1]);
      expect(Math.abs(end.pts[id][0] - end.pts[vein][0])).toBeLessThan(0.12);
    }
    expect(end.items.some(it => it.key === 'rv-low')).toBe(false);
  });

  it('closes the gap along the muscular crest, never across an already closed foramen', () => {
    const states = [0.8, 0.845, 0.9].map(t => ({ ...CN0, flatten: 1, ...septumStage(t) }));
    for (const z of [-0.76, -0.42, -0.1, 0.12]) {
      const [a, b, c] = states.map(s => septalOpening(s, z));
      expect(a.margin).toBe(a.roof);
      expect(b.margin).toBeLessThan(a.margin);
      expect(b.margin).toBeGreaterThan(c.margin);
      expect(c.margin).toBeCloseTo(a.base, 6);
    }
    const models = states.map(s => canalModel(s, { phase: 0, show: 0 }));
    expect(models.map(m => m.items.some(it => it.key === 'foramen'))).toEqual([true, true, false]);
    expect(models.map(m => m.items.some(it => it.key === 'membranous'))).toEqual([false, true, true]);
  });

  it('withdraws each cervical root towards a joined vertebral artery on both sides', () => {
    const pose = (cervLoss: number) => trunkModel({ ...TP0, cerv: 1, anast: 1, cervLoss }).items;
    const start = pose(0), middle = pose(0.5), end = pose(1);
    for (const side of ['R', 'L']) {
      for (let i = 0; i < 6; i++) {
        const key = 'cerv' + i + side;
        const [back, front] = extent(start, key, 2);
        const [fixed, retreat] = extent(middle, key, 2);
        expect(Math.abs(fixed - back)).toBeLessThan(0.025);
        expect(retreat).toBeLessThan(front - 0.35);
        expect(end.some(it => it.key === key)).toBe(false);
      }
      expect(extent(end, 'vert' + side, 1)).toEqual([expect.closeTo(side === 'L' ? 0.08 : 0.36, 0), expect.closeTo(4.2, 0)]);
    }
  });

  it('keeps the same left venous angle while the second duct retracts and loses flow', () => {
    const pose = (keep: number) => lymphModel(0, { ...LS0, low: 1, ducts: 1, keep }, null);
    const a = pose(0), b = pose(0.42), c = pose(1);
    expect(b.lines.ductR.length).toBeLessThan(a.lines.ductR.length);
    expect(b.items.some(it => it.key === 'drop-ductR')).toBe(false);
    expect(c.lines.ductR).toBeUndefined();
    for (const model of [a, b, c]) {
      const last = model.lines.ductL.at(-1)!;
      model.pts['lotura-yugulosubklabikoa'].forEach((value, i) => expect(last[i]).toBeCloseTo(value, 6));
      const crossing = model.lines.ductL.find(p => p[1] > -1.2)!;
      expect(((crossing[0] - 0.04) / 0.42) ** 2 + ((crossing[2] + 1.02) / 0.21) ** 2).toBeLessThan(1);
    }
  });

  it('advances the septum to the cloacal membrane before the two sides change colour', () => {
    const models = [0.2, 0.5, 1].map(sept => cloacaModel({ ...CP0, sept }));
    const [early, mid, contact] = models.map(m => extent(m.items, 'septum', 1)[0]);
    expect(early).toBeGreaterThan(mid);
    expect(mid).toBeGreaterThan(contact);
    expect(contact).toBeCloseTo(extent(models[2].items, 'cloacalM', 1)[1], 6);
    expect(models[2].items.some(it => it.id === 'kloaka')).toBe(true);
    const split = cloacaModel({ ...CP0, sept: 1, split: 1 });
    expect(split.pts['hodi-anoerrektala'][2]).toBeLessThan(split.pts.perineoa[2]);
    expect(split.pts['sinu-urogenitala'][2]).toBeGreaterThan(split.pts.perineoa[2]);
  });

  it('opens only the anal membrane, with ectoderm still meeting endoderm at its margins', () => {
    const gaps = [0, 0.5, 0.9].map(open => {
      const { items } = cloacaModel({ ...CP0, sept: 1, split: 1, procto: 1, origins: 1, open });
      expect(extent(items, 'ugM', 2)[0]).toBeGreaterThan(0);
      if (open === 0) expect(extent(items, 'procto1', 1)[1]).toBeCloseTo(extent(items, 'analM-front', 1)[0], 6);
      return extent(items, 'analM-front', 2)[0] - extent(items, 'analM-back', 2)[1];
    });
    expect(gaps[0]).toBeCloseTo(0, 6);
    expect(gaps[1]).toBeGreaterThan(gaps[0]);
    expect(gaps[2]).toBeGreaterThan(gaps[1]);
    const { items } = cloacaModel({ ...CP0, sept: 1, split: 1, procto: 1, origins: 1, open: 1, bladder: 1 });
    expect(items.some(it => it.id === 'uzki-mintza')).toBe(false);
    expect(extent(items, 'procto1', 1)[1]).toBeCloseTo(extent(items, 'hodi-anoerrektala-lower', 1)[0], 6);
  });
});
