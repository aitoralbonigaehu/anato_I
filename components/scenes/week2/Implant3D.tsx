'use client';

import { orbit, poseStage as poseStage14, type StageSpec } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import { link, type Site } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { Hud } from '@/components/scenes/week1/common';
import { MotionPath } from '@/components/kit/three/MotionPath';
import { seg } from '@/lib/sim/anim';
import { IC, IP0, centreOf, implantModel, type ImplantOpts, type ImplantPose } from './implant-model';
import { FusionDetail } from './FusionDetail';

/**
 * Topic 2 in 3D: the second week on one conceptus sinking into one block of endometrium (implant-model.ts), one
 * camera through the four stages (days 8, 9, 11–12, 13). Played on from the stage before, the next one runs on
 * from where it left the model, as topics 16–19 do; the 2D sections stay as the second views.
 */

/** The topic's camera continuity and the one model's site. */
export const CONT2 = 'bigarren-astea-2';
const SITE2: Site = { key: 'implant', place: link('trunk', 1, [0, 0, 0], [0, 0, 0]) };

type Spec = StageSpec<ImplantPose, ImplantOpts>;

/** Endometrium up (deep), the uterine cavity down: the notes' sections. */
const AXES = {
  up: 'endometrioa (sakona)',
  front: 'aurrea',
  side: 'ezkerra',
  sideDir: [1, 0, 0] as V3,
  edges: { up: 'Endometrioa (sakona)', down: 'Umetokiaren barrunbea', front: 'Ebakidura', back: 'Atzea', side: 'Ezkerra', otherSide: 'Eskuina' },
};

function stage2(spec: Spec) {
  // A step frames the whole conceptus unless it says otherwise.
  const steps = spec.steps.map((s) => ({ ...s, fit: s.fit ?? ['kontzeptua'] }));
  return poseStage14<ImplantPose, ImplantOpts>({ right: [236, 468], look: { ...LOOK_V2, ao: 0.66, aoReach: 0.035, refineStill: true }, fit: {}, strictAnchors: true, axes: AXES, site: SITE2, ...spec, steps }, (p, o) => implantModel(p, o), false, CONT2);
}

const cam = (yaw: number, elev: number, dist: number, target: V3 = [0, 0, 0]) => orbit(yaw, elev, dist, target, [0, 0]);
/** The conceptus's centre on a day, raised by dy. */
const at = (day: number, dy = 0, dx = 0): V3 => {
  const c = centreOf(day);
  return [c[0] + dx, c[1] + dy, c[2]];
};

const KEY_TROPH = [
  { color: IC.cyto, text: 'zitotrofoblastoa' },
  { color: IC.syn, text: 'sinzitiotrofoblastoa' },
  { color: IC.epi, text: 'epiblastoa' },
  { color: IC.hypo, text: 'hipoblastoa' },
] as const;
const KEY_9 = [
  { color: IC.syn, text: 'sinzitiotrofoblastoa' },
  { color: IC.lacuna, text: 'bakuolak → lakuak' },
  { color: IC.heuser, text: 'Heuser-en mintza' },
  { color: IC.vessel, text: 'sinusoideak' },
] as const;
const KEY_11 = [
  { color: IC.blood, text: 'amaren odola lakuetan' },
  { color: IC.meso, text: 'enbrioi kanpoko mesodermoa' },
  { color: IC.chorion, text: 'korion barrunbea' },
  { color: IC.decid, text: 'desidua-zelulak' },
] as const;
const KEY_13 = [
  { color: IC.cyto, text: 'zito-ardatza (biloxka)' },
  { color: IC.syn, text: 'sinzitio-estalkia' },
  { color: IC.meso, text: 'korion plaka' },
  { color: IC.hypo, text: 'bitelo zaku sekundarioa' },
] as const;

// ———————————————————————————— 1. 8. eguna ————————————————————————————

export const S_8 = [0, 0.12, 0.24, 0.4, 0.47, 0.62, 0.74, 0.9] as const;
const D8 = 8;
/** The disc's middle on day 8 (the cameras' close-ups aim at it). */
const DISC8: V3 = at(D8, 0.62);

