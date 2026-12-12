'use client';

import type { V3 } from '@/lib/three-d/math';
import { MotionPath, travelled } from '@/components/kit/three/MotionPath';
import { BLOCK24, FRONT24, FORE_LEN, RIGHT24, poseStage24, type StageSpec } from './common';
import { CUP0, cupModel, type CupOpts, type CupPose } from './cup-model';
import { FORE0, foreModel, type ForeOpts, type ForePose } from './fore-model';
import { RETINA0, retinalSignal, incidentLight, SIGNAL_COLOR, retinaModel, type RetinaOpts, type RetinaPose } from './retina-model';
import { SITE24 } from './sites';
import { STALK0, fasciclePath, stalkModel, type StalkOpts, type StalkPose } from './stalk-model';
import { C24 } from './tones';

/**
 * Topic 22 (the eye, id 24), the embryo's stages: the optic grooves, vesicles and cups in the forebrain's section
 * (fore-model), the cup whole with its fissure (cup-model), the lens forming (fore-model, close), the retina's layers
 * and its cells (retina-model) and the optic stalk becoming the optic nerve (stalk-model).
 */

const fore = (p: ForePose, o: ForeOpts) => foreModel(p, o);
const cup = (p: CupPose, o: CupOpts) => cupModel(p, o);
const retina = (p: RetinaPose, o: RetinaOpts) => retinaModel(p, o);
const stalk = (p: StalkPose, o: StalkOpts) => stalkModel(p, o);

const F = FORE_LEN;
/** The section from the cranial side and a little above; the right side (the one followed) on the viewer's left. */
const SEC = (dist: number, target: V3, yaw = 8, elev = 12) => BLOCK24(dist, target, yaw, elev);

const KEY_FORE = [
  { color: C24.ecto, text: 'azaleko ektodermoa' },
  { color: C24.neural, text: 'neuroektodermoa (prosentzefaloa → ikusmen xixkua)' },
  { color: C24.lens, text: 'kristalinoaren plaka, hobitxoa, xixkua' },
  { color: '#e6d3c6', text: 'mesenkima' },
];
const KEY_CUP = [
  { color: C24.pigment, text: 'koparen kanpoko geruza (pigmentua)' },
  { color: C24.retina, text: 'koparen barneko geruza (erretina)' },
  { color: C24.lens, text: 'kristalinoa' },
  { color: C24.artery, text: 'arteria hialoidea' },
];

// ———————————————————————— 1. Ikusmen ildoak → kopak ————————————————————————

