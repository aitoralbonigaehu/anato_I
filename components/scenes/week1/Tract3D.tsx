'use client';

import { orbit, poseAt, poseStage as poseStage14, type StageSpec } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import { link, type Site } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { followTract, RouteFocus, tractLocator } from './tract-locator';
import { stageOf } from './Tract';
import { CONT1 } from './Conceptus3D';
import { C_SCALE, TC, TP0, routeAt, tractModel, type TractOpts, type TractPose } from './tract-model';

/**
 * Topic 1, 4.1: the way from the ovary to the endometrium in 3D (tract-model.ts). The uterus and the tube cut
 * in the frontal plane, as the notes' figure; the topic's own conceptus travels inside the opened tube, the
 * camera going with it from station to station (plates 15 and 17 in the course PDF).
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

// The continuous position interpolates between the teaching milestones.
// Use the same time bands as the two sections, including during a rewind.
function milestone(t: number): [string, string] {
  return t < 0.24 ? ['Obulazioa', ''] : stageOf(t).hud;
}

const TRACT: Spec = {
  S: S_TRACT,
  pose: TP0,
  opts: {},
  caption: 'Umetokia · Ebaki koronala, atzeko pareta agerian',
  follow: followTract,
  section: (_, p) => tractLocator(p.day),
  keyTitle: 'Ugal aparatua',
  steps: [
    {
      cam: cam(-8, 10, 13.6, [0.2, -0.75, 0]),
      fit: false,
      key: KEY_TRACT,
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
        { id: 'umetokiaren-gorputza', small: true },
        { id: 'umetokiaren-lepoa', small: true },
        { id: 'umetoki-barrunbea' },
        { id: 'endometrioa' },
        { id: 'miometrioa' },
        { id: 'perimetrioa' },
      ],
      note: 'Ebaki koronalean, begiratu umetokiaren barrualdeari eta atzeko paretari. Jarraitu tronpari finbrietaraino.',
    },
    {
      to: { ovul: 1, day: -0.35 },
      run: [0.1, 0.9],
      cam: cam(10, 10, 3.82, [2.35, -0.45, 0]),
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
      dim: ['ernalkuntza', 'umetoki-tronpa', 'anpulua', 'istmoa', 'kontzeptua-bidean'],
      names: [
        { id: 'anpulua', sub: 'istmotik hona', from: 0.4 },
        { id: 'ernalkuntza', sub: '12–24 ordu', from: 0.7 },
      ],
      note: 'Istmoan zain zeuden espermatozoideak anpulura igotzen dira; ernalkuntza anpuluan',
    },
    {
      to: { day: 1.3 },
      run: [0.025, 0.95],
      steady: true,
      cam: cam(-4, 12, 2.3, near(0.85, [0, -0.05, 0])),
      fit: false,
      glide: 0.06,
      dim: ['kontzeptua-bidean', 'umetoki-tronpa', 'anpulua'],
      names: [
        { id: 'zigotoa', sub: 'umetokirantz', from: 0 },
        { id: 'blastomeroak', sub: '2 zelula, 30 ordu', from: 0.6 },
      ],
      note: 'Hasieran bi pronukleo daude zelula bakarrean. Lehen zatiketaren ondoren, bi blastomero.',
    },
    {
      to: { day: 3 },
      run: [0.06, 0.92],
      cam: cam(-2, 12, 2.8, near(2.3, [0, -0.05, 0])),
      fit: false,
      glide: 0.06,
      dim: ['kontzeptua-bidean', 'umetoki-tronpa', 'istmoa'],
      names: [
        { id: 'istmoa' },
        { id: 'morula', sub: '16 zelula inguru, 3. eguna', from: 0.7 },
      ],
      note: '3. eguna: morula tronparen istmotik mugitzen da',
    },
    {
      to: { day: 4.3 },
      run: [0.06, 0.92],
      cam: cam(-6, 10, 3.0, near(3.9, [0.05, -0.15, 0])),
      fit: false,
      glide: 0.06,
      dim: ['kontzeptua-bidean', 'umetoki-tronpa', 'umetoki-barrunbea', 'atal-interstiziala', 'endometrioa'],
      names: [
        { id: 'atal-interstiziala', small: true, from: 0.42 },
        { id: 'umetoki-barrunbea', from: 0.4 },
        { id: 'morula', sub: '~32 zelula; mintz peluzidoa galtzen', from: 0.55 },
      ],
      note: 'Morula istmotik umetokiaren barrunbera iristen da eta mintz peluzidoa galtzen du.',
    },
    {
      to: { day: 5.2 },
      run: [0.06, 0.92],
      cam: cam(-10, 10, 1.9, near(5, [0, 0, 0])),
      fit: false,
      glide: 0.06,
      dim: ['kontzeptua-bidean', 'umetoki-barrunbea', 'endometrioa'],
      names: [{ id: 'blastozistoa', sub: '4,5–5. egunak', from: 0.45 }],
      note: '4,5–5. egunak: blastozistoa umetokiaren barrunbean',
    },
    {
      to: { day: 6 },
      caption: 'Umetokiaren atzeko pareta · Ebaki handitua',
      run: [0.06, 0.9],
      cam: cam(-5, 61, 0.49, near(6, [0,-0.014,0])),
      fit: false,
      glide: 0.06,
      dim: ['habiratzea', 'kontzeptua-bidean', 'endometrioa', 'umetoki-barrunbea'],
      names: [
        { id: 'endometrioa', sub: 'atzeko pareta' },
        { id: 'habiratzea', sub: 'mutur enbrionarioan', from: 0.55 },
        { id: 'enbrioblastoa', small: true, from: 0.3 },
      ],
      note: 'Begiratu enbrioblastoaren ondoko trofoblastoari. Endometrioko zelulen artean sartzen hasten da.',
    },
  ],
  over: (_, at, p) => <RouteFocus at={at} day={p.day} />,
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
