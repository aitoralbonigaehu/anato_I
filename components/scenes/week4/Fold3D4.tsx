'use client';

import { orbit, poseStage as poseStage14, type StageSpec } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import { link, type Site } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { FC, FP0, GONE, WHOLE, foldModel, type FoldOpts, type FoldPose } from './fold-model';

/**
 * Topic 4 in 3D, on one embryo (fold-model.ts): the disc of topic 3 folding into the body, its neural plate closing
 * into the tube, and the three brain vesicles. The stages share the model and its site, so the camera never cuts and
 * the body runs on from one stage to the next.
 */

export const CONT4 = 'laugarren-astea';
const SITE4: Site = { key: 'fold4', place: link('trunk', 1, [0, 0, 0], [0, 0, 0]) };

type Spec = StageSpec<FoldPose, FoldOpts>;

const AXES = {
  up: 'dortsala',
  front: 'kaudala',
  side: 'eskuina',
  sideDir: [1, 0, 0] as V3,
  edges: { up: 'Dortsala (bizkarra)', down: 'Bentrala (sabela)', front: 'Kaudala (buztana)', back: 'Kraneala (burua)', side: 'Eskuina', otherSide: 'Ezkerra' },
};

const cam = (yaw: number, elev: number, dist: number, target: V3 = [0, 0, 0]) => orbit(yaw, elev, dist, target, [0, 0]);

const stage4 = (spec: Spec) => poseStage14<FoldPose, FoldOpts>({ right: [236, 468], look: LOOK_V2, fit: false, strictAnchors: true, axes: AXES, site: SITE4, ...spec }, (p, o) => foldModel(p, o), false, CONT4);

const KEY_LAYERS = [
  { color: FC.ecto, text: 'ektodermoa' },
  { color: FC.axial, text: 'mesodermoa' },
  { color: FC.endo, text: 'endodermoa' },
  { color: FC.extra, text: 'enbrioi kanpoko mesodermoa' },
] as const;

// ———————————————————————————— the two folds ————————————————————————————

/** Near half gone: the sagittal section. Both cut at a station: the transverse one. */
const SAG = { near: GONE, far: WHOLE };
const trans = (k: number) => ({ near: k, far: k });

export const S_FOLD = [0, 0.08, 0.3, 0.44, 0.56, 0.66, 0.72, 0.745, 0.8, 0.88] as const;

