'use client';

import { sectionMatrix } from '@/lib/three-d/embryo5';
import { chain, link } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { AC, AP0, HERO, acinusModel, type AcinusOpts, type AcinusPose } from './acinus-model';
import { orbit, poseStage, type StageSpec } from './common';
import { LC } from './lung-model';
import { TP0, treeModel, type TreeOpts, type TreePose } from './tree-model';

/**
 * Topic 14, stages 25–26 (the notes' "ARNAS APARATUA"): the bronchial tree branching generation by
 * generation, then its end very enlarged: bronchioles, sacs and capillaries, and one sac sliced open. Seen from the front (the embryo's right on the viewer's left, as the notes' figures).
 */

const FRONT = (target: [number, number, number], dist: number, yaw = -8, elev = 4) => orbit(yaw, elev, dist, target, [0, 0]);

const KT = {
  gut: { color: LC.gut, text: 'aurreko hestea (endodermoa)' },
  resp: { color: LC.resp, text: 'arnas aparatua (endodermoa)' },
  lobe: { color: LC.lobeR, text: 'birikak (lobuluak)' },
  cart: { color: LC.cartilage, text: 'kartilagoa' },
};

export const S25 = [0, 0.18, 0.38, 0.58, 0.78] as const;

const OPEN = 'Bronkio zuhaitza (3D eredua, aurretik; birikak aurretik moztuta)';

const WHERE25 = { th: 1.1, at: [0, 1.75, -1.0] as [number, number, number], scale: 3 };

const spec25: StageSpec<TreePose, TreeOpts> = {
  where: { ...WHERE25, planes: [{ center: [0, 1.4, -0.1], a: [0, 0, 1.4], b: [0, 1.9, 0] }], note: 'Arnas dibertikulua: aurreko hestearen horma bentraletik, bihotzaren atzean; eskuinetik ikusita' },
  S: S25,
  pose: TP0,
  opts: {},
  look: LOOK_V2,
  near: 1,
  fit: false,
  strictAnchors: true,
  caption: 'Arnas hastapena (3D eredua, aurretik: enbrioiaren eskuina zure ezkerrean)',
  key: [KT.gut, KT.resp],
  keyTitle: 'Kolorea',
  steps: [
    {
      to: { bud: 0.3 },
      run: [0.25, 0.85],
      cam: FRONT([0, 1.8, -0.08], 3.1, -90),
      glide: 0.07,
      caption: 'Arnas hastapena (3D eredua, enbrioiaren eskuinetik: aurrea zure eskuinean)',
      names: [
        { id: 'aurreko-hestea', sub: '(aurreko pareta)' },
        { id: 'arnas-hastapena', sub: 'ebaginazio endodermikoa (22. eguna)', from: 0.45 },
      ],
      note: '22. egunean (4. astearen hasieran) aurreko hestearen aurreko paretatik ebaginazio endodermiko bat: arnas aparatuaren hastapena',
    },
    {
      to: { bud: 1, primary: 1 },
      run: [0.12, 0.85],
      cam: FRONT([0, 1.36, 0], 4.1, -14),
      glide: 0.07,
      names: [
        { id: 'arnas-hastapena', sub: 'luzatu egiten da' },
        { id: 'birika-hastapenak', sub: '= bronkio primarioen hastapenak', from: 0.6 },
      ],
      note: 'Luzatu egiten da, eta urrutiko ataletik bi alboko hastapen: birika hastapenak (bronkio primarioen hastapenak). Gero ≈16 aldiz adarkatzen dira',
    },
    {
      to: { secondary: 1, lobes: 1 },
      run: [0.06, 0.7],
      cam: FRONT([0, 0.52, 0], 4.7),
      glide: 0.06,
      caption: OPEN,
      key: [KT.gut, KT.resp, KT.lobe],
      names: [
        { id: 'bronkio-lobarrak', text: 'Bronkio sekundarioak', sub: '5. astea: eskuinean 3, ezkerrean 2', from: 0.15 },
        { id: 'eskuineko-birika', sub: '3 lobulu', from: 0.5 },
        { id: 'ezkerreko-birika', sub: '2 lobulu', from: 0.6 },
      ],
      marks: [
        { p: 'lobulua-R-goiko', text: '1', dy: 5 },
        { p: 'lobulua-R-erdiko', text: '2', dy: 5 },
        { p: 'lobulua-R-beheko', text: '3', dy: 5 },
        { p: 'lobulua-L-goiko', text: '1', dy: 5 },
        { p: 'lobulua-L-beheko', text: '2', dy: 5 },
      ],
      note: '5. astean bronkio sekundarioen hastapenak: eskuinean 3 (3 lobulu), ezkerrean 2 (2 lobulu)',
    },
    {
      to: { tertiary: 1, more: 1, size: 1 },
      run: [0.05, 0.85],
      cam: FRONT([0, 0.12, 0], 6.3, 8, 5),
      glide: 0.06,
      caption: OPEN,
      key: [KT.gut, KT.resp, KT.lobe],
      names: [
        { id: 'bronkio-segmentarioak', text: 'Bronkio tertziarioak', sub: '6. astea: bronkio segmentarioak', from: 0.2 },
        { id: 'bronkio-zuhaitza', sub: '≈16 adarkadura', from: 0.6 },
      ],
      note: 'Aste bat beranduago (6. astea) bronkio tertziarioen hastapenak: lobuluetako segmentuetara hedatzen dira (bronkio segmentarioak)',
    },
    {
      to: { cartilage: 1, ring: 1 },
      run: [0.05, 0.6],
      cam: FRONT([0, 0.62, 0], 7.9),
      glide: 0.06,
      caption: OPEN,
      key: [KT.resp, KT.lobe, KT.cart],
      names: [
        { id: 'laringea', sub: 'faringearen jarraipena', from: 0.2 },
        { id: 'trakea', text: 'Trakea (zintzurrestea)', from: 0.28 },
        { id: 'kartilago-eraztunak', text: 'C itxurako kartilagoak', from: 0.36 },
        { id: 'bronkio-nagusiak', sub: 'birika kanpoan', from: 0.46 },
        { id: 'bronkio-lobarrak', small: true, from: 0.54 },
        { id: 'bronkio-segmentarioak', p: 'segmentarioa-behean', small: true, from: 0.62 },
      ],
      note: 'Laringea → trakea (C itxurako kartilagoak) → bronkio nagusiak (birika kanpoan) → bronkio lobarrak → bronkio segmentarioak (birika barruan)',
    },
  ],
};
export const Tree3D = poseStage(spec25, (pose, opts) => treeModel(pose, opts));

