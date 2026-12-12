'use client';

import type { V3 } from '@/lib/three-d/math';
import { ADULT0, adultModel, type AdultOpts, type AdultPose } from './adult-model';
import { RIGHT23, endPose, orbit, poseStage23, type StageSpec } from './common';
import { MotionPath } from '@/components/kit/three/MotionPath';
import { LAB0, LAB_DONE, axialSpiral, cochlearGrowth, labyrinthModel, type LabOpts, type LabPose } from './labyrinth-model';
import { CanalPlanes, CanalSection } from './CanalSection';
import { ss } from './kit';
import { SITE23 } from './sites';
import { C23 } from './tones';

/**
 * Topic 21 (the ear, id 23): the introduction on the adult ear (adult-model.ts) and section 2, the inner ear, on the
 * labyrinth (labyrinth-model.ts): the vesicle's parts (2.1), the two labyrinths and their fluids, the cochlear duct
 * (2.1.1), the semicircular canals (2.1.2 A) and the stato-acoustic ganglion (2.1.2 B). The labyrinth is the right
 * one seen from its lateral side (the face on the viewer's right) unless a step turns round it.
 */

const adult = (pose: AdultPose, opts: AdultOpts) => adultModel(pose, opts);
const lab = (pose: LabPose, opts: LabOpts) => labyrinthModel(pose, opts);

const CAP_ADULT = 'Eskuineko belarri heldua, koronalki moztuta, aurretik ikusita (3D eredua): pabiloia zure ezkerrean, burua zure eskuinean';
const CAP_LAB = 'Eskuineko entzumen xixkua eta mintzezko labirintoa, kanpoaldetik ikusita (3D eredua): aurpegia zure eskuinean';
const KEY_PARTS = [
  { color: C23.outer, text: 'kanpoko belarria' },
  { color: C23.middle, text: 'tarteko belarria' },
  { color: C23.inner, text: 'barneko belarria' },
];
const KEY_LAB = [
  { color: C23.utricle, text: 'utrikulu atala eta haren eratorriak' },
  { color: C23.saccule, text: 'sakulu atala eta sakulua' },
  { color: C23.cochlea, text: 'koklea-hodia' },
  { color: C23.endoDuct, text: 'endolinfa luzakina, hodia eta zakua' },
];
const KEY_FLUIDS = [
  { color: C23.endolymph, text: 'endolinfa (mintzezkoaren barnean)' },
  { color: C23.perilymph, text: 'perilinfa (bi labirintoen artean)' },
  { color: C23.bone, text: 'hezurrezko labirintoa' },
];
const KEY_NERVE = [
  { color: C23.crest, text: 'gandor neuraleko zelulak' },
  { color: C23.vesicle, text: 'xixkutik ateratzen diren zelulak' },
  { color: C23.vestib, text: 'osagai bestibularra (oreka)' },
  { color: C23.cochNerve, text: 'osagai koklearra (entzumena)' },
];

/** The adult ear from the front, a little from the right side. */
const FACE = (dist: number, target: V3, yaw = -16, elev = 8) => orbit(yaw, elev, dist, target, [10, 0]);
/** The labyrinth from its lateral side. */
const SIDE = (dist: number, target: V3, yaw = -90, elev = 8) => RIGHT23(dist, target, yaw, elev);

// ———————————————————————— 1. Sarrera ————————————————————————

