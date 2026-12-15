import type { PlatePart, PlateView, StagePlate } from '@/content/sim-scheme';
import { blob, spreadLabels, studyPlate } from './plate-kit';

/**
 * Topic 7 (body cavities) stage drawings for «Apunte bisualak» (300 × 190 frame, midline x = 150).
 *
 * ONE MAP for the topic, as the notes draw it: a transverse section of the trunk, back at the top
 * (figures 1, 4–6, 8–10, 14), the same ring, the same tube, the same places on every slide; the
 * septum transversum and its descent on one sagittal section (figures 2, 3, 13). Cavities are solid
 * fills, the two mesoderm layers thick lines, membranes thick bands.
 */

const TRANS: PlateView = { name: 'Zeharkako ebaketa', top: 'bizkarra goian', left: 'eskuina', right: 'ezkerra' };
const SAG: PlateView = { name: 'Ebaketa sagitala, albotik', top: 'burua goian', left: 'aurrea', right: 'atzea' };
const DIAF: PlateView = { name: 'Zeharkako ebaketa (diafragma mailan)', top: 'bizkarra goian', left: 'eskuina', right: 'ezkerra' };

const WALL_C = '#8a4a5e';
const CTX = '#cdbfae';
const ECTO = '#3b82f6';

// ── the trunk ring (transverse) ──
const RING = 'M150,22 C184,22 204,54 204,100 C204,146 184,178 150,178 C116,178 96,146 96,100 C96,54 116,22 150,22 Z';
/** Inner line of the wall = parietal layer around the coelom (thorax / early embryo). */
const CAV = 'M150,64 C178,64 194,86 194,114 C194,144 176,166 150,166 C124,166 106,144 106,114 C106,86 122,64 150,64 Z';
/** Abdomen: the peritoneal cavity sits lower (retroperitoneum behind it). */
const CAV_AB = 'M150,88 C178,88 194,104 194,126 C194,150 176,168 150,168 C124,168 106,150 106,126 C106,104 122,88 150,88 Z';
const ring = (): PlatePart[] => [
  { id: 'ring', kind: 'thin', d: RING, color: WALL_C, width: 3 },
  { id: 'ntube', kind: 'thin', d: blob(150, 36, 7, 6), color: CTX, width: 2 },
  { id: 'vert', kind: 'thin', d: blob(150, 54, 7, 5), color: CTX, width: 2 },
];

// ── the sagittal column (septum slides): front on the left, back on the right ──
const SAG_BODY = 'M118,18 C104,40 104,150 118,178 M184,14 C196,50 196,140 184,180';
const SAG_COEL = 'M122,40 C116,70 116,150 124,168 L168,168 C172,140 172,70 166,40 Z';
const SAG_UP = 'M122,40 C118,60 117,78 118,88 L166,88 C168,70 168,52 166,40 Z';
const SAG_DOWN = 'M118,98 C117,120 118,150 124,168 L168,168 C171,140 170,116 168,98 Z';
const SAG_GUT = 'M176,16 C174,60 174,130 178,180';
const sagCtx = (): PlatePart[] => [
  { id: 'sag-body', kind: 'thin', d: SAG_BODY, color: WALL_C, width: 3 },
  { id: 'sag-gut', kind: 'thin', d: SAG_GUT, color: '#e5c35a', width: 3 },
];
/** The same sagittal context as bands, for the diaphragm stage that turns to a transverse view on beat 5. */
const sagCtxBands = (until: number): PlatePart[] => [
  { id: 'sag-body', kind: 'organ', solid: true, d: band(3, [[118, 18], [108, 60], [107, 120], [110, 160], [118, 178]], [[184, 14], [192, 60], [193, 120], [190, 160], [184, 180]]), color: WALL_C, goneAt: until },
  { id: 'sag-gut', kind: 'organ', solid: true, d: band(3, [[176, 16], [175, 60], [175, 130], [178, 180]]), color: '#e5c35a', goneAt: until },
];


/** A line drawn as a thin filled band: an organ, so it vanishes cleanly when the view changes (vessels leave a dotted trace). */
const band = (w: number, ...lines: [number, number][][]) =>
  lines
    .map((pts) => {
      const nrm = pts.map((_, i) => {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
        const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
        return [(-dy / l) * (w / 2), (dx / l) * (w / 2)];
      });
      const L = pts.map((q, i) => `${(q[0] + nrm[i][0]).toFixed(1)},${(q[1] + nrm[i][1]).toFixed(1)}`);
      const R = pts.map((q, i) => `${(q[0] - nrm[i][0]).toFixed(1)},${(q[1] - nrm[i][1]).toFixed(1)}`).reverse();
      return `M${L.join(' L')} L${R.join(' L')} Z`;
    })
    .join(' ');

