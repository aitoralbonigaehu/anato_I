'use client';

import { orbit, poseStage as poseStage14, type StageSpec } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { CUT_Z, DC, DP0, Z_NODE, discModel, type DiscOpts, type DiscPose } from './disc-model';

/**
 * Topic 3 in 3D: the germ disc (disc-model.ts). Gastrulation as the notes' block figure: the disc from above with the
 * amnion cut near its edge, and a transverse cut through the primitive streak showing the cells going in.
 */

/** The topic's camera continuity. */
export const CONT3 = 'hirugarren-astea';

type Spec = StageSpec<DiscPose, DiscOpts>;

const cam = (yaw: number, elev: number, dist: number, target: V3 = [0, 0, 0]) => orbit(yaw, elev, dist, target, [0, 0]);
/** The middle of the cut face (the section through the streak). */
const SEC: V3 = [0, 0.02, CUT_Z];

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
      run: [0.08, 0.9],
      cam: cam(16, 34, 2.4, [0, 0.05, CUT_Z - 0.2]),
      fit: false,
      glide: 0.06,
      dim: ['epiblastoa', 'ildo-primitiboa'],
      names: [
        { id: 'epiblastoa', sub: 'zelulak erdirantz' },
        { id: 'ildo-primitiboa', sub: 'botila-zelulak', from: 0.5 },
      ],
      note: 'Epiblastoko zelulak erdiko lerrorantz lerratzen dira; ildoan botila-itxura hartzen dute',
    },
    {
      to: { flow: 0.6, endo: 0.2 },
      run: [0.06, 0.9],
      cam: cam(10, 18, 1.15, SEC),
      fit: false,
      glide: 0.06,
      dim: ['gastrulazioa', 'ildo-primitiboa'],
      names: [{ id: 'gastrulazioa', text: 'Inbaginazioa', sub: 'zelulak azpira', from: 0.4 }, { id: 'ildo-primitiboa', small: true }],
      note: 'Ildoaren hondoan zelulak epiblastotik askatu eta azpira jaisten dira: inbaginazioa',
    },
    {
      to: { flow: 0.75, endo: 1 },
      run: [0.06, 0.92],
      cam: cam(8, 16, 1.4, [0, -0.02, CUT_Z]),
      fit: false,
      glide: 0.06,
      dim: ['endodermoa', 'hipoblastoa'],
      names: [
        { id: 'endodermoa', sub: 'lehen taldea', from: 0.35 },
        { id: 'hipoblastoa', sub: 'alboetara bultzatua', from: 0.6 },
      ],
      note: 'Lehen taldea hipoblastoaren mailaraino jaisten da eta erdian txertatzen da: endodermoa',
    },
    {
      to: { flow: 1, meso: 1 },
      run: [0.06, 0.92],
      cam: cam(10, 16, 1.6, [0, 0.03, CUT_Z]),
      fit: false,
      glide: 0.06,
      dim: ['mesodermo-intraenbrionarioa'],
      names: [{ id: 'mesodermo-intraenbrionarioa', sub: 'bigarren taldea, zelula izartsuak', from: 0.45 }],
      note: 'Bigarren taldea geruzen artean geratzen da eta alboetara zabaltzen da: enbrioi barruko mesodermoa',
    },
    {
      to: { ecto: 1 },
      run: [0.1, 0.7],
      cam: cam(14, 20, 1.6, [0, 0.05, CUT_Z]),
      fit: false,
      glide: 0.06,
      dim: ['ektodermoa'],
      names: [{ id: 'ektodermoa', sub: 'goian geratzen direnak', from: 0.3 }],
      note: 'Inbaginatzen ez diren zelulak goian geratzen dira: ektodermoa',
    },
    {
      cam: cam(16, 30, 2.6, [0, -0.05, CUT_Z - 0.25]),
      fit: false,
      glide: 0.06,
      dim: ['hiru-orriko-diskoa', 'ektodermoa', 'endodermoa', 'mesodermo-intraenbrionarioa', 'gastrulazioa'],
      names: [
        { id: 'ektodermoa' },
        { id: 'mesodermo-intraenbrionarioa', small: true },
        { id: 'endodermoa' },
        { id: 'hiru-orriko-diskoa', from: 0.3 },
        { id: 'gastrulazioa', sub: 'kaudalean 4. astearen bukaerara arte', from: 0.5 },
      ],
      note: 'Hiru orriko diskoa: ektodermoa, mesodermoa eta endodermoa',
    },
  ],
};

export const Gastrulation3D = poseStage14<DiscPose, DiscOpts>(
  { right: [236, 468], look: LOOK_V2, fit: {}, strictAnchors: true, axes: null, ...GAST },
  (p, o) => discModel(p, o),
  false,
  CONT3,
);
