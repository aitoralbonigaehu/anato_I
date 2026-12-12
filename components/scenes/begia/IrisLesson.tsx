'use client';

import { MotionPath, travelled } from '@/components/kit/three/MotionPath';
import { orbit, poseStage } from '@/components/scenes/week14/common';
import { lerp, seg } from '@/lib/sim/anim';
import { grid, merge } from '@/lib/three-d/mesh';
import type { V3 } from '@/lib/three-d/math';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { globeSection, iris } from './globe';

const camera = orbit(7, 5, 3.8, [0, 0, 0.74], [0, 0]);
const side = orbit(-82, 5, 4.3, [0, 0, 0.75], [0, 0]);
const color = ['#d3ae72', '#799490', '#bad8bc', '#37585c'];
const grain = (i: number) => (Math.sin(i * 83.47) + 1) / 2;

export const IrisLesson = poseStage({
  S: [0, 0.2, 0.4, 0.6, 0.8],
  pose: { pupil: 0.26, section: 0, muscles: 0 },
  opts: {} as { dim?: { ids: readonly string[]; k: number } | null },
  look: { ...LOOK_V2, refineStill: true }, fit: false, axes: null,
  caption: 'Irisa · aurreko aurpegia eta alboko ebakia',
  steps: [
    { cam: camera, names: ['irisa'], note: 'Irisa begiaren koloredun zatia da.' },
    { cam: camera, to: { pupil: 0.32 }, names: ['irisa', 'begi-ninia'], note: 'Argia erdiko irekiduratik igarotzen da.' },
    { cam: side, to: { section: 1 }, names: ['irisa', 'kristalinoa', 'begi-ninia'], note: 'Kristalinoa niniaren atzean dago.' },
    { cam: camera, to: { section: 0, muscles: 1, pupil: 0.38 }, names: ['irisa', 'begi-ninia', 'begi-niniaren-muskuluak'], note: 'Muskulu erradialak uzkurtzean, ninia zabaltzen da.' },
    { cam: camera, to: { pupil: 0.15 }, names: ['begi-ninia', 'begi-niniaren-muskuluak'], note: 'Argi handiarekin, esfinterra uzkurtu eta ninia estutzen da.' },
  ],
  over: (t, at, p) => {
    if (t < 0.8) return null;
    const progress = seg(t, 0.815, 0.95);
    return <g pointerEvents="none">
      {[-1, -0.5, 0, 0.5, 1].map((k, i) => <MotionPath key={i} at={at}
        points={travelled([[0.55, k * 0.245, 1.65], [0, k * p.pupil * 0.78, 0.73], [-0.06, 0, 0.5]], progress)}
        color="#ffe7a4" opacity={0.75} />)}
    </g>;
  },
}, (p) => {
  const cut = p.section >= 0.5;
  const globe = globeSection();
  const irisBase = globe.items.find(i => i.id === 'irisa')!;
  const items = cut ? globe.items.filter(i => ['kristalinoa', 'kornea'].includes(i.id!)) : [];
  items.push({ ...irisBase, mesh: iris(p.pupil, !cut) });
  const count = cut ? 58 : 116;
  for (const [j, tint] of color.entries()) {
    const stripes = Array.from({ length: Math.ceil(count / color.length) }, (_, k) => k * color.length + j)
      .filter(i => i < count).map(i => grid(10, 2, (u, v): V3 => {
        const r = lerp(p.pupil + 0.012, 0.57 + 0.054 * grain(i), u);
        const a = i * (cut ? Math.PI : 2 * Math.PI) / count + (v - 0.5) * 0.016 + 0.038 * Math.sin(2.5 * u + i);
        return [r * Math.sin(a), r * Math.cos(a), 0.743 - 0.039 * (r - p.pupil) / (0.638 - p.pupil)];
      }, [0, 0, 1]));
    items.push({ key: 'iris-stripes-' + j, id: p.muscles > 0.45 && p.pupil > 0.25 ? 'begi-niniaren-muskuluak' : 'irisa',
      groups: ['irisa', 'ubea'], mesh: merge(stripes), color: tint, deep: '#496966', outline: false });
  }
  if (!cut && p.muscles > 0.45 && p.pupil <= 0.25) items.push({
    key: 'sphincter', id: 'begi-niniaren-muskuluak', groups: ['irisa'],
    mesh: grid(5, 64, (u, v) => {
      const a = 2 * Math.PI * v;
      const r = p.pupil + 0.008 + 0.05 * u;
      return [r * Math.sin(a), r * Math.cos(a), 0.751 + 0.01 * Math.sin(Math.PI * u)];
    }, [0, 0, 1]),
    color: '#f0cb8b', deep: '#b67c5a', outline: false,
  });
  items.push({
    key: 'pupil-aperture', id: 'begi-ninia',
    mesh: grid(12, 48, (u, v) => {
      const a = 2 * Math.PI * v;
      return [p.pupil * u * Math.sin(a), p.pupil * u * Math.cos(a), 0.69];
    }, [0, 0, 1]),
    color: '#121a20', deep: '#070d14', opacity: cut ? 0.03 : 0.98, outline: false,
  });
  return { items, pts: { ...globe.pts, irisa: [0, 0.51, 0.722] as V3, 'begi-ninia': [0, 0, 0.69] as V3,
    'begi-niniaren-muskuluak': (p.pupil <= 0.25 ? [0, p.pupil + 0.03, 0.758] : [0.26, 0.37, 0.73]) as V3 } };
});
