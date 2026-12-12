'use client';

import type { SceneProps } from '@/components/kit';
import { orbit, poseAt, poseStage as poseStage14, type StageSpec } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import { link, type Site } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { DivisionHud, D_SEG, SegmentationSection, blastocystDay, dayText, piece } from './Cleavage';
import { ConceptusDefs } from './conceptus';
import { Hud, MiniTract } from './common';
import { CC, CP0, FERT0, WALL_Y, conceptusModel, type ConceptusOpts, type ConceptusPose } from './conceptus-model';
import { PhaseTrail } from './Fertilization';
import { MotionPath } from '@/components/kit/three/MotionPath';
import { seg } from '@/lib/sim/anim';

/**
 * Topic 1 in 3D: fertilization, the cleavage, the blastocyst and implantation on one conceptus
 * (conceptus-model.ts), one camera through the four stages. Played on from the stage before, the next one runs on from where it left
 * the model (the 16-cell morula goes on dividing, the morula becomes the blastocyst, the blastocyst rises to
 * the wall), as topics 16–19 do.
 */

/** The topic's camera continuity and the one model's site. */
export const CONT1 = 'lehen-astea-1';
const SITE1: Site = { key: 'conceptus', place: link('trunk', 1, [0, 0, 0], [0, 0, 0]) };

type Spec = StageSpec<ConceptusPose, ConceptusOpts>;

function stage1(spec: Spec) {
  // A step frames the whole conceptus unless it says otherwise: fitted to its lit set, a step about a small
  // pocket of fluid would fill the frame with it.
  const steps = spec.steps.map((s) => ({ ...s, fit: s.fit ?? ['kontzeptua'] }));
  return poseStage14<ConceptusPose, ConceptusOpts>({ right: [236, 468], look: { ...LOOK_V2, refineStill: true }, fit: {}, strictAnchors: true, axes: null, site: SITE1, ...spec, steps }, (p, o) => conceptusModel(p, o), false, CONT1);
}

/** Where the student is on the way down the tube (bottom right, clear of the name columns and the key). */
const Where = ({ day }: { day: number }) => (
  <g transform="translate(794 512) scale(0.69)">
    <rect x={-10} y={-27} width={285} height={151} rx={14} fill="#160f16" fillOpacity={0.6} />
    <MiniTract day={day} x={0} y={0} />
  </g>
);

const cam = (yaw: number, elev: number, dist: number, target: V3 = [0, 0, 0]) => orbit(yaw, elev, dist, target, [0, 0]);

const KEY_MASS = [
  { color: CC.troph, text: 'kanpoko masa → trofoblastoa' },
  { color: CC.embryo, text: 'barruko masa → enbrioblastoa' },
  { color: CC.fluid, text: 'likidoa → blastozelea' },
] as const;

// ———————————————————————————— 4.2 Ernalkuntza ————————————————————————————

export const S_FERT = [0, 0.14, 0.3, 0.46, 0.58, 0.7, 0.82, 0.92] as const;

/** Where the winning sperm works its way in (upper left of the cut face). */
const WAY: V3 = [-0.87, 0.49, 0];
const on = (r: number): V3 => [WAY[0] * r, WAY[1] * r, 0];

const KEY_FERT = [
  { color: CC.corona, text: 'koroa erradiatua' },
  { color: CC.zonaFert, text: 'mintz peluzidoa' },
  { color: CC.acrosome, text: 'akrosoma' },
  { color: CC.granule, text: 'obozitoaren pikorrak' },
] as const;

