import { MotionPath, travelled } from '@/components/kit/three/MotionPath';
import type { At3 } from '@/components/kit/three/Stage3D';
import type { V3 } from '@/lib/three-d/math';
import { canalGuides } from './labyrinth-model';
import { ss } from './kit';

const colors = ['#89efff', '#ffbc93', '#dfbcff'];

/** Project with the model's live camera, including when the student rotates it. */
export function CanalPlanes({ at, t, amp, crus }: { at: At3; t: number; amp: number; crus: V3 }) {
  const fade = 1 - ss(0.805, 0.84, t);
  const plane = 1 - ss(0.63, 0.69, t);
  return <g pointerEvents="none" opacity={fade}>
    {canalGuides.map(({ id, plane: corners, path }, i) => {
      const start = 0.5 + i * 0.026;
      const show = ss(start, start + 0.032, t);
      if (!show) return null;
      const color = colors[i];
      const points = (line: V3[]) => line.map(p => {
        const { x, y } = at(p);
        return `${x},${y}`;
      }).join(' ');
      const trace = travelled(path, ss(0.595 + i * 0.012, 0.72 + i * 0.012, t));
      return <g key={id} opacity={show}>
        {plane > 0 && <g opacity={plane}>
          <polygon points={points(corners)} fill={color} fillOpacity=".13" stroke={color}
            strokeWidth="2" strokeDasharray="7 5"/>
          <polyline points={points(path)} fill="none" stroke={color} strokeWidth="3" />
        </g>}
        <MotionPath at={at} points={trace} color={color} track opacity={ss(0.58, 0.61, t) * (1 - 0.6 * amp)}/>
        {amp > 0 && <MotionPath at={at} points={path.slice(-1)} color="#ffe299" track opacity={amp * ss(0.72, 0.75, t)}/>}
      </g>;
    })}
    <MotionPath at={at} points={[canalGuides[0].path[0], crus]} color="#fff4bd" track opacity={ss(0.57, 0.6, t)}/>
  </g>;
}

/** Simplified transverse cut through a pouch, with patent margins. */
export function CanalSection({ canal }: { canal: number }) {
  const u = Math.min(1, Math.max(0, canal - 1));
  const half = 17 - 16 * u * u * (3 - 2 * u);
  const gap = Math.max(0, canal - 2) * 55;
  const label = canal <= 1 ? 'Ebaginazio zapala' : canal < 1.95 ? 'Hormak hurbiltzen' : canal <= 2 ? 'Erdian elkartzen' : canal < 3 ? 'Erdia desagertzen' : 'Ertzak zabalik';
  return <g transform="translate(825 482)" textAnchor="middle" pointerEvents="none">
    <rect x="-124" y="-82" width="248" height="160" rx="14" fill="#111922" fillOpacity=".95" stroke="#384c5c"/>
    <text y="-51" fontSize="16" fontWeight="600" fill="#fff">Zeharkako ebakia</text>
    <g transform={`scale(${Math.min(1, canal)} 1)`}>
      {[-1, 1].map(s => <g key={s} transform={`scale(${s} 1)`}>
        <path d={`M${gap} ${-half} H54 C67 ${-half} 62 -22 80 -22 A22 22 0 1 1 80 22 C62 22 67 ${half} 54 ${half} H${gap}`}
          fill="#154864" stroke="#64d8f6" strokeWidth="6" strokeLinecap="round" />
      </g>)}
      {canal > 1 && canal < 2 && [-1, 1].map(s => <path key={s} transform={`scale(1 ${s}) translate(0 ${half + 6})`} d="M0 17V0M-5 6L0 0L5 6" fill="none" stroke="#ffe29a" strokeWidth="3" />)}
    </g>
    <text y="58" fontSize="16" fontWeight="600" fill="#91ebff">{label}</text>
  </g>;
}
