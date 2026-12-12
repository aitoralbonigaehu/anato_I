'use client';

import type { V3 } from '@/lib/three-d/math';
import { MotionPath, travelled } from '@/components/kit/three/MotionPath';
import { HairCell } from './HairCell';
import { ss } from './kit';
import { auricleModel, AURICLE0, type AuricleOpts, type AuriclePose } from './auricle-model';
import { BLOCK23, FRONT23, RIGHT23, endPose, poseStage23, type StageSpec } from './common';
import { HEAR0, hearModel, TURN0, turnModel, type HearOpts, type HearPose, type TurnOpts, type TurnPose } from './cochlea-model';
import { OTIC0, OTIC_FETAL, oticModel, tympanicLayers, type OticOpts, type OticPose } from './otic-model';
import { SENSOR0, sensorModel, type SensorOpts, type SensorPose } from './sensor-model';
import { SITE23 } from './sites';
import { C23 } from './tones';

/**
 * Topic 21 (the ear, id 23), the stages on its other models: the placode in the embryo's section (otic-model), one
 * cochlear turn cut across and hearing on the cochlea unrolled (cochlea-model), the balance sensors opened
 * (sensor-model), the ossicles and the tympanic cavity back in the section, and the auricle (auricle-model).
 */

const otic = (p: OticPose, o: OticOpts) => oticModel(p, o);
const turn = (p: TurnPose, o: TurnOpts) => turnModel(p, o);
const hear = (p: HearPose, o: HearOpts) => hearModel(p, o);
const sensor = (p: SensorPose, o: SensorOpts) => sensorModel(p, o);
const auricle = (p: AuriclePose, o: AuricleOpts) => auricleModel(p, o);

/** The section from the cranial side and a little above; the right side (the one followed) on the viewer's left. */
const SEC = (dist: number, target: V3, yaw = 8, elev = 14) => BLOCK23(dist, target, yaw, elev);
/** A cut block from its cut face, a little from the right and above. */
const CUT = (dist: number, target: V3, yaw = 12, elev = 10) => FRONT23(dist, target, yaw, elev);

const CAP_OTIC = 'Enbrioiaren burua erronbentzefaloaren mailan zeharka moztuta, goitik (kranealetik) ikusita (3D eredua): dortsala goian, eskuinekoa zure ezkerrean';
const KEY_OTIC = [
  { color: C23.ecto, text: 'azaleko ektodermoa' },
  { color: C23.vesicle, text: 'entzumen plakoda, hobitxoa, xixkua' },
  { color: C23.tube, text: 'hodi neurala (erronbentzefaloa)' },
  { color: C23.crest, text: 'gandor neuraleko zelulak' },
  { color: C23.endo, text: 'endodermoa (faringea, 1. poltsa)' },
];
const KEY_MIDDLE = [
  { color: C23.archI, text: 'I. arkutik: mailua, ingudea' },
  { color: C23.archII, text: 'II. arkutik: ointokia' },
  { color: C23.endo, text: 'endodermoa: 1. poltsa → kutxa, tronpa' },
  { color: C23.ecto, text: 'ektodermoa: 1. arraildura → entzumen hodia' },
];

// ———————————————————————— 2.1 Entzumen plakoda → xixkua ————————————————————————

