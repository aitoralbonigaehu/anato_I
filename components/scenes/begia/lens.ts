import { grid, merge, tube } from '@/lib/three-d/mesh';
import type { V3 } from '@/lib/three-d/math';
import type { Item3 } from '@/lib/three-d/scene';
import { lerp } from '@/lib/sim/anim';

export interface LensPose {
  pit: number;
  release: number;
  fibres: number;
  mantle: number;
  opacity: number;
}

// The cut removes the front half in x. Keep the optic axis (z) and
// the posterior wall fixed while the fibres extend toward positive z.
const half = (r: number, angle: number, z: number): V3 => [r * Math.sin(Math.PI * angle), r * Math.cos(Math.PI * angle), z];

export function lensSection(p: LensPose) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const capZ = 0.62 - 0.27 * p.release;
  const backZ = 0.61 - 1.18 * p.pit;
  const edge = lerp(1.11, 0.028, p.release);
  const profile = (u: number) => {
    const theta = lerp(edge, Math.PI - 0.02, u);
    return { r: 0.98 * Math.sin(theta), z: lerp(backZ, capZ, (1 + Math.cos(theta)) / 2), theta };
  };
  const wall = (u: number, angle: number, inner: number) => {
    const { r, z, theta } = profile(u);
    return half(r - inner * Math.sin(theta), angle, z - inner * Math.cos(theta));
  };
  const capsule = merge([
    grid(30, 36, (u, a) => wall(u, a, 0), [1, 0, 0]),
    grid(30, 36, (u, a) => wall(u, a, 0.087), [0, 0, 0]),
    ...[0, 1].map(side => grid(30, 2, (u, v) => wall(u, side, v * 0.087), [-1, 0, 0])),
    grid(2, 36, (u, a) => wall(0, a, u * 0.087), [0, 0, 1]),
  ]);
  const phaseId = p.release > 0.92 ? 'kristalino-xixkua' : p.pit > 0.25 ? 'kristalinoaren-hobitxoa' : 'kristalinoaren-plaka';
  items.push({ key: 'lens-capsule', id: phaseId, groups: ['kristalinoa'], mesh: capsule, color: '#64c4bf', deep: '#286874', opacity: p.fibres > 0.01 ? 0.52 : 1, thin: 0.4 });
  pts[phaseId] = wall(0.36, 0, 0);
  pts.kristalinoa = wall(0.72, 1, 0);

  const margin = profile(0).r;
  const surface = (u: number, angle: number, depth: number) =>
    half(lerp(margin, 1.36, u), angle, capZ + 0.28 * p.release + depth + 0.08 * u * u);
  items.push({ key: 'surface-ectoderm', id: 'azaleko-ektodermoa',
    mesh: merge([
      grid(12, 30, (u, a) => surface(u, a, 0), [0, 0, 2]),
      grid(12, 30, (u, a) => surface(u, a, -0.07), [0, 0, 0]),
      ...[0, 1].map(side => grid(12, 2, (u, v) => surface(u, side, -0.07 * v), [-1, 0, 0.7])),
    ]),
    color: '#e9bc95', deep: '#aa716a', opacity: lerp(1, 0.23, p.fibres),
  });
  pts['azaleko-ektodermoa'] = surface(0.81, 0, 0);

  if (p.fibres > 0.005) {
    const fibres = [];
    for (let row = -7; row <= 7; row++) {
      const y = row * 0.113;
      const r = Math.hypot(y, 0.026);
      const extent = (capZ - backZ) * Math.sqrt(1 - (r / 0.98) ** 2);
      const start = backZ + (capZ - backZ - extent) / 2 + 0.075;
      const end = lerp(start + 0.014, start + extent - 0.13, p.fibres);
      fibres.push(tube([[0.026, y, start], [0.026, y * 0.98, (start + end) / 2], [0.026, y * 0.89, end]], {
        radius: u => 0.047 - 0.009 * u,
        ref: [1, 0, 0], sides: 12, capStart: true, capEnd: true,
      }));
      if (row === 3) pts['kristalino-zuntzak'] = [-0.015, y * 0.89, end];
    }
    const groups = p.opacity > 0.4 ? ['kristalinoa', 'katarata'] : ['kristalinoa'];
    items.push({ key: 'primary-fibres', id: 'kristalino-zuntzak', groups, mesh: merge(fibres),
      color: p.opacity > 0.4 ? '#e5d7b6' : '#a9e3d8', deep: '#67aaa9', opacity: 0.97, thin: 0.5 });
    if (p.opacity > 0.4) pts.katarata = pts['kristalino-zuntzak'];
  }

  if (p.mantle > 0.005) {
    const bands = [0.66, 0.78, 0.88].flatMap((r, i) => {
      const sweep = Math.min(1, Math.max(0, p.mantle * 1.36 - i * 0.16));
      if (sweep < 0.01) return [];
      const z = (capZ + backZ) / 2;
      const a = sweep * 1.31;
      return [tube(Array.from({ length: 19 }, (_, j): V3 => {
        const q = a * (j / 9 - 1);
        return [0.034, r * Math.cos(q), z + 0.37 * Math.sin(q)];
      }), { radius: () => 0.027, ref: [1, 0, 0], sides: 8, capEnd: true, capStart: true })];
    });
    items.push({ key: 'secondary-fibres', id: 'zuntz-sekundarioak', groups: ['kristalinoa'], mesh: merge(bands), color: '#eaca8c', deep: '#a36a4e' });
    pts['zuntz-sekundarioak'] = [0.034, 0.66, (capZ + backZ) / 2];
  }
  return { items, pts };
}
