import type { V3 } from '@/lib/three-d/math';
import { curve3 } from '@/lib/three-d/mesh';
import { cachedBlob } from '@/lib/three-d/mesh-cache';
import type { F2 } from '@/lib/three-d/profile';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex, routeLength, vesselRouteOf } from '@/components/scenes/week10/model3d';
import { cap2, cellsOf, circ, clamp01, cut, inter, lerp, onPlane, path2, planeSlab, putter, q, ss, uni, type Basis, type Dim } from '@/components/scenes/week23/kit';
import { C24 } from './tones';

/**
 * Topic 22, 3.1 and 3.1.1: a small block of the RIGHT eye's back wall, cut across, its cut face to the side (−x).
 * u runs outwards → inwards: the choroid at the left (u < −1), the cup's outer layer (pigment), the intraretinal
 * space, the inner layer (the retina), the vitreous at the right (u > 0.9): light comes from the right. v along the
 * wall. As in the globe, the eye's front is +z, so u = z.
 *
 * - `space` the intraretinal space (1 at the 5th week, 0 at the 9th: the layers fused).
 * - `nb` the inner layer's cells as neuroblasts (5th week); `split` they sort into the outer and the inner neuroblast
 *   layers. `diff` (3rd month) they become cells: from the inner neuroblast layer the ganglion cells and the bipolar
 *   cells (in the inner nuclear layer), `photo` (6th month) from the outer one the rods and cones.
 * - `axons` the ganglion cells' axons along the inner surface (the nerve fibre layer), towards the optic nerve.
 * - `light` rays from the vitreous through the retina to the rods and cones; `signal` the answer going back:
 *   photoreceptor → bipolar → ganglion → axon. `cones` the cones in their three families (blue, red, green);
 *   `lost` a family missing (colour blindness); `glauc` ganglion cells dying (glaucoma). `flow` is time.
 */

export interface RetinaPose {
  space: number;
  nb: number;
  split: number;
  diff: number;
  photo: number;
  axons: number;
  light: number;
  signal: number;
  cones: number;
  lost: number;
  glauc: number;
  flow: number;
}
export const RETINA0: RetinaPose = { space: 1, nb: 0, split: 0, diff: 0, photo: 0, axons: 0, light: 0, signal: 0, cones: 0, lost: 0, glauc: 0, flow: 0 };
/** The grown retina. */
export const RETINA_ADULT: RetinaPose = { ...RETINA0, space: 0, nb: 1, split: 1, diff: 1, photo: 1, axons: 1 };
export interface RetinaOpts {
  dim?: Dim;
}

/** The slab's plane: u forward (+z), v up (+y); its normal −x (the cut face towards the viewer). */
const BS: Basis = { o: [0, 0, 0], e1: [0, 0, 1], e2: [0, 1, 0] };
/** A point in front of the cut face (the plane's normal is −x, so +w is towards the viewer). */
const P = (u: number, v: number, w = 0.38): V3 => onPlane(BS, u, v, w);
const LO: [number, number] = [-1.5, -1.45];
const HI: [number, number] = [1.3, 1.45];
const HALF = 0.32;
const V0 = -1.3, V1 = 1.3;
const band = (u0: number, u1: number): F2 => inter((u) => Math.max(u0 - u, u - u1), (_u, v) => Math.max(V0 - v, v - V1));

/** Layer bounds (u). */
const CHO: [number, number] = [-1.42, -1.12];
const PIG: [number, number] = [-1.12, -0.98];
const ROW = (n: number, a: number, b: number) => Array.from({ length: n }, (_, i) => lerp(a, b, (i + 0.5) / n));
const COLS = ROW(9, V0 + 0.05, V1 - 0.05);
export const SIGNAL_COLOR = '#63f1c7';
// Follow a single cone from the vitreous side to its outer segment, then
// reverse direction along the bipolar cell and the ganglion cell's axon.
const LIGHT_LINE: [number, number][] = [[1.12, 0.17], [0.8, 0.12], [0, 0.09], [-0.75, 0.085]];
const SIGNAL_LINE: [number, number][] = [[-0.75, 0.085], [-0.42, 0.085], [-0.29, 0.085], [-0.22, 0], [0.02, 0], [0.32, 0.02], [0.48, 0], [0.56, 0], [0.66, -0.04], [0.71, V0 + 0.05]];
export const incidentLight = LIGHT_LINE.map(([u, v]) => P(u, v, 0.4));
export const retinalSignal = SIGNAL_LINE.map(([u, v]) => P(u, v, 0.4));

