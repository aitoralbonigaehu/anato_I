import type { V3 } from '@/lib/three-d/math';
import { curve3 } from '@/lib/three-d/mesh';
import { cachedBlob } from '@/lib/three-d/mesh-cache';
import { mergeParts, vessel, type Parts } from '@/lib/three-d/organic';
import type { F2 } from '@/lib/three-d/profile';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex, routeLength, vesselRouteOf } from '@/components/scenes/week10/model3d';
import { cellsOf, clamp01, cut, ell, inter, path2, prism, putter, q, shell, uni, type Dim } from './kit';
import { C23 } from './tones';

/**
 * Topic 21 (the ear), 2.1.2: the balance sensors opened, side by side (schematic, much enlarged).
 *
 * Left, an AMPULLA cut along its canal: the crest on its floor with hair cells whose cilia stand in the cupula (a
 * jelly), endolymph in the canal. `rot` (−1..1) the head turning: the endolymph lags, pushes the cupula over and the
 * cilia bend to one side or the other (2.1.2/p8).
 * Right, a MACULA (one in the utricle, one in the saccule): hair cells whose cilia stand in the otolithic membrane,
 * small stones (otoliths) on it. `tilt` (−1..1) the head bending forward or back: the macula tilts, gravity drags
 * the otoliths and the membrane down the slope and the cilia bend (2.1.2/p10).
 * `vert` (2.1.2/p14): a few otoliths out of place, loose in the canal, tumbling as they please (vertigo). `flow` is time.
 *
 * Frame 'trunk' (x the viewer's right, y up); the cut face at z = +S_LEN.
 */

export interface SensorPose {
  amp: number;
  mac: number;
  rot: number;
  tilt: number;
  vert: number;
  flow: number;
}
export const SENSOR0: SensorPose = { amp: 1, mac: 1, rot: 0, tilt: 0, vert: 0, flow: 0 };
export interface SensorOpts {
  dim?: Dim;
}

export const S_LEN = 0.35;
const SF = S_LEN + 0.03;
const LO: [number, number] = [-4.0, -1.5];
const HI: [number, number] = [3.6, 1.6];
const L = (kps: readonly V3[], n = 12) => curve3(kps as V3[], n);
const DROPS = cellsOf(14, 0.05);

// The ampulla's lumen (the canal coming in from the left, the bulb, on to the utricle at the right).
const A: [number, number] = [-1.8, 0.1];
const AMP_LUMEN = uni(path2([[-3.9, 0.55], [-2.55, 0.42]], 0.24), ell(A[0], A[1], 0.85, 0.78), path2([[-1.05, 0.2], [-0.55, 0.25]], 0.26));
const AMP_WALL = cut(shell((x, y) => AMP_LUMEN(x, y) - 0.07, 0.07), (x) => x + 3.85, (x) => -(x + 0.6));
const CREST = inter(ell(A[0], -0.68, 0.48, 0.3), (x, y) => AMP_LUMEN(x, y) + 0.02);
const HAIR_A = [-2.12, -1.96, -1.8, -1.64, -1.48].map((x) => [x, -0.43 - 0.18 * ((x - A[0]) / 0.48) ** 2] as [number, number]);

// The macula, its pivot (it tilts with the head).
const M: [number, number] = [1.9, -0.62];
const MAC_BASE = inter((x) => Math.abs(x - M[0]) - 1.05, (_x, y) => Math.abs(y - M[1]) - 0.1);
const MAC_LUMEN = ell(M[0], -0.05, 1.55, 1.0);
const MAC_WALL = cut(shell((x, y) => MAC_LUMEN(x, y) - 0.07, 0.07), (_x, y) => -(y - M[1] + 0.05));
const OTO_MEMB = inter((x) => Math.abs(x - M[0]) - 0.98, (_x, y) => Math.abs(y - (M[1] + 0.32)) - 0.15);
const HAIR_M = [-0.75, -0.45, -0.15, 0.15, 0.45, 0.75].map((d) => M[0] + d);
const OTOLITHS = [-0.85, -0.62, -0.4, -0.18, 0.05, 0.28, 0.5, 0.72, 0.92].map((d, i) => [M[0] + d, M[1] + 0.52 + (i % 2) * 0.05] as [number, number]);

/** A rotation by `a` about (px, py), then a slide `s` along the rotated x: a column-major 4×4. */
function tiltM(a: number, px: number, py: number, s = 0): Float32Array {
  const c = Math.cos(a), si = Math.sin(a);
  const m = new Float32Array(16);
  m[0] = c; m[1] = si; m[4] = -si; m[5] = c; m[10] = 1; m[15] = 1;
  m[12] = px - c * px + si * py + c * s;
  m[13] = py - si * px - c * py + si * s;
  return m;
}