const FOLD: Spec = {
  S: S_FOLD,
  pose: { ...FP0, near: 0, neu: 0.16 },
  opts: {},
  caption: 'Hiru orriko diskoa 3Dn tolesten: ebaki sagitala eta zeharkakoa bloke berean',
  key: KEY_LAYERS,
  keyTitle: 'Geruzak',
  steps: [
    {
      to: { head: 0.3, tail: 0.27, lat: 0.3, neu: 0.3, som: 0.3 },
      run: [0.05, 0.95],
      cam: cam(-44, 26, 6.6, [0, -0.25, 0.05]),
      names: [
        { id: 'tolestura-kraneokaudala', sub: 'burua eta buztana' },
        { id: 'tolestura-laterala', sub: 'alboko ertzak' },
      ],
      note: 'Bi tolespenak ALDI BEREAN: buru-buztanak eta alboko ertzak bentralera doaz',
    },
    {
      to: { head: 0.66, tail: 0.46, lat: 0.46, neu: 0.6, som: 0.5, ves: 0.2, near: GONE },
      run: [0.04, 0.85],
      cam: cam(-84, 6, 5.8, [0, -0.5, -0.45]),
      glide: 0.05,
      dim: ['mintz-bukofaringeoa', 'bihotz-hodia', 'barrunbe-perikardikoa', 'aurreko-hestea'],
      names: [
        { id: 'mintz-bukofaringeoa', from: 0.1 },
        { id: 'bihotz-hodia', sub: 'mintzaren aurretik, haren azpira', from: 0.2 },
        { id: 'barrunbe-perikardikoa', from: 0.3 },
        { id: 'aurreko-hestea', from: 0.55 },
      ],
      note: 'Buruaren tolespena: mintz bukofaringeoa eta bihotz-eremua diskoaren ertzetik buruaren azpira biratzen dira',
    },
    {
      to: { head: 0.72, tail: 0.74, lat: 0.56, neu: 0.72, som: 0.7, ves: 0.3 },
      run: [0.06, 0.85],
      cam: cam(-98, 6, 5.6, [0, -0.6, 0.3]),
      glide: 0.05,
      dim: ['kloaka-mintza', 'alantoidea', 'finkapen-pedikulua', 'atzeko-hestea'],
      names: [
        { id: 'kloaka-mintza', from: 0.1 },
        { id: 'alantoidea', from: 0.25 },
        { id: 'finkapen-pedikulua', from: 0.35 },
        { id: 'atzeko-hestea', from: 0.55 },
      ],
      note: 'Buztanaren tolespena: kloaka-mintza, alantoidea eta finkapen-pedikulua bentralera',
    },
    {
      to: { ...trans(0.02), head: 0.76, tail: 0.78, lat: 0.74, neu: 0.85, som: 0.8 },
      run: [0.05, 0.9],
      cam: cam(-16, 10, 4.9, [0, -0.4, 0]),
      glide: 0.06,
      dim: ['tolestura-laterala', 'paretako-orria', 'errai-orria'],
      names: [
        { id: 'tolestura-laterala', from: 0.3 },
        { id: 'paretako-orria', sub: 'ektodermoarekin', from: 0.45 },
        { id: 'errai-orria', sub: 'endodermoarekin', from: 0.55 },
        { id: 'somitak', small: true, from: 0.65 },
      ],
      note: 'Zeharkako tolespena: alboko ertzak behera eta erdirantz; bi orrien artean, enbrioi barruko zeloma',
    },
    {
      to: { head: 0.9, tail: 0.9, lat: 0.9, neu: 0.95, som: 0.9, ves: 0.5 },
      run: [0.05, 0.85],
      cam: cam(-18, 6, 6.6, [0, -0.95, 0]),
      glide: 0.06,
      dim: ['hodi-onfalomesenterikoa', 'bitelo-zaku-sekundarioa', 'erdiko-hestea'],
      names: [
        { id: 'erdiko-hestea', text: 'Tarteko hestea', sub: 'erdiko hestea', from: 0.1 },
        { id: 'hodi-onfalomesenterikoa', sub: 'edo hodi bitelinoa', from: 0.35 },
        { id: 'bitelo-zaku-sekundarioa', sub: 'kanpoan geratzen dena', from: 0.5 },
      ],
      note: 'Endodermoa hodi bihurtzen da; tarteko hesteak bitelo zakuarekin lotuta jarraitzen du',
    },
    {
      to: { ...SAG },
      run: [0.02, 0.6],
      cam: cam(-92, 6, 6.6, [0, -0.95, 0.1]),
      glide: 0.06,
      dim: ['finkapen-pedikulua', 'hodi-onfalomesenterikoa'],
      names: [
        { id: 'finkapen-pedikulua', sub: 'orain alde bentralean', from: 0.1 },
        { id: 'hodi-onfalomesenterikoa', small: true, from: 0.5 },
      ],
      // An empty space: its name stands in it (figure 2C).
      marks: [{ p: [0, -1.62, -1.42], text: 'enbrioiaren kanpoko zeloma', dy: 0 }],
      note: 'Finkapen-pedikulua hodi onfalomesenterikoaren ondora iritsi da: zilbor-hestearen hasiera',
    },
    {
      // First the cut slides to a level outside the navel (the amnion steps aside)…
      to: { ...trans(0.36), amn: 0 },
      run: [0, 1],
      cam: cam(-14, 12, 3.1, [0, -0.22, 0.4]),
      glide: 0.025,
      dim: ['tolestura-laterala', 'paretako-orria', 'enbrioi-barruko-zeloma', 'erdiko-hestea'],
      names: [],
      note: 'Maila hau zilborretik kanpo dago: ertzak elkarrengandik gertu',
    },
    {
      // …then the edges meet in it.
      to: { head: 1, tail: 1, lat: 1, neu: 1, som: 1 },
      run: [0.02, 0.6],
      cam: cam(-14, 12, 3.1, [0, -0.22, 0.4]),
      glide: 0.06,
      dim: ['tolestura-laterala', 'paretako-orria', 'enbrioi-barruko-zeloma', 'erdiko-hestea'],
      names: [
        { id: 'tolestura-laterala', text: 'Ertzak elkartuta', sub: 'gorputz-horma bentrala', from: 0.4 },
        { id: 'paretako-orria', from: 0.1 },
        { id: 'enbrioi-barruko-zeloma', from: 0.2 },
        { id: 'erdiko-hestea', text: 'Tarteko hestea', sub: 'erdiko hestea', from: 0.3 },
      ],
      note: 'Zilborretik kanpo, ertzak erdiko lerroan batzen dira: gorputz-horma bentrala itxita',
    },
    {
      to: { ...SAG, ves: 0.8, amn: 1 },
      run: [0.03, 0.75],
      cam: cam(-80, 10, 6.8, [0, -0.85, 0]),
      glide: 0.06,
      dim: ['amnios-barrunbea', 'ektodermoa'],
      names: [
        { id: 'amnios-barrunbea', sub: 'enbrioi osoaren inguruan', from: 0.3 },
        { id: 'ektodermoa', sub: 'kanpoko azala', from: 0.5 },
      ],
      note: 'Amnios barrunbeak enbrioi osoa inguratzen du: likidoan flotatzen geratzen da',
    },
    {
      to: { pits: 1 },
      run: [0.05, 0.6],
      cam: cam(-92, 2, 4.7, [0, -0.55, 0]),
      glide: 0.06,
      dim: ['estomodeoa', 'proktodeoa', 'kloaka', 'mintz-bukofaringeoa', 'kloaka-mintza'],
      names: [
        { id: 'estomodeoa', sub: 'etorkizuneko ahoa', from: 0.15 },
        { id: 'mintz-bukofaringeoa', small: true, from: 0.25 },
        { id: 'proktodeoa', from: 0.4 },
        { id: 'kloaka-mintza', small: true, from: 0.5 },
        { id: 'kloaka', from: 0.55 },
      ],
      note: 'Azaleko ektodermoaren bi sakongune: estomodeoa ahoan, proktodeoa kloaka-mintzaren atzean',
    },
  ],
};