export function retinaModel(pose: RetinaPose, o: RetinaOpts) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const put = putter(items, o.dim, 'neural');
  // Cells stand a little proud of the layer they lie in (`lift`), so the cut face never shows two coincident faces.
  const slab = (key: string, deps: readonly number[], f: F2, h = 0.01, lift = 0) => planeSlab(`re24-${key}`, deps, BS, f, LO, HI, HALF + lift, h);
  const space = q(clamp01(pose.space), 12);
  const nb = q(clamp01(pose.nb), 8);
  const split = q(clamp01(pose.split), 8);
  const diff = q(clamp01(pose.diff), 8);
  const photo = q(clamp01(pose.photo), 8);
  const axons = q(clamp01(pose.axons), 8);
  const cones = clamp01(pose.cones);
  const glauc = q(clamp01(pose.glauc), 6);

  // The choroid (vascular) and the pigment layer (the cup's outer layer).
  const VES = uni(...[-0.9, -0.1, 0.7].map((v) => circ(-1.27, v, 0.09)));
  put('cho', 'koroidea', slab('cho', [], cut(band(CHO[0], CHO[1]), VES)), C24.choroid, C24.choroidDeep, { tissue: 'vessel', groups: ['ubea'] });
  put('cho-v', 'koroidea', slab('chov', [], VES, 0.008, 0.015), C24.artery, C24.arteryDeep, { tissue: 'vessel', groups: ['ubea'] });
  pts['koroidea'] = P(-1.32, 0.35);
  put('pig', 'pigmentu-geruza', slab('pig', [], band(PIG[0], PIG[1])), C24.pigment, C24.pigmentDeep, { tissue: 'epithelium', groups: ['koparen-kanpoko-geruza'] });
  pts['pigmentu-geruza'] = P(-1.05, 1.0);
  pts['koparen-kanpoko-geruza'] = pts['pigmentu-geruza'];
  // The intraretinal space between the cup's layers.
  const gap = 0.22 * space;
  const IN0 = PIG[1] + gap;
  if (space > 0.02) {
    put('gap', 'erretinaren-barrunbea', slab(`gap${space}`, [], band(PIG[1], IN0), 0.008), '#d8d4f4', '#6a6488', { tissue: 'membrane', opacity: 0.55 });
    pts['erretinaren-barrunbea'] = P(PIG[1] + gap / 2, -0.95);
  }
  // The inner layer (the retina proper): its ground.
  const IN1 = 0.85;
  const ground = mixHex(C24.retina, '#efe8fa', 0.55 + 0.25 * diff);
  put('inner', 'erretina', slab(`in${space}`, [], band(IN0, IN1), 0.012), ground, C24.retinaDeep, { tissue: 'neural', groups: ['koparen-barneko-geruza', 'ikusmen-erretina'] });
  pts['erretina'] = P(0.75, 1.1);
  pts['koparen-barneko-geruza'] = pts['erretina'];

  // Neuroblasts: one crowd at first, then two layers (outer, inner).
  const nbFade = 1 - ss(0.2, 0.9, diff);
  if (nb > 0.02 && nbFade > 0.02) {
    const outerU = lerp(-0.4, -0.62, split), innerU = lerp(0.15, 0.3, split);
    const rows = (u: number, n: number, jit: number) => COLS.flatMap((v, i) => Array.from({ length: n }, (_, j) => circ(u + (j - (n - 1) / 2) * 0.17 + Math.sin(i * 3.1 + j) * jit, v + Math.cos(i * 2.3 + j) * 0.04, 0.065)));
    const mixed = rows(lerp(-0.15, outerU, split), 3, 0.06).concat(rows(lerp(-0.15, innerU, split), 3, 0.06));
    const NB = inter(uni(...mixed), band(IN0 + 0.03, IN1 - 0.05));
    put('nb', 'neuroblastoak', slab(`nb${split}${space}`, [], NB, 0.01, 0.02), mixHex('#8a6ad8', C24.retina, 0.3), C24.retinaDeep, { tissue: 'neural', opacity: nb * nbFade });
    pts['neuroblastoak'] = P(lerp(-0.15, innerU, split), 0.18);
    if (split > 0.02) {
      // Between two rows of cells (the dots stand in front of the band).
      const gapV = (COLS[3] + COLS[4]) / 2;
      pts['kanpoko-neuroblasto-geruza'] = P(outerU, gapV);
      pts['barneko-neuroblasto-geruza'] = P(innerU, gapV);
      put('nb-o', 'kanpoko-neuroblasto-geruza', slab(`nbo${split}`, [], inter(band(outerU - 0.27, outerU + 0.27), band(IN0, IN1)), 0.012, 0.01), mixHex(C24.retina, '#ffffff', 0.4), C24.retinaDeep, { tissue: 'neural', opacity: 0.55 * nbFade * split, calm: true });
      put('nb-i', 'barneko-neuroblasto-geruza', slab(`nbi${split}`, [], band(innerU - 0.27, innerU + 0.27), 0.012, 0.01), mixHex(C24.retina, '#ffffff', 0.4), C24.retinaDeep, { tissue: 'neural', opacity: 0.55 * nbFade * split, calm: true });
    }
  }

  // The differentiated cells. Rods and cones lie against the pigment layer (their nuclei in the outer layer); the
  // bipolar cells in the middle; the ganglion cells innermost, their axons along the inner surface.
  const lostCols = new Set<number>();
  if (glauc > 0.02) for (const i of [3, 4, 5].slice(0, Math.max(1, Math.round(glauc * 3)))) lostCols.add(i);
  if (photo > 0.02) {
    const g = ss(0, 1, photo);
    const RODS: F2[] = [], CONES: F2[][] = [[], [], []], NUC: F2[] = [];
    COLS.forEach((v, i) => {
      for (const dv of [-0.085, 0.085]) {
        const vv = v + dv;
        if (i % 2 === 0 && dv > 0) {
          // A cone: wide base tapering towards the pigment layer.
          CONES[(i / 2) % 3].push(cap2(-0.52, vv, lerp(-0.52, -0.92, g), vv, 0.055, 0.02));
        } else RODS.push(cap2(-0.5, vv, lerp(-0.5, -0.97, g), vv, 0.026, 0.026));
        NUC.push(circ(-0.42, vv, 0.045), cap2(-0.53, vv, -0.31, vv, 0.014), circ(-0.31, vv, 0.025));
      }
    });
    put('rods', 'bastoiak', slab(`rods${photo}`, [], uni(...RODS), 0.008, 0.025), C24.rod, '#3a4250', { tissue: 'neural', groups: ['foto-hartzaileak'] });
    const coneCols = ['#4a7ae8', '#e0505a', '#4ab86a'];
    CONES.forEach((list, f) => {
      const gone = pose.lost > 0.5 && f === 1;
      const col = mixHex(C24.cone, coneCols[f], cones);
      put(`cones${f}`, 'konoak', slab(`cones${f}${photo}`, [], uni(...list), 0.008, 0.025), gone ? mixHex(col, '#9a9090', 0.85) : col, '#5a1a2a', { tissue: 'neural', groups: ['foto-hartzaileak'], opacity: gone ? 0.35 : 1 });
    });
    put('nuc', 'foto-hartzaileak', slab(`nuc${photo}`, [], uni(...NUC), 0.008, 0.03), mixHex(C24.rod, '#5a5a8a', 0.4), '#2a2a4a', { tissue: 'neural', opacity: g, groups: ['konoak', 'bastoiak', 'kanpoko-neuroblasto-geruza'] });
    pts['bastoiak'] = P(-0.75, COLS[1] - 0.085);
    pts['konoak'] = P(-0.72, COLS[4] + 0.085);
    pts['foto-hartzaileak'] = P(-0.42, COLS[6] - 0.085);
    // The nuclei sit where the outer neuroblast layer was.
    if (!pts['kanpoko-neuroblasto-geruza']) pts['kanpoko-neuroblasto-geruza'] = P(-0.42, COLS[3] + 0.085);
  }
  if (diff > 0.02) {
    const g = ss(0, 1, diff);
    const BIP: F2[] = [], GAN: F2[] = [], DEAD: F2[] = [];
    COLS.forEach((v, i) => {
      BIP.push(circ(0.02, v, 0.06), path2([[-0.22, v], [0.02, v], [0.32, v + 0.02]], 0.014),
        ...[-1, 1].map(s => cap2(-0.22, v, -0.265, v + s * 0.085, 0.012)));
      const cell = uni(circ(0.48, v, 0.09), cap2(0.48, v, 0.36, v + 0.02, 0.018));
      (lostCols.has(i) ? DEAD : GAN).push(cell);
    });
    put('bip', 'zelula-bipolarrak', slab(`bip${diff}`, [], uni(...BIP), 0.008, 0.025), C24.bipolar, '#6a5210', { tissue: 'neural', opacity: g, groups: ['barneko-nukleo-geruza'] });
    put('gan', 'zelula-ganglionarrak', slab(`gan${diff}${glauc}`, [], uni(...GAN), 0.008, 0.025), C24.ganglion, C24.ganglionDeep, { tissue: 'neural', opacity: g, groups: ['barneko-neuroblasto-geruza'] });
    if (DEAD.length) put('dead', 'zelula-ganglionarrak', slab(`dead${glauc}`, [], uni(...DEAD), 0.008, 0.025), '#5a5260', '#1a1820', { tissue: 'neural', opacity: 0.8 });
    pts['zelula-bipolarrak'] = P(0.02, COLS[2]);
    pts['zelula-ganglionarrak'] = P(0.48, COLS[7]);
    pts['barneko-nukleo-geruza'] = P(0.02, COLS[6]);
    if (!pts['barneko-neuroblasto-geruza']) pts['barneko-neuroblasto-geruza'] = P(0.48, COLS[5]);
  }
  if (axons > 0.02) {
    // The nerve fibre layer: each ganglion cell's axon turning down along the inner surface, to the optic nerve.
    const AX: F2[] = [];
    COLS.forEach((v, i) => {
      if (lostCols.has(i)) return;
      AX.push(path2([[0.56, v], [0.66, v - 0.04], [0.7 + 0.012 * (i % 3), lerp(v, V0, axons)]], 0.013));
    });
    put('ax', 'nerbio-zuntzen-geruza', slab(`ax${axons}${glauc}`, [], inter(uni(...AX), band(IN0, IN1 + 0.05)), 0.008, 0.035), C24.nerve, C24.nerveDeep, { tissue: 'nerve', groups: ['nerbio-optikoa'] });
    pts['nerbio-zuntzen-geruza'] = P(0.7, -0.2);
    if (axons > 0.6) pts['nerbio-optikoa'] = P(0.72, V0 + 0.1);
  }
  // The vitreous in front (the ground).
  put('vit', 'gorputz-beirakara', slab('vit', [], band(IN1, 1.25), 0.02), C24.vitreous, C24.vitreousDeep, { tissue: 'membrane', opacity: 0.5, ground: true });
  pts['gorputz-beirakara'] = P(1.1, 1.05);

  // Light from the vitreous to the photoreceptors; the signal back to the ganglion cells and along their axons.
  // Fade the incoming rays once the response starts so that the two
  // directions can be compared without travelling particles crossing.
  const light = clamp01(pose.light) * (1 - ss(0, 0.12, pose.signal));
  if (light > 0.01) {
    // The rays held still too (the flat picture has no stream): thin lines on the cut face.
    const RAYS = uni(...[COLS[2], COLS[6]].map((v) => path2([[1.4, v + 0.3], [0.8, v + 0.1], [-0.1, v], [-0.75, v - 0.06]], 0.022)));
    put('rays', 'argi-izpiak', slab(`rays`, [], RAYS, 0.008, 0.045), C24.light, C24.lightDeep, { tissue: 'membrane', opacity: 0.6 * light });
    for (const [k, v] of [[0, COLS[2]], [1, COLS[6]]] as const) {
      const route = vesselRouteOf(curve3([P(1.4, v + 0.3, 0.45), P(0.8, v + 0.1, 0.45), P(-0.1, v, 0.45), P(-0.75, v - 0.06, 0.45)], 16));
      items.push({ key: `light${k}`, id: 'argi-izpiak', mesh: cachedBlob({ center: [0, 0, 0], radii: [0.03, 0.03, 0.09], rings: 6, sides: 8 }), color: C24.light, deep: C24.lightDeep, tissue: 'membrane', stream: { route, phase: pose.flow * (1.4 / routeLength(route)), grow: light, ...cellsOf(6, 0) } });
    }
    pts['argi-izpiak'] = P(1.1, COLS[6] + 0.2);
  }
  const signal = clamp01(pose.signal);
  if (signal > 0.01) {
    put('sig', 'informazioa', slab('sig', [], path2(SIGNAL_LINE, 0.022), 0.008, 0.045), SIGNAL_COLOR, '#146955', { tissue: 'membrane', opacity: 0.6 * signal });
    pts['informazioa'] = P(0.22, 0);
  }
  return { items, pts };
}

/** Landmarks (sites.ts): the middle of the slab's cut face. */
export const RETINA_MID: V3 = [0, 0, 0];