const DAY8: Spec = {
  S: S_8,
  pose: IP0,
  opts: {},
  caption: 'Endometrioa eta blastozistoa erditik moztuta (3D eredua): estroma goian, umetokiaren barrunbea behean',
  steps: [
    {
      to: { day: 8, split: 1 },
      run: [0.04, 0.85],
      cam: cam(14, 6, 7.2, at(D8, 0.3)),
      glide: 0.06,
      fit: ['kontzeptua', 'endometrio-epitelioa'],
      dim: ['zitotrofoblastoa', 'sinzitiotrofoblastoa'],
      names: [
        { id: 'zitotrofoblastoa', sub: 'barrukoa: zelulak mugekin' },
        { id: 'sinzitiotrofoblastoa', sub: 'kanpokoa: nukleo ugariko magma', from: 0.35 },
        { id: 'endometrio-epitelioa', small: true, from: 0.55 },
      ],
      note: 'Trofoblastoa bitan banatzen da: zitotrofoblastoa barruan, sinzitiotrofoblastoa kanpoan, endometrioan sartzen',
      key: KEY_TROPH,
      keyTitle: '8. eguna',
    },
    {
      to: { fuse: 1 },
      run: [0.04, 0.96],
      cam: cam(3, 5, 2.44, at(D8, 1.15)),
      fit: false,
      glide: 0.05,
      dim: ['zitotrofoblastoa', 'sinzitiotrofoblastoa'],
      names: [
        { id: 'zitotrofoblastoa', p: [0.37, 1.3, 0.015], sub: 'zelulak zatitu eta igotzen dira' },
        { id: 'sinzitiotrofoblastoa', sub: 'nukleoak bai, mintzik ez', from: 0.3 },
      ],
      note: 'Zito-zelulak zatitu, sinziziora pasatu eta mintza galtzen dute: sinzitioa horrela hazten da',
      key: KEY_TROPH,
      keyTitle: '8. eguna',
    },
    {
      to: { layers: 1 },
      run: [0.06, 0.8],
      cam: cam(3, 4, 2.28, DISC8),
      fit: false,
      glide: 0.05,
      dim: ['epiblastoa', 'hipoblastoa'],
      names: [
        { id: 'epiblastoa', sub: 'zelula zilindriko altuak', from: 0.3 },
        { id: 'hipoblastoa', sub: 'zelula kubiko txikiak', from: 0.45 },
      ],
      note: 'Enbrioblastoa bi zelula motatan: epiblastoa (goian, urdina) eta hipoblastoa (blastozelearen ondoan, horia)',
      key: KEY_TROPH,
      keyTitle: '8. eguna',
    },
    {
      cam: cam(22, 18, 2.5, DISC8),
      fit: false,
      glide: 0.06,
      dim: ['bi-orriko-diskoa', 'epiblastoa', 'hipoblastoa'],
      names: [{ id: 'bi-orriko-diskoa', sub: 'egitura laua, bi orri' }, 'epiblastoa', 'hipoblastoa'],
      note: 'Bi orri elkarren gainean: bi orriko ernetze diskoa. Hortik sortuko dira enbrioiaren organo guztiak',
      key: KEY_TROPH,
      keyTitle: '8. eguna',
    },
    {
      to: { amnion: 0.62 },
      run: [0.06, 0.92],
      cam: cam(2, 4, 1.96, at(D8, 0.68)),
      fit: false,
      glide: 0.05,
      dim: ['amnios-barrunbea', 'epiblastoa'],
      names: [{ id: 'amnios-barrunbea', sub: 'hutsuneak elkartu dira', from: 0.59 }, { id: 'epiblastoa', sub: 'barrunbearen zorua' }],
      note: 'Epiblastoko zelulen artean hutsune txikiak agertu eta elkartzen dira: amnios barrunbea',
    },
    {
      to: { amnion: 1 },
      run: [0.04, 0.7],
      cam: cam(-7, 5, 1.96, at(D8, 0.68)),
      fit: false,
      glide: 0.05,
      dim: ['amnioblastoak', 'amnios-barrunbea', 'epiblastoa'],
      names: [{ id: 'amnioblastoak', sub: 'barrunbearen sabaia', from: 0.2 }, { id: 'amnios-barrunbea', small: true }, { id: 'epiblastoa', sub: 'barrunbearen zorua' }],
      note: 'Zitotrofoblastoaren ondoan geratzen diren epiblasto-zelulak amnioblastoak dira: barrunbearen sabaia',
    },
    {
      to: { oedema: 1 },
      run: [0.05, 0.9],
      cam: cam(12, 4, 11, [0, 2.2, 0]),
      fit: false,
      glide: 0.06,
      dim: ['amaren-odol-hodiak', 'umetoki-guruina', 'endometrio-estroma'],
      names: [
        { id: 'amaren-odol-hodiak', sub: 'handitzen dira', from: 0.39 },
        { id: 'umetoki-guruina', sub: 'glukogenoa eta mukia jariatzen', from: 0.43 },
        { id: 'endometrio-estroma', sub: 'edematosoa: likidoa zelulen artean', from: 0.45 },
      ],
      note: 'Amaren endometrioa edematoso bihurtzen da: odol-hodiak handitu, likidoa metatu, guruinek jariatu',
    },
    {
      cam: cam(-5, 6, 2.45, DISC8),
      fit: false,
      glide: 0.06,
      dim: ['epiblastoa', 'hipoblastoa'],
      names: [
        { id: 'epiblastoa', sub: 'alde dortsala' },
        { id: 'hipoblastoa', sub: 'alde bentrala' },
      ],
      marks: [
        { p: [0, DISC8[1] + 0.42, 0.02], text: 'Dortsala ↑' },
        { p: [0, DISC8[1] - 0.3, 0.02], text: 'Bentrala ↓' },
      ],
      note: 'Polaritate dortso-bentrala ezarrita: epiblastoa dortsala, hipoblastoa bentrala',
    },
  ],
  over: (t, at, pose, pts) => {
    const nucleus = pts['fusion-nucleus'];
    const tip = t >= S_8[1] && t < S_8[2] && nucleus ? at(nucleus) : null;
    // Keep both ends open: a full tracking ring would look like a membrane.
    const brackets = 'M-10 -5 H-13 V5 H-10 M10 -5 H13 V5 H10';
    return (
      <>
        <Hud value={pose.day < 7.95 ? '7.–8.' : '8.'} unit=" eguna" caption="Ernalkuntzatik" />
        {tip && <FusionDetail progress={pose.fuse} opacity={1 - seg(t, S_8[2] - 0.015, S_8[2])}/>}
        {tip && (
          <g transform={`translate(${tip.x} ${tip.y})`} pointerEvents="none" fill="none" strokeLinecap="round" strokeLinejoin="round"
            opacity={1 - seg(t, S_8[2] - 0.015, S_8[2])}>
            <path d={brackets} stroke="#181522" strokeOpacity={0.75} strokeWidth={4} />
            <path d={brackets} stroke="#fff4b8" strokeWidth={2} />
          </g>
        )}
      </>
    );
  },
};