export const S_OTIC = [0, 0.2, 0.4, 0.6, 0.8] as const;
const specOtic: StageSpec<OticPose, OticOpts> = {
  S: S_OTIC,
  over: (t, at, p, pts) => p.pit > 1 && t < S_OTIC[3] ?
    <MotionPath at={at} points={[pts['pit-surface'], pts['pit-floor']]} color="#ffe496" /> : null,
  pose: { ...OTIC0 },
  opts: {},
  site: SITE23.otic,
  arrive: 'Belarri helduaren barnetik 4. asteko enbrioira: buruaren zeharkako ebakia, erronbentzefaloaren mailan',
  caption: CAP_OTIC,
  key: KEY_OTIC,
  steps: [
    {
      to: { pit: 1 },
      run: [0.25, 0.8],
      cam: SEC(8.2, [-0.6, 0.15, 0.7]),
      glide: 0.1,
      dim: ['entzumen-plakoda', 'azaleko-ektodermoa', 'erronbentzefaloa'],
      names: [
        { id: 'erronbentzefaloa', text: 'Erronbentzefaloa', sub: 'hodi neurala' },
        { id: 'azaleko-ektodermoa', text: 'Azaleko ektodermoa' },
        { id: 'entzumen-plakoda', text: 'Entzumen plakoda', sub: 'ektodermoko lodigunea', from: 0.45 },
      ],
      note: '4. astearen hasieran, 22. egunean, ektodermoko kanpoko azalean lodigune bat eratzen da, erronbentzefaloaren alboan: entzumen plakoda',
    },
    {
      to: { pit: 2 },
      run: [0.1, 0.75],
      cam: SEC(4.4, [-2.05, 0.75, 0.7], 14, 12),
      glide: 0.1,
      fit: ['entzumen-hobitxoa', 'erronbentzefaloa'],
      half: -1,
      dim: ['entzumen-hobitxoa', 'entzumen-plakoda', 'mesenkima'],
      names: [
        { id: 'entzumen-hobitxoa', text: 'Entzumen hobitxoa', sub: 'plakoda inbaginatuz', from: 0.3 },
        { id: 'mesenkima', text: 'Mesenkima' },
      ],
      note: 'Plakodaren ektodermoa mesenkimarantz inbaginatzen da eta barnean zabaltzen: entzumen hobitxoa',
    },
    {
      to: { pit: 3 },
      run: [0.1, 0.8],
      cam: SEC(4.8, [-1.95, 0.75, 0.7], 12, 12),
      glide: 0.08,
      fit: ['entzumen-xixkua', 'erronbentzefaloa'],
      half: -1,
      dim: ['entzumen-xixkua', 'azaleko-ektodermoa'],
      names: [{ id: 'entzumen-xixkua', text: 'Entzumen xixkua', sub: 'ektodermotik askatuta', from: 0.55 }],
      note: 'Hobitxoa ektodermotik askatzen da: entzumen xixkua. Hemendik sortuko da barneko belarri osoa',
    },
    {
      to: { gang: 1, flow: 4 },
      run: [0.05, 0.95],
      cam: SEC(4.6, [-1.35, 0.85, 0.7], 6, 14),
      glide: 0.08,
      fit: ['entzumen-xixkua', 'erronbentzefaloa'],
      half: -1,
      dim: ['xixkuko-zelulak', 'gandor-neuraleko-zelulak', 'gongoil-estatoakustikoa', 'entzumen-xixkua'],
      names: [
        { id: 'xixkuko-zelulak', text: 'Xixkutik bereizten diren zelulak', sub: 'ektodermikoak' },
        { id: 'gandor-neuraleko-zelulak', text: 'Gandor neuraleko zelulak', sub: 'mesenkiman' },
        { id: 'gongoil-estatoakustikoa', text: 'Gongoil estatoakustikoa', from: 0.6 },
      ],
      note: 'Xixkutik zelula berezi batzuk bereizi eta askatzen dira; mesenkimako gandor neuraleko zelulekin batera, gongoil estatoakustikoa emango dute',
    },
    {
      to: { meat: 0.3, cav: 0.25 },
      run: [0.1, 0.7],
      cam: SEC(6.4, [-1.6, -0.25, 0.7], 10, 16),
      glide: 0.1,
      half: -1,
      dim: ['lehen-poltsa', 'lehen-arraildura', 'faringea', 'entzumen-xixkua'],
      names: [
        { id: 'faringea', text: 'Faringea' },
        { id: 'lehen-poltsa', text: '1. faringe poltsa', sub: 'hasita' },
        { id: 'lehen-arraildura', text: '1. faringe arraildura', sub: 'poltsarekin ia batuta' },
      ],
      note: 'Garapenean dena batera doa: 1. poltsa hasita dago eta arraildura ia batuta poltsarekin, tinpanoa eratzeko',
    },
  ],
};
export const Otic23 = poseStage23(specOtic, otic);

// ———————————————————————— 2.1.1 Koklea zeharka ————————————————————————

