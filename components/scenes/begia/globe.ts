import { grid, merge, tube } from '@/lib/three-d/mesh';
import type { V3 } from '@/lib/three-d/math';
import type { Item3 } from '@/lib/three-d/scene';

// The optical axis is z, with the cornea at the positive end. One half of
// the globe is removed along x = 0. The exposed rims are part of each layer.
export function eyeWall(outer: number, inner: number, rimAngle = 0.73, detach = 0) {
  const point = (r: number, a: number, b: number): V3 => [
    r * Math.sin(a) * Math.sin(b),
    r * Math.sin(a) * Math.cos(b),
    r * 1.03 * Math.cos(a),
  ];
  const face = (r: number, u: number, v: number) => {
    const lift = detach * 0.18 * Math.sin(Math.PI * Math.min(1, u / 0.52)) ** 2 * Math.max(0, Math.cos(Math.PI * v)) ** 4;
    return point(r - lift, rimAngle + (Math.PI - rimAngle - 0.01) * u, Math.PI * v);
  };
  return merge([
    grid(44, 44, (u, v) => face(outer, u, v), [2, 0, 0]),
    grid(44, 44, (u, v) => face(inner, u, v), [0, 0, 0]),
    ...[0, 1].map(side => grid(44, 2, (u, v) => face(inner + (outer - inner) * v, u, side), [-1, 0, 0])),
    grid(2, 44, (u, v) => face(inner + (outer - inner) * u, 0, v), [0, 0, 2]),
    grid(2, 44, (u, v) => face(inner + (outer - inner) * u, 1, v), [0, 0, -2]),
  ]);
}

export function optics(r: number, center: number, depth: number, backDepth = depth) {
  const surface = (u: number, v: number): V3 => {
    const theta = 0.002 + u * (Math.PI - 0.004);
    const s = r * Math.sin(theta);
    return [s * Math.sin(Math.PI * v), s * Math.cos(Math.PI * v), center + Math.cos(theta) * (u < 0.5 ? depth : backDepth)];
  };
  return merge([
    grid(36, 36, surface, [1, 0, center]),
    grid(36, 2, (u, v) => {
      const [x, y, z] = surface(u, 0);
      return [x, y * (1 - 2 * v), z];
    }, [-1, 0, center]),
  ]);
}

export function iris(opening = 0.168, whole = false) {
  const face = (u: number, v: number, depth: number): V3 => {
    const r = opening + (0.638 - opening) * u;
    const angle = (whole ? 2 : 1) * Math.PI * v;
    return [r * Math.sin(angle), r * Math.cos(angle), depth - 0.04 * u];
  };
  return merge([
    grid(8, 36, (u, v) => face(u, v, 0.74), [0, 0, 2]),
    grid(8, 36, (u, v) => face(u, v, 0.705), [0, 0, 0]),
    grid(2, 36, (u, v) => face(0, v, 0.705 + u * 0.035), [0, 0, 0.72]),
    ...(!whole ? [0, 1].map(side => grid(8, 2, (u, v) => face(u, side, 0.705 + v * 0.035), [-1, 0, 0])) : []),
  ]);
}

function cornealShell() {
  const face = (r: number, angle: number, back: number): V3 => [
    (0.667 - back * 0.76) * r * Math.sin(Math.PI * angle),
    (0.667 - back * 0.76) * r * Math.cos(Math.PI * angle),
    0.767 + 0.32 * Math.sqrt(1 - 0.96 * r * r) - 0.064 * r ** 8 - back,
  ];
  return merge([
    grid(32, 44, (u, v) => face(u, v, 0), [0, 0, 2]),
    grid(32, 44, (u, v) => face(u, v, 0.052), [0, 0, 0]),
    grid(2, 44, (u, v) => face(1, v, 0.052 * u), [0, 2, 0.8]),
    ...[0, 1].map(side => grid(32, 2, (u, v) => face(u, side, 0.052 * v), [-1, 0, 0.8])),
  ]);
}

const globeItems: Item3[] = [
  { outline: false, key: 'sclera', id: 'esklerotika', mesh: eyeWall(1, 0.94), color: '#ebe4d9', deep: '#897e86' },
  { outline: false, key: 'choroid', id: 'koroidea', groups: ['ubea'], mesh: eyeWall(0.94, 0.875), color: '#ae536c', deep: '#54203c' },
  { outline: false, key: 'retina', id: 'erretina', mesh: eyeWall(0.875, 0.834, 0.98), color: '#f5b27a', deep: '#9b5b40' },
  { outline: false, key: 'cornea', id: 'kornea', mesh: cornealShell(), color: '#8acfdc', deep: '#357888', opacity: 0.48, thin: 0.8 },
  { outline: false, key: 'iris', id: 'irisa', groups: ['ubea'], mesh: iris(), color: '#6aa6a7', deep: '#224955' },
  { outline: false, key: 'lens', id: 'kristalinoa', mesh: optics(0.373, 0.565, 0.134, 0.175), color: '#d2ede6', deep: '#578c94', opacity: 0.67 },
  { outline: false, key: 'vitreous', id: 'gorputz-beirakara', mesh: optics(0.812, -0.02, 0.5, 0.83), color: '#5795a7', deep: '#193e53', opacity: 0.18 },
  { outline: false, key: 'nerve', id: 'nerbio-optikoa', mesh: tube([[0.08, -0.24, -0.78], [0.12, -0.32, -1.08], [0.17, -0.34, -1.41]], { radius: () => 0.125, ref: [0, 1, 0], sides: 24, capEnd: true }), color: '#efc184', deep: '#9b603f' },
];

export function globeSection() {
  return {
    items: globeItems,
    pts: {
      esklerotika: [0, 0.91, -0.34] as V3,
      koroidea: [0, 0.856, -0.33] as V3,
      erretina: [0, 0.802, -0.3] as V3,
      kornea: [0, 0.3, 1.027] as V3,
      irisa: [0, -0.46, 0.72] as V3,
      kristalinoa: [0, 0.22, 0.61] as V3,
      'nerbio-optikoa': [0.08, -0.3, -1.26] as V3,
      'gorputz-beirakara': [0, -0.29, -0.1] as V3,
    },
  };
}
