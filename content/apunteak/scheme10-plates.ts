import type { PlatePart, PlateView, StagePlate } from '@/content/sim-scheme';
import { blob, spreadLabels } from './plate-kit';

/**
 * Topic 10 stage drawings (300 × 190 frame, midline x = 150, names in the gutters x ≤ 92 / x ≥ 208).
 * Colours as the 3D models: one colour per heart-tube segment (sinus violet, atrium orange, ventricle
 * cyan, bulbus green), blood by its oxygen (red oxygenated, blue poorly oxygenated). Front views put the
 * embryo's right on the viewer's left; the sinus venosus is seen from behind, as in the notes' figure.
 */

const C = {
  island: '#e8554e',
  plexus: '#ec6f9e',
  plate: '#e05592',
  endo: '#f472b6',
  myo: '#d6337a',
  epi: '#f3b5c4',
  epimyo: '#e46a8c',
  jelly: '#a9e4dc',
  visceral: '#e0707f',
  o2: '#e5484d',
  de: '#3b82f6',
  sinus: '#9b7bf0',
  sinusDeep: '#6a4bc4',
  sinusLight: '#cdbdf8',
  atrium: '#ef7d2d',
  atriumLight: '#f8dcc4',
  vent: '#22b8cf',
  bulb: '#3fbf73',
  prox: '#2fa865',
  proxDeep: '#1d7a44',
  conus: '#9ccc3c',
  trunk: '#d2bf86',
  ecto: '#4f86d9',
  neural: '#3557b8',
  endoderm: '#e3c04a',
  noto: '#8a7a66',
  cavity: '#cfeedd',
  wall: '#efe9df',
  septum: '#d9b45a',
  memb: '#7a8fb8',
  node: '#ffd23f',
  secundum: '#e3a35a',
  primum: '#c47a2c',
  crista: '#a3306a',
};

/** A closed ring path (for stroked layers around the heart tube). */
const ring = (cx: number, cy: number, r: number) => blob(cx, cy, r, r * 0.75);

/** The horseshoe of the cardiogenic area, seen from above: points along it (head at the top). */
const HS = { cx: 150, cy: 74, rx: 46, ry: 46 };
const hsPoint = (t: number) => {
  // t from 0 (left arm, caudal end) over the top (0.5) to 1 (right arm)
  const a = Math.PI * (1.15 - 1.3 * t);
  return [HS.cx + HS.rx * Math.cos(a), HS.cy - HS.ry * Math.sin(a)] as const;
};
const r1 = (n: number) => Math.round(n * 10) / 10;
const hsPath = (t0: number, t1: number) => {
  const pts = Array.from({ length: 13 }, (_, i) => hsPoint(t0 + ((t1 - t0) * i) / 12));
  return `M${r1(pts[0][0])},${r1(pts[0][1])} ` + pts.slice(1).map(([x, y]) => `L${r1(x)},${r1(y)}`).join(' ');
};
const islands = () =>
  Array.from({ length: 11 }, (_, i) => {
    const [x, y] = hsPoint(i / 10);
    return blob(r1(x), r1(y), 4.5, 4);
  }).join(' ');

const DISC: PlateView = { name: 'Diskoa goitik ikusita', top: 'burua goian', left: 'eskuina', right: 'ezkerra' };
const TRANS: PlateView = { name: 'Zeharkako ebaketa', top: 'bizkarra goian', left: 'eskuina', right: 'ezkerra' };
const SAG: PlateView = { name: 'Ebaketa sagitala', top: 'bizkarra goian', left: 'burua', right: 'buztana' };
const FRONT: PlateView = { name: 'Aurretik ikusita', top: 'burua goian', left: 'eskuina', right: 'ezkerra' };
const BACK: PlateView = { name: 'Atzetik ikusita', top: 'burua goian', left: 'ezkerra', right: 'eskuina' };
const INSIDE: PlateView = { name: 'Eskuineko aurikula barrutik', top: 'burua goian', left: 'aurrea', right: 'aurikula arteko trenkada' };

/* ——— Folded cross-section at heart level (beats 2+ of «bihotz-hodia»). ——— */
const HEART = { cx: 150, cy: 134 };

/* ——— Front view of the straight heart tube (topic 10, sections 1–2). ——— */
const TUBE = {
  sac: blob(150, 28, 13, 6),
  bulb: blob(150, 52, 12, 17),
  vent: blob(150, 86, 17, 17),
  atrR: blob(134, 117, 12, 9),
  atrL: blob(166, 117, 12, 9),
  sinus: 'M112,140 C112,130 188,130 188,140 C188,150 112,150 112,140 Z',
};

/** The heart veins at the venous end of the straight tube, both sides (front view). */
const veins = (at: number): PlatePart[] => [
  { id: 'v-kardR', color: C.de, width: 3, d: 'M104,26 C100,60 100,100 112,122 L126,126', at, node: 'z-kardinal', label: 'Aurreko kardinala', labelAt: [92, 30], pin: [102, 44] },
  { id: 'v-kardRpost', color: C.de, width: 3, d: 'M104,184 C100,160 102,136 112,124', at, node: 'z-kardinal', label: 'Atzeko kardinala', labelAt: [92, 180], pin: [102, 170] },
  { id: 'v-kardL', color: C.de, width: 3, d: 'M196,26 C200,60 200,100 188,122 L174,126 M196,184 C200,160 198,136 188,124', at },
  { id: 'v-komR', kind: 'label', d: '', at, node: 'z-kardinal', label: 'Kardinal komuna', labelAt: [92, 104], pin: [110, 120] },
  { id: 'v-vitR', color: C.de, width: 3, d: 'M124,130 C114,148 108,166 104,184', at, node: 'z-bitelino', label: 'Zain bitelinoa', sub: 'O₂ gutxi', labelAt: [92, 142], pin: [112, 160] },
  { id: 'v-vitL', color: C.de, width: 3, d: 'M176,130 C186,148 192,166 196,184', at },
  { id: 'v-umbR', color: C.o2, width: 3, d: 'M132,134 C126,152 122,170 120,188', at, node: 'z-zilbor', label: 'Zilborreko zaina', sub: 'oxigenatua', labelAt: [92, 162], pin: [123, 172] },
  { id: 'v-umbL', color: C.o2, width: 3, d: 'M168,134 C174,152 178,170 180,188', at },
];

