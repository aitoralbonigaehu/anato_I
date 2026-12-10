import type { PlatePart, PlateView, StagePlate } from '@/content/sim-scheme';
import { spreadLabels, studyPlate } from './plate-kit';

/**
 * Topic 14 stage drawings for the «Apunte bisualak» deck (300 × 190 frame, midline x = 150, names in
 * the gutters x ≤ 92 / x ≥ 208). Each plate says how it is seen (`view`): cross-sections with the back
 * on top, side views with the front on the left (as the notes' figures), front views with the embryo's
 * right on the viewer's left. Quiet context (body wall, vertebra, aorta, kidneys) is drawn in soft
 * colours so the subject never floats in space. Parts appear on the beat whose narration names them.
 */

const C = {
  fg: '#f08a3c',
  fgDark: '#b4561a',
  fgLight: '#f9c494',
  mg: '#e0609a',
  mgLight: '#f4a6c6',
  mgDark: '#a3306a',
  hg: '#8b5cf6',
  ph: '#1fb5ad',
  resp: '#2f9e6e',
  sep: '#c99a1e',
  meso: '#6f86a8',
  endo: '#e3c04a',
  ecto: '#4f86d9',
  cavity: '#bfe6cb',
  bursa: '#55b87a',
  visc: '#f2a7c3',
  wall: '#b9b0a4',
  wallFill: '#efe9df',
  liver: '#b9714f',
  spleen: '#9a6b8f',
  kidney: '#c99a8a',
  aorta: '#d0453a',
  vert: '#ddd5c7',
  heart: '#c0504d',
  lung: '#e4a3b5',
  ventral: '#3d6fd8',
  dorsal: '#e2483d',
  fat: '#ecd28f',
  gut: '#d8a657',
  meso2: '#55688a',
  retro: '#f0a040',
  intra: '#3fae6a',
  extra: '#8b5cf6',
  ug: '#3d6fd8',
  urorect: '#c48a5a',
  gall: '#7fae4e',
};

/** An oval as absolute cubic curves (no arcs: every path stays in absolute commands). */
const blob = (cx: number, cy: number, rx: number, ry: number) => {
  const k = ry * 1.33;
  return `M${cx - rx},${cy} C${cx - rx},${cy - k} ${cx + rx},${cy - k} ${cx + rx},${cy} C${cx + rx},${cy + k} ${cx - rx},${cy + k} ${cx - rx},${cy} Z`;
};

const TRANS: PlateView = { name: 'Zeharkako ebaketa', top: 'bizkarra goian', left: 'eskuina', right: 'ezkerra' };
const SIDE: PlateView = { name: 'Albotik, ezkerretik', top: 'burua goian', left: 'aurrea', right: 'atzea' };
const SIDE_R: PlateView = { name: 'Albotik, eskuinetik', top: 'burua goian', left: 'atzea', right: 'aurrea' };
const FRONT: PlateView = { name: 'Aurretik ikusita', left: 'eskuina', right: 'ezkerra' };
const TOP: PlateView = { name: 'Goitik ikusita (zeharka)', top: 'bizkarra goian', left: 'eskuina', right: 'ezkerra' };

/* ——— Side view of the embryo's gut (front on the left): one tube, coloured by part. ——— */
const LAT = {
  ph: 'M150,16 L150,40',
  fgFull: 'M150,16 L150,96',
  fg: 'M150,40 L150,96',
  mg: 'M150,96 C150,112 112,110 108,124 C112,138 150,136 150,152',
  hg: 'M150,152 L150,176',
  all: 'M150,16 L150,96 C150,112 112,110 108,124 C112,138 150,136 150,152 L150,176',
  oro: 'M141,15 L159,15',
  clo: 'M141,178 L159,178',
  liverBud: 'M149,94 C140,94 134,92 128,88',
  yolkDuct: 'M108,124 C102,125 98,127 94,130',
  yolk: blob(86, 138, 9, 8),
  allant: 'M149,172 C138,170 128,172 120,180',
  aorta: 'M196,20 L196,178',
  cel: 'M196,78 L153,80',
  sma: 'M196,104 C170,108 138,116 110,124',
  ima: 'M196,150 L153,160',
  body: 'M150,6 C112,6 98,40 98,96 C98,150 112,186 150,186 C176,186 206,170 206,96 C206,40 186,6 150,6 Z',
};
const SIDE_NOTES = [{ text: 'enbrioia, gardena', x: 150, y: 188 }];

/* ——— Cross-section of the abdomen (back on top): wall, vertebra, aorta, kidneys as quiet context. ——— */
const transContext = (at = 0): PlatePart[] => [
  { id: 'tx-wall', kind: 'organ', color: C.wallFill, d: 'M150,14 C206,14 228,60 228,100 C228,150 196,180 150,180 C104,180 72,150 72,100 C72,60 94,14 150,14 Z', at },
  { id: 'tx-vert', kind: 'organ', color: C.vert, d: blob(150, 30, 15, 10), at },
  { id: 'tx-aorta', kind: 'organ', color: C.aorta, d: blob(158, 48, 5, 5), at },
  { id: 'tx-ivc', kind: 'organ', color: C.ventral, d: blob(140, 48, 5, 5), at },
  { id: 'tx-kidR', kind: 'organ', color: C.kidney, d: blob(110, 44, 13, 8), at },
  { id: 'tx-kidL', kind: 'organ', color: C.kidney, d: blob(190, 44, 13, 8), at },
];
/** The peritoneal cavity's lining in a cross-section (parietal peritoneum). */
const TX_CAVITY = 'M150,58 C196,58 214,84 214,110 C214,146 186,170 150,170 C114,170 86,146 86,110 C86,84 104,58 150,58 Z';

/* ——— Front view of the adult gut frame (embryo's right on the viewer's left). ——— */
const FR = {
  esof: 'M162,8 L164,40',
  stomach: 'M164,40 C196,40 206,70 192,88 C180,100 160,96 150,84 C142,74 132,72 124,76',
  d1: 'M124,76 L106,78',
  d2: 'M106,78 L102,118',
  d3: 'M102,118 L150,124',
  d4: 'M150,124 L160,104',
  jejunum: 'M160,104 C176,100 186,112 178,124 C170,134 186,142 178,152',
  ileum: 'M178,152 C164,160 150,150 140,160 C132,168 124,162 118,160',
  cecum: blob(112, 162, 9, 8),
  appendix: 'M110,170 C106,178 110,182 114,184',
  ascending: 'M108,154 L104,100',
  transverse: 'M104,100 C112,92 140,104 170,98',
  transverseHg: 'M170,98 C182,96 192,92 198,90',
  descending: 'M198,90 L200,150',
  sigmoid: 'M200,150 C200,168 180,160 168,166 C160,170 156,170 152,172',
  rectum: 'M152,172 L150,182',
  anal: 'M150,182 L150,188',
  liver: 'M96,40 C94,22 150,16 170,26 C176,32 166,48 150,52 C130,58 112,62 100,58 C96,54 96,48 96,40 Z',
  spleen: blob(212, 70, 7, 11),
  pancreas: 'M108,92 C124,86 156,84 180,80 C190,78 198,80 200,84 C196,90 160,94 130,100 C118,102 110,100 108,92 Z',
};

