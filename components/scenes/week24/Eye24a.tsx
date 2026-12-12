'use client';

import type { V3 } from '@/lib/three-d/math';
import { RIGHT24, poseStage24, type StageSpec } from './common';
import { GLOBE0, globeModel, aqueousPath, chamberPath, drainageLoss, pupilRadius, type GlobeOpts, type GlobePose } from './globe-model';
import { MotionPath, travelled } from '@/components/kit/three/MotionPath';
import type { At3 } from '@/components/kit/three/Stage3D';
import { SITE24 } from './sites';
import { C24 } from './tones';

/**
 * Topic 22 (the eye, id 24), the stages on the grown eye (globe-model): the introduction (1), the uvea, iris and
 * ciliary body (3.2), the sclera, the hyaloid artery and the cornea (3.3), the chambers (4) and the eyelids (5).
 * Every stage is the same right eye cut along its axis, seen from the side: the cornea on the viewer's right.
 */

const globe = (p: GlobePose, o: GlobeOpts) => globeModel(p, o);
/** The cut face from the side (−x), a little from the front and above. */
const SIDE = (dist: number, target: V3, yaw = -84, elev = 8) => RIGHT24(dist, target, yaw, elev);

const CAP = 'Eskuineko begia, ardatzean zehar (sagitalki) erditik moztuta, alboan ikusita (3D eredua): kornea zure eskuinean, ikusmen nerbioa ezkerrean';
const KEY_LAYERS = [
  { color: C24.retina, text: 'erretina (barnekoa)' },
  { color: C24.choroid, text: 'koroidea / ubea (tartekoa)' },
  { color: C24.sclera, text: 'esklerotika (kanpokoa); kornea aurrean' },
  { color: C24.lens, text: 'kristalinoa' },
];
const KEY_ORIGIN = [
  { color: C24.neural, text: 'neuroektodermoa (dientzefaloa)' },
  { color: C24.ecto, text: 'azaleko ektodermoa' },
  { color: C24.crest, text: 'gandor neuraleko zelulak' },
  { color: '#e88aa0', text: 'mesodermo paraxiala (esklerotikan, gandorrarekin)' },
];
const KEY_CHAMBERS = [
  { color: C24.ant, text: 'aurreko ganbara' },
  { color: C24.post, text: 'atzeko ganbara' },
  { color: C24.vitreous, text: 'gorputz beirakara' },
  { color: '#3aa0e0', text: 'humore urtsua' },
];

const WHOLE = (k = 0) => SIDE(7.2 - k, [0, 0.05, -0.35]);
const FRONT = SIDE(3.6, [0, 0.5, 0.78], -76, 10);
const CILIARY_CAM = SIDE(2.9, [0, 0.78, 0.66], -80, 10);
const CHAMBER_CAM = SIDE(2.45, [0, 0.49, 0.82], -90, 0);
const drainage = (at: At3, p: GlobePose) =>
  <MotionPath at={at} points={travelled(aqueousPath, p.flow / 16)} color="#86faff" />;
function chamberFlow(at: At3, p: GlobePose) {
  if (p.flow < 16) return drainage(at, p);
  const loss = drainageLoss(p);
  return <>
    <MotionPath at={at} points={aqueousPath} color="#86faff" opacity={1 - 0.7 * loss} />
    <MotionPath at={at} points={chamberPath} color="#86faff" opacity={loss} />
    <MotionPath at={at} points={aqueousPath.slice(-1)} color="#ffbd63" opacity={loss} track />
  </>;
}

// The sagittal section cannot show the circular aperture. Project the same
// pupil radius in a face-on view, keeping the outer iris fixed.
function IrisFace({ pupil }: { pupil: number }) {
  const radius = 80 * pupilRadius(pupil) / 0.8;
  return <g transform="translate(833 470)" textAnchor="middle" pointerEvents="none">
    <rect x="-108" y="-112" width="216" height="222" rx="14" fill="#121722" stroke="#424c5e"/>
    <circle cy="-11" r="82" fill="#17344c" stroke="#8ab6db" strokeWidth="2"/>
    <g transform="translate(0 -11)">
      {Array.from({ length: 84 }, (_, i) =>
        <path key={i} transform={`rotate(${i * 360 / 84})`} d={`M${radius} 0 Q52 ${3 * Math.sin(i)} ${72 + 6 * Math.cos(5 * i)} 0`}
          fill="none" stroke={['#76c5cc','#4984ab','#356b8b','#92baca'][i % 4]} strokeWidth={2 + Math.sin(i)} />)}
      <circle r={radius} fill="#090d18" stroke="#101f2a" strokeWidth="4"/>
      <ellipse cx="-21" cy="-23" rx="10" ry="6" fill="white" opacity=".58"/>
    </g>
    <text y="95" fontSize="16" fontWeight="600" fill="#d9ebff">Aurreko ikuspegia</text>
  </g>;
}
const BACK = SIDE(3.6, [0, 0.55, -0.7], -92, 8);

// ———————————————————————— 1. Sarrera ————————————————————————

