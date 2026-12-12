'use client';

import type { SceneProps } from '@/components/kit';
import { Loading3D, type At3 } from '@/components/kit/three/Stage3D';
import { Hud } from '@/components/scenes/week1/common';
import { orbit, poseAt, poseStage, type StageSpec } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import { useGeoReady } from '@/lib/three-d/offthread';
import { link, type Site } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { E28P0, EMBRYO28, embryo28Model, type E28Opts, type E28Pose } from './embryo28-model';

/**
 * Topic 5, step 1 in 3D: the embryo of the two figures ("28. eguna", "32. eguna") as one body to walk round. From
 * behind the somites are two rows to count; from the side come the length, the placodes, the limb buds and the neck.
 */

/** The two stages of the embryo are one visit: the camera is carried from one to the next. */
export const CONT5 = 'enbrioia-kanpotik';
const SITE5: Site = { key: 'embryo28', place: link('trunk', 1, [0, 0, 0], [0, 0, 0]) };
/** 90 = from the embryo's left, the face on the viewer's left (as the side view). */
const cam = (yaw: number, elev: number, dist: number, target: V3 = [0, 0, 0]) => orbit(yaw, elev, dist, target, [0, 0]);

type Spec = StageSpec<E28Pose, E28Opts>;

export const AXES5 = {
  up: 'kraneala',
  front: 'bentrala',
  side: 'ezkerra',
  sideDir: [1, 0, 0] as V3,
  edges: { up: 'Kraneala', down: 'Kaudala', front: 'Bentrala', back: 'Dortsala', side: 'Ezkerra', otherSide: 'Eskuina' },
};

export const S_E28 = [0, 0.13, 0.25, 0.37, 0.48, 0.6, 0.74, 0.86] as const;
const win = (t: number, a: number, b: number) => Math.max(0, Math.min(1, (t - a) / 0.015, (b - t) / 0.015));

