'use client';

import { seg, useScene, type SceneProps } from '@/components/kit';
import { Loading3D, type At3 } from '@/components/kit/three/Stage3D';
import { cameraAt, ModelView, orbit, type CalloutSpec } from '@/components/scenes/week10/Heart3D';
import { add, apply4, mul, mulM, rotateAbout, type M4, type V3 } from '@/lib/three-d/math';
import { axisAt, EMBRYO5, embryo5, HEART5 } from '@/lib/three-d/embryo5';
import { useGeoReady } from '@/lib/three-d/offthread';
import { surfaceAlong } from '@/lib/three-d/sdf';
import { blob } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import type { Item3 } from '@/lib/three-d/scene';
import { AXES, PLANES, standingBody } from './anatomical-model';

const origin: V3 = [0, 0, 0];
const standing: V3 = [0, -0.15, 0];
const look = { ao: 0.6, aoReach: 0.032, refineStill: true };
const cameras = [
  [0, orbit(18, 5, 15.1, standing)],
  [0.018, orbit(34, 7, 15.1, standing), 0.075],
  [0.147, orbit(63, 5, 15.65, standing), 0.07],
  [0.308, orbit(24, 21, 15.5, standing), 0.084],
  [0.468, orbit(40, 16, 15.6, origin), 0.072],
  [0.647, orbit(11, 3, 14.9, origin), 0.05],
] as const;
const notes = [
  'Biratu irudia. Non geratu da gorputzaren eskuinaldea?',
  'Plano koronala bertikala da. Aurrealdea eta atzealdea bereizten ditu.',
  'Zeharkako planoak burua alde batean uzten du, eta oinak bestean.',
  'Ardatz bakoitzak norabide bat adierazten du. Biratu hiruren arteko angelua ikusteko.',
  'Jarraitu buruari eta isatsari. Nora mugituko dira enbrioia biratzean?',
  'Burua behean egonda ere, mutur kraneala da. Isatsa goian dago orain.',
];

function Landmark({ x, y, label, tint }: { x: number; y: number; label: string; tint: string }) {
  const w = 28 + label.length * 8.6;
  return (
    <g transform={`translate(${x} ${y})`} pointerEvents="none">
      <rect x={-w / 2} y="-14" width={w} height="28" rx="14" fill="#141721" fillOpacity=".96" stroke={tint} strokeOpacity=".8" />
      <text y="5" textAnchor="middle" fill={tint} fontWeight="680" fontSize="15">{label}</text>
    </g>
  );
}

// These tags are tied to the separated pieces, never fixed at screen left
// or right. Pull them apart if an edge-on view projects them to one point.
function Halves({ at, index, gap, show }: { at: At3; index: number; gap: number; show: number }) {
  if (show < 0.02) return null;
  const { axis, tint } = PLANES[index];
  const ends = ([-1, 1] as const).map(s => at(axis === 0 ? [s * (gap + 0.35), -2.94, 0.15]
    : axis === 2 ? [0, -2.94, s * (gap + 0.16)] : [-0.39, s * (gap + 0.32), 0.21]));
  const close = Math.hypot(ends[1].x - ends[0].x, ends[1].y - ends[0].y) < 118;
  return (
    <g opacity={show} pointerEvents="none">
      {ends.map((p, k) => {
        const s = ends[1].x >= ends[0].x ? 2 * k - 1 : 1 - 2 * k;
        const x = p.x + (axis === 1 ? -96 : s * (close ? 88 : 32));
        const y = Math.max(50, Math.min(563, p.y + (axis === 1 ? (close ? s * 26 : 0) : 32)));
        return (
          <g key={k}>
            <path d={`M${p.x} ${p.y}L${x} ${y}`} fill="none" stroke={tint} strokeWidth="1.5" />
            <circle cx={p.x} cy={p.y} r="3" fill={tint} stroke="#202534" />
            <Landmark x={x} y={y} label={PLANES[index].parts[k]} tint={tint} />
          </g>
        );
      })}
    </g>
  );
}

// The lateral view puts the cranial end high and the convex back on the
// left. Rotate about the centre of the embryo in screen space, carrying
// all four pointers and the eyes in the SAME transform.
export function embryoFrame(turn: number) {
  const s = 0.75;
  const side: M4 = new Float32Array([0, 0, -s, 0, -s, 0, 0, 0, 0, s, 0, 0, -2.56 * s, -0.29 * s, 0, 1]);
  return mulM(rotateAbout(origin, [0, 0, 1], Math.PI * turn), side);
}

function embryoMarks() {
  const { field } = embryo5();
  const point = (p: V3, d: V3) => {
    const { p: q, n } = surfaceAlong(field, p, d);
    return add(q, mul(n, 0.035));
  };
  return [
    { id: 'kraneala', tint: '#ffd17b', p: point(axisAt(1.95), [-0.54, -0.08, 1]), sub: 'buruaren aldea' },
    { id: 'kaudala', tint: '#77e2d5', p: point(axisAt(-2.39), [-0.42, -0.76, 0.68]), sub: 'isatsaren aldea' },
    { id: 'dortsala', tint: '#99b9ff', p: point(axisAt(-0.15), [-0.38, 1, 0]), sub: 'bizkarraldea' },
    { id: 'bentrala', tint: '#ffa17f', p: point(HEART5, [-0.36, -0.62, -1]), sub: 'sabelaldea' },
  ];
}
let fixed: ReturnType<typeof embryoMarks> | undefined;
export function curledEmbryo(turn: number) {
  const { body, hit, eyes } = embryo5();
  const matrix = embryoFrame(turn);
  const items: Item3[] = [
    { key: 'orientation-body', mesh: body, hit, matrix, color: '#f5bc96', deep: '#a44f59', tissue: 'skin', outline: false },
    ...eyes.map((mesh, i) => ({ key: 'orientation-eye-' + i, mesh, matrix, color: '#5d3b49', deep: '#362434', outline: false })),
  ];
  const pts: Record<string, V3> = {};
  const markers = fixed ??= embryoMarks();
  for (const { p, id, tint } of markers) {
    const [x, y, z] = apply4(matrix, p);
    pts[id] = [x, y, z];
    const mesh = cachedMesh('w1-direction-' + id, [], () => blob({ center: p, radii: [0.125, 0.125, 0.125], rings: 10, sides: 16 }));
    items.push({ key: id, id, mesh, matrix, color: tint, deep: tint, tissue: 'membrane', calm: true });
  }
  return { items, pts, markers };
}

