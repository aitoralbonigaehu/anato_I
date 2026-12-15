import type { V3 } from '@/lib/three-d/math';
import { grid, merge } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { add, mix3, mul } from '@/lib/three-d/math';
import type { Item3 } from '@/lib/three-d/scene';

const ramp = (a: number, b: number, x: number) => {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};
type Section = {
  index: number;
  centre: V3;
  normal: V3;
  tangent: V3;
  length: number;
  radius: number;
  lake?: V3;
  erode: number;
  blood: number;
  sinus: number;
};

/** A section of a maternal vessel and the opening into one actual lacuna.
 * The green tissue reaches the vessel BEFORE its wall opens. The connector
 * is part of the syncytium, never a new artery growing out of the sinusoid.
 * At any time the blood front and the teaching arrows use the same path. */
export function sinusSection({ index: k, centre, normal, tangent, length, radius, lake, erode, blood, sinus }: Section) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const deps = [...centre, radius];
  const id = sinus > 0.4 ? 'sinusoideak' : 'amaren-odol-hodiak';
  const base = { id, groups: ['endometrioa', 'amaren-odol-hodiak', 'sinusoideak'],
    tissue: 'vessel' as const, outline: false, calm: true, ground: sinus < 0.4 };
  const top: V3 = [centre[0], centre[1], 1];
  // u = −1…1 along the section. The midline winds gently, like the other
  // cut glands. Both walls use its actual lower edge, even as the lumen widens.
  const at = (u: number, v: number, z: number): V3 => {
    const x = u * (length / 2 + radius * 0.48);
    const y = 0.039 * (Math.sin(4.5 * u + k) - Math.sin(k)) + 0.038 * u * u;
    const h = Math.sqrt(Math.max(0, 1 - u ** 4)) * radius * (1 + 0.07 * Math.sin(6 * u));
    const p = add(add(centre, mul(normal, y + v * h)), mul(tangent, x));
    return [p[0], p[1], z];
  };
  const open = lake ? ramp(0.62, 0.97, erode) : 0;
  const wall = cachedMesh('w2-wall-' + k, [...deps, open], () => {
    const strip = (a: number, b: number, side: number) =>
      grid(24, 3, (u, v) => at(a + (b - a) * u, side * (0.76 + 0.24 * v), 0.013 + 0.003 * Math.sin(Math.PI * v)), top);
    return merge([strip(-1, 1, 1), strip(-1, -0.22 * open, -1), strip(0.22 * open, 1, -1)]);
  });
  const lumen = cachedMesh('w2-lumen-' + k, deps, () =>
    grid(40, 6, (u, v) => at(2 * u - 1, 1.62 * v - 0.81, 0.009 + 0.002 * Math.sin(Math.PI * v)), top));
  items.push({ ...base, key: 'near-wall-' + k, mesh: wall, color: '#992543', deep: '#701e39' });
  items.push({ ...base, key: 'near-' + k, mesh: lumen, color: '#f25560', deep: '#aa2235' });
  if (!lake) return { pts, items };
  const mouth = at(0, -0.78, 0.011);
  const start = at(0, 0.22, 0.017);
  if (k === 3) pts['sinus-breach'] = at(0.17, -0.81, 0.017);
  if (erode < 0.001) return { pts, items };

  // A tapered extension of the *outer* tissue. It ends behind the vessel
  // wall, leaving its dark outline intact until the last third of erosion.
  const path = (u: number, offset = 0, z = 0.006): V3 => {
    const p = mix3(mouth, lake, u);
    const x = offset + 0.019 * Math.sin(Math.PI * 2 * u);
    return [p[0] + tangent[0] * x, p[1] + tangent[1] * x, z];
  };
  const advance = ramp(0, 0.68, erode);
  const entry = 1 - advance;
  const tissue = cachedMesh('w2-tongue-' + k, [...deps, ...lake, entry], () =>
    grid(18, 8, (u, v) => {
      const t = entry + advance * u;
      const r = (0.088 + 0.068 * t) * Math.sqrt(Math.min(1, 5 * u + 0.56 * advance));
      return path(t, r * (2 * v - 1), 0.0014 + 0.0004 * Math.sin(Math.PI * v));
    }, top));
  items.push({ key: 'breach-' + k, mesh: tissue, id: 'sinzitiotrofoblastoa',
    groups: ['trofoblastoa'], tissue: 'epithelium', color: '#378763', deep: '#124c3b', calm: true, outline: false });
  if (open <= 0.001) return { pts, items };
  const groups = ['sare-lakunarra', 'lakuak', 'sinusoideak', 'zirkulazio-uteroplazentarioa'];
  const ribbon = (from: number, to: number, z: number) => grid(22, 6, (u, v) => {
    const t = from + (to - from) * u;
    const w = (0.041 + 0.013 * Math.cos(2 * Math.PI * t)) * open;
    return path(t, w * (2 * v - 1), z + 0.001 * Math.sin(Math.PI * v));
  }, top);
  items.push({ key: 'open-' + k, id: 'sare-lakunarra', groups, outline: false, calm: true,
    mesh: cachedMesh('w2-opening-' + k, [...deps, ...lake, open], () => ribbon(1 - open, 1, 0.006)),
    color: '#dff2ec', deep: '#75a69a', tissue: 'membrane' });
  const front = ramp(0.022, 0.25, blood);
  if (front > 0.001) {
    items.push({ key: 'flow-' + k, id: 'zirkulazio-uteroplazentarioa', groups: [...groups, 'amaren-odola'],
      mesh: cachedMesh('w2-entry-' + k, [...deps, ...lake, open, front], () => ribbon(0, front, 0.0115)),
      color: '#ee4653', deep: '#931632', tissue: 'vessel', outline: false, calm: true });
  }
  if (blood > 0 && blood < 1) {
    pts['flow-start-' + k] = start;
    pts['flow-mouth-' + k] = mix3(start, mouth, ramp(0, 0.022, blood));
    pts['flow-tip-' + k] = front ? path(front, 0, 0.017) : pts['flow-mouth-' + k];
  }
  return { pts, items };
}
