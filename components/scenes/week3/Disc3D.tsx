'use client';

import { orbit, poseStage as poseStage14, type StageSpec } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { MotionPath } from '@/components/kit/three/MotionPath';
import { seg } from '@/lib/sim/anim';
import { CUT_Z, DC, DP0, Z_NODE, discModel, type DiscOpts, type DiscPose } from './disc-model';

/**
 * Topic 3 in 3D: the germ disc (disc-model.ts). Gastrulation as the notes' block figure: the disc from above with the
 * amnion cut near its edge, and a transverse cut through the primitive streak showing the cells going in.
 */

/** The topic's camera continuity. */
export const CONT3 = 'hirugarren-astea';

type Spec = StageSpec<DiscPose, DiscOpts>;

const cam = (yaw: number, elev: number, dist: number, target: V3 = [0, 0, 0]) => orbit(yaw, elev, dist, target, [0, 0]);

const KEY_LAYERS = [
  { color: DC.epi, text: 'epiblastoa → ektodermoa' },
  { color: DC.meso, text: 'enbrioi barruko mesodermoa' },
  { color: DC.endo, text: 'endodermoa' },
  { color: DC.hypo, text: 'hipoblastoa' },
] as const;

export const S_GAST = [0, 0.08, 0.16, 0.23, 0.31, 0.41, 0.5, 0.64, 0.78, 0.88] as const;