const KA = {
  airway: { color: LC.resp, text: 'bronkioloak (endodermoa)' },
  cart: { color: LC.cartilage, text: 'kartilagoa' },
  sac: { color: AC.sac, text: 'zakuak' },
  cap: { color: LC.capO2, text: 'kapilarrak (errai orria)' },
  one: { color: AC.one, text: 'I. mailakoak' },
  two: { color: AC.two, text: 'II. mailakoak' },
  surf: { color: LC.surf, text: 'surfaktantea' },
  fluid: { color: AC.fluid, text: 'likidoa' },
  mucus: { color: AC.mucus, text: 'mukia' },
};

export const S26 = [0, 0.14, 0.28, 0.42, 0.56, 0.71, 0.86] as const;

const AT = (yaw: number, elev: number, dist: number, target: [number, number, number]) => orbit(yaw, elev, dist, target, [0, 0]);
const INTO = (dist: number, yaw = 6, elev = 9) => AT(yaw, elev, dist, [HERO[0], HERO[1], HERO[2]]);

/**
 * The passage from the whole tree: the camera flies from the last view of `arnas-zuhaitza` down into a segmental
 * bronchus of the right lower lobe (the tree's 6th, running caudally and a little medially, as this model's does),
 * where this model sits about five times enlarged (its bronchus 0.2 wide against the tree's 0.043).
 */
export const SEG_TREE: [number, number, number] = [-0.696, -0.454, 0];
const SEG_ACINUS: [number, number, number] = [-0.3, 3.1, -0.16];

