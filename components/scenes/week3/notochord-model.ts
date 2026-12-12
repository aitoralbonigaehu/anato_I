import type { V3, M4 } from '@/lib/three-d/math';
import { add, identity } from '@/lib/three-d/math';
import { blob, grid, merge, tube } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { bitsMesh, type Bit } from '@/lib/three-d/cell-batch';
import type { Item3 } from '@/lib/three-d/scene';
import { clamp, lerp, lin, seg } from '@/lib/sim/anim';
import { C } from '@/lib/sim/palette';
import { NB, notochordRoll, rollPoint } from './notochord-roll';

/**
 * Plate astea-3-2. A is the sagittal section, cranial to the left.
 * B looks cranially from a transverse cut through the same midline.
 * A and B have one clock, a common dorsoventral scale, and a tracked cell.
 * Cell counts and tissue thicknesses are schematic.
 */
export const NODE = 1.77, PRE = -2.5;
const LEFT = -3.2, RIGHT = 3.2, FIRST = PRE + 0.235;
const END = -0.39, ECT = 0.365;
const ROW = 16, FOLLOW = 7;
export const B = lerp(FIRST, NODE - 0.2, FOLLOW / ROW);
export const NOTO = { ...C, pit: '#5086df', canal: '#8cedfa', plate: '#bb82f4', nucleus: '#592982', trace: '#ffde78' };
const gauss = (x: number, w: number) => Math.exp(-x * x / (w * w));
const sides = [-1, 1] as const;
const sagArc = (x: number) => 0.1 - 0.014 * x * x;
const transverseArc = (u: number) => sagArc(B) - 0.033 * u * u;
const level = (plate: number, rise: number) => lerp(lerp(0, END, plate), 0.014, rise);

export function notochordState(t: number) {
  const { rod, close, lift, rise } = notochordRoll(t);
  const plate = seg(t, NB.plate, NB.plate + 0.08);
  const canal = seg(t, NB.canal, NB.canal + 0.05) * (1 - seg(t, NB.close, NB.close + 0.06));
  const induce = seg(t, NB.induce, NB.induce + 0.073);
  const arrive = seg(t, NB.migrate, NB.canal - 0.04);
  const front = lerp(NODE - 0.15, FIRST, arrive);
  const count = ROW * lin(t, NB.migrate, NB.canal - 0.04);
  const cross = clamp((B + 0.16 - front) / 0.32);
  const track = seg(t, 0.314, 0.36);
  const gap = plate * (1 - close) * lerp(0.536, 0.285, rod);
  const y = level(plate, rise);
  const id = t < NB.plate ? 'zelula-prenotokordalak' : t < NB.rod ? 'notokorda-plaka' : 'notokorda';
  const column = Array.from({ length: ROW }, (_, i) => {
    const released = clamp(count - i);
    const drop = seg(released, 0, 0.92);
    const x = lerp(NODE, lerp(front, NODE - 0.2, i / Math.max(1, count)), drop);
    const pos: V3 = [x, sagArc(x) + lerp(0.3, y + 0.018 * (i % 2 ? 1 : -1) * (1 - plate), drop), 0.009];
    return { pos, scale: Math.sqrt(released) };
  });
  // Flat cells intercalate first. The same six positions then roll with
  // two daughter cells. The centre fills as their margins meet.
  const row = Array.from({ length: 8 }, (_, j) => {
    const newCell = j >= 6;
    const k = newCell ? j - 3 : j < 3 ? j : j + 2;
    const a = 2 * Math.PI * j / 6 + 0.35;
    const lineX = lerp(Math.cos(a) * 0.152, (j - 2.5) * 0.174, plate);
    const lineY = lerp(Math.sin(a) * 0.106, END, plate);
    const r = 0.173;
    const [dx, dy] = rollPoint((2 * k + 1) / 8 - 1, rod, r);
    const m = newCell ? 1 : seg(rod, 0, 0.32);
    const x = lerp(lineX, dx, m);
    const py = lerp(lineY, lerp(END, 0.014 - r, lift) - dy, m);
    const scale = cross * (newCell ? seg(rod, 0, 0.29) : 1);
    const pos: V3 = [x, py + sagArc(B), 0.024];
    return { pos, scale, angle: Math.PI * rod * ((2 * k + 1) / 8 - 1) };
  });
  return { plate, rod, close, lift, canal, induce, front, count, cross, gap, y, id, column, row, track };
}
export type NotoState = ReturnType<typeof notochordState>;

