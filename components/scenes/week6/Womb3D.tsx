'use client';

import type { SceneProps } from '@/components/kit';
import { Loading3D } from '@/components/kit/three/Stage3D';
import { orbit, poseStage, type StageSpec } from '@/components/scenes/week14/common';
import { FETUS3 } from '@/components/scenes/week5/fetus-model';
import type { V3 } from '@/lib/three-d/math';
import { useGeoReady } from '@/lib/three-d/offthread';
import { link, type Site } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { WC, WP0, smallBranchThin, wombModel, type WombOpts, type WombPose } from './womb-model';
import { VillusWall } from './VillusWall';

/**
 * Topic 6, the chorionic sac in the womb in 3D, two stages on one model. First the sac, with villi all round it (the
 * notes' figures of 1.3 and 1.5): whole, then cut, its trunks branching into free villi. Then the same sac in the whole
 * womb (figure A): villi only on the embryonic pole, the three deciduae; and its growth into figure B, in one movement,
 * until decidua, chorion and amnion lie on one another and the womb's cavity is gone.
 */

const SITE: Site = { key: 'womb6', place: link('trunk', 1, [0, 0, 0], [0, 0, 0]) };
const cam = (yaw: number, elev: number, dist: number, target: V3 = [0, 0, 0]) => orbit(yaw, elev, dist, target, [0, 0]);
type Spec = StageSpec<WombPose, WombOpts>;

const KEY = {
  villi: { color: WC.villus, text: 'biloxkak' },
  thin: { color: WC.thin, text: 'biloxka askea: pareta mehea' },
  stem: { color: WC.stem, text: 'enborra: ez da mehetzen' },
  shell: { color: WC.shell, text: 'zorro zitotrofoblastikoa' },
  meso: { color: WC.meso, text: 'korion-orria' },
  blood: { color: WC.blood, text: 'amaren odola' },
  basal: { color: WC.basal, text: 'dezidua basala' },
  caps: { color: WC.caps, text: 'dezidua kapsularra' },
  parietal: { color: WC.parietal, text: 'paretako dezidua' },
  fluid: { color: WC.fluid, text: 'amnios barrunbea' },
};

// ———————————————————————————— biloxka-askeak ————————————————————————————

export const S_SAC = [0, 0.16, 0.34, 0.5, 0.7, 0.8, 0.9] as const;
const SAC_CAM = cam(-12, 10, 6.1, [0.06, 0.1, 0]);
const VILLI_CAM = cam(-8, 14, 2.5, [0.62, 0.62, 0]);
const THIN = { open: 1, b1: 1, b2: 1, e: 1, thin: 1 };