export const S_GROOVE = [0, 0.2, 0.4, 0.6, 0.8] as const;
const specGroove: StageSpec<ForePose, ForeOpts> = {
  S: S_GROOVE,
  over: (t, at, p, pts) => t >= S_GROOVE[3] && p.lens > 1 ?
    <MotionPath at={at} points={[pts['lens-surface'], pts['lens-pole']]} color="#ffe496" /> : null,
  pose: { ...FORE0 },
  opts: {},
  site: SITE24.fore,
  arrive: 'Begi heldutik 4. asteko enbrioira: buruaren zeharkako ebakia, prosentzefaloaren mailan',
  caption: 'Enbrioiaren burua prosentzefaloaren (dientzefaloaren) mailan zeharka moztuta, goitik (kranealetik) ikusita (3D eredua): dortsala goian, eskuinekoa zure ezkerrean',
  key: KEY_FORE,
  steps: [
    {
      to: { ves: 0.3 },
      run: [0.2, 0.85],
      cam: SEC(8.6, [-0.4, 0.1, F]),
      glide: 0.1,
      dim: ['dientzefaloa', 'ikusmen-ildoak'],
      names: [
        { id: 'dientzefaloa', text: 'Prosentzefaloa', sub: 'neuroektodermoa' },
        { id: 'ikusmen-ildoak', text: 'Ikusmen ildoak', sub: 'alboetarantz', from: 0.5 },
      ],
      note: 'Begia 22. egunean hasten da garatzen: prosentzefalotik (neuroektodermoa) bi luzapen hasten dira alboetarantz luzatzen: ikusmen ildoak',
    },
    {
      to: { ves: 1 },
      run: [0.05, 0.8],
      cam: SEC(7.2, [-1.1, 0, F]),
      glide: 0.08,
      dim: ['ikusmen-xixkua', 'dientzefaloa', 'azaleko-ektodermoa'],
      names: [{ id: 'ikusmen-xixkua', text: 'Ikusmen xixkuak', sub: 'ildoak zabalduta', from: 0.4 }],
      note: 'Ildo hauek zabaldu eta ikusmen xixkuak bihurtzen dira',
    },
    {
      to: { lens: 1 },
      run: [0.1, 0.8],
      cam: SEC(4.6, [-2.05, 0, F], 12, 10),
      glide: 0.1,
      dim: ['kristalinoaren-plaka', 'azaleko-ektodermoa', 'ikusmen-xixkua'],
      names: [
        { id: 'azaleko-ektodermoa', text: 'Kanpoko ektodermoa' },
        { id: 'kristalinoaren-plaka', text: 'Kristalinoaren plakoda', sub: 'ez begi plakoda!', from: 0.45 },
      ],
      note: 'Batera, kanpoko ektodermoan, xixkuen parean, loditasunak agertzen dira: kristalinoaren plakodak (adi: ez dira begi plakodak, belarri eta sudur plakodak bezala); hortik eratuko da kristalinoa',
      plainNote: 'Batera, kanpoko ektodermoan, xixkuen parean, loditasunak agertzen dira: kristalinoaren plakodak (adi: ez dira begi plakodak, belarri eta sudur plakodak bezala)',
    },
    {
      to: { lens: 2.2, inv: 0.75 },
      run: [0.05, 0.85],
      cam: SEC(4.8, [-2.0, 0, F], 12, 10),
      glide: 0.06,
      dim: ['kristalinoaren-hobitxoa', 'ikusmen-kopa', 'koparen-kanpoko-geruza', 'koparen-barneko-geruza'],
      names: [
        { id: 'kristalinoaren-hobitxoa', text: 'Plakoda barnerantz', sub: 'kristalinoaren hobitxoa', from: 0.25 },
        { id: 'ikusmen-kopa', text: 'Ikusmen kopa', sub: 'xixkuak kopa itxura hartzen du', from: 0.55 },
      ],
      note: 'Plakodak, jada lodiagoak, barnerantz sartzen dira; barnean, xixkuek kopa itxura hartzen dute: ikusmen kopak. Kristalinoa kopan txertatzea aldi berean gertatzen da',
      plainNote: 'Plakodak, jada lodiagoak, barnerantz sartzen dira; barnean, xixkuek kopa itxura hartzen dute: ikusmen kopak',
    },
    {
      to: { inv: 1 },
      run: [0.05, 0.5],
      cam: SEC(5.4, [-1.55, 0, F], 10, 10),
      glide: 0.06,
      dim: ['ikusmen-pedikulua', 'dientzefaloa', 'ikusmen-kopa'],
      names: [
        { id: 'ikusmen-pedikulua', text: 'Ikusmen pedikulua', sub: 'kopa–dientzefalo lotura hestua' },
        { id: 'dientzefaloa', text: 'Dientzefaloa', from: 0.35 },
      ],
      note: 'Kopak dientzefaloarekin duen lotura hestuari ikusmen pedikulua deitzen zaio: koparen oina izango da',
    },
  ],
};
export const Groove24 = poseStage24(specGroove, fore);

// ———————————————————————— 2. Ikusmen kopa (3D) ————————————————————————

