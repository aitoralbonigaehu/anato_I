import type { PlateView, StagePlate } from '@/content/sim-scheme';
import { blob, spreadLabels } from './plate-kit';

/**
 * Topic 12 stage drawings (300 × 190 frame, midline x = 150, names in the gutters x ≤ 92 / x ≥ 208).
 * Colours match week12-structures.ts: aortic sac ivory/gold, I sky, II lilac, III orange, IV magenta,
 * V grey, VI blue, dorsal aortas red, 7th intersegmental teal, vagus nerves yellow, limb axial cyan.
 */

const C = {
  sac: '#d9c58e',
  a1: '#7dd3fc',
  a2: '#b9a3ff',
  a3: '#f59233',
  a4: '#e0408f',
  a5: '#a3a1b3',
  a6: '#3b82f6',
  da: '#dc2626',
  is7: '#14b8a6',
  is: '#f2766b',
  nerve: '#eab308',
  lig: '#b5ada0',
  axial: '#06b6d4',
  vein: '#60a5fa',
  heart: '#ef6b6f',
  wall: '#f2ece1',
  gut: '#e8c45a',
  kidney: '#d97ca8',
  gonad: '#8b7be0',
  adrenal: '#e8963c',
  fem: '#f59e0b',
  iliacInt: '#ec4899',
};

const FRONT: PlateView = { name: 'Aurretik ikusita', top: 'burua goian', left: 'eskuina', right: 'ezkerra' };
const SAG: PlateView = { name: 'Albotik (ebaketa sagitala)', top: 'burua goian', left: 'aurrea', right: 'atzea' };
const CROSS: PlateView = { name: 'Zeharkako ebaketa', top: 'bizkarra goian', left: 'eskuina', right: 'ezkerra' };

/* ── The arch ladder: one map for every arch slide (topic 13 style: same place, same size). ──
 * Dorsal aortas at x 112 / 188, the sac's horns at x 136 / 164, arches I–VI as rungs at fixed heights. */
const XR = 104, XL = 196, HR = 136, HL = 164, TOPY = 12, BEND = 146, IS7 = 140;
const Y = [0, 28, 46, 64, 84, 100, 124];
const rungR = (n: number, x1 = HR) => `M${x1},${Y[n]} Q${(x1 + 124) / 2},${Y[n] - 6} 124,${Y[n] - 6} Q115,${Y[n] - 6} ${XR},${Y[n]}`;
const rungL = (n: number, x1 = HL) => `M${x1},${Y[n]} Q${(x1 + 176) / 2},${Y[n] - 6} 176,${Y[n] - 6} Q185,${Y[n] - 6} ${XL},${Y[n]}`;
const rungs = (n: number) => `${rungR(n)} ${rungL(n)}`;
const hornR = (top: number) => `M142,110 Q${HR},106 ${HR},98 L${HR},${top}`;
const hornL = (top: number) => `M158,110 Q${HL},106 ${HL},98 L${HL},${top}`;
const daR = (y1: number, y2: number) => `M${XR},${y1} L${XR},${y2}`;
const daL = (y1: number, y2: number) => `M${XL},${y1} L${XL},${y2}`;
const bendR = `M${XR},${BEND} C${XR},160 146,158 150,168`;
const bendL = `M${XL},${BEND} C${XL},160 154,158 150,168`;
const FUSE = `${bendR} ${bendL} M150,166 L150,184`;
const SAC = blob(150, 116, 14, 9);
const ASC = blob(150, 104, 12, 7);
const PTRUNK = blob(150, 127, 12, 7);
const BUDS = `M124,${Y[6] - 6} L122,146 M176,${Y[6] - 6} L178,146`;
/** Common carotid (horn III–IV) + whole III arch + the dorsal aorta above it (internal carotid), both sides. */
const CAROTIDS = `M${HR},${Y[4]} L${HR},${Y[3]} ${rungR(3).replace(/^M[^ ]+ /, '')} L${XR},${TOPY} M${HL},${Y[4]} L${HL},${Y[3]} ${rungL(3).replace(/^M[^ ]+ /, '')} L${XL},${TOPY}`;
/** The faint ladder behind every arch slide, so the student always knows which rung is which. */
const LADDER: StagePlate['parts'] = [
  { id: 'ctx-da', kind: 'thin', color: '#ddd5c7', width: 1.5, d: `${daR(TOPY, BEND)} ${daL(TOPY, BEND)} ${FUSE}` },
  { id: 'ctx-horns', kind: 'thin', color: '#ddd5c7', width: 1.5, d: `${hornR(Y[1])} ${hornL(Y[1])}` },
  { id: 'ctx-rungs', kind: 'thin', color: '#ddd5c7', width: 1.5, d: [1, 2, 3, 4, 5, 6].map(rungs).join(' ') },
];