export const S_INTRO = [0, 0.25, 0.5, 0.75] as const;
const specIntro: StageSpec<AdultPose, AdultOpts> = {
  S: S_INTRO,
  pose: { ...ADULT0 },
  opts: {},
  site: SITE23.adult,
  caption: CAP_ADULT,
  key: KEY_PARTS,
  steps: [
    {
      to: { tint: 1 },
      run: [0.1, 0.6],
      cam: FACE(13.5, [-1.2, -0.4, -0.2]),
      glide: 0.08,
      dim: ['kanpoko-belarria', 'tarteko-belarria', 'barneko-belarria'],
      names: [
        { id: 'kanpoko-belarria', text: 'Kanpoko belarria', from: 0.3 },
        { id: 'tarteko-belarria', text: 'Tarteko belarria', from: 0.45 },
        { id: 'barneko-belarria', text: 'Barneko belarria', from: 0.6 },
      ],
      note: 'Belarria entzumenaren eta orekaren organoa da. Hiru atal ditu: kanpoko belarria, tarteko belarria eta barneko belarria',
      plainNote: 'Belarriak hiru atal ditu: kanpoko belarria, tarteko belarria eta barneko belarria',
    },
    {
      cam: FACE(9.5, [-3.0, 0.2, -0.2], -24, 8),
      glide: 0.06,
      dim: ['kanpoko-belarria', 'belarriaren-pabiloia', 'kanpoko-entzumen-hodia', 'tinpano-mintza'],
      names: [
        { id: 'belarriaren-pabiloia', text: 'Belarriaren pabiloia', sub: 'kanpoko belarria' },
        { id: 'kanpoko-entzumen-hodia', text: 'Kanpoko entzumen hodia', from: 0.2 },
        { id: 'tinpano-mintza', text: 'Tinpano mintza', sub: 'kanpoko eta tarteko belarrien muga', from: 0.45 },
      ],
      note: 'Kanpoko belarria: pabiloia eta kanpoko entzumen hodia. Tinpano mintza izango da kanpoko eta tarteko belarrien arteko muga',
    },
    {
      cam: FACE(6.2, [-1.6, 0.25, -0.3], -14, 6),
      glide: 0.06,
      dim: ['tarteko-belarria', 'tinpano-kutxa', 'mailua', 'ingudea', 'ointokia', 'hezurtxoak'],
      names: [
        { id: 'tinpano-kutxa', text: 'Tinpano kutxa', sub: 'tarteko belarria' },
        { id: 'mailua', text: 'Mailua', from: 0.25 },
        { id: 'ingudea', text: 'Ingudea', from: 0.35 },
        { id: 'ointokia', text: 'Ointokia', sub: 'hiru hezurtxoak', from: 0.45 },
      ],
      note: 'Tarteko belarria: bertan tinpano kutxa eta hezurtxoak aurkituko ditugu',
    },
    {
      cam: FACE(6.8, [-0.5, 0.2, -0.3], -8, 10),
      glide: 0.06,
      dim: ['barneko-belarria', 'hezur-tenporalaren-harkaitza'],
      names: [
        { id: 'barneko-belarria', text: 'Barneko belarria', sub: 'mintzezko labirintoa' },
        { id: 'hezur-tenporalaren-harkaitza', text: 'Hezur tenporalaren harkaitza', sub: 'barneko belarria bere barnean', from: 0.3 },
      ],
      note: 'Barneko belarria: hezur tenporalaren harkaitzaren barnean',
    },
  ],
};
export const Intro23 = poseStage23(specIntro, adult);

// ———————————————————————— 2.1 Xixkuaren atalak (28–31. eguna) ————————————————————————

