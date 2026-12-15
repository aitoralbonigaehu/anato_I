'use client';

import { orbit, poseStage, type StageSpec } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import { link, type Site } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { pleuraTrace } from './PleuraTrace';
import { Balloon } from './Thorax';
import { PLEURA } from './timing';
import { TC, TR0, trunkModel, type TrunkOpts, type TrunkPose } from './trunk-model';

/**
 * Topic 7's body cavities in one 3D trunk (notes 2 and 2.2). First opened at the front: the septum transversum grows
 * back from the front wall and leaves two rooms, one over the other, joined by two passages behind it. Then the same
 * trunk is cut across the thorax and looked into from above: the lungs grow into the upper room, the membranes fold in
 * from its sides and divide it in three, and what is left between the two lungs is the mediastinum.
 */

const SITE7: Site = { key: 'trunk7', place: link('trunk', 1, [0, 0, 0], [0, 0, 0]) };
export const cam7 = (yaw: number, elev: number, dist: number, target: V3 = [0, 0, 0]) => orbit(yaw, elev, dist, target, [0, 0]);

type Spec = StageSpec<TrunkPose, TrunkOpts>;
const cam = cam7;
/** Every 3D stage of the trunk shares one continuity: from one to the next the camera goes round the same body, and the pose runs on. */
export const CONT7 = 'enborra-7';
export const COMMON7 = { right: [236, 540] as [number, number], look: LOOK_V2, fit: false as const, strictAnchors: true, site: SITE7 };

const COMMON = COMMON7;

export const KEY7T = {
  coelom: { color: TC.coelom, text: 'zeloma' },
  hperi: { color: TC.hperi, text: 'hasierako perikardioa' },
  perito: { color: TC.perito, text: 'peritoneoa' },
  septum: { color: TC.septum, text: 'septuma' },
  canal: { color: TC.canal, text: 'erretenak' },
  pleura: { color: TC.pleura, text: 'pleura' },
  peri: { color: TC.hperi, text: 'perikardioa' },
};

const KEY = KEY7T;

// ———————————————————————————— septum-transversum ————————————————————————————

export const S_SEPT = [0, 0.14, 0.3, 0.58, 0.78] as const;

const SEPTUM: Spec = {
  ...COMMON,
  S: S_SEPT,
  pose: { ...TR0, sept: 0, two: 0 },
  opts: {},
  caption: 'Enborra 3Dn, aurretik irekita: zelomaren bi atalak eta septuma',
  keyTitle: 'Barrunbeak',
  key: [KEY.hperi, KEY.perito, KEY.septum],
  steps: [
    {
      cam: cam(-22, 14, 5.5, [0, 0.06, 0]),
      key: [KEY.coelom],
      names: [{ id: 'enbrioi-barruko-zeloma', sub: 'barrunbe bakarra' }, { id: 'bihotza', sub: 'goian', from: 0.3 }, { id: 'aurreko-hestea', sub: 'atzean', from: 0.5 }, { id: 'erdiko-hestea', sub: 'behean', from: 0.6 }],
      note: 'Abiapuntua: barrunbe bakarra, toraxetik abdomenera',
    },
    {
      to: { sept: 1 },
      run: [0.1, 0.75],
      cam: cam(-20, 24, 5.5, [0, 0.06, 0]),
      key: [KEY.coelom, KEY.septum],
      names: [{ id: 'septum-transversum', sub: 'aurreko paretatik atzerantz' }, { id: 'bihotza', small: true }],
      note: '4. astea: trenkada horizontal bat, aurreko paretatik atzerantz',
    },
    {
      to: { sept: 1, two: 1 },
      run: [0.03, 0.2],
      cam: cam(-20, 15, 5.5, [0, 0.06, 0]),
      names: [
        { id: 'hasierako-perikardio-barrunbea', sub: 'septumaren gainean' },
        { id: 'bihotza', small: true, from: 0.15 },
        { id: 'peritoneo-barrunbea', sub: 'septumaren azpian', from: 0.4 },
        { id: 'erdiko-hestea', small: true, from: 0.5 },
        { id: 'mesenterio-dortsala', small: true, from: 0.55 },
        { id: 'septum-transversum', small: true },
      ],
      note: 'Goian, bihotza dagoen barrunbea; behean, hestea dagoena',
    },
    {
      to: { sept: 1, two: 1, heart: 0 },
      run: [0.02, 0.3],
      cam: cam(-16, 44, 5.4, [0, 0.32, 0]),
      names: [
        { id: 'septum-transversum', sub: 'aurrean eta alboetan paretan finkatuta' },
        { id: 'hestegorri-inguruko-mesenkima', sub: 'atzean hemen finkatuta', from: 0.35 },
        { id: 'aurreko-hestea', small: true, from: 0.4 },
      ],
      note: 'Goitik, bihotza kenduta: aurrean eta alboetan paretari lotuta; atzean, mesenkimari',
    },
    {
      to: { sept: 1, two: 1, heart: 0, canal: 1 },
      run: [0.15, 0.45],
      cam: cam(18, 38, 5.5, [0, 0.26, 0]),
      key: [KEY.hperi, KEY.perito, KEY.septum, KEY.canal],
      names: [
        { id: 'erreten-perikardioperitonealak', sub: 'bi barrunbeak komunikatzen dituzte', from: 0.2 },
        { id: 'septum-transversum', small: true },
        { id: 'hestegorri-inguruko-mesenkima', small: true },
        { id: 'hasierako-perikardio-barrunbea', small: true, from: 0.5 },
        { id: 'peritoneo-barrunbea', small: true, from: 0.5 },
      ],
      note: 'Septuma ez da atzeko paretaraino iristen: mesenkimaren bi aldeetan bi pasabide',
    },
  ],
};