// A unit profile and its nucleus are batched separately. The material of
// the whole row changes on selection without rebuilding the cut.
function rowOf(items: Item3[], key: string, id: string, groups: string[], deps: number[], color: string, deep: string,
  count: number, sample: (i: number) => Bit, nucleus: string, round = 0.38, z = 0.039) {
  let bits: Bit[] | undefined;
  const cells = () => bits ??= Array.from({ length: count }, (_, i) => sample(i));
  const common = { id, groups, tissue: 'epithelium' as const, outline: false, calm: true };
  items.push({ ...common, key, color, deep, mesh: cachedMesh('not-' + key, [...deps, count], () =>
    bitsMesh(cells(), 4, 16, true, round)!) });
  items.push({ ...common, key: key + '-n', color: nucleus, deep, mesh: cachedMesh('not-n-' + key, [...deps, count], () =>
    bitsMesh(cells().map(({ c, a, r }) => ({ c: [c[0], c[1], z], a, r: [r[0] * 0.426, r[1] * 0.42, 0.005] })), 3, 12, true)!) });
}

type Point = (u: number, v: number) => V3;
/** Joined faces on a curved layer. The front is covered by the cells in section. */
function sheet(items: Item3[], key: string, id: string, groups: string[], deps: number[], color: string, deep: string,
  path: Point, thickness: number, tissue: Item3['tissue'] = 'epithelium') {
  const mesh = cachedMesh('not-sheet-' + key, deps, () => {
    const surface = (u: number, v: number, k: number): V3 => add(path(u, v), [0, thickness * k, 0]);
    const a = surface(0.5, 0, 0);
    return merge([
      ...sides.map(sign => grid(36, 8, (u, v) => surface(u, v, sign), [a[0], 10 * sign, 0])),
      grid(36, 2, (u, v) => surface(u, 0, 2 * v - 1), [a[0], a[1], 10]),
      grid(36, 2, (u, v) => surface(u, 1, 2 * v - 1), [a[0], a[1], -10]),
      ...sides.map(sign => grid(8, 2, (u, v) => surface(sign < 0 ? 0 : 1, u, 2 * v - 1), [10 * sign, a[1], 0])),
    ]);
  });
  items.push({ key: key + '-volume', id, groups, color, deep, mesh, tissue, outline: false, calm: true });
}

function spot(items: Item3[], key: string, id: string, p: V3, r: V3, color: string, deep: string, groups: string[] = []) {
  const m = identity();
  m[0] = r[0]; m[5] = r[1]; m[10] = r[2];
  m.set(p, 12);
  items.push({ key, id, groups, color, deep, matrix: m, tissue: 'epithelium', outline: false, calm: true,
    mesh: cachedMesh('not-spot', [], () => blob({ center: [0, 0, 0], radii: [1, 1, 1], rings: 10, sides: 16 })) });
}
const ecto = ['ektodermoa', '#75a9fa', '#284e9a', '#274b95'] as const;
const endo = ['endodermoa', '#ffcd62', '#ad611f', '#995321'] as const;
const meso = ['mesodermo-intraenbrionarioa', '#ed7e72', '#ac3543', '#952f40'] as const;
const pre = 'plaka-prekordala', primitive = 'nodo-primitiboa', pit = 'hobitxo-primitiboa';
const canalId = 'hodi-neuroenterikoa', cellsId = 'zelula-prenotokordalak';

function layer(items: Item3[], key: string, palette: readonly string[], deps: number[], count: number,
  height: number, path: Point, groups: string[] = []) {
  const [id, color, deep, nuclear] = palette;
  sheet(items, key, id, groups, deps, color, deep, path, height * 0.87);
  rowOf(items, key, id, groups, deps, color, deep, count, i => {
    const a = path(i / count, 0), b = path((i + 1) / count, 0);
    const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2;
    const w = Math.hypot(b[1] - a[1], b[0] - a[0]);
    return { c: [x, y, 0], a: Math.atan2(b[1] - a[1], b[0] - a[0]), r: [w * 0.493, height, 0.036] };
  }, nuclear, palette === meso ? 0.03 : 0.65);
}

/** A. At the node the two lips of the pit and the floor leave a single
 * short passage. Its lumen runs across the disc, never along the purple rod. */