const FERT: Spec = {
  S: S_FERT,
  pose: FERT0,
  opts: {},
  caption: 'Obozito sekundarioa erditik moztuta (3D eredua): koroa erradiatua, mintz peluzidoa eta zitoplasma',
  steps: [
    {
      to: { swim: 1 },
      run: [0.3, 1],
      cam: cam(12, 10, 7.6),
      glide: 0.05,
      dim: ['obozito-sekundarioa', 'mintz-peluzidoa', 'koroa-erradiatua'],
      names: [
        { id: 'obozito-sekundarioa', sub: 'II. meiosiaren metafasean etenda' },
        { id: 'mintz-peluzidoa', from: 0.2 },
        { id: 'koroa-erradiatua', from: 0.35 },
        { id: 'gorpuskulu-polarrak', sub: '1.a', small: true, from: 0.5 },
      ],
      note: 'Obulazioan ez da obulua askatzen: obozito sekundarioa (haploidea), mintz peluzidoz eta koroa erradiatuz inguratua',
      key: KEY_FERT,
      keyTitle: 'Ernalkuntza',
    },
    {
      to: { enter: 1 },
      run: [0.1, 0.92],
      cam: cam(-14, 8, 3.7, on(1.22)),
      fit: false,
      glide: 0.06,
      dim: ['kapazitazioa', 'espermatozoidea', 'koroa-erradiatua'],
      names: [
        { id: 'kapazitazioa', sub: 'mintzeko glukoproteinak galdu', from: 0.1 },
        { id: 'koroa-erradiatua', sub: 'zelulen artetik', from: 0.3 },
        { id: 'akrosoma', small: true, from: 0.5 },
      ],
      note: '1. fasea: gaitutako (kapazitatutako) espermatozoidea koroa erradiatuko zelulen artetik igarotzen da',
      key: KEY_FERT,
      keyTitle: 'Ernalkuntza',
    },
    {
      to: { enter: 2 },
      run: [0.08, 0.92],
      cam: cam(-6, 8, 3.1, on(0.93)),
      fit: false,
      glide: 0.05,
      dim: ['akrosoma-erreakzioa', 'akrosoma', 'espermatozoidea', 'mintz-peluzidoa'],
      names: [
        { id: 'akrosoma', sub: 'apurtzen da' },
        { id: 'akrosoma-erreakzioa', sub: 'entzima litikoak', from: 0.3 },
        { id: 'mintz-peluzidoa', from: 0.5 },
      ],
      note: '2. fasea: akrosoma apurtu eta entzima litikoak askatzen dira: mintz peluzidoa zeharkatzen du',
      key: KEY_FERT,
      keyTitle: 'Ernalkuntza',
    },
    {
      to: { enter: 3 },
      run: [0.08, 0.88],
      cam: cam(-8, 5, 2.85, on(0.70)),
      fit: false,
      glide: 0.06,
      dim: ['espermatozoidea', 'ernalkuntza'],
      names: [
        { id: 'ernalkuntza', text: 'Mintz plasmatikoen fusioa', sub: '3. fasea' },
        { id: 'espermatozoidea', sub: 'edukia zitoplasmara', from: 0.4 },
        { id: 'obozito-sekundarioa', small: true, from: 0.5 },
      ],
      note: '3. fasea: mintz plasmatikoak fusionatzen dira; espermatozoidearen edukia obozitoaren zitoplasmara sartzen da',
    },
    {
      to: { cortical: 1 },
      run: [0.19, 0.94],
      cam: cam(4, 5, 6.35),
      fit: false,
      glide: 0.06,
      dim: ['erreakzio-kortikala', 'mintz-peluzidoa', 'espermatozoidea'],
      names: [
        { id: 'erreakzio-kortikala', sub: 'obozitoaren inguruko pikorrak askatzen dira' },
        { id: 'mintz-peluzidoa', sub: 'iragazgaitza besteentzat', from: 0.55 },
        { id: 'espermatozoidea', sub: 'kanpoan geratzen da', from: 0.45 },
      ],
      note: 'Gune erreakzioan mintz peluzidoa iragazgaitza bihurtzen da gainerako espermatozoideentzat.',
      key: KEY_FERT,
      keyTitle: 'Ernalkuntza',
    },
    {
      to: { meiosis: 1 },
      run: [0.08, 0.9],
      cam: cam(6, 12, 3.6, [0.02, 0.5, 0]),
      fit: false,
      glide: 0.06,
      dim: ['obulua', 'gorpuskulu-polarrak'],
      names: [
        { id: 'gorpuskulu-polarrak', sub: '2.a, II. zatiketan', from: 0.45 },
        { id: 'obulua', sub: '23 kromosoma, egitura bakunekin', from: 0.6 },
      ],
      note: 'Orain amaitzen du II. zatiketa meiotikoa: obulua eta bigarren gorpuskulu polarra',
    },
    {
      to: { pronuclei: 1, pnMeet: 0.8 },
      run: [0.06, 0.92],
      cam: cam(-4, 10, 4.4, [0, 0.18, 0]),
      fit: false,
      glide: 0.06,
      dim: ['pronukleoak'],
      names: [{ id: 'pronukleoak', sub: 'emea arrosa · arra urdina', from: 0.4 }],
      note: 'Emakumezkoaren eta gizonezkoaren pronukleoak aurkitzen dira; kromosomek DNA bikoizten dute',
    },
    {
      to: { pnMeet: 1, corona: 0, sperm: 0, cut: 0 },
      run: [0.05, 0.85],
      cam: cam(-16, 14, 7.4),
      glide: 0.06,
      dim: ['zigotoa'],
      names: [{ id: 'zigotoa', sub: '46 kromosoma, diploidea', from: 0.6 }, { id: 'mintz-peluzidoa', from: 0.7 }],
      note: 'Zigotoa, mintz peluzidoz inguratua: garapenaren lehenengo astea hemen hasten da',
    },
  ],
  over: (t, at, _pose, pts) => (
    <>
      <MotionPath at={at} points={[pts['sperm-head']]} color="#ffde88" track
        opacity={seg(t, 0.04, 0.09) * (1 - seg(t, 0.28, 0.33))} />
      {t < 0.16 && <g opacity={1 - seg(t, 0.12, 0.16)}><Where day={0.24} /></g>}
      <PhaseTrail t={t} dx={-572} dy={14} />
      <Hud value="0." unit=" eguna" caption="Ernalkuntza" />
    </>
  ),
};