export const S_PARTS = [0, 0.2, 0.4, 0.6, 0.8] as const;
const specParts: StageSpec<LabPose, LabOpts> = {
  S: S_PARTS,
  pose: { ...LAB0, parts: 0 },
  opts: {},
  site: SITE23.labyrinth,
  arrive: 'Entzumen xixkura hurbiltzen gara: kanpoaldetik ikusiko dugu, 3D',
  caption: CAP_LAB,
  key: KEY_LAB,
  steps: [
    {
      cam: SIDE(9.5, [0.2, 0.9, -0.2]),
      glide: 0.08,
      dim: ['entzumen-xixkua'],
      names: [{ id: 'entzumen-xixkua', text: 'Entzumen xixkua', sub: 'ektodermotik askatuta' }],
      note: 'Entzumen xixkua: ektodermotik askatu den hobitxoa. Hemendik barneko belarri osoa sortuko da',
    },
    {
      to: { form: 1 },
      run: [0.05, 0.85],
      cam: SIDE(11.5, [0.5, 1.5, -0.6], -110, 10),
      glide: 0.06,
      dim: ['endolinfa-luzakina', 'entzumen-xixkua'],
      names: [
        { id: 'entzumen-xixkua', small: true },
        { id: 'endolinfa-luzakina', text: 'Endolinfa luzakina', sub: '28. eguna: mutur kranealean', from: 0.4 },
      ],
      note: '28. egunean, xixkuaren mutur kranealean luzapen bat ateratzen da: endolinfa luzakina',
    },
    {
      to: { parts: 1 },
      run: [0.05, 0.6],
      cam: SIDE(9.5, [0.2, 0.7, -0.1], -96, 6),
      glide: 0.06,
      dim: ['utrikulu-atala', 'sakulu-atala'],
      names: [
        { id: 'utrikulu-atala', text: 'Utrikulu atala', sub: 'alde dortsalean', from: 0.2 },
        { id: 'sakulu-atala', text: 'Sakulu atala', sub: 'alde bentralean', from: 0.4 },
      ],
      note: 'Luzakina luzatzen doan heinean, xixkuan bi eremu bereizten hasten dira: utrikulu atala (dortsalean) eta sakulu atala (bentralean)',
      plainNote: 'Luzakina luzatzen doan heinean, xixkuan bi eremu bereizten hasten dira: utrikulu atala eta sakulu atala',
    },
    {
      to: { form: 2 },
      run: [0.05, 0.85],
      cam: SIDE(9.0, [0.15, 0.2, 0.1], -100, 6),
      glide: 0.06,
      dim: ['utrikulua', 'sakulua', 'hodi-utrikulusakularra'],
      names: [
        { id: 'utrikulua', text: 'Utrikulua', sub: 'goikaldean: utrikulu ataletik', from: 0.5 },
        { id: 'sakulua', text: 'Sakulua', sub: 'behekaldean: sakulu ataletik', from: 0.6 },
        { id: 'hodi-utrikulusakularra', text: 'Hodi utrikulusakularra', sub: 'bien arteko komunikabide estua', from: 0.75 },
      ],
      note: '30-31. egunean goikaldean zaku bat dago, utrikulua, eta behekaldean beste bat, sakulua. Bien artean komunikabide estu bat: hodi utrikulusakularra',
      plainNote: 'Goikaldean zaku bat dago, utrikulua, eta behekaldean beste bat, sakulua. Bien artean komunikabide estu bat: hodi utrikulusakularra',
    },
    {
      cam: SIDE(11.5, [0.6, 1.9, -0.8], -120, 10),
      glide: 0.06,
      dim: ['endolinfa-hodia', 'endolinfa-zakua'],
      names: [
        { id: 'endolinfa-hodia', text: 'Endolinfa hodia', sub: 'luzakinetik' },
        { id: 'endolinfa-zakua', text: 'Endolinfa zakua', sub: 'hodiaren muturreko zabalgunea', from: 0.3 },
      ],
      note: 'Endolinfa luzakinetik: endolinfa hodia eta, hodiaren muturrean, zabalgune bat: endolinfa zakua',
    },
  ],
};
export const Parts23 = poseStage23(specParts, lab);

// ———————————————————————— 2.1 Bi labirintoak ————————————————————————

