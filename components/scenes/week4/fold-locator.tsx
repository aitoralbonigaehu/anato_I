import type { V3 } from '@/lib/three-d/math';
import { seg } from '@/lib/sim/anim';
import { MotionPath } from '@/components/kit/three/MotionPath';
import type { At3 } from '@/components/kit/three/Stage3D';
import { FC, R_CLOACA, R_MOUTH, foldLandmark, shapeOf, type FoldPose } from './fold-model';

type Point = [number, number, number];

/** Same material coordinates as the large view, with a fixed sagittal
 * orientation. It lets us move close to either end without losing the other. */
export function foldLocator(t: number, p: FoldPose) {
  const show = seg(t, 0.1, 0.128) * (1 - seg(t, 0.643, 0.66)) + seg(t, 0.728, 0.744) * (1 - seg(t, 0.787, 0.8));
  if (show < 0.02) return null;
  const model = shapeOf(p, false);
  const x = (v: V3) => 129 + 57 * v[2];
  const y = (v: V3) => 49 - 57 * v[1];
  const point = (z: number, k: number) => {
    const a: Point = [0, 0, 0], b: Point = [0, 0, 0];
    model.pair(0, z, a, b);
    return model.bent(0, a[1] + k * (b[1] - a[1]), a[2] + k * (b[2] - a[2]));
  };
  const path = (k: number) => Array.from({ length: 77 }, (_, i) => {
    const pt = point(i / 38 - 1, k);
    return x(pt).toFixed(1) + ',' + y(pt).toFixed(1);
  });
  const a = path(0), b = path(1);
  const cranial = t < 0.3;
  const longitudinal = t < 0.44;
  const mark = foldLandmark(p, cranial);
  const ref = point(cranial ? -R_MOUTH : R_CLOACA, 0.5);
  // A transverse slice is planar before the C-bend, hence a tilted
  // segment afterwards. Apply the same bend to its endpoints.
  const half = model.E.z * Math.sin(Math.min(Math.PI / 2, (model.TH + model.TT) / 2));
  const station = half * Math.min(1, Math.max(-1, p.far));
  const top = model.bent(0, 0.32, station), bottom = model.bent(0, -1.32, station);
  const side = cranial ? 'Buruaren tolespena' : 'Buztanaren tolespena';
  return { show, left: [123, 364] as [number, number], node: (
    <g transform="translate(22 395)" opacity={show} pointerEvents="none">
      <rect width={258} height={172} rx={14} fill="#11161e" fillOpacity={0.96} stroke="#ffffff38" />
      <text x={129} y={24} textAnchor="middle" fill="#fcf5e5" fontSize={16} fontWeight={650}>
        {longitudinal ? 'Ebaki sagitala' : 'Zeharkako ebakiaren maila'}
      </text>
      <polygon points={[...a, ...b.slice().reverse()].join(' ')} fill="#d58a8b" />
      <polyline points={a.join(' ')} fill="none" stroke={FC.ecto} strokeWidth={4} strokeLinecap="round" />
      <polyline points={b.join(' ')} fill="none" stroke={FC.endo} strokeWidth={3} strokeLinecap="round" />
      {longitudinal ? <>
        <circle cx={x(ref)} cy={y(ref)} r={4.5} fill="#ffb5e3" stroke="#63234a" strokeWidth={1.5} />
        <circle cx={x(mark)} cy={y(mark)} r={6} fill={cranial ? FC.heart : '#ffb5e3'} stroke="#fff4cc" strokeWidth={2} />
        <circle cx={x(mark)} cy={y(mark)} r={19} fill="none" stroke="#ffe0a2" strokeWidth={1.7} strokeDasharray="5 3" />
      </> : (
        <path d={`M${x(top)},${y(top)} L${x(bottom)},${y(bottom)}`} stroke="#fff2b0" strokeWidth={3} strokeDasharray="6 4" />
      )}
      <text x={129} y={156} textAnchor="middle" fontSize={16} fontWeight={620} fill="#ffdf91">
        {longitudinal ? side : t < 0.7 ? 'Zilborrean' : 'Zilborretik kanpo'}
      </text>
    </g>
  ) };
}

/** Follow both lateral borders of the disc from their original positions.
 * There is no independent animation clock, including when rewinding. */
export function LateralEdges({ at, pose, from, intro }: {
  at: At3; pose: FoldPose; from: FoldPose; intro: boolean;
}) {
  const points = [[], []] as [V3[], V3[]];
  const a: Point = [0, 0, 0], b: Point = [0, 0, 0];
  for (let i = 0; i <= 12; i++) {
    const blend = (key: 'lat' | 'head' | 'tail') => from[key] + (pose[key] - from[key]) * i / 12;
    const m = shapeOf({ ...pose, lat: blend('lat'), head: blend('head'), tail: blend('tail') }, false);
    m.pair(0.955, 0, a, b);
    // Keep the marks in front of the section, in the amniotic space.
    const tip = m.bent(a[0], a[1], intro ? 0.02 : 0.04);
    points[0].push(tip);
    points[1].push([-tip[0], tip[1], tip[2]]);
  }
  return <>{points.map((path, i) => <MotionPath key={i} at={at} points={path} color="#b1edff" />)}</>;
}