export const S_INTRO = [0, 0.2, 0.4, 0.6, 0.8] as const;
const specIntro: StageSpec<GlobePose, GlobeOpts> = {
  S: S_INTRO,
  pose: { ...GLOBE0 },
  opts: {},
  site: SITE24.globe,
  arrive: 'Begi heldua, erditik moztuta: hiru geruza eta aurrean egitura gardenak',
  caption: CAP,
  key: KEY_LAYERS,
  steps: [
    {
      to: { layers: 1 },
      cam: WHOLE(),
      glide: 0.1,
      dim: ['erretina', 'koroidea', 'esklerotika', 'kornea'],
      names: [
        { id: 'erretina', text: 'Erretina', sub: 'barnean' },
        { id: 'koroidea', text: 'Koroidea', sub: 'tartekoa' },
        { id: 'esklerotika', text: 'Esklerotika', sub: 'kanpokoa, gogorrena', from: 0.3 },
      ],
      note: 'Hiru geruza ditu begiak: erretina (barruan), koroidea (tartekoa) eta esklerotika (kanpokoa, gogorrena eta kanpotik ikusten dena)',
    },
    {
      to: { light: 1, flow: 6 },
      run: [0.05, 0.9],
      cam: WHOLE(0.4),
      glide: 0.08,
      dim: ['kornea', 'kristalinoa', 'argi-izpiak', 'erretina', 'aurreko-ganbara', 'gorputz-beirakara'],
      names: [
        { id: 'argi-izpiak', text: 'Argi uhinak' },
        { id: 'kornea', text: 'Kornea', sub: 'gardena' },
        { id: 'kristalinoa', text: 'Kristalinoa', sub: 'gardena' },
        { id: 'erretina', text: 'Erretina', sub: 'argia hartzen duten neuronak', from: 0.5 },
      ],
      note: 'Argia begi barnera sartzeko, aurrekaldeko egitura guztiak gardenak izan behar dira edo zulatuta egon; opakoak balira ez genuke ezer ikusiko. Argia hartzen duten neuronak erretinan daude',
      plainNote: 'Argia begi barnera sartzeko, aurrekaldeko egitura guztiak gardenak izan behar dira; opakoak balira ez genuke ezer ikusiko. Argia hartzen duten neuronak erretinan daude',
    },
    {
      to: { light: 0 },
      run: [0.05, 0.4],
      cam: SIDE(4.6, [0, 0.55, 0.45], -80, 8),
      glide: 0.1,
      dim: ['esklerotika', 'kornea'],
      names: [
        { id: 'esklerotika', text: 'Esklerotika', sub: 'alboetan opakoa' },
        { id: 'kornea', text: 'Kornea', sub: 'esklerotikaren atal gardena' },
      ],
      note: 'Esklerotika alboetatik opakoa da, baina aurrekaldetik atal garden bat du: kornea',
    },
    {
      to: { origin: 1 },
      run: [0.05, 0.5],
      key: KEY_ORIGIN,
      keyTitle: 'Jatorria',
      cam: WHOLE(0.2),
      glide: 0.1,
      dim: ['kristalinoa', 'erretina', 'nerbio-optikoa', 'pigmentu-geruza'],
      names: [
        { id: 'kristalinoa', text: 'Kristalinoa', sub: 'azaleko ektodermotik (kristalinoaren plakodatik)' },
        { id: 'erretina', text: 'Erretina', sub: 'dientzefaloko neuroektodermotik', from: 0.35 },
        { id: 'nerbio-optikoa', text: 'Ikusmen nerbioa', sub: 'ikusmen kopatik, neuroektodermoa', from: 0.6 },
      ],
      note: 'Atalek jatorri ezberdinak dituzte. Kristalinoa: azaleko ektodermotik. Ikusmen xixkuak eta kopak, eta erretina osoa: dientzefaloko neuroektodermotik (nerbio sisteman garatzen den ektodermoa)',
    },
    {
      to: { origin: 1 },
      key: KEY_ORIGIN,
      keyTitle: 'Jatorria',
      cam: SIDE(4.4, [0, 0.62, 0.3], -80, 10),
      glide: 0.1,
      dim: ['kornea', 'esklerotika', 'koroidea', 'ubea', 'gorputz-ziliarra', 'irisa'],
      names: [
        { id: 'kornea', text: 'Kornea', sub: 'gandor neurala + azaleko ektodermoa' },
        { id: 'esklerotika', text: 'Esklerotika', sub: 'gandor neurala + mesodermo paraxiala', from: 0.2 },
        { id: 'koroidea', text: 'Koroidea', sub: 'gandor neuraleko zelulak', from: 0.35 },
        { id: 'ubea', text: 'Ubea (irisa, gorputz ziliarra, koroidea)', sub: 'gandor neuraleko zelulak', from: 0.5 },
      ],
      note: 'Kornea: gandor neuraleko zelulak eta azaleko ektodermoa (esklerotikarekin geruza bakarra). Esklerotika: gandor neuraleko zelulak eta mesodermo paraxiala. Koroidea eta ubea: gandor neuraleko zelulak',
      plainNote: 'Kornea: gandor neuraleko zelulak eta azaleko ektodermoa (esklerotikarekin geruza bakarra). Esklerotika: gandor neuraleko zelulak eta mesodermo paraxiala. Koroidea eta ubea: gandor neuraleko zelulak',
    },
  ],
};
export const Intro24 = poseStage24(specIntro, globe);

// ———————————————————————— 3.2.1 Koroidea (ubea) ————————————————————————