const CAP_TURN = 'Kokleako buelta bat zeharka moztuta (3D eredua): ardatza (modioloa) zure eskuinean';
export const S_TURN = [0, 0.12, 0.25, 0.37, 0.5, 0.62, 0.75, 0.87] as const;
const specTurn: StageSpec<TurnPose, TurnOpts> = {
  S: S_TURN,
  over: (t, at, p, pts) => {
    const tip = pts['mintza-trazua'];
    if (!tip || t < S_TURN[4] || t >= S_TURN[5] || p.memb >= 1) return null;
    // Hide the tracking ring when the cut face turns away from the viewer.
    if (at([tip[0], tip[1], tip[2] - 0.1]).z <= at(tip).z) return null;
    return <MotionPath at={at} points={[tip]} track color="#fff4c4" opacity={ss(0, 0.035, p.memb) * (1 - ss(0.94, 1, p.memb))} />;
  },
  pose: { ...TURN0 },
  opts: {},
  site: SITE23.cochlea,
  arrive: 'Kokleako buelta bati hurbildu eta zeharka moztu dugu',
  caption: CAP_TURN,
  key: [
    { color: C23.cochlea, text: 'koklea-hodia (mintzezkoa)' },
    { color: C23.cartilage, text: 'kartilagoa' },
    { color: C23.bone, text: 'hezurra (modioloa, hezurrezko labirintoa)' },
    { color: C23.perilymph, text: 'perilinfa (arrapaletan)' },
    { color: C23.endolymph, text: 'endolinfa (koklea-hodian)' },
  ],
  steps: [
    {
      cam: CUT(6.2, [0.1, 0, 0.5]),
      glide: 0.1,
      dim: ['koklea-hodia', 'endolinfa', 'koklea-kartilagoa'],
      names: [
        { id: 'koklea-hodia', text: 'Koklea-hodia', sub: 'erdian; mintza inguruan' },
        { id: 'koklea-kartilagoa', text: 'Kartilagoa', sub: 'mesenkimatik' },
      ],
      note: 'Hasieran koklea-hodia erdian dago, mintza inguruan eta kartilagoa kanpotik. Mintzezko labirintoaren atala da: barnean endolinfa',
    },
    {
      to: { vac: 1 },
      run: [0.1, 0.8],
      cam: CUT(6.2, [0.1, 0, 0.5]),
      dim: ['bestibulu-arrapala', 'tinpano-arrapala', 'koklea-kartilagoa'],
      names: [
        { id: 'bestibulu-arrapala', text: 'Bestibulu-arrapala', sub: 'goiko aldean', from: 0.5 },
        { id: 'tinpano-arrapala', text: 'Tinpano-arrapala', sub: 'behealdean', from: 0.6 },
      ],
      note: '10. astean inguruko kartilagoa bakuolizatzen da: bi hodi ateratzen dira, bestibulu-arrapala (goian) eta tinpano-arrapala (behean)',
    },
    {
      to: { bone: 1 },
      run: [0.1, 0.7],
      cam: CUT(6.0, [0.35, 0, 0.5], 18, 10),
      dim: ['modioloa', 'hezurrezko-labirintoa'],
      names: [
        { id: 'modioloa', text: 'Modioloa (kolumela)', sub: 'bien arteko hezurrezko atala' },
        { id: 'hezurrezko-labirintoa', text: 'Hezurrezko labirintoa', sub: 'kartilagoa → hezurra', from: 0.4 },
      ],
      note: 'Bi arrapalen artean hezurrezko atal bat geratzen da: modioloa edo kolumela. Kanpoko kartilagoa hezur bihurtzen da: hezurrezko labirintoa',
    },
    {
      to: { tri: 1 },
      run: [0.1, 0.8],
      cam: CUT(5.2, [-0.2, 0.15, 0.5]),
      dim: ['koklea-hodia'],
      names: [{ id: 'koklea-hodia', text: 'Koklea-hodia: hiruki forma', sub: 'erpina medialerantz (modiolora)', from: 0.5 }],
      note: 'Koklea-hodiak hiruki forma hartzen du, erpina alde medialerantz',
      plainNote: 'Koklea-hodiak hiruki forma hartzen du',
      plainNames: [{ id: 'koklea-hodia', text: 'Koklea-hodia: hiruki forma', from: 0.5 }],
    },
    {
      to: { memb: 1 },
      cam: CUT(4.6, [-0.3, 0.2, 0.5], 10, 8),
      caption: 'Koklea zeharka · modioloa zure eskuinean',
      key: [
        { color: C23.cochlea, text: 'koklea-hodia (mintzezkoa)' },
        { color: C23.bone, text: 'hezurra' },
      ],
      dim: ['bestibulu-mintza', 'oinalde-mintza', 'koklea-hodia'],
      names: [
        { id: 'bestibulu-mintza', text: 'Bestibulu mintza', sub: 'sabaia · bestibulu-arrapalaren azpian', from: 0.3 },
        { id: 'oinalde-mintza', text: 'Oinaldeko mintza', sub: 'zorua · tinpano-arrapalaren gainean', from: 0.52 },
      ],
      note: 'Jarraitu koklea-hodiaren sabaiari erpineraino (bestibulu mintza) eta itzuli zorutik (oinaldeko mintza).',
    },
    {
      to: { corti: 1, lig: 1 },
      run: [0.1, 0.7],
      cam: CUT(4.6, [-0.1, 0.1, 0.5], 14, 8),
      dim: ['corti-erraia', 'lotailu-kiribila', 'modioloa', 'oinalde-mintza'],
      names: [
        { id: 'corti-erraia', text: 'Corti erraia', sub: 'oinaldeko mintzaren gainean', from: 0.3 },
        { id: 'lotailu-kiribila', text: 'Lotailu kiribila', sub: 'hirukiaren oinaldea, albotik', from: 0.5 },
        { id: 'modioloa', text: 'Kolumela', sub: 'koklea-hodia eusten du' },
      ],
      note: 'Oinaldeko mintzaren gainean Corti erraia. Kolumelak koklea-hodia eusten du; hirukiaren oinaldea, alboan, lotailu kiribilaren bidez lotzen zaio hezurrari',
    },
    {
      to: { gang: 1 },
      run: [0.1, 0.8],
      cam: CUT(5.4, [0.55, -0.1, 0.5], 18, 8),
      dim: ['gongoil-kiribila', 'nerbio-koklearra', 'corti-erraia', 'zelula-ziliatuak', 'modioloa'],
      names: [
        { id: 'gongoil-kiribila', text: 'Gongoil kiribila', sub: 'modioloaren barnean', from: 0.3 },
        { id: 'zelula-ziliatuak', text: 'Zelula ziliatuak', sub: 'entzumen informazioa hartzen dute' },
        { id: 'nerbio-koklearra', text: 'Axoiak → burmuinera', from: 0.6 },
      ],
      note: 'Modioloaren barnetik pasatzen dira gongoiletako neuronen axoiak, Corti erraiera heltzeko eta informazioa burmuinera eramateko. Benetako entzumen-erraia Corti erraia da',
    },
    {
      to: { lymph: 1 },
      run: [0.1, 0.6],
      cam: CUT(6.2, [0.1, 0, 0.5]),
      dim: ['endolinfa', 'perilinfa', 'bestibulu-arrapala', 'tinpano-arrapala', 'koklea-hodia', 'bestibulu-mintza', 'oinalde-mintza'],
      names: [
        { id: 'endolinfa', text: 'Endolinfa', sub: 'koklea-hodiaren barnean' },
        { id: 'perilinfa', p: 'bestibulu-arrapala', key: 'p1', text: 'Perilinfa', sub: 'bi arrapaletan (peri = inguruan)' },
        { id: 'perilinfa', p: 'tinpano-arrapala', key: 'p2', text: 'Perilinfa' },
      ],
      note: 'Dena hezurrezkoa da bi atal hauek izan ezik: oinaldeko mintza (zorua) eta bestibulu mintza (sabaia), mintzezkoak. Koklea-hodian endolinfa, bi arrapaletan perilinfa',
    },
  ],
};
export const Turn23 = poseStage23(specTurn, turn);

// ———————————————————————— 2.1.1 Entzumena ————————————————————————