export const Fertilization3D = stage1(FERT);

// ———————————————————————————— 4.3 Zigotoaren segmentazioa ————————————————————————————

export const S_SEG = [0, 0.1, 0.3, 0.66, 0.86] as const;

const SEG: Spec = {
  S: S_SEG,
  pose: CP0,
  opts: {},
  caption: 'Zigotoa eta blastomeroak mintz peluzidoaren barruan (3D eredua)',
  steps: [
    {
      cam: cam(-16, 14, 7.4),
      dim: ['zigotoa'],
      names: ['zigotoa', { id: 'mintz-peluzidoa', from: 0.2 }, { id: 'gorpuskulu-polarrak', small: true, from: 0.4 }],
      note: 'Zigotoa: bi pronukleo (amarena arrosa, aitarena urdina) mintz peluzidoaren barruan',
    },
    {
      to: { gen: 1, pronuclei: 0 },
      run: [0.12, 0.85],
      cam: cam(-8, 18, 7.2),
      glide: 0.05,
      dim: ['blastomeroak'],
      names: [{ id: 'blastomeroak', from: 0.6 }, 'mintz-peluzidoa'],
      note: 'Zatiketa mitotikoa: zelula bakoitza bitan; sortzen direnak blastomeroak dira',
    },
    {
      to: { gen: 3 },
      run: [0.04, 0.9],
      // The second division goes into depth. Look down between the two rows.
      cam: cam(29, 48, 7.2),
      glide: 0.06,
      dim: ['blastomeroak', 'mintz-peluzidoa'],
      names: ['blastomeroak', 'mintz-peluzidoa'],
      note: 'Zelulak gero eta txikiagoak: egituraren tamaina ez da aldatzen',
    },
    {
      to: { gen: 4, compact: 1, polar: 0 },
      run: [0.04, 0.8],
      cam: cam(26, 16, 7),
      glide: 0.05,
      dim: ['blastomeroak', 'morula'],
      names: [{ id: 'blastomeroak', sub: 'Trinkotzen', until: 0.51 }, { id: 'morula', sub: 'Masusta itxura', from: 0.52 }, 'mintz-peluzidoa'],
      note: '3. eguna · Blastomeroak trinkotu ahala morula eratzen da (16 zelula inguru)',
    },
    {
      to: { gen: 5, mass: 1, cut: 1 },
      run: [0.04, 0.75],
      cam: cam(20, 20, 6.8),
      glide: 0.06,
      dim: ['trofoblastoa', 'enbrioblastoa'],
      names: [
        { id: 'trofoblastoa', text: 'Kanpoko masa zelularra', from: 0.35 },
        { id: 'enbrioblastoa', text: 'Barruko masa zelularra', from: 0.35 },
      ],
      note: '4. eguna: ~32 zelula. Erditik moztuta: kanpoko eta barruko masa zelularrak',
    },
  ],
  over: (t, _at, pose) => {
    const day = piece(D_SEG, t);
    return (
      <>
        <ConceptusDefs />
        <DivisionHud gen={pose.gen} day={day} />
        <Where day={day} />
      </>
    );
  },
};