export const S_UVEA = [0, 0.33, 0.66] as const;
const specUvea: StageSpec<GlobePose, GlobeOpts> = {
  S: S_UVEA,
  pose: { ...GLOBE0 },
  opts: {},
  site: SITE24.globe,
  arrive: 'Begi heldura itzuli gara: tarteko geruza, ubea',
  caption: CAP,
  key: [
    { color: C24.choroid, text: 'koroidea (ubearen atzeko 7/8ak)' },
    { color: C24.ciliary, text: 'gorputz eta muskulu ziliarrak' },
    { color: C24.iris, text: 'irisa' },
    { color: C24.retina, text: 'erretina' },
  ],
  steps: [
    {
      to: { layers: 1 },
      cam: WHOLE(0.3),
      glide: 0.1,
      dim: ['ubea', 'koroidea', 'gorputz-ziliarra', 'irisa'],
      names: [
        { id: 'ubea', text: 'Ubea', sub: 'begiaren erdiko geruza' },
        { id: 'koroidea', text: 'Koroidea', sub: 'ubearen atzeko 7/8ak', from: 0.2 },
        { id: 'gorputz-ziliarra', text: 'Gorputz ziliarra', from: 0.4 },
        { id: 'irisa', text: 'Irisa', from: 0.55 },
      ],
      note: 'Ubeak atal ezberdinak ditu: atzeko zazpi zortzirenak koroidea dira; aurrean gorputz ziliarra eta irisa',
    },
    {
      cam: BACK,
      glide: 0.1,
      dim: ['koroidea', 'erretina'],
      names: [
        { id: 'koroidea', text: 'Koroidea', sub: 'odol hodiz eratutako geruza' },
        { id: 'erretina', text: 'Erretina', sub: 'koroideak kanpoko geruzak elikatzen ditu' },
      ],
      note: 'Ubea batez ere odol hodiz eratutako geruza da (baskularra, mesodermoaren eratorria). Koroideko odol hodietatik iristen zaizkie oxigenoa eta mantenugaiak erretinako foto-hartzaileei',
    },
    {
      to: { focus: 0.95 },
      run: [0.15, 0.8],
      cam: CILIARY_CAM,
      glide: 0.1,
      dim: ['muskulu-ziliarra', 'kristalinoa', 'euspen-lotailua'],
      names: [
        { id: 'muskulu-ziliarra', text: 'Muskulu ziliarrak' },
        { id: 'kristalinoa', text: 'Kristalinoa', sub: 'makurdura aldatzen da', from: 0.4 },
      ],
      note: 'Muskulu ziliarren funtzioa: kristalinoaren makurdura aldatu, enfokatzeko',
    },
  ],
};
export const Uvea24 = poseStage24(specUvea, globe);

// ———————————————————————— 3.2.2 Irisa ————————————————————————

export const S_IRIS = [0, 0.2, 0.4, 0.6, 0.8] as const;
const specIris: StageSpec<GlobePose, GlobeOpts> = {
  S: S_IRIS,
  over: (t, _at, p) => t >= S_IRIS[3] ? <IrisFace pupil={p.pupil} /> : null,
  pose: { ...GLOBE0 },
  opts: {},
  site: SITE24.globe,
  arrive: 'Begiaren aurrekaldera hurbildu gara: irisa eta begi ninia',
  caption: CAP,
  key: [
    { color: C24.iris, text: 'irisa (muskuluak barnean)' },
    { color: C24.ciliary, text: 'gorputz eta muskulu ziliarrak' },
    { color: C24.lens, text: 'kristalinoa' },
    { color: C24.light, text: 'argia' },
  ],
  steps: [
    {
      cam: FRONT,
      glide: 0.1,
      dim: ['irisa', 'gorputz-ziliarra', 'muskulu-ziliarra', 'erretina-itsua'],
      names: [
        { id: 'irisa', text: 'Irisa', sub: 'begiaren koloredun zatia' },
        { id: 'muskulu-ziliarra', text: 'Ubea eta muskulu ziliarrak', from: 0.35 },
        { id: 'erretina-itsua', text: 'Erretinaren kanpoko geruza', sub: 'aurrealdean', from: 0.55 },
      ],
      note: 'Ubearen, muskulu ziliarren eta erretinaren kanpoko geruzaren aurrealdean irisa garatuko da: kanpotik ikusten dugun begiaren koloredun zatia',
    },
    {
      cam: FRONT,
      glide: 0.06,
      dim: ['begi-ninia', 'irisa'],
      names: [
        { id: 'irisa', text: 'Irisa' },
        { id: 'begi-ninia', text: 'Begi ninia', sub: 'irisaren erdiko zuloa: argia sartzeko', from: 0.25 },
      ],
      note: 'Irisak erdialdean duen zuloa begi ninia da: argi izpiak sartzeko balio du',
    },
    {
      cam: SIDE(3.4, [0, 0.42, 0.66], -80, 8),
      glide: 0.08,
      dim: ['irisa', 'kristalinoa', 'begi-ninia'],
      names: [
        { id: 'irisa', text: 'Irisa', sub: 'ikusmen koparen muturretan' },
        { id: 'kristalinoa', text: 'Kristalinoa', sub: 'begi niniaren atzean', from: 0.4 },
      ],
      note: 'Irisa ikusmen koparen muturretan eratzen da, kristalinoaren inguruan; kristalinoa begi niniaren atzean kokatzen da',
    },
    {
      to: { pupil: 0.95 },
      run: [0.2, 0.85],
      cam: FRONT,
      glide: 0.08,
      dim: ['begi-niniaren-muskuluak', 'irisa', 'begi-ninia'],
      names: [
        { id: 'irisa', text: 'Irisa' },
        { id: 'begi-niniaren-muskuluak', text: 'Irisaren muskuluak', sub: 'nerbio sistema autonomoak kontrolatuak', from: 0.2 },
        { id: 'begi-ninia', text: 'Begi ninia zabaltzen', from: 0.45 },
      ],
      note: 'Irisean muskulu batzuk daude, estutu edo zabaldu egiten direnak: nerbio sistema autonomoak kontrolatzen ditu. Ninia ez da mugitzen: mugitzen direnak muskuluak dira',
    },
    {
      to: { light: 1, pupil: 0.1, flow: 6 },
      run: [0.1, 0.7],
      cam: FRONT,
      glide: 0.06,
      dim: ['begi-ninia', 'argi-izpiak', 'irisa'],
      names: [
        { id: 'argi-izpiak', text: 'Argi asko' },
        { id: 'begi-ninia', text: 'Begi ninia uzkurtzen', sub: 'argi gutxirekin, berriz, dilatatu', from: 0.4 },
      ],
      note: 'Argi kopuruak eragiten du: argi gutxi dagoenean begi ninia dilatatzen da (argi gehiago pasatzeko); argi asko badago, uzkurtzen da',
    },
  ],
};
export const Iris24 = poseStage24(specIris, globe);