function sagittal(s: NotoState, cut: number) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const yNode = sagArc(NODE);
  const hole = 0.116 * s.canal;
  const dip = (x: number) => 0.17 * gauss(x - NODE, 0.25);
  for (const sign of sides) {
    const left = sign === -1;
    const pos = (u: number, dist: number) => left ? lerp(LEFT, NODE - dist, u) : lerp(NODE + dist, RIGHT, u);
    layer(items, 'a-ecto' + sign, ecto, [], left ? 28 : 8, 0.137, (u, v) => {
      const x = pos(u, 0.108 * (1 - seg(v, 0, 0.2)));
      const z = -v * (1.45 - 0.055 * x * x);
      return [x, sagArc(x) + ECT - 0.08 * v * v - dip(x) * gauss(v, 0.26), z];
    });
    layer(items, 'a-endo' + sign, endo, [hole], left ? 28 : 8, 0.083, (u, v) => {
      const x = pos(u, hole * (1 - seg(v, 0, 0.2)));
      return [x, sagArc(x) + END - 0.08 * v * v, -v * (1.45 - 0.055 * x * x)];
    });
    const rim: V3 = [NODE + sign * 0.178, yNode + 0.29, 0.007];
    spot(items, 'a-node' + sign, primitive, rim, [0.092, 0.133, 0.048], '#6593ef', '#273c92', [pit]);
    spot(items, 'a-node-n' + sign, primitive, add(rim, [0, 0, 0.048]), [0.04, 0.063, 0.011], '#273e90', '#26246d', [pit]);
  }
  // The cut exposes the midline lane. The red mesoderm is lateral to it.
  sheet(items, 'a-meso', meso[0], [], [], '#db6f69', meso[2], (u, v) => {
    const x = lerp(LEFT + 0.31, RIGHT - 0.3, u);
    return [x, sagArc(x) - 0.075 * v, -0.34 - v * (1.03 - 0.04 * x * x)];
  }, 0.152, 'mesenchyme');
  const p: V3 = [PRE, sagArc(PRE), 0.018];
  // A small group already in place, distinct from the incoming cells.
  spot(items, 'a-pre', pre, [PRE, p[1], -0.105], [0.224, 0.146, 0.121], '#e163a2', '#a3326e');
  rowOf(items, 'a-pre-plate', pre, [], [], '#f58fb9', '#b13b76', 5, i => {
    const x = PRE + (i < 3 ? (i - 1) * 0.136 : (i - 3.5) * 0.141);
    return { c: [x, p[1] + (i < 3 ? -0.054 : 0.058), 0.018], a: i * 0.04, r: [0.071, 0.067, 0.034] };
  }, '#9e2867', 0.14, 0.054);
  spot(items, 'a-pit', pit, [NODE, yNode + 0.3, -0.026], [0.109, 0.144, 0.027], '#253e73', '#1d234d', [primitive]);
  pts[pre] = add(p, [0, -0.044, 0.043]);
  pts[primitive] = [NODE + 0.18, yNode + 0.28, 0.061];
  pts[pit] = [NODE, yNode + 0.314, 0.012];
  pts[ecto[0]] = [-0.81, sagArc(-0.81) + ECT, 0.046];
  pts[endo[0]] = [0.91, sagArc(0.91) + END, 0.046];
  pts[meso[0]] = [2.4, sagArc(2.4), -0.32];
  const groove = 'ildo-primitiboa';
  const grooveMesh = cachedMesh('not-streak', [], () => tube(Array.from({ length: 14 }, (_, i): V3 => {
    const x = NODE + 0.21 + 1.05 * i / 13;
    return [x, sagArc(x) + ECT + 0.123 - dip(x), -0.006];
  }), { radius: () => 0.041, ref: [0, 0, 1], sides: 12 }));
  items.push({ key: 'a-groove', id: groove, mesh: grooveMesh, color: '#5965b9', deep: '#2c2d6e', outline: false, calm: true });
  pts[groove] = [2.5, sagArc(2.5) + ECT + 0.141, 0.03];

  if (s.canal > 0.002) {
    const m = identity();
    m[0] = s.canal;
    m[12] = NODE;
    m[13] = yNode;
    items.push({ key: 'a-canal', id: canalId, groups: [pit], color: NOTO.canal, deep: '#2c84ba',
      tissue: 'membrane', calm: true, outline: false, matrix: m, mesh: cachedMesh('not-canal', [], () =>
        grid(16, 22, (u, v) => [(u - 0.5) * (0.18 + 0.05 * Math.cos(v * Math.PI * 2)), lerp(-0.49, 0.47, v),
          0.013 + 0.016 * Math.sin(u * Math.PI)])) });
    pts[canalId] = [NODE, yNode - 0.07, 0.032];
    pts['canal-top'] = [NODE, yNode + 0.47, 0.036];
    pts['canal-base'] = [NODE, yNode - 0.49, 0.036];
  }
  if (s.count > 0.01) {
    const groups = [cellsId];
    const count = Math.ceil(s.count);
    const color = s.id === 'notokorda' ? NOTO.notochord : NOTO.plate;
    rowOf(items, 'a-cord', s.id, groups, [s.count, s.y, s.plate, s.rod], color, '#73349d', count, i => {
      const { pos, scale } = s.column[i];
      return { c: pos, a: -0.02 * pos[0], r: [Math.max(0.003, Math.min(0.119, (NODE - 0.13 - s.front) / count * 0.53)) * scale,
        scale * (0.096 + 0.076 * s.rod), 0.04] };
    }, NOTO.nucleus, 0.23, 0.05);
    const at = (i: number) => add(s.column[i].pos, [0, 0, 0.054]);
    pts[cellsId] = at(0);
    pts[s.id] = at(Math.min(count - 1, 4));
    pts['first-cell'] = at(0);
    if (count > FOLLOW && s.column[FOLLOW].scale > 0.68) {
      pts['follow-cell'] = at(FOLLOW);
      spot(items, 'a-follow', s.id, at(FOLLOW), [0.046, 0.047, 0.008], NOTO.trace, '#c18532', groups);
    }
    if (s.rod > 0.1) {
      // A solid axial core from the node to the caudal border of the
      // prechordal plate. There is deliberately no continuation caudally.
      const centre = Array.from({ length: 28 }, (_, i): V3 => {
        const x = lerp(FIRST - 0.045, NODE - 0.18, i / 27);
        return [x, sagArc(x) + s.y, -0.105];
      });
      const mesh = cachedMesh('not-long-core', [s.y, s.rod], () => tube(centre, {
        radius: () => 0.147 * s.rod, ref: [0, 0, 1], sides: 18, capStart: true, capEnd: true,
      }));
      items.push({ key: 'a-core', id: 'notokorda', groups, mesh, color, deep: '#6f2798', calm: true, outline: false });
    }
  }
  if (cut > 0.001) {
    items.push({ key: 'a-guide', mesh: cachedMesh('not-b-guide', [], () => grid(4, 4, (u, v) =>
      [B, lerp(-0.58, 0.89, v), lerp(-1.65, 0.11, u)])),
      color: '#ffcb79', deep: '#ef975e', tissue: 'membrane', opacity: 0.28 * cut, outline: false, quiet: true });
  }
  if (s.induce > 0.01) {
    const m = identity();
    m[0] = s.induce;
    m[12] = -0.45 * (1 - s.induce);
    items.push({ key: 'a-response', id: ecto[0], mesh: cachedMesh('not-response', [], () =>
      grid(40, 4, (u, v) => {
        const x = lerp(PRE - 0.07, NODE - 0.38, u);
        return [x, sagArc(x) + ECT + 0.128 + 0.037 * Math.sin(v * Math.PI), -v * 0.31];
      })), color: '#8ae4fe', deep: '#4063b8', tissue: 'neural', matrix: m, calm: true, outline: false });
  }
  return { items, pts };
}