const RAW: StagePlate[] = [
  // ═══════════════ 1 · ZELOMA ═══════════════
  {
    stage: 'zeloma',
    title: 'Disko laua tolestu → zeloma gorputz barruan',
    view: TRANS,
    tree: ['zl-zeloma', 'or-alboko'],
    rules: [
      { at: 0, text: '3. astearen bukaeran (normalean 4.ean): zeharkako tolespena + zefalokaudala' },
      { at: 2, text: 'Hasieran zeloma jarraia da enbrioi kanpoko zelomarekin (korion barrunbea)' },
      { at: 6, text: 'Zeloma bakarra: geroko toraxetik abdomenera hedatzen da' },
    ],
    parts: [
      // flat trilaminar disc (beats 0–3), figure 1
      { id: 'ecto', kind: 'vessel', d: 'M98,72 C120,66 180,66 202,72', color: ECTO, width: 4, goneAt: 4, label: 'Ektodermoa', labelAt: [214, 62], pin: [184, 68], labelUntil: 3 },
      { id: 'notok', kind: 'thin', d: blob(150, 88, 4, 4), color: CTX, width: 2.5, goneAt: 4 },
      { id: 'paraxR', kind: 'organ', solid: true, d: blob(132, 86, 9, 7), color: '#7c3aed', at: 1, goneAt: 4, label: 'Mesodermo paraxiala', labelAt: [86, 74], pin: [130, 86], labelUntil: 3 },
      { id: 'paraxL', kind: 'organ', solid: true, d: blob(168, 86, 9, 7), color: '#7c3aed', at: 1, goneAt: 4 },
      { id: 'bitR', kind: 'organ', solid: true, d: blob(118, 88, 4, 5), color: '#0d9488', at: 1, goneAt: 4, label: 'Bitarteko mesodermoa', labelAt: [86, 100], pin: [118, 88], labelUntil: 3 },
      { id: 'bitL', kind: 'organ', solid: true, d: blob(182, 88, 4, 5), color: '#0d9488', at: 1, goneAt: 4 },
      { id: 'zelR', kind: 'organ', solid: true, node: 'zl-zeloma', d: 'M98,86 L112,86 L112,94 L98,94 Z M188,86 L202,86 L202,94 L188,94 Z', group: 'zel', at: 1, goneAt: 4, label: 'Enbrioi barruko zeloma', sub: 'bi orrien artean', labelAt: [214, 98], pin: [196, 90], labelUntil: 3 },
      { id: 'parFlat', kind: 'vessel', node: 'or-pareta', d: 'M98,83 L113,83 M187,83 L202,83', group: 'orri', width: 4, at: 1, goneAt: 4, label: 'Paretako orria', labelAt: [86, 124], pin: [104, 83], labelUntil: 3 },
      { id: 'errFlat', kind: 'vessel', node: 'or-errai', d: 'M98,97 L113,97 M187,97 L202,97', color: '#e07b39', width: 4, at: 1, goneAt: 4, label: 'Errai orria', labelAt: [214, 124], pin: [196, 97], labelUntil: 3 },
      { id: 'endo', kind: 'vessel', d: 'M98,104 C120,110 180,110 202,104', color: '#d4a106', width: 4, goneAt: 4, label: 'Endodermoa', labelAt: [86, 148], pin: [124, 108], labelUntil: 3 },
      { id: 'korion', kind: 'flow', d: 'M100,90 L84,90 M200,90 L216,90', color: '#e0507a', width: 2.5, at: 2, goneAt: 3 },
      { id: 'foldR', kind: 'flow', d: 'M100,104 C100,134 118,154 142,158', color: '#ffffff', width: 2.5, at: 3, goneAt: 4 },
      { id: 'foldL', kind: 'flow', d: 'M200,104 C200,134 182,154 158,158', color: '#ffffff', width: 2.5, at: 3, goneAt: 4 },
      // folded body (beat 4 on): the topic's map
      { id: 'wall4', kind: 'vessel', d: RING, color: ECTO, width: 3, at: 4, label: 'Gorputz paretak', sub: 'atzekoa, aurrekoa, albokoak', labelAt: [86, 40], pin: [104, 70] },
      { id: 'ntube4', kind: 'thin', d: blob(150, 36, 7, 6), color: CTX, width: 2, at: 4 },
      { id: 'coel4', kind: 'organ', solid: true, node: 'zl-zeloma', d: CAV, group: 'zel', at: 4, label: 'Enbrioi barruko zeloma', sub: 'isolatuta · gorputz barruan', labelAt: [214, 150], pin: [176, 140] },
      { id: 'par4', kind: 'vessel', node: 'or-pareta', d: CAV, group: 'orri', width: 4, at: 4, label: 'Paretako orria', labelAt: [86, 124], pin: [108, 120] },
      { id: 'err4', kind: 'vessel', node: 'or-errai', d: `M146,64 L146,100 M154,64 L154,100 ${blob(150, 112, 14, 11)}`, color: '#e07b39', width: 3.5, at: 4, label: 'Errai orria', labelAt: [214, 124], pin: [162, 112] },
      { id: 'gut4', kind: 'organ', solid: true, d: blob(150, 112, 9, 7), color: '#d4a106', at: 4, label: 'Hestea', labelAt: [86, 160], pin: [148, 112] },
    ],
  },

  // ═══════════════ 2 · SEPTUM TRANSVERSUMA ═══════════════
  {
    stage: 'septum-transversum',
    title: 'Septum transversuma: zeloma bitan',
    view: SAG,
    tree: ['zl-zeloma', 'st-septum', 'df-mesenk'],
    rules: [{ at: 0, text: 'Hasieran barrunbe bakarra: goian bihotza, behean hestea' }],
    parts: [
      ...sagCtx(),
      { id: 'coel', kind: 'organ', solid: true, node: 'zl-zeloma', d: SAG_COEL, group: 'zel', goneAt: 2, labelUntil: 1, label: 'Enbrioi barruko zeloma', labelAt: [86, 130], pin: [140, 140] },
      { id: 'heart', kind: 'organ', solid: true, d: blob(140, 62, 12, 12), color: '#c62d42', label: 'Bihotza', labelAt: [86, 40], pin: [138, 60] },
      { id: 'up', kind: 'organ', solid: true, node: 'zl-perik', d: SAG_UP, color: '#f472b6', at: 2, label: 'Hasierako perikardio barrunbea', sub: 'ez du torax osoa betetzen', labelAt: [86, 70], pin: [158, 76] },
      { id: 'down', kind: 'organ', solid: true, node: 'zl-perit', d: SAG_DOWN, color: '#fb923c', at: 2, label: 'Peritoneo barrunbea', sub: 'ez du abdomen osoa betetzen', labelAt: [86, 150], pin: [140, 140] },
      { id: 'heart2', kind: 'organ', solid: true, d: blob(140, 62, 12, 12), color: '#c62d42', at: 2 },
      { id: 'septum', kind: 'vessel', node: 'st-septum', d: 'M114,93 L170,93', group: 'sept', width: 10, at: 1, label: 'Septum transversuma', sub: 'bihotz hodiaren inguruko errai orritik', labelAt: [86, 100], pin: [130, 93] },
      { id: 'somit', kind: 'vessel', d: 'M192,84 L192,86 M192,93 L192,95 M192,102 L192,104', color: '#7c3aed', width: 6, at: 1, label: 'C3, C4, C5 somitak', labelAt: [214, 92], pin: [192, 94] },
      { id: 'mio', kind: 'thin', node: 'st-mio', d: 'M124,93 L126,93 M136,93 L138,93 M148,93 L150,93 M160,93 L162,93', color: '#fde68a', width: 4, at: 1, label: 'Mioblastoak', sub: 'somitetatik migratuak', labelAt: [214, 112], pin: [149, 93] },
      { id: 'mesHg', kind: 'organ', solid: true, node: 'df-mesenk', d: blob(176, 93, 7, 9), group: 'diaf', at: 3, label: 'Aurreko hestearen mesenkima', sub: 'hestegorri ingurukoa', labelAt: [214, 132], pin: [176, 95] },
      { id: 'fixF', kind: 'flow', d: 'M126,100 L114,96', color: '#ffffff', width: 2.2, at: 3, goneAt: 4 },
      { id: 'erret', kind: 'vessel', node: 'zl-erret', d: 'M166,72 L166,114', color: '#38bdf8', width: 5, at: 4, label: 'Erreten perikardio- peritonealak', sub: 'atze-alboan', labelAt: [214, 60], pin: [166, 80] },
      { id: 'erretF', kind: 'flow', d: 'M160,76 L160,110', color: '#ffffff', width: 2.2, at: 4 },
    ],
  },

  // ═══════════════ 2.1 · PERITONEO BARRUNBEA ═══════════════
  {
    stage: 'peritoneo-barrunbea',
    title: 'Peritoneo barrunbea eta organo motak',
    view: TRANS,
    tree: ['hs-heste', 'or-errai', 'or-pareta', 'hd-giltz', 'hd-aorta', 'hd-kaba'],
    rules: [
      { at: 0, text: 'Hestea atzeko paretari lotuta: mesenkimaz osatutako lotura zabala' },
      { at: 6, text: 'Peritoneo barrunbeak ez du abdomen osoa betetzen: kanpokoak eta atzekoak' },
      { at: 7, text: 'Barrukoak (mesenterioa) · kanpokoak (inoiz ez) · atzekoak (mesenterioa fusionatuta)' },
    ],
    parts: [
      ...ring(),
      { id: 'cav', kind: 'organ', solid: true, node: 'zl-perit', d: CAV_AB, group: 'zel', label: 'Peritoneo barrunbea', labelAt: [214, 160], pin: [168, 150] },
      { id: 'par', kind: 'vessel', node: 'or-pareta', d: CAV_AB, group: 'orri', width: 4, label: 'Paretako orria', labelAt: [86, 150], pin: [110, 140], renamed: { at: 2, label: 'Paretako peritoneoa', sub: 'barrunbearen pareta' } },
      { id: 'broad', kind: 'organ', d: 'M138,88 L162,88 L158,112 L142,112 Z', color: '#e07b39', goneAt: 1, label: 'Lotura zabala', sub: 'mesenkima', labelUntil: 0, labelAt: [214, 76], pin: [152, 98] },
      { id: 'mesent', kind: 'vessel', node: 'or-mesent', d: 'M147,88 L147,116 M153,88 L153,116', color: '#e07b39', width: 3.5, at: 1, label: 'Mesenterio dortsala', sub: 'bi orri', labelAt: [214, 96], pin: [150, 100] },
      { id: 'err', kind: 'vessel', node: 'or-errai', d: blob(150, 128, 15, 11), color: '#e07b39', width: 4, label: 'Errai orria', labelAt: [214, 124], pin: [164, 130], renamed: { at: 2, label: 'Errai peritoneoa', sub: 'hestearen estalkia' } },
      { id: 'gut', kind: 'organ', solid: true, node: 'hs-heste', d: blob(150, 128, 10, 8), group: 'heste', label: 'Hestea', labelAt: [86, 124], pin: [146, 128], renamed: { at: 3, label: 'Peritoneo barrukoak', sub: 'hestetik sortuak' } },
      { id: 'barruN', kind: 'label', node: 'hs-barru', d: '', at: 3, label: 'Peritoneo barruko egitura', labelAt: [150, 182], pin: [150, 134], labelUntil: 3 },
      { id: 'aorta', kind: 'organ', solid: true, node: 'hd-aorta', d: blob(150, 72, 5, 4), group: 'hodi', at: 4, label: 'Aorta', labelAt: [86, 34], pin: [152, 72] },
      { id: 'kaba', kind: 'organ', solid: true, node: 'hd-kaba', d: blob(134, 74, 5, 4), color: '#2563eb', at: 4, label: 'Beheko kaba', labelAt: [86, 56], pin: [134, 74] },
      { id: 'kidR', kind: 'organ', solid: true, node: 'hd-giltz', d: blob(116, 76, 8, 9), color: '#7c3aed', at: 4, label: 'Giltzurrunak', sub: 'peritoneo kanpokoak', labelAt: [86, 84], pin: [116, 78] },
      { id: 'kidL', kind: 'organ', solid: true, node: 'hd-giltz', d: blob(184, 76, 8, 9), color: '#7c3aed', at: 4 },
      { id: 'colon', kind: 'organ', solid: true, node: 'hs-atzeko', d: blob(180, 96, 9, 7), color: '#b45309', at: 5, label: 'Peritoneo atzekoak', sub: 'adib. duodenoa, kolona', labelAt: [214, 40], pin: [182, 94] },
      { id: 'colonF', kind: 'flow', d: 'M164,118 L176,104', color: '#ffffff', width: 2.2, at: 5, goneAt: 6 },
      { id: 'fused', kind: 'vessel', d: 'M168,90 C176,104 186,104 192,100', color: '#e07b39', width: 3, at: 5, goneAt: 6 },
    ],
  },

  // ═══════════════ 2.2 · PLEURA ETA PERIKARDIOA ═══════════════
  {
    stage: 'pleura-perikardioa',
    title: 'Hasierako perikardio barrunbetik hiru barrunbe',
    view: TRANS,
    tree: ['hs-birika', 'zl-perik', 'mz-pperik', 'or-pareta', 'or-errai'],
    rules: [
      { at: 8, text: 'Espazio birtualak: paretako eta errai orria elkarren ondoan · errealak patologian (airea, odola)' },
    ],
    parts: [
      ...ring(),
      { id: 'cav', kind: 'organ', solid: true, node: 'zl-perik', d: CAV, color: '#f472b6', at: 1, goneAt: 4, labelUntil: 3, label: 'Hasierako perikardio barrunbea', labelAt: [214, 160], pin: [170, 150] },
      { id: 'heart', kind: 'organ', solid: true, d: blob(150, 138, 16, 14), color: '#c62d42', label: 'Bihotza', labelAt: [86, 176], pin: [146, 140] },
      { id: 'fgut', kind: 'organ', solid: true, node: 'hs-heste', d: blob(150, 74, 7, 6), group: 'heste', label: 'Aurreko hestea', labelAt: [214, 40], pin: [152, 72], labelUntil: 4 },
      { id: 'trach', kind: 'vessel', d: 'M150,80 L150,90', group: 'heste', width: 5, label: 'Arnas hastapena', sub: 'ebaginazio endodermikoa', labelAt: [86, 52], pin: [150, 86], labelUntil: 2 },
      { id: 'budR', kind: 'organ', solid: true, node: 'hs-birika', d: blob(140, 94, 7, 6), color: '#e11d74', goneAt: 2, labelUntil: 1, label: 'Birika hastapenak', sub: 'eskuinekoa eta ezkerrekoa', labelAt: [86, 70], pin: [140, 94] },
      { id: 'budL', kind: 'organ', solid: true, node: 'hs-birika', d: blob(160, 94, 7, 6), color: '#e11d74', goneAt: 2 },
      { id: 'pleuR', kind: 'organ', solid: true, node: 'zl-pleura', d: blob(124, 98, 13, 22), color: '#60a5fa', at: 2, label: 'Pleura barrunbeak', sub: 'atze-alboan', labelAt: [86, 104], pin: [118, 106] },
      { id: 'pleuL', kind: 'organ', solid: true, node: 'zl-pleura', d: blob(176, 98, 13, 22), color: '#60a5fa', at: 2 },
      { id: 'lungR', kind: 'organ', solid: true, d: blob(128, 96, 9, 16), color: '#e11d74', at: 2, goneAt: 5, label: 'Birikak', labelAt: [214, 74], pin: [172, 96], labelUntil: 4 },
      { id: 'lungL', kind: 'organ', solid: true, d: blob(172, 96, 9, 16), color: '#e11d74', at: 2, goneAt: 5 },
      { id: 'growF', kind: 'flow', d: 'M140,92 L130,100 M160,92 L170,100', color: '#ffffff', width: 2.2, at: 2, goneAt: 3 },
      { id: 'foldR', kind: 'vessel', node: 'mz-pperik', d: 'M106,120 C120,120 130,118 138,116', group: 'mintz', width: 8, at: 3, goneAt: 4, label: 'Mintz pleuro- perikardikoak', sub: 'mesenkima + paretako orria', labelAt: [86, 134], pin: [116, 120], labelUntil: 3 },
      { id: 'foldL', kind: 'vessel', node: 'mz-pperik', d: 'M194,120 C180,120 170,118 162,116', group: 'mintz', width: 8, at: 3, goneAt: 4 },
      { id: 'phren', kind: 'thin', d: `${blob(120, 120, 2.5, 2.5)} ${blob(180, 120, 2.5, 2.5)}`, color: '#fde047', width: 3, at: 3, label: 'Nerbio frenikoa', labelAt: [214, 104], pin: [180, 120], labelUntil: 4 },
      { id: 'ccv', kind: 'thin', d: `${blob(130, 118, 2.5, 2.5)} ${blob(170, 118, 2.5, 2.5)}`, color: '#2563eb', width: 3, at: 3, label: 'Bena kardinal komuna', labelAt: [214, 126], pin: [170, 118], labelUntil: 4 },
      { id: 'fused', kind: 'vessel', node: 'mz-pperik', d: 'M106,120 C120,120 136,118 150,96 C164,118 180,120 194,120', group: 'mintz', width: 7, at: 4, goneAt: 5, labelUntil: 4, label: 'Mintzak fusionatuta', sub: '5. astea · hestegorriaren mesenkimarekin', labelAt: [86, 134], pin: [116, 120] },
      { id: 'pcav', kind: 'organ', solid: true, node: 'zl-perikB', d: 'M150,100 C164,122 182,124 192,124 C190,150 172,166 150,166 C128,166 110,150 108,124 C118,124 136,122 150,100 Z', color: '#f472b6', at: 4, label: 'Behin-betiko perikardio barrunbea', sub: 'aurre-erdian', labelAt: [214, 160], pin: [170, 150] },
      { id: 'heart2', kind: 'organ', solid: true, d: blob(150, 138, 16, 14), color: '#c62d42', at: 4 },
      // beat 5: lungs grow on, fold bases go forward and sideways
      { id: 'lungR5', kind: 'organ', solid: true, d: 'M140,80 C118,74 104,96 108,122 C110,140 118,150 128,150 C134,132 140,110 140,80 Z', color: '#e11d74', at: 5, label: 'Birikak', sub: 'behera, aurrera, albora', labelAt: [214, 74], pin: [176, 110] },
      { id: 'lungL5', kind: 'organ', solid: true, d: 'M160,80 C182,74 196,96 192,122 C190,140 182,150 172,150 C166,132 160,110 160,80 Z', color: '#e11d74', at: 5 },
      { id: 'peric5', kind: 'vessel', node: 'or-perik-p', d: 'M150,98 C160,116 170,140 168,160 C160,168 140,168 132,160 C130,140 140,116 150,98 Z', group: 'mintz', width: 4, at: 5, label: 'Paretako perikardioa', sub: 'mintz fusionatuetatik', labelAt: [86, 150], pin: [134, 150], labelFrom: 7 },
      { id: 'basesF', kind: 'flow', d: 'M112,124 L126,154 M188,124 L174,154', color: '#ffffff', width: 2.2, at: 5, goneAt: 6 },
      { id: 'pleuP', kind: 'vessel', node: 'or-pleura-p', d: 'M140,72 C116,64 100,90 104,124 C106,146 116,158 128,156 M160,72 C184,64 200,90 196,124 C194,146 184,158 172,156', color: '#1d4ed8', width: 3.5, at: 6, label: 'Paretako pleura', labelAt: [86, 54], pin: [108, 100] },
      { id: 'pleuE', kind: 'vessel', node: 'or-pleura-e', d: 'M140,82 C122,78 110,98 113,122 C115,138 121,146 128,145 C133,128 138,108 140,82 Z M160,82 C178,78 190,98 187,122 C185,138 179,146 172,145 C167,128 162,108 160,82 Z', color: '#93c5fd', width: 3, at: 6, label: 'Errai pleura', sub: 'birikaren gainean', labelAt: [214, 54], pin: [186, 110] },
      { id: 'pericE', kind: 'vessel', node: 'or-perik-e', d: blob(150, 138, 18, 16), color: '#fda4af', width: 3, at: 7, label: 'Errai perikardioa', sub: 'bihotzaren gainean', labelAt: [214, 140], pin: [166, 140] },
      { id: 'medi', kind: 'organ', solid: true, node: 'zl-mediast', d: 'M144,62 L156,62 L158,98 L166,120 L134,120 L142,98 Z', color: '#6d28d9', at: 9, label: 'Mediastinoa', sub: 'aurrekoa · bitartekoa · atzekoa', labelAt: [214, 36], pin: [154, 80] },
    ],
  },

  // ═══════════════ 3 · DIAFRAGMAREN ERAKETA ═══════════════
  {
    stage: 'diafragma-eraketa',
    title: 'Septuma jaitsi, erretenak itxi: lau osagai',
    view: SAG,
    views: [{ at: 5, view: DIAF }],
    tree: ['st-septum', 'nb-c35', 'zl-erret', 'mz-pperit', 'df-mesenk', 'df-paraxial'],
    rules: [
      { at: 0, text: 'Diafragma: torax eta abdomenaren arteko trenkada muskulu-aponeurotikoa, kupula itxurakoa' },
      { at: 3, text: 'Atzetik gehiago hazi (bizkarrezurra) → septuma jaitsi: aurrea T7, atzea T12 (5. ast. bukaera)' },
      { at: 4, text: 'Hasierako perikardio (pleura) barrunbea eta peritoneoa komunikatuta: erretenak' },
      { at: 5, text: 'Mintz pleuroperitonealak: 7. astean fusionatu → erretenak itxita · ezkerrekoa handiagoa (erniak)' },
      { at: 6, text: 'Lau osagai: septuma · mintz pleuroperitonealak · hestegorriaren mesenkima · mesodermo paraxiala' },
      { at: 7, text: 'Septuma → zentro tendinosoa · mesenkima → gerriko atala · paraxiala → periferia' },
    ],
    parts: [
      // sagittal (beats 0–4)
      ...sagCtxBands(5),
      { id: 'sUp', kind: 'organ', solid: true, d: SAG_UP, color: '#f472b6', goneAt: 5 },
      { id: 'sDown', kind: 'organ', solid: true, d: SAG_DOWN, color: '#fb923c', goneAt: 5 },
      { id: 'sept0', kind: 'organ', solid: true, node: 'st-septum', d: band(10, [[114, 93], [170, 93]]), group: 'sept', goneAt: 3, labelUntil: 2, label: 'Septum transversuma', sub: 'C3–C5 mailan · osagaietako bat', labelAt: [86, 100], pin: [130, 93] },
      { id: 'mio0', kind: 'organ', solid: true, node: 'st-mio', d: `${blob(125, 93, 2.5, 2.5)} ${blob(137, 93, 2.5, 2.5)} ${blob(149, 93, 2.5, 2.5)} ${blob(161, 93, 2.5, 2.5)}`, color: '#fde68a', at: 1, goneAt: 3, label: 'Mioblastoak → miozitoak', labelAt: [214, 132], pin: [149, 93], labelUntil: 2 },
      { id: 'c345', kind: 'organ', solid: true, node: 'nb-c35', d: band(3.5, [[192, 84], [180, 90]], [[192, 93], [180, 93]], [[192, 102], [180, 96]]), color: '#facc15', at: 2, goneAt: 5, label: 'C3, C4, C5', sub: 'aurreko adarrak', labelAt: [214, 92], pin: [190, 93], labelUntil: 4 },
      { id: 'fren', kind: 'organ', solid: true, node: 'nb-fren', d: band(3.5, [[180, 93], [170, 89], [160, 87], [150, 90]]), group: 'nerb', at: 2, goneAt: 3, label: 'Nerbio frenikoa', labelAt: [214, 112], pin: [166, 88], labelUntil: 2 },
      { id: 'sept3', kind: 'organ', solid: true, node: 'st-septum', d: band(10, [[116, 140], [170, 158]]), group: 'sept', at: 3, goneAt: 5, label: 'Septuma jaitsita', sub: 'aurrea T7 · atzea T12', labelAt: [86, 150], pin: [132, 145], labelUntil: 4 },
      { id: 'fren3', kind: 'organ', solid: true, node: 'nb-fren', d: band(3.5, [[180, 93], [168, 102], [160, 116], [154, 132], [150, 148]]), group: 'nerb', at: 3, goneAt: 5, label: 'Nerbio frenikoa luzatuta', labelAt: [214, 112], pin: [160, 120], labelUntil: 4 },
      { id: 'downF', kind: 'flow', d: 'M128,100 L128,132', color: '#ffffff', width: 2.2, at: 3, goneAt: 4 },
      { id: 'erret0', kind: 'organ', solid: true, node: 'zl-erret', d: band(5, [[166, 120], [166, 170]]), color: '#38bdf8', at: 4, goneAt: 5, label: 'Erretenak zabalik', sub: 'alde dortsalean', labelAt: [214, 160], pin: [166, 164], labelUntil: 4 },
      // transverse at the diaphragm (beats 5–7), figures 9, 10, 14
      { id: 'dRing', kind: 'thin', d: RING, color: WALL_C, width: 3, at: 5 },
      { id: 'dVert', kind: 'thin', d: blob(150, 54, 7, 5), color: CTX, width: 2, at: 5 },
      { id: 'dSept', kind: 'organ', solid: true, node: 'st-septum', d: 'M106,118 C108,150 128,168 150,168 C172,168 192,150 194,118 C176,108 124,108 106,118 Z', group: 'sept', at: 5, label: 'Septum transversuma', labelAt: [86, 160], pin: [130, 150], renamed: { at: 7, label: 'Zentro tendinosoa', sub: 'septum transversumetik' } },
      { id: 'dMes', kind: 'organ', solid: true, node: 'df-mesenk', d: 'M140,62 L160,62 L164,110 L136,110 Z', group: 'diaf', at: 5, label: 'Hestegorri inguruko mesenkima', labelAt: [214, 40], pin: [156, 90], renamed: { at: 7, label: 'Gerriko atala', sub: 'hestegorri inguruko mesenkimatik' } },
      { id: 'dAo', kind: 'organ', solid: true, d: blob(150, 70, 5, 4), color: '#dc2626', at: 5 },
      { id: 'dEso', kind: 'organ', solid: true, d: blob(152, 94, 5, 5), color: '#d4a106', at: 5 },
      { id: 'dIvc', kind: 'organ', solid: true, d: blob(134, 132, 5, 5), color: '#2563eb', at: 5 },
      { id: 'holeR', kind: 'organ', solid: true, node: 'zl-erret', d: blob(124, 96, 7, 8), color: '#38bdf8', at: 5, goneAt: 6, label: 'Erreten perikardio- peritonealak', sub: 'ezkerrekoa handiagoa', labelAt: [86, 70], pin: [124, 96] },
      { id: 'holeL', kind: 'organ', solid: true, node: 'zl-erret', d: blob(178, 96, 9, 10), color: '#38bdf8', at: 5, goneAt: 6 },
      { id: 'ppR', kind: 'organ', solid: true, node: 'mz-pperit', d: 'M104,92 C112,76 128,72 138,80 L138,112 C126,110 112,112 106,116 Z', group: 'mintz', at: 5, label: 'Mintz pleuro- peritonealak', sub: '5. ast. agertu · 7. ast. fusionatu', labelAt: [86, 112], pin: [114, 100] },
      { id: 'ppL', kind: 'organ', solid: true, node: 'mz-pperit', d: 'M196,92 C188,76 172,72 162,80 L162,112 C174,110 188,112 194,116 Z', group: 'mintz', at: 5 },
      { id: 'closeF', kind: 'flow', d: 'M108,96 L128,96 M192,96 L172,96', color: '#ffffff', width: 2.2, at: 5, goneAt: 6 },
      { id: 'perif', kind: 'vessel', node: 'df-perif', d: 'M150,30 C178,30 196,58 196,100 C196,142 178,170 150,170 C122,170 104,142 104,100 C104,58 122,30 150,30 Z', color: '#9f1239', width: 7, at: 6, label: 'Mesodermo paraxiala', sub: 'toraxeko beheko 6 somita', labelAt: [214, 150], pin: [194, 120], renamed: { at: 7, label: 'Alde periferikoa', sub: 'eraztun formako atal muskularra' } },
    ],
  },

  // ═══════════════ 3.1–4 · DIAFRAGMA HELDUA ═══════════════
  {
    stage: 'diafragma-heldua',
    title: 'Diafragmaren atalak eta zuloak',
    view: DIAF,
    tree: ['st-zentro', 'df-bular', 'df-saihets', 'df-gerri', 'hd-aorta', 'hd-kaba', 'hs-hgorri'],
    rules: [
      { at: 4, text: 'Aurrean askoz gorago insertatzen da atzean baino' },
      { at: 5, text: 'Gainean: bi pleura barrunbe + perikardioa · azpian: peritoneo barrunbea (ez du abdomen osoa betetzen)' },
      { at: 6, text: 'Zeloma bakarra → septuma (perikardio / peritoneo) → mintzak: 2 pleura + perikardioa + peritoneoa' },
    ],
    parts: [
      { id: 'hRing', kind: 'thin', d: RING, color: WALL_C, width: 3 },
      { id: 'hVert', kind: 'thin', d: blob(150, 54, 9, 6), color: CTX, width: 2.5 },
      { id: 'musc', kind: 'organ', solid: true, d: 'M150,30 C178,30 196,58 196,100 C196,142 178,170 150,170 C122,170 104,142 104,100 C104,58 122,30 150,30 Z', color: '#e3727a', at: 1 },
      {
        id: 'tendon', kind: 'organ', solid: true, node: 'st-zentro', d: 'M150,104 C160,104 168,112 176,108 C192,104 194,126 182,132 C176,136 168,138 164,150 C160,162 140,162 136,150 C132,138 124,136 118,132 C106,126 108,104 124,108 C132,112 140,104 150,104 Z',
        group: 'sept', label: 'Zentro tendinosoa', sub: '3 hosto', labelAt: [86, 176], pin: [150, 140],
      },
      { id: 'bular', kind: 'vessel', node: 'df-bular', d: 'M140,162 L140,170 M160,162 L160,170', color: '#be123c', width: 5, at: 1, label: 'Bularrezur atala', sub: 'goi-aurrean', labelAt: [214, 176], pin: [160, 166] },
      { id: 'saih', kind: 'vessel', node: 'df-saihets', d: 'M108,120 L118,122 M106,96 L116,98 M192,120 L182,122 M194,96 L184,98', color: '#be123c', width: 5, at: 1, label: 'Saihets-hezur atala', sub: '7–12 saihets-hezurrera', labelAt: [214, 104], pin: [188, 97] },
      { id: 'crusR', kind: 'vessel', node: 'df-zutabe', d: 'M142,60 C138,76 136,92 140,108', color: '#0f766e', width: 7, at: 2, label: 'Eskuineko zutabea', sub: 'L1–L3 · luzeagoa', labelAt: [86, 84], pin: [138, 88] },
      { id: 'crusL', kind: 'vessel', node: 'df-zutabe', d: 'M158,60 C162,74 164,90 160,106', color: '#0f766e', width: 6, at: 2, label: 'Ezkerreko zutabea', sub: 'L1–L2', labelAt: [214, 84], pin: [162, 86] },
      { id: 'arc', kind: 'vessel', d: 'M142,64 C146,60 154,60 158,64', color: '#e8e1cf', width: 3, at: 2, label: 'Erdiko lotailu arkutua', labelAt: [86, 44], pin: [150, 61] },
      { id: 'gerriN', kind: 'label', node: 'df-gerri', d: '', at: 2, label: 'Gerriko atala', sub: 'hestegorri inguruko mesenkimatik', labelAt: [86, 66], pin: [140, 74] },
      { id: 'aorta', kind: 'organ', solid: true, node: 'hd-aorta', d: blob(150, 68, 5, 4), group: 'hodi', at: 3, label: 'Aortaren hiatoa', sub: 'T12', labelAt: [214, 44], pin: [150, 68] },
      { id: 'eso', kind: 'organ', solid: true, node: 'hs-hgorri', d: blob(154, 92, 5, 5), group: 'heste', at: 3, label: 'Hestegorriaren hiatoa', sub: 'gero urdaila', labelAt: [214, 124], pin: [156, 92] },
      { id: 'ivc', kind: 'organ', solid: true, node: 'hd-kaba', d: blob(134, 118, 5, 5), color: '#2563eb', at: 3, label: 'Beheko kabaren zuloa', sub: 'erdiko eta esk. hostoen artean', labelAt: [86, 132], pin: [134, 118] },
    ],
  },
];

/** Names stacked so none overlaps in the simulator's Eskema panel too (the slides also spread them per beat). */
export const PLATES_7: StagePlate[] = RAW.map(studyPlate).map((pl) => ({ ...pl, parts: spreadLabels(pl.parts) }));