export function Planes3D({ t, reduced }: SceneProps) {
  const { showLabels, numberOf, studyMotion, quiz } = useScene();
  const help = showLabels && !numberOf && !studyMotion && !quiz;
  const index = t < 0.16 ? 0 : t < 0.32 ? 1 : t < 0.48 ? 2 : t < 0.66 ? 3 : t < 0.82 ? 4 : 5;
  const ready = useGeoReady(t >= 0.48 ? [EMBRYO5] : []);
  const embryo = index >= 4;
  if (embryo && !ready) return <Loading3D />;
  const part = Math.min(2, index);
  const u = (t - part * 0.16) / 0.16;
  const enter = seg(u, 0, 0.32);
  const leave = 1 - seg(u, 0.814, 1);
  const show = index < 3 ? (index ? seg(u, 0, 0.2) : 1) * leave : 0;
  const gap = [0.46, 0.525, 0.35][part] * seg(u, 0.28, 0.65) * leave;
  const offset = (1 - enter) * [0.57, 0.86, 1.84][part];
  const axes = index === 3 ? AXES.map((_, i) => seg(t, 0.48 + i * 0.029, 0.542 + i * 0.029)) : [];
  const turn = reduced ? Number(t >= 0.9) : seg(t, 0.826, 0.954);
  const child = embryo ? curledEmbryo(turn) : null;
  const model = child ?? standingBody(part, gap, offset, show, axes);
  const names: CalloutSpec[] = [];
  if (index < 3) {
    const { id } = PLANES[part];
    names.push({ id, p: model.pts[id] ?? id, show, sub: help ? ['ezkerra eta eskuina', 'aurrea eta atzea', 'goia eta behea'][index] : undefined });
  } else if (index === 3) {
    AXES.forEach(({ id }, i) => names.push({ id, p: id, show: seg(axes[i], 0.26, 0.79),
      sub: help ? ['goitik behera', 'alde batetik bestera', 'aurretik atzera'][i] : undefined }));
  } else if (child) {
    child.markers.forEach(({ id, sub }, i) => names.push({ id, p: id, sub: help ? sub : undefined,
      show: seg(t, 0.66 + i * 0.019, 0.693 + i * 0.019) }));
  }
  const camera = cameraAt(t, cameras);
  return (
    <ModelView model={model} continuity="anatomia-1" camera={camera} names={names} look={look}
      axes={null} left={[129, 477]} right={[132, 482]}
      over={(at, asked) => help && (
        <g pointerEvents="none">
          {index === 3 && AXES.map(({ id, axis, radius, tint }, i) => {
            const h = Math.min(axes[i] * radius, [0.71, 3.04, 0.46][axis]);
            const p = at(axis === 0 ? [-h, 0, 0] : axis === 1 ? [0, -h, 0] : [0, 0, -h]);
            const q = at(axis === 0 ? [h, 0, 0] : axis === 1 ? [0, h, 0] : [0, 0, h]);
            return <path key={id} d={`M${p.x} ${p.y}L${q.x} ${q.y}`} fill="none" stroke={tint}
              strokeWidth="2.7" strokeLinecap="round" strokeDasharray="5 6" />;
          })}
          {index < 3 && <Halves at={at} index={index} gap={gap} show={seg(u, 0.46, 0.69) * leave} />}
          {index === 0 && (
            <g opacity={show * asked}>
              <text x="54" y="75" fill="#c6d6ff" fontSize="16" fontWeight="650">Plano parasagitalak</text>
              <text x="54" y="97" fill="#e1e3ed" fontSize="14">Erdiko planoaren paraleloak</text>
            </g>
          )}
          {embryo && (
            <g transform="translate(66 62)" fill="#fff3d4">
              <path d="M0 37V-4M-7 4L0 -4L7 4" stroke="#fff3d4" fill="none" strokeWidth="2.4" strokeLinecap="round" />
              <text x="17" y="10" fontSize="15" fontWeight="650">Pantailaren goialdea</text>
              <text x="17" y="32" fill="#e3dfe4" fontSize="14">Erreferentzia finkoa</text>
            </g>
          )}
          <text x="500" y="608" textAnchor="middle" fill="#fff9ee" fontSize="16" fontWeight="550"
            paintOrder="stroke" stroke="#181820" strokeWidth="4" strokeLinejoin="round">
            {index === 5 && turn < 0.95 ? 'Jarraitu bi muturrei biran zehar.' : notes[index]}
          </text>
        </g>
      )}
    />
  );
}
Planes3D.geo = ['embryo5'];