/** The cup from its mouth and the front, cut open (its cut face to the front). */
const OPEN = (dist: number, target: V3, yaw = -42, elev = 12) => FRONT24(dist, target, yaw, elev);
export const S_CUP = [0, 0.17, 0.34, 0.5, 0.67, 0.84] as const;
const specCup: StageSpec<CupPose, CupOpts> = {
  S: S_CUP,
  pose: { ...CUP0, cut: 1 },
  opts: {},
  site: SITE24.cup,
  arrive: 'Ikusmen kopa osorik, 3Dn: aurreko erdia kenduta',
  caption: 'Eskuineko ikusmen kopa eta pedikulua 3Dn (5.–7. astea): ahoa alboetarantz (zure ezkerrean), pedikulua dientzefalorantz (zure eskuinean)',
  key: KEY_CUP,
  steps: [
    {
      cam: OPEN(5.2, [0.25, 0, 0]),
      glide: 0.1,
      dim: ['koparen-kanpoko-geruza', 'koparen-barneko-geruza', 'erretinaren-barrunbea'],
      names: [
        { id: 'koparen-kanpoko-geruza', text: 'Kanpoko geruza' },
        { id: 'koparen-barneko-geruza', text: 'Barneko geruza', from: 0.3 },
        { id: 'erretinaren-barrunbea', text: 'Erretinaren barneko eremua', sub: 'garapenean galduko da', from: 0.6 },
      ],
      note: 'Ikusmen kopan bi geruza bereizten dira: barnekoa eta kanpokoa, eta bien artean erretinaren barneko eremua/barrunbea (koparen muturrean), garapenean galduko dena. Geroago hauetatik erretinaren geruzak aterako dira',
      plainNote: 'Ikusmen kopan bi geruza bereizten dira: barnekoa eta kanpokoa, eta bien artean erretinaren barneko eremua, garapenean galduko dena',
    },
    {
      cam: OPEN(3.8, [-0.2, 0, 0], -60, 10),
      glide: 0.08,
      dim: ['kristalino-xixkua', 'ikusmen-kopa'],
      names: [{ id: 'kristalino-xixkua', text: 'Kristalino-xixkua', sub: '5. astea: ektodermotik askatuta (urdina)' }],
      note: 'Kristalinoaren hobitxoa ikusmen kopan barneratzen da, kanpoko ektodermotik askatu eta xixku bat sortuz 5. astean: kristalino-xixkua (urdinez, kanpoko ektodermotik datorrelako). Koparen barnean kokatzen da',
    },
    {
      to: { cut: 0 },
      run: [0.05, 0.45],
      cam: RIGHT24(5.4, [0.35, -0.2, 0], -70, -38),
      glide: 0.1,
      dim: ['ildo-koroidea', 'ikusmen-kopa', 'ikusmen-pedikulua'],
      names: [
        { id: 'ikusmen-pedikulua', text: 'Pedikulua' },
        { id: 'ildo-koroidea', text: 'Ildo koroidea', sub: 'behekaldean: kopa eta pedikulua irekita', from: 0.5 },
      ],
      note: 'Hasieran ikusmen kopa behekaldetik irekita dago: ildo bat du, pedikulu eta kopa mailan, ildo koroidea',
    },
    {
      to: { hyal: 1 },
      run: [0.05, 0.75],
      cam: RIGHT24(5.4, [0.35, -0.2, 0], -70, -38),
      glide: 0.05,
      dim: ['arteria-hialoidea', 'ildo-koroidea', 'kristalino-xixkua'],
      names: [
        { id: 'ildo-koroidea', text: 'Ildo koroidea' },
        { id: 'arteria-hialoidea', text: 'Arteria hialoidea', sub: 'ildotik kristalinora', from: 0.3 },
        { id: 'kristalino-xixkua', text: 'Kristalinoa', from: 0.55 },
      ],
      note: 'Ildo horretatik arteria hialoidea pasatzen da, eta ildotik luzatzen da kristalinoa (eta erretina) odoleztatzeko',
      plainNote: 'Ildo horretatik arteria hialoidea pasatzen da, eta ildotik luzatzen da kristalinoa odoleztatzeko',
    },
    {
      cam: RIGHT24(4.2, [1.7, -0.05, 0], 62, -8),
      glide: 0.12,
      dim: ['pedikuluaren-kanpoko-geruza', 'pedikuluaren-barneko-geruza', 'arteria-hialoidea'],
      names: [
        { id: 'pedikuluaren-kanpoko-geruza', text: 'Pedikuluaren kanpoko geruza' },
        { id: 'pedikuluaren-barneko-geruza', text: 'Barneko geruza', from: 0.3 },
        { id: 'arteria-hialoidea', text: 'Arteria hialoidea', sub: 'behean, ildoan', from: 0.55 },
        { id: 'ildo-koroidea', text: 'Ildo koroidea', from: 0.7 },
      ],
      note: 'Pedikuluan, zeharka moztuta, 3 geruza ikusten dira: kanpoko geruza, barneko geruza eta, behekaldean, arteria hialoidea (ildo koroidetik pasatzen dena)',
    },
    {
      to: { fis: 0 },
      run: [0.1, 0.8],
      cam: RIGHT24(5.4, [0.35, -0.2, 0], -70, -38),
      glide: 0.12,
      dim: ['ildo-koroidea', 'ikusmen-kopa', 'arteria-hialoidea'],
      names: [{ id: 'ikusmen-kopa', p: 'ildo-itxia', text: 'Ildoa itxita', sub: '7. astea', from: 0.5 }],
      note: 'Hasieran irekita zegoen ildoa garapenaren 7. astean ixten da',
    },
  ],
};
export const Cup24 = poseStage24(specCup, cup);

// ———————————————————————— 2.1 Kristalinoa ————————————————————————

