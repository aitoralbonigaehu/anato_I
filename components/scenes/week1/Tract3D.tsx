'use client';

import { orbit, poseAt, poseStage as poseStage14, type StageSpec } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import { link, type Site } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import type { At3 } from '@/components/kit/three/Stage3D';
import { Hud } from './common';
import { stageOf } from './Tract';
import { CONT1 } from './Conceptus3D';
import { C_SCALE, TC, TP0, routeAt, tractModel, type TractOpts, type TractPose } from './tract-model';

/**
 * Topic 1, 4.1: the way from the ovary to the endometrium in 3D (tract-model.ts). The uterus and the tube cut
 * in the frontal plane, as the notes' figure; the topic's own conceptus travels inside the opened tube, the
 * camera going with it from station to station (1 ovulation · 2 fertilization in the ampulla · 3 two cells ·
 * 4 the morula in the isthmus · 5 into the cavity · 6 the blastocyst on the back wall).
 *
 * Its site puts the ampulla's conceptus on the conceptus model of the next stages, so going on to
 * fertilization the camera flies into the very cell it was following.
 */

const SITE_T: Site = { key: 'tract', place: link('trunk', C_SCALE, routeAt(0.2), [0, 0, 0]) };

type Spec = StageSpec<TractPose, TractOpts>;

const cam = (yaw: number, elev: number, dist: number, target: V3 = [0, 0, 0]) => orbit(yaw, elev, dist, target, [0, 0]);
const near = (day: number, d: V3 = [0, 0, 0]): V3 => {
  const p = routeAt(day);
  return [p[0] + d[0], p[1] + d[1], p[2] + d[2]];
};

export const S_TRACT = [0, 0.12, 0.24, 0.36, 0.5, 0.62, 0.74, 0.86] as const;

const KEY_TRACT = [
  { color: TC.endo, text: 'endometrioa' },
  { color: TC.myo, text: 'miometrioa' },
  { color: TC.peri, text: 'perimetrioa' },
  { color: TC.tube, text: 'umetoki-tronpa' },
  { color: TC.ovary, text: 'obulutegia' },
] as const;

/** The route's stations (the notes' figure numbers them): day on the route, the number, when. */
const STATIONS: [number, string, string][] = [
  [-0.4, '1', 'obulazioa'],
  [0.2, '2', '12–24 ordu'],
  [1.3, '3', '30 ordu'],
  [3, '4', '3. eguna'],
  [4.2, '5', '4. eguna'],
  [6, '6', '5,5–6. eguna'],
];
// The continuous position interpolates between the teaching milestones.
// Use the same time bands as the two sections, including during a rewind.
function milestone(t: number): [string, string] {
  return t < 0.24 ? ['Obulazioa', ''] : stageOf(t).hud;
}
const cells = (t: number) => t < 0.36 ? '1' : t < 0.41 ? '1→2' : t < 0.5 ? '2'
  : t < 0.56 ? '2→16' : t < 0.62 ? '12–16' : t < 0.74 ? '~32' : '58–107';