export const Day8_3D = stage2(DAY8);

// ———————————————————————————— 2. 9. eguna ————————————————————————————

export const S_9 = [0, 0.14, 0.28, 0.42, 0.5, 0.56, 0.78, 0.86] as const;
const P8: ImplantPose = { ...IP0, day: 8, split: 1, fuse: 1, layers: 1, amnion: 1, oedema: 1 };
const D9 = 9;

const DAY9: Spec = {
  S: S_9,
  pose: P8,
  opts: {},
  caption: 'Endometrioa eta blastozistoa erditik moztuta (3D eredua): blastozistoa ia guztiz sartuta',
  steps: [
    {
      to: { day: 9 },
      run: [0.04, 0.85],
      cam: cam(12, 6, 7.2, at(D9, 0.1)),
      glide: 0.06,
      dim: ['blastozistoa', 'sinzitiotrofoblastoa'],
      names: [
        { id: 'blastozistoa', sub: 'ia guztiz sartuta' },
        { id: 'sinzitiotrofoblastoa', sub: 'lodiago mutur enbrionarioan', from: 0.35 },
      ],
      note: 'Blastozistoa ia guztiz sartuta dago; sinzitiotrofoblastoak ia osorik inguratzen du',
      key: KEY_9,
      keyTitle: '9. eguna',
    },
    {
      to: { plug: 1 },
      run: [0.05, 0.8],
      cam: cam(6, -9, 4.15, [0, 0.24, 0]),
      fit: false,
      glide: 0.06,
      dim: ['fibrina-koagulua', 'endometrio-epitelioa'],
      names: [
        { id: 'fibrina-koagulua', sub: 'epitelioaren ordez', from: 0.3 },
        { id: 'endometrio-epitelioa', sub: 'oraindik ez da itxi' },
      ],
      note: 'Sartu den lekuan, epitelioaren ordez fibrina-koagulu bat: tapoi bat bezala',
      key: KEY_9,
      keyTitle: '9. eguna',
    },
    {
      to: { vac: 1 },
      run: [0.05, 0.9],
      cam: cam(4, 6, 3.45, at(D9, 1.12)),
      fit: false,
      glide: 0.06,
      dim: ['bakuolak', 'sinzitiotrofoblastoa'],
      names: [
        { id: 'bakuolak', sub: 'hutsune txikiak', from: 0.35 },
        { id: 'sinzitiotrofoblastoa', small: true },
      ],
      note: 'Sinzitiotrofoblastoaren barruan hutsune txikiak (bakuolak) irekitzen dira eta handituz doaz',
      key: KEY_9,
      keyTitle: '9. eguna',
    },
    {
      to: { lac: 1 },
      run: [0.04, 0.85],
      cam: cam(4, 6, 3.45, at(D9, 1.12)),
      fit: false,
      glide: 0.05,
      dim: ['lakuak', 'bakuolak'],
      names: [{ id: 'lakuak', sub: 'oraindik odolik gabe', from: 0.3 }, { id: 'bakuolak', small: true }],
      note: 'Bakuolak handitu eta elkartzean lakuak sortzen dira, batez ere mutur enbrionarioan',
      key: KEY_9,
      keyTitle: '9. eguna',
    },
    {
      cam: cam(-2, 10, 3.8, at(D9, 1.2)),
      fit: false,
      glide: 0.05,
      dim: ['lakuak', 'garai-lakunarra'],
      names: [{ id: 'garai-lakunarra', text: 'Garai lakunarra', sub: '9. eguna: lakuen garaia' }, { id: 'lakuak', small: true }],
      note: 'Lakuengatik, une honi garai lakunarra deritzo',
      key: KEY_9,
      keyTitle: '9. eguna',
    },
    {
      to: { heuser: 1 },
      run: [0.05, 0.9],
      cam: cam(-4, -3, 5.0, at(D9, -0.12)),
      fit: false,
      glide: 0.06,
      dim: ['hipoblastoa', 'heuser-mintza', 'zitotrofoblastoa'],
      names: [
        { id: 'hipoblastoa', sub: 'zelula berriak ertzetatik' },
        { id: 'heuser-mintza', sub: 'zitoaren barruko aurpegian', from: 0.3 },
        { id: 'zitotrofoblastoa', small: true, from: 0.45 },
      ],
      note: 'Hipoblasto-zelula berriek zitotrofoblastoaren barrualdea estaltzen dute: Heuser-en mintza (mintz exozelomikoa)',
      key: KEY_9,
      keyTitle: '9. eguna',
    },
    {
      cam: cam(6, -2, 5.0, at(D9, -0.12)),
      fit: false,
      glide: 0.05,
      dim: ['hasierako-bitelo-zakua', 'heuser-mintza', 'hipoblastoa'],
      names: [
        { id: 'hasierako-bitelo-zakua', sub: 'barrunbe exozelomikoa' },
        { id: 'heuser-mintza', small: true },
        { id: 'hipoblastoa', small: true, sub: 'sabaia' },
      ],
      note: 'Blastozelea → hasierako bitelo zakua: goian hipoblastoa, beste guztian Heuser-en mintza',
      key: KEY_9,
      keyTitle: '9. eguna',
    },
    {
      to: { sinus: 1 },
      run: [0.05, 0.85],
      cam: cam(10, 6, 7.4, at(D9, 0.6)),
      fit: ['kontzeptua', 'sinusoideak'],
      glide: 0.06,
      dim: ['sinusoideak'],
      names: [{ id: 'sinusoideak', sub: 'odol-hodi handituak', from: 0.35 }],
      note: 'Endometrioko odol-hodiak handitu eta sinusoide izena hartzen dute, habiratze-gunearen inguruan',
      key: KEY_9,
      keyTitle: '9. eguna',
    },
  ],
  over: (_t, at, pose, pts) => (
    <>
      <Hud value="9." unit=" eguna" caption="Ernalkuntzatik" />
      {pose.heuser > 0.06 && pose.heuser < 1 && ['heuser-left', 'heuser-right'].map(p =>
        <MotionPath key={p} at={at} points={[pts[p]]} color="#ffec94"
          opacity={seg(pose.heuser, 0.06, 0.15) * (1 - seg(pose.heuser, 0.9, 1))} track />)}
    </>
  ),
};