export const Septum3D = poseStage<TrunkPose, TrunkOpts>(SEPTUM, (p, o) => trunkModel(p, o), false, CONT7);

// ———————————————————————————— pleura-perikardioa ————————————————————————————

/** Step starts: the stage's old ones over [0, PLEURA.at], then the mediastinum. */
export const S_PLEURA = PLEURA.steps;
const CUT = { tb: 0.46, tf: 0.46, bb: -0.25, bf: -0.25, cut: 0.46, glass: 0, heart: 1, bud: 1 };
const above = (yaw = 0, elev = 62, dist = 4.05, target: V3 = [0, 0.34, -0.04]) => cam(yaw, elev, dist, target);
const GROWN = { ...CUT, g1: 1, m: 1, p: 1, fused: 1 };
const FULL = { ...GROWN, g2: 1, d: 1 };

const THORAX: Spec = {
  ...COMMON,
  // The fist-and-balloon comparison takes the lower left corner.
  left: [120, 391],
  look: {...LOOK_V2,ao:.51,aoReach:.026,refineStill:true},
  S: S_PLEURA,
  pose: { ...TR0, heart: 0 },
  opts: {},
  caption: 'Toraxa 3Dn, zeharka moztuta eta goitik ikusita (dortsala goian)',
  keyTitle: 'Barrunbeak',
  key: [KEY.hperi],
  over: (t,at,p,pts) => <>
    {pleuraTrace(t,at,p,pts)}
    <g transform="translate(0 -20)">
      <Balloon t={t / PLEURA.at} a={0.745} b={0.84} panel />
      <Balloon t={t / PLEURA.at} a={0.84} b={0.93} heart panel />
    </g>
  </>,
  steps: [
    {
      to: { glass: 1, heart: 0, bud: 1 },
      run: [0.1, 0.8],
      cam: cam(38, 12, 3, [0, 0.66, 0]),
      caption: 'Enborra 3Dn, aurretik irekita (bihotza kenduta): arnas hastapena',
      names: [
        { id: 'aurreko-hestea' },
        { id: 'arnas-hastapena', sub: 'aurreko paretatik', from: 0.2 },
        { id: 'hodi-laringotrakeala', sub: 'hurbileko atala', from: 0.45 },
        { id: 'birika-hastapenak', sub: 'erpinetik bi', from: 0.65 },
      ],
      note: 'Aurreko hestearen aurreko paretatik: ebaginazio endodermikoa, luzatu eta bitan banatzen dena',
    },
    {
      to: CUT,
      run: [0.05, 0.6],
      cam: above(),
      glide: 0.06,
      names: [{ id: 'hasierako-perikardio-barrunbea', sub: 'hemendik hiru barrunbe', from: 0.45 }, { id: 'bihotza', sub: 'moztuta', from: 0.55 }, { id: 'hestegorria', small: true, from: 0.6 }],
      note: 'Enborra zeharka moztu dugu: barrunbe bakarra, bihotza aurrean eta hestegorria atzean',
    },
    {
      to: { ...CUT, g1: 1 },
      run: [0.06, 0.85],
      cam: above(-14, 54, 3.65, [0, 0.38, -0.06]),
      names: [{ id: 'birika-hastapenak', sub: 'alborantz, behera eta aurrera' }, { id: 'errai-orria', sub: 'birikak aurretik bultzatuta', from: 0.3 }, { id: 'hasierako-perikardio-barrunbea', small: true }, { id: 'hestegorria', small: true }],
      note: 'Birikak ez du orria zulatzen: aurretik bultzatu eta harekin estaltzen da',
    },
    {
      to: { ...CUT, g1: 1, m: 1, p: 0.14 },
      run: [0.05, 0.5],
      cam: above(5, 65, 4.42, [0, 0.38, -0.04]),
      names: [
        { id: 'mintz-pleuroperikardikoak', sub: 'alboko paretatik' },
        { id: 'nerbio-frenikoa', from: 0.4 },
        { id: 'bena-kardinal-komuna', from: 0.5 },
        { id: 'birika-hastapenak', small: true },
        { id: 'bihotza', small: true },
      ],
      note: '4. astea: pareta barrurantz tolesten da; erdian paretaren mesenkima, inguruan paretako orriaren bi geruza',
    },
    {
      to: GROWN,
      run: [0.05, 0.6],
      cam: above(0, 68, 4.34),
      key: [KEY.peri, KEY.pleura],
      names: [
        { id: 'mintz-pleuroperikardikoak', sub: 'elkarrekin fusionatuta' },
        { id: 'hestegorri-inguruko-mesenkima', sub: 'harekin ere bai', from: 0.35 },
        { id: 'pleura-barrunbea', sub: 'atze-alboetan', from: 0.6 },
        { id: 'perikardio-barrunbea', sub: 'aurrean, erdian', from: 0.7 },
        { id: 'bihotza', small: true },
      ],
      note: '5. astea: mintzak erdian elkartzen dira; barrunbe bakarra hiru bihurtzen da',
    },
    {
      to: FULL,
      run: [0.05, 0.8],
      cam: above(0, 68, 4.32),
      key: [KEY.peri, KEY.pleura],
      names: [{ id: 'birikak', sub: 'alboko espazio guztia' }, { id: 'mintz-pleuroperikardikoak', sub: 'oinaldeak aurrerantz', from: 0.3 }, { id: 'nerbio-frenikoa', small: true }, { id: 'perikardio-barrunbea', small: true }, { id: 'bihotza', small: true }],
      note: 'Birikak hazi ahala, mintzen oinaldeak alboko paretatik aurre erdikaldera doaz',
    },
    {
      to: { ...FULL, pl: 1 },
      run: [0, 0.15],
      cam: above(-16, 58, 3.9, [0, 0.36, -0.02]),
      key: [KEY.peri, KEY.pleura],
      names: [{ id: 'errai-pleura', sub: 'birikaren gainean' }, { id: 'paretako-pleura', sub: 'barrunbearen pareta', from: 0.2 }, { id: 'pleura-barrunbea', sub: 'bien artean', from: 0.4 }, { id: 'perikardio-barrunbea', small: true, from: 0.6 }, { id: 'birikak', small: true }],
      note: 'Pleura barrunbea bi orrien artean dago; birika ez dago barrunbearen barruan',
    },
    {
      to: { ...FULL, pl: 1, pc: 1 },
      run: [0, 0.2],
      cam: above(10, 56, 3.7, [0, 0.38, 0.02]),
      key: [KEY.peri, KEY.pleura],
      names: [{ id: 'errai-perikardioa', sub: 'bihotzaren gainean' }, { id: 'paretako-perikardioa', sub: 'barrunbearen pareta', from: 0.3 }, { id: 'perikardio-barrunbea', sub: 'bien artean', from: 0.5 }, { id: 'bihotza', small: true }],
      note: 'Bihotzean gauza bera: errai orria erreflejatu eta paretakoarekin jarraitzen du',
    },
    {
      to: { ...FULL, pl: 1, pc: 1, virt: 1 },
      run: [0.1, 0.8],
      cam: above(0, 64, 3.95),
      key: [KEY.peri, KEY.pleura],
      names: [{ id: 'pleura-barrunbea', sub: 'espazio birtuala' }, { id: 'perikardio-barrunbea', sub: 'espazio birtuala', from: 0.2 }, { id: 'birikak', small: true }, { id: 'bihotza', small: true }],
      note: 'Espazio birtualak: orriak elkarren ondoan, tartean espaziorik gabe',
    },
    {
      to: { ...FULL, pl: 1, pc: 1, virt: 1, med: 1 },
      run: [0.02, 0.25],
      cam: above(0, 66, 3.95, [0, 0.36, -0.02]),
      keyTitle: 'Mediastinoa',
      key: [{ color: '#ffe066', text: 'aurrekoa' }, { color: '#a6e85c', text: 'bitartekoa' }, { color: '#36b37e', text: 'atzekoa' }],
      names: [
        { id: 'mediastinoa', key: 'med-a', p: 'med-a', text: 'Aurreko mediastinoa', sub: 'oso estua', from: 0.1 },
        { id: 'mediastinoa', key: 'med-m', p: 'med-m', text: 'Bitarteko mediastinoa', sub: 'perikardio barrunbea', from: 0.25 },
        { id: 'mediastinoa', key: 'med-p', p: 'med-p', text: 'Atzeko mediastinoa', from: 0.4 },
        { id: 'aorta', small: true, from: 0.5 },
        { id: 'hestegorria', small: true, from: 0.55 },
        { id: 'nerbio-bagoa', small: true, from: 0.6 },
        { id: 'toraxeko-linfa-enborrak', small: true, from: 0.65 },
        { id: 'birikak', small: true },
      ],
      note: 'Bi pleura barrunbeen arteko gunea: hiru atal',
    },
  ],
};

export const Thorax3D = poseStage<TrunkPose, TrunkOpts>(THORAX, (p, o) => trunkModel(p, o), false, CONT7);
