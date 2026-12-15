'use client';

import { MotionPath, travelled } from '@/components/kit/three/MotionPath';
import { orbit, poseStage } from '@/components/scenes/week14/common';
import { lerp, seg } from '@/lib/sim/anim';
import type { V3 } from '@/lib/three-d/math';
import { blob, curve3, grid, merge, tube } from '@/lib/three-d/mesh';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { globeSection } from './globe';
import { mixHex } from '@/components/scenes/week10/model3d';

const camera = orbit(-88, 8, 4.9, [0, 0.06, 0.08], [0, 0]);
const close = orbit(-89, 11, 3.2, [0, 0.25, 0.62], [0, 0]);
const posterior: V3[] = [[-0.01, 0.59, 0.55], [-0.01, 0.48, 0.62], [-0.01, 0.34, 0.667], [-0.01, 0.235, 0.684], [-0.01, 0.125, 0.728]];
const anterior: V3[] = [[-0.01, 0.125, 0.728], [-0.01, 0.105, 0.805], [-0.01, 0.19, 0.908], [-0.01, 0.36, 0.915], [-0.01, 0.54, 0.851], [-0.01, 0.633, 0.791]];
const outlet: V3[] = [[-0.01, 0.633, 0.791], [-0.01, 0.694, 0.776], [-0.01, 0.738, 0.736]];
const route = curve3([...posterior, ...anterior.slice(1)], 52);
const canal = curve3(outlet, 12);
function chamberSpace(inner: number, outer: number, rear: (r: number) => number, front: (r: number) => number) {
  const section = (u: number, angle: number, z: (r: number) => number): V3 => {
    const r = lerp(inner, outer, u), a = Math.PI * angle;
    return [r * Math.sin(a), r * Math.cos(a), z(r)];
  };
  return merge([
    grid(24, 36, (u, a) => section(u, a, front), [0, 0, 2]),
    grid(24, 36, (u, a) => section(u, a, rear), [0, 0, 0]),
    ...[0, 1].map(side => grid(24, 4, (u, v) => section(u, side, r => lerp(rear(r), front(r), v)), [-1, 0, 0.8])),
  ]);
}
const frontSpace = chamberSpace(0.002, 0.636, r => 0.745 - 0.04 * r / 0.638,
  r => 0.715 + 0.32 * Math.sqrt(1 - 0.96 * (r / 0.667) ** 2));
const backSpace = chamberSpace(0.167, 0.589, r => 0.675 - 0.143 * ((r - 0.167) / 0.422),
  r => 0.703 - 0.04 * (r - 0.167) / 0.471);
const chambers = [
  { key: 'anterior-chamber', id: 'aurreko-ganbara', mesh: frontSpace, color: '#78d6b3', opacity: 0.34, outline: false },
  { key: 'posterior-chamber', id: 'atzeko-ganbara', mesh: backSpace, color: '#f0d195', opacity: 0.42, outline: false },
  { key: 'aqueous-outlet', id: 'schlemm-hodia', mesh: tube(canal, { radius: () => 0.025, ref: [1, 0, 0], sides: 12 }), color: '#83d7ef' },
];

// The course's 4/p9–10 example follows retinal ganglion cells. Keeping
// pressure and cell loss separate lets drainage recover without restoring
// the cells, including if the learner scrubs back across the last step.
const ganglionAt = (a: number, r = 0.815): V3 => [0, r * Math.sin(a), -1.03 * r * Math.cos(a)];
const ganglia = Array.from({ length: 19 }, (_, i) => {
  const centre = ganglionAt(0.42 + i * 0.055);
  const cell = blob({ center: centre, radii: [0.017, 0.021, 0.021], rings: 7, sides: 12 });
  const nucleus = blob({ center: [-0.015, centre[1], centre[2]], radii: [0.006, 0.009, 0.009], rings: 5, sides: 9 });
  return { centre, cell, nucleus };
});
const band = [false, true].map(affected => {
  const row = ganglia.filter((_, i) => (i >= 5 && i <= 13) === affected);
  return { affected, cells: merge(row.map(g => g.cell)), nuclei: merge(row.map(g => g.nucleus)) };
});