/** B. Both endoderm margins, the rolling cells and the solid centre
 * are evaluated at exactly the same instant, in local transverse space. */
function transverse(s: NotoState) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const width = 2.42;
  const lane = sagArc(B);
  const xAt = (u: number, v: number) => (u * 2 - 1) * width * (1 - 0.095 * v);
  const zAt = (v: number) => -v * 1.61;
  const ectY = (x: number) => transverseArc(x) + ECT + 0.074 * gauss(x, 0.43);
  layer(items, 'b-ecto', ecto, [], 27, 0.143, (u, v) => {
    const x = xAt(u, v);
    return [x, ectY(x) - 0.044 * v, zAt(v)];
  });
  for (const sign of sides) {
    const x = (u: number, v: number, near: number) => sign * lerp(near, xAt(1, v), sign > 0 ? u : 1 - u);
    layer(items, 'b-endo' + sign, endo, [s.gap], 13, 0.084, (u, v) => {
      const px = x(u, v, s.gap);
      return [px, END + transverseArc(px) - 0.044 * v, zAt(v)];
    });
    const shoulder = 0.32 + s.plate * 0.18 - s.rod * 0.16;
    layer(items, 'b-meso' + sign, meso, [shoulder], 9, 0.133, (u, v) => {
      const px = x(u, v, shoulder);
      return [px, transverseArc(px) - 0.024 * Math.cos(px * 5) - 0.044 * v, zAt(v)];
    });
    pts[sign < 0 ? 'margin-left' : 'margin-right'] = [sign * s.gap, END + transverseArc(s.gap), 0.052];
  }
  pts[ecto[0]] = [0.34, ectY(0.34), 0.047];
  pts[endo[0]] = [-0.73, END + transverseArc(-0.73), 0.047];
  pts[meso[0]] = [1.32, transverseArc(1.32) - 0.023, 0.044];

  if (s.cross > 0.002) {
    const cells = s.row.filter(cell => cell.scale > 0.004);
    const groups = [cellsId];
    const color = s.id === 'notokorda' ? NOTO.notochord : NOTO.plate;
    // The ribbons behind the cut turn with each cell from rostral to
    // caudal. One draw call for every column along the midline together.
    const deps = [s.plate, s.rod, s.lift, s.cross, cells.length];
    const size = (i: number) => (i >= 6 ? 0.088 : lerp(0.086, 0.084, s.rod)) * cells[i].scale;
    const shafts = cachedMesh('not-shafts', deps, () => merge(cells.map(({ pos: [x, y] }, i) =>
      tube([[x, y, -0.003], [x, y - 0.019, -0.78], [x, y - 0.044, zAt(1)]], {
        radius: () => size(i), ref: [0, 1, 0], sides: 14, capEnd: true,
      }))));
    items.push({ key: 'b-axial', id: s.id, groups, mesh: shafts, color, deep: '#753e9a', outline: false, calm: true });
    rowOf(items, 'b-row', s.id, groups, deps, color, '#753e9a', cells.length, i => {
      const { pos, angle, scale } = cells[i];
      return { c: pos, a: angle, r: [size(i), (0.092 + s.rod * 0.017) * scale, 0.035] };
    }, NOTO.nucleus, 0.37, 0.06);
    const last = cells[5].pos;
    pts['follow-cell'] = [last[0], last[1], 0.068];
    spot(items, 'b-follow', s.id, pts['follow-cell'], [0.036, 0.042, 0.009], NOTO.trace, '#c18532', groups);
    pts[s.id] = add(cells[1].pos, [0, 0, 0.043]);
    pts[cellsId] = pts[s.id];
    const fill = seg(s.rod, 0.54, 1);
    if (fill > 0.001) {
      const centre = lerp(END + 0.173, 0.014, s.lift) + lane;
      const core = cachedMesh('not-core', [fill, centre], () => {
        const radius = 0.231 * fill;
        const wall = tube([[0, centre, 0], [0, centre - 0.044, -1.61]], {
          radius: () => radius, ref: [0, 1, 0], sides: 32, capEnd: true,
        });
        const disc = grid(32, 4, (u, v) => [radius * v * Math.cos(u * Math.PI * 2),
          centre + radius * v * Math.sin(u * Math.PI * 2), 0.032 * (1 - v * v)], [0, centre, 1]);
        return merge([wall, disc]);
      });
      items.push({ key: 'b-solid', id: 'notokorda', groups, mesh: core, color: '#b365de', deep: '#843491', outline: false, calm: true });
      pts['rod-centre'] = [0, centre, 0.032];
    }
  }
  return { items, pts };
}

