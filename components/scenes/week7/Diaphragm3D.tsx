'use client';

import { MotionPath } from '@/components/kit/three/MotionPath';
import { poseStage, type StageSpec } from '@/components/scenes/week14/common';
import { COMMON7, CONT7, KEY7T, cam7 } from './Trunk3D';
import { DC, DI0, diaphragmModel, type DiaPose } from './diaphragm-model';
import { FATE, SUMMARY } from './timing';
import { TC, type TrunkOpts } from './trunk-model';

/**
 * The diaphragm in 3D, on the same trunk as the septum and the thorax (notes 3 and 3.1). Looked at from above: the two
 * canals are still open behind the septum; the pleuroperitoneal membranes come in from the wall and close them; the four
 * components, each in its colour, rise together into the dome and become the adult's parts. Then the trunk's wall is
 * taken away and the same dome is seen from below and in front, as the notes' plate shows it: the tendon, the three
 * muscular parts on the sternum, the ribs and the lumbar vertebrae, and what passes through.
 */

type Spec = StageSpec<DiaPose, TrunkOpts>;

const KEY = {
  septum: KEY7T.septum,
  mem: { color: DC.mem, text: 'mintzak' },
  mes: { color: TC.mes, text: 'mesenkima' },
  rim: { color: DC.rim, text: 'gorputz pareta' },
  tendon: { color: DC.tendon, text: 'tendoia' },
};

// ———————————————————————————— diafragma-eraketa ————————————————————————————

export const S_MAKE = [0, 0.1204, 0.258, 0.3956, 0.5332, 0.6364, 0.7568, FATE.at] as const;
const OPEN = { heart: 0, canal: 1 };
const CLOSED = { heart: 0, canal: 0, tb: 0.6, mem: 1, p: 1, fused: 1 };
const BUILT = { ...CLOSED, low: 1, asm: 1 };
const FIRST = { cam: cam7(-16, 44, 5.4, [0, 0.32, 0]), names: [{ id: 'septum-transversum', sub: 'diafragmaren lehen osagaia' }, { id: 'hestegorri-inguruko-mesenkima', small: true }, { id: 'aurreko-hestea', small: true }] };

const MAKE: Spec = {
  ...COMMON7,
  S: S_MAKE,
  over: (t, at, p, pts) => t >= S_MAKE[5] && t < S_MAKE[6] && p.mem > 0.01
    ? ['memR', 'memL'].map(side => <MotionPath key={side} at={at}
        points={[pts[side + '-wall'], pts[side + '-tip']]} color="#ffecab" />)
    : null,
  pose: { ...DI0 },
  opts: {},
  caption: 'Enborra 3Dn, aurretik irekita eta goitik ikusita (dortsala goian)',
  keyTitle: 'Osagaiak',
  key: [KEY.septum, KEY.mes],
  steps: [
    { ...FIRST, note: 'Septum transversuma: diafragmaren lehen osagaia' },
    { ...FIRST },
    { ...FIRST },
    { ...FIRST },
    {
      to: OPEN,
      run: [0.05, 0.4],
      cam: cam7(-8, 56, 4.9, [0, 0.2, 0.02]),
      keyTitle: 'Barrunbeak',
      key: [KEY7T.hperi, KEY7T.perito, KEY7T.septum, KEY7T.canal],
      names: [
        { id: 'erreten-perikardioperitonealak', sub: 'oraindik irekita', from: 0.15 },
        { id: 'hasierako-perikardio-barrunbea', sub: 'goian', from: 0.35 },
        { id: 'peritoneo-barrunbea', sub: 'behean', from: 0.45 },
        { id: 'septum-transversum', small: true },
        { id: 'hestegorri-inguruko-mesenkima', small: true },
      ],
      note: '4. astea: goiko eta beheko barrunbeak atzetik komunikatuta daude',
    },
    {
      to: CLOSED,
      run: [0.04, 0.72],
      cam: cam7(-8, 56, 4.9, [0, 0.2, 0.02]),
      glide: 0.04,
      key: [KEY.mem, KEY.septum, KEY.mes],
      names: [
        { id: 'mintz-pleuroperitonealak', sub: 'atze-alboko paretetatik', from: 0.12 },
        { id: 'hestegorri-inguruko-mesenkima', sub: 'harekin fusionatzen dira', from: 0.4 },
        { id: 'septum-transversum', sub: 'eta haren atzeko ertzarekin', from: 0.5 },
        { id: 'pleura-barrunbea', sub: 'peritoneotik bereizita', from: 0.75 },
      ],
      note: '5. astean agertu, 7. astean fusionatu: bi erretenak itxita (ezkerrekoa handiagoa zen)',
    },
    {
      to: BUILT,
      run: [0.04, 0.9],
      cam: cam7(16, 58, 4.8, [0, 0.2, 0]),
      glide: 0.05,
      key: [KEY.septum, KEY.mem, KEY.mes, KEY.rim],
      names: [
        { id: 'septum-transversum', key: 'c1', sub: 'miozitoen jatorria' },
        { id: 'miozitoak', sub: 'septumetik mintzetara', from: 0.08 },
        { id: 'mintz-pleuroperitonealak', key: 'c2', sub: 'erretenen tokian', from: 0.12 },
        { id: 'hestegorri-inguruko-mesenkima', key: 'c3', sub: 'hestegorriaren inguruan', from: 0.16 },
        { id: 'gorputz-paretako-mesodermoa', sub: 'eraztun muskularra', from: 0.4 },
        { id: 'hestegorria', small: true, from: 0.2 },
        { id: 'beheko-kaba-zaina', small: true, from: 0.25 },
        { id: 'aorta', small: true, from: 0.3 },
      ],
      note: 'Lau osagaiak elkartuta, zorua kupula bihurtzen da',
    },
    {
      to: { ...BUILT, adult: 1 },
      run: [0.04, 0.5],
      cam: cam7(0, 74, 4.7, [0, 0.1, -0.1]),
      key: [KEY.tendon, KEY.septum, KEY.mem, KEY.mes, KEY.rim],
      names: [
        { id: 'zentro-tendinosoa', sub: 'septumetik', from: 0.2 },
        { id: 'gerriko-atala', sub: 'mesenkimatik', from: 0.35 },
        { id: 'diafragmaren-alde-periferikoa', sub: 'gorputz paretatik', from: 0.45 },
        { id: 'mintz-pleuroperitonealak', sub: 'atze-alboetan' },
        { id: 'septum-transversum', small: true },
        { id: 'hestegorria', small: true },
        { id: 'beheko-kaba-zaina', small: true },
        { id: 'aorta', small: true },
      ],
      note: 'Osagai bakoitzak bere tokia gordetzen du diafragma helduan',
    },
  ],
};

