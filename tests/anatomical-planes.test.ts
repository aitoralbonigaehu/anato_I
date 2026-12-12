import { describe, expect, it } from 'vitest';
import { apply4 } from '@/lib/three-d/math';
import { AXES, PLANES, standingBody } from '@/components/scenes/week1/anatomical-model';
import { curledEmbryo } from '@/components/scenes/week1/Planes3D';

describe('the first anatomical section', () => {
  for (const [k, plane] of PLANES.entries()) {
    it('cuts and closes both halves of ' + plane.id + ' along its actual plane', () => {
      const first = standingBody(k, 0.42, 0, 1, []);
      const near = standingBody(k, 0.15, 0, 1, []);
      const whole = standingBody(k, 0, 0, 1, []);
      const cut = first.items.filter(it => it.key.startsWith('anatomy-cut'));
      expect(cut).toHaveLength(2);
      expect(whole.items.some(it => it.key.startsWith('anatomy-cut'))).toBe(false);
      for (const it of first.items.filter(it => it.key.startsWith('anatomy-'))) {
        const { axis } = plane;
        const sign = it.key.endsWith('-1') ? -1 : 1;
        const before = near.items.find(n => n.key === it.key);
        expect(before?.mesh).toBe(it.mesh);
        expect(it.matrix![12 + axis]).toBeCloseTo(sign * 0.42);
        expect(it.mesh.nrm.every(Number.isFinite), it.key).toBe(true);
        const vertices = it.mesh.pos;
        let least = Infinity;
        for (let i = axis; i < vertices.length; i += 3) least = Math.min(least, sign * vertices[i]);
        expect(least, it.key).toBeGreaterThan(-0.0001);
      }
      expect(first.pts[plane.id][plane.axis]).toBe(0);
      for (const item of cut) expect(item.mesh.pos.every((v, i) => i % 3 !== plane.axis || Math.abs(v) < 1e-5)).toBe(true);
    });
  }

  it('uses perpendicular body-fixed axes, without a residual cut or pane', () => {
    const { items, pts } = standingBody(2, 0, 0, 0, [1, 1, 1]);
    expect(items.filter(it => !!it.id)).toHaveLength(3);
    for (const { id, axis, radius } of AXES) {
      expect(pts[id][axis]).toBe(radius);
      expect(Math.hypot(...pts[id])).toBe(radius);
      expect(items.find(it => it.id === id)?.mesh.idx.length).toBeGreaterThan(0);
    }
  });

  it('rotates both ends and the eyes with the five-week embryo, leaving cranial and caudal identity intact', () => {
    const start = curledEmbryo(0), end = curledEmbryo(1);
    expect(start.pts.kraneala[1]).toBeGreaterThan(start.pts.kaudala[1]);
    expect(end.pts.kraneala[1]).toBeLessThan(end.pts.kaudala[1]);
    expect(start.pts.bentrala[0]).toBeGreaterThan(start.pts.dortsala[0]);
    expect(start.pts.bentrala[1]).toBeLessThan(start.pts.kraneala[1] - 1);
    for (const { p, id } of start.markers) {
      const m = end.items.find(item => item.id === id)!.matrix!;
      expect(m).toBe(end.items[0].matrix);
      expect(apply4(m, p).slice(0, 3)).toEqual(end.pts[id]);
      expect(end.pts[id][0]).toBeCloseTo(-start.pts[id][0]);
      expect(end.pts[id][1]).toBeCloseTo(-start.pts[id][1]);
    }
    expect(start.items[1].mesh).toBe(end.items[1].mesh);
  });
});