const RAW: StagePlate[] = [
  /* ═══════════════ 1 · Eskualde kardiogenikoa ═══════════════ */
  {
    stage: 'eskualde-kardiogenikoa',
    title: 'Odol irlatxoetatik ferra formako tutura',
    view: DISC,
    tree: ['k-irlatxoak', 'a-aortak'],
    rules: [{ at: 4, text: 'Odol irlatxoak → hodien sarea → ferra formako tutua' }],
    parts: [
      { id: 'disc', kind: 'organ', color: '#dbe7fa', d: blob(150, 100, 56, 82), label: 'Disko enbrionarioa', labelAt: [208, 176], pin: [190, 160] },
      { id: 'neural', kind: 'organ', color: '#9fb4ea', d: blob(150, 98, 20, 30), label: 'Plaka neurala', labelAt: [208, 112], pin: [166, 104] },
      { id: 'memb', kind: 'organ', color: C.memb, d: blob(150, 52, 7, 4), label: 'Mintz bukofaringeoa', labelAt: [208, 52], pin: [156, 52], labelFrom: 5 },
      { id: 'streak', color: '#5b6f99', width: 4, d: 'M150,134 L150,172', label: 'Lerro primitiboa', labelAt: [92, 168], pin: [150, 160] },
      {
        id: 'migr', kind: 'flow', color: C.island, width: 2.5, d: 'M146,136 C124,128 108,108 108,84 M154,136 C176,128 192,108 192,84', at: 1, goneAt: 2,
        label: 'Zelulak migratzen', sub: 'zefalikora eta alboetara', labelAt: [92, 132], pin: [116, 118], labelUntil: 1,
      },
      { id: 'isl', kind: 'organ', solid: true, color: C.island, d: islands(), at: 2, goneAt: 4, node: 'k-irlatxoak', label: 'Odol irlatxoak', sub: 'errai orrian', labelUntil: 3, labelAt: [92, 56], pin: [114, 46] },
      { id: 'net', kind: 'thin', color: C.plexus, width: 2, d: hsPath(0, 1), at: 3, goneAt: 4, label: 'Odol zelulak eta hodiak', labelUntil: 3, labelAt: [208, 30], pin: [178, 36] },
      { id: 'tube', color: C.plexus, width: 7, d: hsPath(0, 1), at: 4, node: 'k-tutua', label: 'Ferra formako tutua', labelAt: [92, 30], pin: [128, 34], labelUntil: 4 },
      { id: 'plate', color: C.plate, width: 9, d: hsPath(0.3, 0.7), at: 5, node: 'k-plaka', label: 'Plaka kardiogenikoa', sub: 'erdian', labelAt: [92, 22], pin: [140, 29] },
      { id: 'endoR', color: C.endo, width: 7, d: hsPath(0, 0.3), at: 5, node: 'k-endohodiak', label: 'Endokardio hodiak', sub: 'alboetan', labelAt: [92, 92], pin: [105, 92] },
      { id: 'endoL', color: C.endo, width: 7, d: hsPath(0.7, 1), at: 5, node: 'k-endohodiak' },
      { id: 'noto', color: C.noto, width: 3, d: 'M150,132 L150,60', at: 6, label: 'Notokorda', labelAt: [208, 140], pin: [150, 124] },
      { id: 'aorR', color: C.o2, width: 4, d: 'M110,74 C124,66 138,68 140,80 L140,128', at: 6, node: 'a-aortak', label: 'Aorta dortsalak', sub: 'notokordaren ondoan', labelAt: [208, 80], pin: [160, 96] },
      { id: 'aorL', color: C.o2, width: 4, d: 'M190,74 C176,66 162,68 160,80 L160,128', at: 6, node: 'a-aortak' },
    ],
  },

  /* ═══════════════ 2 · Tolespenak eta bihotz hodia ═══════════════ */
  {
    stage: 'bihotz-hodia',
    title: 'Tolespenak: bihotz hodia eta haren geruzak',
    view: TRANS,
    views: [
      { at: 1, view: SAG },
      { at: 2, view: TRANS },
    ],
    tree: ['k-endohodiak', 'k-epimio', 'k-mesokardioa', 'a-aortak'],
    rules: [
      { at: 0, text: 'Diskoa laua oraindik: bi endokardio hodiak alboetan' },
      { at: 1, text: 'Tolespen zefalokaudala: plaka kardiogenikoa lepotik toraxera' },
      { at: 2, text: 'Zeharkako tolespena: bi endokardio hodiak → hodi bakarra' },
      { at: 4, text: 'Hiru geruza: endokardioa · miokardioa · epikardioa' },
    ],
    parts: [
      // beat 0 — flat disc, cross-section
      { id: 'f-ecto', kind: 'organ', color: C.ecto, d: 'M96,58 L204,58 L204,64 L96,64 Z', goneAt: 1, labelUntil: 0, label: 'Ektodermoa', labelAt: [208, 52], pin: [190, 61] },
      { id: 'f-neural', kind: 'organ', color: C.neural, d: 'M128,56 L172,56 L172,66 L128,66 Z', goneAt: 1, labelUntil: 0, label: 'Plaka neurala', labelAt: [92, 50], pin: [134, 60] },
      { id: 'f-noto', kind: 'organ', color: C.noto, d: blob(150, 73, 5, 4), goneAt: 1, labelUntil: 0, label: 'Notokorda', labelAt: [208, 72], pin: [155, 73] },
      { id: 'f-coelR', kind: 'organ', color: C.cavity, d: 'M98,70 C110,66 128,70 130,80 C126,90 110,90 98,86 Z', goneAt: 1, labelUntil: 0, label: 'Enbrioi barruko zeloma', labelAt: [92, 74], pin: [108, 78] },
      { id: 'f-coelL', kind: 'organ', color: C.cavity, d: 'M202,70 C190,66 172,70 170,80 C174,90 190,90 202,86 Z', goneAt: 1 },
      { id: 'f-tubeR', kind: 'organ', solid: true, color: C.endo, d: blob(114, 92, 7, 5), goneAt: 1, labelUntil: 0, node: 'k-endohodiak', label: 'Endokardio hodiak', sub: 'errai orrian', labelAt: [92, 100], pin: [110, 93] },
      { id: 'f-tubeL', kind: 'organ', solid: true, color: C.endo, d: blob(186, 92, 7, 5), goneAt: 1, node: 'k-endohodiak' },
      { id: 'f-endo', kind: 'organ', color: C.endoderm, d: 'M96,98 L204,98 L204,103 L96,103 Z', goneAt: 1, labelUntil: 0, label: 'Endodermoa', labelAt: [208, 102], pin: [192, 100] },
      // beat 1 — head fold, sagittal
      {
        id: 's-body', kind: 'organ', color: '#c9d8f4', d: 'M104,128 C98,80 126,46 158,46 C190,46 206,80 202,128 L192,128 C194,90 182,58 158,58 C132,58 112,88 114,128 Z', at: 1, goneAt: 2, labelUntil: 1,
        label: 'Enbrioiaren bizkarra (hodi neurala)', labelAt: [208, 52], pin: [182, 56],
      },
      { id: 's-gut', kind: 'organ', color: C.endoderm, d: 'M120,128 C120,96 136,76 160,76 C182,76 192,98 192,128 L184,128 C184,102 176,86 160,86 C142,86 128,102 128,128 Z', at: 1, goneAt: 2, labelUntil: 1, label: 'Aurreko hestea', labelAt: [208, 100], pin: [186, 108] },
      { id: 's-memb', kind: 'organ', color: C.memb, d: blob(126, 112, 4, 6), at: 1, goneAt: 2, labelUntil: 1, label: 'Mintz bukofaringeoa', labelAt: [92, 98], pin: [124, 108] },
      { id: 's-peri', kind: 'organ', color: C.cavity, d: blob(118, 140, 16, 12), at: 1, goneAt: 2, labelUntil: 1, label: 'Perikardio barrunbea', labelAt: [92, 156], pin: [108, 146] },
      { id: 's-heart', kind: 'organ', solid: true, color: C.plate, d: blob(118, 140, 9, 6), at: 1, goneAt: 2, labelUntil: 1, node: 'k-plaka', label: 'Plaka kardiogenikoa', sub: 'lepotik toraxera', labelAt: [92, 132], pin: [112, 138] },
      { id: 's-move', kind: 'flow', color: C.plate, width: 2.5, d: 'M108,64 C98,90 102,114 112,130', at: 1, goneAt: 2 },
      // beats 2+ — folded embryo, cross-section at heart level
      { id: 'body', kind: 'organ', color: C.wall, d: 'M150,20 C196,20 206,60 206,100 C206,146 186,178 150,178 C114,178 94,146 94,100 C94,60 104,20 150,20 Z', at: 2 },
      { id: 'tube-n', kind: 'organ', color: C.neural, d: blob(150, 38, 11, 11), at: 2, label: 'Hodi neurala', labelAt: [92, 30], pin: [141, 36] },
      { id: 'noto', kind: 'organ', color: C.noto, d: blob(150, 58, 4, 4), at: 2, label: 'Notokorda', labelAt: [92, 52], pin: [147, 58], labelFrom: 6 },
      { id: 'gut', kind: 'organ', color: C.endoderm, d: blob(150, 84, 12, 8), at: 2, label: 'Aurreko hestea', labelAt: [208, 84], pin: [161, 84] },
      { id: 'peri', kind: 'organ', color: C.cavity, d: blob(150, 134, 40, 32), at: 2, label: 'Perikardio barrunbea', labelAt: [208, 160], pin: [180, 152] },
      { id: 'meso', kind: 'organ', color: C.visceral, d: 'M146,92 L154,92 L154,116 L146,116 Z', at: 3, goneAt: 5, node: 'k-mesokardioa', label: 'Mesokardio dortsala', sub: 'behin-behinekoa', labelAt: [92, 98], pin: [147, 104], labelFrom: 5 },
      { id: 'sinusT', kind: 'label', d: '', at: 5, node: 'k-zeharsinua', label: 'Perikardioaren zeharkako sinua', labelAt: [208, 104], pin: [152, 106] },
      { id: 'jelly', kind: 'organ', color: C.jelly, d: ring(HEART.cx, HEART.cy, 15), at: 4, node: 'k-gelatina', label: 'Bihotz gelatina', sub: 'miokardioak jariatua', labelAt: [208, 138], pin: [163, 136] },
      { id: 'epimyo', color: C.epimyo, width: 6, d: ring(HEART.cx, HEART.cy, 18), at: 3, goneAt: 4, labelUntil: 3, node: 'k-epimio', label: 'Orri epimiokardikoa', sub: '→ miokardioa + epikardioa', labelAt: [92, 150], pin: [133, 140] },
      { id: 'myo', color: C.myo, width: 5, d: ring(HEART.cx, HEART.cy, 18), at: 4, node: 'k-miokardioa', label: 'Miokardioa', sub: 'tarteko geruza', labelAt: [92, 142], pin: [133, 138] },
      { id: 'epi', color: C.epi, width: 2, d: ring(HEART.cx, HEART.cy, 22), at: 4, node: 'k-epikardioa', label: 'Epikardioa', sub: 'errai perikardioa', labelAt: [92, 164], pin: [131, 148] },
      { id: 'endoc', color: C.endo, width: 3, d: ring(HEART.cx, HEART.cy, 9), at: 2, node: 'k-hodia', label: 'Endokardio hodi bakarra', sub: 'bi hodiak fusionatuta', labelAt: [92, 124], pin: [141, 132], labelUntil: 3 },
      { id: 'endocL', kind: 'label', d: '', at: 4, node: 'k-endokardioa', label: 'Endokardioa', sub: 'barneko geruza', labelAt: [92, 124], pin: [141, 132] },
      { id: 'aorR', color: C.o2, width: 4, d: blob(137, 66, 3, 3), at: 6, node: 'a-aortak', label: 'Aorta dortsalak', sub: 'notokordatik gertu', labelAt: [208, 60], pin: [163, 66] },
      { id: 'aorL', color: C.o2, width: 4, d: blob(163, 66, 3, 3), at: 6, node: 'a-aortak' },
      { id: 'arch', color: C.o2, width: 3, d: 'M134,68 C118,80 120,108 138,122 M166,68 C182,80 180,108 162,122', at: 7, node: 'a-arkuak', label: 'Lehen arku aortikoak', sub: 'aorta bakoitzeko bat', labelAt: [208, 122], pin: [176, 96] },
    ],
  },

  /* ═══════════════ 3 · Lehen zirkulazioa ═══════════════ */
  {
    stage: 'zirkulazio-goiztiarra',
    title: 'Lehen zirkulazioa: zainak bihotzera, arteriak bihotzetik',
    view: FRONT,
    tree: ['k-hodia', 'z-kardinal', 'z-bitelino', 'z-zilbor', 'a-aortak'],
    rules: [
      { at: 3, text: 'Gorria: odol oxigenatua · urdina: oxigeno gutxikoa' },
      { at: 10, text: 'Zain eta arteria guztiak bikoitiak; odolak atrio primitiboan nahasten' },
    ],
    parts: [
      { id: 'tube', color: C.plate, width: 11, d: 'M150,30 L150,140', node: 'k-hodia', label: 'Bihotz hodia', labelAt: [92, 80], pin: [145, 84], labelUntil: 1 },
      { id: 'endA', kind: 'label', d: '', node: 'k-arteriamut', label: 'Arteria muturra', labelAt: [92, 56], pin: [146, 34] },
      { id: 'endV', kind: 'label', d: '', node: 'k-zainmut', label: 'Zain muturra', labelAt: [92, 122], pin: [146, 136], labelUntil: 1 },
      ...veins(1),
      { id: 'sac', kind: 'organ', solid: true, color: C.trunk, d: TUBE.sac, at: 2, node: 'b-zakua', label: 'Aorta zakua', labelAt: [208, 22], pin: [160, 28] },
      { id: 'sBulb', color: C.bulb, width: 12, d: 'M150,36 L150,66', at: 2, node: 'b-bulboa', label: 'Arteria bulboa', labelAt: [208, 52], pin: [156, 52] },
      { id: 'sVent', color: C.vent, width: 12, d: 'M150,68 L150,98', at: 2, node: 'v-atal', label: 'Atal bentrikularra', labelAt: [208, 82], pin: [156, 84] },
      { id: 'sAtr', color: C.atrium, width: 12, d: 'M150,100 L150,120', at: 2, node: 'au-atal', label: 'Atal aurikularra', labelAt: [208, 104], pin: [156, 110] },
      { id: 'sSin', kind: 'organ', solid: true, color: C.sinus, d: 'M118,128 C118,120 182,120 182,128 C182,138 118,138 118,128 Z', at: 2, node: 's-sinua', label: 'Zain sinua', labelAt: [208, 124], pin: [176, 128] },
      { id: 'aorR', color: C.o2, width: 3, d: 'M140,30 L140,170', at: 7, node: 'a-aortak', label: 'Aorta dortsalak', labelAt: [208, 144], pin: [160, 150] },
      { id: 'aorL', color: C.o2, width: 3, d: 'M160,30 L160,170', at: 7, node: 'a-aortak' },
      { id: 'arch', color: C.o2, width: 3, d: 'M150,24 C146,10 140,10 140,30 M150,24 C154,10 160,10 160,30', at: 7, node: 'a-arkuak', label: 'Arku aortikoak', labelAt: [208, 8], pin: [156, 14] },
      { id: 'vitA', color: C.de, width: 2.5, d: 'M140,154 C144,166 146,178 148,188 M160,154 C156,166 154,178 152,188', at: 9, node: 'a-bitelo', label: 'Bitelo arteriak', labelAt: [208, 164], pin: [157, 168] },
      { id: 'umbA', color: C.de, width: 2.5, d: 'M140,170 C134,178 130,184 128,190 M160,170 C166,178 170,184 172,190', at: 9, node: 'a-zilbor', label: 'Zilborreko arteriak', labelAt: [208, 182], pin: [168, 184] },
      { id: 'mix', kind: 'flow', color: '#ffffff', width: 2.5, d: 'M150,134 L150,40', at: 10, label: 'Odola nahasten', labelAt: [208, 38], pin: [152, 46] },
    ],
  },

  /* ═══════════════ 4 · Bihotz hodiaren atalak ═══════════════ */
  {
    stage: 'bihotz-atalak',
    title: 'Bihotz hodiaren atalak (21. eguna)',
    view: FRONT,
    tree: ['b-bulboa', 'v-atal', 'au-atal', 's-sinua'],
    rules: [
      { at: 1, text: '21. eguna: estuguneak eta zabalkuntzak, goitik behera' },
      { at: 6, text: 'Odola: zainak → zain sinua → aurikulak → bentrikularra → bulbarra' },
    ],
    parts: [
      { id: 'peri', kind: 'organ', color: C.cavity, d: blob(150, 66, 38, 44), label: 'Perikardio barrunbea', labelAt: [208, 22], pin: [182, 40] },
      { id: 'septum', kind: 'organ', color: '#f0dfb2', d: 'M98,104 L202,104 L202,160 L98,160 Z', at: 5, label: 'Septum transversuma', labelAt: [208, 176], pin: [194, 156] },
      { id: 'tube', color: C.plate, width: 12, d: 'M150,24 L150,140', goneAt: 1, labelUntil: 0, node: 'k-hodia', label: 'Bihotz hodia (zuzena)', labelAt: [92, 84], pin: [145, 84] },
      { id: 'endA', kind: 'label', d: '', node: 'k-arteriamut', label: 'Arteria muturra', sub: 'goiko muturra', labelAt: [92, 22], pin: [146, 26] },
      { id: 'endV', kind: 'label', d: '', node: 'k-zainmut', label: 'Zain muturra', sub: 'beheko muturra', labelAt: [92, 150], pin: [146, 140], labelUntil: 3 },
      { id: 'sac', kind: 'organ', solid: true, color: C.trunk, d: TUBE.sac, at: 1, labelFrom: 2, node: 'b-zakua', label: 'Aorta zakua', labelAt: [208, 36], pin: [160, 28] },
      { id: 'bulb', kind: 'organ', solid: true, color: C.bulb, d: TUBE.bulb, at: 1, labelFrom: 2, node: 'b-bulboa', label: 'Atal bulbarra', sub: 'arteria bulboa', labelAt: [208, 54], pin: [160, 54] },
      { id: 'vent', kind: 'organ', solid: true, color: C.vent, d: TUBE.vent, at: 1, labelFrom: 3, node: 'v-atal', label: 'Atal bentrikularra', labelAt: [208, 86], pin: [164, 86] },
      { id: 'atrR', kind: 'organ', solid: true, color: C.atrium, d: TUBE.atrR, at: 1, labelFrom: 3, node: 'au-atal', label: 'Atal aurikularra', sub: 'bikoitza hasieran', labelAt: [92, 112], pin: [128, 116] },
      { id: 'atrL', kind: 'organ', solid: true, color: C.atrium, d: TUBE.atrL, at: 1, node: 'au-atal' },
      { id: 'sinus', kind: 'organ', solid: true, color: C.sinus, d: TUBE.sinus, at: 1, labelFrom: 4, node: 's-sinua', label: 'Zain sinuak', sub: 'bikoitzak', labelAt: [208, 140], pin: [182, 140] },
      { id: 'veins', color: C.de, width: 3, d: 'M116,146 L104,176 M126,148 L122,180 M184,146 L196,176 M174,148 L178,180', at: 4, node: 'z-kardinal', label: 'Zainak sinuetan bukatzen', sub: 'zilborrekoak, bitelinoak, kardinal komunak', labelAt: [92, 176], pin: [110, 164] },
      { id: 'arch', color: C.o2, width: 3, d: 'M140,26 C128,18 116,20 112,34 M160,26 C172,18 184,20 188,34', at: 0, node: 'a-arkuak', label: 'Arku aortikoak', labelAt: [92, 40], pin: [116, 26] },
      { id: 'flow', kind: 'flow', color: '#ffffff', width: 2.5, d: 'M150,146 L150,32', at: 6, label: 'Odolaren bidea: behetik gora', labelAt: [92, 64], pin: [150, 70] },
    ],
  },

  /* ═══════════════ 5 · Bihotz lakioa ═══════════════ */
  {
    stage: 'bihotz-lakioa',
    title: 'Bihotz lakioa (23.–28. egunak)',
    view: FRONT,
    tree: ['k-lakioa', 'b-bulboa', 'v-atal', 'au-atal', 's-sinua'],
    rules: [
      { at: 3, text: 'Bulbobentrikularra aurrera-behera-eskuinera; aurikularrak ezkerrera-atzera-gora' },
      { at: 5, text: 'Aurretik ikusita: enbrioiaren eskuina zure ezkerrean' },
    ],
    parts: [
      { id: 'straight', color: C.plate, width: 10, d: 'M150,24 L150,164', goneAt: 4, labelUntil: 3, node: 'k-hodia', label: 'Bihotz hodi luze eta zuzena', labelAt: [92, 90], pin: [145, 90] },
      { id: 'cran', kind: 'flow', color: C.bulb, width: 3, d: 'M146,50 C138,70 126,90 118,112', at: 1, goneAt: 4, labelUntil: 3, label: 'Alde zefalikoa: aurrera, behera, eskuinera', labelAt: [92, 116], pin: [122, 104] },
      { id: 'caud', kind: 'flow', color: C.sinus, width: 3, d: 'M154,150 C164,128 174,100 180,70', at: 2, goneAt: 4, labelUntil: 3, label: 'Alde kaudala: atzera, gora, ezkerrera', labelAt: [208, 120], pin: [170, 120] },
      { id: 'sinus', kind: 'organ', solid: true, color: C.sinus, d: blob(162, 34, 22, 7), at: 4, labelFrom: 6, node: 's-sinua', label: 'Zain sinua (atzean)', labelAt: [208, 26], pin: [178, 32] },
      { id: 'atr', kind: 'organ', solid: true, color: C.atrium, d: blob(162, 56, 26, 13), at: 4, labelFrom: 6, node: 'au-atal', label: 'Atal aurikularra (goi-atzean)', labelAt: [208, 52], pin: [182, 56] },
      { id: 'vent', kind: 'organ', solid: true, color: C.vent, d: blob(172, 116, 20, 22), at: 4, labelFrom: 6, node: 'v-atal', label: 'Atal bentrikularra (ezkerrean)', labelAt: [208, 140], pin: [184, 126] },
      { id: 'bulb', kind: 'organ', solid: true, color: C.bulb, d: blob(122, 98, 13, 24), at: 4, labelFrom: 6, node: 'b-bulboa', label: 'Atal bulbarra (aurre-eskuinean)', labelAt: [92, 140], pin: [116, 116] },
      { id: 'sac', kind: 'organ', solid: true, color: C.trunk, d: blob(146, 22, 10, 5), at: 4 },
      { id: 'loop', color: C.plate, width: 4, d: 'M146,24 C134,44 122,70 122,100 C122,130 150,140 166,130 C184,118 182,94 172,80 C166,72 162,66 162,60', at: 4, node: 'k-lakioa', label: 'Bihotz lakioa', sub: 'bikoitzak fusionatuta', labelAt: [92, 52], pin: [130, 60] },
      { id: 'avc', kind: 'label', d: '', at: 6, node: 'v-erreten', label: 'Erreten aurikulu- bentrikularra', labelAt: [208, 84], pin: [174, 76] },
      { id: 'was', kind: 'label', d: '', at: 7, node: 'k-hodia', label: 'Hasierako hodi zuzena (puntuak)', labelAt: [92, 170], pin: [150, 156] },
    ],
  },

  /* ═══════════════ 6 · Atal bulbarra ═══════════════ */
  {
    stage: 'atal-bulbarra',
    title: 'Arteria bulboa: hiru azpiatal',
    view: FRONT,
    tree: ['b-bulboa'],
    rules: [{ at: 5, text: 'Hurbilekoa → esk. bentrikulua · konoa → infundibuluak · enborra → sustraiak' }],
    parts: [
      { id: 'sac', kind: 'organ', solid: true, color: C.trunk, d: blob(150, 24, 16, 7), node: 'b-zakua', label: 'Aorta zakua', labelAt: [208, 18], pin: [162, 24] },
      { id: 'arch', color: C.o2, width: 3, d: 'M136,24 C120,20 112,28 110,42 L110,96 M164,24 C180,20 188,28 190,42 L190,96', node: 'a-arkuak', label: 'Aorta arkuak → aorta dortsalak', labelAt: [92, 24], pin: [114, 32] },
      { id: 'bulb', kind: 'organ', solid: true, color: C.bulb, d: 'M140,32 L160,32 C166,60 168,100 172,150 C160,162 140,162 128,150 C132,100 134,60 140,32 Z', goneAt: 1, labelUntil: 0, node: 'b-bulboa', label: 'Arteria bulboa', labelAt: [208, 96], pin: [160, 96] },
      { id: 'trunk', kind: 'organ', solid: true, color: C.trunk, d: 'M140,32 L160,32 C162,44 163,56 164,68 L136,68 C137,56 138,44 140,32 Z', at: 1, node: 'b-enbor', label: 'Enbor arteriosoa', sub: 'urrunekoa', labelAt: [208, 62], pin: [160, 58] },
      { id: 'conus', kind: 'organ', solid: true, color: C.conus, d: 'M136,70 L164,70 C165,82 166,94 167,106 L133,106 C134,94 135,82 136,70 Z', at: 1, node: 'b-konoa', label: 'Arteria konoa', sub: 'erdikoa', labelAt: [208, 88], pin: [162, 88], renamed: { at: 3, label: 'Infundibuluak', sub: 'atal lisoak' } },
      { id: 'prox', kind: 'organ', solid: true, color: C.prox, d: 'M133,108 L167,108 C176,124 178,140 172,154 C160,164 140,164 128,154 C122,140 124,124 133,108 Z', at: 1, node: 'b-hurbil', label: 'Hurbileko atala', sub: 'zabalena', labelAt: [208, 136], pin: [168, 134], renamed: { at: 2, label: 'Hasierako eskuineko bentrikulua', sub: 'atal trabekulatua' } },
      { id: 'trab', kind: 'thin', color: C.proxDeep, width: 2, d: 'M136,122 L146,130 M134,138 L146,146 M152,120 L162,128 M154,138 L166,146', at: 2, node: 'b-hesk', label: 'Muskulu trenkadak', labelAt: [92, 136], pin: [140, 140] },
      { id: 'cSept', kind: 'thin', color: '#4f6b1a', width: 2.5, d: 'M150,72 L150,104', at: 3, node: 'b-infund', label: 'Konoaren trenkada', sub: 'bi infundibulu', labelAt: [92, 90], pin: [150, 88] },
      { id: 'tSept', kind: 'thin', color: '#7d6a2e', width: 2.5, d: 'M150,34 L150,66', at: 4, label: 'Enborraren trenkada', labelAt: [92, 64], pin: [150, 58] },
      { id: 'pulm', kind: 'label', d: '', at: 4, node: 'b-birika', label: 'Birika enborraren sustraiak', sub: 'eskuineko infundibulutik', labelAt: [92, 44], pin: [144, 46] },
      { id: 'aorRoot', kind: 'label', d: '', at: 4, node: 'b-aorta', label: 'Aortaren sustraiak', sub: 'ezkerreko infundibulutik', labelAt: [208, 40], pin: [156, 46] },
    ],
  },

  /* ═══════════════ 7 · Atal bentrikularra ═══════════════ */
  {
    stage: 'atal-bentrikularra',
    title: 'Atal bentrikularra: hasierako ezkerreko bentrikulua',
    view: FRONT,
    tree: ['v-atal', 'b-hurbil'],
    parts: [
      { id: 'atr', kind: 'organ', color: C.atriumLight, d: blob(166, 46, 36, 14), at: 2, node: 'au-atal', label: 'Atal aurikularra (komuna)', sub: 'goi-atzekaldean', labelAt: [208, 34], pin: [186, 44] },
      { id: 'outflow', color: C.conus, width: 10, d: 'M122,86 C122,66 124,48 128,26', label: 'Konoa eta enborra (irteera)', labelAt: [92, 34], pin: [126, 40] },
      { id: 'prox', kind: 'organ', solid: true, color: C.prox, d: blob(122, 116, 22, 28), node: 'b-hurbil', label: 'Hasierako eskuineko bentrikulua', sub: 'bulboaren hurbileko atala', labelAt: [92, 104], pin: [112, 112] },
      { id: 'vent', kind: 'organ', solid: true, color: C.vent, d: blob(178, 118, 22, 28), node: 'v-hezk', label: 'Hasierako ezkerreko bentrikulua', sub: 'atal bentrikularra · atal trabekulatua', labelAt: [208, 112], pin: [188, 114] },
      { id: 'trabV', kind: 'thin', color: '#0e6d7c', width: 2, d: 'M168,110 L180,118 M166,126 L180,134 M184,104 L194,112 M184,124 L194,132', node: 'v-hezk', label: 'Muskulu trenkadak', labelAt: [208, 150], pin: [186, 130] },
      { id: 'hole', kind: 'organ', color: '#f6f1e7', d: blob(150, 120, 8, 11), at: 1, node: 'v-zuloa', label: 'Bentrikulu arteko zulo primarioa', labelAt: [150, 176], pin: [150, 130] },
      { id: 'avc', color: '#8fd3df', width: 7, d: 'M174,58 L178,88', at: 2, node: 'v-erreten', label: 'Erreten aurikulu- bentrikularra', labelAt: [208, 72], pin: [177, 74] },
    ],
  },

  /* ═══════════════ 8 · Atal aurikularra ═══════════════ */
  {
    stage: 'atal-aurikularra',
    title: 'Aurikula komunetik bi aurikula',
    view: FRONT,
    tree: ['au-atal'],
    rules: [{ at: 2, text: 'Bentrikuluak aurre-eskuinaldean, aurikulak goi-atzekaldean' }],
    parts: [
      { id: 'peri', kind: 'organ', color: C.cavity, d: blob(150, 96, 54, 70), label: 'Barrunbe perikardikoa', labelAt: [92, 172], pin: [112, 150] },
      { id: 'sinus', kind: 'organ', solid: true, color: C.sinus, d: blob(150, 30, 28, 7), at: 3, node: 's-sinua', label: 'Zain sinua (atzean)', sub: 'zain guztiak bertan', labelAt: [208, 20], pin: [170, 28] },
      { id: 'atrC', kind: 'organ', solid: true, color: C.atrium, d: blob(150, 56, 26, 12), node: 'au-atal', label: 'Aurikula komuna', labelAt: [208, 48], pin: [172, 54] },
      { id: 'atrR', kind: 'organ', solid: true, color: C.atrium, d: blob(120, 58, 18, 14), at: 1, node: 'au-esk', label: 'Hasierako eskuineko aurikula', labelAt: [92, 52], pin: [112, 56] },
      { id: 'atrL', kind: 'organ', solid: true, color: C.atrium, d: blob(180, 58, 18, 14), at: 1, node: 'au-ezk', label: 'Hasierako ezkerreko aurikula', labelAt: [208, 70], pin: [190, 62] },
      { id: 'vents', kind: 'organ', solid: true, color: C.vent, d: blob(166, 124, 22, 24), at: 2, node: 'v-hezk', label: 'Bentrikuluak (aurre-eskuinean)', labelAt: [208, 132], pin: [178, 128] },
      { id: 'ventR', kind: 'organ', solid: true, color: C.prox, d: blob(128, 122, 20, 24), at: 2, node: 'b-hesk' },
      { id: 'trunk0', color: C.trunk, width: 10, d: 'M118,100 L112,24', goneAt: 1, labelUntil: 0, node: 'b-enbor', label: 'Enbor arteriosoa (eskuinean)', labelAt: [92, 24], pin: [114, 40] },
      { id: 'move', kind: 'flow', color: C.trunk, width: 2.5, d: 'M118,84 L142,84', at: 0, goneAt: 1 },
      { id: 'trunk1', color: C.trunk, width: 10, d: 'M146,104 L150,24', at: 1, node: 'b-enbor', label: 'Enbor arteriosoa → erdira', labelAt: [92, 90], pin: [147, 90] },
    ],
  },

  /* ═══════════════ 9 · Zain sinua (atzetik) ═══════════════ */
  {
    stage: 'zain-sinua',
    title: 'Zain sinua: ezkerreko odola eskuinera',
    view: BACK,
    tree: ['s-sinua', 'z-zilbor', 'z-bitelino', 'z-kardinal', 'z-anast'],
    rules: [
      { at: 0, text: 'Atzetik ikusita: ezkerra ezkerrean' },
      { at: 2, text: 'Anastomosiak: ezkerreko odola eskuinera; ezkerreko zainak ixten' },
      { at: 5, text: 'Aurreko mozketa: aurikula aurretik, zain sinua atzeko paretako zulotik' },
    ],
    parts: [
      { id: 'atr', kind: 'organ', color: C.atriumLight, d: blob(150, 46, 44, 16), node: 'au-atal', label: 'Aurikula komuna', labelAt: [208, 30], pin: [178, 40] },
      { id: 'trans', color: C.sinus, width: 12, d: 'M116,96 L184,96', node: 's-sinua', label: 'Zeharkako atala', labelAt: [150, 117], pin: [150, 102] },
      { id: 'hornL', color: C.sinus, width: 16, d: 'M108,80 L108,104', node: 's-ezk', thinAt: 2, label: 'Ezkerreko luzapena', labelAt: [92, 88], pin: [102, 92], labelUntil: 2 },
      { id: 'hornL2', color: C.sinusLight, width: 9, d: 'M108,84 L108,100', at: 2, node: 's-ezk' },
      { id: 'hornR', color: C.sinus, width: 16, d: 'M192,80 L192,104', node: 's-esk', label: 'Eskuineko luzapena', labelAt: [208, 96], pin: [198, 94], renamed: { at: 4, label: 'Esk. luzapena handitzen' } },
      { id: 'hornR2', color: C.sinus, width: 22, d: 'M194,76 L194,112', at: 4, node: 's-esk' },
      { id: 'cardL', color: C.de, width: 5, d: 'M98,40 C100,58 102,70 104,78', node: 'z-ezkkard', thinAt: 2, label: 'Ezkerreko kardinal komuna', sub: 'ixten ≈10. astean', labelAt: [92, 50], pin: [100, 56] },
      { id: 'cardR', color: C.de, width: 5, d: 'M202,40 C200,58 198,70 196,78', node: 'z-kardinal', label: 'Eskuineko kardinal komuna', labelAt: [208, 56], pin: [200, 60] },
      { id: 'vitL', color: C.de, width: 5, d: 'M104,106 C102,122 100,134 98,148', node: 'z-ezkbitel', goneAt: 2, label: 'Ezkerreko zain bitelinoa', sub: 'ixten 4. asterako', labelAt: [92, 140], pin: [100, 136] },
      { id: 'vitR', color: C.de, width: 5, d: 'M196,106 C198,122 200,134 202,148', node: 'z-bitelino', label: 'Eskuineko zain bitelinoa', labelAt: [208, 140], pin: [200, 136] },
      { id: 'umbL', color: C.o2, width: 5, d: 'M114,106 C116,124 118,142 120,162', node: 'z-zilbor', label: 'Ezkerreko zilborreko zaina', labelAt: [92, 164], pin: [119, 154] },
      { id: 'umbR', color: C.o2, width: 5, d: 'M186,106 C184,124 182,142 180,162', node: 'z-eskzilbor', goneAt: 2, label: 'Eskuineko zilborreko zaina', sub: 'ixten 4. asterako', labelAt: [208, 164], pin: [181, 154] },
      { id: 'hole', kind: 'organ', color: '#e9dcfd', d: blob(150, 72, 22, 8), at: 1, goneAt: 4, node: 's-zuloa', label: 'Zulo sinoaurikularra', sub: 'hasieran oso zabala', labelAt: [208, 76], pin: [168, 72], labelUntil: 3 },
      { id: 'mixF', kind: 'flow', color: '#ffffff', width: 2.5, d: 'M150,96 L150,58', at: 1, goneAt: 2, labelUntil: 1, label: 'Odol nahasketa', labelAt: [92, 70], pin: [150, 78] },
      { id: 'anast', color: C.de, width: 4.5, d: 'M104,122 C130,130 170,130 196,122', at: 2, node: 'z-anast', label: 'Anastomosiak', labelAt: [150, 152], pin: [150, 130] },
      { id: 'anastF', kind: 'flow', color: C.de, width: 2, d: 'M112,126 C134,132 166,132 188,126', at: 2 },
      { id: 'coron', kind: 'label', d: '', at: 3, node: 's-koron', label: 'Sinu koronarioa', labelAt: [92, 100], pin: [104, 96] },
      { id: 'oblique', color: C.sinusDeep, width: 4.5, d: 'M112,82 C114,68 120,58 128,52', at: 3, node: 's-laprana', label: 'Ezk. aurikularen zain laprana', labelAt: [92, 28], pin: [120, 60] },
      { id: 'hole2', kind: 'organ', color: '#c4aefa', d: blob(174, 72, 10, 8), at: 4, node: 's-zuloa', label: 'Zuloa eskuinera', sub: 'esk. aurikulara', labelAt: [208, 76], pin: [180, 72] },
    ],
  },

  /* ═══════════════ 10 · Eskuineko aurikula (barrutik) ═══════════════ */
  {
    stage: 'eskuineko-aurikula',
    title: 'Eskuineko aurikula: atal lisoa eta trabekulatua',
    view: INSIDE,
    tree: ['s-zuloa', 'au-esk', 's-esk'],
    rules: [{ at: 8, text: 'Atal lisoa: zain sinutik · atal trabekulatua: atal aurikularretik' }],
    parts: [
      { id: 'wall', kind: 'organ', color: C.atriumLight, d: blob(150, 98, 56, 70), node: 'au-esk', label: 'Hasierako esk. aurikula', labelAt: [92, 14], pin: [116, 40], renamed: { at: 4, label: 'Behin-betiko esk. aurikula' } },
      { id: 'smooth', kind: 'organ', color: C.sinusLight, d: 'M138,34 C170,28 194,40 198,70 C202,104 200,140 186,160 C170,172 146,170 138,160 C134,120 134,70 138,34 Z', at: 4, node: 's-lisoa', label: 'Zain sinua', labelAt: [208, 124], pin: [184, 120], renamed: { at: 5, label: 'Atal lisoa' } },
      { id: 'hole', kind: 'organ', solid: true, color: C.sinus, d: blob(156, 100, 11, 26), goneAt: 4, labelUntil: 3, node: 's-zuloa', label: 'Zulo sinoaurikularra', labelAt: [208, 108], pin: [164, 104] },
      { id: 'secundum', kind: 'organ', solid: true, color: C.secundum, d: 'M198,36 C188,62 188,132 198,158 L206,156 L206,38 Z', at: 2, node: 's-secundum', label: 'Septum secundum', labelAt: [208, 76], pin: [197, 80] },
      { id: 'primum', color: C.primum, width: 4, d: 'M204,30 L204,118', at: 2, label: 'Septum primum', labelAt: [208, 58], pin: [204, 48] },
      { id: 'spurium', color: C.sinusDeep, width: 5, d: 'M156,74 L156,32', at: 1, node: 's-spurium', label: 'Septum spurium', labelAt: [208, 24], pin: [158, 40] },
      { id: 'valveRup', color: C.sinusDeep, width: 5, d: 'M146,76 C142,86 141,94 141,102', at: 1, goneAt: 3, node: 's-besk', labelUntil: 2, label: 'Eskuineko zain balbula', sub: 'goian desagertzen', labelAt: [92, 82], pin: [142, 90] },
      { id: 'valveRlo', color: C.sinusDeep, width: 5, d: 'M141,104 C141,114 143,122 148,126', at: 1, goneAt: 3, node: 's-besk' },
      { id: 'valveL', color: C.sinusDeep, width: 5, d: 'M166,76 C171,90 171,110 166,124', at: 1, node: 's-bezk', label: 'Ezkerreko zain balbula', labelAt: [208, 94], pin: [170, 98], renamed: { at: 2, label: 'Ezk. balbula → secundumarekin' } },
      { id: 'ivcValve', color: '#5b3fb8', width: 5, d: 'M140,130 C140,140 144,148 150,150', at: 3, node: 's-kababalb', label: 'Beheko kabaren balbula', labelAt: [92, 136], pin: [141, 140] },
      { id: 'csValve', color: '#5b3fb8', width: 4.5, d: 'M164,138 C168,142 174,142 178,138', at: 3, node: 's-koronbalb', label: 'Sinu koronarioaren balbula', labelAt: [208, 156], pin: [170, 141] },
      { id: 'svc', kind: 'organ', color: C.de, d: blob(166, 46, 8, 6), at: 5, node: 's-lisoa', label: 'Goiko bena kaba', labelAt: [208, 42], pin: [172, 46] },
      { id: 'ivc', kind: 'organ', color: C.de, d: blob(158, 156, 9, 6), at: 5, node: 's-lisoa', label: 'Beheko bena kaba', labelAt: [208, 168], pin: [164, 158] },
      { id: 'cs', kind: 'organ', solid: true, color: C.sinusDeep, d: blob(180, 146, 5, 4), at: 5, node: 's-koron', label: 'Sinu koronarioa', labelAt: [208, 146], pin: [184, 146] },
      { id: 'auricle', kind: 'organ', solid: true, color: C.atrium, d: blob(100, 40, 13, 10), at: 6, node: 'au-trab', label: 'Belarritxoa', labelAt: [92, 34], pin: [96, 38] },
      { id: 'pect', kind: 'thin', color: '#c46a2a', width: 3.5, d: 'M100,70 L126,74 M98,88 L126,90 M98,106 L126,106 M100,124 L126,122 M104,142 L128,138', at: 6, node: 'au-trab', label: 'Muskulu pektinioak', labelAt: [92, 100], pin: [106, 106] },
      { id: 'trabL', kind: 'label', d: '', at: 6, node: 'au-trab', label: 'Atal trabekulatua', labelAt: [92, 118], pin: [112, 120] },
      { id: 'crista', color: C.crista, width: 5.5, d: 'M136,38 C130,70 130,128 136,162', at: 7, node: 'au-gandor', label: 'Gandor terminala', labelAt: [92, 64], pin: [132, 80] },
      { id: 'sa', kind: 'organ', color: C.node, d: blob(138, 40, 5, 4), at: 7, node: 'au-gandor', label: 'Nodulu sinusala', sub: 'markapasoa', labelAt: [92, 50], pin: [134, 40] },
    ],
  },
];

export const PLATES_10: StagePlate[] = RAW.map((pl) => ({ ...pl, parts: spreadLabels(pl.parts) }));