// ———————————————————————— 3.2.3 Gorputz ziliarra ————————————————————————

export const S_CIL = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.88] as const;
const specCil: StageSpec<GlobePose, GlobeOpts> = {
  S: S_CIL,
  over: (t, at, p) => t >= S_CIL[3] && t < S_CIL[5] ? drainage(at, p) : null,
  pose: { ...GLOBE0, focus: 0 },
  opts: {},
  site: SITE24.globe,
  arrive: 'Irisaren eta koroidearen mugara: gorputz eta muskulu ziliarrak',
  caption: CAP,
  key: [
    { color: C24.ciliary, text: 'gorputz ziliarra; muskulu ziliarra ilunago' },
    { color: C24.ligament, text: 'euspen lotailua' },
    { color: C24.post, text: 'atzeko ganbara' },
    { color: C24.ant, text: 'aurreko ganbara' },
    { color: '#3aa0e0', text: 'humore urtsua' },
  ],
  steps: [
    {
      cam: CILIARY_CAM,
      glide: 0.1,
      dim: ['gorputz-ziliarra', 'muskulu-ziliarra'],
      names: [
        { id: 'gorputz-ziliarra', text: 'Gorputz ziliarra', sub: 'hatz formako egiturak' },
        { id: 'muskulu-ziliarra', text: 'Muskulu ziliarra', from: 0.4 },
      ],
      note: 'Irisa eta koroidearen mugan hatz formako egiturak eratzen dira: gorputz ziliarra (humore urtsua ekoizten du) eta bertako muskulu ziliarra',
      plainNote: 'Irisa eta koroidearen mugan hatz formako egiturak eratzen dira: gorputz ziliarra eta muskulu ziliarra',
    },
    {
      cam: CILIARY_CAM,
      glide: 0.06,
      dim: ['euspen-lotailua', 'muskulu-ziliarra', 'kristalinoa'],
      names: [{ id: 'euspen-lotailua', text: 'Kristalinoaren euspen lotailua', sub: 'muskulu ziliarretik kristalinora' }],
      note: 'Muskulu ziliarretik kristalinora soka ezberdinez eratutako lotailua zabaltzen da: euspen lotailua. Kristalinoa mugitzeko eta enfokatzeko balio du',
    },
    {
      to: { focus: 1 },
      run: [0.17, 0.78],
      cam: SIDE(3.35, [0, 0.23, 0.62], -90, 0),
      fit: false,
      glide: 0.06,
      dim: ['muskulu-ziliarra', 'euspen-lotailua', 'kristalinoa'],
      names: [
        { id: 'muskulu-ziliarra', text: 'Muskulu ziliarra', sub: 'erlaxatzen' },
        { id: 'euspen-lotailua', text: 'Euspen lotailua', from: 0.2 },
        { id: 'kristalinoa', text: 'Kristalinoa argaltzen', sub: 'gutxiago tiratzean, kurbadura handiago', from: 0.4 },
      ],
      note: 'Urrunera begiratzeko, muskulu ziliarra erlaxatu, lotailuak tenkatu eta kristalinoa lautu egiten da.',
    },
    {
      to: { focus: 0.5, aqueous: 1, flow: 8 },
      run: [0.05, 0.95],
      cam: CHAMBER_CAM,
      fit: false,
      glide: 0.08,
      dim: ['humore-urtsua', 'gorputz-ziliarra', 'atzeko-ganbara', 'aurreko-ganbara', 'begi-ninia'],
      names: [
        { id: 'humore-urtsua', text: 'Humore urtsua' },
        { id: 'atzeko-ganbara', text: 'Atzeko ganbara', from: 0.3 },
        { id: 'begi-ninia', text: 'Begi ninia', from: 0.45 },
        { id: 'aurreko-ganbara', text: 'Aurreko ganbara', sub: 'begi niniaren bidez', from: 0.6 },
      ],
      note: 'Gorputz ziliarraren funtzioa: humore urtsua ekoiztea. Atzeko ganbarara pasatzen da eta begi niniaren bidez aurreko ganbarara',
    },
    {
      to: { flow: 16 },
      run: [0, 1],
      cam: CHAMBER_CAM,
      fit: false,
      glide: 0.06,
      dim: ['schlemm-hodia', 'humore-urtsua', 'muskulu-ziliarra'],
      names: [
        { id: 'schlemm-hodia', text: 'Ertzetan berxurgatzen', sub: 'zain sistemara' },
        { id: 'muskulu-ziliarra', text: 'Muskulu ziliarra', sub: 'nerbio sistema begetatiboa', from: 0.55 },
      ],
      note: 'Ertzetan berxurgatzen da eta zain sistemara pasatzen, etengabe (likido zefalorrakideoaren antzera); ondo ez badoa, glaukoma. Muskulu ziliarrak nerbio sistema begetatiboak mugitzen ditu: ez borondatez',
    },
    {
      to: { ext: 1, aqueous: 0 },
      run: [0.05, 0.5],
      cam: SIDE(6.4, [0, 0.35, -0.2], -96, 12),
      glide: 0.1,
      dim: ['begiaren-kanpoko-muskuluak', 'begi-niniaren-muskuluak', 'esklerotika'],
      names: [
        { id: 'begiaren-kanpoko-muskuluak', text: 'Begiaren kanpoko muskuluak', sub: 'esklerotikan; borondatezkoak (III, IV, VI)' },
        { id: 'begi-niniaren-muskuluak', text: 'Barneko muskuluak', sub: 'niniaren zabaltzailea eta esfinterra: autonomoak', from: 0.45 },
        { id: 'begi-ninia', text: 'Begi ninia', from: 0.6 },
      ],
      note: 'Begiak borondatez mugitzeko muskuluak kanpokoak dira, esklerotikan txertatuak. Barneko muskuluak autonomoak dira (sinpatikoa eta parasinpatikoa): begi niniaren zabaltzailea eta esfinterra, biak neuroektodermotik',
    },
    {
      to: { ext: 0 },
      run: [0.05, 0.4],
      cam: SIDE(4.6, [0, 0.62, 0.05], -84, 8),
      glide: 0.1,
      dim: ['erretina-itsua', 'ikusmen-erretina'],
      names: [
        { id: 'erretina-itsua', text: 'Erretina itsua', sub: 'aurreko 1/5 · foto-hartzailerik gabe' },
        { id: 'ikusmen-erretina', text: 'Ikusmen erretina', sub: 'atzeko 4/5: funtzionala', from: 0.4 },
      ],
      note: 'Aurreko bostenean ez dago foto-hartzailerik. Ikusmen erretina atzeko lau bostenetan dago, kono, bastoi eta zelula ganglionarrekin',
    },
  ],
};
export const Ciliary24 = poseStage24(specCil, globe);