export const Day9_3D = stage2(DAY9);

// ———————————————————————————— 3. 11.–12. egunak ————————————————————————————

export const S_11 = [0, 0.06, 0.18, 0.28, 0.42, 0.54, 0.64, 0.72, 0.82, 0.92] as const;
const P9: ImplantPose = { ...P8, day: 9, plug: 1, vac: 1, lac: 1, heuser: 1, sinus: 1 };
const D10 = 9.6;
const D11 = 11.5;

const DAY11: Spec = {
  S: S_11,
  pose: P9,
  opts: {},
  caption: 'Endometrioa eta kontzeptua erditik moztuta (3D eredua): laku sarea, enbrioi kanpoko mesodermoa',
  steps: [
    {
      to: { day: D10, hole: 0.45, plug: 0.55 },
      run: [0.05, 0.85],
      cam: cam(12, -10, 5.4, at(D10, -0.6)),
      fit: ['fibrina-koagulua', 'kontzeptua'],
      glide: 0.06,
      dim: ['fibrina-koagulua', 'endometrio-epitelioa'],
      names: [
        { id: 'fibrina-koagulua', sub: 'txiki-txikia' },
        { id: 'endometrio-epitelioa', sub: 'goragunea barrunbera' },
      ],
      note: 'Fibrina-koagulua txiki-txikia da; endometrioan goragune bat: hor habiratu da',
      key: KEY_11,
      keyTitle: '11.–12. egunak',
    },
    {
      to: { net: 1 },
      run: [0.05, 0.9],
      cam: cam(3, 5, 4.65, at(D10, 1.13)),
      fit: false,
      glide: 0.06,
      dim: ['sare-lakunarra', 'lakuak'],
      names: [{ id: 'sare-lakunarra', sub: 'lakuak elkarren artean komunikatuta', from: 0.35 }, { id: 'lakuak', small: true }],
      note: 'Lakuak handitu eta elkarrekin komunikatzen dira: laku sarea',
      key: KEY_11,
      keyTitle: '11.–12. egunak',
    },
    {
      to: { erode: 1 },
      run: [0.05, 0.9],
      cam: cam(0, 3, 3.23, at(D10, 1.45, 0.28)),
      fit: false,
      glide: 0.04,
      dim: ['sinzitiotrofoblastoa', 'sinusoideak'],
      names: [
        { id: 'sinusoideak', p: 'sinus-breach', sub: 'pareta irekitzen ari da', from: 0.54 },
        { id: 'sinzitiotrofoblastoa', sub: 'barrurago sartzen', small: true },
      ],
      note: 'Sinzitioa endometrioan barrurago sartu eta amaren sinusoideen paretak urratzen ditu',
      key: KEY_11,
      keyTitle: '11.–12. egunak',
    },
    {
      to: { blood: 1 },
      run: [0.04, 0.9],
      cam: cam(3, 5, 4.65, at(D10, 1.13)),
      fit: false,
      glide: 0.05,
      dim: ['zirkulazio-uteroplazentarioa', 'sare-lakunarra', 'sinusoideak'],
      names: [
        { id: 'zirkulazio-uteroplazentarioa', text: 'Hasierako zirkulazio uteroplazentarioa', sub: 'amaren odola lakuetan', from: 0.4 },
        { id: 'sare-lakunarra', small: true },
      ],
      note: 'Sinusoideetako odolak laku sarea betetzen du: hasierako zirkulazio uteroplazentarioa',
      key: KEY_11,
      keyTitle: '11.–12. egunak',
    },
    {
      to: { day: D11, meso: 1 },
      run: [0.04, 0.9],
      cam: cam(-3, 4, 5.85, at(D11)),
      fit: false,
      glide: 0.06,
      dim: ['enbrioi-kanpoko-mesodermoa', 'hasierako-bitelo-zakua'],
      names: [
        { id: 'enbrioi-kanpoko-mesodermoa', sub: 'zelula-populazio berria', from: 0.35 },
        { id: 'hasierako-bitelo-zakua', small: true },
      ],
      note: 'Hasierako bitelo zakuaren paretako zelulak ugaldu: enbrioi kanpoko mesodermoa, zitoaren eta amnios / bitelo zakuaren artean',
      key: KEY_11,
      keyTitle: '11.–12. egunak',
    },
    {
      to: { coelom: 1 },
      run: [0.04, 0.92],
      cam: cam(-3, 4, 5.85, at(D11)),
      fit: false,
      glide: 0.05,
      dim: ['korion-barrunbea', 'enbrioi-kanpoko-mesodermoa'],
      names: [
        { id: 'korion-barrunbea', sub: 'hutsuneak elkartuz', from: 0.3 },
        { id: 'enbrioi-kanpoko-mesodermoa', small: true },
      ],
      note: 'Mesodermoan hutsune txikiak ireki, handitu eta elkartzen dira: korion barrunbea (enbrioi kanpoko zeloma)',
      key: KEY_11,
      keyTitle: '11.–12. egunak',
    },
    {
      cam: cam(7, 4, 5.85, at(D11)),
      fit: false,
      glide: 0.05,
      dim: ['somatopleura-kanpokoa', 'esplaknopleura-kanpokoa'],
      names: [
        { id: 'somatopleura-kanpokoa', sub: 'paretako orria' },
        { id: 'esplaknopleura-kanpokoa', sub: 'errai orria, bitelo zakuaren inguruan', from: 0.25 },
      ],
      note: 'Somatopleura: zitoaren barruan eta amniosaren inguruan. Esplaknopleura: hasierako bitelo zakuaren inguruan',
      key: KEY_11,
      keyTitle: '11.–12. egunak',
    },
    {
      cam: cam(-6, 6, 3.38, at(D11, 0.66)),
      fit: false,
      glide: 0.05,
      dim: ['finkapen-pedikulua'],
      names: [{ id: 'finkapen-pedikulua', sub: 'hemendik zilbor-hestea' }],
      note: 'Hutsunerik gabeko lekua: finkapen pedikulua. Hortik eskegita amniosa eta bitelo zakua',
      key: KEY_11,
      keyTitle: '11.–12. egunak',
    },
    {
      to: { decid: 0.32 },
      run: [0.05, 0.9],
      cam: cam(16, 6, 6.6, at(D11, 1.0, 0.7)),
      fit: false,
      glide: 0.06,
      dim: ['desidua-erreakzioa', 'desidua-zelulak'],
      names: [
        { id: 'desidua-zelulak', sub: 'poliedrikoak: glukogenoa, lipidoak', from: 0.3 },
        { id: 'desidua-erreakzioa', from: 0.45 },
      ],
      note: 'Desidua erreakzioa: sinusoide handiak, edema eta estroma-zelula poliedrikoak (glukogenoa, lipidoak)',
      key: KEY_11,
      keyTitle: '11.–12. egunak',
    },
    {
      to: { decid: 1 },
      run: [0.04, 0.85],
      cam: cam(10, 6, 11.5, [0, 2.1, 0]),
      fit: false,
      glide: 0.06,
      dim: ['desidua-erreakzioa', 'bi-orriko-diskoa'],
      names: [
        { id: 'desidua-erreakzioa', sub: 'endometrio osora' },
        { id: 'bi-orriko-diskoa', small: true, sub: 'trofoblastoa baino motelago', from: 0.4 },
      ],
      note: 'Erreakzioa habiratze-gunean hasi eta endometrio osora hedatzen da',
      key: KEY_11,
      keyTitle: '11.–12. egunak',
    },
  ],
  over: (_t, at, pose, pts) => (
    <>
      <Hud value="11.–12." unit=" egunak" caption="Ernalkuntzatik" />
      {[1, 3, 5].map(k => <MotionPath key={k} at={at} color="#fff4b8"
        points={[pts[`flow-start-${k}`], pts[`flow-mouth-${k}`], pts[`flow-tip-${k}`]]}
        opacity={1 - seg(pose.blood, 0.78, 1)} />)}
    </>
  ),
};