const RAW: StagePlate[] = [
  /* ═══════════════ 1 · Sarrera (mirrors irudia-1) ═══════════════ */
  {
    stage: 'sarrera',
    title: 'Enbrioiaren zirkulazio sistema (4.–5. asteak)',
    view: SAG,
    tree: ['zk-enbor'],
    rules: [
      { at: 3, text: 'Zilborreko zainak (oxigenatua) + bitelo/kardinalak (O₂ gutxi) → lakioan nahasten' },
      { at: 5, text: '6 faringe arku bikote: bakoitzak bere nerbioa eta aorta arkua' },
    ],
    parts: [
      { id: 'body', kind: 'organ', color: C.wall, d: 'M120,44 C100,66 102,126 126,162 C156,178 192,158 194,106 C194,54 160,26 120,44 Z' },
      { id: 'heart', kind: 'organ', color: C.heart, d: blob(138, 102, 13, 17), label: 'Bihotz lakioa', labelAt: [92, 92], pin: [132, 102], renamed: { at: 3, label: 'Bihotz lakioa', sub: 'odola nahasten da' } },
      { id: 'out', color: C.sac, width: 6, d: 'M138,85 L138,66', at: 1, node: 'zk-enbor', label: 'Arteria enborra eta bulboa', sub: '→ aorta eta birika enborra', labelAt: [92, 56], pin: [136, 74] },
      // Dorsal aortas: down the back and on into the umbilical cord (figure 1).
      { id: 'da', color: C.da, width: 4, d: 'M158,46 C178,60 182,112 172,150 C156,162 128,158 106,154', at: 1, label: 'Aorta dortsalak', sub: '→ zilborreko arteriak', labelAt: [208, 96], pin: [178, 96] },
      // Veins reaching the venous end (beat 2); their blood mixes in the heart loop (beat 3).
      { id: 'card', color: C.vein, width: 3, d: 'M152,38 C176,42 188,80 182,118 L150,114', at: 2, label: 'Kardinal komunak', labelAt: [208, 124], pin: [182, 114], renamed: { at: 3, label: 'Kardinal komunak', sub: 'O₂ gutxi' } },
      { id: 'vit', color: C.vein, width: 3, d: 'M102,126 C118,124 132,120 140,116', at: 2, label: 'Bitelo zainak', labelAt: [92, 126], pin: [118, 124], renamed: { at: 3, label: 'Bitelo zainak', sub: 'O₂ gutxi' } },
      { id: 'umb', color: C.da, width: 3, d: 'M102,144 C122,140 136,130 142,118', at: 2, label: 'Zilborreko zainak', labelAt: [92, 154], pin: [120, 140], renamed: { at: 3, label: 'Zilborreko zainak', sub: 'oxigenatua (karenatik)' } },
      { id: 'fUmb', kind: 'flow', d: 'M110,142 C124,138 134,130 140,121', at: 3 },
      { id: 'fVit', kind: 'flow', d: 'M108,126 C120,124 130,121 138,117', at: 3 },
      { id: 'fCard', kind: 'flow', d: 'M185,96 C185,106 184,113 180,117 L156,114', at: 3 },
      // Pharyngeal arches in the neck (beat 4); each carries an aortic arch and a nerve (beat 5).
      { id: 'pha', kind: 'organ', color: '#e9a88a', d: `${blob(146, 49, 7, 4.5)} ${blob(150, 56, 7, 4.5)} ${blob(154, 63, 7, 4.5)} ${blob(158, 70, 7, 4.5)}`, at: 4, label: 'Faringe arkuak', sub: '6 bikote · lepo mailan', labelAt: [208, 30], pin: [154, 63] },
      { id: 'arches', color: C.a3, width: 2.5, d: 'M137,66 C138,52 148,44 158,46 M138,69 C141,58 151,52 164,52 M139,72 C145,63 156,58 168,58 M139,75 C148,68 160,66 172,67', at: 5, node: 'zk-enbor', label: 'Arku aortikoak', sub: 'arteria bat arku bakoitzean', labelAt: [208, 58], pin: [160, 59] },
      { id: 'nerves', kind: 'thin', color: C.nerve, width: 1.5, d: 'M142,55 L149,51 M145,62 L153,57 M148,68 L157,64 M151,74 L160,71', at: 5, label: 'Gara nerbioak', sub: 'bat arku bakoitzean', labelAt: [92, 30], pin: [145, 61] },
    ],
  },

  /* ═══════════════ 2 · Arku sistema: the ladder map every arch slide reuses ═══════════════ */
  {
    stage: 'arku-sistema',
    title: '6 aorta arku bikoteak eta aorta dortsalen fusioa',
    view: FRONT,
    tree: ['zk-enbor', 'dr-aortak'],
    rules: [
      { at: 2, text: '6 aorta arku bikote kronologikoki, aorta zakutik aorta dortsaletara' },
      { at: 3, text: 'Bi aorta dortsalak T4tik behera fusionatzen dira' },
    ],
    parts: [
      { id: 'sac', kind: 'organ', color: C.sac, d: SAC, node: 'zk-enbor', label: 'Aorta zakua', sub: 'enborraren urrutia', labelAt: [92, 150], pin: [142, 118] },
      { id: 'sac-arms', color: C.sac, width: 5, d: `${hornR(Y[1])} ${hornL(Y[1])}`, node: 'zk-enbor', label: 'Aorta zakuaren luzapenak', labelAt: [208, 140], pin: [164, 104], renamed: { at: 1, label: 'Aorta zakuaren luzapenak', sub: 'aorta dortsalekin komunikatzen' } },
      { id: 'daR', color: C.da, width: 5, d: daR(TOPY, BEND), at: 1, node: 'dr-aortak' },
      { id: 'daL', color: C.da, width: 5, d: daL(TOPY, BEND), at: 1, node: 'dr-aortak', label: 'Aorta dortsalak', sub: 'eskuinekoa eta ezkerrekoa', labelAt: [208, 14], pin: [XL, 20], renamed: { at: 4, label: 'Aorta dortsalak', sub: 'alde zefalikoan (arkuen mailan) banatuta' } },
      { id: 'daApart', color: C.da, width: 5, d: `M${XR},${BEND} L${XR},184 M${XL},${BEND} L${XL},184`, at: 1, goneAt: 3, node: 'dr-aortak' },
      { id: 'daFused', color: C.da, width: 7, d: FUSE, at: 3, node: 'dr-aortak', label: 'Aorta dortsal bakarra', sub: 'T4tik behera fusionatuta', labelAt: [208, 172], pin: [150, 176] },
      { id: 'a1', color: C.a1, width: 4, d: rungs(1), at: 2, label: 'I. aorta-arkua', labelAt: [92, Y[1]], pin: [124, Y[1] - 6] },
      { id: 'a2', color: C.a2, width: 4, d: rungs(2), at: 2, label: 'II. aorta-arkua', labelAt: [208, Y[2]], pin: [176, Y[2] - 6] },
      { id: 'a3', color: C.a3, width: 4.5, d: rungs(3), at: 2, label: 'III. aorta-arkua', labelAt: [92, Y[3]], pin: [124, Y[3] - 6] },
      { id: 'a4', color: C.a4, width: 4.5, d: rungs(4), at: 2, label: 'IV. aorta-arkua', labelAt: [208, Y[4]], pin: [176, Y[4] - 6] },
      { id: 'a5', color: C.a5, width: 3, d: rungs(5), at: 2, label: 'V. aorta-arkua', labelAt: [92, Y[5]], pin: [124, Y[5] - 6] },
      { id: 'a6', color: C.a6, width: 4.5, d: `${rungR(6, 138)} ${rungL(6, 162)}`, at: 2, label: 'VI. aorta-arkua', labelAt: [208, Y[6]], pin: [176, Y[6] - 6] },
    ],
  },

  /* ═══════════════ 3 · 27. eguna (same ladder) ═══════════════ */
  {
    stage: 'eguna-27',
    title: '27. eguna: I. eta II. endekatzen, III–VI agertzen',
    view: FRONT,
    tree: ['a1-arkua', 'a2-arkua', 'a3-arkua', 'a4-arkua', 'a5-arkua', 'a6-arkua'],
    rules: [
      { at: 2, text: 'I. → arteria maxilarrak · II. → hioide azpikoa eta ointokikoa' },
      { at: 5, text: 'VI. arkuan hasierako birika arteriak agertzen dira' },
    ],
    parts: [
      { id: 'sac', kind: 'organ', color: C.sac, d: SAC, node: 'zk-enbor', label: 'Aorta zakua', labelAt: [92, 150], pin: [142, 118] },
      { id: 'horns', color: C.sac, width: 5, d: `${hornR(Y[1])} ${hornL(Y[1])}`, node: 'zk-enbor' },
      { id: 'daR', color: C.da, width: 5, d: `${daR(TOPY, BEND)} ${bendR}`, node: 'dr-aortak' },
      { id: 'daL', color: C.da, width: 5, d: `${daL(TOPY, BEND)} ${bendL} M150,166 L150,184`, node: 'dr-aortak', label: 'Aorta dortsalak', labelAt: [208, 170], pin: [XL, 150] },
      { id: 'a1', color: C.a1, width: 4, d: rungs(1), at: 1, goneAt: 2, labelUntil: 1, node: 'a1-arkua', label: 'I. arkua', sub: 'endekatzen', labelAt: [92, 34], pin: [124, Y[1] - 6] },
      { id: 'max', color: C.a1, width: 3, d: `M${HR},${Y[1]} Q${HR - 2},20 ${HR - 8},14 M${HL},${Y[1]} Q${HL + 2},20 ${HL + 8},14`, at: 1, node: 'a1-max', label: 'Arteria maxilarrak', sub: 'I. arkuaren hondarra', labelAt: [92, 14], pin: [131, 17] },
      { id: 'a2', color: C.a2, width: 4, d: rungs(2), at: 2, thinAt: 3, node: 'a2-hio', label: 'II. arkua', sub: 'endekatzen', labelAt: [208, 44], pin: [176, Y[2] - 6] },
      { id: 'hio', color: C.a2, width: 2.5, d: `M124,${Y[2] - 6} L120,${Y[2] - 16} M176,${Y[2] - 6} L180,${Y[2] - 16}`, at: 2, node: 'a2-hio', label: 'Hioide azpiko a. + ointoki hezurrarena', labelAt: [208, 24], pin: [180, Y[2] - 15] },
      { id: 'a3', color: C.a3, width: 6, d: rungs(3), at: 3, node: 'a3-arkua', label: 'III. arkuak', sub: 'tamaina handia', labelAt: [92, Y[3]], pin: [124, Y[3] - 6] },
      { id: 'a4', color: C.a4, width: 4.5, d: rungs(4), at: 3, node: 'a4-arkua', label: 'IV. arkuak', sub: 'agertzen', labelAt: [208, Y[4]], pin: [176, Y[4] - 6] },
      { id: 'a5', color: C.a5, width: 3, d: rungs(5), at: 4, goneAt: 5, node: 'a5-arkua', label: 'V. arkua', sub: 'laster desagertzen', labelAt: [92, Y[5]], pin: [124, Y[5] - 6] },
      { id: 'a6', color: C.a6, width: 4.5, d: `${rungR(6, 138)} ${rungL(6, 162)}`, at: 5, node: 'a6-arkua', label: 'VI. arkuak', labelAt: [92, 126], pin: [124, Y[6] - 6] },
      { id: 'pulmBud', color: C.a6, width: 3.5, d: BUDS, at: 5, node: 'a6-arkua', label: 'Hasierako birika arteriak', labelAt: [208, 126], pin: [177, 132] },
    ],
  },

  /* ═══════════════ 4 · 29. eguna (same ladder; the sac splits) ═══════════════ */
  {
    stage: 'eguna-29',
    title: '29. eguna: enborra banatuta eta aorta zakuaren luzapenak',
    view: FRONT,
    tree: ['zk-enbor', 'a3-arkua', 'a4-arkua', 'a6-arkua'],
    rules: [
      { at: 2, text: 'Enbor arteriosoa → goranzko aorta + birika enborra (VI. arkuarekin)' },
      { at: 5, text: 'Ezk. luzapena (lodiagoa) → makoaren hasiera · Esk. (estuagoa) → brakiozefalikoa' },
    ],
    parts: [
      { id: 'daR', color: C.da, width: 5, d: `${daR(TOPY, BEND)} ${bendR}`, node: 'dr-aortak' },
      { id: 'daL', color: C.da, width: 5, d: `${daL(TOPY, BEND)} ${bendL}`, node: 'dr-aortak' },
      { id: 'daF', color: C.da, width: 7, d: 'M150,166 L150,184', node: 'dr-aortak' },
      { id: 'a2g', color: C.a2, width: 3, d: rungs(2), goneAt: 0 },
      { id: 'a12', color: C.a1, width: 3, d: rungs(1), goneAt: 0, label: 'I. eta II. arku aortikoak', sub: 'desagertuta', labelAt: [208, 18], pin: [176, Y[1] - 6], renamed: { at: 1, label: 'I., II. eta V. arkuak', sub: 'desagertuta (V.a agertu eta ia berehala)' } },
      { id: 'a5', color: C.a5, width: 3, d: rungs(5), at: 1, goneAt: 1 },
      { id: 'sac', kind: 'organ', color: C.sac, d: SAC, goneAt: 2, node: 'zk-enbor', label: 'Aorta zakua', labelAt: [92, 150], pin: [142, 118] },
      { id: 'horns', color: C.sac, width: 5, d: `M${HR},${Y[4]} L${HR},${Y[1]} M${HL},${Y[4]} L${HL},${Y[1]}`, node: 'zk-enbor' },
      { id: 'hornsLow', color: C.sac, width: 5, d: `${hornR(Y[4])} ${hornL(Y[4])}`, goneAt: 3, node: 'zk-enbor' },
      { id: 'a3', color: C.a3, width: 6.5, d: rungs(3), at: 1, node: 'a3-arkua', label: 'III. arkuak', sub: 'handitzen', labelAt: [92, Y[3]], pin: [124, Y[3] - 6] },
      { id: 'a4', color: C.a4, width: 6.5, d: rungs(4), at: 1, node: 'a4-arkua', label: 'IV. arkuak', sub: 'handitzen', labelAt: [208, Y[4]], pin: [176, Y[4] - 6] },
      { id: 'asc', kind: 'organ', color: C.sac, d: ASC, at: 2, node: 'zk-goranzko', label: 'Goranzko aorta', sub: 'enbor arteriosotik', labelAt: [92, 104], pin: [144, 104], renamed: { at: 3, label: 'Aorta zakua → goranzko aorta', sub: 'bi luzapen, ez simetrikoak' } },
      { id: 'ptrunk', kind: 'organ', color: C.a6, d: PTRUNK, at: 2, node: 'a6-arkua', label: 'Birika enborra', sub: 'VI. arkuarekin', labelAt: [208, 150], pin: [156, 128] },
      { id: 'a6', color: C.a6, width: 5, d: `${rungR(6, 141)} ${rungL(6, 159)}`, at: 2, node: 'a6-arkua', label: 'VI. arkuak', labelAt: [92, 126], pin: [124, Y[6] - 6] },
      { id: 'pbud', color: C.a6, width: 3.5, d: BUDS, at: 2, node: 'a6-arkua', label: 'Hasierako birika arteriak', labelAt: [208, 126], pin: [177, 132] },
      // The sac's two horns turn unequal from beat 3: the left thick, the right narrow.
      { id: 'hornL', color: C.sac, width: 8, d: hornL(Y[4]), at: 3, labelFrom: 4, node: 'zk-makoa', label: 'Ezk. luzapena → aorta makoaren hasiera', sub: '(lodiagoa)', labelAt: [208, 100], pin: [164, 94] },
      { id: 'hornR', color: C.sac, width: 3.5, d: hornR(Y[4]), at: 3, labelFrom: 5, node: 'zk-brakio', label: 'Esk. luzapena → a. brakiozefalikoa', sub: '(estuagoa)', labelAt: [92, 86], pin: [136, 90] },
      { id: 'fMako', kind: 'flow', d: `M${HL},98 L${HL},${Y[4]} Q170,${Y[4] - 6} 176,${Y[4] - 6} Q185,${Y[4] - 6} ${XL},${Y[4]} L${XL},140`, at: 4, goneAt: 5 },
      { id: 'fBrak', kind: 'flow', d: `M${HR},98 L${HR},${Y[3] + 2}`, at: 5 },
    ],
  },

  /* ═══════════════ 5 · Hirugarren arkua (same ladder) ═══════════════ */
  {
    stage: 'hirugarren-arkua',
    title: 'I–III. arkuak: karotida komunak, barnekoak eta kanpokoak',
    view: FRONT,
    tree: ['a1-arkua', 'a2-arkua', 'a3-arkua'],
    rules: [
      { at: 3, text: 'III. arkuak (bi aldeetan berdin) → karotida komunak + barnekoen hurbila' },
      { at: 5, text: 'Barneko karotiden urrutia = aorta dortsala · Kanpokoak = kimuak' },
    ],
    parts: [
      ...LADDER,
      { id: 'asc', kind: 'organ', color: C.sac, d: ASC, node: 'zk-enbor' },
      { id: 'hornsLow', color: C.sac, width: 5, d: `${hornR(Y[4])} ${hornL(Y[4])}`, node: 'zk-enbor' },
      { id: 'a1g', color: C.a1, width: 3, d: rungs(1), goneAt: 0 },
      { id: 'max', color: C.a1, width: 3, d: `M124,${Y[1] - 6} L120,14 M176,${Y[1] - 6} L180,14`, node: 'a1-max', label: 'I. → arteria maxilarrak', labelAt: [92, 16], pin: [121, 17] },
      { id: 'a2g', color: C.a2, width: 3, d: rungs(2), at: 1, goneAt: 1 },
      { id: 'hio', color: C.a2, width: 2.5, d: `M124,${Y[2] - 6} L120,${Y[2] - 16} M176,${Y[2] - 6} L180,${Y[2] - 16}`, at: 1, node: 'a2-hio', label: 'II. → hioide + ointokikoa', labelAt: [208, 32], pin: [180, Y[2] - 15] },
      { id: 'a3', color: C.a3, width: 6, d: rungs(3), at: 2, labelUntil: 2, node: 'a3-arkua', label: 'III. arkuak', sub: 'bi aldeetan berdin', labelAt: [92, Y[3]], pin: [124, Y[3] - 6] },
      { id: 'cc', color: C.a3, width: 6, d: `M${HR},${Y[4]} L${HR},${Y[3]} Q${HR - 6},${Y[3] - 6} 124,${Y[3] - 6} M${HL},${Y[4]} L${HL},${Y[3]} Q${HL + 6},${Y[3] - 6} 176,${Y[3] - 6}`, at: 3, node: 'a3-kom', label: 'Karotida komunak', sub: 'III. arkuetatik', labelAt: [92, 80], pin: [136, 78] },
      { id: 'icProx', color: '#c46a1c', width: 5, d: `M124,${Y[3] - 6} Q115,${Y[3] - 6} ${XR},${Y[3]} M176,${Y[3] - 6} Q185,${Y[3] - 6} ${XL},${Y[3]}`, at: 3, node: 'a3-barn', label: 'Barneko karotida (hurbila)', sub: 'III. arkutik', labelAt: [92, 56], pin: [XR + 6, Y[3] - 3] },
      { id: 'icDist', color: C.da, width: 5, d: `M${XR},${Y[3]} L${XR},${TOPY} M${XL},${Y[3]} L${XL},${TOPY}`, at: 4, node: 'a3-barn', label: 'Aorta dortsala → barneko karotida (urrutia)', labelAt: [208, 60], pin: [XL, 44] },
      { id: 'ec', color: C.a3, width: 4, d: `M${HR},${Y[3]} L${HR},${TOPY + 8} M${HL},${Y[3]} L${HL},${TOPY + 8}`, at: 5, node: 'a3-kanp', label: 'Kanpoko karotidak', sub: 'karotida komunaren kimuak', labelAt: [208, 92], pin: [164, 40] },
    ],
  },

  /* ═══════════════ 6 · Laugarren eta bostgarren arkuak (same ladder) ═══════════════ */
  {
    stage: 'laugarren-arkua',
    title: 'IV. arkuak (asimetrikoak) eta V. arkuaren desagerpena',
    view: FRONT,
    tree: ['a4-arkua', 'sg-7', 'a5-arkua'],
    rules: [
      { at: 2, text: 'Ezkerrean: IV. arkua → makoaren urrutia · 7. seg. → ezk. subklabioa' },
      { at: 4, text: 'Eskuinean: subklabioa = IV. arkua + esk. aorta dortsala + esk. 7. seg.' },
    ],
    parts: [
      ...LADDER,
      { id: 'asc', kind: 'organ', color: C.sac, d: ASC, node: 'zk-goranzko' },
      { id: 'brakio', color: C.sac, width: 6, d: hornR(Y[4]), node: 'zk-brakio', label: 'Arteria brakiozefalikoa', labelAt: [92, 104], pin: [137, 96] },
      { id: 'makoStart', color: C.sac, width: 8, d: hornL(Y[4]), node: 'zk-makoa' },
      { id: 'cc', color: C.a3, width: 4.5, d: CAROTIDS, label: 'Karotida komunak', labelAt: [92, 40], pin: [XR, 40] },
      { id: 'a4L', color: C.a4, width: 8, d: rungL(4), node: 'a4-mako', label: 'Ezk. IV. arkua', labelAt: [208, 70], pin: [176, Y[4] - 6], renamed: { at: 1, label: 'Aorta makoaren urrutia', sub: 'ezk. IV. arkutik' } },
      { id: 'daL', color: C.da, width: 7, d: `${daL(Y[4], BEND)} ${bendL} M150,166 L150,184`, at: 1, node: 'dr-beher' },
      { id: 'subL', color: C.is7, width: 5, d: `M${XL},${IS7} L206,${IS7 - 4}`, at: 2, node: 'sg-ezksub', label: 'Ezk. subklabioa', sub: 'ezk. 7. segmentu artekoa', labelAt: [208, 140], pin: [200, IS7 - 3] },
      { id: 'riseL', kind: 'flow', color: C.is7, d: `M205,${IS7 - 10} L200,${Y[4] + 8}`, at: 2, goneAt: 3 },
      { id: 'a4R', color: C.a4, width: 6, d: rungR(4), node: 'a4-esksub', label: 'Esk. IV. arkua', labelAt: [92, 86], pin: [124, Y[4] - 6], renamed: { at: 3, label: 'Esk. IV. arkua → subklabioaren hasiera', sub: 'hurbileko atala' } },
      { id: 'daR', color: C.da, width: 6, d: `M${XR},${Y[4]} L${XR},${IS7}`, at: 4, node: 'a4-esksub', label: 'Esk. aorta dortsala', sub: 'bitarteko atala', labelAt: [92, 124], pin: [XR, 118] },
      { id: 'is7R', color: C.is7, width: 6, d: `M${XR},${IS7} L94,${IS7 - 4}`, at: 4, node: 'sg-7', label: 'Esk. 7. lepoko segmentu artekoa', sub: 'urrutiko atala', labelAt: [92, 156], pin: [100, IS7 - 3] },
      { id: 'a5', color: C.a5, width: 3, d: rungs(5), at: 5, goneAt: 5, node: 'a5-arkua', label: 'V. arkuak (desagertu)', labelAt: [208, 104], pin: [176, Y[5] - 6] },
    ],
  },

  /* ═══════════════ 7 · Seigarren arkua (same ladder) ═══════════════ */
  {
    stage: 'seigarren-arkua',
    title: 'VI. arkuak: birika arteriak eta hodi arteriosoa',
    view: FRONT,
    tree: ['a6-arkua'],
    rules: [
      { at: 2, text: 'Ezkerrean: hurbila → ezk. birika arteria · urrutia → hodi arteriosoa' },
      { at: 3, text: 'Eskuinean: hurbila → esk. birika arteria · urrutia desagertzen da' },
    ],
    parts: [
      ...LADDER,
      { id: 'arch', color: C.da, width: 7, d: `${hornL(Y[4])} ${rungL(4)} ${daL(Y[4], BEND)} ${bendL} M150,166 L150,184`, label: 'Aorta eta makoa', labelAt: [208, 66], pin: [176, Y[4] - 6] },
      { id: 'asc', kind: 'organ', color: C.sac, d: ASC },
      { id: 'ptrunk', kind: 'organ', color: C.a6, d: PTRUNK, node: 'a6-arkua', label: 'Birika enborra', labelAt: [92, 152], pin: [145, 128] },
      { id: 'buds', color: C.a6, width: 3, d: BUDS, node: 'a6-arkua', label: 'VI. arkuak', sub: 'eta hasierako birika arteriak', labelAt: [92, 132], pin: [122, 136], labelUntil: 0 },
      { id: 'lpa', color: C.a6, width: 6, d: `M159,${Y[6]} Q170,${Y[6] - 6} 176,${Y[6] - 6} L178,146`, at: 1, node: 'a6-ezkbir', label: 'Ezk. birika arteria', sub: 'ezk. VI. hurbileko atala', labelAt: [208, 144], pin: [178, 140] },
      { id: 'duct', color: '#1d4ed8', width: 6, d: `M176,${Y[6] - 6} Q185,${Y[6] - 6} ${XL},${Y[6]}`, at: 2, node: 'a6-hodi', label: 'Hodi arteriosoa', sub: 'ezk. VI. urrutiko atala', labelAt: [208, 112], pin: [XL - 6, Y[6] - 3] },
      { id: 'flow', kind: 'flow', d: `M170,${Y[6] - 5} L186,${Y[6] - 2}`, at: 2 },
      { id: 'rpa', color: C.a6, width: 6, d: `M141,${Y[6]} Q130,${Y[6] - 6} 124,${Y[6] - 6} L122,146`, at: 3, node: 'a6-eskbir', label: 'Esk. birika arteria', sub: 'esk. VI. hurbileko atala', labelAt: [92, 132], pin: [122, 140] },
      { id: 'rdist', color: C.a6, width: 4, d: `M124,${Y[6] - 6} Q115,${Y[6] - 6} ${XR},${Y[6]}`, goneAt: 3, node: 'a6-arkua', label: 'Esk. VI. arkuaren urrutia', sub: 'desagertzen da', labelAt: [92, 104], pin: [XR + 6, Y[6] - 3], labelFrom: 3 },
      { id: 'lprox0', color: C.a6, width: 3, d: `M159,${Y[6]} Q170,${Y[6] - 6} 176,${Y[6] - 6} Q185,${Y[6] - 6} ${XL},${Y[6]} M141,${Y[6]} Q130,${Y[6] - 6} 124,${Y[6] - 6}` },
    ],
  },

  /* ═══════════════ 8 · Beste aldaketak (same ladder) ═══════════════ */
  {
    stage: 'beste-aldaketak',
    title: 'Arku sistemaren beste lau aldaketak',
    view: FRONT,
    tree: ['dr-aortak', 'sg-ezksub'],
    rules: [
      { at: 1, text: '1. Hodi karotideoak (III–IV artean) desagertzen dira' },
      { at: 2, text: '2. Eskuineko aorta dortsala ixten → beheranzko aorta ezkerrekotik' },
      { at: 4, text: '3–4. Bihotza toraxera jaitsi; ezk. subklabioa makora igotzen' },
    ],
    parts: [
      ...LADDER,
      { id: 'asc', kind: 'organ', color: C.sac, d: ASC },
      { id: 'mako', color: C.sac, width: 8, d: `${hornL(Y[4])} ${rungL(4)}`, node: 'zk-makoa', label: 'Aortaren makoa', labelAt: [208, 70], pin: [176, Y[4] - 6] },
      { id: 'brakio', color: C.sac, width: 6, d: hornR(Y[4]), node: 'zk-brakio', label: 'Brakiozefalikoa + karotidak', sub: 'asko luzatzen (bihotza jaistean)', labelAt: [92, 100], pin: [137, 96], labelFrom: 3 },
      { id: 'cc', color: C.a3, width: 4.5, d: CAROTIDS, node: 'a3-kom' },
      { id: 'subR', color: C.a4, width: 5, d: rungR(4) },
      { id: 'subRmid', color: C.da, width: 5, d: `M${XR},${Y[4]} L${XR},${IS7}` },
      { id: 'subRend', color: C.is7, width: 5, d: `M${XR},${IS7} L94,${IS7 - 4}` },
      { id: 'cdR', color: C.da, width: 4, d: `M${XR},${Y[3]} L${XR},${Y[4]}`, goneAt: 1, node: 'dr-karot', label: 'Hodi karotideoak', sub: 'III. eta IV. artean · desagertu', labelAt: [92, 70], pin: [XR, 76] },
      { id: 'cdL', color: C.da, width: 4, d: `M${XL},${Y[3]} L${XL},${Y[4]}`, goneAt: 1, node: 'dr-karot' },
      { id: 'daRgone', color: C.da, width: 4, d: `M${XR},${IS7} L${XR},${BEND} ${bendR}`, goneAt: 2, node: 'dr-aortak', label: 'Esk. aorta dortsala', sub: '7.etik behera itxita', labelAt: [92, 160], pin: [XR + 3, 154] },
      { id: 'daL', color: C.da, width: 7, d: `${daL(Y[4], BEND)} ${bendL} M150,166 L150,184`, node: 'dr-beher', label: 'Beheranzko aorta', sub: 'ezk. aorta dortsaletik', labelAt: [208, 168], pin: [176, 158], labelFrom: 2 },
      { id: 'stretch', kind: 'flow', color: C.a3, d: `M${HR},${Y[4] - 4} L${HR},${TOPY + 16} M${HL},${Y[4] - 4} L${HL},${TOPY + 16}`, at: 3 },
      { id: 'subLold', color: C.is7, width: 4, d: `M${XL},${IS7} L206,${IS7 - 4}`, goneAt: 4, labelUntil: 3 },
      { id: 'subLnew', color: C.is7, width: 5, d: `M${XL},${Y[4] + 6} L206,${Y[4] - 2}`, at: 4, node: 'sg-ezksub', label: 'Ezk. subklabioa', sub: 'askoz gorago: makora igotzen', labelAt: [208, 100], pin: [200, Y[4]] },
      { id: 'rise', kind: 'flow', color: C.is7, d: `M205,${IS7 - 8} L200,${Y[4] + 10}`, at: 4 },
      { id: 'heartDown', kind: 'flow', color: C.heart, d: 'M150,112 L150,150', at: 5, label: 'Bihotza toraxera', labelAt: [208, 130], pin: [150, 140] },
    ],
  },

  /* ═══════════════ 9 · Nerbio atzerakariak (mirrors irudia-5 & 6) ═══════════════ */
  {
    stage: 'nerbio-atzerakariak',
    title: 'Nerbio laringeo atzerakariak (asimetria)',
    view: FRONT,
    tree: ['nb-bagoa', 'a6-hodi'],
    rules: [
      { at: 4, text: 'Eskuineko atzerakaria: esk. subklabioa (IV. arkua) inguratzen' },
      { at: 6, text: 'Ezkerreko atzerakaria: hodi arteriosoa → lotailu arteriosoa (VI. arkua)' },
    ],
    parts: [
      ...LADDER,
      { id: 'larynx', kind: 'organ', color: '#f0d9a8', d: blob(150, 16, 14, 8), label: 'Laringea', labelAt: [208, 14], pin: [162, 16] },
      { id: 'trachea', kind: 'organ', color: '#f7d6dc', d: 'M145,24 L155,24 L155,96 L145,96 Z' },
      // The arteries on the same ladder: aortic arch (left horn + left IV + left dorsal aorta), right subclavian, pulmonary.
      { id: 'arch', color: C.da, width: 6, d: `${hornL(Y[4])} ${rungL(4)} ${daL(Y[4], BEND)} ${bendL} M150,166 L150,184` },
      { id: 'rsub', color: C.a4, width: 5, d: `${hornR(Y[4])} ${rungR(4)} L${XR},${IS7} L94,${IS7 - 4}`, node: 'a4-esksub', label: 'Esk. subklabioa', sub: 'IV. arkutik', labelAt: [92, 70], pin: [XR, 100] },
      { id: 'pulm', color: C.a6, width: 5, d: `M141,${Y[6]} Q130,${Y[6] - 6} 124,${Y[6] - 6} L122,146 M159,${Y[6]} Q170,${Y[6] - 6} 176,${Y[6] - 6} L178,146`, label: 'Birika arteria', labelAt: [92, 156], pin: [122, 142] },
      { id: 'ptrunk', kind: 'organ', color: C.a6, d: PTRUNK },
      { id: 'duct', color: C.a6, width: 5, d: `M176,${Y[6] - 6} Q185,${Y[6] - 6} ${XL},${Y[6]}`, node: 'a6-hodi', label: 'Hodi arteriosoa', sub: 'ezk. VI. arkua', labelAt: [208, 150], pin: [XL - 6, Y[6] - 3], renamed: { at: 6, label: 'Lotailu arteriosoa', sub: 'jaio ostean', ligament: true } },
      { id: 'r6', color: C.a6, width: 4, d: `M124,${Y[6] - 6} Q115,${Y[6] - 6} ${XR},${Y[6]}`, goneAt: 4, node: 'a6-arkua', label: 'Esk. VI. arkuaren urrutia', labelAt: [92, 128], pin: [XR + 6, Y[6] - 3], renamed: { at: 4, label: 'Esk. VI. arkuaren urrutia', sub: 'desagertuta' } },
      // Vagus nerves (X), outside the dorsal aortas.
      { id: 'vagusR', color: C.nerve, width: 4, d: 'M96,8 L96,184', node: 'nb-bagoa', label: 'Nerbio bagoa (X)', labelAt: [92, 30], pin: [96, 36] },
      { id: 'vagusL', color: C.nerve, width: 4, d: 'M204,8 L204,184', node: 'nb-bagoa' },
      { id: 'supL', color: C.nerve, width: 2.5, d: 'M96,20 Q120,12 138,16 M204,20 Q180,12 162,16', at: 1, node: 'nb-bagoa', label: 'Goiko n. laringeoa', labelAt: [208, 32], pin: [190, 15] },
      // The recurrent nerves hook under an arch artery and climb beside the trachea to the larynx.
      { id: 'recRlow', color: C.nerve, width: 3.5, d: `M96,${Y[6] + 6} Q110,${Y[6] + 10} 124,${Y[6] + 8} Q140,${Y[6] + 4} 142,${Y[6] - 12} L142,24`, at: 2, goneAt: 4, labelUntil: 3, node: 'nb-esk', label: 'Esk. n. atzerakaria', sub: 'gero eta gorago', labelAt: [92, 104], pin: [110, Y[6] + 8] },
      { id: 'recR', color: C.nerve, width: 3.5, d: `M96,${Y[4] + 6} Q110,${Y[4] + 10} 124,${Y[4] + 6} Q140,${Y[4] + 2} 142,${Y[4] - 12} L142,24`, at: 4, node: 'nb-esk', label: 'Esk. n. atzerakaria', sub: 'esk. subklabioa inguratzen', labelAt: [92, 104], pin: [110, Y[4] + 8] },
      { id: 'recL', color: C.nerve, width: 3.5, d: `M204,${Y[6] + 6} Q190,${Y[6] + 10} 176,${Y[6] + 8} Q160,${Y[6] + 4} 158,${Y[6] - 12} L158,24`, at: 2, node: 'nb-ezk', label: 'Ezk. n. atzerakaria', labelAt: [208, 104], pin: [190, Y[6] + 8], renamed: { at: 3, label: 'Ezk. n. atzerakaria', sub: 'ezk. VI. arkuaren urrutia inguratzen' } },
      { id: 'ductFlow', kind: 'flow', d: `M170,${Y[6] - 5} L190,${Y[6] - 1}`, at: 5, goneAt: 6 },
    ],
  },

  /* ═══════════════ 10 · Aorta heldua (mirrors irudia-6) ═══════════════ */
  {
    stage: 'aorta-heldua',
    title: 'Aorta eta haren adarrak helduan',
    view: FRONT,
    tree: ['zk-enbor', 'a3-kom', 'a4-esksub', 'sg-ezksub', 'dr-beher'],
    rules: [
      { at: 4, text: 'Arteria brakiozefalikoa BAKARRA → esk. karotida komuna + esk. subklabioa' },
      { at: 5, text: 'Ezkerrean zuzenean makotik: ezk. karotida komuna + ezk. subklabioa' },
    ],
    parts: [
      { id: 'asc', color: C.sac, width: 9, d: 'M144,142 L144,98', node: 'zk-goranzko', label: 'Goranzko aorta', sub: 'enbor arteriosotik', labelAt: [92, 128], pin: [142, 122] },
      { id: 'mako1', color: C.sac, width: 9, d: 'M144,98 C144,78 158,72 168,74', at: 2, node: 'zk-makoa', label: 'Aortaren makoa', sub: 'hasiera: aorta zakua', labelAt: [92, 102], pin: [152, 82] },
      { id: 'mako2', color: C.a4, width: 9, d: 'M168,74 C180,78 186,92 184,110', at: 2, node: 'a4-mako', label: 'Makoaren urrutia', sub: 'ezk. IV. arkua', labelAt: [208, 104], pin: [184, 94] },
      { id: 'desc', color: C.da, width: 9, d: 'M184,110 C182,138 176,160 172,180', at: 3, node: 'dr-beher', label: 'Beheranzko aorta', sub: 'ezk. aorta dortsaletik', labelAt: [208, 158], pin: [178, 154] },
      // 1st branch: brachiocephalic (UNIQUE!)
      { id: 'brakio', color: C.sac, width: 6.5, d: 'M148,80 L136,60', at: 4, node: 'zk-brakio', label: 'A. brakiozefalikoa', sub: 'BAKARRA', labelAt: [92, 74], pin: [142, 70] },
      { id: 'rcc', color: C.a3, width: 4.5, d: 'M136,60 L136,24', at: 4, node: 'a3-kom', label: 'Esk. karotida komuna', labelAt: [92, 32], pin: [136, 36] },
      { id: 'rsub', color: C.a4, width: 4.5, d: 'M136,60 C122,58 112,62 104,70', at: 4, node: 'a4-esksub', label: 'Esk. subklabioa', labelAt: [92, 54], pin: [116, 60] },
      // 2nd & 3rd branches directly from arch
      { id: 'lcc', color: C.a3, width: 4.5, d: 'M162,74 L162,24', at: 5, node: 'a3-kom', label: 'Ezk. karotida komuna', sub: 'zuzenean makotik', labelAt: [208, 36], pin: [162, 40] },
      { id: 'lsub', color: C.is7, width: 4.5, d: 'M176,78 C184,64 192,58 200,56', at: 5, node: 'sg-ezksub', label: 'Ezk. subklabioa', sub: 'zuzenean makotik', labelAt: [208, 70], pin: [190, 62] },
      // Pulmonary trunk + branches
      { id: 'pulm', color: C.a6, width: 7, d: 'M154,154 L154,122 M132,124 L176,124', at: 6, node: 'a6-arkua', label: 'Birika arteria', sub: 'esk. eta ezk. adarrak', labelAt: [92, 160], pin: [148, 146] },
      { id: 'lig', color: C.lig, width: 3.5, d: 'M166,120 L172,102', at: 6, node: 'a6-hodi', label: 'Lotailu arteriosoa', labelAt: [208, 130], pin: [169, 112] },
    ],
  },

  /* ═══════════════ 11 · Aurreko errai adarrak (mirrors irudia-10) ═══════════════ */
  {
    stage: 'adar-bentralak',
    title: 'Beheranzko aorta eta aurreko errai adarrak',
    view: SAG,
    tree: ['dr-beher', 'dr-aurre'],
    rules: [
      { at: 3, text: '3 talde: aurreko erraiak · alboko erraiak · segmentu artekoak' },
      { at: 5, text: 'Toraxean 5 hestegorri bikote · Abdomenean zeliakoa, GAM eta BAM' },
    ],
    parts: [
      { id: 'body', kind: 'organ', color: C.wall, d: 'M128,28 C102,48 102,136 130,168 C166,180 194,148 194,96 C194,46 162,20 128,28 Z' },
      { id: 'heart', kind: 'organ', color: C.heart, d: blob(144, 62, 12, 14), label: 'Bihotza', labelAt: [92, 54], pin: [138, 62] },
      { id: 'gut', color: C.gut, width: 6, d: 'M158,40 L158,92 C156,112 142,126 144,144 C146,158 158,162 164,162', label: 'Hestea', labelAt: [92, 84], pin: [156, 86] },
      { id: 'aorta', color: C.da, width: 6, d: 'M152,52 C170,46 178,66 176,104 C174,136 168,158 160,168', node: 'dr-beher', label: 'Aorta dortsal fusionatua', labelAt: [208, 42], pin: [176, 62], renamed: { at: 3, label: 'Beheranzko aorta' } },
      // Vitelline plexus -> regresses
      { id: 'vit', color: C.a3, width: 4, d: 'M172,116 L130,118 M170,126 L126,128', at: 1, goneAt: 2, labelUntil: 1, label: 'Bitelo arteriak', labelAt: [92, 118], pin: [142, 120] },
      // 5 esophageal pairs (thorax)
      { id: 'esoph', color: C.is7, width: 4, d: 'M175,64 L160,64 M176,72 L160,72 M176,80 L160,80 M176,88 L160,88', at: 4, node: 'dr-aurre', label: '5 hestegorri bikote', sub: 'torax mailan', labelAt: [208, 70], pin: [168, 76] },
      // Beat 3: the other two groups — lateral visceral (to the paired ridge) and segmental (dorsal, at every level).
      { id: 'ridge', kind: 'organ', color: C.kidney, d: blob(184, 124, 6, 12), at: 3 },
      { id: 'latB', color: '#38bdf8', width: 4, d: 'M175,118 L182,116 M174,130 L182,132', at: 3, node: 'dr-alboko', label: 'Alboko errai adarrak', sub: 'abdomenean', labelAt: [208, 118], pin: [180, 117] },
      { id: 'segB', color: C.is, width: 3.5, d: 'M176,58 L190,54 M178,74 L192,72 M178,90 L193,90 M177,106 L193,108 M172,142 L188,146 M166,158 L180,164', at: 3, node: 'sg-gorputz', label: 'Segmentu arteko adarrak', sub: 'atze albokoak', labelAt: [208, 150], pin: [186, 145] },
      // 3 abdominal trunks: drawn where the vitelline arteries were (beat 2), named on beat 5
      { id: 'antGroup', kind: 'label', d: '', at: 2, labelUntil: 4, node: 'dr-aurre', label: 'Aurreko errai adarrak', sub: 'bitelo arterietatik', labelAt: [92, 118], pin: [156, 124] },
      { id: 'cel', color: C.a3, width: 4.5, d: 'M174,104 L152,104', at: 2, labelFrom: 5, node: 'dr-aurre', label: 'Enbor zeliakoa', sub: 'aurreko hestea', labelAt: [92, 100], pin: [158, 104] },
      { id: 'sma', color: C.a4, width: 4.5, d: 'M172,122 L144,124', at: 2, labelFrom: 5, node: 'dr-aurre', label: 'Goiko a. mesenterikoa', sub: 'bitarteko hestea', labelAt: [92, 124], pin: [152, 124] },
      { id: 'ima', color: '#7c5cff', width: 4.5, d: 'M168,142 L146,144', at: 2, labelFrom: 5, node: 'dr-aurre', label: 'Beheko a. mesenterikoa', sub: 'atzeko hestea', labelAt: [92, 152], pin: [152, 143] },
      { id: 'umb', color: C.da, width: 4.5, d: 'M164,156 C146,158 124,152 108,144', at: 0, node: 'dr-zilbor', label: 'Zilborreko arteriak', sub: 'karenara', labelAt: [92, 174], pin: [118, 148] },
    ],
  },

  /* ═══════════════ 12 · Alboko errai adarrak + segmentu artekoak (mirrors irudia-9 & 11) ═══════════════ */
  {
    stage: 'alboko-adarrak',
    title: 'Alboko errai adarrak eta segmentu arteko arteriak',
    view: FRONT,
    views: [
      { at: 3, view: CROSS },
      { at: 4, view: { ...CROSS, name: 'Zeharkako ebaketa · lepoa' } },
      { at: 5, view: { ...CROSS, name: 'Zeharkako ebaketa · toraxa, gerria, sakroa' } },
      { at: 6, view: { ...CROSS, name: 'Zeharkako ebaketa · 7. maila' } },
    ],
    tree: ['dr-alboko', 'sg-orno', 'sg-gorputz'],
    rules: [
      { at: 1, text: 'Albokoak: adrenalak, giltzurrunekoak, gonadalak (+ beheko diafragma)' },
      { at: 5, text: 'Segmentu artekoak: lepoan anastomosiak (orno a., 7. subklabioa), saihets artekoak, lunbarrak, sakroak' },
    ],
    parts: [
      // Beats 0–2: abdominal lateral visceral branches (mirrors irudia-11); all four named together on beat 1.
      { id: 'aor', color: C.da, width: 8, d: 'M150,30 L150,168', goneAt: 3, labelUntil: 2, node: 'dr-beher', label: 'Abdomeneko aorta', labelAt: [92, 34], pin: [148, 42] },
      { id: 'latGroup', kind: 'label', d: '', labelUntil: 0, node: 'dr-alboko', label: 'Alboko errai arteriak', sub: 'abdomenean', labelAt: [208, 96], pin: [160, 96] },
      { id: 'adrG', kind: 'organ', color: C.adrenal, d: `${blob(126, 62, 10, 12)} ${blob(174, 62, 10, 12)}`, goneAt: 3, labelFrom: 1, labelUntil: 2 },
      { id: 'adrA', color: C.adrenal, width: 4, d: 'M146,60 L132,60 M154,60 L168,60', goneAt: 3, labelFrom: 1, labelUntil: 2, node: 'dr-alboko', label: 'Giltzurrun gaineko a.', sub: 'arteria adrenalak', labelAt: [208, 56], pin: [166, 60] },
      { id: 'kidG', kind: 'organ', color: C.kidney, d: `${blob(122, 98, 13, 18)} ${blob(178, 98, 13, 18)}`, goneAt: 3, labelFrom: 1, labelUntil: 2 },
      { id: 'kidA', color: '#38bdf8', width: 4.5, d: 'M146,96 L132,96 M154,96 L168,96', goneAt: 3, labelFrom: 1, labelUntil: 2, node: 'dr-alboko', label: 'Giltzurrun arteriak', labelAt: [208, 96], pin: [164, 96] },
      { id: 'gonG', kind: 'organ', color: C.gonad, d: `${blob(130, 146, 9, 15)} ${blob(170, 146, 9, 15)}`, goneAt: 3, labelFrom: 1, labelUntil: 2 },
      { id: 'gonA', color: C.gonad, width: 4, d: 'M146,118 C138,128 134,138 132,146 M154,118 C162,128 166,138 168,146', goneAt: 3, labelFrom: 1, labelUntil: 2, node: 'dr-alboko', label: 'Gonadalak: obulutegi / espermatikoak', labelAt: [208, 140], pin: [164, 134] },
      { id: 'diaA', color: C.da, width: 4, d: 'M146,44 L126,38 M154,44 L174,38', goneAt: 3, labelFrom: 1, labelUntil: 2, label: 'Beheko diafragma a.', labelAt: [92, 66], pin: [132, 40] },
      // Beats 3–6: cross-section (mirrors irudia-9): spinal cord, vertebral body, aorta ventral to it; the medial
      // branch to the gut, the lateral ones to the paired ridges (kidneys, gonads), segmental ones round the wall.
      { id: 'bodyX', kind: 'organ', color: C.wall, d: blob(150, 98, 52, 64), at: 3 },
      { id: 'nt', kind: 'organ', color: '#9fb4ea', d: blob(150, 46, 10, 8), at: 3, label: 'Orno muina', labelAt: [92, 36], pin: [144, 46] },
      { id: 'vbX', kind: 'organ', color: '#cfc6b4', d: blob(150, 62, 9, 5), at: 3 },
      { id: 'aorX', kind: 'organ', color: C.da, d: blob(150, 76, 7, 7), at: 3, node: 'dr-beher', label: 'Beheranzko aorta', labelAt: [208, 42], pin: [155, 74] },
      { id: 'ridgeX', kind: 'organ', color: C.kidney, d: `${blob(122, 100, 8, 10)} ${blob(178, 100, 8, 10)}`, at: 3 },
      { id: 'gutX', kind: 'organ', color: C.gut, d: blob(150, 132, 10, 9), at: 3 },
      { id: 'ventX', color: C.a3, width: 4, d: 'M150,83 L150,123', at: 3, node: 'dr-aurre', label: 'Aurreko errai adarra', labelAt: [92, 128], pin: [150, 106] },
      { id: 'latX', color: '#38bdf8', width: 4, d: 'M144,79 L126,93 M156,79 L174,93', at: 3, node: 'dr-alboko', label: 'Alboko errai adarra', labelAt: [92, 92], pin: [132, 88] },
      { id: 'isX', color: C.is, width: 4.5, d: 'M145,72 C120,68 106,86 106,112 C106,136 124,152 146,154 M155,72 C180,68 194,86 194,112 C194,136 176,152 154,154', at: 3, node: 'sg-gorputz', label: 'Segmentu arteko arteriak', sub: 'atze albokoak · somiten artean', labelAt: [208, 118], pin: [192, 112], renamed: { at: 5, label: 'Saihets artekoak, lunbarrak, alboko sakroak', sub: 'toraxa · gerria · sakroa' } },
      { id: 'dorsBr', color: C.is, width: 4, d: 'M134,70 C130,62 130,52 134,40 M166,70 C170,62 170,52 166,40', at: 3, label: 'Atzeko adarrak (dortsora)', sub: 'muskuluak, orno muina, larruazala', labelAt: [208, 72], pin: [169, 56] },
      // Beat 4 (neck): longitudinal anastomoses between the segmental arteries → vertebral arteries beside the vertebra.
      { id: 'vert', kind: 'organ', color: C.is, d: `${blob(132, 54, 4, 4)} ${blob(168, 54, 4, 4)}`, at: 4, goneAt: 5, labelUntil: 4, node: 'sg-orno', label: 'Anastomosiak → orno a., lepoko sakonak', sub: 'lepoan', labelAt: [92, 62], pin: [131, 54] },
      // Beat 6: at the 7th level the segmental artery runs out into the limb bud: the subclavian artery.
      { id: 'budX', kind: 'organ', color: C.wall, d: `${blob(99, 84, 5, 10)} ${blob(201, 84, 5, 10)}`, at: 6 },
      { id: 'sub7', color: C.is7, width: 4.5, d: 'M108,88 L97,84 M192,88 L203,84', at: 6, node: 'sg-7', label: 'Arteria subklabioak', sub: '7. mailan', labelAt: [92, 62], pin: [100, 85] },
    ],
  },

  /* ═══════════════ 13 · Zilborreko eta iliako arteriak ═══════════════ */
  {
    stage: 'zilbor-iliakoak',
    title: 'Zilborreko arteriak eta arteria iliakoak',
    view: FRONT,
    tree: ['sg-iliako', 'dr-zilbor'],
    rules: [
      { at: 1, text: 'Gerriko V. segmentu arteko arteria → arteria iliako primitiboak' },
      { at: 4, text: 'Jaioan zilborrekoak itxi: urrutia → lotailuak · hurbila → goiko gernu maskuri a.' },
    ],
    parts: [
      { id: 'aor', color: C.da, width: 8, d: 'M150,26 L150,86', node: 'dr-beher', label: 'Beheranzko aorta', labelAt: [92, 34], pin: [148, 44] },
      { id: 'blad', kind: 'organ', color: '#e8d27a', d: blob(150, 134, 16, 13), label: 'Gernu maskuria', labelAt: [150, 178], pin: [150, 144] },
      // Primary umbilical connection to aorta (lost at beat 3)
      { id: 'umbOld', color: C.da, width: 3.5, d: 'M146,84 C138,108 136,140 138,172 M154,84 C162,108 164,140 162,172', goneAt: 3, labelUntil: 2, node: 'dr-zilbor', label: 'Zilborreko arteriak', sub: 'aortatik karenara', labelAt: [92, 128], pin: [138, 124] },
      // Common iliacs from 5th lumbar intersegmental (beat 1)
      { id: 'ciR', color: '#ef4444', width: 6, d: 'M150,84 L130,104', at: 1, node: 'sg-iliako', label: 'Arteria iliako primitiboak', sub: 'gerriko V. segmentu artekoa', labelAt: [208, 72], pin: [162, 96] },
      { id: 'ciL', color: '#ef4444', width: 6, d: 'M150,84 L170,104', at: 1, node: 'sg-iliako' },
      // External iliac -> femoral (beat 2)
      { id: 'eiR', color: C.fem, width: 5, d: 'M130,104 L112,136 L108,172', at: 2, node: 'sg-kanp', label: 'Kanpoko iliakoa → femorala', sub: 'iztai lotailu azpitik', labelAt: [92, 152], pin: [112, 144] },
      { id: 'eiL', color: C.fem, width: 5, d: 'M170,104 L188,136 L192,172', at: 2, node: 'sg-kanp' },
      // Internal iliac + 2nd connection to umbilical (beat 3)
      { id: 'iiR', color: C.iliacInt, width: 4.5, d: 'M130,104 L132,126', at: 3, node: 'sg-barn', label: 'Barneko arteria iliakoa', sub: 'pelbisa + ipurmasailak', labelAt: [208, 108], pin: [168, 118] },
      { id: 'iiL', color: C.iliacInt, width: 4.5, d: 'M170,104 L168,126', at: 3, node: 'sg-barn' },
      // The connecting piece: superior vesical artery from the internal iliac (beat 3); after birth the proximal umbilical part.
      { id: 'ves', color: C.iliacInt, width: 3.5, d: 'M132,126 L138,134 M168,126 L162,134', at: 3, node: 'dr-zilbor', label: 'Goiko gernu maskuri a.', sub: 'barneko iliakotik', labelAt: [208, 138], pin: [164, 132], renamed: { at: 4, label: 'Goiko gernu maskuri a.', sub: 'zilborrekoaren hurbiletik' } },
      // Umbilical arteries now leave from there (beat 3); after birth their distal part closes into ligaments (beat 4).
      { id: 'umbNew', color: C.da, width: 3.5, d: 'M138,134 C137,146 137,158 138,172 M162,134 C163,146 163,158 162,172', at: 3, node: 'dr-zilbor', label: 'Zilborreko arteriak', sub: 'barneko iliakotik karenara', labelAt: [92, 128], pin: [137, 160], renamed: { at: 4, label: 'Erdialdeko zilbor lotailuak', sub: 'urrutiko atala (itxita)', ligament: true } },
    ],
  },

  /* ═══════════════ 14 · Gorputz adarrak (mirrors irudia-12) ═══════════════ */
  {
    stage: 'gorputz-adarrak',
    title: 'Goiko eta beheko gorputz adarren arteriak',
    view: FRONT,
    tree: ['ar-ardatz', 'sg-kanp'],
    rules: [
      { at: 4, text: 'Besoan: arteria guztiak ardatz arteriatik (subklabioa konektatu bakarrik)' },
      { at: 6, text: 'Hankan: gehienak femoraletik; ardatzetik ziatikoa, popliteoa, peroneoa' },
    ],
    parts: [
      // Left side of plate: Upper limb (besoa)
      { id: 'arm', kind: 'organ', color: C.wall, d: 'M104,40 L140,40 L144,160 C140,174 114,174 108,160 Z', label: 'Goiko gorputz adarra', labelAt: [92, 32], pin: [118, 48] },
      { id: 'sub', color: C.is7, width: 5, d: 'M122,24 L122,48', at: 0, node: 'sg-ezksub', label: 'Subklabioa (konexioa)', labelAt: [92, 58], pin: [122, 38], renamed: { at: 4, label: 'Subklabioa (konexioa)', sub: 'konektatu bakarrik' } },
      { id: 'brak', color: C.axial, width: 5.5, d: 'M122,48 L122,94', node: 'ar-goi', label: 'Hasierako ardatz arteria', sub: 'mesodermotik', labelAt: [92, 86], pin: [122, 76], renamed: { at: 2, label: 'Arteria brakiala (ardatz arteria)' } },
      { id: 'inter', color: C.axial, width: 4, d: 'M122,94 L124,148', at: 2, node: 'ar-goi', label: 'Hezur artekoa + arku sakona', labelAt: [92, 152], pin: [124, 142] },
      { id: 'rad', color: '#84cc16', width: 4, d: 'M122,94 C112,110 112,132 114,152', at: 3, node: 'ar-goi', label: 'Erradiala eta kubitala', sub: 'ardatz arteriatik', labelAt: [92, 118], pin: [113, 120] },
      { id: 'uln', color: '#ec4899', width: 4, d: 'M122,94 C134,110 136,132 134,152', at: 3, node: 'ar-goi' },
      { id: 'archP', color: C.axial, width: 4, d: 'M114,152 C120,160 128,160 134,152', at: 2, node: 'ar-goi' },
      // Right side of plate: Lower limb (hanka)
      { id: 'leg', kind: 'organ', color: C.wall, d: 'M160,40 L196,40 L194,162 C188,174 166,174 160,162 Z', at: 5, label: 'Beheko gorputz adarra', labelAt: [208, 32], pin: [182, 48] },
      { id: 'extIl', color: C.fem, width: 5, d: 'M184,22 L184,44', at: 5, node: 'sg-kanp', label: 'Kanpoko arteria iliakoa', labelAt: [208, 52], pin: [184, 34] },
      { id: 'fem', color: C.fem, width: 5, d: 'M184,44 L184,56 L182,158', at: 5, node: 'sg-kanp', label: 'Arteria femorala', sub: 'gehienak hortik', labelAt: [208, 84], pin: [184, 72] },
      { id: 'intIl', color: C.iliacInt, width: 4, d: 'M166,26 L168,54', at: 6, node: 'sg-barn', label: 'Barneko iliakoa', labelAt: [208, 108], pin: [168, 48] },
      { id: 'sci', color: C.axial, width: 5, d: 'M168,54 L168,116', at: 6, node: 'ar-behe', label: 'Ardatz arteria: ziatikoa, popliteoa', labelAt: [208, 136], pin: [168, 106] },
      { id: 'per', color: C.axial, width: 4, d: 'M168,116 L168,154', at: 6, node: 'ar-behe', label: 'Peroneoaren ataltxoa', labelAt: [208, 162], pin: [168, 144] },
    ],
  },
];

export const PLATES_12: StagePlate[] = RAW.map((pl) => ({ ...pl, parts: spreadLabels(pl.parts) }));