export function chamberSection(pose: { flow: number; drain: number; pressure: number; damaged: number }) {
  const globe = globeSection();
  const damage = seg(pose.damaged, 0.41, 0.97);
  const groups = ['erretina'];
  const layer = band.flatMap(({ affected, cells, nuclei }, i) => {
    const k = affected ? damage : 0;
    return [
      { key: 'ganglia-' + i, id: 'zelula-ganglionarrak', groups, mesh: cells,
        color: mixHex('#ffca69', '#897485', k), deep: mixHex('#b06034', '#523b51', k), outline: false },
      { key: 'nuclei-' + i, id: 'zelula-ganglionarrak', groups, mesh: nuclei,
        color: '#743752', outline: false, opacity: 1 - k },
    ];
  });
  return {
    items: [...globe.items, ...chambers, ...layer],
    pts: { ...globe.pts, 'aurreko-ganbara': anterior[3], 'atzeko-ganbara': posterior[2],
      'begi-ninia': posterior[4], 'schlemm-hodia': outlet[1], 'zelula-ganglionarrak': ganglia[9].centre },
  };
}

export const ChamberLesson = poseStage({
  S: [0, 0.2, 0.4, 0.6, 0.8],
  pose: { flow: 0, drain: 0, pressure: 0, damaged: 0 },
  opts: {} as { dim?: { ids: readonly string[]; k: number } | null },
  look: { ...LOOK_V2, refineStill: true }, fit: false, axes: null,
  caption: 'Humore urtsuaren ibilbidea · begiaren alboko ebakia',
  steps: [
    { cam: camera, names: ['aurreko-ganbara', 'atzeko-ganbara', 'gorputz-beirakara'],
      note: 'Ganbarak irisaren alde banatan daude; beirakara kristalinoaren atzean dago.' },
    { cam: close, to: { flow: 1 }, names: ['atzeko-ganbara', 'begi-ninia', 'aurreko-ganbara'],
      note: 'Atzeko ganbaratik ninian zehar aurreko ganbarara.' },
    { cam: close, to: { drain: 1 }, names: ['schlemm-hodia', 'kornea'],
      note: 'Kornearen eta irisaren arteko angeluan irteten da likidoa.' },
    { cam: camera, to: { drain: 0.15, pressure: 1, damaged: 1 }, names: ['schlemm-hodia', 'zelula-ganglionarrak'],
      note: 'Xurgapena gutxitzean presioa igotzen da. Erreparatu erretinako zelula ganglionarrei.' },
    { cam: camera, to: { drain: 1, pressure: 0 }, names: ['schlemm-hodia', 'zelula-ganglionarrak'],
      note: 'Xurgapena hobetu da. Hildako zelula ganglionarrak ez dira erregeneratzen.' },
  ],
  over: (t, at, pose) => t < 0.2 ? null : <>
    <MotionPath at={at} points={travelled(route, pose.flow)} color="#8bf5ed" opacity={0.9} />
    <MotionPath at={at} points={travelled(canal, pose.drain)} color="#b5ecff" opacity={lerp(0.35, 1, pose.drain)} />
    {[0.74, 0.92, 1.1].map(a => <MotionPath key={a} at={at} color="#ffca7a"
      points={travelled([ganglionAt(a, 0.46), ganglionAt(a, 0.768)], seg(pose.pressure, 0, 0.65))}
      opacity={seg(pose.pressure, 0.05, 0.3)} />)}
    {pose.pressure > 0.01 && <MotionPath at={at} points={[outlet[0]]} color="#f0be72" opacity={pose.pressure} track />}
  </>,
}, chamberSection);