const CAP_HEAR = 'Entzumena, eskema 3Dn: kanpoko belarria ezkerrean, hezurtxoak, eta koklea zuzenduta (desbiribilduta) eskuinean';
export const S_HEAR = [0, 0.14, 0.28, 0.42, 0.57, 0.71, 0.85] as const;
// Two slow oscillations per step, ending at rest instead of halfway through a vibration.
const W = (k: number) => ({ flow: k * 2 / 2.2 });
const specHear: StageSpec<HearPose, HearOpts> = {
  S: S_HEAR,
  right: [220, 372],
  over: (t, at, p, pts) => {
    const drum = pts['drum-centre'];
    const route = (points: V3[], u: number, color = '#ffe299') =>
      <MotionPath at={at} points={travelled(points, u)} color={color} />;
    if (t < S_HEAR[1]) return route([[-5, 0.25, drum[2]], drum], p.sound);
    if (t < S_HEAR[2]) return <MotionPath at={at} points={[drum]} track color="#ffe299" />;
    if (t < S_HEAR[3]) return route([drum, pts.mailua, pts.ingudea, pts['chain-joint'], pts.ointokia, pts['leiho-obala']], p.chain);
    if (t < S_HEAR[4]) return route([pts['leiho-obala'], [3.77, 0.63, drum[2]], [3.83, 0, drum[2]], [3.77, -0.5, drum[2]], [-1.4, -0.5, drum[2]]], p.peri, '#fff4bd');
    const base = pts['hair-base'], ganglion = pts['gongoil-kiribila'];
    const signal = ss(0.35, 0.75, p.endo);
    // Keep both scales visible until the impulse has crossed the ganglion.
    const detail = 1 - ss(0.4, 0.62, p.nerve);
    const path = p.nerve < 0.36
      ? travelled([base, ganglion], p.nerve / 0.36)
      : [base, ...travelled([ganglion, pts['nerbio-koklearra']], (p.nerve - 0.36) / 0.64)];
    const tip = at(path[path.length - 1]);
    return <>
      {detail > 0 && <g opacity={detail}>
        <MotionPath at={at} points={[base]} track color="#a6ffed" />
        <HairCell displacement={(pts['basilar-now'][1] - pts['basilar-rest'][1]) / 0.06} signal={signal} base={at(base)} />
      </g>}
      {signal > 0 && <g opacity={signal} pointerEvents="none">
        <MotionPath at={at} points={path} color="#a6ffed" />
        <circle cx={tip.x} cy={tip.y} r="5" fill="#ffe299" stroke="#47311b" strokeWidth="2"/>
      </g>}
    </>;
  },
  pose: { ...HEAR0 },
  opts: {},
  site: SITE23.hearing,
  arrive: 'Belarri osoa eskema batean: koklea zuzenduta, soinuaren bidea ikusteko',
  caption: CAP_HEAR,
  key: [
    { color: C23.sound, text: 'soinu uhinak' },
    { color: C23.perilymph, text: 'perilinfa (arrapalak)' },
    { color: C23.cochlea, text: 'koklea-hodia eta bere bi mintzak' },
    { color: C23.cochNerve, text: 'gongoil kiribila, nerbio koklearra' },
  ],
  steps: [
    {
      to: { sound: 1, ...W(1) },
      run: [0, 1],
      cam: CUT(9.5, [-2.2, 0.2, 0.45], 8, 8),
      glide: 0.1,
      dim: ['soinu-uhinak', 'kanpoko-entzumen-hodia', 'tinpano-mintza'],
      names: [
        { id: 'soinu-uhinak', text: 'Soinu uhinak' },
        { id: 'kanpoko-entzumen-hodia', text: 'Kanpoko entzumen hodia' },
        { id: 'tinpano-mintza', text: 'Tinpano mintza', from: 0.4 },
      ],
      note: 'Soinuak uhinak dira: entzumen hodian zehar tinpano mintzera heltzen dira',
    },
    {
      to: { drum: 1, ...W(2) },
      run: [0, 1],
      cam: CUT(6.2, [-2.8, 0.35, 0.45], 10, 8),
      dim: ['tinpano-mintza', 'soinu-uhinak'],
      names: [{ id: 'tinpano-mintza', text: 'Tinpano mintza mugitzen da', sub: 'uhinak → mugimendu mekanikoa' }],
      note: 'Airearen presio-aldaketek tinpano mintza barrurantz eta kanporantz mugitzen dute.',
    },
    {
      to: { chain: 1, ...W(3) },
      run: [0, 1],
      cam: CUT(6.2, [-2.3, 0.6, 0.45], 10, 8),
      dim: ['mailua', 'ingudea', 'ointokia', 'leiho-obala', 'hezurtxoak'],
      names: [
        { id: 'mailua', text: 'Mailua' },
        { id: 'ingudea', text: 'Ingudea' },
        { id: 'ointokia', text: 'Ointokia' },
        { id: 'leiho-obala', text: 'Leiho obaleko mintza', sub: 'barneko belarriaren hasiera', from: 0.4 },
      ],
      note: 'Bibrazioa kate moduan antolatutako hezurtxoetatik pasatzen da, leiho obaleko mintzera arte',
    },
    {
      to: { peri: 1, ...W(4) },
      run: [0, 1],
      cam: CUT(9.0, [0.8, 0, 0.45], 6, 8),
      dim: ['perilinfa', 'bestibulu-arrapala', 'tinpano-arrapala', 'leiho-obala'],
      names: [
        { id: 'bestibulu-arrapala', text: 'Bestibulu-arrapala', sub: 'perilinfa' },
        { id: 'tinpano-arrapala', text: 'Tinpano-arrapala', sub: 'perilinfa' },
      ],
      note: 'Geziak presio-uhinaren bidea erakusten du. Perilinfako puntuak joan-etorrian mugitzen dira.',
    },
    {
      to: { memb: 1, ...W(5) },
      run: [0, 1],
      cam: CUT(6.4, [0.6, 0.1, 0.45], 8, 8),
      dim: ['bestibulu-mintza', 'oinalde-mintza', 'koklea-hodia'],
      names: [
        { id: 'bestibulu-mintza', text: 'Bestibulu mintza (sabaia)' },
        { id: 'oinalde-mintza', text: 'Oinaldeko mintza (zorua)' },
      ],
      note: 'Jarraitu oinaldeko mintzari. Corti erraia gainean dago eta harekin batera mugitzen da.',
    },
    {
      to: { endo: 1, ...W(6) },
      run: [0, 1],
      cam: CUT(5.6, [0.9, 0.05, 0.45], 8, 8),
      dim: ['endolinfa', 'koklea-hodia', 'corti-erraia'],
      names: [
        { id: 'endolinfa', text: 'Endolinfa mugitzen da' },
        { id: 'corti-erraia', text: 'Zelula ziliatuak (Corti erraia)' },
      ],
      note: 'Zelula ziliatuen estereozilioak okertzean seinale elektrikoa sortzen da.',
    },
    {
      to: { nerve: 1, ...W(7) },
      run: [0, 1],
      cam: CUT(8.0, [1.4, -0.6, 0.45], 8, 8),
      dim: ['gongoil-kiribila', 'nerbio-koklearra', 'corti-erraia'],
      names: [
        { id: 'gongoil-kiribila', text: 'Gongoil kiribila' },
        { id: 'nerbio-koklearra', text: 'Nerbio koklearra', sub: 'burmuinera', from: 0.5 },
      ],
      note: 'Zelula ziliatua → gongoil kiribileko neurona → nerbio koklearra.'
    },
  ],
};
export const Hear23 = poseStage23(specHear, hear);

