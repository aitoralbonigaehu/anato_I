'use client';

import type { SceneProps } from '@/components/kit';
import { Loading3D } from '@/components/kit/three/Stage3D';
import { Hud } from '@/components/scenes/week1/common';
import { orbit, poseAt, poseStage, type StageSpec } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import { useGeoReady } from '@/lib/three-d/offthread';
import { link, type Site } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { fade } from '@/lib/sim/anim';
import { AXES5, CONT5 } from './Embryo28x3D';
import { E56P0, EMBRYO56, embryo56Model, handDetail, type E56Opts, type E56Pose } from './embryo56-model';

/**
 * Topic 5, step 2 in 3D: the same visit goes on with the embryo of days 42, 48 and 56 (the notes' three figures). The
 * camera comes to the face, the ear and the plates and always keeps enough of the body to know where it is.
 */

const SITE5B: Site = { key: 'embryo56', place: link('trunk', 1, [0, 0, 0], [0, 0, 0]) };
const cam = (yaw: number, elev: number, dist: number, target: V3 = [0, 0, 0]) => orbit(yaw, elev, dist, target, [0, 0]);

type Spec = StageSpec<E56Pose, E56Opts>;
export const S_E56 = [0, 0.13, 0.23, 0.32, 0.5, 0.6, 0.78, 0.9] as const;

const dayOf = (d: number) => Math.round(d < 1 ? 42 + 6 * d : 48 + 8 * (d - 1));

/** Match the five raised rays to the four intervening grooves, with the
 * plate kept in its own frame while it changes orientation on the embryo. */
function HandDetail({ day, t }: { day: number; t: number }) {
  const opacity = fade(t, 0.365, 0.6, 0.015);
  if (opacity < 0.01) return null;
  const { edge, rays, grooves, depth } = handDetail(day);
  const contour = 'M' + edge.map(([x, y]) => `${(x * 216).toFixed(1)} ${(-y * 216).toFixed(1)}`).join('L') + 'Z';
  return (
    <g transform="translate(142 479)" opacity={opacity} pointerEvents="none" textAnchor="middle">
      <defs>
        <radialGradient id="w5-hand-section" cx="47%" cy="74%" r="74%">
          <stop stopColor="#fbdac0" />
          <stop offset="0.76" stopColor="#d88d79" />
          <stop offset="1" stopColor="#985055" />
        </radialGradient>
      </defs>
      <text y={-130} fill="#f3e5d7" fontSize={14} fontWeight={600}>Esku-plaka handituta</text>
      <path d={contour} fill="#864448" transform="translate(0 6)" />
      <path d={contour} fill="url(#w5-hand-section)" stroke="#f4bca7" strokeWidth={2} />
      {rays.map(([x, y], i) => (
        <g key={i} strokeLinecap="round">
          <path d={`M${64 * x} ${-64 * y} L${201 * x} ${-201 * y}`} stroke="#9e5347" strokeWidth={14} opacity={0.45} />
          <path d={`M${64 * x} ${-64 * y} L${201 * x} ${-201 * y}`} stroke="#ffdfae" strokeWidth={10} />
          <path d={`M${78 * x} ${-78 * y} L${195 * x} ${-195 * y}`} stroke="#fff4dd" strokeWidth={3} />
        </g>
      ))}
      <g opacity={depth}>
        {grooves.map(([x, y], i) => (
          <path key={i} d={`M${(192 - 95 * depth) * x} ${-(192 - 95 * depth) * y} L${216 * x} ${-216 * y}`}
            stroke="#80333c" strokeLinecap="round" strokeWidth={5} />
        ))}
      </g>
      <text y={31} fontSize={14} fill="#ffe5b6" fontWeight={600}>
        5 izpi<tspan fill="#f6b2ac" opacity={depth}> · tartean 4 ildo</tspan>
      </text>
    </g>
  );
}