const FORM2: LabPose = endPose(specParts).pose;
export const S_LABS = [0, 0.25, 0.5, 0.75] as const;
const specLabs: StageSpec<LabPose, LabOpts> = {
  S: S_LABS,
  pose: { ...FORM2 },
  opts: {},
  site: SITE23.labyrinth,
  caption: CAP_LAB,
  key: KEY_FLUIDS,
  steps: [
    {
      to: { lymph: 1 },
      run: [0.1, 0.7],
      cam: SIDE(9.5, [0.3, 0.9, -0.3], -104, 8),
      glide: 0.07,
      dim: ['mintzezko-labirintoa', 'utrikulua', 'sakulua', 'endolinfa'],
      names: [
        { id: 'utrikulua', text: 'Mintzezko labirintoa', sub: 'egitura bigunak' },
        { id: 'endolinfa', text: 'Endolinfa', sub: 'barnean', from: 0.5 },
      ],
      note: 'Belarrian bi labirinto daude. 1. Mintzezko labirintoa: egitura bigunekin eratua; barnean endolinfa likidoa',
    },
    {
      to: { bony: 1 },
      run: [0.05, 0.6],
      cam: SIDE(11, [0.3, 0.6, -0.2], -122, 12),
      glide: 0.06,
      dim: ['hezurrezko-labirintoa'],
      names: [{ id: 'hezurrezko-labirintoa', text: 'Hezurrezko labirintoa', sub: 'mintzezkoari babesa ematen dio', from: 0.3 }],
      note: '2. Hezurrezko labirintoa: mintzezko labirintoari babesa emateko, euskarria ere dena',
      plainNote: '2. Hezurrezko labirintoa: mintzezko labirintoari babesa emateko',
    },
    {
      to: { peri: 1 },
      run: [0.05, 0.6],
      cam: SIDE(10, [0.3, 0.6, -0.2], -112, 10),
      glide: 0.06,
      dim: ['perilinfa', 'endolinfa', 'hezurrezko-labirintoa'],
      names: [
        { id: 'hezurrezko-labirintoa', text: 'Hezurrezko labirintoa', small: true },
        { id: 'perilinfa', text: 'Perilinfa', sub: 'bi labirintoen artean', from: 0.3 },
        { id: 'endolinfa', text: 'Endolinfa', small: true, from: 0.5 },
      ],
      note: 'Bi labirinto hauen artean perilinfa likidoa dago; mintzezkoaren barnean, endolinfa',
    },
    {
      to: { drain: 1, flow: 6 },
      run: [0.05, 1],
      cam: SIDE(11.5, [0.7, 1.9, -0.9], -128, 10),
      glide: 0.06,
      dim: ['endolinfa', 'endolinfa-hodia', 'endolinfa-zakua'],
      names: [
        { id: 'endolinfa-zakua', text: 'Endolinfa zakua', sub: 'endolinfaren atal bat hemen berxurgatzen da' },
        { id: 'endolinfa-hodia', small: true, from: 0.3 },
      ],
      note: 'Endolinfa etengabe ekoizten eta xurgatzen ari da: atal bat endolinfa zakuan berxurgatzen da, eta hortik zain-sistemara pasatzen da',
    },
  ],
};
export const Labs23 = poseStage23(specLabs, lab);

// ———————————————————————— 2.1.1 Koklea-hodia ————————————————————————

export const S_COCH = [0, 0.3, 0.65] as const;
const spiralPixels = axialSpiral.map(([x, y]) => [x * 74, -y * 74].join(','));
const specCoch: StageSpec<LabPose, LabOpts> = {
  S: S_COCH,
  over: (t, at, p) => {
    const { centre, turns, index } = cochlearGrowth(p.coch);
    const [x, y] = axialSpiral[index];
    return <>
      {p.coch > 0.005 && <MotionPath at={at} points={[centre]} track color="#ffe29a" />}
      {t >= S_COCH[1] && <g transform="translate(805 464)" pointerEvents="none" textAnchor="middle">
        <rect x="-104" y="-120" width="208" height="236" rx="14" fill="#121622" fillOpacity=".94" stroke="#525060" />
        <text y="-91" fill="#fff5ed" fontSize="16" fontWeight="600">Ardatzetik ikusita</text>
        <path d="M-78 0 H78 M0 -78 V78" stroke="#454650" strokeDasharray="3 5" />
        <polyline points={spiralPixels.join(' ')} fill="none" stroke="#464052" strokeWidth="8" />
        <polyline points={spiralPixels.slice(0, index + 1).join(' ')} fill="none" stroke="#fc81b2" strokeWidth="8" strokeLinecap="round" />
        <circle cx={x * 74} cy={-y * 74} r="7" stroke="#221827" strokeWidth="2" fill="#ffe29a" />
        <text y="98" fontSize="18" fontWeight="700" fill="#ffe29a">{turns.toFixed(1).replace('.', ',')} / 2,5 bira</text>
      </g>}
    </>;
  },
  pose: { ...FORM2 },
  opts: {},
  site: SITE23.labyrinth,
  caption: CAP_LAB,
  key: KEY_LAB,
  steps: [
    {
      to: { coch: 0.12 },
      run: [0.1, 0.8],
      cam: SIDE(8.5, [0.2, -0.9, 0.5], -100, 4),
      glide: 0.07,
      dim: ['sakulua', 'koklea-hodia'],
      names: [
        { id: 'sakulua', text: 'Sakulua' },
        { id: 'koklea-hodia', text: 'Ebaginazioa', sub: '6. astea: sakuluaren beheko muturretik', from: 0.45 },
      ],
      note: '6. astean, sakuluaren beheko muturretik ebaginazio bat hazten da',
    },
    {
      to: { coch: 1 },
      run: [0.04, 0.92],
      cam: SIDE(10.5, [0.0, -1.4, 0.9], -118, 2),
      glide: 0.06,
      dim: ['koklea-hodia', 'hodi-sakulokoklearra', 'sakulua'],
      names: [
        { id: 'koklea-hodia', text: 'Koklea-hodia', sub: 'luzatu eta kiribildu', from: 0.2 },
        { id: 'hodi-sakulokoklearra', text: 'Hodi sakulokoklearra', small: true, from: 0.55 },
      ],
      note: 'Jarraitu mutur horiari. 8. asterako, koklea-hodiak bi bira eta erdi egiten ditu.',
    },
    {
      cam: orbit(-150, -18, 8.5, [-0.3, -1.6, 1.4], [10, 0]),
      glide: 0.07,
      dim: ['koklea-hodia', 'koklea'],
      names: [{ id: 'koklea', text: 'Koklea (barraskiloa)', sub: 'bi buelta eta erdi ardatz baten inguruan: piramide forma' }],
      note: 'Bira bakoitza aurrekoa baino estuagoa da. Horregatik du kokleak barraskilo itxura.',
    },
  ],
};
export const Cochlea23 = poseStage23(specCoch, lab);