// ———————————————————————— 2.1.2 Anpuluak eta makulak ————————————————————————

const CAP_SENSOR = 'Orekaren erraiak irekita, eskema 3Dn: anpulu bat ezkerrean, makula bat eskuinean (oso handituta)';
export const S_SENSOR = [0, 0.17, 0.34, 0.5, 0.67, 0.84] as const;
const AMP_C: V3 = [-1.9, 0.0, 0.35];
const MAC_C: V3 = [1.9, -0.2, 0.35];
const specSensor: StageSpec<SensorPose, SensorOpts> = {
  S: S_SENSOR,
  pose: { ...SENSOR0, mac: 0 },
  opts: {},
  site: SITE23.sensor,
  fit: { fill: 0.94 },
  arrive: 'Anpulu bat eta makula bat irekita, oso handituta',
  caption: CAP_SENSOR,
  key: [
    { color: C23.hair, text: 'zelula ziliatuak' },
    { color: C23.cupula, text: 'kupula / otolito mintza (gai gelatinosoa)' },
    { color: C23.endolymph, text: 'endolinfa' },
  ],
  steps: [
    {
      cam: CUT(4.6, AMP_C, 10, 8),
      fit: ['anpuluak'],
      glide: 0.1,
      dim: ['anpuluak', 'zelula-ziliatuak', 'kupula-anpularra'],
      names: [
        { id: 'anpuluak', text: 'Anpulua', sub: 'hodi erdizirkularraren muturrean' },
        { id: 'zelula-ziliatuak', text: 'Neuronak, zilioekin' },
        { id: 'kupula-anpularra', text: 'Kupula', sub: 'gai gelatinosoa; zilioak barnean' },
      ],
      note: 'Anpuluetan orekaren informazioa hartzen duten neuronak daude; haien zilioak kupulan (gai gelatinosoa) sartuta daude',
    },
    {
      to: { rot: 1 },
      run: [0.08, 0.81],
      cam: CUT(4.6, AMP_C, 10, 8),
      fit: ['anpuluak'],
      dim: ['endolinfa', 'kupula-anpularra', 'zelula-ziliatuak'],
      names: [
        { id: 'endolinfa', text: 'Endolinfa mugitzen da', sub: 'burua biratzean' },
        { id: 'kupula-anpularra', text: 'Kupula mugitzen da' },
        { id: 'zelula-ziliatuak', p: 'anpulu-zilioak', text: 'Zilioak alde batera', from: 0.4 },
      ],
      note: 'Burua biratzean belarrietako endolinfa mugitzen da; mugimenduaren arabera kupula mugitzen da, eta zilioak ezkerrera edo eskuinera',
    },
    {
      to: { rot: -1 },
      run: [0.05, 0.86],
      cam: CUT(4.6, AMP_C, 10, 8),
      fit: ['anpuluak'],
      dim: ['endolinfa', 'kupula-anpularra', 'zelula-ziliatuak', 'anpuluak'],
      names: [
        { id: 'anpuluak', text: 'Anpulua' },
        { id: 'kupula-anpularra', text: 'Kupula', from: 0.15 },
        { id: 'zelula-ziliatuak', p: 'anpulu-zilioak', text: 'Zilioak beste aldera', sub: 'buruaren errotazioa', from: 0.56 },
      ],
      note: 'Beraz, anpuluetatik hartzen den orekaren informazioa buruaren errotazioarena (biraketarena) da',
    },
    {
      to: { rot: 0, amp: 0, mac: 1 },
      run: [0, 0.5],
      cam: CUT(4.8, MAC_C, 6, 8),
      fit: ['utrikulua'],
      glide: 0.1,
      dim: ['makulak', 'otolito-mintza', 'otolitoak', 'zelula-ziliatuak'],
      names: [
        { id: 'makulak', text: 'Makula (orbana)', sub: 'utrikuluan eta sakuluan' },
        { id: 'otolito-mintza', text: 'Otolito mintza', sub: 'gai gelatinakara' },
        { id: 'otolitoak', text: 'Otolitoak', sub: 'harri txikiak' },
        { id: 'zelula-ziliatuak', p: 'makula-zilioak', text: 'Ziliodun zelulak', from: 0.5 },
      ],
      note: 'Makulak edo orbanak: bat sakuluan, bestea utrikuluan. Ziliodun zelulen zilioak otolito mintzean daude, eta haren gainean otolitoak',
      plainNote: 'Makulak edo orbanak: bat sakuluan, bestea utrikuluan. Ziliodun zelulen zilioak otolito mintzean daude, eta haren gainean otolitoak (harri txikiak)',
    },
    {
      to: { tilt: 1 },
      run: [0.1, 0.82],
      cam: CUT(4.8, MAC_C, 6, 8),
      fit: ['utrikulua'],
      dim: ['otolitoak', 'otolito-mintza', 'zelula-ziliatuak', 'makulak'],
      names: [
        { id: 'otolitoak', text: 'Otolitoak grabitateak mugituta' },
        { id: 'zelula-ziliatuak', p: 'makula-zilioak', text: 'Zilioak mugitzen dira', from: 0.38 },
      ],
      note: 'Burua aurrera (tolestu) edo atzera (hedatu) mugitzean, otolitoak grabitatearen ondorioz mugitzen dira, otolito mintza eta zilioak mugituz: buruaren tolespena eta hedapena',
    },
    {
      to: { tilt: 0, amp: 1, vert: 1, flow: 5 },
      cutFirst: 'tilt',
      run: [0.35, 0.94],
      cam: CUT(8.2, [0, 0.1, 0.35], 6, 8),
      glide: 0.1,
      dim: ['otolitoak', 'anpuluak'],
      names: [{ id: 'otolitoak', p: 'otolito-askeak', text: 'Lekuz kanpoko otolitoak', sub: 'kaotikoki mugitzen dira → bertigoa', from: 0.55 }],
      note: 'Bertigo mota batzuk otolitoen kokapen desegokiaren ondorioz agertzen dira: lekuz kanpo, kaotikoki mugitzen dira, eta informazio nahastua heltzen da garunera',
    },
  ],
};
export const Sensor23 = poseStage23(specSensor, sensor);

