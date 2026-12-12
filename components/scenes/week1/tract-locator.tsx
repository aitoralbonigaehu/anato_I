import type { Camera3, V3 } from '@/lib/three-d/math';
import { mix3 } from '@/lib/three-d/math';
import { orbit } from '@/components/scenes/week14/common';
import type { At3 } from '@/components/kit/three/Stage3D';
import { C_SCALE, routeAt, tubeAt, UC, type TractPose } from './tract-model';

// The numbers and times in plates astea-1-15 and -17. Spatial coordinates are
// projected from the actual route, so the ovary remains on the same side as in
// the coronal section (astea-1-11). Days between the labelled stops are only
// interpolation keys. Do not assign new dates to the intervening drawings.
const steps = [
  [-1, 'Obulazioa', 'Obozito sekundarioa'],
  [-0.28, '12–24 ordu', 'Anpulua'],
  [0.21, 'Ernalkuntza', 'Bi pronukleoak'],
  [0.66, 'Zigotoa', 'ADNa bikoizten da'],
  [1.2, '30 ordu', 'Bi blastomero'],
  [2.78, '3. eguna', '16 zelula inguru'],
  [3.78, '4. eguna', '32 zelula inguru'],
  [4.52, '4,5–5. egunak', 'Blastozistoa'],
  [5.45, '5,5–6. egunak', 'Habiratzea'],
] as const;
export function routeStation(day: number) {
  let index = 0;
  while (index + 1 < steps.length && day >= steps[index + 1][0]) index++;
  const [, time, label] = steps[index];
  return day > 1.44 && day < 2.78
    ? { number: 5, time: 'Segmentazioa', label: 'Umetokirantz' }
    : { number: index + 1, time, label };
}
const ease = (lo: number, hi: number, value: number) => {
  const x = Math.max(0, Math.min(1, (value-lo)/(hi-lo)));
  return x*x*(3-2*x);
};

const xy = (p: V3) => [133 + 30*p[0], 69 - 30*p[1]];
const point = (p: V3) => xy(p).map(n => n.toFixed(2)).join(' ');
const tube = Array.from({ length: 60 }, (_, i) => point(tubeAt(i / 59))).join(' ');
const path = Array.from({ length: 141 }, (_, i) => point(routeAt(i / 20 - 1)));
const [cx, cy] = xy(UC);

export function tractLocator(day: number) {
  const show = ease(-1, -0.91, day);
  if (!show) return null;
  const { number, time, label } = routeStation(day);
  const position = routeAt(day);
  const [x, y] = xy(position);
  const progress = path.slice(0, Math.floor(20*(day + 1)) + 1).concat(point(position));
  return {
    show, left: [134, 345] as [number, number],
    node: (
      <g transform="translate(22 377)" opacity={show} pointerEvents="none">
        <rect width="262" height="199" rx="15" fill="#12131c" fillOpacity=".93" stroke="#f7c7bc" strokeOpacity=".31" />
        <g transform={`translate(${cx} ${cy})`} strokeLinecap="round">
          <path d="M-39 -37 C-30 -64 30 -64 39 -37 C39 -13 14 17 14 39 L14 55 Q0 63 -14 55 L-14 39 C-14 17 -39 -13 -39 -37Z" fill="#ad5963" stroke="#f59e9a" strokeWidth="2" />
          <path d="M-25 -30 Q0 -42 25 -30 Q9 0 3 19 L2 57 H-2 L-3 19 Q-9 0 -25 -30Z" fill="#482133" stroke="#f5b5bc" strokeWidth="6"/>
          <path d="M-26 -29 Q0 -37 26 -29 Q7 0 2 19 L1 58 H-1 L-2 19 Q-7 0 -26 -29Z" fill="#462131"/>
        </g>
        <ellipse cx="181" cy="84" rx="24.8" ry="15" fill="#e1ae8d" stroke="#f3c7ae" strokeWidth="1.5" />
        <path d="M102 62 Q140 65 157 83" fill="none" stroke="#d98688" strokeWidth="3" />
        <polyline points={tube} fill="none" stroke="#f38a9d" strokeWidth="10" strokeLinecap="round" />
        <polyline points={tube} fill="none" stroke="#502239" strokeWidth="5" strokeLinecap="round" />
        <path d="M219 84 Q211 91 199 88 M223 90 Q218 102 201 104 M228 97 Q220 112 209 114" fill="none" stroke="#f38a9d" strokeWidth="4" strokeLinecap="round" />
        <polyline points={path.join(' ')} fill="none" stroke="#ffedd0" strokeWidth="1.7" strokeDasharray="3 4" opacity=".8"/>
        <polyline points={progress.join(' ')} fill="none" stroke="#ffd889" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx={x} cy={y} r="11" fill="none" stroke="#ffde9a" strokeWidth="1.8" />
        <circle cx={x} cy={y} r="6" fill="#fff1ba" stroke="#572930" strokeWidth="2.5" />
        <g transform="translate(18 152)">
          <circle cx="16" cy="11" r="16" fill="#ffdb92" />
          <text x="16" y="18.2" fill="#231319" fontSize="20" fontWeight="750" textAnchor="middle">{number}</text>
          <text x="47" y="6" fill="#fff5ec" fontWeight="650" fontSize="19">{time}</text>
          <text x="47" y="28" fill="#f3cfb6" fontSize="16">{label}</text>
        </g>
      </g>
    ),
  };
}