const GAST: Spec = {
  S: S_GAST,
  pose: DP0,
  opts: {},
  caption: 'Ernetze diskoa 3Dn, lerro primitiboaren mailan zeharka moztuta (amniosa ertzean moztuta)',
  key: KEY_LAYERS,
  keyTitle: 'Geruzak',
  over: (t, at, pose, pts) => {
    if (pts['cut-guide-0'] && t >= 0.275 && t < 0.35) {
      const curve = Array.from({ length: 33 }, (_, i) => at(pts['cut-guide-' + i]));
      const middle = curve[16];
      const d = 'M' + curve.map(p => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join('L');
      const opacity = seg(t, 0.275, 0.296) * (1 - seg(pose.cut, 0.48, 0.96));
      return (
        <g pointerEvents="none" fill="none" opacity={opacity}>
          <path d={d} stroke="#15233c" strokeWidth="5" strokeOpacity=".8" />
          <path d={d} stroke="#ffedba" strokeWidth="2.6" strokeDasharray="9 5" />
          {middle.y < 535 && <g transform={`translate(${middle.x} ${middle.y + 31})`}>
            <rect x={-94} y={-18} width={188} height={30} rx={8} fill="#192035" stroke="#ffe0a2" />
            <text textAnchor="middle" fill="#ffedba" fontWeight={650} fontSize={17} y={3}>Zeharkako ebakia</text>
          </g>}
        </g>
      );
    }
    if (t >= S_GAST[8] && t < S_GAST[9]) {
      const show = seg(t, S_GAST[8], S_GAST[8] + 0.008) * (1 - seg(t, S_GAST[9] - 0.012, S_GAST[9]));
      return [-1, 1].map(side => (
        <MotionPath key={side} at={at} track color="#e1f6ff" opacity={show}
          points={[pts[`ecto-start-${side}`], pts[`ecto-cursor-${side}`]]} />
      ));
    }
    const entry = pts['streak-entry'];
    if (!entry || t < S_GAST[4] || t >= S_GAST[8]) return null;
    const meso = t >= S_GAST[7];
    const wave = meso ? 'meso' : 'endo';
    const strength = seg(meso ? pose.meso : pose.flow, 0, 0.05);
    const entered = meso ? pose.meso >= 0.22 : pose.flow >= 0.45;
    const colour = meso ? '#ffaea6' : '#ffe485';
    return [-1, 1].map(side => {
      const tip = pts[`${wave}-front-${side}`];
      const start = pts[`${wave}-origin-${side}`];
      if (!tip || !start) return null;
      const marker = at(tip);
      const originMark = at(start);
      // Keep the shaft clear of the cells and the white tracking dot.
      const lane = side * 0.024;
      const rise = entered ? 1 : seg(start[0] * side - tip[0] * side, 0, 0.16);
      // Trace a curved route on the surface, then down into the groove.
      // When the front spreads, the path follows just above it. Avoid a
      // second arrow across the nuclei as the two rows separate.
      const surface = Math.max(start[1], entry[1] + 0.096);
      const h = start[1] + (surface - start[1]) * rise;
      const endX = entered ? lane : tip[0];
      const turn = entered ? 0.064 : 0;
      const path: V3[] = [];
      for (let j = 0; j <= 10; j++) {
        const r = j / 10, q = 1 - r;
        path.push([start[0] * q + (endX + side * turn) * r, start[1] * q + h * r + 0.15 * q * r * rise, start[2]]);
      }
      if (entered) {
        const y = tip[1] + (meso ? 0.039 : 0.032);
        const bend = Math.max(0, Math.min(0.048, (h - y) / 2));
        for (let j = 1; j <= 6; j++) {
          const u = j / 6;
          path.push([lane + side * turn * (1 - u) ** 2, h - bend * u ** 2, tip[2]]);
        }
        if (Math.abs(tip[0]) > 0.068) {
          path.push([lane, y + bend, tip[2]]);
          for (let j = 1; j <= 6; j++) {
            const u = j / 6;
            path.push([lane + side * 0.039 * u ** 2, y + bend * (1 - u) ** 2, tip[2]]);
          }
          path.push([tip[0], y, tip[2]]);
        } else path.push([lane, y, tip[2]]);
      }
      const displaced = pts[`hypo-front-${side}`];
      const origin = pts[`hypo-start-${side}`];
      // Draw the displacement just below the row, leaving the colour change
      // and the cells at either side of the boundary visible in a still.
      const below = ([x, y, z]: V3): V3 => [x, y - 0.065, z];
      return (
        <g key={side} pointerEvents="none" opacity={strength}>
          <MotionPath at={at} points={path} opacity={0.92 - 0.62 * seg(meso ? pose.meso : pose.endo, 0.49, 0.96)}
            color={entered && t >= S_GAST[5] ? colour : '#c6deff'} />
          <circle cx={originMark.x} cy={originMark.y} r={4} fill="#c6deff" />
          <circle cx={marker.x} cy={marker.y} r={13} fill="none" stroke="#222338" strokeWidth={5} />
          <circle cx={marker.x} cy={marker.y} r={13} fill="none" stroke={entered ? colour : '#c6eaff'} strokeWidth={3} />
          {!meso && origin && displaced && t >= S_GAST[6] &&
            <MotionPath at={at} points={[below(origin), below(displaced)]} color={DC.hypo}
              opacity={seg(t, 0.5, 0.52)} />}
        </g>
      );
    });
  },
  steps: [
    {
      cam: cam(14, 26, 2.3, [0, 0.0, CUT_Z - 0.05]),
      fit: false,
      glide: 0.05,
      names: [
        { id: 'epiblastoa', sub: 'zelula luzeak' },
        { id: 'hipoblastoa', sub: 'zelula kubikoak', from: 0.25 },
        { id: 'amnios-barrunbea', sub: 'gainean', from: 0.5 },
        { id: 'bitelo-zaku-sekundarioa', sub: 'azpian', from: 0.65 },
      ],
      note: 'Bi orriko diskoa: epiblastoa goian, hipoblastoa behean; amniosa gainean, bitelo zakua azpian',
    },
    {
      to: { streak: 1, cut: 0 },
      run: [0.05, 0.85],
      cam: cam(0, 70, 5.2, [0, 0, 0]),
      fit: false,
      glide: 0.06,
      dim: ['lerro-primitiboa'],
      names: [{ id: 'lerro-primitiboa', sub: 'alde kaudalean, erdiko lerroan', from: 0.4 }, { id: 'bi-orriko-diskoa', small: true, from: 0.6 }],
      note: 'Epiblastoko zelulak erdiko lerroan metatzen dira, alde kaudalean: lerro primitiboa',
    },
    {
      to: { groove: 1 },
      run: [0.1, 0.85],
      cam: cam(0, 66, 3.4, [0, 0, 0.45]),
      fit: false,
      glide: 0.06,
      dim: ['ildo-primitiboa', 'lerro-primitiboa'],
      names: [{ id: 'ildo-primitiboa', sub: 'lerroaren erdiko sakonunea', from: 0.4 }, { id: 'lerro-primitiboa', small: true }],
      note: 'Lerro primitiboaren erdian sakonune bat: ildo primitiboa',
    },
    {
      to: { node: 1 },
      run: [0.1, 0.85],
      cam: cam(0, 58, 1.8, [0, 0.12, Z_NODE + 0.15]),
      fit: false,
      glide: 0.06,
      dim: ['nodo-primitiboa', 'hobitxo-primitiboa'],
      names: [
        { id: 'nodo-primitiboa', sub: 'Hensen-en nodoa', from: 0.35 },
        { id: 'hobitxo-primitiboa', from: 0.6 },
      ],
      note: 'Lerroaren mutur kranealean nodo primitiboa (Hensen); haren erdian hobitxo primitiboa',
    },
    {
      to: { flow: 0.45, bottle: 1, cut: 1 },
      cutFirst: 'cut',
      run: [0.27, 0.9],
      cam: cam(16, 34, 2.4, [0, 0.05, CUT_Z - 0.2]),
      fit: false,
      glide: 0.06,
      dim: ['epiblastoa', 'ildo-primitiboa'],
      names: [
        { id: 'epiblastoa', sub: 'zelulak erdirantz' },
        { id: 'ildo-primitiboa', p: 'streak-entry', sub: 'botila-zelulak', from: 0.5 },
      ],
      note: 'Epiblastoko zelulak erdiko lerrorantz lerratzen dira; ildoan botila-itxura hartzen dute',
    },
    {
      to: { flow: 0.6, endo: 0.2 },
      run: [0.06, 0.9],
      cam: cam(1, 7, 1.19, [0, 0.064, CUT_Z]),
      fit: false,
      glide: 0.06,
      dim: ['gastrulazioa', 'ildo-primitiboa'],
      names: [{ id: 'gastrulazioa', p: 'endo-front-1', text: 'Inbaginazioa', sub: 'zelulak azpira', from: 0.4 }, { id: 'ildo-primitiboa', small: true }],
      note: 'Ildoaren hondoan zelulak epiblastotik askatu eta azpira jaisten dira: inbaginazioa',
    },
    {
      to: { flow: 0.75, endo: 1 },
      run: [0.06, 0.92],
      cam: cam(1, 7, 1.87, [0, 0.064, CUT_Z]),
      fit: false,
      glide: 0.06,
      dim: ['endodermoa', 'hipoblastoa'],
      names: [
        { id: 'endodermoa', sub: 'lehen taldea', from: 0.35 },
        { id: 'hipoblastoa', sub: 'alboetara bultzatua', from: 0.6 },
      ],
      note: 'Lehen taldea txertatzean, hipoblastoko zelulak alboetara mugitzen dira',
    },
    {
      to: { flow: 1, meso: 1 },
      run: [0.06, 0.92],
      cam: cam(1, 7, 1.87, [0, 0.095, CUT_Z]),
      fit: false,
      glide: 0.06,
      dim: ['mesodermo-intraenbrionarioa', 'endodermoa'],
      names: [{ id: 'mesodermo-intraenbrionarioa', sub: 'bigarren taldea, zelula izartsuak', from: 0.45 }],
      note: 'Bigarren taldea epiblastoaren eta endodermoaren artean zabaltzen da',
    },
    {
      to: { ecto: 1 },
      run: [0, 0.73],
      cam: cam(1, 7, 1.87, [0, 0.095, CUT_Z]),
      fit: false,
      glide: 0.06,
      dim: ['ektodermoa'],
      names: [{ id: 'ektodermoa', sub: 'goian geratzen direnak', from: 0.18 }],
      note: 'Begiratu goiko geruzari. Inbaginatu ez diren epiblastoko zelulek ektodermoa osatzen dute.',
    },
    {
      cam: cam(10, 20, 2.75, [0, -0.02, CUT_Z - 0.14]),
      fit: false,
      glide: 0.06,
      dim: ['hiru-orriko-diskoa', 'ektodermoa', 'endodermoa', 'mesodermo-intraenbrionarioa', 'gastrulazioa'],
      names: [
        { id: 'ektodermoa' },
        { id: 'mesodermo-intraenbrionarioa', text: 'Mesodermoa' },
        { id: 'endodermoa' },
        { id: 'hiru-orriko-diskoa', from: 0.3 },
        { id: 'gastrulazioa', sub: 'alde kaudalean', from: 0.5 },
      ],
      note: 'Hiru orriko diskoa: ektodermoa, mesodermoa eta endodermoa',
    },
  ],
};

export const Gastrulation3D = poseStage14<DiscPose, DiscOpts>(
  { left: [100, 222], right: [402, 546], look: { ...LOOK_V2, ao: 0.68, aoReach: 0.036, refineStill: true }, fit: {}, strictAnchors: true, axes: null, ...GAST },
  (p, o) => discModel(p, o),
  false,
  CONT3,
);