const MEASUREMENT = [0.28, 0.32] as const;
/** The crown–rump length, drawn from the vertex to the rump. */
function Length({ t, a, b }: { t: number; a: { x: number; y: number }; b: { x: number; y: number } }) {
  const show = win(t, 0.275, 0.37);
  if (show <= 0.02) return null;
  const k = Math.max(0, Math.min(1, (t - MEASUREMENT[0]) / (MEASUREMENT[1] - MEASUREMENT[0])));
  const e = { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
  const l = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = (-(b.y - a.y) / l) * 9, ny = ((b.x - a.x) / l) * 9;
  return (
    <g pointerEvents="none" opacity={show} strokeLinecap="round" fill="none">
      <path d={`M${a.x} ${a.y}L${e.x} ${e.y}`} stroke="#2b0f0c" strokeWidth={5.5} opacity={0.5} />
      <path d={`M${a.x} ${a.y}L${e.x} ${e.y}M${a.x - nx} ${a.y - ny}L${a.x + nx} ${a.y + ny}${k > 0.97 ? `M${b.x - nx} ${b.y - ny}L${b.x + nx} ${b.y + ny}` : ''}`} stroke="#ffb86b" strokeWidth={2.6} />
    </g>
  );
}

const dayOf = (pose: E28Pose) => Math.round(28 + 4 * pose.day);
const over = (t: number, _at: At3, pose: E28Pose, ends: [{ x: number; y: number }, { x: number; y: number }]) => (
  <>
    <Length t={t} a={ends[0]} b={ends[1]} />
    <Hud value={dayOf(pose)} unit=". eguna" caption="Enbrioiaren adina" second={pose.count > 0 && t < 0.25 ? ['Somitak', Math.round(pose.count), ' bikote'] : undefined} />
  </>
);

const SPEC: Spec = {
  S: S_E28,
  pose: { ...E28P0 },
  opts: {},
  // The left names end above the age counter.
  section: () => ({ show: 1, node: null, left: [130, 500] }),
  caption: 'Enbrioia 28. egunetik 32.era (3D eredua), apunteetako bi irudien arabera',
  steps: [
    {
      cam: cam(78, 6, 14, [0, 0.1, 0]),
      names: [{ id: 'somitak' }, { id: 'faringe-arkuak', sub: 'edo arku brankialak', from: 0.3 }],
      note: 'C itxuran tolestuta: burua bihotzaren gainean, buztana aurrerantz',
    },
    {
      to: { count: 28 },
      run: [0.15, 0.75],
      cam: cam(146, 14, 14, [0, 0.1, 0]),
      glide: 0.04,
      dim: ['somitak'],
      names: [{ id: 'somitak', sub: '28 bikote ≈ 28. eguna' }],
      note: 'Bizkarretik: bi ilara, bikoteka zenbatzen dira. Praktikan ez da erraza',
    },
    {
      to: { count: -1 },
      run: [0, 0.06],
      study: MEASUREMENT,
      cam: cam(90, 0, 14, [0, 0.15, 0]),
      glide: 0.035,
      names: [{ id: 'luzera-zefalokaudala', sub: 'kraneoaren erpina → koxisa, mm', from: 0.3 }],
      note: 'Metodo erabiliena, baina enbrioia oso tolestuta dago: ez da oso fidagarria',
      warn: true,
    },
    {
      cam: cam(80, 8, 8.4, [0, 1.75, 0.35]),
      glide: 0.04,
      dim: ['kristalinoaren-plaka', 'entzumen-plaka'],
      names: [{ id: 'kristalinoaren-plaka', sub: 'begia' }, { id: 'entzumen-plaka', sub: 'belarria', from: 0.25 }, { id: 'mesentzefaloa', small: true, from: 0.5 }],
      note: 'Plakak = buruko ektodermoaren loditasunak. Bi neuroporoak itxita daude',
    },
    {
      to: { day: 0.14 },
      cam: cam(70, 6, 11, [0, 0.35, 0]),
      glide: 0.04,
      dim: ['goiko-gorputz-adarraren-hasikina', 'bihotz-goragunea', 'ezkerreko-aurikula'],
      names: [{ id: 'goiko-gorputz-adarraren-hasikina', sub: 'C4–C8 eta goiko bizkarra' }, { id: 'bihotz-goragunea', from: 0.2 }, { id: 'ezkerreko-aurikula', small: true, from: 0.45 }, { id: 'ezkerreko-bentrikulua', small: true, from: 0.55 }],
      note: 'Goiko hasikina bihotz goragunearen alde dortsalean',
    },
    {
      to: { day: 0.7 },
      run: [0.15, 0.85],
      cam: cam(62, -2, 14.5, [0, -0.1, 0.1]),
      glide: 0.04,
      dim: ['beheko-gorputz-adarraren-hasikina', 'zilborrestea'],
      names: [{ id: 'beheko-gorputz-adarraren-hasikina', sub: '2–3 egun geroago', from: 0.4 }, { id: 'zilborrestea', sub: 'finkapen pedikuloa', from: 0.1 }, { id: 'goiko-gorputz-adarraren-hasikina', small: true }, { id: 'goragune-kaudala', small: true, from: 0.65 }],
      note: 'Beheko hasikina zilbor-hestearen alde kaudalean, gerri eta goiko sakro mailan',
    },
    {
      to: { day: 1 },
      run: [0.08, 0.6],
      cam: cam(82, 2, 9, [0, 1.15, 0.5]),
      glide: 0.04,
      dim: ['kristalinoaren-hobitxoa', 'sudur-plaka'],
      names: [{ id: 'kristalinoaren-hobitxoa', sub: 'plaka barrurantz sartu da', from: 0.35 }, { id: 'sudur-plaka', sub: '32. egunean', from: 0.55 }],
      note: '32. eguna: sudur plaka sortu eta kristalinoaren plaka inbaginatu',
    },
    {
      to: { day: 1 },
      cam: cam(94, 8, 14, [0, 0.1, 0]),
      glide: 0.045,
      dim: ['arrialdura-brankialak', 'lepoko-sinua', 'mesonefros-gandorra'],
      names: [
        { id: 'arrialdura-brankialak', sub: 'arkuen artean' },
        { id: 'lepoko-sinua', from: 0.15 },
        { id: 'mesonefros-gandorra', sub: 'bitarteko mesodermotik', from: 0.3 },
        { id: 'faringe-arkuak', small: true, from: 0.45 },
        { id: 'laugarren-bentrikulua', small: true, from: 0.5 },
        { id: 'mesentzefaloa', small: true, from: 0.55 },
        { id: 'kristalinoaren-hobitxoa', small: true, from: 0.55 },
        { id: 'sudur-plaka', small: true, from: 0.6 },
        { id: 'bihotz-goragunea', small: true, from: 0.6 },
        { id: 'zilborrestea', small: true, from: 0.65 },
        { id: 'goragune-kaudala', small: true, from: 0.65 },
        { id: 'goiko-gorputz-adarraren-hasikina', small: true, from: 0.65 },
        { id: 'beheko-gorputz-adarraren-hasikina', small: true, from: 0.65 },
        { id: 'somitak', small: true, from: 0.65 },
      ],
      note: 'Lepoan arkuak eta arrialdurak; alboan, mesonefrosaren gandorra',
    },
  ],
  over: (t, at, pose, pts) => {
    return over(t, at, pose, [at(pts.erpina), at(pts.koxisa)]);
  },
};

const View = poseStage<E28Pose, E28Opts>({ right: [236, 468], look: LOOK_V2, fit: false, strictAnchors: true, axes: AXES5, site: SITE5, ...SPEC }, (p, o) => embryo28Model(p, o), false, CONT5);

/** Waits for the sculpted body (built off the main thread). */
export function Embryo28in3D(props: SceneProps) {
  return useGeoReady([EMBRYO28]) ? <View {...props} /> : <Loading3D />;
}
Embryo28in3D.geo = ['embryo28'];
Embryo28in3D.spec = (View as { spec?: unknown }).spec;
Embryo28in3D.modelDay = (t: number) => dayOf(poseAt(Embryo28in3D.spec as Spec, t).pose);