const SAC: Spec = {
  S: S_SAC,
  over: (t, at, p, points) => {
    if (t < S_SAC[2] || t >= S_SAC[3]) return null;
    const tip = at(points['biloxka-askea']);
    return <VillusWall thin={smallBranchThin(p.thin)} tip={tip} />;
  },
  pose: { ...WP0, open: 0, b1: 0.3, b2: 0, e: 0, ves: 0 },
  opts: {},
  caption: 'Korion-zakua 3Dn, umetokiaren paretan sartuta',
  keyTitle: 'Zakuaren geruzak',
  key: [KEY.villi, KEY.shell, KEY.meso, KEY.blood],
  steps: [
    {
      to: { open: 1, b1: 0.62, ves: 1 },
      run: [0.34, 0.95],
      cam: SAC_CAM,
      names: [
        { id: 'biloxka-tertziarioa', sub: 'zaku osoaren inguruan' },
        { id: 'biloxka-enborra', text: 'Enborrezko biloxka', sub: 'orritik zorroraino', from: 0.5 },
        { id: 'korion-plaka', text: 'Korion-orria', from: 0.7 },
      ],
      note: 'Biloxkak zakuaren alde guztietan; enborrak adarkatzen hasten dira',
    },
    {
      to: { b1: 1, b2: 1, e: 1 },
      run: [0.04, 0.7],
      cam: cam(-12, 10, 5.7, [0.06, 0.08, 0]),
      names: [
        { id: 'biloxka-askea', sub: 'adarkadura guztiak' },
        { id: 'biloxka-arteko-espazioa', text: 'Biloxka arteko gunea', sub: 'amaren odola', from: 0.15 },
        { id: 'kanpoko-zorro-zitotrofoblastikoa', from: 0.3 },
        { id: 'korion-plaka', text: 'Korion-orria' },
        { id: 'korion-barrunbea', from: 0.4 },
        { id: 'finkapen-pedikulua', small: true, from: 0.5 },
        { id: 'amnios-barrunbea', small: true, from: 0.55 },
        { id: 'bitelo-zaku-sekundarioa', small: true, from: 0.6 },
        { id: 'dezidua-kapsularra', small: true, from: 0.65 },
      ],
      note: 'Gero eta adar txikiagoak: biloxka askeek biloxka arteko espazioa betetzen dute',
    },
    {
      to: THIN,
      run: [0.2, 0.95],
      cam: VILLI_CAM,
      glide: 0.05,
      key: [KEY.thin, KEY.stem, KEY.blood],
      names: [
        { id: 'karena-mugaren-meheketa', from: 0.2, small: true },
        { id: 'biloxka-askea', sub: 'adar txikia · ebakia' },
        { id: 'biloxka-enborra', p: 'enborra-gertu', text: 'Enborrezko biloxka', small: true },
        { id: 'biloxka-arteko-espazioa', text: 'Biloxka arteko gunea', small: true },
      ],
      note: '4. hilabetetik aurrera · Lehenik adar txikienak mehetzen dira',
    },
    {
      to: THIN,
      cam: VILLI_CAM,
      key: [KEY.thin, KEY.stem, KEY.blood],
      names: [
        { id: 'karena-mugaren-meheketa', sub: 'lau geruzatik bira' },
        { id: 'biloxka-askea' },
        { id: 'biloxka-enborra', p: 'enborra-gertu', text: 'Enborrezko biloxka', small: true },
        { id: 'biloxka-arteko-espazioa', text: 'Biloxka arteko gunea', small: true },
      ],
      note: 'Bi geruza geratzen dira: endotelioa eta sinzitiotrofoblastoa',
    },
    {
      to: THIN,
      cam: cam(10, 16, 2.35, [0.6, 0.64, 0]),
      key: [KEY.thin, KEY.stem, KEY.blood],
      names: [
        { id: 'biloxka-enborra', p: 'enborra-gertu', text: 'Enborrezko biloxka', sub: 'aingura: ez da mehetzen' },
        { id: 'biloxka-askea', sub: 'elkartrukea hemen bakarrik' },
        { id: 'korion-plaka', text: 'Korion-orria', small: true, from: 0.3 },
      ],
      note: 'Enborrek zakua ainguratzen dute; elkartrukea biloxka askeetan egiten da',
    },
    {
      to: THIN,
      cam: cam(-12, 10, 5.4, [0.1, 0.2, 0]),
      glide: 0.04,
      key: [KEY.thin, KEY.meso, KEY.blood],
      names: [
        { id: 'zilbor-hodiak', sub: 'enbrioitik' },
        { id: 'korion-plaka', text: 'Korion-orria', sub: 'odol-hodiekin', from: 0.15 },
        { id: 'biloxka-tertziarioa', from: 0.3 },
        { id: 'arteria-espiralak', text: 'Arteria kiribila', sub: 'amaren odola', from: 0.45 },
        { id: 'endometrio-zainak', text: 'Itzulera benosoa', from: 0.55 },
        { id: 'biloxka-arteko-espazioa', text: 'Biloxka arteko gunea', from: 0.65 },
      ],
      note: 'Fetuaren odola biloxken barruan; amarena, biloxken artean',
    },
    {
      to: THIN,
      cam: cam(-12, 10, 5.7, [0.06, 0.12, 0]),
      names: [
        { id: 'arteria-espiralak', text: 'Arteria kiribila' },
        { id: 'endometrio-zainak', text: 'Itzulera benosoa' },
        { id: 'biloxka-tertziarioa' },
        { id: 'biloxka-arteko-espazioa', text: 'Biloxka arteko gunea' },
        { id: 'kanpoko-zorro-zitotrofoblastikoa' },
        { id: 'korion-plaka', text: 'Korion-orria' },
        { id: 'korion-barrunbea' },
        { id: 'finkapen-pedikulua' },
        { id: 'amnios-barrunbea' },
        { id: 'bitelo-zaku-sekundarioa' },
        { id: 'dezidua-basala' },
        { id: 'dezidua-kapsularra' },
      ],
      note: 'Bi odolak ez dira inoiz ukitzen: trukea biloxken paretan zehar',
    },
  ],
};

