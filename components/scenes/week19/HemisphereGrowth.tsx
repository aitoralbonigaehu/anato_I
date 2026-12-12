import { lerp, mix, seg } from '@/lib/sim/anim';
import type { BrainOpts, BrainPose } from './brain-model';
import type { StageSpec } from './common';
import { C19 } from './tones';

/** A schematic coronal view beside the sagittal model. The gap down the
 * middle is kept open, even when the mantle expands over the diencephalon. */
export function hemisphereProfile(growth: number, wall: number, folds: number) {
  const x = 43 + 8 * growth;
  const rx = 21 + 26 * growth;
  const ry = 23 + 31 * growth;
  const path = (hollow: boolean) => {
    const points = [];
    for (let j = 0; j < 104; j++) {
      const a = (2 * j / 104 - 1) * Math.PI;
      const notch = [-2.02, -1.32, -0.75, -0.21, 0.41, 1.15].reduce(
        (depth, u, i) => depth + (i % 2 ? 0.2 : 0.29) * Math.exp(-(((u - a) / 0.092) ** 2)), 0);
      const u = Math.cos(a), v = Math.sin(a);
      const r = 1 - folds * notch;
      // The lateral ventricle persists as the wall thickens around it.
      const px = hollow ? lerp(x + (rx - 5) * u, 34 + 22 * u, wall) : x + rx * r * u;
      const py = hollow ? lerp((ry - 5) * v, -4 + 11 * v - 7 * u, wall) : ry * r * v;
      points.push([px, py] as const);
    }
    return points;
  };
  return { surface: path(false), ventricle: path(true) };
}

const contour = (pts: readonly (readonly [number, number])[]) =>
  'M' + pts.map(([x, y]) => x.toFixed(2) + ' ' + y.toFixed(2)).join('L') + 'Z';

function HemisphereGrowth({ t, pose, opacity }: { t: number; pose: BrainPose; opacity: number }) {
  const growth = t < 0.17 ? pose.origin : 1;
  const wall = t < 0.34 ? pose.vent : 1;
  const folds = pose.matter ?? 0;
  const { surface, ventricle } = hemisphereProfile(growth, wall, folds);
  const hemisphere = contour(surface), cavity = contour(ventricle);
  const caption = t < 0.17 ? 'Bi xixkuak hedatzen' : t < 0.34 ? 'Pareta loditzen' : 'Kortexa tolesten';
  const landmark = t < 0.17 ? 'Dientzefaloa' : t < 0.34 ? 'Alboko bentrikulua' : 'Gai grisa kanpoan';
  const [px, py] = t < 0.17 ? [11, 33] : t < 0.34 ? [33, -4] : surface[68];
  return (
    <g transform="translate(145 448)" pointerEvents="none" opacity={opacity} textAnchor="middle">
      <rect x={-121} y={-115} width={242} height={239} rx={14} fill="#11161b" fillOpacity={0.96} stroke="#ffffff30" />
      <text y={-91} fontSize={14} fontWeight={550} fill="#ccc8c2">Ebaki koronala · eskema</text>
      <text y={-68} fontSize={17} fontWeight={650} fill="#f3ece0">{caption}</text>
      {[-1, 1].map(side => <g key={side} transform={`scale(${side} 1)`}>
        <path d="M3 5 Q26 -2 38 22 Q36 50 4 54 Z" fill={C19.dien} stroke="#b3d3fa" />
        <path d={hemisphere} fill={mix(C19.tel, C19.white, folds)} stroke={mix('#d6e5ff', C19.grey, folds)}
          strokeWidth={2 + folds * 6} strokeLinejoin="round" />
        <path d={cavity} fill={C19.csfDeep} stroke="#6fcdf5" strokeWidth={1.6} />
        <path d="M36 -4 Q11 -5 1 11" stroke={C19.csfDeep} strokeWidth={4} fill="none" opacity={growth} />
      </g>)}
      <path d="M0 10V46" stroke={C19.csf} strokeWidth={4} strokeLinecap="round" />
      <path d={`M${px} ${py} V71 H0 V80`} stroke="#1b1512" strokeWidth={3.5} fill="none" />
      <path d={`M${px} ${py} V71 H0 V80`} stroke="#ffdc90" strokeWidth={1.5} fill="none" />
      <circle cx={px} cy={py} r={3.6} fill="#ffdc90" stroke="#1b1512" />
      <text y={102} fontSize={15.5} fontWeight={650} fill="#ffdc90">{landmark}</text>
    </g>
  );
}

export const hemisphereCut: StageSpec<BrainPose, BrainOpts>['section'] = (t, pose) => {
  if (t >= 0.52) return null;
  const show = 1 - seg(t, 0.496, 0.52);
  return { show, node: <HemisphereGrowth t={t} pose={pose} opacity={show} />, left: [122, 308] };
};