// ———————————————————————— 3.3 Esklerotika ————————————————————————

export const S_SCL = [0, 0.33, 0.66] as const;
const specScl: StageSpec<GlobePose, GlobeOpts> = {
  S: S_SCL,
  pose: { ...GLOBE0 },
  opts: {},
  site: SITE24.globe,
  arrive: 'Kanpoko geruza: esklerotika eta kornea',
  caption: CAP,
  key: KEY_LAYERS,
  steps: [
    {
      cam: WHOLE(0.4),
      glide: 0.1,
      dim: ['esklerotika'],
      names: [{ id: 'esklerotika', text: 'Esklerotika', sub: 'gogorrena: babesa (exoeskeletoa); begiaren atal zuria' }],
      note: 'Esklerotika begiaren geruzarik gogorrena da: begiaren exoeskeletoa, babesa. Begiaren atal zuria da, begi osoaren inguruan (atzekaldetik ere)',
    },
    {
      to: { light: 1, flow: 6 },
      run: [0.1, 0.9],
      cam: SIDE(4.2, [0, 0.45, 0.6], -78, 8),
      glide: 0.08,
      dim: ['kornea', 'esklerotika', 'argi-izpiak'],
      names: [{ id: 'kornea', text: 'Kornea', sub: 'esklerotikaren atal gardena' }],
      note: 'Aurrealdean argia pasatzeko gardena izan behar du: aurreko atalari kornea deitzen zaio. Hasieran geruza opakoa da eta gero finduz doa',
      plainNote: 'Aurrealdean argia pasatzeko gardena izan behar du: aurreko atalari kornea deitzen zaio',
    },
    {
      to: { light: 0 },
      run: [0, 0.3],
      cam: SIDE(3.4, [0, 0.4, 0.95], -74, 8),
      glide: 0.08,
      dim: ['kornea'],
      names: [{ id: 'kornea', text: 'Kornea', sub: 'odol hodirik gabe' }],
      note: 'Kornea osasuntsuak ez du odol hodirik. Transplanteetan errefusa gerta daiteke',
    },
  ],
};
export const Sclera24 = poseStage24(specScl, globe);