const LENS_CAM = (dist = 3.6, yaw = 4) => SEC(dist, [-2.25, -0.05, F], yaw, 5);
export const S_LENS = [0, 0.17, 0.34, 0.5, 0.67, 0.84] as const;
const specLens: StageSpec<ForePose, ForeOpts> = {
  S: S_LENS,
  over: (t, at, p, pts) => {
    if (t >= S_LENS[4]) return null;
    if (t < S_LENS[2]) return p.lens > 1 ?
      <MotionPath at={at} points={[pts['lens-surface'], pts['lens-pole']]} color="#ffe496" /> : null;
    return <MotionPath at={at} points={[pts['fibre-base'], pts['fibre-edge']]} color="#ffe496" />;
  },
  pose: { ...FORE0, ves: 1, inv: 0.55, lens: 0.3 },
  opts: {},
  site: SITE24.fore,
  arrive: 'Ebakira itzuli gara, begiaren aurrekaldera: kristalinoa',
  caption: 'Enbrioiaren buruaren zeharkako ebakia, eskuineko begiaren aurrekaldea hurbiletik (3D eredua): azala zure ezkerrean, kopa eskuinean',
  key: [
    { color: C24.ecto, text: 'azaleko ektodermoa' },
    { color: C24.lens, text: 'kristalinoa (horma)' },
    { color: C24.fibre, text: 'kristalino zuntzak' },
    { color: C24.retina, text: 'ikusmen kopa' },
  ],
  steps: [
    {
      to: { lens: 2, inv: 0.8 },
      run: [0.45, 0.95],
      cam: LENS_CAM(3.4),
      fit: false,
      glide: 0.1,
      dim: ['kristalinoaren-plaka', 'kristalinoaren-hobitxoa', 'ikusmen-kopa'],
      names: [
        { id: 'kristalinoaren-plaka', text: 'Kristalinoaren plakoda', from: 0.6 },
        { id: 'kristalinoaren-hobitxoa', text: 'Kopa barnerantz sartzen', from: 0.64 },
      ],
      note: 'Hasieran kristalinoaren plakoda eratzen da kanpoko ektodermoan, eta ikusmen koparantz sartzen da',
    },
    {
      to: { lens: 3, inv: 1 },
      run: [0.05, 0.85],
      cam: LENS_CAM(3.2),
      fit: false,
      glide: 0.06,
      dim: ['kristalino-xixkua', 'azaleko-ektodermoa', 'ikusmen-kopa'],
      names: [{ id: 'kristalino-xixkua', text: 'Kristalinoaren xixkua', sub: '5. astea: ektodermotik askatuta, kopa barnean', from: 0.6 }],
      note: 'Sakontzean bi muturrak fusionatzen dira; ektodermotik askatu eta kristalinoaren xixkua eratzen da, koparen barnean (5. astean)',
      plainNote: 'Ektodermotik askatu eta kristalinoaren xixkua eratzen da, koparen barnean (5. astean)',
    },
    {
      to: { fibre: 0.4 },
      run: [0.15, 0.85],
      cam: LENS_CAM(2.8),
      fit: false,
      glide: 0.08,
      dim: ['kristalino-zuntzak', 'kristalino-xixkua', 'kristalinoaren-barrunbea'],
      names: [
        { id: 'kristalinoaren-barrunbea', text: 'Barnealdea hutsik', sub: 'gero betetzen doa' },
        { id: 'kristalino-zuntzak', text: 'Hasierako kristalino zuntzak', sub: 'atzeko hormatik aurrerantz', from: 0.45 },
      ],
      note: 'Hasieran xixkuaren barnealdea hutsik dago, baina gero betetzen doa: atzeko hormako zelulak aurrerantz mugitzen dira, hasierako kristalino zuntzak eratuz (itxura luzanga)',
    },
    {
      to: { fibre: 1 },
      run: [0.05, 0.8],
      cam: LENS_CAM(2.8),
      fit: false,
      glide: 0.04,
      dim: ['kristalino-zuntzak', 'kristalinoa'],
      names: [{ id: 'kristalino-zuntzak', text: 'Zuntzak aurreko hormaraino', sub: '7. astea: kristalino trinkoa', from: 0.6 }],
      note: 'Zuntzek aurreko hormarekin topo egiten dute eta kristalino guztia zuntzez betetzen da: ez dago xixkurik, kristalinoa trinkoa da. 7. astean atzeko hormako zuntz guztiak aurreko hormara heldu dira',
    },
    {
      to: { sec: 1 },
      run: [0.1, 0.8],
      cam: LENS_CAM(2.8),
      fit: false,
      glide: 0.04,
      dim: ['zuntz-sekundarioak', 'kristalinoa'],
      names: [{ id: 'zuntz-sekundarioak', text: 'Zuntz sekundarioak', sub: 'bizitza osoan, batez ere erdikaldean', from: 0.4 }],
      note: 'Kristalino zuntz berriak bizitza osoan garatzen dira: zuntz kristalino sekundarioak, kristalinoa betetzeko (batez ere erdikaldean)',
    },
    {
      to: { cat: 1 },
      run: [0.15, 0.75],
      cam: LENS_CAM(2.8),
      fit: false,
      glide: 0.04,
      dim: ['katarata', 'kristalinoa'],
      names: [
        { id: 'zuntz-sekundarioak', text: 'Zuntz sekundarioak', sub: 'opako bihurtuta' },
        { id: 'katarata', text: 'Katarata', sub: 'gardentasuna galduta: lauso', from: 0.45 },
      ],
      note: 'Zuntz sekundarioak ondo garatzen ez badira edo opako bihurtzen badira, kristalinoak gardentasuna galtzen du eta lauso ikusten dugu: kataratak (batez ere nagusietan; kirurgiaz erraz konpontzen dira). Zuntzek zuzenak izan behar dute gardenak izateko',
    },
  ],
};
export const Lens24 = poseStage24(specLens, fore);