export const Folding3D = stage4(FOLD);

// ———————————————————————————— neurulation ————————————————————————————

const KEY_NEURAL = [
  { color: FC.neural, text: 'ektodermo neurala' },
  { color: FC.ecto, text: 'azaleko ektodermoa' },
  { color: FC.noto, text: 'notokorda' },
  { color: FC.crest, text: 'gandor neurala' },
] as const;

export const S_NEUR = [0, 0.12, 0.3, 0.44, 0.62, 0.68, 0.8, 0.9] as const;

const NEUR: Spec = {
  S: S_NEUR,
  pose: { ...FP0, head: 0.06, tail: 0.06, lat: 0.06, neu: 0, near: 0.3, far: 0.3, amn: 0.26 },
  opts: { plate: true },
  arrive: 'Denboran atzera: diskoa oraindik ia laua da. Orain, haren bizkarrari begira',
  caption: 'Enbrioia bizkarretik eta zeharka moztuta, amniosa ertzean moztuta',
  key: KEY_NEURAL,
  keyTitle: 'Ektodermoa',
  steps: [
    {
      to: { ind: 0.98 },
      run: [0.1, 1],
      cam: cam(-10, 24, 3.2, [0, 0.12, 0.3]),
      dim: ['notokorda', 'plaka-neurala'],
      names: [
        { id: 'notokorda', sub: 'seinaleak gorantz' },
        { id: 'plaka-neurala', sub: 'ektodermoa loditzen', from: 0.35 },
      ],
      note: 'Indukzioa: notokordak gaineko ektodermoari seinaleak bidali, eta plaka neurala sortzen da',
    },
    {
      to: { neu: 0.24, head: 0.12, tail: 0.1, lat: 0.1, som: 0.25 },
      run: [0.08, 0.85],
      cam: cam(-8, 50, 4.9, [0, 0.1, -0.1]),
      glide: 0.05,
      dim: ['ildo-neurala', 'plaka-neurala'],
      names: [
        { id: 'ildo-neurala', sub: 'erdiko lerroan', from: 0.3 },
        { id: 'plaka-neurala', small: true },
        { id: 'amnios-barrunbea', text: 'Amnios moztua', small: true, from: 0.5 },
      ],
      note: 'Plakaren erdia sakondu egiten da, buruan zabalago: ildo neurala',
    },
    {
      to: { neu: 0.42, head: 0.2, tail: 0.16, lat: 0.18, som: 0.4 },
      run: [0.08, 0.85],
      cam: cam(-12, 36, 3.8, [0, 0.12, 0.05]),
      glide: 0.05,
      dim: ['tolesdura-neuralak', 'ildo-neurala'],
      names: [
        { id: 'tolesdura-neuralak', sub: 'edo tolespen neurala', from: 0.3 },
        { id: 'ildo-neurala', small: true, from: 0.4 },
      ],
      note: 'Bi ertzak altxatu eta elkarrengana hurbiltzen dira: tolesdura neuralak',
    },
    {
      to: { neu: 0.76, head: 0.3, tail: 0.24, lat: 0.28, som: 0.7 },
      run: [0.08, 0.92],
      cam: cam(-6, 56, 5.1, [0, 0.05, -0.15]),
      glide: 0.05,
      dim: ['hodi-neurala', 'tolesdura-neuralak', 'neuroporo-kraneala', 'neuroporo-kaudala'],
      names: [
        { id: 'hodi-neurala', from: 0.45 },
        { id: 'somitak', small: true, from: 0.3 },
      ],
      note: 'Fusioa lepoan hasi eta bi norabidetan zabaltzen da, kremailera bat bezala',
    },
    {
      to: { near: 0.0, far: 0.0, crest: 0.3 },
      run: [0.02, 0.6],
      cam: cam(-8, 14, 1.9, [0, 0.0, 0.0]),
      glide: 0.03,
      dim: ['gandor-neurala'],
      names: [
        { id: 'gandor-neurala', sub: 'ertzetatik askatuta', from: 0.1 },
        { id: 'hodi-neurala', small: true, from: 0.5 },
      ],
      note: 'Fusio-lekuan, ertzetako zelulak ektodermotik askatzen dira: gandor neurala',
    },
    {
      to: { neu: 0.82, crest: 0.42 },
      run: [0.05, 0.6],
      cam: cam(-16, 22, 2.1, [0, 0.02, -0.05]),
      glide: 0.05,
      dim: ['hodi-neurala', 'azaleko-ektodermoa'],
      names: [
        { id: 'hodi-neurala', sub: 'itxita', from: 0.1 },
        { id: 'azaleko-ektodermoa', sub: 'gainean, jarraitua', from: 0.3 },
        { id: 'notokorda', small: true, from: 0.45 },
      ],
      note: 'Maila honetan hodia itxita dago eta azaleko ektodermoak estaltzen du',
    },
    {
      to: { crest: 1, lat: 0.34 },
      run: [0.05, 0.95],
      cam: cam(-8, 12, 1.8, [0, -0.02, 0.0]),
      glide: 0.05,
      dim: ['gandor-neurala'],
      names: [
        { id: 'gandor-neurala', sub: 'alboetara eta beherantz', from: 0.2 },
        { id: 'somitak', small: true, from: 0.4 },
        { id: 'azaleko-ektodermoa', small: true, from: 0.5 },
      ],
      note: 'Gandor neuraleko zelulak mesodermoan barrena migratzen hasten dira',
    },
    {
      to: { near: WHOLE, far: WHOLE, neu: 0.86, som: 1, head: 0.36, tail: 0.3, glass: 0.45 },
      run: [0.02, 0.6],
      cam: cam(0, 76, 6.9, [0, -0.1, -0.12]),
      glide: 0.06,
      dim: ['neuroporo-kraneala', 'neuroporo-kaudala'],
      names: [
        { id: 'neuroporo-kraneala', text: 'Aurreko neuroporoa', sub: 'kraneala, ≈25. egunean itxi', from: 0.3 },
        { id: 'neuroporo-kaudala', text: 'Atzeko neuroporoa', sub: 'kaudala, ≈28. egunean itxi', from: 0.5 },
        { id: 'bihotz-goragunea', small: true, from: 0.4 },
        { id: 'entzumen-plakoda', text: 'Belarri plakoda', small: true, from: 0.46 },
      ],
      note: 'Bi muturrak amnios barrunbera irekita: neuroporoak',
    },
  ],
};

