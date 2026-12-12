import { expect, it } from 'vitest';
import { Day13_3D } from '@/components/scenes/week2/Implant3D';
import { implantModel, type ImplantOpts, type ImplantPose } from '@/components/scenes/week2/implant-model';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { dot, len, norm, sub, type V3 } from '@/lib/three-d/math';

const spec = Day13_3D.spec as StageSpec<ImplantPose, ImplantOpts>;
function frame(t: number) {
  const { pose, opts } = poseAt(spec, t);
  const { items, pts } = implantModel(pose, opts);
  return { pts, items, item: (key: string) => items.find(i => i.key === key)! };
}

it('takes the transverse plane through the growing column and retains its origin during the turn', () => {
  const growth = frame(0.21), cut = frame(0.242), turning = frame(0.265), face = frame(0.30);
  const base = growth.pts['villus-base'], tip = growth.pts['biloxka-primarioa'];
  const station = cut.pts['villus-cut'];
  expect(growth.pts['villus-x']).toBeUndefined();
  expect(len(sub(station, base))).toBeLessThan(len(sub(tip, base)));
  const axis = norm(sub(station, [base[0], base[1], station[2]]));
  const plane = cut.item('villus-plane').matrix!;
  expect(Array.from(plane.slice(12, 15))).toEqual(station.map(Math.fround));
  for (const i of [0, 4]) expect(dot(axis, [plane[i], plane[i+1], plane[i+2]])).toBeCloseTo(0);
  expect(face.pts['villus-cut']).toEqual(station);
  expect(face.item('villus-section-core').mesh).toBe(turning.item('villus-section-core').mesh);
  expect(face.item('villus-section-cover').matrix).toBe(face.item('villus-section-core').matrix);
  expect(face.item('villus-section-cover').id).toBe('sinzitiotrofoblastoa');
  expect(face.item('villus-section-core').groups).toContain('zitotrofoblastoa');
  expect(face.item('villus-section-core').matrix![10]).toBeGreaterThan(turning.item('villus-section-core').matrix![10]);
  expect(face.item('villus-cut-link')).toBeDefined();
  expect(frame(0.49).item('villus-plane')).toBeUndefined();
});

it('narrows before separation, keeping the same old membrane visible in the chorionic cavity', () => {
  expect(spec.steps[4].cam).toEqual(spec.steps[5].cam);
  const attached = frame(0.61), narrow = frame(0.655), free = frame(0.73);
  const width = (f: ReturnType<typeof frame>) => {
    const pos = f.item('cyst-neck-0').mesh.pos;
    const point = (index: number): V3 => [pos[index], pos[index + 1], pos[index + 2]];
    const mid = 3 * 4 * 13;
    return len(sub(point(mid), point(mid + 3 * 12)));
  };
  expect(width(narrow)).toBeLessThan(width(attached));
  expect(assessPieces(attached)).toBe(0);
  expect(assessPieces(free)).toBe(3);
  expect(free.item('cyst-neck-0')).toBeUndefined();
  expect(free.item('cysts').color).toBe(attached.item('cysts').color);
  expect(free.pts['kiste-exozelomikoak'][1]).toBeLessThan(attached.pts['cyst-neck'][1]);
  expect(frame(0.61).pts['cyst-neck']).toEqual(attached.pts['cyst-neck']);
  function assessPieces(f: ReturnType<typeof frame>) {
    return f.items.filter(i => i.key.startsWith('cysts') && i.id === 'kiste-exozelomikoak').length;
  }
});

it('anchors every day 13 detail label at both ends of its reading window', () => {
  for (const k of [1, 2, 4, 5]) {
    const a = spec.S[k], span = spec.S[k + 1] - a;
    for (const name of spec.steps[k].names ?? []) {
      if (typeof name === 'string') continue;
      const key = name.p ?? name.id;
      if (typeof key !== 'string') continue;
      for (const u of [(name.from ?? 0) + 0.001, (name.until ?? 1) - 0.001]) {
        expect(frame(a + u * span).pts[key], key).toBeDefined();
      }
    }
  }
});