// ———————————————————————— 3.1 Erretina ————————————————————————

const CAP_RET = 'Begiaren atzeko hormaren zati txiki bat zeharka moztuta (3D eredua): koroidea zure ezkerrean, gorputz beirakara eskuinean; argia eskuinetik sartzen da';
const RCAM = (dist = 6.2, target: V3 = [0, 0, 0], yaw = -88, elev = 6) => RIGHT24(dist, target, yaw, elev);
const KEY_RET = [
  { color: C24.pigment, text: 'pigmentu geruza (koparen kanpoko geruza)' },
  { color: C24.retina, text: 'erretina (koparen barneko geruza)' },
  { color: C24.ganglion, text: 'zelula ganglionarrak; axoiak horiz' },
  { color: C24.choroid, text: 'koroidea' },
];
export const S_RET = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.88] as const;
const specRet: StageSpec<RetinaPose, RetinaOpts> = {
  S: S_RET,
  pose: { ...RETINA0 },
  opts: {},
  site: SITE24.retina,
  arrive: 'Begiaren atzeko hormara hurbildu gara: erretina zeharka',
  caption: CAP_RET,
  key: KEY_RET,
  steps: [
    {
      cam: RCAM(),
      glide: 0.1,
      dim: ['pigmentu-geruza', 'koparen-barneko-geruza', 'erretinaren-barrunbea'],
      names: [
        { id: 'pigmentu-geruza', text: 'Kanpoko geruza', sub: 'pigmentodun zelulak: pigmentu geruza (marroia)' },
        { id: 'erretinaren-barrunbea', text: 'Erretinaren barrunbea', from: 0.35 },
        { id: 'koparen-barneko-geruza', text: 'Barneko geruza', sub: 'erretina', from: 0.55 },
      ],
      note: 'Hasieran ikusmen kopan bi geruza daude: barnekoa eta kanpokoa. Kanpoko geruzan pigmentodun zelulak eratzen dira, pigmentu geruza (marroiz, ez lila, pigmentua dutelako)',
    },
    {
      to: { nb: 1 },
      run: [0.1, 0.75],
      cam: RCAM(5.4, [0.1, 0, 0]),
      glide: 0.06,
      dim: ['neuroblastoak', 'koparen-barneko-geruza'],
      names: [
        { id: 'koparen-barneko-geruza', text: 'Barneko geruza' },
        { id: 'neuroblastoak', text: 'Neuroblastoak', sub: '5. astea: neuro-epitelioa', from: 0.35 },
      ],
      note: 'Barneko geruzan, 5. astean, neuroblastoak eratzen dira (gero neuronak): hor eratuko dira erretinako zelula mota guztiak. Neuroblastoek neuro-epitelioa osatzen dute',
    },
    {
      to: { space: 0 },
      run: [0.1, 0.75],
      cam: RCAM(4.4, [-0.6, 0, 0]),
      glide: 0.08,
      dim: ['pigmentu-geruza', 'erretina', 'erretinaren-barrunbea'],
      names: [
        { id: 'pigmentu-geruza', text: 'Bi geruzak kontaktu estuan', sub: '9. astea', from: 0.5 },
      ],
      note: 'Apunteek «fusioa» aipatzen dute 9. astean. Pigmentu geruzak eta erretina neurosentsorialak elkar ukitzen dute eta barrunbea desagertu da. Geruzak banandu egin daitezke. Erretina oraindik ez da guztiz heldu',
      plainNote: 'Apunteek «fusioa» aipatzen dute 9. astean. Pigmentu geruzak eta erretina neurosentsorialak elkar ukitzen dute, baina banandu egin daitezke. Erretina oraindik ez da guztiz heldu',
    },
    {
      to: { split: 1 },
      run: [0.1, 0.75],
      cam: RCAM(5.4, [0.1, 0, 0]),
      glide: 0.06,
      dim: ['kanpoko-neuroblasto-geruza', 'barneko-neuroblasto-geruza'],
      names: [
        { id: 'kanpoko-neuroblasto-geruza', text: 'Kanpoko neuroblasto geruza', from: 0.6 },
        { id: 'barneko-neuroblasto-geruza', text: 'Barneko neuroblasto geruza', from: 0.66 },
      ],
      note: 'Erretina bi geruzatan antolatzen da: barneko eta kanpoko neuroblasto geruzetan',
    },
    {
      to: { diff: 0.7 },
      run: [0.1, 0.8],
      cam: RCAM(5.4, [0.1, 0, 0]),
      glide: 0.04,
      dim: ['pigmentu-geruza', 'erretina', 'zelula-ganglionarrak', 'zelula-bipolarrak'],
      names: [
        { id: 'erretina', text: '3. hilabetea: erretina eratuta', sub: 'neuroblastorik ez: zelulak bereiztuta' },
        { id: 'pigmentu-geruza', text: 'Kanpoaldean pigmentua', from: 0.4 },
      ],
      note: '3. hilabetean erretina jada eratuta dago: ez dago neuroblastorik, zelulak bereiztuta daude. Kanpoaldeko geruzan pigmentua; barnekaldean begiko beste zelula guztiak',
    },
    {
      to: { diff: 1, axons: 1 },
      run: [0.05, 0.85],
      cam: RCAM(5.2, [0.35, -0.2, 0]),
      glide: 0.06,
      dim: ['zelula-ganglionarrak', 'nerbio-zuntzen-geruza', 'nerbio-optikoa'],
      names: [
        { id: 'barneko-neuroblasto-geruza', text: 'Barneko neuroblasto geruza' },
        { id: 'zelula-ganglionarrak', text: 'Zelula ganglionarrak', sub: 'hemendik', from: 0.2 },
        { id: 'nerbio-zuntzen-geruza', text: 'Nerbio zuntzen geruza', sub: 'haien axoiak', from: 0.4 },
        { id: 'nerbio-optikoa', text: 'Ikusmen nerbiora (II)', sub: 'burmuinera', from: 0.7 },
      ],
      note: 'Barneko neuroblasto geruzatik zelula ganglionarrak eratzen dira, benetan ikusmenean parte hartzen duten neuronak; haien axoiek nerbio zuntzen geruza eratzen dute, eta axoi horiek ikusmen nerbioa (II. bikote kraneala), burmuinera',
    },
    {
      to: { glauc: 1 },
      run: [0.1, 0.8],
      cam: RCAM(4.6, [0.4, 0.1, 0]),
      glide: 0.06,
      dim: ['zelula-ganglionarrak'],
      names: [{ id: 'zelula-ganglionarrak', text: 'Kaltetuz gero ez dira erregeneratzen', sub: 'glaukoma: eremu horretako informazioa ez da heltzen', from: 0.35 }],
      note: 'Zelula ganglionarrak ezinbestekoak dira ikusmenerako: kaltetuz gero ez dira erregeneratzen (glaukoman bezala), eta ikusmen eremu bateko informazioa ez da burmuinera heltzen',
    },
  ],
};
export const Retina24 = poseStage24(specRet, retina);