const spec26: StageSpec<AcinusPose, AcinusOpts> = {
  site: { key: 'acinus14', place: chain(sectionMatrix(WHERE25.th, WHERE25.at, [1, 0, 0], [0, 0, -1], WHERE25.scale), link('trunk', 5, SEG_ACINUS, SEG_TREE)) },
  arrive: 'Beheko lobuluko bronkio segmentario batera hurbiltzen gara (oso handituta)',
  S: S26,
  pose: AP0,
  opts: {},
  look: LOOK_V2,
  right: [236, 540],
  fit: false,
  strictAnchors: true,
  caption: 'Bronkio zuhaitzaren bukaera (3D eredua, oso handitua)',
  key: [KA.airway, KA.sac, KA.cap],
  keyTitle: 'Kolorea',
  steps: [
    {
      cam: AT(-8, 3, 7, [-0.2, 2.02, -0.05]),
      glide: 0.07,
      key: [KA.airway, KA.cart],
      names: [
        { id: 'bronkio-segmentarioak', text: 'Bronkio tertziarioa', sub: '14 aldiz gehiago adarkatzen da', small: true },
        { id: 'bukaerazko-bronkioloa', sub: '16. asterako; kartilagorik gabe', from: 0.3 },
        { id: 'kartilago-eraztunak', text: 'Kartilagoa', sub: 'bronkioan bakarrik', small: true, from: 0.55 },
      ],
      note: '16. asterako bukaerazko bronkioloak: jada ez dago kartilagorik',
    },
    {
      to: { resp: 1 },
      run: [0.1, 0.75],
      cam: AT(-6, 4, 4.7, [0, 0.72, 0]),
      glide: 0.06,
      key: [KA.airway],
      names: [
        { id: 'bukaerazko-bronkioloa', small: true },
        { id: 'arnas-bronkioloak', sub: '16. astetik 28. astera', from: 0.25 },
      ],
      note: 'Bukaerazko bronkiolotik arnas bronkioloak: 16. astetik 28. astera',
    },
    {
      to: { sacs: 1 },
      run: [0.08, 0.75],
      cam: AT(-4, 4, 5.5, [0, 0.16, 0.1]),
      glide: 0.06,
      key: [KA.airway, KA.sac],
      names: [
        { id: 'arnas-bronkioloak', small: true },
        { id: 'bukaerazko-zakuak', sub: '= hasierako albeoloak (28.–36. astea)', from: 0.3 },
      ],
      note: 'Arnas bronkioloetatik bukaerazko zakuak: 28. astetik 36. astera',
    },
    {
      to: { caps: 1 },
      run: [0.05, 0.75],
      cam: AT(8, 5, 5, [0, 0.06, 0.1]),
      glide: 0.06,
      names: [
        { id: 'bukaerazko-zakuak', small: true },
        { id: 'kapilarrak', sub: 'alboko mesodermoaren errai orritik (36. astea)', from: 0.25 },
      ],
      note: '36. astea: kapilarrek zakuak inguratzen dituzte, haiekin kontaktuan',
    },
    {
      to: { open: 1, surf: 1 },
      run: [0.04, 0.7],
      cam: INTO(1.75),
      glide: 0.07,
      key: [KA.one, KA.two, KA.surf, KA.cap],
      caption: 'Zaku bat aurretik moztuta: barrua eta pareta',
      names: [
        { id: 'pneumozitoak-1', text: 'I. mailako pneumozitoak', sub: 'zapalak', from: 0.28 },
        { id: 'pneumozitoak-2', text: 'II. mailako pneumozitoak', sub: 'surfaktantea ekoizten dute', from: 0.4 },
        { id: 'surfaktantea', sub: '7. hilabetetik; gainazaleko tentsioa ↓', from: 0.64 },
        { id: 'kapilarrak', small: true, from: 0.75 },
      ],
      note: 'Surfaktanteak pareta estaltzen du: gainazaleko tentsioa jaisten du, eta zakua ez da kolapsatzen',
    },
    {
      to: { mature: 1 },
      run: [0.08, 0.7],
      cam: INTO(1.62, -6, 6),
      glide: 0.06,
      key: [KA.one, KA.two, KA.surf, KA.cap],
      caption: 'Zaku bat aurretik moztuta: barrua eta pareta',
      names: [
        { id: 'bukaerazko-zakuak', text: 'Hasierako albeoloa', small: true, until: 0.36 },
        { id: 'pneumozitoak-1', text: 'I. mailako pneumozitoak', sub: 'meheago' },
        { id: 'kapilarrak', sub: 'albeolorantz proiektatzen dira', from: 0.3 },
        { id: 'albeoloak', text: 'Albeolo helduak', sub: '36. astetik jaio ondoko 2–3 urtera', from: 0.6 },
      ],
      note: 'Pareta mehetu eta kapilarrak barrurantz: hasierako albeoloa albeolo heldu bihurtzen da',
    },
    {
      to: { fluid: 1 },
      run: [0.03, 0.85],
      cam: INTO(1.7, 4, 10),
      glide: 0.06,
      key: [KA.fluid, KA.mucus, KA.surf, KA.cap],
      caption: 'Albeolo bat jaiotzean, aurretik moztuta',
      names: [
        { id: 'albeoloetako-likidoa', text: 'Likidoa jaiotzean', sub: 'kloruroa, proteinak, mukia, surfaktantea', from: 0.16, until: 0.6 },
        { id: 'kapilarrak', sub: 'likidoa zirkulaziora', small: true, from: 0.42 },
        { id: 'arnas-bronkioloak', text: 'Arnasbidea', sub: 'mukia kanpora', small: true, from: 0.5 },
        { id: 'surfaktantea', sub: 'bera bakarrik geratzen da', from: 0.7 },
      ],
      note: 'Likidoa zirkulaziora eta mukia arnasbidetik kanpora; surfaktantea geratzen da: espirazioan kolapsorik ez',
    },
  ],
};
export const Acinus3D = poseStage(spec26, (pose, opts) => acinusModel(pose, opts));