// ———————————————————————— 2.1.2 A. Hodi erdizirkularrak ————————————————————————

const COCHLEA_DONE: LabPose = endPose(specCoch).pose;
export const S_CANALS = [0, 0.17, 0.34, 0.5, 0.67, 0.84] as const;
const specCanals: StageSpec<LabPose, LabOpts> = {
  S: S_CANALS,
  right: [240, 382],
  over: (t, at, p, pts) => p.canal > 0.1 && t < S_CANALS[5] ? <>
    {t < 0.53 && <g opacity={1 - ss(0.49, 0.53, t)}><CanalSection canal={p.canal} /></g>}
    {t >= S_CANALS[3] && <CanalPlanes at={at} t={t} amp={p.amp} crus={pts['hodi-komuna']} />}
  </> : null,
  pose: { ...COCHLEA_DONE },
  opts: {},
  site: SITE23.labyrinth,
  caption: CAP_LAB,
  key: KEY_LAB,
  steps: [
    {
      to: { canal: 1 },
      run: [0.1, 0.85],
      cam: SIDE(11, [-0.6, 1.8, -0.6], -128, 18),
      glide: 0.07,
      dim: ['utrikulua', 'ebaginazio-zapalak'],
      names: [
        { id: 'utrikulua', text: 'Utrikulua' },
        { id: 'ebaginazio-zapalak', text: 'Ebaginazio zapalak', sub: '6. astea: utrikulutik, ez luzakinak', from: 0.45 },
      ],
      note: '6. astean, utrikuluaren muturrean ebaginazio zapal edo lauak ateratzen dira (ez luzakinak)',
    },
    {
      to: { canal: 2 },
      run: [0.05, 0.85],
      cam: SIDE(10.5, [-0.7, 1.9, -0.6], -140, 22),
      glide: 0.06,
      dim: ['itsatsitako-hormak', 'hodi-erdizirkularrak'],
      names: [
        { id: 'itsatsitako-hormak', text: 'Hormak itsatsita', sub: 'erdikaldean batu eta fusionatu', from: 0.35 },
        { id: 'hodi-erdizirkularrak', text: 'Muturretan hodiak', sub: 'hormak ez dira batzen', from: 0.6 },
      ],
      note: 'Ebaginazioen hormak erdikaldean batu eta fusionatu egiten dira, baina muturretan ez: muturretan hodi batzuk eratzen dira',
    },
    {
      to: { canal: 3 },
      run: [0.05, 0.9],
      cam: SIDE(10.5, [-0.7, 1.9, -0.6], -128, 22),
      glide: 0.06,
      dim: ['itsatsitako-hormak', 'hodi-erdizirkularrak'],
      names: [
        { id: 'itsatsitako-hormak', text: 'Hormak desagertzen', sub: 'zulo bat geratzen da', from: 0.15 },
        { id: 'hodi-erdizirkularrak', text: 'Hodiak bakarrik', sub: 'utrikuluari lotuta', from: 0.45 },
      ],
      note: 'Itsatsitako hormak desagertu (endekatu) egiten dira: zulo moduan geratzen dira, eta utrikuluari lotutako hodiak bakarrik geratzen dira',
    },
    {
      study: [0.5, 0.63],
      cam: SIDE(10.5, [-0.7, 1.9, -0.7], -92, 30),
      glide: 0.07,
      dim: ['aurreko-hodi-erdizirkularra', 'atzeko-hodi-erdizirkularra', 'alboko-hodi-erdizirkularra', 'hodi-komuna'],
      names: [
        { id: 'aurreko-hodi-erdizirkularra', text: 'Aurreko (goiko) hodia' },
        { id: 'atzeko-hodi-erdizirkularra', text: 'Atzeko hodia', from: 0.15 },
        { id: 'alboko-hodi-erdizirkularra', text: 'Alboko hodia', sub: 'hodi komunik gabe', from: 0.3 },
        { id: 'hodi-komuna', text: 'Hodi komuna', sub: 'aurrekoak eta atzekoak partekatua', from: 0.5 },
      ],
      note: 'Hiru hodi erdizirkular, barnean endolinfa dutela: aurrekoa (goikoa), atzekoa eta laterala. Aurrekoak eta atzekoak hodi komun bat dute; hirurak elkarren perpendikularrak (90°)',
    },
    {
      to: { amp: 1 },
      run: [0.05, 0.6],
      cam: SIDE(9.5, [-0.7, 1.4, -0.5], -92, 30),
      glide: 0.06,
      dim: ['anpuluak', 'hodi-erdizirkularrak', 'utrikulua', 'hodi-komuna'],
      names: [
        { id: 'hodi-komuna', text: 'Hodi komuna', sub: 'aurrekoak eta atzekoak partekatua' },
        { id: 'anpuluak', text: 'Anpuluak', sub: 'Hodiko bana', from: 0.3 },
      ],
      note: 'Hodiak utrikuluari lotuta geratzen dira oinaldeetan. Hodi bakoitzaren mutur batean bakarrik zabalgune bat eratzen da: anpulua',
    },
    {
      to: { mac: 1 },
      run: [0.05, 0.5],
      cam: SIDE(10, [-0.2, 0.4, 0.0], -104, 10),
      glide: 0.06,
      dim: ['anpuluak', 'makulak', 'utrikulua', 'sakulua'],
      names: [
        { id: 'anpuluak', text: 'Anpuluak', sub: 'hodi erdizirkularretan' },
        { id: 'makulak', text: 'Makulak (orbanak)', sub: 'utrikuluan eta sakuluan', from: 0.3 },
      ],
      note: 'Oreka hartzeko egiturak: hodi erdizirkularretan anpuluak, eta utrikuluan eta sakuluan makulak edo orbanak. Denak endolinfaz beteak',
    },
  ],
};
export const Canals23 = poseStage23(specCanals, lab);

