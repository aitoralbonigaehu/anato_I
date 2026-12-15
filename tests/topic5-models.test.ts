import { describe, expect, it } from 'vitest';
import { E28P0, embryo28Model } from '@/components/scenes/week5/embryo28-model';
import { E56P0, embryo56Model } from '@/components/scenes/week5/embryo56-model';
import { FP0, ROW, fetusModel, fetusRow } from '@/components/scenes/week5/fetus-model';
import { LEN_TEXT, interp } from '@/components/scenes/week5/growth';
import type { Item3 } from '@/lib/three-d/scene';

const sound = (items: Item3[], what: string) => {
  expect(new Set(items.map((i) => i.key)).size, `${what}: one key per part`).toBe(items.length);
  for (const { key, mesh } of items) {
    expect(mesh.pos.every(Number.isFinite) && mesh.nrm.every(Number.isFinite), `${what}: ${key} has a point that is no number`).toBe(true);
    expect(mesh.nrm.length, `${what}: ${key}`).toBe(mesh.pos.length);
  }
};

describe('topic 5: the embryo and the fetus in 3D', () => {
  it('every age, and between them, is made of whole parts', () => {
    for (const day of [0, 0.5, 1]) sound(embryo28Model({ ...E28P0, day }).items, `day ${28 + 4 * day}`);
    for (const day of [0, 0.5, 1, 1.5, 2]) sound(embryo56Model({ ...E56P0, day }).items, `day key ${day}`);
    for (const week of [9, 10.5, 12, 16, 20, 29, 38]) sound(fetusModel({ ...FP0, week, kick: 0.4, arm: 0.3, glass: 0.5, rule: 1 }).items, `week ${week}`);
  }, 90000);

  it('the fetus keeps one length from vertex to rump at every age, so `size` is its true scale', () => {
    for (const week of [9, 12, 16, 20, 28, 38]) {
      const { pts } = fetusModel({ ...FP0, week });
      expect(Math.abs(pts.erpina[1] - pts.ipurdia[1] - 6.6), `week ${week}`).toBeLessThan(0.35);
    }
  }, 90000);

  it('hair comes by the 5th month and vernix in the last ones, as the notes say', () => {
    const has = (week: number, id: string) => fetusModel({ ...FP0, week }).items.some((i) => i.id === id && (i.show ?? 1) > 0.5);
    for (const id of ['lanugoa', 'bekainak', 'buruko-ilea']) expect([has(12, id), has(20, id)], id).toEqual([false, true]);
    expect([has(28, 'vernix-caseosa'), has(36, 'vernix-caseosa')]).toEqual([false, true]);
  }, 90000);

  it('the row A–E stands on one line at the lengths of the notes', () => {
    for (const [tag, week, cm] of ROW) expect(cm, tag).toBe(Math.round(interp(LEN_TEXT, week)));
    sound(fetusRow({ count: 5 }).items, 'row');
  }, 90000);
});
