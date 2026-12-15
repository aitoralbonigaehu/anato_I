import { describe, expect, it } from 'vitest';
import { handDetail } from '@/components/scenes/week5/embryo56-model';
import { chorionicFlow, maternalVessels } from '@/components/scenes/week6/placenta-model';
import { colonFixation } from '@/components/scenes/week7/peritoneum-model';
import { buildLimbRotation, distalArc, muscleSection } from '@/components/scenes/week8/LimbRotation3D';
import { migrants, migrationTrail } from '@/components/scenes/week9/Domains3D';
import { apply4, type V3 } from '@/lib/three-d/math';

describe('Landmarks for comparing development in topics 5–9', () => {
  it('places each new groove between the same two hand rays throughout the transition', () => {
    const angle = ([x, y]: readonly number[]) => Math.atan2(x, y);
    for (const day of [0, 0.5, 0.75, 1]) {
      const { rays, grooves, edge } = handDetail(day);
      expect(rays).toHaveLength(5);
      expect(grooves).toHaveLength(4);
      expect(edge.every(([x, y]) => Number.isFinite(x + y))).toBe(true);
      grooves.forEach((g, i) => {
        expect(angle(g)).toBeGreaterThan(angle(rays[i]));
        expect(angle(g)).toBeLessThan(angle(rays[i + 1]));
      });
    }
    expect(handDetail(0).depth).toBe(0);
    expect(handDetail(1).depth).toBe(1);
  }, 90000);

  it('follows the spiral artery towards the placenta and the endometrial vein out into the wall', () => {
    // The attached model wraps the disc onto the uterus centred at (0,1,0).
    const radius = ([x, y, z]: V3) => Math.hypot(x, y - 1, z);
    const { arteryPath, veinPath } = maternalVessels();
    expect(radius(arteryPath[0])).toBeCloseTo(1.36);
    expect(radius(arteryPath.at(-1)!)).toBeCloseTo(1.05);
    expect(radius(veinPath[0])).toBeCloseTo(1.04);
    expect(radius(veinPath.at(-1)!)).toBeCloseTo(1.36);
  });

  it('distinguishes fetal vessel directions at the umbilical insertion on the flat disc', () => {
    const distance = ([x, , z]: V3) => Math.hypot(x + 0.14, z + 0.08);
    const { outward, inward } = chorionicFlow;
    expect(distance(outward[0])).toBeLessThan(distance(outward.at(-1)!));
    expect(distance(inward[0])).toBeGreaterThan(distance(inward.at(-1)!));
  });

  it('preserves both mesenteric roots as the colon swings back and the intervening layers disappear', () => {
    for (const side of [-1, 1] as const) {
      const initial = colonFixation(0, -0.5, side);
      const final = colonFixation(1, -0.5, side);
      expect(final.root).toEqual(initial.root);
      expect(final.path[0]).toEqual(initial.path[0]);
      expect(final.path.at(-1)![2]).toBeLessThan(initial.path[0][2] - 0.15);
      expect(final.path.every(([x, y]) => side * x > 0 && y === -0.5)).toBe(true);
      expect(final.contact[8][2]).toBeLessThan(initial.contact[8][2]);
    }
  });

  it('keeps the trace tip on the rotating wrist or ankle, on either side of the embryo', () => {
    for (const t of [0.815, 0.935, 1]) {
      const { geo, turn, mats } = buildLimbRotation(t, true);
      geo.limbs.forEach(({ g, lower }, i) => {
        const path = distalArc(g, lower, lower ? turn.low : turn.up);
        const target = apply4(mats[i], g.marks.distal);
        path.at(-1)!.forEach((value, j) => expect(value).toBeCloseTo(target[j], 5));
        if (t === 1) {
          const section = muscleSection(g, mats[i]);
          // In the two end-on cuts the same muscle masses finish on opposite sides.
          expect(section[10][1] > 0).toBe(lower);
          expect(section[30][1] < 0).toBe(lower);
        }
      });
    }
  }, 90000);

  it('distinguishes the sclerotome from the ventrolateral lip before crossing the same frontier', () => {
    expect(migrants.some((cell) => cell.sclero)).toBe(true);
    expect(migrants.some((cell) => !cell.sclero)).toBe(true);
    for (const cell of migrants) {
      expect(cell.from[0] < 0.45).toBe(cell.sclero);
      expect(migrationTrail(cell, 0)).toEqual([cell.from]);
      const trail = migrationTrail(cell, 1);
      expect(trail).toContainEqual(cell.gate);
      expect(trail.at(-1)![1]).toBeLessThan(cell.gate[1]);
      trail.at(-1)!.forEach((v, i) => expect(v).toBeCloseTo(cell.to[i], 8));
    }
  });
});