export const Segmentation3D = Object.assign(stage1(SEG), {
  modelAge: (t: number) => dayText(piece(D_SEG, t)),
});

/** Read the same eased pose, including the holds that precede the next teaching step. */
export function Segmentation({ t }: SceneProps) {
  return <SegmentationSection t={t} pose={poseAt(Segmentation3D.spec as Spec, t).pose} />;
}
Segmentation.modelAge = Segmentation3D.modelAge;

// ———————————————————————————— 4.4 Blastozistoaren eraketa ————————————————————————————

/** Where the stage before leaves the conceptus (a cold entry starts here too). */
const MORULA32: ConceptusPose = { ...CP0, gen: 5, compact: 1, mass: 1, cut: 1, polar: 0, pronuclei: 0 };

export const S_BLAST = [0, 0.08, 0.3, 0.6, 0.72, 0.84] as const;

const BLAST: Spec = {
  S: S_BLAST,
  pose: MORULA32,
  opts: {},
  caption: 'Morula eta blastozistoa erditik moztuta (3D eredua): mutur enbrionarioa goian',
  steps: [
    {
      to: { wall: 1 },
      run: [0.05, 0.7],
      cam: cam(14, 6, 13, [0, 1.7, 0]),
      glide: 0.06,
      fit: false,
      dim: ['morula', 'umetoki-barrunbea', 'endometrioa'],
      names: [{ id: 'morula', sub: '4.–5. egunak' }, { id: 'umetoki-barrunbea', from: 0.3 }, { id: 'endometrioa', small: true, from: 0.5 }],
      note: 'Morula umetoki-gorputzaren barrunbean sartzen da',
    },
    {
      to: { zona: 0 },
      run: [0.24, 0.9],
      steady: true,
      cam: cam(18, 14, 6.8),
      glide: 0.06,
      dim: ['mintz-peluzidoa', 'morula'],
      names: [
        { id: 'mintz-peluzidoa', sub: 'galtzen da', from: 0.18, until: 0.78 },
        { id: 'morula', from: 0.62 },
      ],
      note: 'Morulak mintz peluzidoa galtzean, blastozistoaren eraketa hasten da',
    },
    {
      to: { fluid: 0.5 },
      run: [0.2, 0.88],
      cam: cam(4, 9, 6.2),
      glide: 0.05,
      dim: ['blastozelea'],
      names: [{ id: 'blastozelea', text: 'Barrunbe txikiak', sub: 'likidoa zelulen artean', from: 0.35 }],
      note: 'Likidoa morularen zelulen artean metatu eta barrunbe txikiak sortzen dira',
    },
    {
      to: { fluid: 1, blast: 0.62 },
      run: [0.15, 0.87],
      cam: cam(4, 9, 6.2),
      glide: 0.05,
      dim: ['blastozelea', 'blastozistoa'],
      names: [{ id: 'blastozelea', from: 0.4 }, { id: 'blastozistoa', from: 0.65 }],
      note: 'Barrunbe txikiak elkartzean, barrunbe bakarra eratzen da, blastozelea',
    },
    {
      to: { blast: 1 },
      run: [0.04, 0.85],
      cam: cam(-10, 14, 6.6),
      glide: 0.05,
      dim: ['trofoblastoa', 'enbrioblastoa'],
      names: [
        { id: 'trofoblastoa', sub: 'kanpoko masa zelularra' },
        { id: 'enbrioblastoa', sub: 'barruko masa, mutur batean' },
      ],
      note: 'Kanpoan trofoblastoa (berdea) · mutur batean enbrioblastoa (urdina)',
      key: KEY_MASS,
      keyTitle: 'Blastozistoa',
    },
    {
      cam: cam(-22, 6, 6.8),
      glide: 0.05,
      dim: ['mutur-enbrionarioa', 'mutur-anenbrionarioa'],
      names: [
        { id: 'mutur-enbrionarioa', sub: 'enbrioblastoa dagoen aldea' },
        { id: 'mutur-anenbrionarioa', from: 0.25 },
      ],
      note: 'Trofoblastotik karena · enbrioblastotik enbrioiaren ehun guztiak',
      key: KEY_MASS,
      keyTitle: 'Blastozistoa',
    },
  ],
  over: (t) => {
    const day = blastocystDay(t);
    return (
      <>
        <Where day={day} />
        <Hud value={day < 4.9 ? '4.–5.' : '5.'} unit={day < 4.9 ? ' egunak' : ' eguna'} caption="Ernalkuntzatik" />
      </>
    );
  },
};