// ———————————————————————————— korion-hostotsua ————————————————————————————

/** Two steps more than the stage has beats: the wall from close by, as the sac and then the amnion reach it. */
export const S_CHORION = [0, 0.12, 0.26, 0.4, 0.56, 0.7, 0.8, 0.86, 0.94] as const;
const WHOLE_A = cam(-20, 10, 11.6, [0.02, -0.62, 0]), WHOLE_B = cam(-18, 9, 14.6, [0, 0.16, 0]);
const POLES = { frond: 1, leu: 0 }, GROWN = { ...POLES, g: 1, cap: 0 };

const CHORION: Spec = {
  S: S_CHORION,
  pose: { ...WP0 },
  opts: { chorion: true },
  caption: 'Umetokia 3Dn, erditik moztuta: korion-zakua eta deziduak',
  keyTitle: 'Umetokian',
  key: [KEY.basal, KEY.caps, KEY.parietal, KEY.villi],
  steps: [
    {
      cam: WHOLE_A,
      key: [KEY.villi],
      keyTitle: 'Korion-zakua',
      names: [
        { id: 'biloxka-sekundarioa', sub: 'zaku osoaren inguruan' },
        { id: 'umetoki-barrunbea', text: 'Umetokiaren barrunbea', from: 0.3 },
        { id: 'korion-barrunbea', from: 0.5 },
      ],
      marks: [{ p: 'umetokia', text: 'umetokiaren pareta', dy: 0 }],
      note: 'Hasieran biloxkak zaku osoan garatzen dira',
    },
    {
      to: { frond: 1 },
      run: [0.1, 0.8],
      cam: cam(-10, 10, 5.4, [0.2, 0.28, 0]),
      key: [KEY.villi],
      keyTitle: 'Korion-zakua',
      names: [
        { id: 'korion-hostotsua', sub: 'biloxka luzeak eta trinkoak' },
        { id: 'mutur-enbrionarioa', sub: 'enbrioia dagoen aldea', from: 0.3 },
        { id: 'zilborrestea', small: true, from: 0.5 },
      ],
      note: 'Mutur enbrionarioan biloxkak hazten dira: korion hostotsua',
    },
    {
      to: POLES,
      run: [0.1, 0.8],
      cam: cam(-12, 6, 5.4, [0, -0.1, 0]),
      key: [KEY.villi],
      keyTitle: 'Korion-zakua',
      names: [
        { id: 'korion-leuna', sub: 'burusoila: biloxkarik gabe' },
        { id: 'mutur-anenbrionarioa', sub: 'kontrako muturra', from: 0.3 },
        { id: 'korion-hostotsua', small: true },
      ],
      note: 'Kontrako muturrean biloxkak endekatzen dira, 3. hilabetean desagertu arte: korion leuna',
    },
    {
      to: POLES,
      cam: cam(-18, 9, 9.6, [0.02, -0.3, 0]),
      glide: 0.04,
      names: [
        { id: 'dezidua-basala', sub: 'korion hostotsuarekin' },
        { id: 'dezidua-kapsularra', sub: 'korion leunarekin', from: 0.25 },
        { id: 'paretako-dezidua', sub: 'gainerako umetoki pareta', from: 0.45 },
        { id: 'korion-hostotsua', small: true },
        { id: 'korion-leuna', small: true, from: 0.5 },
        { id: 'korion-barrunbea', small: true, from: 0.6 },
        { id: 'amnios-barrunbea', small: true, from: 0.65 },
        { id: 'bitelo-zaku-sekundarioa', small: true, from: 0.7 },
        { id: 'umetoki-barrunbea', text: 'Umetokiaren barrunbea', small: true, from: 0.75 },
      ],
      note: 'Hiru dezidua: zakuaren oinarrian, zakua estaltzen eta gainerako paretan',
    },
    {
      to: POLES,
      cam: cam(-6, 12, 5.2, [0.42, 0.5, 0]),
      dim: ['karena'],
      names: [
        { id: 'karena', sub: 'korion hostotsua + dezidua basala' },
        { id: 'korion-hostotsua', sub: 'fetuaren atala', from: 0.2 },
        { id: 'dezidua-basala', sub: 'amaren atala', from: 0.35 },
      ],
      note: 'Korion hostotsua + dezidua basala = karena',
    },
    {
      to: GROWN,
      run: [0.1, 0.98],
      cam: WHOLE_B,
      glide: 0.05,
      names: [
        { id: 'korion-barrunbea', sub: 'handitzen' },
        { id: 'dezidua-kapsularra', sub: 'endekatzen', from: 0.15 },
        { id: 'umetoki-barrunbea', text: 'Umetokiaren barrunbea', sub: 'ixten', from: 0.25 },
        { id: 'karena', small: true },
      ],
      note: 'Zakua hazi ahala dezidua kapsularra endekatu eta umetokiaren barrunbea ixten da',
    },
    {
      to: GROWN,
      run: [0, 0.1],
      cam: cam(-4, 4, 5.2, [-1.5, 0.2, 0]),
      glide: 0.04,
      names: [
        { id: 'korion-leuna', sub: 'paretako deziduarekin fusionatuta' },
        { id: 'paretako-dezidua' },
        { id: 'korion-barrunbea' },
      ],
      note: 'Kapsularrik gabe, korion leuna paretako deziduaren kontra geratzen da',
    },
    {
      to: { ...GROWN, am: 1 },
      run: [0, 0.9],
      cam: cam(-4, 4, 5.2, [-1.5, 0.2, 0]),
      names: [
        { id: 'amniosa', sub: 'korion leunera iristen' },
        { id: 'amnios-barrunbea', sub: 'likido gehiago' },
        { id: 'korion-barrunbea', small: true },
        { id: 'korion-leuna', small: true },
      ],
      note: 'Amnios barrunbeak korion barrunbea okupatzen du',
    },
    {
      to: { ...GROWN, am: 1 },
      run: [0, 0.05],
      cam: WHOLE_B,
      glide: 0.035,
      names: [
        { id: 'mintz-amniokorionikoa', sub: 'amniosa + korion leuna' },
        { id: 'paretako-dezidua', sub: 'mintzarekin fusionatuta', from: 0.1 },
        { id: 'karena' },
        { id: 'dezidua-basala', small: true },
        { id: 'amnios-barrunbea' },
        { id: 'zilborrestea', small: true },
      ],
      note: 'Mintz amniokorionikoa: erditzean apurtzen dena',
    },
  ],
};

const stage = (spec: Spec) => {
  const View = poseStage<WombPose, WombOpts>({ right: [236, 540], look: LOOK_V2, fit: false, strictAnchors: true, axes: null, site: SITE, ...spec }, (p, o) => wombModel(p, o), false, 'umetokia-6');
  /** Waits for the fetus's body (built off the main thread). */
  const Scene = (props: SceneProps) => (useGeoReady([FETUS3]) ? <View {...props} /> : <Loading3D />);
  Scene.geo = ['fetus3'];
  Scene.spec = (View as { spec?: unknown }).spec;
  return Scene;
};
export const Sac3D = stage(SAC);
export const Womb3D = stage(CHORION);