// ———————————————————————— 3. Hezurtxoak ————————————————————————

const CAP_MIDDLE = 'Enbrioiaren burua zeharka moztuta, goitik ikusita (3D eredua): eskuineko belarria, tarteko belarria eratzen';
export const S_OSS = [0, 0.33, 0.66] as const;
const MID_C: V3 = [-1.85, -0.25, 0.7];
const specOss: StageSpec<OticPose, OticOpts> = {
  S: S_OSS,
  pose: { ...OTIC_FETAL, meat: 0.35, cav: 0.35 },
  opts: {},
  site: SITE23.otic,
  arrive: 'Enbrioiaren buruaren ebakira itzuli gara: xixkuaren eta 1. poltsaren arteko mesenkima',
  caption: CAP_MIDDLE,
  key: KEY_MIDDLE,
  steps: [
    {
      to: { oss: 1 },
      run: [0.15, 0.8],
      cam: SEC(4.8, MID_C, 10, 14),
      half: -1,
      glide: 0.1,
      dim: ['hezurtxoen-metaketak', 'hezurtxoak', 'mesenkima'],
      names: [{ id: 'hezurtxoen-metaketak', text: 'Hezurtxoen metaketak', sub: 'mesenkimako gandor neuraleko zelulak', from: 0.45 }],
      note: 'Barneko belarria eratzen ari den bitartean, mesenkiman gandor neuraleko zelulak hezurtxoak eratzen hasten dira',
    },
    {
      to: { oss: 2 },
      run: [0.1, 0.7],
      cam: SEC(4.2, MID_C, 14, 12),
      half: -1,
      dim: ['mailua', 'ingudea', 'ointokia'],
      names: [
        { id: 'mailua', text: 'Mailua', sub: 'I. arkutik' },
        { id: 'ingudea', text: 'Ingudea', sub: 'I. arkutik' },
        { id: 'ointokia', text: 'Ointokia', sub: 'II. arkutik', from: 0.3 },
      ],
      note: '1. arkutik mailua eta ingudea; 2. arkutik ointokia',
    },
    {
      cam: SEC(5.4, [-1.75, 0.35, 0.7], 10, 14),
      half: -1,
      dim: ['hezurtxoak', 'utrikulua', 'sakulua'],
      names: [
        { id: 'utrikulua', text: 'Utrikulua' },
        { id: 'sakulua', text: 'Sakulua' },
        { id: 'hezurtxoak', text: 'Hezurtxoak' },
      ],
      note: 'Hezurtxoak barneko belarriaren atalekin batera eratzen dira',
    },
  ],
};
export const Ossicles23 = poseStage23(specOss, otic);

// ———————————————————————— 3.1 Tinpano kutxa ————————————————————————