export const Blastocyst3D = Object.assign(stage1(BLAST), {
  modelAge: (t: number) => blastocystDay(t) < 4.9 ? '4.–5. egunak' : '5. eguna',
});

// ———————————————————————————— 4.5 Habiratzea ————————————————————————————

const BLASTOCYST: ConceptusPose = { ...MORULA32, zona: 0, fluid: 1, blast: 1, wall: 1 };
const W = WALL_Y;

export const S_IMPL = [0, 0.2, 0.45, 0.66, 0.84] as const;

const IMPL: Spec = {
  S: S_IMPL,
  pose: BLASTOCYST,
  opts: {},
  caption: 'Umetokiaren pareta eta blastozistoa erditik moztuta (3D eredua): pareta goian, barrunbea behean',
  axes: { up: 'perimetrioa', front: 'aurrea', side: 'ezkerra', sideDir: [1, 0, 0], edges: { up: 'Perimetrioa (kanpoa)', down: 'Umetokiaren barrunbea', front: 'Aurrea', back: 'Atzea', side: 'Ezkerra', otherSide: 'Eskuina' } },
  steps: [
    {
      cam: cam(10, 2, 17, [0, 4.4, 0]),
      glide: 0.07,
      fit: ['endometrioa', 'miometrioa', 'perimetrioa'],
      dim: ['endometrioa', 'miometrioa', 'perimetrioa'],
      names: [{ id: 'perimetrioa', sub: 'kanpokoa' }, { id: 'miometrioa', sub: 'geruza muskularra' }, { id: 'endometrioa', sub: 'barrukoa' }],
      note: 'Umetokiaren paretak hiru geruza ditu: endometrioa, miometrioa, perimetrioa',
    },
    {
      to: { rise: 0.6 },
      run: [0.05, 0.92],
      cam: cam(16, -2, 11, [0, 2.6, 0]),
      fit: ['kontzeptua', 'endometrio-epitelioa', 'umetoki-guruina'],
      glide: 0.05,
      dim: ['blastozistoa', 'endometrioa'],
      names: ['blastozistoa', { id: 'endometrioa', from: 0.2 }, { id: 'umetoki-guruina', small: true, from: 0.5 }],
      note: 'Normalean atzeko paretan, ez albokoetan: irudian alboan, hobeto ikusteko',
      warn: true,
    },
    {
      to: { rise: 1 },
      run: [0.04, 0.9],
      cam: cam(22, 2, 7.6, [0, W - 0.9, 0]),
      fit: ['kontzeptua'],
      glide: 0.05,
      dim: ['mutur-enbrionarioa', 'trofoblastoa', 'endometrio-epitelioa'],
      names: [
        { id: 'mutur-enbrionarioa', sub: 'aurretik' },
        { id: 'trofoblastoa', from: 0.3 },
        { id: 'endometrio-epitelioa', from: 0.5 },
      ],
      note: 'Mutur enbrionarioa aurretik: enbrioblastoaren ondoko zelula trofoblastikoen bidez',
    },
    {
      to: { implant: 1 },
      run: [0.04, 0.85],
      cam: cam(6, 3, 5.5, [0, W - 0.62, 0]),
      fit: false,
      glide: 0.05,
      dim: ['habiratzea', 'trofoblastoa', 'endometrio-epitelioa'],
      names: [
        { id: 'habiratzea', sub: '6. eguna', from: 0.45 },
        { id: 'trofoblastoa', sub: 'zelula epitelialen artean' },
        'endometrio-epitelioa',
      ],
      note: 'Zelula trofoblastikoak amaren endometrioko zelula epitelialen artean inplantatzen dira',
    },
    {
      cam: cam(10, 6, 9, [0, W, 0]),
      glide: 0.05,
      fit: ['kontzeptua', 'endometrio-epitelioa'],
      names: ['habiratzea', 'endometrioa'],
      note: '2. astean jarraitzen du (8. eguna →)',
    },
  ],
  over: () => <Hud value="6." unit=" eguna" caption="Ernalkuntzatik" />,
};

export const Implantation3D = stage1(IMPL);