export function sensorModel(pose: SensorPose, o: SensorOpts) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const put = putter(items, o.dim, 'epithelium');
  const at = (x: number, y: number): V3 => [x, y, SF];

  // ——— the ampulla ———
  const amp = clamp01(pose.amp);
  if (amp > 0.01) {
    const rot = Math.max(-1, Math.min(1, pose.rot));
    const rq = q(rot, 12);
    put('a-lumen', 'endolinfa', prism('se23-a-lumen', [], AMP_LUMEN, LO, HI, -S_LEN, S_LEN - 0.06, 0.012), mixHex(C23.endolymph, '#ffffff', 0.15), C23.endolymphDeep, { tissue: 'membrane', opacity: amp });
    put('a-wall', 'anpuluak', prism('se23-a-wall', [], AMP_WALL, LO, HI, -S_LEN, S_LEN, 0.012), C23.utricle, C23.utricleDeep, { tissue: 'membrane', groups: ['hodi-erdizirkularrak'], opacity: amp });
    put('crest', 'anpuluak', prism('se23-crest', [], CREST, LO, HI, -S_LEN, S_LEN, 0.012), mixHex('#f6d2c8', C23.hair, 0.35), C23.hairDeep, { tissue: 'epithelium', opacity: amp });
    // The cupula: a jelly dome on the crest, pushed over by the endolymph.
    const shear = 0.38 * rq;
    const CUP: F2 = (x, y) => ell(A[0], -0.08, 0.36, 0.62)(x - shear * Math.max(0, y + 0.45), y);
    put('cupula', 'kupula-anpularra', prism('se23-cup', [rq], inter(CUP, (x, y) => -CREST(x, y) - 0.0), LO, HI, -S_LEN * 0.7, S_LEN - 0.02, 0.012), C23.cupula, '#7a93a8', { tissue: 'membrane', opacity: 0.85 * amp });
    pts['kupula-anpularra'] = at(A[0] + shear * 0.5, 0.25);
    // Hair cells and their cilia (into the cupula, bent with it).
    const cells = HAIR_A.map(([x, y]) => cachedBlob({ center: [x, y, SF - 0.05], radii: [0.07, 0.09, 0.07], rings: 8, sides: 10 }));
    put('a-hair', 'zelula-ziliatuak', mergeParts(cells.map((m) => ({ mesh: m, hit: m }))), C23.hair, C23.hairDeep, { tissue: 'epithelium', groups: ['anpuluak'], opacity: amp });
    const cil: Parts[] = [];
    for (const [x, y] of HAIR_A) for (const dz of [-0.04, 0.04]) {
      const h = 0.62;
      const v = vessel(L([[x, y + 0.06, SF - 0.05 + dz], [x + shear * 0.25, y + h * 0.5, SF - 0.05 + dz], [x + shear * 0.62, y + h, SF - 0.05 + dz]], 8), { r0: 0.014, r1: 0.01, sides: 5, n: 8 });
      if (v) cil.push(v);
    }
    put('a-cilia', 'zelula-ziliatuak', mergeParts(cil), mixHex(C23.hair, '#ffffff', 0.25), C23.hairDeep, { tissue: 'epithelium', groups: ['anpuluak', 'kupula-anpularra'], opacity: amp });
    pts['anpuluak'] = at(A[0] + 0.55, 0.72);
    pts['zelula-ziliatuak'] = at(HAIR_A[2][0], HAIR_A[2][1]);
    pts['endolinfa'] = at(-3.2, 0.5);
    pts['hodi-erdizirkularrak'] = at(-3.4, 0.52);
    // The endolymph moving along the canal while the head turns.
    if (Math.abs(rot) > 0.02) {
      const r = vesselRouteOf(L(rot > 0 ? [[-3.9, 0.55, SF - 0.1], [-2.6, 0.45, SF - 0.1], [-1.8, 0.45, SF - 0.1], [-0.6, 0.25, SF - 0.1]] : [[-0.6, 0.25, SF - 0.1], [-1.8, 0.45, SF - 0.1], [-2.6, 0.45, SF - 0.1], [-3.9, 0.55, SF - 0.1]], 20));
      items.push({ key: 'a-flow', id: 'endolinfa', mesh: cachedBlob({ center: [0, 0, 0], radii: [0.05, 0.05, 0.04], rings: 6, sides: 8 }), color: '#5fb8e8', deep: C23.endolymphDeep, tissue: 'membrane', stream: { route: r, phase: pose.flow * (0.9 / routeLength(r)), grow: Math.min(1, Math.abs(rot) * 2) * amp, ...DROPS } });
    }
    // Vertigo: loose otoliths tumbling in the canal.
    const vert = clamp01(pose.vert);
    if (vert > 0.01) {
      const r = vesselRouteOf(L([[-3.6, 0.5, SF - 0.08], [-3.2, 0.32, SF - 0.08], [-2.9, 0.68, SF - 0.08], [-2.5, 0.28, SF - 0.08], [-2.1, 0.75, SF - 0.08], [-2.6, 0.55, SF - 0.08], [-3.3, 0.7, SF - 0.08], [-3.6, 0.5, SF - 0.08]], 40));
      items.push({ key: 'loose', id: 'otolitoak', mesh: cachedBlob({ center: [0, 0, 0], radii: [0.08, 0.06, 0.06], rings: 6, sides: 6 }), color: C23.otolith, deep: '#8a8a7a', tissue: 'bone', stream: { route: r, phase: pose.flow * (0.7 / routeLength(r)), grow: vert, ...cellsOf(4, 0.08) } });
    }
  }

  // ——— the macula ———
  const mac = clamp01(pose.mac);
  if (mac > 0.01) {
    const tilt = Math.max(-1, Math.min(1, pose.tilt));
    const a = tilt * 0.38;
    const slide = -Math.sin(a) * 0.55;
    const R = tiltM(a, M[0], M[1]);
    const RS = tiltM(a, M[0], M[1], slide);
    const tm = { matrix: R };
    put('m-lumen', 'endolinfa', prism('se23-m-lumen', [], inter(MAC_LUMEN, (_x, y) => M[1] - 0.05 - y), LO, HI, -S_LEN, S_LEN - 0.06, 0.012), mixHex(C23.endolymph, '#ffffff', 0.15), C23.endolymphDeep, { tissue: 'membrane', opacity: mac, ...tm });
    put('m-wall', 'utrikulua', prism('se23-m-wall', [], MAC_WALL, LO, HI, -S_LEN, S_LEN, 0.012), C23.utricle, C23.utricleDeep, { tissue: 'membrane', groups: ['sakulua'], opacity: mac, ...tm });
    put('m-base', 'makulak', prism('se23-m-base', [], MAC_BASE, LO, HI, -S_LEN, S_LEN, 0.012), mixHex('#f6d2c8', C23.hair, 0.35), C23.hairDeep, { tissue: 'epithelium', opacity: mac, ...tm });
    const cells = HAIR_M.map((x) => cachedBlob({ center: [x, M[1] + 0.17, SF - 0.05], radii: [0.08, 0.08, 0.07], rings: 8, sides: 10 }));
    put('m-hair', 'zelula-ziliatuak', mergeParts(cells.map((m) => ({ mesh: m, hit: m }))), C23.hair, C23.hairDeep, { tissue: 'epithelium', groups: ['makulak'], opacity: mac, ...tm });
    const sq = Math.round(slide * 40) / 40;
    const cil: Parts[] = [];
    for (const x of HAIR_M) for (const dz of [-0.04, 0.04]) {
      const v = vessel(L([[x, M[1] + 0.23, SF - 0.05 + dz], [x + sq * 0.35, M[1] + 0.33, SF - 0.05 + dz], [x + sq * 0.8, M[1] + 0.42, SF - 0.05 + dz]], 6), { r0: 0.013, r1: 0.01, sides: 5, n: 6 });
      if (v) cil.push(v);
    }
    put('m-cilia', 'zelula-ziliatuak', mergeParts(cil), mixHex(C23.hair, '#ffffff', 0.25), C23.hairDeep, { tissue: 'epithelium', groups: ['makulak', 'otolito-mintza'], opacity: mac, ...tm });
    put('oto-memb', 'otolito-mintza', prism('se23-oto-m', [], OTO_MEMB, LO, HI, -S_LEN * 0.7, S_LEN - 0.02, 0.012), C23.cupula, '#7a93a8', { tissue: 'membrane', opacity: 0.85 * mac, matrix: RS });
    const stones = OTOLITHS.map(([x, y], i) => cachedBlob({ center: [x, y, SF - 0.1 - (i % 3) * 0.08], radii: [0.1, 0.07, 0.08], rings: 6, sides: 6 }));
    put('otoliths', 'otolitoak', mergeParts(stones.map((m) => ({ mesh: m, hit: m }))), C23.otolith, '#8a8a7a', { tissue: 'bone', opacity: mac, matrix: RS });
    const p = (x: number, y: number, s = 0): V3 => {
      const c = Math.cos(a), si = Math.sin(a);
      const lx = x - M[0] + s, ly = y - M[1];
      return [M[0] + c * lx - si * ly, M[1] + si * lx + c * ly, SF];
    };
    pts['makulak'] = p(M[0] - 0.95, M[1] - 0.02);
    pts['otolito-mintza'] = p(M[0] + 0.62, M[1] + 0.3, slide);
    pts['otolitoak'] = p(M[0] + 0.05, M[1] + 0.53, slide);
    pts['utrikulua'] = p(M[0] + 1.0, M[1] + 1.05);
    if (!pts['zelula-ziliatuak']) pts['zelula-ziliatuak'] = p(HAIR_M[0], M[1] + 0.17);
    if (!pts['endolinfa']) pts['endolinfa'] = p(M[0] + 0.6, M[1] + 0.95);
  }
  return { items, pts };
}

export const SENSOR_AMP_AT: V3 = [A[0], A[1], 0];
export const SENSOR_CENTER: V3 = [0, 0, 0];