export const S_CAV = [0, 0.14, 0.28, 0.42, 0.57, 0.71, 0.85] as const;
const specCav: StageSpec<OticPose, OticOpts> = {
  S: S_CAV,
  pose: { ...endPose(specOss).pose },
  opts: {},
  over: (t, at, p, pts) => {
    if (t >= S_CAV[3] && t < S_CAV[4] && pts['tinpano-mintza']) {
      // These are continuous linings, not migrating cells. Trace all three without arrowheads.
      return <g fill="none" strokeLinecap="round" strokeLinejoin="round" pointerEvents="none">
        {tympanicLayers.map(({ color, rim, end }) => {
          const path = p.memb < 0.5
            ? travelled(rim, 2 * p.memb)
            : [...rim.slice(0, -1), ...travelled([rim[rim.length - 1], end], 2 * p.memb - 1)];
          const points = path.map(p => {
            const { x, y } = at(p);
            return `${x},${y}`;
          }).join(' ');
          return <g key={color}>
            <polyline points={points} stroke="#181522" strokeOpacity=".75" strokeWidth="7" />
            <polyline points={points} stroke={color} strokeWidth="4" />
          </g>;
        })}
      </g>;
    }
    if (t >= S_CAV[5] && t < S_CAV[6] && pts['leiho-obala']) {
      const path = [pts['drum-centre'], pts['malleus-handle'], pts.mailua, pts.ingudea, pts['chain-joint'], pts.ointokia, pts['leiho-obala']];
      return <>
        {p.chain < 1 && <MotionPath at={at} points={path} color="#ffe299" opacity={0.45} />}
        <MotionPath at={at} points={travelled(path, p.chain)} color="#ffe299" />
      </>;
    }
    return null;
  },
  site: SITE23.otic,
  caption: CAP_MIDDLE,
  key: KEY_MIDDLE,
  steps: [
    {
      to: { cav: 1 },
      run: [0.1, 0.75],
      cam: SEC(4.8, [-1.75, -0.75, 0.7], 12, 16),
      half: -1,
      glide: 0.1,
      dim: ['lehen-poltsa', 'hasierako-tinpano-kutxa', 'eustakioren-tronpa'],
      names: [
        { id: 'lehen-poltsa', text: '1. faringe poltsa', sub: 'kanporantz luzatzen' },
        { id: 'hasierako-tinpano-kutxa', text: 'Hasierako tinpano kutxa', sub: 'muturra zabalduta', from: 0.5 },
      ],
      note: '1. faringe poltsa kanporantz luzatzen da eta muturra asko zabaltzen: hasierako tinpano kutxa. Hezurtxoak eratuta daude',
    },
    {
      to: { meat: 1, plug: 1 },
      run: [0.1, 0.75],
      cam: SEC(4.6, [-2.4, -0.85, 0.7], 16, 14),
      half: -1,
      dim: ['kanpoko-entzumen-hodia', 'meato-tapoia', 'lehen-arraildura'],
      names: [
        { id: 'kanpoko-entzumen-hodia', text: 'Kanpoko entzumen hodia', sub: '1. arrailduratik' },
        { id: 'meato-tapoia', text: 'Meato tapoia', from: 0.55 },
      ],
      note: '1. faringe arrailduratik kanpoko entzumen hodia eratzen da; hasieran meato tapoi bat du',
    },
    {
      to: { open: 1, flow: 3 },
      run: [0.05, 0.9],
      cam: SEC(4.6, [-2.4, -0.85, 0.7], 16, 14),
      half: -1,
      dim: ['meato-tapoia', 'kanpoko-entzumen-hodia'],
      names: [
        { id: 'meato-tapoia', text: 'Zelulak apoptosi bidez hiltzen', sub: 'hodia irekitzen da' },
        { id: 'kanpoko-entzumen-hodia', text: 'Kanpoko entzumen hodia', from: 0.7 },
      ],
      note: 'Meato tapoiaren zelulak apoptosi bidez hiltzen dira eta hodia irekitzen da. Barnetik, tinpano mintzean amaitzen da',
    },
    {
      to: { memb: 1 },
      run: [0.1, 0.72],
      cam: SEC(2.4, [-2.3, -0.975, 0.7], 10, 8),
      fit: false,
      key: [KEY_MIDDLE[3], { color: C23.meso, text: 'mesodermoa (mesenkimatik)' }, KEY_MIDDLE[2]],
      dim: ['lehen-arraildura', 'lehen-poltsa', 'tinpano-mintza', 'tinpano-kanpoko-epitelioa', 'tinpano-tarteko-geruza', 'tinpano-barneko-epitelioa'],
      names: [
        { id: 'tinpano-kanpoko-epitelioa', text: 'Ektodermikoa', sub: 'kanpotik (arrailduratik)' },
        { id: 'tinpano-tarteko-geruza', text: 'Mesodermikoa', sub: 'erdian (mesenkimatik)' },
        { id: 'tinpano-barneko-epitelioa', text: 'Endodermikoa', sub: 'barnetik (poltsatik)' },
      ],
      note: 'Tinpano mintzak 3 jatorri ditu: ektodermikoa kanpotik, mesodermikoa erdian eta epitelio endodermikoa barnetik',
    },
    {
      to: { cav: 2 },
      run: [0.1, 0.8],
      cam: SEC(4.6, [-1.95, -0.45, 0.7], 12, 14),
      half: -1,
      dim: ['tinpano-kutxa', 'hezurtxoak', 'mailua', 'ingudea', 'ointokia'],
      names: [{ id: 'tinpano-kutxa', text: 'Tinpano kutxa', sub: '8. hilabetea: hezurtxoen inguruan', from: 0.5 }],
      note: '8. hilabetean hezurtxoen inguruko mesenkimako zelulak hiltzen dira, eta bertan tinpano kutxa eratzen da, hezurtxoak barnean',
    },
    {
      to: { chain: 1 },
      run: [0.08, 0.72],
      cam: SEC(4.7, [-1.90, -0.22, 0.7], 8, 8),
      fit: false,
      dim: ['tinpano-mintza', 'mailua', 'ingudea', 'ointokia', 'leiho-obala'],
      names: [
        { id: 'mailua', text: 'Mailua', sub: 'tinpanoari lotuta' },
        { id: 'ingudea', text: 'Ingudea' },
        { id: 'ointokia', text: 'Ointokia', sub: 'leiho obaleko mintza mugitzen du' },
        { id: 'tinpano-mintza', text: 'Tinpanoa' },
        { id: 'leiho-obala', p: 'oval-rim', text: 'Leiho obala' },
      ],
      note: 'Mailua tinpanoari lotuta dago: tinpanoa mugitzean mailuari, honek ingudeari, gero ointokiari, eta ointokiak leiho obaleko mintza mugitzen du. Hezurtxoak katean daude',
    },
    {
      cam: SEC(5.2, [-1.4, -1.0, 0.7], 8, 16),
      half: -1,
      dim: ['eustakioren-tronpa', 'faringea', 'tinpano-kutxa'],
      names: [
        { id: 'eustakioren-tronpa', text: 'Eustakioren tronpa', sub: 'tinpano kutxa ↔ faringea' },
        { id: 'tinpano-kutxa', text: 'Tinpano kutxa', from: 0.2 },
      ],
      note: '1. faringe poltsatik Eustakioren tronpa (hodi faringotinpanikoa) ere eratzen da, tinpanoaren eta faringearen artean',
    },
  ],
};
export const Cavity23 = poseStage23(specCav, otic);

