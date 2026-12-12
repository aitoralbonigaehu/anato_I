import { add, identity, mix3, mul, type M4, type V3 } from '@/lib/three-d/math';
import { grid, merge, tube, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import type { Item3 } from '@/lib/three-d/scene';

/**
 * One atlas figure in anatomical position. Coordinates are body-fixed.
 * +X is the subject's left, +Y superior, +Z anterior. The three sections
 * are evaluated on the profiles themselves so they close when rewound.
 * A cut is a solid illustrative surface, not a reconstruction of organs.
 */
type Axis = 0 | 1 | 2;
type Side = -1 | 1;
type Ring = [height: number, width: number, depth: number, x?: number, z?: number];
type Tone = 'skin' | 'shirt' | 'shorts' | 'hair' | 'eye' | 'lip' | 'seam';
type Region = { tone: Tone; rings: Ring[]; sides: number; steps: number; relief?: (x: number, y: number, z: number) => number };
const PALETTE = {
  skin: ['#f5c7a6', '#aa6961'],
  shirt: ['#60b6bd', '#226471'],
  shorts: ['#475e87', '#23395b'],
  hair: ['#584446', '#231f30'],
  eye: ['#523639', '#211720'],
  lip: ['#ae6057', '#803939'],
  seam: ['#b2eddf', '#428e98'],
} as const;
const VECTORS: V3[] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
export const PLANES = [
  { axis: 0, id: 'plano-sagitala', tint: '#95b3ff', parts: ['Eskuina', 'Ezkerra'], extent: [1.32, 3.26] },
  { axis: 2, id: 'plano-koronala', tint: '#f7a16e', parts: ['Atzea', 'Aurrea'], extent: [1.84, 3.26] },
  { axis: 1, id: 'zeharkako-planoa', tint: '#6edfc8', parts: ['Behea', 'Goia'], extent: [1.91, 1.24] },
] as const;
const SIDES = [-1, 1] as const;
const gaussian = (x: number, width: number) => Math.exp(-(x * x) / (width * width));

function sculpt() {
  const regions: Region[] = [];
  const loft = (tone: Tone, rings: Ring[], sides = 26, steps = 3, relief?: Region['relief']) => regions.push({ tone, rings, sides, steps, relief });
  const ellipse = (tone: Tone, x: number, y: number, z: number, w: number, h: number, d: number, tilt = 0) => {
    loft(tone, Array.from({ length: 9 }, (_, i) => {
      const t = Math.PI * (i / 8 - 0.5);
      return [y + h * Math.sin(t), w * Math.cos(t), d * Math.cos(t), x + tilt * Math.sin(t), z];
    }), 14, 1);
  };

  // A fitted shirt and shorts give the two segments a readable boundary,
  // while keeping the landmark at y = 0 independent of the waist seam.
  loft('shirt', [
    [0.09, 0, 0], [0.11, 0.432, 0.29], [0.22, 0.463, 0.309], [0.47, 0.433, 0.294],
    [0.77, 0.465, 0.308], [1.06, 0.524, 0.354], [1.29, 0.582, 0.383],
    [1.49, 0.614, 0.371], [1.68, 0.635, 0.32], [1.79, 0.609, 0.278],
    [1.855, 0.485, 0.259], [1.935, 0.274, 0.211], [1.96, 0, 0],
  ], 44, 4, (x, y, z) => z > 0
    ? 1 + 0.065 * gaussian(Math.abs(x) - 0.245, 0.21) * gaussian(y - 1.37, 0.22)
      - 0.055 * gaussian(x, 0.068) * gaussian(y - 1.24, 0.57)
      + 0.05 * gaussian(y - 0.55, 0.34)
    : 1 - 0.09 * gaussian(x, 0.064) + 0.06 * gaussian(Math.abs(x) - 0.32, 0.15) * gaussian(y - 1.57, 0.28));
  loft('shorts', [[-0.31, 0, 0], [-0.28, 0.289, 0.175], [-0.171, 0.497, 0.331, 0, -0.035],
    [-0.015, 0.561, 0.356, 0, -0.035], [0.13, 0.507, 0.328], [0.23, 0.466, 0.316], [0.24, 0, 0]], 36);
  loft('seam', [[0.185, 0, 0], [0.19, 0.483, 0.322], [0.21, 0.475, 0.321], [0.211, 0, 0]], 32, 1);
  // Head, neck, nose and quiet facial landmarks. Each belongs to the same
  // section as the rest of the body, even in a posterior view.
  loft('skin', [[1.79, 0, 0], [1.87, 0.238, 0.22], [2.023, 0.188, 0.189],
    [2.165, 0.174, 0.186, 0, -0.026], [2.34, 0.166, 0.17, 0, -0.052], [2.44, 0, 0]], 28);
  loft('seam', [[1.875, 0, 0], [1.884, 0.274, 0.25], [1.934, 0.238, 0.219], [1.935, 0, 0]], 32, 1);
  loft('skin', [
    [2.138, 0, 0, 0, 0.167], [2.157, 0.095, 0.083, 0, 0.167],
    [2.222, 0.179, 0.184, 0, 0.087], [2.31, 0.231, 0.258, 0, 0.029],
    [2.454, 0.27, 0.321, 0, -0.005], [2.58, 0.279, 0.334, 0, -0.022],
    [2.745, 0.267, 0.313, 0, -0.023], [2.872, 0.181, 0.222, 0, -0.029],
    [2.936, 0, 0, 0, -0.021],
  ], 40, 5, (x, y, z) => z < 0 ? 1 : 1 - 0.07 * gaussian(Math.abs(x) - 0.11, 0.06) * gaussian(y - 2.533, 0.052)
    + 0.046 * gaussian(Math.abs(x) - 0.15, 0.09) * gaussian(y - 2.41, 0.064));
  loft('hair', [[2.34, 0, 0, 0, -0.19], [2.412, 0.208, 0.164, 0, -0.187],
    [2.592, 0.291, 0.25, 0, -0.121], [2.729, 0.297, 0.335, 0, -0.031],
    [2.846, 0.25, 0.289, 0, -0.014], [2.94, 0.146, 0.177], [2.974, 0, 0]], 36);
  loft('skin', [[2.35, 0, 0, 0, 0.28], [2.375, 0.049, 0.056, 0, 0.304],
    [2.416, 0.037, 0.06, 0, 0.312], [2.551, 0.026, 0.031, 0, 0.292], [2.589, 0, 0, 0, 0.27]], 14, 2);
  ellipse('lip', 0, 2.295, 0.286, 0.078, 0.014, 0.012);
  for (const sign of SIDES) {
    ellipse('skin', 0.268 * sign, 2.455, -0.002, 0.046, 0.101, 0.056, sign * 0.012);
    ellipse('hair', 0.107 * sign, 2.589, 0.292, 0.069, 0.012, 0.018, sign * -0.016);
    ellipse('eye', 0.11 * sign, 2.527, 0.274, 0.047, 0.013, 0.012, sign * 0.01);
    const side = (rows: Ring[]) => rows.map(([y, w, d, x = 0, z = 0]): Ring => [y, w, d, x * sign, z]);
    // The palms face anteriorly and the thumbs point away from the torso.
    loft('shirt', side([[1.25, 0, 0, 0.78], [1.28, 0.167, 0.19, 0.757],
      [1.496, 0.204, 0.231, 0.693], [1.64, 0.212, 0.234, 0.65],
      [1.746, 0.154, 0.192, 0.614], [1.807, 0.091, 0.12, 0.571], [1.824, 0, 0, 0.562]]));
    loft('skin', side([[-0.315, 0, 0, 1.269, 0.036], [-0.289, 0.112, 0.051, 1.253, 0.04],
      [-0.184, 0.128, 0.067, 1.216, 0.033], [-0.064, 0.092, 0.066, 1.16, 0.028],
      [0.046, 0.084, 0.081, 1.12, 0.018], [0.251, 0.105, 0.101, 1.05, 0],
      [0.479, 0.138, 0.135, 0.967, -0.041], [0.592, 0.136, 0.142, 0.933, -0.068],
      [0.727, 0.12, 0.133, 0.905, -0.079], [0.83, 0.13, 0.137, 0.873, -0.059],
      [1.074, 0.167, 0.184, 0.817, -0.012], [1.301, 0.161, 0.185, 0.75],
      [1.586, 0.13, 0.148, 0.68], [1.67, 0, 0, 0.658]]), 24);
    for (let finger = 0; finger < 4; finger++) {
      const x = 1.159 + finger * 0.059;
      const end = [-0.478, -0.54, -0.567, -0.53][finger];
      const tip = x + 0.05 + finger * 0.012;
      loft('skin', side([[end, 0, 0, tip, 0.087], [end + 0.018, 0.021, 0.023, tip, 0.083],
        [-0.37, 0.026, 0.028, x + 0.036, 0.052], [-0.277, 0.029, 0.034, x, 0.042],
        [-0.246, 0, 0, x, 0.041]]), 10, 2);
    }
    ellipse('skin', sign * 1.348, -0.219, 0.064, 0.044, 0.107, 0.04, -sign * 0.106);
    loft('shorts', side([[-0.61, 0, 0, 0.318], [-0.585, 0.251, 0.284, 0.313],
      [-0.27, 0.278, 0.326, 0.289], [-0.095, 0.27, 0.323, 0.278, -0.024], [0.102, 0, 0, 0.27]]));
    loft('skin', side([[-2.968, 0, 0, 0.389], [-2.895, 0.088, 0.103, 0.388, -0.057],
      [-2.719, 0.098, 0.111, 0.38, -0.04], [-2.522, 0.108, 0.138, 0.377, -0.046],
      [-2.32, 0.139, 0.167, 0.375, -0.049], [-2.091, 0.171, 0.198, 0.364, -0.057],
      [-1.937, 0.176, 0.205, 0.348, -0.049], [-1.76, 0.15, 0.174, 0.33, -0.017],
      [-1.57, 0.14, 0.16, 0.321, 0.035], [-1.448, 0.157, 0.175, 0.315, 0.055],
      [-1.31, 0.161, 0.182, 0.309, 0.044], [-1.13, 0.189, 0.205, 0.312, 0.038],
      [-0.727, 0.239, 0.264, 0.316, 0.028], [-0.47, 0.249, 0.275, 0.301, 0.018],
      [-0.274, 0, 0, 0.265]]), 28);
    loft('skin', side([[-3.074, 0, 0, 0.433, 0.119], [-3.067, 0.136, 0.338, 0.433, 0.155],
      [-3.015, 0.146, 0.363, 0.428, 0.16], [-2.968, 0.127, 0.336, 0.411, 0.14],
      [-2.895, 0.113, 0.213, 0.393, 0.017], [-2.783, 0.093, 0.137, 0.383, -0.049],
      [-2.683, 0, 0, 0.38, -0.044]]), 24);
  }
  return regions;
}
const REGIONS = sculpt();

// Monotone cubic interpolation through the cross sections. Radii never
// overshoot at the narrowest part of a wrist, chin or ankle.
function profile({ rings }: Region, t: number) {
  const x = t * (rings.length - 1);
  const k = Math.min(rings.length - 2, Math.floor(x));
  const f = x - k;
  const get = (i: number, col: number) => rings[Math.max(0, Math.min(rings.length - 1, i))][col] ?? 0;
  const slope = (a: number, b: number) => a * b <= 0 ? 0 : 2 * a * b / (a + b);
  const at = (col: number) => {
    const a = get(k, col), b = get(k + 1, col);
    if (!col) return a + (b - a) * f;
    const m = slope(a - get(k - 1, col), b - a);
    const n = slope(b - a, get(k + 2, col) - b);
    return a + (b - a) * f * f * (3 - 2 * f) + f * (1 - f) * (m * (1 - f) - n * f);
  };
  return { y: at(0), w: at(1), d: at(2), x: at(3), z: at(4) };
}

function section(region: Region, axis: Axis, sign: Side) {
  const { rings, steps, sides, relief } = region;
  const high = rings[rings.length - 1][0], low = rings[0][0];
  let begin = 0, end = 1;
  const horizontal = axis === 1;
  const c = axis === 0 ? 3 : 4;
  const w = axis === 0 ? 1 : 2;
  if (horizontal ? (sign > 0 ? high <= 0 : low >= 0) : rings.every(r => sign * (r[c] ?? 0) + r[w] <= 0)) return null;
  const crosses = horizontal ? low < 0 && high > 0 : rings.some(r => sign * (r[c] ?? 0) - r[w] < 0);
  if (horizontal && crosses) {
    const k = rings.findIndex(r => r[0] >= 0);
    const a = rings[k - 1][0], b = rings[k][0];
    const t = (k - 1 - a / (b - a)) / (rings.length - 1);
    if (sign > 0) begin = t;
    else end = t;
  }
  const n = Math.max(2, Math.ceil((end - begin) * steps * (rings.length - 1)));
  const count = !horizontal && crosses ? Math.max(8, sides / 2) : sides;
  const middle = axis === 0 ? sign * Math.PI / 2 : sign > 0 ? 0 : Math.PI;
  const rows = Array.from({ length: n + 1 }, (_, i) => {
    const p = profile(region, begin + (end - begin) * i / n);
    const offset = axis === 0 ? p.x : p.z;
    const r = Math.max(1e-8, axis === 0 ? p.w : p.d);
    const span = horizontal || !crosses ? Math.PI : Math.acos(Math.max(-1, Math.min(1, -sign * offset / r)));
    return { ...p, span };
  });
  const point = (u: number, v: number): V3 => {
    const p = rows[Math.round(u * n)];
    const a = middle + (1 - 2 * v) * p.span;
    const x = p.x + p.w * Math.sin(a);
    const z = p.z + p.d * Math.cos(a);
    // A row entirely outside this half has span zero. Its collapsed
    // vertex must sit on the cutting plane, not out in the opposite half.
    if (axis === 0 && x * sign < 0) return [0, p.y, z];
    if (axis === 2 && z * sign < 0) return [x, p.y, 0];
    return [x, p.y, z * (relief?.(x, p.y, z) ?? 1)];
  };
  const skin = grid(n, count, point);
  if (!crosses) return { skin, cut: null };
  const facing = mul(VECTORS[axis], -10 * sign);
  if (horizontal) {
    const u = sign > 0 ? 0 : 1;
    const row = rows[sign > 0 ? 0 : n];
    const cut = grid(sides, 2, (v, t) => mix3([row.x, 0, row.z], point(u, v), t), facing);
    return { skin, cut };
  }
  // Opposite faces are an exact fit, including the cut across the fingers
  // where a changing section can close and reopen between two nodes.
  const cut = grid(n, 2, (u, t) => {
    const p = mix3(point(u, 0), point(u, 1), t);
    return axis === 0 ? [0, p[1], p[2]] : [p[0], p[1], 0];
  }, facing);
  return { skin, cut };
}

type Surface = { tone: Tone | 'cut'; side: Side; mesh: Mesh };
const sculpted = new Map<Axis, Surface[]>();
function figure(axis: Axis) {
  const old = sculpted.get(axis);
  if (old) return old;
  const result: Surface[] = [];
  for (const side of SIDES) {
    const materials = new Map<Surface['tone'], Mesh[]>();
    const put = (tone: Surface['tone'], mesh: Mesh) => {
      const ms = materials.get(tone) ?? [];
      ms.push(mesh);
      materials.set(tone, ms);
    };
    for (const r of REGIONS) {
      const piece = section(r, axis, side);
      if (!piece) continue;
      put(r.tone, piece.skin);
      if (piece.cut) put('cut', piece.cut);
    }
    for (const [tone, ms] of materials) result.push({ tone, side, mesh: merge(ms) });
  }
  sculpted.set(axis, result);
  return result;
}

function translation(axis: Axis, n: number): M4 {
  const m = identity();
  m[12 + axis] = n;
  return m;
}

export function planePoint(index: number, u: number, v: number): V3 {
  const plane = PLANES[index];
  const a = plane.extent[0] * u, b = plane.extent[1] * v;
  if (plane.axis === 0) return [0, b, a];
  if (plane.axis === 1) return [a, 0, b];
  return [a, b, 0];
}

function panel(index: number, frame: boolean) {
  const plane = PLANES[index];
  return cachedMesh('w1-anatomical-panel', [index, Number(frame)], () => {
    const p = (u: number, v: number) => planePoint(index, u, v);
    if (!frame) return grid(6, 8, (u, v) => p(u * 2 - 1, v * 2 - 1));
    const lines: Mesh[] = [];
    const line = (a: V3, b: V3, edge: boolean) => lines.push(tube([a, b], {
      radius: () => edge ? 0.014 : 0.0045, ref: VECTORS[plane.axis], sides: 8,
    }));
    const rows = index === 2 ? 3 : 7;
    for (let k = -rows; k <= rows; k++) line(p(-1, k / rows), p(1, k / rows), Math.abs(k) === rows);
    for (let k = -3; k <= 3; k++) line(p(k / 3, -1), p(k / 3, 1), Math.abs(k) === 3);
    return merge(lines);
  });
}

export const AXES = [
  { id: 'ardatz-longitudinala', axis: 1, radius: 3.48, tint: '#95b3ff' },
  { id: 'zeharkako-ardatza', axis: 0, radius: 2.45, tint: '#6edfc8' },
  { id: 'ardatz-dortsobentrala', axis: 2, radius: 2.11, tint: '#f7a16e' },
] as const;
function arrow(axis: Axis, radius: number) {
  return cachedMesh('w1-anatomical-axis', [axis, radius], () => {
    const d = VECTORS[axis];
    const ref = VECTORS[(axis + 1) % 3];
    return merge(SIDES.map(sign => tube([0, radius - 0.204, radius - 0.203, radius].map(x => mul(d, x * sign)),
      { sides: 16, ref, radius: u => u < 0.5 ? 0.026 : u < 0.85 ? 0.095 : 0.001 })));
  });
}

export function standingBody(index: number, gap: number, offset: number, show: number, axes: number[]) {
  const { axis, tint, id } = PLANES[index];
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const m = [translation(axis, -gap), translation(axis, gap)];
  for (const part of figure(axis)) {
    const { tone, side, mesh } = part;
    if (tone === 'cut' && gap < 0.001) continue;
    const [color, deep] = tone === 'cut' ? [tint, '#43566c'] : PALETTE[tone];
    items.push({ key: 'anatomy-' + tone + side, mesh, matrix: m[side > 0 ? 1 : 0], color, deep,
      tissue: tone === 'skin' ? 'skin' : 'epithelium', calm: true, outline: false,
      thin: tone === 'cut' ? 0.7 : 0 });
  }
  if (show > 0.001) {
    const matrix = translation(axis, offset);
    for (const frame of [false, true]) {
      items.push({ key: frame ? 'ruler' : 'section', id, mesh: panel(index, frame), matrix,
        color: tint, deep: tint, tissue: 'membrane', thin: 0.8, opacity: (frame ? 0.94 : 0.32) * show, outline: false });
    }
    pts[id] = add(planePoint(index, 0.92, index === 2 ? 0.82 : 0.69), mul(VECTORS[axis], offset));
    // Parallel sagittal sections are deliberately offset, unlike the cut
    // through the midline. They move with the figure as it is rotated.
    if (index === 0) for (const sign of SIDES) {
      const matrix = translation(0, sign * (0.62 + gap));
      items.push({ key: 'parallel' + sign, id, mesh: panel(0, false), matrix,
        color: tint, deep: tint, tissue: 'membrane', opacity: show * 0.14, outline: false, quiet: true });
      const border = cachedMesh('w1-parallel-border', [], () => {
        const points = [planePoint(0, -1, -1), planePoint(0, -1, 1), planePoint(0, 1, 1), planePoint(0, 1, -1)];
        return merge(points.map((p, i) => tube([p, points[(i + 1) % 4]], { radius: () => 0.01, ref: [1, 0, 0], sides: 6 })));
      });
      items.push({ key: 'parallel-edge' + sign, id, mesh: border, matrix,
        color: tint, deep: tint, tissue: 'membrane', opacity: show * 0.48, outline: false, quiet: true });
    }
  }
  AXES.forEach(({ id, axis, radius, tint }, i) => {
    const k = axes[i];
    if (!k || k < 0.001) return;
    const m = identity();
    m[axis * 5] = k;
    items.push({ key: id, id, mesh: arrow(axis, radius), matrix: m, color: tint, deep: tint, tissue: 'membrane', outline: false });
    pts[id] = mul(VECTORS[axis], k * radius);
  });
  return { items, pts };
}