export const DiaphragmMade3D = poseStage<DiaPose, TrunkOpts>(MAKE, (p, o) => diaphragmModel(p, o), false, CONT7);

// ———————————————————————————— diafragma-heldua ————————————————————————————

export const S_ADULT = [0, 0.1493, 0.2987, 0.448, 0.5787, 0.728, SUMMARY.at] as const;
const GROWN = { ...BUILT, adult: 1 };
const ADULT = { ...GROWN, nat: 1, wall: 0, bones: 1, tb: 0.8, bb: -1.3 };
const CAVITIES = { ...ADULT, ribs: 0, cav: 1 };
const PARTS = [{ color: DC.pearl, text: 'tendoia' }, { color: DC.muscle, text: 'muskulua' }, { color: DC.bone, text: 'hezurra' }];
const ROOMS = [KEY7T.pleura, KEY7T.peri, KEY7T.perito];

const GROWNUP: Spec = {
  ...COMMON7,
  S: S_ADULT,
  pose: { ...DI0, ...GROWN },
  opts: {},
  caption: 'Diafragma heldua 3Dn, aurretik eta behetik (abdomeneko pareta eta organoak kenduta)',
  keyTitle: 'Diafragma',
  key: PARTS,
  steps: [
    {
      to: ADULT,
      run: [0.02, 0.5],
      cam: cam7(0, -42, 5.1, [0, 0.02, 0.06]),
      glide: 0.07,
      names: [
        { id: 'zentro-tendinosoa', sub: 'septumetik: tendoia', from: 0.3 },
        { id: 'zentro-tendinosoa', key: 'h1', p: 'hosto-e', text: 'Eskuineko hostoa', small: true, from: 0.5 },
        { id: 'zentro-tendinosoa', key: 'h2', p: 'hosto-m', text: 'Erdiko hostoa', small: true, from: 0.55 },
        { id: 'zentro-tendinosoa', key: 'h3', p: 'hosto-k', text: 'Ezkerreko hostoa', small: true, from: 0.6 },
      ],
      note: 'Kupula bera behetik: erdian tendoia (hiru hosto), inguruan muskulua',
    },
    {
      to: ADULT,
      cam: cam7(-18, -30, 5.1, [0, 0.06, 0.06]),
      names: [
        { id: 'bularrezur-atala', sub: 'bularrezurraren atzeko aurpegian' },
        { id: 'esternoia', small: true, text: 'Bularrezurra', from: 0.15 },
        { id: 'saihets-hezur-atala', sub: '7.–12. saihets-hezurretan', from: 0.3 },
        { id: 'saihetsak', small: true, text: 'Saihets-hezurrak', from: 0.4 },
        { id: 'zentro-tendinosoa', small: true },
      ],
      note: 'Izenak esaten du non lotzen den: bularrezurrean edo saihets-hezurretan',
    },
    {
      to: ADULT,
      cam: cam7(-14, -18, 3.9, [0, -0.34, 0]),
      names: [
        { id: 'gerriko-atala', sub: 'hestegorri inguruko mesenkimatik' },
        { id: 'diafragmaren-zutabeak', key: 'z1', text: 'Eskuineko zutabea', sub: 'L1–L3, luzeagoa', from: 0.2 },
        { id: 'diafragmaren-zutabeak', key: 'z2', p: 'zutabe-ezk', text: 'Ezkerreko zutabea', sub: 'L1–L2', from: 0.35 },
        { id: 'erdiko-lotailu-arkutua', sub: 'bi zutabeen artean', from: 0.55 },
        { id: 'ornoak', small: true, text: 'Gerri-ornoak' },
      ],
      marks: [{ p: 'n-T12', text: 'T12', dy: 4 }, { p: 'n-L1', text: 'L1', dy: 4 }, { p: 'n-L2', text: 'L2', dy: 4 }, { p: 'n-L3', text: 'L3', dy: 4 }],
      note: 'Gerriko atala: bi zutabe, gerri-ornoen aurre-alboko aurpegian lotuta',
    },
    {
      to: ADULT,
      cam: cam7(10, -34, 4.2, [0, -0.04, 0]),
      names: [
        { id: 'aortaren-hiatoa', sub: 'T12; lotailuaren atzetik' },
        { id: 'aorta', small: true },
        { id: 'beheko-kabaren-zuloa', sub: 'erdiko eta eskuineko hostoen artean', from: 0.3 },
        { id: 'beheko-kaba-zaina', small: true, from: 0.35 },
        { id: 'hestegorriaren-hiatoa', sub: 'gerriko atalean', from: 0.55 },
        { id: 'hestegorria', small: true, from: 0.6 },
      ],
      note: 'Aorta atzetik, beheko kaba tendoian, hestegorria muskuluan',
    },
    {
      to: { ...ADULT, left: 0, xcut: 0 },
      run: [0.05, 0.5],
      cam: cam7(78, 5, 4.9, [0, -0.12, 0.1]),
      caption: 'Diafragma heldua ezkerretik, erditik moztuta (aurrea ezkerrean)',
      names: [
        { id: 'bularrezur-atala', sub: 'aurrean, askoz gorago', from: 0.35 },
        { id: 'gerriko-atala', p: 'zutabe-esk', sub: 'atzean, askoz beherago', from: 0.5 },
        { id: 'diafragma', sub: 'kupula', p: 'diafragma-ebaki' },
        { id: 'esternoia', small: true, text: 'Bularrezurra' },
        { id: 'ornoak', small: true, text: 'Gerri-ornoak' },
        { id: 'zentro-tendinosoa', small: true, p: 'tendoi-ebaki' },
      ],
      note: 'Aurretik askoz gorago insertatzen da atzetik baino',
    },
    {
      to: { ...CAVITIES, left: 0, xcut: 1 },
      run: [0.04, 0.45],
      cam: cam7(66, 8, 6.2, [0, 0.06, 0]),
      caption: 'Barrunbeak 3Dn, beren moldeak diafragmaren gainean eta azpian',
      keyTitle: 'Barrunbeak',
      key: ROOMS,
      names: [
        { id: 'pleura-barrunbea', sub: 'bi, alboetan', from: 0.2 },
        { id: 'perikardio-barrunbea', sub: 'bat, erdian', from: 0.3 },
        { id: 'peritoneo-barrunbea', sub: 'ez du abdomen osoa betetzen', from: 0.5 },
        { id: 'giltzurruna', sub: 'haren atzean', small: true, from: 0.6 },
        { id: 'diafragma', small: true, p: 'diafragma-ertza' },
      ],
      note: 'Goian toraxa (bi pleura eta perikardioa); behean abdomena (peritoneoa)',
    },
    {
      to: { ...CAVITIES, left: 0, xcut: 1 },
      cam: cam7(36, 8, 6.2, [0, 0.06, 0]),
      caption: 'Barrunbeak 3Dn, beren moldeak diafragmaren gainean eta azpian',
      keyTitle: 'Barrunbeak',
      key: ROOMS,
      names: [{ id: 'pleura-barrunbea' }, { id: 'perikardio-barrunbea' }, { id: 'peritoneo-barrunbea' }, { id: 'diafragma', small: true, p: 'diafragma-ertza' }],
      note: 'Zeloma bakarretik lau barrunbe',
    },
  ],
};

export const DiaphragmAdult3D = poseStage<DiaPose, TrunkOpts>(GROWNUP, (p, o) => diaphragmModel(p, o), false, CONT7);