const RAW: StagePlate[] = [
  /* ═══════════════ 1 · Sarrera: tolespenak ═══════════════ */
  {
    stage: 'sarrera',
    title: 'Tolespenak: hestea barnean',
    view: TRANS,
    tree: [],
    parts: [
      { id: 'amnion0', kind: 'thin', color: '#9fb8e0', width: 2, d: 'M98,70 C98,26 202,26 202,70', goneAt: 1, label: 'Amnios barrunbea', labelAt: [208, 34], pin: [184, 40] },
      { id: 'ecto0', color: C.ecto, width: 5, d: 'M96,70 L204,70', goneAt: 1, label: 'Ektodermoa', labelAt: [92, 64], pin: [104, 70] },
      { id: 'endo0', color: C.endo, width: 5, d: 'M96,84 L204,84', goneAt: 1, label: 'Endodermoa', labelAt: [92, 88], pin: [104, 84] },
      { id: 'yolk0', kind: 'organ', color: C.endo, d: 'M110,86 C110,140 190,140 190,86 Z', goneAt: 1, label: 'Bitelo zakua', labelAt: [208, 120], pin: [178, 110] },

      { id: 'wall1', color: C.ecto, width: 5, d: 'M96,46 C78,90 102,132 132,138 M204,46 C222,90 198,132 168,138', at: 1, goneAt: 2, label: 'Alboko paretak tolesten', labelAt: [208, 64], pin: [214, 76] },
      { id: 'endo1', color: C.endo, width: 5, d: 'M112,74 C108,112 192,112 188,74', at: 1, goneAt: 2, label: 'Endodermoa + errai orria', labelAt: [92, 110], pin: [118, 100] },

      { id: 'body2', color: C.ecto, width: 4, d: 'M150,24 C102,24 92,80 96,112 C100,150 124,164 150,164 C176,164 200,150 204,112 C208,80 198,24 150,24 Z', at: 2, label: 'Gorputz-pareta', labelAt: [92, 40], pin: [112, 44] },
      { id: 'coelom2', kind: 'organ', color: C.cavity, d: 'M150,40 C114,40 106,84 108,110 C110,140 128,152 150,152 C172,152 190,140 192,110 C194,84 186,40 150,40 Z', at: 2, label: 'Enbrioi barruko barrunbea', labelAt: [92, 136], pin: [118, 128] },
      { id: 'gut2', color: C.endo, width: 9, d: 'M140,96 C140,84 160,84 160,96 C160,108 140,108 140,96 Z', at: 2, label: 'Hestea (endodermoa)', labelAt: [208, 92], pin: [160, 96] },
      { id: 'duct2', color: C.endo, width: 4, d: 'M150,106 L150,176', at: 2, goneAt: 3, label: 'Hodi onfalomesenterikoa', labelAt: [208, 150], pin: [150, 156] },
      { id: 'yolk2', kind: 'organ', color: C.endo, d: blob(150, 182, 14, 6), at: 2, goneAt: 3, label: 'Bitelo zakua (kanpoan)', labelAt: [208, 168], pin: [162, 182] },
      { id: 'meso3', color: C.meso, width: 4, d: 'M150,26 L150,86', at: 3, label: 'Atzeko mesenterioa', labelAt: [208, 52], pin: [150, 56] },
    ],
    rules: [
      { at: 1, text: 'Zeharkako tolespena: paretak beherantz eta erdirantz' },
      { at: 2, text: 'Endodermoa barnean → hestea; bitelo zakua kanpoan, hodi onfalomesenterikoaz lotuta' },
    ],
  },

  /* ═══════════════ 2 · Hasierako hestearen hiru atalak ═══════════════ */
  {
    stage: 'heste-atalak',
    title: 'Hiru atal: aurrekoa, bitartekoa, atzekoa',
    view: SIDE,
    tree: ['fg-root', 'mg-root', 'hg-root'],
    notes: SIDE_NOTES,
    parts: [
      { id: 'body', kind: 'organ', color: C.wallFill, d: LAT.body },
      { id: 'tube0', color: C.endo, width: 7, d: LAT.all, goneAt: 1, label: 'Hestea (endodermoa)', labelAt: [208, 96], pin: [150, 70] },
      { id: 'oro', kind: 'thin', color: C.wall, width: 3, d: LAT.oro, label: 'Mintz orofaringeoa', labelAt: [208, 16], pin: [158, 15] },
      { id: 'clo', kind: 'thin', color: C.wall, width: 3, d: LAT.clo, label: 'Kloaka mintza', labelAt: [208, 184], pin: [158, 178] },
      { id: 'fg', group: 'fg', width: 7, d: LAT.fgFull, at: 1, node: 'fg-root', label: 'Aurreko hestea', labelAt: [208, 52], pin: [150, 56] },
      { id: 'mg', group: 'mg', width: 7, d: LAT.mg, at: 1, node: 'mg-root', label: 'Bitarteko hestea', labelAt: [208, 118], pin: [148, 142] },
      { id: 'hg', group: 'hg', width: 7, d: LAT.hg, at: 1, node: 'hg-root', label: 'Atzeko hestea', labelAt: [208, 158], pin: [150, 164] },
      { id: 'liver', group: 'fg', width: 5, d: LAT.liverBud, at: 2, node: 'fg-gibel', label: 'Gibel hastapena', labelAt: [92, 84], pin: [130, 89] },
      { id: 'yduct', group: 'mg', width: 6, d: LAT.yolkDuct, at: 3, thinAt: 4, node: 'mg-bitelino', label: 'Hodi onfalomesenterikoa', labelAt: [92, 112], pin: [100, 126] },
      { id: 'yolk', kind: 'organ', color: C.endo, d: LAT.yolk, at: 3, label: 'Bitelo zakua', labelAt: [92, 146], pin: [80, 140] },
      { id: 'cloaca', kind: 'organ', group: 'hg', d: blob(150, 172, 9, 6), at: 4, node: 'hg-kloaka' },
      { id: 'allant', group: 'hg', width: 4, d: LAT.allant, at: 4, node: 'hg-alantoide', label: 'Alantoidea', labelAt: [92, 176], pin: [126, 174] },
    ],
    rules: [
      { at: 1, text: 'Zefalikotik kaudalera: aurreko (laranja) · bitarteko (arrosa) · atzeko (morea)' },
      { at: 3, text: 'Bitarteko hestea bitelo zakuarekin lotuta: hodi onfalomesenterikoa' },
    ],
  },

  /* ═══════════════ 3 · Arnas hastapena: lau atal ═══════════════ */
  {
    stage: 'arnas-hastapena',
    title: 'Arnas hastapena → lau atal',
    view: SIDE,
    tree: ['resp-root', 'ph-root', 'fg-root'],
    notes: SIDE_NOTES,
    parts: [
      { id: 'body', kind: 'organ', color: C.wallFill, d: LAT.body },
      { id: 'phA', group: 'fg', width: 7, d: LAT.ph, goneAt: 3 },
      { id: 'fg', group: 'fg', width: 7, d: LAT.fg, node: 'fg-root', label: 'Aurreko hestea', labelAt: [208, 70], pin: [150, 72], renamed: { at: 4, label: 'Aurreko hestea', sub: 'arnas → gibel hastapena' } },
      { id: 'oro', kind: 'thin', color: C.wall, width: 3, d: LAT.oro, label: 'Mintz orofaringeoa', labelAt: [208, 12], pin: [158, 15] },
      { id: 'resp0', group: 'resp', width: 6, d: 'M148,44 C142,46 139,48 137,52', node: 'resp-root', label: 'Arnas hastapena', labelAt: [92, 34], pin: [140, 48] },
      { id: 'resp1', group: 'resp', width: 5, d: 'M137,52 C134,56 132,62 132,68', at: 1, node: 'resp-laringo', label: 'Hodi laringotrakeala', labelAt: [92, 58], pin: [133, 62] },
      { id: 'resp2', group: 'resp', width: 5, d: 'M132,68 C124,70 120,74 120,80 M132,68 C138,72 140,76 138,82', at: 2, node: 'resp-birika', label: 'Birika hastapenak', labelAt: [92, 84], pin: [122, 78] },
      { id: 'ph', group: 'ph', width: 8, d: 'M150,16 L150,42', at: 3, node: 'ph-root', label: 'Faringe hestea', labelAt: [208, 34], pin: [150, 30] },
      { id: 'pouch', group: 'ph', width: 3, d: 'M154,22 L162,20 M154,32 L163,31', at: 3, node: 'ph-poltsak', label: 'Faringe-poltsak', labelAt: [208, 50], pin: [162, 31] },
      { id: 'liver', group: 'fg', width: 5, d: LAT.liverBud, at: 4, label: 'Gibel hastapena', labelAt: [92, 104], pin: [130, 90] },
      { id: 'mg', group: 'mg', width: 7, d: LAT.mg, at: 4, label: 'Bitarteko hestea', labelAt: [208, 118], pin: [148, 142] },
      { id: 'hg', group: 'hg', width: 7, d: LAT.hg, at: 4, label: 'Atzeko hestea', labelAt: [208, 162], pin: [150, 166] },
      { id: 'clo', kind: 'thin', color: C.wall, width: 3, d: LAT.clo, at: 4, label: 'Kloaka mintza', labelAt: [208, 184], pin: [158, 178] },
    ],
    rules: [
      { at: 0, text: '4. astea: aurreko hestearen AURREKO paretatik kimu endodermiko bat' },
      { at: 3, text: 'Orain lau atal: faringea · aurrekoa · bitartekoa · atzekoa' },
      { at: 5, text: 'Aurreko hestea arnas hastapenetik hasten da (lehen: mintz bukofaringeotik)' },
    ],
  },

  /* ═══════════════ 4 · Hesteen zirkulazioa ═══════════════ */
  {
    stage: 'zirkulazioa',
    title: 'Atal bakoitzak bere arteria',
    view: SIDE,
    tree: ['fg-cel', 'mg-ams', 'hg-ami'],
    notes: SIDE_NOTES,
    parts: [
      { id: 'body', kind: 'organ', color: C.wallFill, d: LAT.body },
      { id: 'ph', group: 'ph', width: 7, d: LAT.ph },
      { id: 'fg', group: 'fg', width: 7, d: LAT.fg, label: 'Aurreko hestea', labelAt: [92, 60], pin: [150, 60] },
      { id: 'mg', group: 'mg', width: 7, d: LAT.mg, label: 'Bitarteko hestea', labelAt: [92, 104], pin: [118, 114] },
      { id: 'hg', group: 'hg', width: 7, d: LAT.hg, label: 'Atzeko hestea', labelAt: [92, 166], pin: [150, 166] },
      { id: 'aorta', color: C.aorta, width: 5, d: LAT.aorta, label: 'Aorta', labelAt: [208, 20], pin: [196, 26] },
      { id: 'cel', group: 'fg', width: 4, d: LAT.cel, node: 'fg-cel', labelFrom: 1, label: 'Enbor zeliakoa', labelAt: [208, 72], pin: [178, 79] },
      { id: 'sma', group: 'mg', width: 4, d: LAT.sma, node: 'mg-ams', labelFrom: 2, label: 'Goiko arteria mesenterikoa', labelAt: [208, 108], pin: [182, 106] },
      { id: 'ima', group: 'hg', width: 4, d: LAT.ima, node: 'hg-ami', labelFrom: 3, label: 'Beheko arteria mesenterikoa', labelAt: [208, 150], pin: [180, 153] },
    ],
    rules: [{ at: 1, text: 'Zeliakoa → aurrekoa · AMS → bitartekoa · AMI → atzekoa' }],
  },

  /* ═══════════════ 5 · Peritoneoa eta mesenterioa ═══════════════ */
  {
    stage: 'mesenterioa',
    title: 'Peritoneo barrunbea eta mesoak',
    view: SIDE,
    tree: ['meso-barrunbe', 'meso-root', 'sep-root'],
    parts: [
      { id: 'cav', kind: 'organ', color: C.cavity, d: 'M102,76 L184,76 L184,176 L102,176 Z', node: 'meso-barrunbe', label: 'Peritoneo barrunbea', labelAt: [92, 158], pin: [110, 160] },
      { id: 'septum', kind: 'organ', group: 'septum', d: 'M98,62 C120,58 168,58 186,62 L186,72 C168,68 120,68 98,72 Z', node: 'sep-root', label: 'Septum transversum', sub: 'diafragma', labelAt: [92, 56], pin: [112, 66] },
      { id: 'wall', kind: 'thin', color: C.wall, width: 3, d: 'M186,14 L186,180', label: 'Atzeko paretako peritoneoa', labelAt: [208, 168], pin: [186, 174] },
      { id: 'visc', color: C.visc, width: 13, d: 'M146,76 L146,100 C146,116 118,116 116,128 C118,140 146,140 146,152 L146,176', at: 1, label: 'Errai peritoneoa', labelAt: [92, 104], pin: [124, 118] },
      { id: 'eso', group: 'fg', width: 6, d: 'M146,16 L146,76' },
      { id: 'fg', group: 'fg', width: 7, d: 'M146,76 L146,100' },
      { id: 'mg', group: 'mg', width: 7, d: 'M146,100 C146,116 118,116 116,128 C118,140 146,140 146,152' },
      { id: 'hg', group: 'hg', width: 7, d: 'M146,152 L146,176' },
      { id: 'mT', color: C.meso, width: 7, d: 'M150,38 L184,38', at: 2, goneAt: 5, node: 'meso-torax', labelFrom: 5, label: 'Toraxeko mesenterioa', labelAt: [208, 34], pin: [170, 38] },
      { id: 'mG', color: C.meso, width: 7, d: 'M150,86 L184,86', at: 2, node: 'meso-atzmg', labelFrom: 3, label: 'Mesogastrio dortsala', labelAt: [208, 82], pin: [172, 86] },
      { id: 'mD', color: C.meso, width: 7, d: 'M150,102 L184,102', at: 2, node: 'meso-duod', labelFrom: 3, label: 'Mesoduodeno dortsala', labelAt: [208, 104], pin: [172, 102] },
      { id: 'mM', color: C.meso, width: 7, d: 'M136,128 L184,128', at: 2, node: 'meso-mesenterio', label: 'Mesenterio dortsala', labelAt: [208, 128], pin: [172, 128], renamed: { at: 3, label: 'Mesenterioa' } },
      { id: 'mK', color: C.meso, width: 7, d: 'M150,164 L184,164', at: 2, node: 'meso-mesokolon', labelFrom: 3, label: 'Mesokolon dortsala', labelAt: [208, 156], pin: [172, 164] },
      { id: 'kid', kind: 'organ', color: C.kidney, d: blob(196, 140, 7, 12), at: 4, label: 'Peritoneo atzean', sub: 'giltzurruna, aorta, kaba', labelAt: [208, 144], pin: [196, 146] },
      { id: 'aorta', color: C.aorta, width: 3, d: 'M196,20 L196,124', at: 4 },
      { id: 'ventral', group: 'septum', width: 6, d: 'M142,84 L104,84', at: 6, node: 'sep-aurmeso', label: 'Aurreko mesogastrioa', labelAt: [92, 84], pin: [116, 84] },
    ],
    rules: [
      { at: 2, text: 'Mesoa: errai peritoneoa ↔ atzeko paretako peritoneoa, bi orri' },
      { at: 3, text: 'Mesoak organoaren izena hartzen du' },
      { at: 5, text: '5. astetik: toraxean mesenterioa desagertzen da; abdomenean mantentzen' },
      { at: 6, text: 'Urdailak aurreko mesoa ere badu: septumetik' },
    ],
  },

  /* ═══════════════ 6 · Hestegorria ═══════════════ */
  {
    stage: 'hestegorria',
    title: 'Hestegorria: luzatu eta bi muskulu',
    view: SIDE,
    tree: ['fg-esof'],
    parts: [
      { id: 'trach', group: 'resp', width: 5, d: 'M142,18 L138,54', label: 'Trakea', labelAt: [92, 30], pin: [140, 36] },
      { id: 'lungs', kind: 'organ', color: C.lung, d: 'M138,54 C118,54 112,70 116,86 C120,96 136,94 138,84 Z', label: 'Birikak', labelAt: [92, 74], pin: [118, 76] },
      { id: 'eso0', group: 'fg', width: 7, d: 'M150,18 L150,52', goneAt: 2, node: 'fg-esof', label: 'Hestegorria (laburra)', labelAt: [208, 30], pin: [150, 36] },
      { id: 'stom0', kind: 'organ', group: 'fg', d: blob(156, 66, 12, 12), goneAt: 2 },
      { id: 'heart', kind: 'organ', color: C.heart, d: blob(120, 60, 10, 9), goneAt: 2, label: 'Bihotza', labelAt: [92, 52], pin: [114, 58] },
      { id: 'heart2', kind: 'organ', color: C.heart, d: blob(118, 104, 12, 10), at: 2, label: 'Bihotza jaitsi', labelAt: [92, 108], pin: [110, 104] },
      { id: 'diaph', color: C.sep, width: 4, d: 'M96,126 L204,126', at: 2, label: 'Diafragma', labelAt: [92, 132], pin: [104, 126] },
      { id: 'eso', group: 'fg', width: 7, d: 'M150,18 L150,140', at: 2, node: 'fg-esof', label: 'Hestegorria', labelAt: [208, 18], pin: [150, 22] },
      { id: 'stom', kind: 'organ', group: 'fg', d: 'M150,140 C168,136 176,160 164,172 C152,182 140,164 150,140 Z', at: 2, label: 'Urdaila', labelAt: [208, 162], pin: [166, 160] },
      { id: 'endo', color: C.endo, width: 2, d: 'M148,22 L148,138', at: 3, label: 'Barnea: endodermoa', labelAt: [92, 150], pin: [148, 136] },
      { id: 'strI', color: '#d84b4b', width: 3, d: 'M155,22 L155,98', at: 3, label: 'Goiko 2/3: ilaskatua', sub: 'X. bagoa', labelAt: [208, 58], pin: [155, 60] },
      { id: 'smooth', color: '#e8a070', width: 3, d: 'M155,98 L155,138', at: 3, label: 'Beheko 1/3: lisoa', sub: 'autonomoa (simp. + parasimp.)', labelAt: [208, 112], pin: [155, 118] },
    ],
    rules: [
      { at: 2, text: 'Bihotza jaitsi + birikak hazi → hestegorria luzatu; diafragma zeharkatu' },
      { at: 3, text: 'Goiko 2/3 ilaskatua (X. bagoa) · beheko 1/3 lisoa (autonomoa)' },
    ],
  },

  /* ═══════════════ 7 · Urdaila: bi biraketak ═══════════════ */
  {
    stage: 'urdail-biraketak',
    title: 'Urdaila: bi biraketa',
    view: FRONT,
    tree: ['fg-urdaila'],
    parts: [
      { id: 'eso', group: 'fg', width: 6, d: 'M150,8 L150,30', goneAt: 2 },
      { id: 'sp0', kind: 'organ', color: C.fgLight, d: 'M150,30 C176,46 176,128 150,150 C124,128 124,46 150,30 Z', goneAt: 1, node: 'fg-urdaila', label: 'Aurreko pareta', sub: 'argia, aurrean', labelAt: [92, 70], pin: [136, 80] },
      { id: 'spBack0', kind: 'thin', color: C.fgDark, width: 3, d: 'M150,30 C176,46 176,128 150,150', goneAt: 1, label: 'Atzeko pareta', sub: 'iluna, atzean', labelAt: [208, 70], pin: [170, 80] },
      { id: 'spL', kind: 'organ', color: C.fgLight, d: 'M150,30 C124,46 124,128 150,150 Z', at: 1, goneAt: 2, label: 'Hasierako aurrekoa', sub: '→ eskuinean', labelAt: [92, 70], pin: [136, 80] },
      { id: 'spR', kind: 'organ', color: C.fgDark, d: 'M150,30 C176,46 176,128 150,150 Z', at: 1, goneAt: 2, label: 'Hasierako atzekoa', sub: '→ ezkerrean', labelAt: [208, 70], pin: [166, 80] },
      { id: 'rot1', kind: 'flow', color: C.fgDark, d: 'M120,22 C134,10 166,10 180,22', at: 1, goneAt: 2 },
      { id: 'eso2', group: 'fg', width: 6, d: 'M162,6 L164,36', at: 2 },
      { id: 'great', color: C.fgDark, width: 9, d: 'M164,36 C200,40 210,92 192,124 C178,148 148,152 128,138', at: 2, node: 'fg-handia', label: 'Makurdura handia', sub: 'ezkerreko pareta', labelAt: [208, 108], pin: [202, 96] },
      { id: 'lesser', color: C.fgLight, width: 7, d: 'M164,36 C166,80 160,110 140,118 C134,120 130,124 128,128', at: 2, node: 'fg-txikia', label: 'Makurdura txikia', sub: 'eskuineko pareta', labelAt: [92, 98], pin: [154, 102] },
      { id: 'cardia', kind: 'label', d: '', at: 3, pin: [166, 40], label: 'Kardiasa', sub: '↓ behera eta ezkerrera', labelAt: [208, 30] },
      { id: 'pylorus', kind: 'label', d: '', at: 3, pin: [128, 134], label: 'Piloroa', sub: '↑ gora eta eskuinera', labelAt: [92, 146] },
      { id: 'axis', kind: 'thin', color: '#8b8378', width: 2, d: 'M170,30 L122,148', at: 5, label: 'Ardatz laprana', labelAt: [92, 50], pin: [160, 54] },
      { id: 'meso', color: C.meso, width: 4, d: 'M176,34 C214,40 222,96 202,132', at: 6, node: 'meso-atzmg', label: 'Atzeko mesogastrioa', labelAt: [208, 150], pin: [212, 120] },
    ],
    rules: [
      { at: 1, text: '1. biraketa: luzetarako ardatza, 90° ESKUINERA → atzeko pareta ezkerrean' },
      { at: 2, text: 'Ezkerreko pareta gehiago hazi → makurdura handia' },
      { at: 3, text: '2. biraketa: aurretik atzerako ardatza → kardiasa behe-ezker, piloroa goi-eskuin' },
      { at: 4, text: '* Oharra heste lakioena da: 90° + 180° = 270°' },
      { at: 5, text: 'Ardatz nagusia laprana (oblikuoa)' },
    ],
  },

  /* ═══════════════ 8 · Poltsa omentala ═══════════════ */
  {
    stage: 'poltsa-omentala',
    title: 'Poltsa omentala urdailaren atzean',
    view: TRANS,
    tree: ['meso-atzmg'],
    parts: [
      ...transContext(),
      { id: 'cav', kind: 'organ', color: C.cavity, d: TX_CAVITY, label: 'Peritoneo barrunbea', labelAt: [92, 160], pin: [112, 156] },
      { id: 'lining', kind: 'thin', color: C.visc, width: 3, d: TX_CAVITY },
      { id: 'meso0', color: C.meso, width: 5, d: 'M150,58 L150,96', goneAt: 1, node: 'meso-atzmg', label: 'Atzeko mesogastrioa', labelAt: [208, 74], pin: [150, 76] },
      { id: 'st0', kind: 'organ', color: C.fgLight, d: blob(150, 114, 18, 16), goneAt: 1, labelUntil: 0, label: 'Urdaila', labelAt: [92, 112], pin: [134, 112] },
      { id: 'st0b', kind: 'organ', color: C.fgDark, d: 'M132,112 C132,92 168,92 168,112 Z', goneAt: 1 },
      { id: 'bursa', kind: 'organ', color: C.bursa, d: 'M152,60 C176,66 186,92 172,108 C160,116 140,104 142,80 C144,70 148,62 152,60 Z', at: 2, node: 'meso-poltsa', label: 'Poltsa omentala', sub: 'epiploiaren trans kabitatea', labelAt: [92, 76], pin: [156, 84] },
      { id: 'meso1', color: C.meso, width: 5, d: 'M152,58 C184,66 198,90 178,116', at: 1, node: 'meso-atzmg', label: 'Mesogastrioa ezkerrera', labelAt: [208, 84], pin: [192, 92] },
      { id: 'st1L', kind: 'organ', color: C.fgLight, d: 'M150,108 C134,108 132,136 150,138 Z', at: 1, label: 'Urdaila', labelAt: [92, 126], pin: [138, 124] },
      { id: 'st1R', kind: 'organ', color: C.fgDark, d: 'M150,108 C170,108 172,136 150,138 Z', at: 1 },
    ],
    rules: [
      { at: 1, text: 'Urdaila eskuinera biratzean, atzeko mesogastrioa EZKERRERA' },
      { at: 2, text: 'Urdailaren atzean zakuondoa: poltsa omentala' },
    ],
  },

  /* ═══════════════ 9 · Atzeko mesogastrioa ═══════════════ */
  {
    stage: 'atzeko-mesogastrioa',
    title: 'Atzeko mesogastrioa: barea, lotailuak, epiploi handia',
    view: TRANS,
    views: [{ at: 2, view: SIDE }],
    tree: ['meso-atzmg', 'meso-epiploi'],
    parts: [
      ...transContext().map((p) => ({ ...p, goneAt: 2 })),
      { id: 'cav', kind: 'organ', color: C.cavity, d: TX_CAVITY, goneAt: 2 },
      { id: 'st', kind: 'organ', group: 'fg', d: blob(128, 118, 18, 15), goneAt: 2, labelUntil: 1, label: 'Urdaila', labelAt: [92, 128], pin: [118, 124] },
      { id: 'mg', color: C.meso, width: 5, d: 'M144,112 C182,110 204,84 160,56', goneAt: 2, node: 'meso-atzmg', label: 'Atzeko mesogastrioa', sub: 'bi orri, ezkerrean', labelAt: [208, 140], pin: [186, 104] },
      { id: 'spleen', kind: 'organ', color: C.spleen, d: blob(194, 86, 9, 12), goneAt: 2, node: 'meso-barea', label: 'Barea (bazoa)', labelAt: [208, 108], pin: [200, 92] },
      { id: 'gs', color: C.meso2, width: 7, d: 'M146,112 C164,110 178,104 186,96', at: 1, goneAt: 2, node: 'meso-gastrospl', label: 'Lotailu gastroesplenikoa', labelAt: [92, 96], pin: [160, 110] },
      { id: 'sr', color: C.meso2, width: 7, d: 'M192,74 C188,64 174,58 160,56', at: 1, goneAt: 2, node: 'meso-esplenorren', label: 'Lotailu esplenoerrenala', labelAt: [208, 66], pin: [182, 62] },

      { id: 'pw', kind: 'thin', color: C.wall, width: 3, d: 'M196,14 L196,184', at: 2, label: 'Atzeko pareta', labelAt: [208, 18], pin: [196, 22] },
      { id: 'st2', kind: 'organ', group: 'fg', d: blob(132, 50, 18, 14), at: 2, label: 'Urdaila', labelAt: [92, 44], pin: [118, 48] },
      { id: 'colon', kind: 'organ', group: 'mg', d: blob(160, 112, 10, 9), at: 2, label: 'Zeharkako kolona', labelAt: [208, 96], pin: [168, 106] },
      { id: 'apron', kind: 'organ', color: C.fat, d: 'M118,60 C104,100 104,150 116,176 L138,176 C140,150 140,100 148,62 Z', at: 2, node: 'meso-epiploi', label: 'Epiploi handia', sub: 'amantala, gantza', labelAt: [92, 150], pin: [114, 140] },
      { id: 'front', color: C.meso, width: 3, d: 'M118,60 C104,100 104,150 116,176', at: 3, label: 'Aurreko orria', labelAt: [92, 104], pin: [108, 104] },
      { id: 'lumen', kind: 'organ', color: C.bursa, d: 'M124,76 C114,110 114,150 122,168 L130,168 C132,150 132,110 138,76 Z', at: 3, goneAt: 4, node: 'meso-luzapena', label: 'Poltsaren luzapena', labelAt: [92, 178], pin: [124, 160] },
      { id: 'back', color: C.meso, width: 3, d: 'M138,176 C140,150 140,100 148,62 C160,74 176,92 170,104 M170,120 C180,126 190,130 196,132', at: 3, label: 'Atzeko orria', labelAt: [208, 136], pin: [176, 124] },
      { id: 'fused', color: C.meso2, width: 6, d: 'M120,70 C110,110 112,150 124,174', at: 4, label: 'Orriak fusionatuta', labelAt: [92, 118], pin: [112, 116] },
    ],
    rules: [
      { at: 0, text: 'Mesogastrioaren bi orrien artean: barea' },
      { at: 1, text: 'Gastroesplenikoa (urdaila–barea) · esplenoerrenala (barea–atzeko pareta)' },
      { at: 2, text: 'Mesogastrioa beherantz luzatu: epiploi handia, kolonaren eta lakioen aurrean' },
      { at: 4, text: 'Bi orriak fusionatu → luzapena desagertu; kolonarekin ere fusioa' },
      { at: 5, text: 'Laburki: mesogastrio dortsala ezkerrera eta behera → epiploi handia; barea bi orrien artean' },
    ],
  },

  /* ═══════════════ 10 · Aurreko mesogastrioa ═══════════════ */
  {
    stage: 'aurreko-mesogastrioa',
    title: 'Aurreko mesogastrioa: epiploi txikia eta faltziformea',
    view: SIDE,
    tree: ['sep-root', 'sep-aurmeso'],
    parts: [
      { id: 'aw', kind: 'thin', color: C.wall, width: 3, d: 'M100,20 L100,184', label: 'Aurreko pareta', labelAt: [92, 182], pin: [100, 176] },
      { id: 'pw', kind: 'thin', color: C.wall, width: 3, d: 'M200,20 L200,184' },
      { id: 'septum', kind: 'organ', color: '#f1dca0', d: 'M100,28 L176,28 L176,96 C150,104 120,104 100,96 Z', label: 'Septum transversum', labelAt: [92, 22], pin: [108, 34] },
      { id: 'diaph', group: 'septum', width: 5, d: 'M100,28 L200,28', node: 'sep-diafragma', label: 'Diafragma', labelAt: [208, 24], pin: [190, 28] },
      { id: 'liver', kind: 'organ', color: C.liver, d: 'M108,40 C108,32 166,32 168,44 C170,66 156,86 132,88 C112,88 108,64 108,40 Z', label: 'Gibela', labelAt: [92, 58], pin: [116, 58] },
      { id: 'stom', kind: 'organ', group: 'fg', d: blob(168, 128, 16, 18), label: 'Urdaila', labelAt: [208, 136], pin: [180, 132] },
      { id: 'vm', group: 'septum', width: 5, d: 'M156,116 C140,110 120,110 100,112', goneAt: 1, node: 'sep-aurmeso', label: 'Aurreko mesogastrioa', labelAt: [92, 116], pin: [118, 111] },
      { id: 'bursa', kind: 'organ', color: C.bursa, d: blob(176, 98, 12, 8), at: 1, label: 'Poltsa omentala', labelAt: [208, 92], pin: [184, 96] },
      { id: 'lo', group: 'septum', width: 7, d: 'M148,84 L162,112', at: 1, node: 'sep-txikia', label: 'Epiploi txikia', labelAt: [92, 94], pin: [154, 96] },
      { id: 'win', kind: 'label', d: '', at: 2, pin: [166, 98], label: 'Winslow hiatoa', sub: 'poltsaren sarrera', labelAt: [208, 64] },
      { id: 'edge', kind: 'label', d: '', at: 2, pin: [156, 100], label: 'Ertz librea', sub: 'gibel art., porta, koledokoa', labelAt: [92, 140] },
      { id: 'falc', group: 'septum', width: 7, d: 'M110,56 L100,56', at: 3, node: 'sep-faltzi', label: 'Lotailu faltziformea', labelAt: [92, 76], pin: [104, 56] },
    ],
    rules: [
      { at: 0, text: 'Septumetik: diafragma, gibela eta aurreko mesogastrioaren bi lotailuak' },
      { at: 2, text: 'Epiploi txikiaren eskuineko ertz librearen atzean: Winslow hiatoa' },
    ],
  },

  /* ═══════════════ 11 · Duodenoa ═══════════════ */
  {
    stage: 'duodenoa',
    title: 'Duodenoa: lau atal, bi jatorri',
    view: FRONT,
    tree: ['fg-duodeno', 'mg-duod', 'meso-duod'],
    parts: [
      { id: 'pp', kind: 'organ', color: '#f8d5e1', d: 'M94,56 L206,56 L206,150 L94,150 Z', at: 4, label: 'Atzeko paretako peritoneoa', labelAt: [208, 160], pin: [200, 146] },
      { id: 'stom', kind: 'organ', group: 'fg', d: 'M150,48 C160,26 196,20 204,40 C210,60 186,70 160,62 Z', label: 'Urdaila', labelAt: [208, 30], pin: [190, 36] },
      { id: 'dN', color: C.gut, width: 8, d: 'M150,56 L110,58 L104,120 L160,126 L172,100', goneAt: 2 },
      { id: 'd1', kind: 'label', d: '', pin: [130, 57], at: 1, label: '1. atala', sub: 'horizontala, eskuinera · bulboa', labelAt: [92, 40] },
      { id: 'd2', kind: 'label', d: '', pin: [106, 92], at: 1, label: '2. atala', sub: 'beheranzkoa', labelAt: [92, 92] },
      { id: 'd3', kind: 'label', d: '', pin: [130, 124], at: 1, label: '3. atala', sub: 'horizontala, ezkerrera', labelAt: [92, 140] },
      { id: 'd4', kind: 'label', d: '', pin: [168, 110], at: 1, label: '4. atala', sub: 'goranzkoa → L3 ezkerrera', labelAt: [208, 96] },
      { id: 'jej', group: 'mg', width: 7, d: 'M172,100 C190,98 198,112 190,124 C184,134 196,140 192,150', label: 'Jejunoa', labelAt: [208, 128], pin: [194, 122] },
      { id: 'fgD', group: 'fg', width: 8, d: 'M150,56 L110,58 L107,88', at: 2, node: 'fg-duodeno' },
      { id: 'mgD', group: 'mg', width: 8, d: 'M107,88 L104,120 L160,126 L172,100', at: 2, node: 'mg-duod' },
      { id: 'cel', group: 'fg', width: 3, kind: 'thin', d: 'M150,20 L130,54', at: 2, label: 'Zeliakoaren adarrak', labelAt: [92, 20], pin: [140, 38] },
      { id: 'sma', group: 'mg', width: 3, kind: 'thin', d: 'M150,180 L136,124', at: 2, label: 'AMSren adarrak', labelAt: [92, 176], pin: [146, 166] },
      { id: 'md', color: C.meso, width: 9, d: 'M118,64 L114,114 L156,118', at: 3, goneAt: 4, node: 'meso-duod', label: 'Mesoduodeno dortsala', labelAt: [208, 72], pin: [116, 90] },
      { id: 'bulb', kind: 'label', d: '', pin: [134, 57], at: 5, label: 'Bulboa: peritoneo barrukoa', labelAt: [208, 52] },
    ],
    rules: [
      { at: 2, text: 'Jatorri bikoitza: aurrekoa (1. + 2.aren hasiera) + bitartekoa (gainerakoa) → zeliakoa + AMS' },
      { at: 4, text: 'Eskuinera biratu → mesoduodenoa paretarekin fusionatu → peritoneo atzean' },
      { at: 5, text: 'Bulboa bakarrik barrukoa; 2., 3., 4. atalak peritoneo atzekoak' },
    ],
  },

  /* ═══════════════ 12 · Gibela ═══════════════ */
  {
    stage: 'gibela',
    title: 'Gibela: endodermoa + septuma',
    view: SIDE,
    tree: ['fg-gibel', 'sep-zelulak'],
    parts: [
      { id: 'adult', kind: 'organ', color: C.liver, d: 'M100,34 C100,18 160,16 172,30 C178,50 150,70 120,70 C104,70 100,52 100,34 Z', goneAt: 1, label: 'Gibela', sub: 'esk. hipokondrioa', labelAt: [92, 40], pin: [112, 44] },
      { id: 'fg', group: 'fg', width: 7, d: 'M150,16 L150,176', at: 1, label: 'Aurreko hestea', labelAt: [208, 24], pin: [150, 30] },
      { id: 'septum', kind: 'organ', group: 'septum', d: 'M96,76 C96,62 142,62 144,76 L144,118 C142,130 96,130 96,118 Z', at: 1, label: 'Septum transversum', labelAt: [92, 66], pin: [104, 74] },
      { id: 'bud', group: 'fg', width: 6, d: 'M149,104 C138,104 128,100 120,96', at: 1, node: 'fg-gibel', label: 'Gibel hastapena', labelAt: [208, 92], pin: [140, 103] },
      { id: 'br', group: 'fg', width: 2, kind: 'thin', d: 'M120,96 L106,86 M120,96 L104,104 M126,98 L116,112 M114,92 L104,80', at: 2, node: 'fg-hepato', label: 'Hepatozitoak', labelAt: [92, 92], pin: [108, 88] },
      { id: 'duct', kind: 'label', d: '', pin: [140, 103], at: 2, node: 'fg-gibelhodi', label: 'Gibel hodia', sub: '→ hodi koledokoa', labelAt: [208, 114] },
      { id: 'mesc', kind: 'label', d: '', pin: [104, 118], at: 3, node: 'sep-zelulak', label: 'Septumetik', sub: 'hematop., kapsula, Kupffer', labelAt: [92, 130] },
      { id: 'per', kind: 'thin', color: C.visc, width: 3, d: 'M92,76 C92,56 146,56 148,76 L148,120 C146,136 92,136 92,120 Z', at: 4, label: 'Errai peritoneoa', labelAt: [92, 164], pin: [96, 132] },
    ],
    rules: [
      { at: 2, text: 'Endodermoa → hepatozitoak eta gibel hodia' },
      { at: 3, text: 'Septumeko mesodermoa → gainerako zelulak' },
      { at: 4, text: 'Peritoneo barrukoa; lotailuak ere septumetik' },
    ],
  },

  /* ═══════════════ 13 · Gibelaren lotailuak ═══════════════ */
  {
    stage: 'gibel-lotailuak',
    title: 'Gibelaren lotailuak',
    view: FRONT,
    tree: ['sep-faltzi', 'sep-txikia', 'sep-koronario'],
    parts: [
      { id: 'liver', kind: 'organ', color: C.liver, d: 'M96,46 C94,26 182,22 196,38 C202,56 176,82 140,86 C112,88 98,70 96,46 Z', label: 'Gibela', labelAt: [92, 60], pin: [108, 62] },
      { id: 'stom', kind: 'organ', group: 'fg', d: 'M172,98 C192,92 206,112 196,134 C184,152 160,140 160,118 Z', label: 'Urdaila', labelAt: [208, 150], pin: [196, 134] },
      { id: 'falc', group: 'septum', width: 6, d: 'M146,26 L140,84', node: 'sep-faltzi', label: 'Lotailu faltziformea', labelAt: [208, 22], pin: [146, 34] },
      { id: 'round', kind: 'thin', color: '#9b948a', width: 4, d: 'M140,84 L134,140', label: 'Lotailu borobila', sub: 'zilbor zainetik', labelAt: [92, 132], pin: [136, 120] },
      { id: 'lo', group: 'septum', width: 8, d: 'M150,82 L166,104', at: 1, node: 'sep-txikia', label: 'Epiploi txikia', labelAt: [208, 92], pin: [160, 94] },
      { id: 'bare', kind: 'organ', color: '#ead8bd', d: 'M120,30 C122,22 176,22 178,32 C170,40 126,40 120,30 Z', at: 2, label: 'Area biluzia', labelAt: [208, 44], pin: [170, 32] },
      { id: 'cor', kind: 'thin', group: 'septum', width: 2, d: 'M118,28 C140,18 160,18 180,28 M120,36 C140,42 160,42 178,36', at: 2, node: 'sep-koronario', label: 'Lotailu koronarioak', labelAt: [92, 28], pin: [122, 30] },
      { id: 'gh', kind: 'label', d: '', pin: [162, 100], at: 4, label: 'Gastroepatikoa (ezk.)', labelAt: [208, 112] },
      { id: 'dh', kind: 'label', d: '', pin: [152, 86], at: 4, label: 'Duodenoepatikoa (esk.)', labelAt: [92, 96] },
      { id: 'win', kind: 'label', d: '', pin: [148, 92], at: 4, label: 'Winslow hiatoa', sub: 'ertz librearen atzean', labelAt: [92, 164] },
    ],
    rules: [
      { at: 0, text: 'Faltziformea: gibela ↔ aurreko pareta; ertzean lotailu borobila' },
      { at: 2, text: 'Bi koronarioen artean: area biluzia (peritoneorik gabe)' },
      { at: 3, text: 'Biak (faltziformea + epiploi txikia) aurreko mesogastriotik' },
    ],
  },

  /* ═══════════════ 14 · Behazun-xixkua ═══════════════ */
  {
    stage: 'behazun-xixkua',
    title: 'Behazun-xixkua eta koledokoa',
    view: FRONT,
    tree: ['fg-behazun', 'fg-gibelhodi'],
    parts: [
      { id: 'liver', kind: 'organ', color: C.liver, d: 'M96,40 C94,20 190,18 200,34 C204,52 180,66 150,68 C120,70 98,60 96,40 Z', label: 'Gibela', labelAt: [92, 34], pin: [108, 40] },
      { id: 'duod', color: C.gut, width: 9, d: 'M168,118 L124,120 L118,176', label: 'Duodenoa', sub: '2. atala', labelAt: [208, 120], pin: [160, 119] },
      { id: 'hep', group: 'fg', width: 4, d: 'M144,66 L140,96', label: 'Gibel iraizpen hodia', sub: 'behazun hodia', labelAt: [208, 76], pin: [143, 78] },
      { id: 'gb', kind: 'organ', color: C.gall, d: blob(116, 92, 11, 8), node: 'fg-behazun', label: 'Behazun-xixkua', labelAt: [92, 84], pin: [110, 90] },
      { id: 'cyst', group: 'fg', width: 4, d: 'M126,94 L140,100', at: 1, label: 'Hodi zistikoa', labelAt: [92, 112], pin: [132, 97] },
      { id: 'chol', group: 'fg', width: 6, d: 'M140,98 L132,140 L124,146', at: 1, node: 'fg-gibelhodi', label: 'Hodi koledokoa', labelAt: [208, 146], pin: [134, 130] },
      { id: 'open', kind: 'label', d: '', pin: [122, 146], at: 2, label: '→ duodenoaren 2. zatira', labelAt: [92, 156] },
    ],
    rules: [{ at: 1, text: 'Hodi zistikoa + gibel hodia = hodi koledokoa → duodenoaren 2. zatia' }],
  },

  /* ═══════════════ 15 · Area: bi hastapen ═══════════════ */
  {
    stage: 'area',
    title: 'Area: bi hastapen, fusioa',
    view: FRONT,
    tree: ['fg-area-aur', 'fg-area-atz'],
    parts: [
      { id: 'duod', color: C.gut, width: 9, d: 'M154,40 L114,42 L108,132 L176,138 L186,112', label: 'Duodenoa', labelAt: [208, 140], pin: [170, 137] },
      { id: 'chol', group: 'fg', width: 4, d: 'M138,8 L118,66', label: 'Koledokoa', labelAt: [92, 18], pin: [130, 30] },
      { id: 'ven', kind: 'organ', color: C.ventral, d: blob(124, 76, 9, 7), at: 1, goneAt: 2, node: 'fg-area-aur', label: 'Aurreko hastapena', labelAt: [92, 64], pin: [118, 74] },
      { id: 'dor', kind: 'organ', color: C.dorsal, d: 'M122,54 C142,42 186,50 200,66 C192,78 150,70 126,66 Z', at: 1, node: 'fg-area-atz', label: 'Atzeko hastapena', labelAt: [208, 46], pin: [176, 58] },
      { id: 'ven2', kind: 'organ', color: C.ventral, d: 'M114,74 C126,70 136,82 132,98 C128,108 116,106 114,96 Z', at: 2, node: 'fg-area-aur', labelFrom: 4, label: 'Buruaren behea', sub: '+ apofisi untziformea', labelAt: [92, 106], pin: [122, 94] },
      { id: 'rot', kind: 'flow', color: C.ventral, d: 'M128,80 C140,92 136,100 126,102', at: 2, goneAt: 3 },
      { id: 'head', kind: 'label', d: '', pin: [124, 78], at: 3, label: 'Burua', labelAt: [92, 84] },
      { id: 'body', kind: 'label', d: '', pin: [160, 60], at: 3, label: 'Gorputza', labelAt: [208, 24] },
      { id: 'tail', kind: 'label', d: '', pin: [194, 66], at: 3, label: 'Buztana', labelAt: [208, 80] },
      { id: 'dorO', kind: 'label', d: '', pin: [150, 62], at: 4, node: 'fg-area-goi', label: 'Atzekotik', sub: 'buru goia, gorputza, buztana', labelAt: [208, 104] },
    ],
    rules: [
      { at: 1, text: 'Aurrekoa (urdina): koledokotik · atzekoa (gorria): duodenoaren atzetik' },
      { at: 2, text: 'Duodenoa biratzean aurrekoa atzera → atzekoarekin fusioa' },
      { at: 3, text: 'Eskuinetik ezkerrera: burua · gorputza · buztana' },
    ],
  },

  /* ═══════════════ 16 · Arearen hodiak eta irlatxoak ═══════════════ */
  {
    stage: 'area-hodiak',
    title: 'Iraizpen hodiak eta irlatxoak',
    view: FRONT,
    tree: ['fg-wirsung', 'fg-santorini'],
    parts: [
      { id: 'duod', color: C.gut, width: 10, d: 'M112,16 L110,180', label: 'Duodenoa (2.)', labelAt: [92, 182], pin: [110, 172] },
      { id: 'panc', kind: 'organ', color: '#f6d2b0', d: 'M116,70 C150,50 196,54 206,74 C204,94 160,108 116,112 Z', label: 'Area', labelAt: [208, 52], pin: [190, 62] },
      { id: 'exo', kind: 'label', d: '', pin: [180, 80], label: 'Exokrinoa', sub: 'urin pankreatikoa', labelAt: [208, 88] },
      { id: 'chol', group: 'fg', width: 3, d: 'M140,16 C132,50 124,80 114,104', at: 1, label: 'Koledokoa', labelAt: [92, 28], pin: [134, 40] },
      { id: 'wir', group: 'fg', width: 4, d: 'M200,78 C170,84 140,94 114,104', at: 1, node: 'fg-wirsung', label: 'Wirsung (nagusia)', labelAt: [208, 122], pin: [160, 90] },
      { id: 'car', kind: 'label', d: '', pin: [112, 104], at: 1, label: 'Karunkula handia', labelAt: [92, 110] },
      { id: 'san', group: 'fg', width: 2, d: 'M150,86 C134,80 124,76 114,74', at: 2, node: 'fg-santorini', label: 'Santorini', sub: 'laguntzailea, ez beti', labelAt: [92, 70], pin: [126, 76] },
      { id: 'isl', kind: 'organ', color: '#f0c64a', d: `${blob(168, 72, 4, 3)} ${blob(184, 82, 4, 3)} ${blob(150, 98, 4, 3)}`, at: 3, label: 'Langerhans irlatxoak', sub: 'α glukagoia · β intsulina', labelAt: [208, 150], pin: [152, 98] },
      { id: 'spl', kind: 'organ', color: C.spleen, d: blob(214, 110, 6, 10), at: 4 },
    ],
    rules: [
      { at: 1, text: 'Wirsung = atzekoaren urrutikoa + aurrekoa; koledokoarekin karunkula handira' },
      { at: 3, text: 'Endokrinoa: hormonak zuzenean odolera → gluzemia' },
      { at: 4, text: 'Mesoduodenoa desagertu → area ia guztiz peritoneo atzean' },
    ],
  },

  /* ═══════════════ 17 · Bitarteko hestea ═══════════════ */
  {
    stage: 'bitarteko-hestea',
    title: 'Bitarteko hestea: mugak eta eratorriak',
    view: SIDE,
    tree: ['mg-root', 'mg-ams'],
    notes: SIDE_NOTES,
    parts: [
      { id: 'body', kind: 'organ', color: C.wallFill, d: LAT.body },
      { id: 'fg', group: 'fg', width: 6, d: LAT.fgFull },
      { id: 'hg', group: 'hg', width: 6, d: LAT.hg },
      { id: 'mg', group: 'mg', width: 9, d: LAT.mg, node: 'mg-root', label: 'Bitarteko hestea', labelAt: [92, 124], pin: [110, 124] },
      { id: 'meso', color: C.meso, width: 5, d: 'M150,124 L190,124', label: 'Meso lotura laburra', sub: '5. astea', labelAt: [208, 128], pin: [176, 124] },
      { id: 'liver', group: 'fg', width: 5, d: LAT.liverBud, at: 1, label: 'Gibel hastapena', sub: 'hasiera: koledokoa', labelAt: [92, 84], pin: [130, 89] },
      { id: 'start', kind: 'label', d: '', pin: [150, 98], at: 1, label: 'Hasiera: koledokoaren ondoren', labelAt: [208, 92] },
      { id: 'end', kind: 'label', d: '', pin: [150, 152], at: 1, label: 'Bukaera: zeharkakoaren 2/3', labelAt: [208, 160] },
      { id: 'sma', group: 'mg', width: 3, kind: 'thin', d: LAT.sma, at: 3, node: 'mg-ams', label: 'AMS', labelAt: [208, 106], pin: [184, 107] },
      { id: 'aorta', color: C.aorta, width: 3, d: LAT.aorta, at: 3 },
    ],
    rules: [
      { at: 2, text: 'Eratorriak: duodeno 2–4 · jejunoa · ileona · itsua · goranzkoa · zeharkakoaren 2/3' },
      { at: 3, text: 'Guztiak AMSren adarrek; duodenoak irrigazio bikoitza' },
    ],
  },

  /* ═══════════════ 18 · Hasierako heste lakioa ═══════════════ */
  {
    stage: 'heste-lakioa',
    title: 'Heste lakioa: bi adar, AMS ardatza',
    view: SIDE_R,
    tree: ['mg-lakio'],
    parts: [
      { id: 'loop', group: 'mg', width: 9, d: 'M140,30 C170,30 210,70 206,96 C202,124 170,150 140,156', goneAt: 1, node: 'mg-lakio', label: 'Heste lakioa', sub: 'zilborrerantz', labelAt: [92, 96], pin: [148, 32] },
      { id: 'cr', color: C.mgLight, width: 9, d: 'M140,30 C170,30 210,70 206,96', at: 1, node: 'mg-zefal', label: 'Adar zefalikoa', labelAt: [92, 40], pin: [160, 36] },
      { id: 'cd', color: C.mgDark, width: 9, d: 'M206,96 C202,124 170,150 140,156', at: 1, node: 'mg-kaudal', label: 'Adar kaudala', labelAt: [92, 150], pin: [164, 146] },
      { id: 'yd', group: 'mg', width: 3, d: 'M206,96 L224,96', at: 1, node: 'mg-bitelino', label: 'Hodi bitelinoa', labelAt: [208, 120], pin: [220, 96] },
      { id: 'crD', kind: 'label', d: '', pin: [188, 56], at: 2, node: 'mg-jejuno', label: 'Duodeno urrutia, jejunoa,', sub: 'ileonaren hasiera', labelAt: [208, 30] },
      { id: 'cdD', kind: 'label', d: '', pin: [180, 134], at: 3, node: 'mg-ileon', label: 'Ileon urrutia, itsua,', sub: 'goranzkoa, zeharkakoa 2/3', labelAt: [208, 164] },
      { id: 'cec', kind: 'organ', color: C.mgDark, d: blob(168, 146, 6, 5), at: 3, node: 'mg-itsua' },
      { id: 'sma', color: '#b23a6a', width: 3, d: 'M124,96 L200,96', at: 4, node: 'mg-ams', label: 'AMS: ardatza', labelAt: [92, 96], pin: [130, 96] },
      { id: 'rot', kind: 'flow', color: '#8b8378', d: 'M170,80 C186,70 196,84 190,100 C184,114 168,114 166,104', at: 5 },
    ],
    rules: [
      { at: 1, text: 'Erpinean hodi bitelinoa: adar zefalikoa ↔ kaudala' },
      { at: 4, text: 'Bi adarrak AMSren inguruan biratzen dira' },
      { at: 5, text: 'Antihorarioa (aurretik): 90° irtetean + 180° itzultzean = 270°' },
    ],
  },

  /* ═══════════════ 19 · Hernia fisiologikoa eta itzulera ═══════════════ */
  {
    stage: 'hernia-fisiologikoa',
    title: 'Hernia fisiologikoa eta itzulera',
    view: FRONT,
    tree: ['mg-jejuno', 'mg-itsua', 'mg-goranz', 'mg-zeharka'],
    parts: [
      { id: 'abd', kind: 'organ', color: C.wallFill, d: 'M98,14 L202,14 L202,170 L98,170 Z' },
      { id: 'liver', kind: 'organ', color: C.liver, d: 'M98,16 L180,16 C182,40 150,58 120,62 C106,62 98,52 98,40 Z', label: 'Gibela', labelAt: [92, 30], pin: [108, 34] },
      { id: 'cord', kind: 'organ', color: '#eadcb8', d: 'M136,170 L164,170 L172,188 L128,188 Z', goneAt: 2, label: 'Zilbor hestea', sub: '6. astea: lakioak bertan', labelAt: [208, 166], pin: [164, 180] },
      { id: 'coil', group: 'mg', width: 5, d: 'M140,176 C150,170 160,178 154,184 C146,188 140,180 150,178 C158,176 162,184 156,186', goneAt: 2 },
      { id: 'ret', kind: 'flow', color: C.mgDark, d: 'M150,178 L150,140', at: 1, goneAt: 3 },
      { id: 'jej', group: 'mg', width: 6, d: 'M168,70 C186,66 194,80 184,88 C176,94 190,102 180,110', at: 2, node: 'mg-jejuno', label: 'Jejunoa lehena', sub: 'goi-ezker, L2', labelAt: [208, 72], pin: [190, 80] },
      { id: 'cec0', kind: 'organ', color: C.mgDark, d: blob(116, 74, 8, 7), at: 3, goneAt: 4, node: 'mg-itsua', label: 'Kolon itsua azkena', sub: 'gibelaren azpian', labelAt: [92, 78], pin: [112, 74] },
      { id: 'cec', kind: 'organ', color: C.mgDark, d: blob(116, 150, 9, 8), at: 4, node: 'mg-itsua', label: 'Esk. hobi iliakoa', labelAt: [92, 154], pin: [110, 150] },
      { id: 'desc', kind: 'flow', color: C.mgDark, d: 'M116,84 L116,140', at: 4, goneAt: 5 },
      { id: 'asc', group: 'mg', width: 7, d: 'M114,142 L112,82 C112,76 118,72 126,72', at: 4, node: 'mg-goranz', label: 'Goranzko kolona', labelAt: [92, 116], pin: [113, 112] },
      { id: 'flex', kind: 'label', d: '', pin: [116, 76], at: 4, label: 'Gibel angelua', labelAt: [92, 58] },
      { id: 'tr', group: 'mg', width: 7, d: 'M126,72 C140,66 156,70 170,66', at: 4, node: 'mg-zeharka', label: 'Zeharkakoaren 2/3', labelAt: [208, 50], pin: [160, 68] },
      { id: 'duo', group: 'mg', width: 6, d: 'M130,96 L128,124 L160,128 L166,112', at: 5, node: 'mg-duod', label: 'Duodeno 2.–4.', labelAt: [208, 128], pin: [158, 127] },
      { id: 'ile', group: 'mg', width: 5, d: 'M180,110 C168,120 156,112 148,124 C140,136 130,140 122,146', at: 5, label: 'Ileona', labelAt: [208, 150], pin: [160, 116] },
    ],
    rules: [
      { at: 0, text: '6. astea: tokirik ez (gibela hazten) → lakioak zilbor hestera' },
      { at: 1, text: '12. aste inguruan itzuli, biratuz' },
      { at: 4, text: 'Itsua jaitsi → goranzkoa eskuinean, gibel angelua' },
    ],
  },

  /* ═══════════════ 20 · Bitarteko hestea eta peritoneoa ═══════════════ */
  {
    stage: 'peritoneo-egiturak',
    title: 'Barrukoa ala atzekoa?',
    view: FRONT,
    tree: ['mg-duod', 'mg-jejuno', 'mg-itsua', 'mg-goranz', 'mg-zeharka'],
    parts: [
      { id: 'pp', kind: 'organ', color: '#f8d5e1', d: 'M96,20 L204,20 L204,176 L96,176 Z' },
      { id: 'duo', group: 'mg', width: 8, d: FR.d1 + ' ' + FR.d2.replace('M', 'L') + ' ' + FR.d3.replace('M', 'L') + ' ' + FR.d4.replace('M', 'L'), node: 'mg-duod', label: 'Duodenoa: atzekoa', sub: 'bulboa izan ezik', labelAt: [92, 104], pin: [104, 100] },
      { id: 'mes', color: C.meso, width: 4, d: 'M160,104 L176,126 M156,112 L170,140 M150,122 L160,150', at: 1, node: 'meso-mesenterio', label: 'Mesenterioa', labelAt: [208, 150], pin: [168, 142] },
      { id: 'jej', group: 'mg', width: 6, d: FR.jejunum + ' ' + FR.ileum.replace('M', 'L'), at: 1, node: 'mg-jejuno', label: 'Jejunoa + ileona', sub: 'barrukoak', labelAt: [208, 108], pin: [184, 118] },
      { id: 'cec', kind: 'organ', group: 'mg', d: FR.cecum, at: 2, node: 'mg-itsua', label: 'Kolon itsua: barrukoa', labelAt: [92, 166], pin: [108, 164] },
      { id: 'asc', group: 'mg', width: 7, d: FR.ascending, at: 3, node: 'mg-goranz', label: 'Goranzkoa: atzekoa', sub: 'mesorik ez', labelAt: [92, 134], pin: [106, 130] },
      { id: 'tr', group: 'mg', width: 7, d: FR.transverse, at: 4, node: 'mg-zeharka', label: 'Zeharkakoa 2/3: barrukoa', labelAt: [208, 70], pin: [150, 100] },
      { id: 'trM', color: C.meso, width: 3, d: 'M108,104 C130,96 150,108 176,102', at: 4, label: 'Zeharkako mesokolona', labelAt: [208, 88], pin: [176, 102] },
      { id: 'trH', group: 'hg', width: 7, d: FR.transverseHg, at: 4, label: '1/3: atzeko hestetik', labelAt: [208, 40], pin: [190, 93] },
    ],
    rules: [
      { at: 0, text: 'Duodenoa (bulboa izan ezik) peritoneo atzean: mesoduodenoa fusionatuta' },
      { at: 1, text: 'Angelu duodenojejunalean barrura itzuli: jejunoa + ileona, mesenterioarekin' },
      { at: 4, text: 'Guztiak AMSren adarrek' },
    ],
  },

  /* ═══════════════ 21 · Atzeko hestea ═══════════════ */
  {
    stage: 'atzeko-hestea-eratorriak',
    title: 'Atzeko hestea: kolonaren amaiera',
    view: FRONT,
    tree: ['hg-root', 'hg-ami'],
    parts: [
      { id: 'mgFrame', kind: 'thin', color: C.mgLight, width: 4, d: FR.ascending + ' ' + FR.transverse.replace('M', 'L') },
      { id: 'tr', group: 'hg', width: 7, d: FR.transverseHg, node: 'hg-zeharka', label: 'Zeharkakoaren 1/3', sub: 'barrukoa', labelAt: [208, 74], pin: [186, 94] },
      { id: 'desc', group: 'hg', width: 7, d: FR.descending, node: 'hg-beheranz', label: 'Beheranzko kolona', sub: 'kanpokoa (atzean)', labelAt: [208, 118], pin: [199, 120] },
      { id: 'sig', group: 'hg', width: 7, d: FR.sigmoid, node: 'hg-sigma', label: 'Sigma', sub: 'barrukoa, mesoarekin', labelAt: [208, 162], pin: [182, 162] },
      { id: 'rec', group: 'hg', width: 7, d: FR.rectum, node: 'hg-ondeste', label: 'Ondestea', sub: 'kanpokoa', labelAt: [92, 146], pin: [151, 178] },
      { id: 'anal', group: 'hg', width: 5, d: FR.anal, label: 'Uzki hodia (endo)', labelAt: [92, 172], pin: [150, 186] },
      { id: 'flex', kind: 'label', d: '', pin: [198, 90], at: 1, label: 'Toledura esplenikoa', labelAt: [208, 40] },
      { id: 'aorta', color: C.aorta, width: 4, d: 'M150,14 L150,150', at: 2, label: 'Aorta', labelAt: [92, 24], pin: [150, 30] },
      { id: 'ima', group: 'hg', width: 3, d: 'M150,120 C170,124 186,130 196,140 M174,128 L172,160', at: 2, node: 'hg-ami', label: 'Beheko a. mesenterikoa', labelAt: [92, 104], pin: [158, 121] },
    ],
    rules: [
      { at: 0, text: 'Zeharkakoaren 1/3 · beheranzkoa · sigma · ondestea · uzki hodia (endo)' },
      { at: 2, text: 'Guztiak AMIren adarrek' },
      { at: 3, text: 'Barrukoak: zeharkakoa, sigma · kanpokoak: beheranzkoa, ondestea' },
    ],
  },

  /* ═══════════════ 22 · Kloakaren banaketa ═══════════════ */
  {
    stage: 'kloaka',
    title: 'Kloaka bitan: trenkada uroerrektala',
    view: SIDE_R,
    tree: ['hg-kloaka'],
    parts: [
      { id: 'hg', group: 'hg', width: 8, d: 'M118,14 L124,104', label: 'Atzeko hestea', labelAt: [92, 30], pin: [120, 40] },
      { id: 'clo', kind: 'organ', group: 'hg', d: 'M116,108 C116,92 186,92 188,108 C190,138 122,150 116,108 Z', node: 'hg-kloaka', label: 'Kloaka', labelAt: [92, 104], pin: [124, 112] },
      { id: 'al', group: 'hg', width: 5, d: 'M178,100 C190,78 196,48 200,16', node: 'hg-alantoide', label: 'Alantoidea', labelAt: [208, 22], pin: [198, 34] },
      { id: 'mem', kind: 'thin', color: C.wall, width: 4, d: 'M122,146 L184,146', label: 'Kloaka mintza', labelAt: [208, 150], pin: [180, 146] },
      { id: 'urs', color: C.urorect, width: 7, d: 'M164,96 L152,146', at: 1, label: 'Trenkada uroerrektala', labelAt: [208, 82], pin: [160, 110] },
      { id: 'ug', kind: 'organ', color: C.ug, d: 'M158,104 C176,98 186,104 186,116 L184,142 L156,142 Z', at: 2, node: 'hg-sinu', label: 'Sinu urogenitala', sub: 'maskuria + uretra', labelAt: [208, 112], pin: [176, 120] },
      { id: 'umem', kind: 'label', d: '', pin: [170, 146], at: 2, label: 'Mintz urogenitala', labelAt: [208, 172] },
      { id: 'ar', kind: 'organ', color: C.mgDark, d: 'M120,108 C122,98 146,98 150,104 L148,142 L126,142 C118,132 118,118 120,108 Z', at: 3, node: 'hg-anorektal', label: 'Hodi anoerrektala', sub: 'hurbilekoa: endoderm.', labelAt: [92, 128], pin: [128, 124] },
      { id: 'proct', color: C.ecto, width: 6, d: 'M136,176 L136,154', at: 3, label: 'Proktodeoa', sub: 'ektodermoa, uzki hobitxoa', labelAt: [92, 170], pin: [136, 166] },
      { id: 'amem', kind: 'thin', color: '#4b3a7a', width: 4, d: 'M124,150 L148,150', at: 3, node: 'hg-uzkimintza', label: 'Uzki mintza', labelAt: [92, 150], pin: [128, 150], renamed: { at: 4, label: 'Uzki zuloa', sub: 'mintza desagertu' } },
      { id: 'per', kind: 'organ', color: C.urorect, d: blob(152, 156, 6, 6), at: 4, node: 'hg-perineo', label: 'Perineoa', labelAt: [208, 188], pin: [156, 160] },
    ],
    rules: [
      { at: 1, text: 'Trenkada uroerrektala kloaka mintzeraino → kloaka bitan' },
      { at: 3, text: 'Uzki hodia: hurbilekoa endodermoa · urrutikoa ektodermoa (proktodeoa)' },
      { at: 4, text: 'Uzki mintza desagertu → uzki zuloa; artean perineoa' },
    ],
  },

  /* ═══════════════ 23 · Hestearen irrigazioa ═══════════════ */
  {
    stage: 'irrigazioa',
    title: 'Irrigazioa eta uzki hodia',
    view: FRONT,
    tree: ['fg-cel', 'mg-ams', 'hg-ami'],
    parts: [
      { id: 'aorta', color: C.aorta, width: 6, d: 'M150,10 L150,120', label: 'Aorta', labelAt: [208, 14], pin: [150, 18] },
      { id: 'cel', group: 'fg', width: 5, d: 'M150,36 L114,36', label: 'Zeliakoa → aurrekoa', labelAt: [92, 36], pin: [118, 36] },
      { id: 'sma', group: 'mg', width: 5, d: 'M150,62 L112,76', label: 'AMS → bitartekoa', labelAt: [92, 76], pin: [116, 75] },
      { id: 'ima', group: 'hg', width: 5, d: 'M150,94 L186,104', label: 'AMI → atzekoa', labelAt: [208, 96], pin: [182, 103] },
      { id: 'il', color: C.aorta, width: 3, d: 'M150,120 L122,150 M150,120 L178,150', at: 1 },
      { id: 'can', kind: 'organ', color: '#d9c7f2', d: 'M140,150 L160,150 L158,186 L142,186 Z', at: 1, label: 'Uzki hodia', labelAt: [208, 186], pin: [158, 178] },
      { id: 'sup', group: 'hg', width: 3, d: 'M186,104 C176,124 164,140 156,156', at: 1, label: 'Goiko hemorroidala', sub: 'hurbilekoa (endo)', labelAt: [208, 130], pin: [172, 130] },
      { id: 'mid', color: '#c84a3d', width: 3, d: 'M128,144 L142,162', at: 1, label: 'Erdiko hemorroidala', labelAt: [92, 140], pin: [134, 152] },
      { id: 'inf', color: '#c84a3d', width: 3, d: 'M124,148 C120,166 132,176 142,178', at: 1, label: 'Beheko hemorroidala', sub: 'urrutikoa (ekto)', labelAt: [92, 172], pin: [126, 168] },
      { id: 'ii', kind: 'label', d: '', pin: [124, 148], at: 2, label: 'Barneko iliakoa', sub: '→ barneko pudenda', labelAt: [92, 116] },
    ],
    rules: [
      { at: 1, text: 'Uzki hodiak irrigazio bikoitza: atal bakoitzak berea' },
      { at: 2, text: 'Goikoa AMItik · erdikoa barneko iliakotik · behekoa barneko pudendatik' },
    ],
  },

  /* ═══════════════ 24 · Eratorrien kokapena ═══════════════ */
  {
    stage: 'eratorrien-kokapena',
    title: 'Barrukoak, atzekoak, kanpokoak',
    view: FRONT,
    tree: [],
    parts: [
      { id: 'stom', color: C.intra, width: 7, d: FR.stomach, label: 'Urdaila', labelAt: [208, 30], pin: [190, 50] },
      { id: 'bulb', color: C.intra, width: 7, d: FR.d1 },
      { id: 'jej', color: C.intra, width: 5, d: FR.jejunum + ' ' + FR.ileum.replace('M', 'L'), label: 'Jejunoa, ileona', labelAt: [208, 128], pin: [184, 126] },
      { id: 'cec', kind: 'organ', color: C.intra, d: FR.cecum, label: 'Itsua + apendizea', labelAt: [92, 176], pin: [108, 166] },
      { id: 'app', color: C.intra, width: 3, d: FR.appendix },
      { id: 'tr', color: C.intra, width: 6, d: FR.transverse + ' ' + FR.transverseHg.replace('M', 'L'), label: 'Zeharkakoa', labelAt: [208, 96], pin: [180, 97] },
      { id: 'sig', color: C.intra, width: 6, d: FR.sigmoid, label: 'Sigma', labelAt: [208, 168], pin: [180, 164] },
      { id: 'spl', kind: 'organ', color: C.intra, d: FR.spleen, label: 'Barea', labelAt: [208, 62], pin: [212, 66] },
      { id: 'duo', color: C.retro, width: 7, d: FR.d2 + ' ' + FR.d3.replace('M', 'L') + ' ' + FR.d4.replace('M', 'L'), at: 1, label: 'Duodeno 2.–4.', labelAt: [92, 104], pin: [104, 104] },
      { id: 'panc', kind: 'organ', color: '#f6c690', d: FR.pancreas, at: 1, label: 'Area', labelAt: [92, 80], pin: [112, 92] },
      { id: 'asc', color: C.retro, width: 6, d: FR.ascending, at: 1, label: 'Goranzkoa', labelAt: [92, 136], pin: [106, 136] },
      { id: 'desc', color: C.retro, width: 6, d: FR.descending, at: 1, label: 'Beheranzkoa', labelAt: [208, 146], pin: [200, 140] },
      { id: 'mes', color: C.meso, width: 3, d: 'M160,104 L176,126 M156,112 L170,140', at: 2, label: 'Mesenterioa', labelAt: [208, 112], pin: [170, 130] },
      { id: 'eso', color: C.extra, width: 6, d: FR.esof, at: 3, label: 'Hestegorria', labelAt: [92, 14], pin: [162, 18] },
      { id: 'rec', color: C.extra, width: 7, d: FR.rectum + ' ' + FR.anal.replace('M', 'L'), at: 3, label: 'Ondestea, uzki hodia', labelAt: [92, 170], pin: [150, 182] },
    ],
    rules: [
      { at: 0, text: 'BERDEA: peritoneo barrukoak (errai orria + mesoa)' },
      { at: 1, text: 'LARANJA: peritoneo atzekoak' },
      { at: 3, text: 'MOREA: peritoneo kanpokoak' },
    ],
  },

  /* ═══════════════ 25 · Bronkio zuhaitza ═══════════════ */
  {
    stage: 'arnas-zuhaitza',
    title: 'Bronkio zuhaitza: 3 + 2 lobulu',
    view: FRONT,
    tree: ['resp-root'],
    parts: [
      { id: 'fg', group: 'fg', width: 6, d: 'M168,8 L168,120', label: 'Aurreko hestea', labelAt: [208, 20], pin: [168, 24] },
      { id: 'bud', group: 'resp', width: 7, d: 'M150,10 L150,60', label: 'Arnas hastapena', sub: '22. eguna', labelAt: [92, 20], pin: [150, 30] },
      { id: 'prim', group: 'resp', width: 6, d: 'M150,60 C140,64 132,70 126,80 M150,60 C160,64 168,70 174,80', at: 1, node: 'resp-birika', label: 'Bronkio primarioak', labelAt: [92, 62], pin: [136, 70] },
      { id: 'secR', group: 'resp', width: 4, d: 'M126,80 L108,84 M126,80 L110,104 M126,80 L124,118', at: 2, node: 'resp-sek', label: 'Esk.: 3 sekundario', sub: '3 lobulu', labelAt: [92, 100], pin: [112, 100] },
      { id: 'secL', group: 'resp', width: 4, d: 'M174,80 L192,92 M174,80 L178,114', at: 2, node: 'resp-sek', label: 'Ezk.: 2 sekundario', sub: '2 lobulu', labelAt: [208, 96], pin: [190, 92] },
      { id: 'ter', group: 'resp', width: 2, kind: 'thin', d: 'M108,84 L98,78 M108,84 L100,92 M110,104 L98,110 M110,104 L104,118 M124,118 L116,130 M124,118 L130,132 M192,92 L204,86 M192,92 L202,102 M178,114 L172,128 M178,114 L190,126', at: 3, node: 'resp-ter', label: 'Tertziarioak', sub: 'segmentarioak, 6. astea', labelAt: [92, 140], pin: [118, 128] },
      { id: 'lar', kind: 'label', d: '', pin: [150, 16], at: 4, node: 'resp-laringo', label: 'Laringea → trakea', sub: 'C kartilagoak', labelAt: [208, 50] },
    ],
    rules: [
      { at: 1, text: '~16 adarkadura → bronkio zuhaitz osoa' },
      { at: 2, text: '5. astea: eskuinean 3, ezkerrean 2 (lobuluak)' },
      { at: 4, text: 'Trakea → bronkio nagusiak → lobarrak → segmentarioak' },
    ],
  },

  /* ═══════════════ 26 · Bronkioloak eta albeoloak ═══════════════ */
  {
    stage: 'albeoloak',
    title: 'Bronkiolotik albeolora',
    view: { name: 'Handitua (bukaerazko bronkioloa)' },
    tree: ['resp-bukaera'],
    parts: [
      { id: 'tb', group: 'resp', width: 8, d: 'M150,8 L150,50', node: 'resp-bukaera', label: 'Bukaerazko bronkioloa', sub: '16. astea, kartilagorik ez', labelAt: [92, 24], pin: [150, 28] },
      { id: 'rb', group: 'resp', width: 5, d: 'M150,50 L120,86 M150,50 L180,86', at: 1, node: 'resp-arnasb', label: 'Arnas bronkioloak', sub: '16.–28. asteak', labelAt: [208, 52], pin: [170, 72] },
      { id: 'sac', kind: 'organ', color: '#bfe3cf', d: `${blob(112, 104, 14, 12)} ${blob(188, 104, 14, 12)}`, at: 2, node: 'resp-zakuak', label: 'Bukaerazko zakuak', sub: '28.–36. asteak', labelAt: [92, 104], pin: [104, 104] },
      { id: 'cap', kind: 'thin', color: C.aorta, width: 2, d: 'M94,124 C110,132 120,130 130,122 M170,122 C180,130 196,132 206,124', at: 3, label: 'Kapilarrak (36. astea)', labelAt: [208, 140], pin: [196, 128] },
      { id: 'p1', kind: 'label', d: '', pin: [100, 100], at: 4, label: 'I. pneumozitoak', sub: 'zapalak', labelAt: [92, 150] },
      { id: 'p2', kind: 'organ', color: '#2f9e6e', d: `${blob(122, 96, 3, 3)} ${blob(196, 96, 3, 3)}`, at: 4, node: 'resp-surf', label: 'II. pneumozitoak', sub: 'surfaktantea, 7. hil.', labelAt: [208, 100], pin: [196, 96] },
      { id: 'thin', kind: 'thin', color: '#2f9e6e', width: 1, d: 'M98,104 C98,90 126,90 126,104', at: 5, node: 'resp-heldu', label: 'Albeolo helduak', sub: 'jaio ondoko 2–3 urtera', labelAt: [92, 176], pin: [104, 96] },
      { id: 'fluid', kind: 'label', d: '', pin: [150, 150], at: 6, label: 'Jaiotzean likidoa → odolera', sub: 'surfaktantea geratzen', labelAt: [208, 176] },
    ],
    rules: [
      { at: 4, text: 'Surfaktantea: gainazaleko tentsioa jaitsi → kolapsoa ekidin' },
      { at: 6, text: 'Jaiotzean: likidoa odolera, mukia kanpora, surfaktantea geratzen' },
    ],
  },
];

/** Names stacked so none overlaps (the slides also spread them per beat). */
export const PLATES_14: StagePlate[] = RAW.map(studyPlate).map((pl) => ({ ...pl, parts: spreadLabels(pl.parts) }));