/** A centre ring locked to the actual mesh. The highlighted arc on the
 * locator gives the global direction even if the viewer orbits the model. */
export function RouteFocus({ at, day }: { at: At3; day: number }) {
  const p = routeAt(day);
  const here = at(p);
  const edge = at([p[0] + C_SCALE * 1.48, p[1], p[2]]);
  const r = Math.max(22, Math.hypot(edge.x-here.x, edge.y-here.y) + 8);
  const show = ease(-0.96, -0.74, day) * (1 - ease(4.4, 4.77, day));
  if (show === 0 || here.z <= 0) return null;
  return (
    <g transform={`translate(${here.x} ${here.y})`} fill="none" opacity={show} pointerEvents="none">
      <circle r={r} stroke="#25131a" strokeOpacity=".56" strokeWidth={4}/>
      <circle r={r} stroke="#ffda91" strokeWidth={1.7} strokeDasharray={`${r * 1.21} ${r * 0.361}`} />
    </g>
  );
}

// Travelling too fast with a panning camera makes the isthmus appear to be a
// static tunnel. Keep some of its contour moving through the frame, gradually
// reduce the field of view at the two divisions and bring the posterior wall
// into profile only as the blastocyst makes contact.
export function followTract({ day }: TractPose, t: number, guided: Camera3, reduced: boolean): Camera3 {
  if (t <= 0.12) return guided;
  const start = ease(0.12, 0.153, t);
  const leave = ease(-0.53, -0.02, day);
  const divide = ease(0.2, 1.19, day);
  const travel = ease(1.35, 2.3, day) - ease(2.36, 3.08, day);
  const entry = ease(3.02, 3.66, day) - ease(4.16, 5.06, day);
  const contact = ease(4.96, 5.5, day);
  const section = ease(.022,.38,day) * (1 - ease(.59,1.24,day));
  const ovulation = ease(.12,.15,t) * (1-ease(-.64,-.39,day));
  const distance = 3.82 - 1.16*ovulation - .82*section - 1.94 * leave - 0.90 * divide + travel * 0.85 + entry * 1.22 - 0.55 * contact;
  const [x,y,z] = mix3([2.35, -0.45, 0], routeAt(day), 0.28 + 0.72 * leave + 0.59*ovulation);
  const target: V3 = [x + 0.12 * travel + 0.06 * entry, y - 0.014 * (1-contact) - 0.055 * entry, z - 0.024 * contact];
  const follow = orbit(reduced ? 0 : 10 - 15*leave, reduced ? 8 + 59*contact : 10 + 3*leave + 53*contact, distance, target, [0,0]);
  if (start >= 1) return follow;
  return { ...guided, target: mix3(guided.target, follow.target, start), eye: mix3(guided.eye, follow.eye, start) };
}