export const Neurulation3D = stage4(NEUR);

// ———————————————————————————— the brain vesicles ————————————————————————————

const KEY_BRAIN = [
  { color: '#4f8df0', text: 'prosentzefaloa' },
  { color: '#58b4e8', text: 'mesentzefaloa' },
  { color: '#8a7cf0', text: 'erronbentzefaloa' },
  { color: FC.neural, text: 'ornomuina' },
] as const;

export const S_VES = [0, 0.08, 0.24, 0.4, 0.58, 0.75] as const;

const VES: Spec = {
  S: S_VES,
  pose: { ...FP0, head: 1, tail: 1, lat: 1, neu: 1, som: 1, amn: 0, glass: 0.4 },
  opts: {},
  arrive: 'Enbrioia tolestuta eta hodi neurala itxita: azala garden, hodia barruan',
  caption: '28. eguneko enbrioia ezkerretik, gorputza gardena: hodi neural osoa',
  key: KEY_BRAIN,
  keyTitle: 'Hodi neurala',
  steps: [
    {
      to: { glass: 1, ves: 0.45 },
      run: [0, 1],
      cam: cam(-76, 14, 4.8, [0, -0.5, 0]),
      names: [{ id: 'hodi-neurala', p: 'ornomuina' }],
      note: 'Hodi neural osoa enbrioiaren barruan; alde zefalikoa zabaltzen hasten da',
    },
    {
      to: { ves: 1 },
      run: [0, 0.5],
      cam: cam(-72, 6, 3.7, [0, -0.5, -0.6]),
      glide: 0.05,
      dim: ['prosentzefaloa'],
      names: [{ id: 'prosentzefaloa', sub: 'aurreko entzefaloa', from: 0.1 }],
      note: 'Prosentzefaloa: zabalkuntzarik zefalikoena',
    },
    {
      cam: cam(-92, 14, 3.6, [0, -0.45, -0.6]),
      glide: 0.05,
      dim: ['mesentzefaloa'],
      names: [{ id: 'mesentzefaloa', sub: 'erdiko entzefaloa', from: 0.05 }, { id: 'prosentzefaloa', small: true }],
      note: 'Mesentzefaloa: prosentzefaloaren eta erronbentzefaloaren artean',
    },
    {
      cam: cam(-84, 26, 3.8, [0, -0.4, -0.45]),
      glide: 0.05,
      dim: ['erronbentzefaloa'],
      names: [{ id: 'erronbentzefaloa', sub: 'atzeko entzefaloa', from: 0.05 }, { id: 'mesentzefaloa', small: true }, { id: 'prosentzefaloa', small: true }],
      note: 'Erronbentzefaloa: ornomuinarekin jarraia',
    },
    {
      cam: cam(-70, 20, 4.2, [0, -0.45, -0.3]),
      glide: 0.05,
      dim: ['prosentzefaloa', 'mesentzefaloa', 'erronbentzefaloa'],
      names: [{ id: 'prosentzefaloa' }, { id: 'mesentzefaloa' }, { id: 'erronbentzefaloa' }],
      note: 'Hiru xixkuak jarraiak dira euren artean eta ornomuinarekin',
    },
    {
      // The body to the right of the names' column, also on an upright tablet.
      cam: cam(-100, 14, 5, [0, -0.5, -0.16]),
      glide: 0.05,
      dim: ['ornomuina'],
      names: [{ id: 'ornomuina', sub: 'askoz estuagoa' }, { id: 'prosentzefaloa', small: true }, { id: 'mesentzefaloa', small: true }, { id: 'erronbentzefaloa', small: true }],
      note: 'Gainerako hodi neurala askoz estuagoa da: ornomuina izango da',
    },
  ],
};

export const Vesicles3D = stage4(VES);
