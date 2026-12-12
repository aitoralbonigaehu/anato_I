import { describe, expect, it } from 'vitest';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { FirstArchBones17, SB1 } from '@/components/scenes/week17/Bones17';
import { bonesModel, type BonesOpts, type BonesPose } from '@/components/scenes/week17/bones-model';
import { PAL0, palateModel, shelfTip } from '@/components/scenes/week18/palate-model';
import { toothModel, TP0 } from '@/components/scenes/week18/tooth-model';
import type { Item3 } from '@/lib/three-d/scene';

function vertices(items: Item3[], key: string) {
  const { pos } = items.find(it => it.key === key)!.mesh;
  return Array.from({ length: pos.length / 3 }, (_, i) => ({
    x: pos[3 * i], y: pos[3 * i + 1], z: pos[3 * i + 2],
  }));
}

function cut(items: Item3[], key: string) {
  const points = vertices(items, key);
  const front = Math.max(...points.map(p => p.z));
  return points.filter(p => p.z === front);
}

describe('First arch, superior end of Meckel', () => {
  const spec = FirstArchBones17.spec as StageSpec<BonesPose, BonesOpts>;
  const at = (t: number) => bonesModel(poseAt(spec, t).pose).items;

  it('retains the dorsal condensation while the mandibular shaft regresses', () => {
    const before = at(SB1[2]);
    const after = at(SB1[3]);
    expect(before.some(it => it.key === 'meckel')).toBe(true);
    expect(after.some(it => it.key === 'meckel')).toBe(false);
    expect(vertices(after, 'meckel-upper')).toEqual(vertices(before, 'meckel-upper'));
    expect(after.some(it => it.id === 'baraila')).toBe(true);
  });

  it('reveals both ossicles in the same tympanic frame before the reading stop', () => {
    const initial = at(SB1[5]);
    const during = at(0.797);
    const finished = at(0.835);
    expect(initial.some(it => it.key === 'meckel-upper')).toBe(true);
    expect(during.some(it => it.key === 'meckel-upper')).toBe(true);
    expect(finished.some(it => it.id === 'meckel-kartilagoa')).toBe(false);
    expect(vertices(finished, 'tympanic')).toEqual(vertices(initial, 'tympanic'));
    for (const id of ['mailua', 'ingudea']) {
      expect(initial.some(it => it.id === id)).toBe(false);
      expect(during.some(it => it.id === id)).toBe(true);
      expect(finished.find(it => it.id === id)?.tissue).toBe('bone');
    }
    expect(poseAt(spec, 0.835).pose.ossicles).toBe(1);
  });
});

describe('Coronal palate, notes 4.1', () => {
  it('matches the traced free edge and clears the dorsum throughout elevation', () => {
    for (let i = 0; i <= 20; i++) {
      const swing = i / 20;
      const { items } = palateModel({ ...PAL0, swing, drop: swing });
      const tongue = cut(items, 'tongue');
      const shelves = cut(items, 'shelves-hard');
      const [x, y] = shelfTip(swing);
      for (const side of [-1, 1]) {
        expect(Math.min(...shelves.map(p => Math.hypot(p.x - side * x, p.y - y)))).toBeLessThan(1e-5);
      }
      // Any shelf point medial to a dorsal point must pass above it.
      const clearance = Math.min(...shelves.map(p => p.y - Math.max(...tongue
        .filter(q => Math.abs(q.x) >= Math.abs(p.x)).map(q => q.y))));
      expect(clearance, 'swing=' + swing).toBeGreaterThan(0.01);
    }
  });

  it('closes the midline anteriorly first and admits the septum only after fusion', () => {
    const shelves = { ...PAL0, swing: 1, drop: 1, sept: 0.55 };
    const mid = palateModel({ ...shelves, fuse: 0.6 }).items;
    expect(cut(mid, 'shelves-hard').some(p => Math.abs(p.x) < 0.002)).toBe(true);
    expect(vertices(mid, 'shelves-soft').every(p => Math.abs(p.x) > 0.19)).toBe(true);
    const gap = (sept: number) => {
      const { items } = palateModel({ ...shelves, fuse: 1, sept });
      return Math.min(...cut(items, 'septum').map(p => p.y))
        - Math.max(...cut(items, 'shelves-hard').filter(p => Math.abs(p.x) < 0.1).map(p => p.y));
    };
    expect(gap(0.55)).toBeGreaterThan(0.5);
    expect(gap(1)).toBeLessThanOrEqual(0);
    expect(gap(1)).toBeGreaterThan(-0.04);
  });
});

describe('Tooth germ, notes 4.2', () => {
  const bell = { ...TP0, thick: 1, lam: 1, cap: 1, pap: 1, bell: 1, free: 1, cells: 1 };
  const crown = (items: Item3[], key: string) => {
    const ys = vertices(items, key).filter(p => Math.abs(p.x) < 1e-6).map(p => p.y);
    return { top: Math.max(...ys), bottom: Math.min(...ys) };
  };

  it('starts on a shared line, then separates the cell rows around enamel and dentine', () => {
    const start = toothModel(bell).items;
    const edge = crown(start, 'org-inner').bottom;
    expect(edge).toBeCloseTo(crown(start, 'odonto').top);
    for (const dep of [0.24, 0.72, 1]) {
      const { items } = toothModel({ ...bell, dep });
      const enamel = crown(items, 'enamel');
      const dentine = crown(items, 'dentine');
      expect(enamel.top).toBeGreaterThan(edge);
      expect(dentine.bottom).toBeLessThan(edge);
      expect(enamel.bottom).toBeCloseTo(edge);
      expect(dentine.top).toBeCloseTo(edge);
      expect(crown(items, 'org-inner').bottom).toBeCloseTo(enamel.top);
      expect(crown(items, 'odonto').top).toBeCloseTo(dentine.bottom);
    }
  });

  it('keeps enamel on the crown as the root grows', () => {
    const low = (items: Item3[], key: string) => Math.min(...vertices(items, key).map(p => p.y));
    const early = toothModel({ ...bell, dep: 1 }).items;
    const late = toothModel({ ...bell, dep: 1, root: 1 }).items;
    expect(low(late, 'enamel')).toBeCloseTo(low(early, 'enamel'));
    expect(low(late, 'dentine')).toBeLessThan(low(late, 'enamel') - 1.9);
  });
});