/** The head against the whole length, at the embryo's back. */
function Half({ t, y0, y1, y2, x }: { t: number; y0: number; y1: number; y2: number; x: number }) {
  const show = Math.max(0, Math.min(1, (t - 0.925) / 0.015));
  if (show <= 0.02) return null;
  return (
    <g pointerEvents="none" opacity={show} strokeLinecap="round" fill="none">
      <path d={`M${x} ${y1}V${y2}M${x - 6} ${y2}h12`} stroke="#b4afa6" strokeWidth={2.4} />
      <path d={`M${x - 6} ${y0}h12M${x} ${y0}V${y1}M${x - 6} ${y1}h12`} stroke="#ffb86b" strokeWidth={3.4} />
      <text x={x + 14} y={(y0 + y1) / 2 + 5} className="note note-accent" stroke="none" style={{ fontSize: 15, fontWeight: 600 }}>burua ≈ ½</text>
      <text x={x + 14} y={(y1 + y2) / 2 + 5} fill="#cfc9be" stroke="none" style={{ fontSize: 14 }}>gorputza</text>
    </g>
  );
}

const SPEC: Spec = {
  S: S_E56,
  pose: { ...E56P0 },
  opts: {},
  // The left names end above the age counter.
  section: (t) => ({ show: 1, node: null, left: [130, t >= 0.365 && t < 0.6 ? 311 : 500] }),
  caption: 'Enbrioia 42. egunetik 56.era (3D eredua), apunteetako hiru irudien arabera',
  steps: [
    {
      cam: cam(74, 6, 14, [0, 0, 0]),
      names: [{ id: 'zilborrestea', small: true, from: 0.4 }],
      note: 'Burua gorputza baino askoz gehiago hazi da, eta aurpegia eratzen hasi',
    },
    {
      cam: cam(78, 2, 8.6, [0, 0.55, 0.75]),
      dim: ['begia', 'betazala', 'ildo-nasolakrimala', 'sudur-hobia'],
      names: [{ id: 'begia', text: 'Begi pigmentatua' }, { id: 'betazala', from: 0.15 }, { id: 'ildo-nasolakrimala', sub: 'begitik sudurrera', from: 0.35 }, { id: 'sudur-hobia', from: 0.5 }],
      note: '42. eguna: begia pigmentatuta; ildo nasolakrimala begitik sudur hobira',
    },
    {
      cam: cam(94, 6, 8.2, [0, 0.8, 0.1]),
      dim: ['belarriaren-goraguneak', 'kanpoko-entzumenbidea'],
      names: [{ id: 'belarriaren-goraguneak', sub: 'gero, pabiloia' }, { id: 'kanpoko-entzumenbidea', text: 'Kanpoko belarri meatoa', from: 0.25 }, { id: 'begia', text: 'Begi pigmentatua', small: true }, { id: 'bihotz-goragunea', small: true, from: 0.5 }],
      note: 'Goraguneak meatoaren inguruan: bat egingo dute belarriaren pabiloia eratzeko',
    },
    {
      cam: cam(84, 0, 10.4, [0, -1, 0.1]),
      glide: 0.04,
      dim: ['esku-plaka', 'oin-plaka', 'hatzetako-izpiak'],
      names: [{ id: 'esku-plaka', sub: 'zati distala lautu da', from: 0.1 }, { id: 'hatzetako-izpiak', from: 0.3 }, { id: 'oin-plaka', sub: '1–2 egun atzeratuta', from: 0.45 }, { id: 'bihotz-goragunea', small: true }, { id: 'zilborrestea', small: true }],
      note: 'Lehen ertzadura: zati proximala eta distala. Distala lautu eta plaka bihurtzen da',
    },
    {
      to: { day: 1 },
      run: [0.04, 0.5],
      cam: cam(66, 2, 10.8, [0, -1.08, 0.4]),
      glide: 0.04,
      dim: ['izpiarteko-ildoak', 'eskumuturra', 'hatzetako-izpiak'],
      names: [{ id: 'eskumuturra', from: 0.45 }, { id: 'izpiarteko-ildoak', from: 0.55 }, { id: 'hatzetako-izpiak', from: 0.5 }, { id: 'zilborrestea', small: true }],
      note: '48. eguna: bigarren ertzadura → hiru segmentu (besoa, besaurrea, eskua)',
    },
    {
      to: { day: 1 },
      cam: cam(98, 8, 14.2, [0, -0.1, 0]),
      glide: 0.04,
      dim: ['belarriaren-pabiloia', 'lepoko-tolestura', 'gibelaren-goragunea', 'kanpoko-entzumenbidea'],
      names: [{ id: 'belarriaren-pabiloia' }, { id: 'kanpoko-entzumenbidea', from: 0.12 }, { id: 'lepoko-tolestura', from: 0.25 }, { id: 'gibelaren-goragunea', sub: 'alde bentralean', from: 0.4 }, { id: 'begia', small: true, from: 0.5 }, { id: 'betazala', small: true, from: 0.5 }, { id: 'zilborrestea', small: true, from: 0.5 }, { id: 'eskumuturra', small: true, from: 0.55 }, { id: 'hatzetako-izpiak', small: true, from: 0.55 }],
      note: 'Belarria eta lepoa bereizten dira; sabelean gibela nabarmentzen da',
    },
    {
      to: { day: 2 },
      run: [0.03, 0.42],
      cam: cam(80, 4, 14.2, [0, -0.1, 0.1]),
      glide: 0.04,
      names: [
        { id: 'sare-baskularra', from: 0.3 },
        { id: 'sudurra', from: 0.36 },
        { id: 'ahoa', from: 0.4 },
        { id: 'beheko-maxilarra', from: 0.44 },
        { id: 'sorbalda', from: 0.5 },
        { id: 'besoa', from: 0.54 },
        { id: 'ukondoa', from: 0.58 },
        { id: 'eskumuturra', from: 0.62 },
        { id: 'belauna', from: 0.68 },
        { id: 'oinzola', from: 0.72 },
        { id: 'behatzak', from: 0.76 },
        { id: 'begia', small: true, from: 0.8 },
        { id: 'betazala', small: true, from: 0.8 },
        { id: 'belarriaren-pabiloia', small: true, from: 0.8 },
        { id: 'zilborrestea', small: true, from: 0.8 },
      ],
      note: '56. eguna: aurpegia, gorputz-adarren artikulazioak eta behatzak bereizita',
    },
    {
      to: { day: 2 },
      cam: cam(90, 0, 14.4, [0, -0.1, 0]),
      names: [{ id: 'sare-baskularra', small: true }, { id: 'begia', small: true }, { id: 'sudurra', small: true }, { id: 'eskumuturra', small: true }, { id: 'zilborrestea', small: true }, { id: 'behatzak', small: true }],
      note: 'Enbrioi aroaren amaiera: burua luzeraren ia erdia',
    },
  ],
  over: (t, at, pose, pts) => {
    const a = at(pts.erpina), b = at(pts.kokotsa), c = at(pts.ipurdia), back = at(pts['lepoko-tolestura']);
    return (
      <>
        <Half t={t} y0={a.y} y1={b.y} y2={c.y} x={Math.max(a.x, b.x, c.x, back.x) + 80} />
        <HandDetail day={pose.day} t={t} />
        <Hud value={dayOf(pose.day)} unit=". eguna" caption="Enbrioiaren adina" />
      </>
    );
  },
};

const View = poseStage<E56Pose, E56Opts>({ right: [236, 468], look: LOOK_V2, fit: false, strictAnchors: true, axes: AXES5, site: SITE5B, ...SPEC }, (p, o) => embryo56Model(p, o), false, CONT5);

/** Waits for the sculpted body (built off the main thread). */
export function Embryo56in3D(props: SceneProps) {
  return useGeoReady([EMBRYO56]) ? <View {...props} /> : <Loading3D />;
}
Embryo56in3D.geo = ['embryo56'];
Embryo56in3D.spec = (View as { spec?: unknown }).spec;
Embryo56in3D.modelDay = (t: number) => dayOf(poseAt(Embryo56in3D.spec as Spec, t).pose.day);