// ———————————————————————— 3.1.1 Konoak eta bastoiak ————————————————————————

export const S_PHOTO = [0, 0.2, 0.4, 0.6, 0.8] as const;
const specPhoto: StageSpec<RetinaPose, RetinaOpts> = {
  S: S_PHOTO,
  over: (t, at, p) => {
    if (t < S_PHOTO[2] || t >= S_PHOTO[4]) return null;
    const response = t >= S_PHOTO[3];
    return <>
      <MotionPath at={at} points={travelled(incidentLight, response ? 1 : p.light)} color="#ffdf72" opacity={response ? 0.55 : 1}/>
      {response && <MotionPath at={at} points={travelled(retinalSignal, p.signal)} color={SIGNAL_COLOR}/>}
    </>;
  },
  pose: { ...RETINA0, space: 0, nb: 1, split: 1, diff: 1, axons: 1 },
  opts: {},
  site: SITE24.retina,
  arrive: 'Erretina berean, 6. hilabetera: foto-hartzaileak',
  caption: CAP_RET,
  key: [
    { color: C24.rod, text: 'bastoiak' },
    { color: C24.cone, text: 'konoak (3 familia: urdina, gorria, berdea)' },
    { color: C24.bipolar, text: 'zelula bipolarrak' },
    { color: C24.ganglion, text: 'zelula ganglionarrak' },
    { color: C24.light, text: 'argia' },
    { color: SIGNAL_COLOR, text: 'nerbio-seinalea' },
  ],
  steps: [
    {
      to: { photo: 1 },
      run: [0.1, 0.8],
      cam: RCAM(4.4, [-0.6, 0, 0]),
      glide: 0.1,
      dim: ['konoak', 'bastoiak', 'foto-hartzaileak', 'kanpoko-neuroblasto-geruza'],
      names: [
        { id: 'kanpoko-neuroblasto-geruza', text: 'Kanpoko neuroblasto geruza' },
        { id: 'foto-hartzaileak', text: 'Foto-hartzaileak', sub: '6. hilabetea, hemendik', from: 0.3 },
        { id: 'konoak', text: 'Konoak', from: 0.5 },
        { id: 'bastoiak', text: 'Bastoiak', from: 0.6 },
      ],
      note: 'Kanpoko neuroblasto geruzatik 6. hilabetean foto-hartzaileak ateratzen dira: kono eta bastoien nukleoak. Argiaren informazioa hartzen duten zelulak dira',
      plainNote: 'Kanpoko neuroblasto geruzatik 6. hilabetean kono eta bastoien nukleoak ateratzen dira. Argiaren informazioa hartzen duten zelulak dira',
    },
    {
      to: { cones: 1 },
      run: [0.2, 0.8],
      cam: RCAM(3.6, [-0.7, 0.1, 0]),
      glide: 0.06,
      dim: ['konoak', 'bastoiak'],
      names: [
        { id: 'bastoiak', text: 'Bastoiak', sub: 'zuri-beltzez, gauez (argi gutxirekin)' },
        { id: 'konoak', text: 'Konoak', sub: 'koloreak, egunez: urdinak, gorriak, berdeak', from: 0.4 },
      ],
      note: 'Bastoiak zuri-beltzez eta gauez ikusteko (koloreak ez, baina argi gutxiagorekin); konoak koloreak ikusteko egunez: hiru familia, pigmentuen arabera (urdinak, gorriak eta berdeak)',
    },
    {
      to: { light: 1, flow: 8 },
      key: [{ color: C24.light, text: 'argia' }, { color: C24.cone, text: 'konoak' }, { color: C24.rod, text: 'bastoiak' }],
      run: [0.05, 0.95],
      cam: RCAM(6.7, [0, 0.12, 0], -90, 0),
      fit: false,
      glide: 0.08,
      dim: ['argi-izpiak', 'konoak', 'bastoiak', 'erretina'],
      names: [
        { id: 'argi-izpiak', text: 'Argia', sub: 'erretina zeharkatzen du' },
        { id: 'erretina', text: 'Erretina gardena', from: 0.3 },
        { id: 'konoak', text: 'Konoak', from: 0.45 },
        { id: 'bastoiak', text: 'Bastoiak', sub: 'pigmentu-epitelioa ukitzen dute', from: 0.6 },
      ],
      note: 'Begiaren aurreko egiturak ez ezik, erretina bera ere gardena izan behar da: argiak erretina zeharkatzen du foto-hartzaileetara heltzeko. Konoen eta bastoien kanpoko segmentuek pigmentu epitelioa ukitzen dute',
      plainNote: 'Begiaren aurreko egiturak ez ezik, erretina bera ere gardena izan behar da: argiak erretina zeharkatzen du foto-hartzaileetara heltzeko',
      plainNames: [{ id: 'argi-izpiak', text: 'Argia', sub: 'erretina zeharkatzen du' }],
    },
    {
      to: { light: 0, signal: 1, flow: 16 },
      key: [{ color: C24.light, text: 'argia' }, { color: SIGNAL_COLOR, text: 'nerbio-seinalea' }],
      run: [0.05, 0.95],
      cam: RCAM(6.7, [0, 0.12, 0], -90, 0),
      fit: false,
      glide: 0.06,
      dim: ['informazioa', 'zelula-bipolarrak', 'zelula-ganglionarrak', 'konoak', 'nerbio-zuntzen-geruza'],
      names: [
        { id: 'barneko-nukleo-geruza', text: 'Barneko nukleo geruza' },
        { id: 'zelula-bipolarrak', text: 'Zelula bipolarrak', sub: 'seinalea ganglionarrei pasatzen diete', from: 0.25 },
        { id: 'zelula-ganglionarrak', text: 'Zelula ganglionarrak', from: 0.45 },
        { id: 'informazioa', text: 'Informazioa', from: 0.6 },
      ],
      note: 'Argiaren kontrako noranzkoan doa seinalea. Konoa → zelula bipolarra → zelula ganglionarra → axoia.',
    },
    {
      to: { signal: 0, lost: 1 },
      run: [0.1, 0.6],
      cam: RCAM(3.6, [-0.7, 0.1, 0]),
      glide: 0.06,
      dim: ['konoak'],
      names: [{ id: 'konoak', text: 'Kono familia bat galduta', sub: 'daltonismoa (gorri-berde ohikoena; Ishihara laminak)', from: 0.4 }],
      note: 'Kono mota ezberdinak daude kolore ezberdinetako uhinak hartzeko. Familia bat galtzen bada, daltonismoa: koloreak ondo bereizteko ezintasuna. Ohikoenak gorri-berde diskromatopsiak; Ishihara laminen bidez aztertzen dira',
    },
  ],
};
export const Photo24 = poseStage24(specPhoto, retina);