const mapB = (p: V3): V3 => [B + p[2], p[1], -p[0]];
// Rigid transform for a transverse section into the sagittal reference.
// World +X points caudally, so the observer stands at +X looking cranially.
const crossFrame = (m?: M4) => {
  const frame = new Float32Array([0, 0, -1, 0, 0, 1, 0, 0, 1, 0, 0, 0, B, 0, 0, 1]);
  if (!m) return frame;
  frame[2] *= m[0]; frame[5] *= m[5]; frame[8] *= m[10];
  frame.set(mapB([m[12], m[13], m[14]]), 12);
  return frame;
};
export function notochordModel(t: number, reduced = false) {
  const s = notochordState(t);
  const b = reduced ? Number(t >= NB.plate && t < NB.extent)
    : seg(t, 0.466, 0.522) * (1 - seg(t, 0.783, 0.834));
  const cut = (0.55 + 0.45 * seg(t, 0.094, 0.137)) * (1 - seg(t, 0.795, 0.836));
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  if (b < 0.999) {
    const a = sagittal(s, cut);
    Object.assign(pts, a.pts);
    for (const it of a.items) items.push(b < 0.001 ? it : { ...it, opacity: (it.opacity ?? 1) * (1 - b) });
  }
  if (b > 0.001) {
    const cross = transverse(s);
    for (const [k, p] of Object.entries(cross.pts)) {
      if (!pts[k] || b >= 0.5) pts[k] = mapB(p);
    }
    for (const it of cross.items) items.push({ ...it, matrix: crossFrame(it.matrix), opacity: (it.opacity ?? 1) * b });
  }
  return { items, pts, s, b, cut };
}
