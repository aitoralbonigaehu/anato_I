import type { V3 } from '@/lib/three-d/math';
import type { Mesh } from '@/lib/three-d/mesh';
import { arcLengths, mergeParts, pointAt, vessel, type Parts } from '@/lib/three-d/organic';
import { fillLoops } from '@/lib/three-d/profile';
import { deform, deformBy, partition } from '@/lib/three-d/sdf';
import { clamp01, lerp, ss } from '@/components/scenes/week23/kit';

// 3.3.1: local separation in the upper posterior wall of the retained hemisphere.
// Measure angular distance from the same meridian at every depth. Both faces of
// the neural retina move together, leaving the pigment layer against the choroid.
const angle = 1.13;
const up = Math.sin(angle), back = -Math.cos(angle);
const alignment = ([x, y, z]: V3) => (y * up + z * back) / (Math.sqrt(x * x + y * y + z * z) || 1);
const edge = Math.cos(0.41);

export function retinalPoint(p: V3, det: number): V3 {
  const a = alignment(p);
  if (!det || a <= edge) return p;
  const [x, y, z] = p;
  const r = Math.sqrt(x * x + y * y + z * z);
  // Quadratic falloff gives zero slope at the attached rim. Taper the
  // displacement inside the vitreous so the cut cannot fold through itself.
  const scale = 1 - 0.18 * det * ((a - edge) / (1 - edge)) ** 2 * ss(0.42, 0.9, r) / r;
  return [x * scale, y * scale, z * scale];
}

// The upper vitreous cut becomes concave as the retina lifts. Retriangulate
// its outline so old chords cannot cover the retina in the image or hit test.
export function vitreousSection(rest: Mesh, det: number): Mesh {
  const gel = deform(rest, p => retinalPoint(p, det));
  const { pos, idx } = gel;
  // The lens ligaments divide the cut into several loops. Recover the rim
  // from unpaired edges, keeping each loop separate.
  const count = pos.length / 3;
  const edges = new Set<number>();
  const triangles: number[] = [];
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i], b = idx[i + 1], c = idx[i + 2];
    if (rest.nrm[3 * a] > -0.99999 || pos[3 * a + 1] + pos[3 * b + 1] + pos[3 * c + 1] <= 0) {
      triangles.push(a, b, c);
      continue;
    }
    for (const [u, v] of [[a, b], [b, c], [c, a]]) {
      if (!edges.delete(v * count + u)) edges.add(u * count + v);
    }
  }
  const next = new Map<number, number>();
  for (const e of edges) next.set(Math.floor(e / count), e % count);
  for (const start of next.keys()) {
    const loop: number[] = [];
    for (let i = start; next.has(i);) {
      loop.push(i);
      const j = next.get(i)!;
      next.delete(i);
      i = j;
    }
    const { tris } = fillLoops([loop.map(i => [pos[3 * i + 2], pos[3 * i + 1]])]);
    for (const i of tris) triangles.push(loop[i]);
  }
  return { ...gel, idx: new Uint32Array(triangles) };
}

const regions = new WeakMap<Mesh, [Mesh, Mesh]>();
// The generic flat cap is triangulated by chords. A chord can span the whole
// bulge and turn inside out when the tissue lifts. Stitch the two arcs of
// the superior cut in angular order, retaining the exact original rim vertices.
function radialCap(mesh: Mesh): Mesh {
  const { pos, nrm, idx } = mesh;
  const inner: number[] = [], outer: number[] = [], triangles: number[] = [];
  const onFace = (i: number) => nrm[3 * i] < -0.99999 && pos[3 * i + 1] > 0;
  const arc = (i: number) => Math.atan2(pos[3 * i + 1], -pos[3 * i + 2]);
  for (let i = 0; i < pos.length / 3; i++) {
    if (!onFace(i)) continue;
    const ring = Math.hypot(pos[3 * i + 1], pos[3 * i + 2]) < 0.985 ? inner : outer;
    ring.push(i);
  }
  for (let i = 0; i < idx.length; i += 3) {
    if (!onFace(idx[i])) triangles.push(idx[i], idx[i + 1], idx[i + 2]);
  }
  for (const ring of [inner, outer]) ring.sort((a, b) => arc(a) - arc(b));
  let i = 0, j = 0;
  while (i + 1 < inner.length || j + 1 < outer.length) {
    const advanceInside = j + 1 === outer.length || (i + 1 < inner.length && arc(inner[i + 1]) < arc(outer[j + 1]));
    const next = advanceInside ? inner[i + 1] : outer[j + 1];
    triangles.push(inner[i], next, outer[j]);
    if (advanceInside) i++;
    else j++;
  }
  return { ...mesh, idx: new Uint32Array(triangles) };
}

export function retinalSection(rest: Mesh, det: number) {
  if (!det) return { attached: rest };
  let pair = regions.get(rest);
  if (!pair) {
    pair = partition(radialCap(rest), p => alignment(p) > edge);
    regions.set(rest, pair);
  }
  const [patch, attached] = pair;
  const detached = deformBy(patch, [det], p => retinalPoint(p, det));
  const anchor = retinalPoint([0, 0.985 * up, 0.985 * back], det);
  return { attached, detached, anchor };
}

// 6: the central vessels enter through the nerve, then fork along the
// inner retinal surface. The two fans are offset for the sagittal cut.
export function retinalVessels(side: 1 | -1, growth: number, det: number) {
  const radius = 0.925;
  const surface = (arc: number, turn: number): V3 => {
    const h = radius * Math.sin(arc);
    return retinalPoint([h * Math.sin(turn), side * h * Math.cos(turn), -radius * Math.cos(arc)], det);
  };
  const arcAt = (i: number) => 0.23 + i * 0.055;
  const trunk: V3[] = [[-0.045, side * 0.052, -2.25], [-0.045, side * 0.052, -1.08],
    [-0.034, side * 0.07, -0.996], [-0.017, side * 0.127, -0.942]];
  const start = trunk.length;
  for (let i = 0; i <= 23; i++) trunk.push(surface(arcAt(i), 0));
  const lengths = arcLengths(trunk);
  const distance = growth * lengths[lengths.length - 1];
  const parts: (Parts | null)[] = [
    vessel(trunk, { r0: side === 1 ? 0.036 : 0.038, r1: 0.017, sides: 9, n: 44, ref: [1, 0, 0] }, growth),
  ];
  // A daughter starts only once the parent's advancing end reaches its root.
  // Keep the vessel on the same moving tissue even after detachment.
  for (const [i, span, sweep] of [[3, 0.39, 1.18], [9, 0.42, 0.83], [15, 0.36, 0.58]]) {
    const fraction = clamp01((distance - lengths[start + i]) / (lengths[start + i + 8] - lengths[start + i]));
    if (!fraction) continue;
    const line = Array.from({ length: 14 }, (_, j) => {
      const t = j / 13;
      return surface(arcAt(i) + span * t, sweep * lerp(t, Math.sin(Math.PI * t / 2), 0.48));
    });
    parts.push(vessel(line, { r0: 0.021, r1: 0.009, sides: 7, n: 14 }, fraction));
  }
  return { parts: mergeParts(parts), anchor: pointAt(trunk, lengths, Math.min(distance * 0.78, 0.92)) };
}