// ———————————————————————— 6. Ikusmen nerbioa ————————————————————————

const SCAM = (dist = 5.2, target: V3 = [0, 0, 0], yaw = -84, elev = 8) => RIGHT24(dist, target, yaw, elev);
export const S_NERVE = [0, 0.25, 0.5, 0.75] as const;
const specNerve: StageSpec<StalkPose, StalkOpts> = {
  S: S_NERVE,
  pose: { ...STALK0 },
  opts: {},
  site: SITE24.stalk,
  over: (_t, at, p) => p.longitudinal > 0 ?
    <MotionPath at={at} points={fasciclePath(p.axons)} color={C24.light} opacity={p.longitudinal} /> : null,
  arrive: 'Ikusmen nerbioaren tokira: pedikulua zeharka moztuta',
  caption: 'Ikusmen pedikulua (gero ikusmen nerbioa) zeharka moztuta (3D eredua): ildo koroidea behean',
  key: [
    { color: '#7a6ad8', text: 'pedikuluaren kanpoko geruza' },
    { color: C24.retina, text: 'pedikuluaren barneko geruza' },
    { color: C24.nerve, text: 'axoiak (zelula ganglionarretatik)' },
    { color: C24.artery, text: 'arteria (hialoidea → erretinaren erdikoa)' },
    { color: C24.vein, text: 'erretinaren erdiko zaina' },
  ],
  steps: [
    {
      cam: SCAM(),
      glide: 0.1,
      dim: ['ildo-koroidea', 'arteria-hialoidea', 'axoiak', 'ikusmen-pedikulua'],
      names: [
        { id: 'ikusmen-pedikulua', text: 'Ikusmen pedikulua', sub: 'hemen eratuko da nerbioa' },
        { id: 'ildo-koroidea', text: 'Ildo koroidea', sub: 'behean irekita', from: 0.2 },
        { id: 'arteria-hialoidea', text: 'Arteria hialoidea', sub: 'ildo koroidean', from: 0.3 },
        { id: 'axoiak', text: 'Axoi gutxi batzuk', from: 0.55 },
      ],
      note: 'Ikusmen nerbioa ikusmen koparen pedikuluan eratzen da. Hasieran pedikuluak ildo koroidea zuen, eta barnean arteria hialoidea, axoi gutxi batzuz inguratuta',
    },
    {
      to: { axons: 0.5, longitudinal: 1 },
      cutFirst: 'longitudinal',
      run: [0.28, 0.85],
      cam: SCAM(8, [0, 0, 0], -25, 9),
      glide: 0.07,
      caption: 'Ikusmen pedikulua luzetara. Ezkerrean, erretina. Eskuinean, burmuinerako bidea.',
      key: [
        { color: C24.retina, text: 'erretina' },
        { color: C24.ganglion, text: 'zelula ganglionarrak' },
        { color: C24.nerve, text: 'axoiak' },
      ],
      dim: ['axoiak', 'pedikuluaren-barneko-geruza'],
      names: [{ id: 'axoiak', text: 'Zelula ganglionarren axoiak', sub: 'batuta, burmuinerantz', from: 0.43 }],
      note: 'Erretinako zelula ganglionarren axoiak elkarrekin doaz burmuinerantz.',
    },
    {
      to: { axons: 1, fuse: 1, fis: 0, longitudinal: 0 },
      cutFirst: 'longitudinal',
      run: [0.28, 0.9],
      cam: SCAM(),
      glide: 0.07,
      dim: ['axoiak', 'pedikuluaren-kanpoko-geruza', 'pedikuluaren-barneko-geruza', 'nerbio-optikoa'],
      names: [
        { id: 'axoiak', text: 'Axoi gehiago', from: 0.28 },
        { id: 'pedikuluaren-barneko-geruza', text: 'Barneko geruza handitzen', from: 0.35 },
        { id: 'pedikuluaren-kanpoko-geruza', text: 'Kanpoko eta barneko geruzak', sub: 'bat egiten dute', from: 0.4 },
        { id: 'nerbio-optikoa', text: 'Ikusmen nerbioa', sub: 'axoiez beteta', from: 0.6 },
      ],
      note: 'Zelula ganglionarrak garatu ahala gero eta axoi gehiago agertzen dira; barneko geruza handitzen doa, eta kanpoko eta barneko geruzak fusionatu eta axoiez betetzen dira',
    },
    {
      to: { hyal: 0, central: 1 },
      run: [0.1, 0.8],
      cam: SCAM(4.2, [0, -0.15, 0]),
      glide: 0.06,
      dim: ['erretinaren-erdiko-arteria', 'erretinaren-erdiko-zaina', 'arteria-hialoidea'],
      names: [
        { id: 'erretinaren-erdiko-arteria', text: 'Erretinaren erdiko arteria', sub: 'arteria hialoidea zegoen tokitik', from: 0.45 },
        { id: 'erretinaren-erdiko-zaina', text: 'Erretinaren erdiko zaina', from: 0.6 },
      ],
      note: 'Arteria hialoidea desagertzean beste arteria bat pasatzen da nerbioaren barnetik: erretinaren erdiko arteria (arteria zentrala), erretinaren erdiko zainaz lagunduta',
    },
  ],
};
export const Nerve24 = poseStage24(specNerve, stalk);