// ———————————————————————— 3.3.1 Arteria ————————————————————————

export const S_HYAL = [0, 0.2, 0.4, 0.6, 0.8] as const;
const specHyal: StageSpec<GlobePose, GlobeOpts> = {
  S: S_HYAL,
  pose: { ...GLOBE0, hyal: 1, central: 0 },
  opts: {},
  site: SITE24.globe,
  arrive: 'Begiaren barnean: arteria hialoidea eta gorputz beirakara',
  caption: CAP,
  key: [
    { color: C24.artery, text: 'arteria hialoidea' },
    { color: C24.vitreous, text: 'gorputz beirakara' },
    { color: C24.retina, text: 'erretina neurosentsoriala' },
    { color: C24.pigment, text: 'pigmentu epitelioa' },
    { color: C24.choroid, text: 'koroidea' },
  ],
  steps: [
    {
      cam: WHOLE(0.6),
      glide: 0.1,
      dim: ['arteria-hialoidea', 'kristalinoa'],
      names: [{ id: 'arteria-hialoidea', text: 'Arteria hialoidea', sub: 'hasieran, kristalinoa odoleztatzeko' }],
      note: 'Hasieran kristalinoa odoleztatzeko arteria hialoidea genuen',
    },
    {
      to: { hyal: 0 },
      run: [0.1, 0.65],
      cam: WHOLE(0.6),
      glide: 0.06,
      dim: ['hodi-hialoidea', 'gorputz-beirakara', 'arteria-hialoidea'],
      names: [
        { id: 'hodi-hialoidea', text: 'Hodi hialoidea', sub: 'arteriak utzitako marka', from: 0.55 },
        { id: 'gorputz-beirakara', text: 'Gorputz beirakara', sub: 'kristalinoaren eta erretinaren artean', from: 0.7 },
      ],
      note: 'Arteria hialoidea desagertu egiten da; gai gelatinakaran haren marka gelditzen da, hodi hialoidea, kristalinoaren eta erretinaren arteko gorputz beirakarean',
    },
    {
      to: { central: 1 },
      run: [0.1, 0.5],
      cam: SIDE(5.4, [0, 0.1, -0.9], -96, 8),
      glide: 0.1,
      dim: ['erretinaren-erdiko-arteria', 'erretinaren-erdiko-zaina', 'nerbio-optikoa', 'hodi-hialoidea'],
      names: [
        { id: 'erretinaren-erdiko-arteria', text: 'Erretinaren erdiko arteria', sub: 'nerbioaren barnetik; erretinaren gainetik adarkatzen' },
        { id: 'erretinaren-erdiko-zaina', text: 'Erretinaren erdiko zaina', from: 0.35 },
        { id: 'nerbio-optikoa', text: 'Ikusmen nerbioa', from: 0.5 },
      ],
      note: 'Arteria hialoideak begia erditik zeharkatzen zuen; erretinaren erdiko hodiek, berriz, ez: nerbioaren barnetik sartu eta erretinaren gainetik zabaltzen dira, adarrak emanez',
    },
    {
      cam: BACK,
      glide: 0.1,
      dim: ['gorputz-beirakara', 'erretina', 'koroidea'],
      names: [
        { id: 'gorputz-beirakara', text: 'Humore beirakara', sub: 'gai gelatinotsua' },
        { id: 'erretina', text: 'Erretina neurosentsoriala', sub: 'pigmentu epitelioaren ondoan', from: 0.4 },
      ],
      note: 'Humore beirakarak erretinari eusten laguntzen du. Pigmentu epitelioa erretina neurosentsorialaren eta koroidearen artean dago',
    },
    {
      to: { detach: 1 },
      run: [0.1, 0.6],
      cam: BACK,
      glide: 0.06,
      dim: ['erretinaren-desprendimendua', 'koroidea', 'erretina'],
      names: [{ id: 'erretinaren-desprendimendua', text: 'Erretinaren desprendimendua', sub: 'pigmentu epiteliotik askatuta', from: 0.45 }],
      note: 'Erretina neurosentsoriala pigmentu epiteliotik askatzen da. Pigmentu epitelioa koroidearen ondoan geratzen da. Foto-hartzaileei oxigeno eta mantenugai gutxiago irits dakizkieke',
    },
  ],
};
export const Hyaloid24 = poseStage24(specHyal, globe);

// ———————————————————————— 3.3.2 Kornearen eraketa ————————————————————————