// ———————————————————————— 4. Kanpoko belarria ————————————————————————

const CAP_AUR = 'Eskuineko lepo-buruaren alboa, kanpotik ikusita (3D eredua): aurpegia zure eskuinean';
export const S_AUR = [0, 0.25, 0.5, 0.75] as const;
const specAur: StageSpec<AuriclePose, AuricleOpts> = {
  S: S_AUR,
  pose: { ...AURICLE0 },
  opts: {},
  site: SITE23.auricle,
  arrive: 'Enbrioiaren buruaren alboa, kanpotik: I. eta II. arkuak, eta haien artean 1. arraildura',
  caption: CAP_AUR,
  key: [
    { color: C23.archI, text: 'I. arkua' },
    { color: C23.archII, text: 'II. arkua' },
    { color: C23.skin, text: 'pabiloia' },
  ],
  steps: [
    {
      cam: RIGHT23(7.2, [0, 0.1, 0.2], -90, 6),
      glide: 0.1,
      dim: ['lehen-arkua', 'bigarren-arkua', 'lehen-arraildura'],
      names: [
        { id: 'lehen-arkua', text: 'I. arkua' },
        { id: 'bigarren-arkua', text: 'II. arkua' },
        { id: 'lehen-arraildura', text: '1. faringe arraildura', sub: '→ kanpoko entzumen hodia' },
      ],
      note: 'Kanpoko belarriak bi jatorri ditu: ektodermotik belarriaren pabiloia, eta 1. faringe arrailduratik kanpoko entzumen hodia',
    },
    {
      to: { hill: 1 },
      run: [0.1, 0.7],
      cam: RIGHT23(5.6, [0, 0.05, 0.2], -92, 6),
      dim: ['belarriaren-goraguneak', 'goraguneak-i', 'goraguneak-ii'],
      names: [
        { id: 'belarriaren-goraguneak', p: 'goraguneak-i', key: 'gi', text: '3 goragune I. arkuan', from: 0.3 },
        { id: 'belarriaren-goraguneak', p: 'goraguneak-ii', key: 'gii', text: '3 goragune II. arkuan', from: 0.45 },
      ],
      note: 'Hasieran, I. eta II. arku brankialetan (ektodermoan) 6 goragune agertzen dira',
    },
    {
      to: { fold: 1 },
      run: [0.05, 0.85],
      cam: RIGHT23(5.8, [0, 0.25, 0.2], -92, 6),
      dim: ['belarriaren-pabiloia', 'belarriaren-goraguneak', 'kanpoko-entzumen-hodia', 'lehen-arkua', 'bigarren-arkua'],
      fit: ['belarriaren-pabiloia'],
      names: [
        { id: 'belarriaren-goraguneak', p: 'goraguneak-i', key: 'gf', text: 'Goraguneak tolesten' },
        { id: 'belarriaren-pabiloia', text: 'Belarriaren pabiloia', from: 0.75 },
        { id: 'kanpoko-entzumen-hodia', text: 'Kanpoko entzumen hodia', from: 0.85 },
      ],
      note: 'Goraguneak tolestu egiten dira, eta azkenean belarriaren pabiloia eratzen da',
    },
    {
      to: { vary: 1, arch: 0 },
      run: [0.1, 0.7],
      cam: RIGHT23(5.6, [0, 0.25, 0.2], -84, 6),
      dim: ['belarriaren-pabiloia'],
      names: [{ id: 'belarriaren-pabiloia', text: 'Pabiloi bakoitza ezberdina', sub: 'bi gizakiren artean, eta norberaren biak ere' }],
      note: 'Ez daude bi pabiloi berdin: gizaki bakoitzak ezberdinak ditu, eta norberaren biak ere ezberdinak dira',
    },
  ],
};
export const Auricle23 = poseStage23(specAur, auricle);