/** The stations along the way: small numbers by the route, the current one bright (text above the lines). */
function Stations({ at, day }: { at: At3; day: number }) {
  const cell = at(routeAt(day));
  const edge = at(near(day, [C_SCALE * 1.6, 0, 0]));
  const radius = Math.max(19, Math.hypot(edge.x-cell.x, edge.y-cell.y) + 6);
  return (
    <g pointerEvents="none" style={{ fontVariantNumeric: 'tabular-nums' }}>
      {cell.z > 0 && day < 5.45 && <g transform={`translate(${cell.x} ${cell.y})`} fill="none">
        <circle r={radius} stroke="#25131a" strokeOpacity=".64" strokeWidth={4}/>
        <circle r={radius} stroke="#ffda91" strokeWidth={1.6} strokeDasharray={`${radius * 1.21} ${radius * 0.361}`} />
      </g>}
      {STATIONS.map(([d, n, when]) => {
        const q = at(routeAt(d));
        if (!(q.z > 0) || q.x < 20 || q.x > 980 || q.y < 20 || q.y > 620) return null;
        if (Math.hypot(q.x-cell.x,q.y-40-cell.y) < radius+16) return null;
        const passed = day >= d - 0.05;
        const now = Math.abs(day - d) < 0.35;
        return (
          <g key={n} transform={`translate(${q.x} ${q.y - 40})`} opacity={now ? 1 : passed ? 0.75 : 0.45}>
            <circle r={9} fill={now ? '#fde68a' : '#1d1b19'} stroke={now ? '#fde68a' : '#b4afa6'} strokeWidth={1.2} />
            <text y={4} textAnchor="middle" fontSize={11} fontWeight={700} fill={now ? '#1d1b19' : '#f1eee8'}>
              {n}
            </text>
            {now && (
              <text x={14} y={4} fontSize={11} fill="#f1eee8" paintOrder="stroke" stroke="#1d1b19" strokeWidth={3}>
                {when}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

const TRACT: Spec = {
  S: S_TRACT,
  pose: TP0,
  opts: {},
  caption: 'Emakumearen ugal aparatua, mozketa koronalean (3D eredua): umetokia, tronpa irekita eta obulutegia',
  key: KEY_TRACT,
  keyTitle: 'Ugal aparatua',
  steps: [
    {
      cam: cam(-8, 10, 13.6, [0.2, -0.75, 0]),
      fit: false,
      glide: 0.05,
      names: [
        { id: 'umetoki-tronpa' },
        { id: 'atal-interstiziala', small: true },
        { id: 'istmoa' },
        { id: 'anpulua' },
        { id: 'infundibulua' },
        { id: 'finbriak' },
        { id: 'obulutegia' },
        { id: 'folikulu-heldua', small: true },
        { id: 'umetokiaren-fundusa', small: true },
        { id: 'umetoki-barrunbea' },
        { id: 'endometrioa' },
        { id: 'miometrioa' },
        { id: 'perimetrioa' },
      ],
      note: 'Umetokia eta tronpa erditik moztuta (plano koronala), aurretik ikusita; obulutegia osorik',
    },
    {
      to: { ovul: 1, day: -0.35 },
      run: [0.1, 0.9],
      cam: cam(18, 12, 3.3, [2.15, -0.05, 0]),
      fit: false,
      glide: 0.06,
      dim: ['obulazioa', 'finbriak', 'infundibulua', 'obulutegia', 'folikulu-heldua', 'gorputz-luteoa'],
      names: [
        { id: 'finbriak', sub: 'obulutegira hurbiltzen dira' },
        { id: 'folikulu-heldua', sub: 'apurtzen da', from: 0.2 },
        { id: 'obulazioa', text: 'Obozito sekundarioa', sub: 'koroa erradiatuarekin', from: 0.55 },
        { id: 'gorputz-luteoa', small: true, from: 0.8 },
      ],
      note: 'Obulazioa (ziklo obarikoaren 14. eguna): obozito sekundarioa finbrietatik anpulura',
    },
    {
      to: { day: 0.2, sperm: 1 },
      run: [0.06, 0.92],
      cam: cam(-6, 14, 3.6, near(0.1, [-0.35, -0.1, 0])),
      fit: false,
      glide: 0.06,
      dim: ['ernalkuntza', 'anpulua', 'istmoa', 'kontzeptua-bidean'],
      names: [
        { id: 'istmoa', sub: 'espermatozoideak zain', from: 0.4 },
        { id: 'anpulua', sub: 'ernalkuntza hemen', from: 0.4 },
        { id: 'ernalkuntza', sub: '12–24 ordu', from: 0.7 },
      ],
      note: 'Istmoan zain zeuden espermatozoideak anpulura igotzen dira; ernalkuntza anpuluan',
    },
    {
      to: { day: 1.3 },
      run: [0.06, 0.92],
      cam: cam(-4, 12, 2.3, near(0.85, [0, -0.05, 0])),
      fit: false,
      glide: 0.06,
      dim: ['kontzeptua-bidean', 'anpulua'],
      names: [
        { id: 'zigotoa', sub: 'umetokirantz', from: 0 },
        { id: 'blastomeroak', sub: '2 zelula, 30 ordu', from: 0.6 },
      ],
      note: 'Zigotoa tronpatik umetokirantz mugitzen da eta bidean zatitzen da',
    },
    {
      to: { day: 3 },
      run: [0.06, 0.92],
      cam: cam(-2, 12, 2.8, near(2.3, [0, -0.05, 0])),
      fit: false,
      glide: 0.06,
      dim: ['kontzeptua-bidean', 'istmoa'],
      names: [
        { id: 'istmoa' },
        { id: 'morula', sub: '12–16 zelula, 3. eguna', from: 0.7 },
      ],
      note: '3. eguna: morula tronparen istmotik mugitzen da',
    },
    {
      to: { day: 4.3 },
      run: [0.06, 0.92],
      cam: cam(-6, 10, 3.0, near(3.9, [0.05, -0.15, 0])),
      fit: false,
      glide: 0.06,
      dim: ['kontzeptua-bidean', 'umetoki-barrunbea', 'atal-interstiziala'],
      names: [
        { id: 'atal-interstiziala', small: true },
        { id: 'umetoki-barrunbea', from: 0.4 },
        { id: 'morula', sub: '~32 zelula; mintz peluzidoa galtzen', from: 0.55 },
      ],
      note: '4. eguna: umetokiaren barrunbera sartzen da eta mintz peluzidoa galtzen du',
    },
    {
      to: { day: 5.2 },
      run: [0.06, 0.92],
      cam: cam(-10, 10, 1.9, near(5, [0, 0, 0])),
      fit: false,
      glide: 0.06,
      dim: ['kontzeptua-bidean', 'umetoki-barrunbea'],
      names: [{ id: 'blastozistoa', sub: '4,5–5. egunak', from: 0.45 }],
      note: '4,5–5. egunak: blastozistoa umetokiaren barrunbean',
    },
    {
      to: { day: 6 },
      run: [0.06, 0.9],
      cam: cam(-10, 32, 1.5, near(6, [0.1, 0, 0])),
      fit: false,
      glide: 0.06,
      dim: ['habiratzea', 'endometrioa', 'umetoki-barrunbea'],
      names: [
        { id: 'endometrioa', sub: 'atzeko pareta' },
        { id: 'habiratzea', sub: '5,5–6. egunak', from: 0.55 },
      ],
      note: 'Habiratzea endometrioan, normalean umetokiaren atzeko (edo aurreko) paretan',
    },
  ],
  over: (t, at, pose) => {
    if (pose.day <= -0.98) return null;
    const [value, unit] = milestone(t);
    return (
      <>
        <Stations at={at} day={pose.day} />
        <Hud value={value} unit={unit} caption="Ibilbidea" second={['Zelulak', cells(t), '']} />
      </>
    );
  },
};

const Route = poseStage14<TractPose, TractOpts>(
  { right: [236, 468], look: { ...LOOK_V2, refineStill: true }, fit: {}, strictAnchors: true, axes: null, site: SITE_T, ...TRACT },
  (p, o) => tractModel(p, o),
  false,
  CONT1,
);
export const Tract3D = Object.assign(Route, {
  modelAge(t: number) {
    const { day } = poseAt(Route.spec as Spec, t).pose;
    return day <= -0.98 ? null : milestone(t).join('');
  },
});