export const S_CORNEA = [0, 0.25, 0.5, 0.75] as const;
const specCornea: StageSpec<GlobePose, GlobeOpts> = {
  S: S_CORNEA,
  pose: { ...GLOBE0, antC: 0, pm: 1, hyal: 0, central: 1 },
  opts: {},
  site: SITE24.globe,
  arrive: 'Garapenera itzuli: kornearen eta kristalinoaren artean, mesenkima',
  caption: CAP,
  key: [
    { color: C24.cornea, text: 'kornea' },
    { color: '#e6d3c6', text: 'mesenkima (kristalinoaren aurrean)' },
    { color: C24.ant, text: 'aurreko ganbara' },
    { color: C24.lens, text: 'kristalinoa' },
  ],
  steps: [
    {
      to: { antC: 0.25 },
      run: [0.2, 0.9],
      cam: FRONT,
      glide: 0.1,
      dim: ['mesenkima', 'kornea', 'aurreko-ganbara'],
      names: [
        { id: 'mesenkima', text: 'Kristalinoaren aurreko mesenkima', sub: 'gardentzen hasten da' },
        { id: 'aurreko-ganbara', text: 'Aurreko ganbararen hasikina', sub: 'bakuolizazioa (apoptosia)', from: 0.5 },
      ],
      note: 'Kornea ez ezik, kristalinoaren aurreko mesenkima ere gardentzen hasten da: zulatu eta bakuolizazio prozesu bat hasten da (zelulak hiltzen dira, apoptosia), eta hutsune txiki bat agertzen da: aurreko ganbararen hasikina',
    },
    {
      to: { antC: 1 },
      run: [0.05, 0.75],
      cam: FRONT,
      glide: 0.06,
      dim: ['aurreko-ganbara', 'kornea', 'kristalinoa'],
      names: [{ id: 'aurreko-ganbara', text: 'Aurreko ganbara', sub: 'kornearen eta kristalinoaren artean' }],
      note: 'Barrunbea handituz doa, eta azkenean aurreko ganbara osatzen da kornearen eta kristalinoaren artean. Kornea osasuntsuak ez du odol hodirik',
    },
    {
      cam: SIDE(2.6, [0, 0.2, 0.84], -76, 8),
      glide: 0.08,
      dim: ['begi-niniaren-mintza', 'kristalinoa'],
      names: [{ id: 'begi-niniaren-mintza', text: 'Begi niniaren mintza', sub: 'kristalinoaren aurrean' }],
      note: 'Garapen fase honetan, oraindik kristalinoaren aurrean begi niniaren mintz bat dago',
    },
    {
      to: { pm: 0, light: 1, flow: 6 },
      run: [0.1, 0.8],
      cam: SIDE(3.8, [0, 0.3, 0.72], -78, 8),
      glide: 0.08,
      dim: ['kornea', 'aurreko-ganbara', 'kristalinoa', 'begi-niniaren-mintza', 'begi-ninia', 'argi-izpiak'],
      names: [
        { id: 'begi-ninia', text: 'Mintza endekatu: zuloa', from: 0.3 },
        { id: 'argi-izpiak', text: 'Argiaren bidea libre', sub: 'kornea, aurreko ganbara, kristalinoa: gardenak', from: 0.55 },
      ],
      note: 'Mintza denborarekin endekatzen da: kornea eta kristalinoaren artean zulo bat geratzen da. Kristalinoa gardena bihurtzen da eta, egitura guztiak gardenak direnez, argiaren bidea libre geratzen da',
    },
  ],
};
export const Cornea24 = poseStage24(specCornea, globe);

// ———————————————————————— 4. Ganbarak ————————————————————————

export const S_CHAMB = [0, 0.2, 0.4, 0.6, 0.8] as const;
const specChamb: StageSpec<GlobePose, GlobeOpts> = {
  S: S_CHAMB,
  over: (t, at, p) => t >= S_CHAMB[1] ? chamberFlow(at, p) : null,
  pose: { ...GLOBE0, central: 1 },
  opts: { drainage: true },
  site: SITE24.globe,
  arrive: 'Begiaren ganbarak: aurrekoa, atzekoa eta gorputz beirakara',
  caption: CAP,
  key: KEY_CHAMBERS,
  steps: [
    {
      cam: SIDE(4.6, [0, 0.4, 0.3], -80, 8),
      glide: 0.1,
      dim: ['aurreko-ganbara', 'atzeko-ganbara', 'gorputz-beirakara'],
      names: [
        { id: 'aurreko-ganbara', text: 'Aurreko ganbara', sub: 'kornea, irisa eta kristalinoaren artean' },
        { id: 'atzeko-ganbara', text: 'Atzeko ganbara', sub: 'irisaren azpian, kristalinoaren inguruan', from: 0.3 },
        { id: 'gorputz-beirakara', text: 'Gorputz beirakararen ganbara', sub: 'gelatinakara; atzeko alde osoa', from: 0.6 },
      ],
      note: 'Begiak hiru ganbara ditu: aurrekoa (berdea), atzekoa (horia) eta gorputz beirakararena (gelatinakara, atzeko alde osoa betetzen du)',
    },
    {
      to: { aqueous: 1, flow: 8 },
      run: [0.05, 0.95],
      cam: CHAMBER_CAM,
      fit: false,
      glide: 0.08,
      dim: ['humore-urtsua', 'gorputz-ziliarra', 'atzeko-ganbara', 'aurreko-ganbara', 'begi-ninia'],
      names: [
        { id: 'gorputz-ziliarra', text: 'Gorputz ziliarra', sub: 'ekoizten du' },
        { id: 'humore-urtsua', text: 'Humore urtsua', sub: 'atzekotik aurreko ganbarara, begi ninia zeharkatuz', from: 0.35 },
      ],
      note: 'Aurreko eta atzeko ganbarak humore urtsuz beteta daude: etengabe ekoizten eta xurgatzen da. Gorputz ziliarretik atzeko ganbarara, eta begi ninia zeharkatuz aurreko ganbarara',
    },
    {
      to: { flow: 16 },
      run: [0, 1],
      cam: CHAMBER_CAM,
      fit: false,
      glide: 0.08,
      dim: ['schlemm-hodia', 'humore-urtsua', 'kornea'],
      names: [{ id: 'schlemm-hodia', text: 'Schlemm hodia', sub: 'kornearen oinaldean: zain sistemara' }],
      note: 'Kornearen oinaldeko egitura batetik zain sistemara xurgatzen da humore urtsua, oreka mantentzeko: Schlemm hodian',
    },
    {
      to: { press: 1, flow: 24 },
      run: [0.1, 0.9],
      cam: SIDE(4.8, [0, 0.55, -0.15], -86, 8),
      glide: 0.1,
      dim: ['zelula-ganglionarrak', 'erretina', 'gorputz-beirakara', 'humore-urtsua', 'schlemm-hodia'],
      names: [
        { id: 'schlemm-hodia', text: 'Xurgapen txikiagoa', from: 0.18 },
        { id: 'gorputz-beirakara', text: 'Begi barneko presioa igo', from: 0.3 },
        { id: 'zelula-ganglionarrak', text: 'Zelula ganglionarrak', sub: 'eremu kaltetua', from: 0.45 },
      ],
      note: 'Eredu honetan, humore urtsu gutxiago irteten da eta presioa igotzen da. Erretinako zelula ganglionarrak kaltetu daitezke.',
    },
    {
      to: { relief: 1, flow: 32 },
      run: [0.08, 0.88],
      cam: SIDE(4.8, [0, 0.55, -0.15], -86, 8),
      glide: 0.04,
      dim: ['zelula-ganglionarrak', 'schlemm-hodia', 'humore-urtsua'],
      names: [
        { id: 'schlemm-hodia', text: 'Xurgapena hobetu', sub: 'presioa jaitsi daiteke', from: 0.35 },
        { id: 'zelula-ganglionarrak', text: 'Kalteak bere horretan dirau' },
      ],
      note: 'Drainatzea hobetzean, presioa jaitsi daiteke. Galdutako ikusmena ez da itzultzen.',
    },
  ],
};
export const Chambers24 = poseStage24(specChamb, globe);