export const Day1112_3D = stage2(DAY11);

// ———————————————————————————— 4. 13. eguna ————————————————————————————

export const S_13 = [0, 0.08, 0.22, 0.32, 0.5, 0.62, 0.74, 0.86, 0.94] as const;
const P11: ImplantPose = { ...P9, day: D11, hole: 0.45, plug: 0.55, net: 1, erode: 1, blood: 1, meso: 1, coelom: 1, decid: 1 };
const D12 = 12.2;
const D13 = 13;
const SAC13 = cam(0, 0, 4.65, at(D13, -0.22));
const SAC_KEY = [
  { color: IC.hypo, text: 'hipoblasto berria' },
  { color: IC.heuser, text: 'hasierako zakuaren mintza' },
] as const;

const DAY13: Spec = {
  S: S_13,
  pose: P11,
  opts: { section: 0 },
  caption: 'Endometrioa eta kontzeptua erditik moztuta (3D eredua): biloxka primarioak eta bitelo zaku sekundarioa',
  steps: [
    {
      to: { day: D12, close: 1, hole: 0, plug: 0 },
      run: [0.04, 0.85],
      cam: cam(12, -8, 7.6, at(D12, -0.4)),
      fit: ['kontzeptua', 'endometrio-epitelioa'],
      glide: 0.06,
      dim: ['endometrio-epitelioa'],
      names: [{ id: 'endometrio-epitelioa', sub: 'berriro itxita; goragunea' }],
      note: 'Blastozistoa guztiz sartuta: epitelioa itxi da eta fibrina-koagulua desagertu',
      key: KEY_13,
      keyTitle: '13. eguna',
    },
    {
      to: { villi: 1 },
      run: [0.22, 0.88],
      cam: cam(4, 6, 2.15, at(D12, 1.31, 1.12)),
      fit: false,
      glide: 0.06,
      dim: ['biloxka-primarioa', 'zitotrofoblastoa'],
      names: [
        { id: 'biloxka-primarioa', sub: 'zito-ardatza + sinzitio-estalkia', from: 0.45 },
        { id: 'zitotrofoblastoa', p: 'villus-base', sub: 'ugaldu eta sinzitiora hazten', small: true },
      ],
      note: 'Zitotrofoblastoko zelulak ugaldu eta sinzitioan sartzen dira, zutabeak osatuz',
      key: KEY_13,
      keyTitle: '13. eguna',
    },
    {
      opts: { section: 1 },
      run: [0.08, 0.76],
      steady: true,
      cam: cam(4, 6, 1.68, at(D12, 1.32, 1.16)),
      fit: false,
      glide: 0.06,
      dim: ['biloxka-primarioa', 'sinzitiotrofoblastoa'],
      names: [
        { id: 'biloxka-primarioa', p: 'villus-cut', key: 'villus-plane', sub: 'zeharkako ebakia', until: 0.51 },
        { id: 'biloxka-primarioa', p: 'villus-x', sub: 'zitotrofoblastoa erdian', from: 0.52 },
        { id: 'sinzitiotrofoblastoa', p: 'villus-x-syn', sub: 'inguruan', from: 0.62 },
      ],
      note: 'Zitotrofoblastoa erdian, sinzitiotrofoblastoa inguruan. Ez dago mesodermorik',
      key: KEY_13,
      keyTitle: '13. eguna',
    },
    {
      to: { day: D13 },
      opts: { section: 0 },
      run: [0.04, 0.9],
      cam: cam(10, 6, 7.8, at(D13, 0.1)),
      glide: 0.06,
      dim: ['korion-barrunbea', 'korion-plaka'],
      names: [
        { id: 'korion-barrunbea', sub: 'askoz handiagoa' },
        { id: 'korion-plaka', sub: 'zitoaren barruko mesodermoa', from: 0.3 },
      ],
      note: 'Korion barrunbea askoz handiagoa da; zitoaren barruko aurpegiko mesodermoa: korion plaka',
      key: KEY_13,
      keyTitle: '13. eguna',
    },
    {
      to: { ys2: 0.76 },
      run: [0.16, 0.91],
      cam: SAC13,
      fit: false,
      glide: 0.05,
      dim: ['bitelo-zaku-sekundarioa', 'hipoblastoa', 'heuser-mintza'],
      names: [
        { id: 'hipoblastoa', p: 'lining-front', sub: 'Heuserren mintzaren barruan', from: 0.33 },
        { id: 'bitelo-zaku-sekundarioa', sub: 'txikiagoa', from: 0.62 },
        { id: 'heuser-mintza', p: 'cyst-neck', sub: 'hasierako zakuaren zatia', from: 0.62 },
      ],
      note: 'Hipoblastoko zelula berriek Heuser-en mintzaren barrualdea estaltzen dute. Zakua txikitu egiten da.',
      key: SAC_KEY,
      keyTitle: '13. eguna',
    },
    {
      to: { ys2: 1 },
      run: [0.06, 0.84],
      steady: true,
      cam: SAC13,
      fit: false,
      glide: 0.05,
      dim: ['kiste-exozelomikoak', 'bitelo-zaku-sekundarioa', 'heuser-mintza'],
      names: [
        { id: 'bitelo-zaku-sekundarioa', small: true },
        { id: 'heuser-mintza', p: 'cyst-neck', sub: 'lotunea estutzen ari da', until: 0.31 },
        { id: 'kiste-exozelomikoak', sub: 'korion barrunbean', from: 0.53 },
      ],
      note: 'Hasierako zakuaren zatiak askatu eta korion barrunbean geratzen dira. Kiste exozelomikoak dira.',
      key: SAC_KEY,
      keyTitle: '13. eguna',
    },
    {
      cam: cam(-12, 10, 6.4, at(D13, 0.35)),
      glide: 0.06,
      dim: ['finkapen-pedikulua', 'amnios-barrunbea', 'bitelo-zaku-sekundarioa'],
      names: [
        { id: 'finkapen-pedikulua', sub: 'korion plakatik eskegita', from: 0.24 },
        { id: 'amnios-barrunbea', from: 0.15 },
        { id: 'bitelo-zaku-sekundarioa', from: 0.3 },
        { id: 'bi-orriko-diskoa', small: true, from: 0.45 },
      ],
      note: 'Finkapen pedikulutik eskegita: amnios barrunbea eta bitelo zakua; haien artean bi orriko diskoa',
      key: KEY_13,
      keyTitle: '13. eguna',
    },
    {
      cam: cam(14, 8, 7.6, at(D13, 0.2)),
      glide: 0.05,
      dim: ['korioia', 'korion-plaka'],
      names: [
        { id: 'korioia', sub: 'sinzitio + zito + korion plaka' },
        { id: 'korion-plaka', from: 0.2 },
      ],
      note: 'Korioia = sinzitiotrofoblastoa + zitotrofoblastoa + korion plaka: korion barrunbearen kanpoko mintza',
      key: KEY_13,
      keyTitle: '13. eguna',
    },
    {
      to: { bleed: 1 },
      run: [0.05, 1],
      cam: cam(10, -10, 8.4, at(D13, -0.9)),
      fit: false,
      glide: 0.06,
      dim: ['endometrio-epitelioa'],
      names: [{ id: 'endometrio-epitelioa', sub: 'odol-jario txikia: normala' }],
      note: 'Habiratze-odoljarioa (13. eguna) ≠ hilekoa (28. eguna): erditze-data kalkulatzeko garrantzitsua',
      warn: true,
      key: KEY_13,
      keyTitle: '13. eguna',
    },
  ],
  over: () => <Hud value="13." unit=" eguna" caption="Ernalkuntzatik" />,
};

export const Day13_3D = stage2(DAY13);