// ———————————————————————— 2.1.2 B. Gongoil estatoakustikoa ————————————————————————

export const S_GANG = [0, 0.22, 0.44, 0.66, 0.84] as const;
const specGang: StageSpec<LabPose, LabOpts> = {
  S: S_GANG,
  pose: { ...LAB0 },
  opts: {},
  site: SITE23.labyrinth,
  arrive: 'Berriro entzumen xixkura: haren alde medialean gongoila eratzen da',
  caption: CAP_LAB,
  key: KEY_NERVE,
  steps: [
    {
      to: { gang: 1, flow: 5 },
      run: [0.05, 1],
      cam: SIDE(9.5, [0.9, 0.4, 0.1], -150, 10),
      glide: 0.08,
      dim: ['gongoil-estatoakustikoa', 'entzumen-xixkua'],
      names: [
        { id: 'entzumen-xixkua', text: 'Entzumen xixkua', small: true },
        { id: 'gongoil-estatoakustikoa', text: 'Gongoil estatoakustikoa', sub: 'xixkuaren alde medialean', from: 0.5 },
      ],
      note: 'Entzumen xixkuaren alde medialean VIII. bikote kranealaren gongoila garatzen da: gongoil estatoakustikoa',
    },
    {
      to: { flow: 10 },
      run: [0, 1],
      cam: SIDE(10, [1.5, 1.0, 0.1], -160, 12),
      glide: 0.06,
      dim: ['gandor-neuraleko-zelulak', 'xixkuko-zelulak', 'gongoil-estatoakustikoa'],
      names: [
        { id: 'gandor-neuraleko-zelulak', text: 'Gandor neuraleko zelulak', sub: 'migratzen dute' },
        { id: 'xixkuko-zelulak', text: 'Xixkuaren horma medialetik', sub: 'bereizten diren zelulak', from: 0.3 },
        { id: 'gongoil-estatoakustikoa', text: 'Gongoila', from: 0.5 },
      ],
      note: 'Gongoilaren neuronak gandor neuraletik datoz; haiekin batera, xixkuaren horma medialetik bereizten diren zelulek ere gongoila eratzen dute',
    },
    {
      to: { form: 2, coch: 1, canal: 3, amp: 1, gang: 2, flow: 14 },
      run: [0.04, 0.9],
      // Turned to behind (not glass walls): both ganglia lie outside the labyrinth and show in front of solid walls.
      cam: SIDE(12, [0.6, 0.0, 0.3], -178, 12),
      caption: 'Eskuineko mintzezko labirintoa, atzetik ikusita (3D eredua): bi gongoilak agerian',
      glide: 0.06,
      dim: ['gongoil-bestibularra', 'gongoil-kiribila'],
      names: [
        { id: 'gongoil-bestibularra', text: 'Orekaren gongoila', sub: 'bestibularra', from: 0.6 },
        { id: 'gongoil-kiribila', text: 'Gongoil kiribila', sub: 'entzumenarena', from: 0.72 },
      ],
      note: 'Labirintoa hazten den bitartean, gongoila bi ataletan bereizten da: orekaren gongoila eta gongoil kiribila, entzumenarena',
    },
    {
      to: { nerve: 1 },
      run: [0.05, 0.85],
      cam: SIDE(13, [1.6, 0.0, 0.3], -176, 14),
      caption: 'Eskuineko mintzezko labirintoa eta nerbioa, atzetik ikusita (3D eredua)',
      glide: 0.06,
      dim: ['nerbio-bestibularra', 'nerbio-koklearra', 'nerbio-estatoakustikoa'],
      names: [
        { id: 'nerbio-bestibularra', text: 'Nerbio bestibularra', sub: 'hodiak, utrikulua, sakulua: oreka', from: 0.15 },
        { id: 'nerbio-koklearra', text: 'Nerbio koklearra', sub: 'kokleatik: entzumena', from: 0.3 },
        { id: 'nerbio-estatoakustikoa', text: 'Nerbio estatoakustikoa', sub: 'bi atalak elkartuta', from: 0.65 },
      ],
      note: 'Nerbio koklearra kokleatik irteten da; orekaren osagaia hodi erdizirkular, utrikulu eta sakulutik. Bi atalak elkartuta nerbio estatoakustikoa sortzen da',
    },
    {
      cam: SIDE(12, [2.6, -0.3, 0.3], -170, 10),
      caption: 'Eskuineko mintzezko labirintoa eta nerbioa, atzetik ikusita (3D eredua)',
      glide: 0.06,
      dim: ['nerbio-estatoakustikoa'],
      names: [{ id: 'nerbio-estatoakustikoa', text: 'VIII. bikote kraneala', sub: 'sentsitiboa: informazio estatoakustikoa garunera' }],
      note: 'Nerbio hau VIII. bikote kraneala da, eta sentsitiboa: informazio estatoakustikoa (oreka eta entzumena) garunera eramaten du',
    },
  ],
};
export const Ganglion23 = poseStage23(specGang, lab);

export { LAB_DONE };