// ———————————————————————— 5. Betazalak ————————————————————————

export const S_LIDS = [0, 0.25, 0.5, 0.75] as const;
const specLids: StageSpec<GlobePose, GlobeOpts> = {
  S: S_LIDS,
  pose: { ...GLOBE0, lids: 0, central: 1 },
  opts: {},
  site: SITE24.globe,
  arrive: 'Kornearen aurrekaldean, larruazalean: betazalak',
  caption: CAP,
  key: [
    { color: C24.skin, text: 'larruazala (azaleko ektodermoa): betazalak' },
    { color: C24.cornea, text: 'kornea' },
    { color: C24.pigment, text: 'pigmentu geruza' },
  ],
  steps: [
    {
      to: { lids: 1 },
      run: [0.1, 0.85],
      cam: SIDE(4.4, [0, 0.1, 0.9], -78, 6),
      glide: 0.1,
      dim: ['betazala', 'kornea'],
      names: [{ id: 'betazala', text: 'Betazalak', sub: 'bi tolespen: goian eta behean', from: 0.3 }],
      note: 'Betazalak kornearen aurrekaldean eratzen dira, larruazalean: bi tolespen hazten dira, bat goikaldean eta bestea behealdean',
      plainNote: 'Betazalak kornearen aurrekaldean eratzen dira, larruazalean: bi tolespen hazten dira, bat goikaldean eta bestea behealdean',
    },
    {
      to: { lids: 2 },
      run: [0.1, 0.8],
      cam: SIDE(4.4, [0, 0.1, 0.9], -78, 6),
      glide: 0.04,
      dim: ['betazala'],
      names: [{ id: 'betazala', text: 'Betazalak batuta', sub: '10. astea', from: 0.5 }],
      note: 'Betazalak luzatuz doaz, eta garapenaren 10. astean batuta daude',
    },
    {
      to: { lids: 3 },
      run: [0.1, 0.8],
      cam: SIDE(4.4, [0, 0.1, 0.9], -78, 6),
      glide: 0.04,
      dim: ['betazala'],
      names: [{ id: 'betazala', text: 'Betazalak irekita', sub: '26. astea: begiak zabalik', from: 0.5 }],
      note: 'Garapenaren 26. astean berriro irekitzen dira; hortik aurrera umekiak begiak zabalik izango ditu',
    },
    {
      to: { light: 1, flow: 6 },
      run: [0.1, 0.9],
      cam: BACK,
      glide: 0.1,
      dim: ['pigmentu-geruza', 'argi-izpiak', 'erretina'],
      names: [
        { id: 'pigmentu-geruza', text: 'Pigmentodun epitelioa', sub: 'soberako argia xurgatzen du' },
        { id: 'erretina', text: 'Erretina', from: 0.3 },
      ],
      note: 'Pigmentodun epitelioaren melaninak soberako argia xurgatzen du. Albinismoa duten pertsonek melanina gutxi dute edo ez dute batere. Argia gogaikarria izan dakieke (fotofobia)',
    },
  ],
};
export const Lids24 = poseStage24(specLids, globe);
