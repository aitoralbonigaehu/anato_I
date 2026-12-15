import type { PlateView, StagePlate } from '@/content/sim-scheme';
import { blob, spreadLabels, studyPlate } from './plate-kit';

/**
 * Schematic plates for Topic 15 (urinary system & adrenal glands).
 * Each plate mirrors the composition of its matching figure in public/apunteak/15/.
 * Colours match GROUPS_15 in scheme15-nodes.ts.
 */
const PRO = '#e14d94';
const MESO = '#ea7b1a';
const WOLFF = '#7c3aed';
const KIMU = '#8b5cf6';
const BLAST = '#db2777';
const ENDO = '#ca8a04';
const EKTO = '#2563eb';
const WALL = '#9a8c7a';
const RED = '#dc2626';
const GON = '#d97706';

const FRONT: PlateView = { name: 'Aurretik', left: 'eskuina', right: 'ezkerra', top: 'burua goian' };
const BACK: PlateView = { name: 'Atzetik', left: 'ezkerra', right: 'eskuina', top: 'goian' };
const SIDE: PlateView = { name: 'Albotik', left: 'aurrea', right: 'atzea', top: 'goian' };
const TRANS: PlateView = { name: 'Zeharkako ebaketa', left: 'eskuina', right: 'ezkerra', top: 'bizkarra goian' };
const CORONAL: PlateView = { name: 'Aurretik', left: 'kanpoaldea', right: 'barrualdea', top: 'goian' };
const GLANS: PlateView = { name: 'Albotik', left: 'aurrea (glandea)', right: 'atzea (gorputza)', top: 'goian' };

const RAW: StagePlate[] = [
  // ── 1. sarrera (irudia-1.jpg) ──
  {
    stage: 'sarrera',
    title: 'Gernu sistema: 3 azpisistema',
    view: FRONT,
    tree: ['pr-pro', 'ms-meso'],
    parts: [
      { id: 'wall', kind: 'organ', d: 'M122 24 C104 44 102 142 126 168 L174 168 C198 142 196 44 178 24 Z', color: WALL },
      { id: 'pro', node: 'pr-pro', kind: 'organ', d: 'M130 34 h12 v6 h-12 Z M130 43 h12 v6 h-12 Z M130 52 h12 v6 h-12 Z M158 34 h12 v6 h-12 Z M158 43 h12 v6 h-12 Z M158 52 h12 v6 h-12 Z', color: PRO, at: 1, goneAt: 3, label: 'Pronefrosa', sub: 'lepo mailan · 4. astea', labelAt: [86, 46], pin: [134, 46] },
      { id: 'meso', node: 'ms-meso', kind: 'organ', d: 'M126 68 C122 88 124 114 132 128 L142 126 C138 110 138 88 140 68 Z M174 68 C178 88 176 114 168 128 L158 126 C162 110 162 88 160 68 Z', color: MESO, at: 1, goneAt: 3, label: 'Mesonefrosa', sub: 'toraxetik lunbarrera', labelAt: [86, 98], pin: [132, 96] },
      { id: 'wf', node: 'wf-hodi', kind: 'vessel', d: 'M125 66 L127 148 L144 156 M175 66 L173 148 L156 156', color: WOLFF, width: 3, at: 1, label: 'Hodi mesonefrikoa', labelAt: [214, 96], pin: [174, 100] },
      { id: 'meta', node: 'bl-blast', kind: 'organ', d: `${blob(138, 146, 10, 12)} ${blob(162, 146, 10, 12)}`, color: BLAST, at: 1, label: 'Metanefrosa', sub: '5. astea · funtzionala', labelAt: [214, 146], pin: [164, 146] },
      { id: 'klo', node: 'en-kloaka', kind: 'organ', d: blob(150, 162, 9, 7), color: ENDO, at: 1, label: 'Kloaka', labelAt: [86, 162], pin: [144, 162] },
      { id: 'wave', kind: 'flow', d: 'M150 38 L150 138', color: WALL, width: 2.2, at: 2, goneAt: 3 },
    ],
  },

  // ── 2. pronefrosa (irudia-2.jpg) ──
  {
    stage: 'pronefrosa',
    title: 'Pronefrosa eta nefrotomak',
    view: SIDE,
    tree: ['pr-pro'],
    parts: [
      { id: 'emb', kind: 'organ', d: 'M126 24 C174 26 190 66 184 114 C180 148 164 170 136 170 C116 170 112 146 124 126 C132 110 120 82 118 58 C116 38 118 24 126 24 Z', color: WALL },
      { id: 'som', kind: 'organ', d: 'M162 34 h12 v8 h-12 Z M165 45 h12 v8 h-12 Z M167 56 h12 v8 h-12 Z M168 67 h12 v8 h-12 Z M168 78 h12 v8 h-12 Z', color: WALL, label: 'Lepo somita', labelAt: [216, 46], pin: [173, 49] },
      { id: 'nefr-top', node: 'pr-nefr', kind: 'organ', d: 'M144 36 h13 v6 h-13 Z M146 45 h13 v6 h-13 Z M147 54 h13 v6 h-13 Z', color: PRO, at: 1, goneAt: 2, label: 'Goiko nefrotomak', sub: 'endekatzen', labelAt: [92, 44], pin: [148, 46] },
      { id: 'nefr-bot', node: 'pr-nefr', kind: 'organ', d: 'M148 64 h13 v6 h-13 Z M149 73 h13 v6 h-13 Z M149 82 h13 v6 h-13 Z', color: PRO, at: 1, label: 'Beheko nefrotomak', sub: '7–10 bikote', labelAt: [92, 82], pin: [152, 76] },
      { id: 'phodi', node: 'pr-hodi', kind: 'vessel', d: 'M144 40 L147 88', color: PRO, width: 3, at: 1, goneAt: 2, label: 'Hodi pronefrikoa', labelAt: [216, 86], pin: [147, 74] },
      { id: 'meso-ctx', node: 'ms-meso', kind: 'organ', d: 'M146 96 C158 106 162 128 156 144 L144 142 C148 126 144 110 140 98 Z', color: MESO, at: 0, label: 'Mesonefrosa', labelAt: [216, 128], pin: [154, 122] },
      { id: 'klo-ctx', kind: 'organ', d: blob(138, 156, 8, 7), color: ENDO, at: 0 },
    ],
  },

  // ── 3. nefrotomak (irudia-3.jpg) ──
  {
    stage: 'nefrotomak',
    title: 'Nefrotomatik hodi pronefrikora',
    view: TRANS,
    tree: ['pr-pro'],
    rules: [{ at: 2, text: 'Hodixkaren bi mutur: laterala zabaldu eta biribildu · mediala zelomara irekita' }],
    parts: [
      { id: 'wall', kind: 'organ', d: 'M102 68 C108 42 192 42 198 68 C202 104 192 146 150 156 C108 146 98 104 102 68 Z', color: WALL },
      { id: 'nt', kind: 'organ', d: blob(150, 56, 8, 11), color: WALL },
      { id: 'som', kind: 'organ', d: `${blob(131, 66, 9, 8)} ${blob(169, 66, 9, 8)}`, color: WALL, label: 'Somita', labelAt: [86, 46], pin: [131, 64] },
      { id: 'ao', kind: 'organ', d: `${blob(141, 86, 5, 5)} ${blob(159, 86, 5, 5)}`, color: RED, label: 'Aorta dortsala', labelAt: [86, 82], pin: [140, 86] },
      { id: 'zel', kind: 'organ', d: 'M116 110 C122 100 138 104 138 122 C136 138 118 136 114 122 Z M184 110 C178 100 162 104 162 122 C164 138 182 136 186 122 Z', color: WALL, at: 0, label: 'Zeloma', sub: 'erdiko muturra hona', labelAt: [86, 134], pin: [126, 122] },
      { id: 'xix', node: 'pr-nefr', kind: 'organ', d: blob(178, 86, 8, 7), color: PRO, at: 0, goneAt: 1, labelUntil: 0, label: 'Xixku pronefrikoa', sub: 'zelula metaketa → xixkua', labelAt: [214, 72], pin: [178, 86] },
      { id: 'hodix', node: 'pr-hodix', kind: 'vessel', d: 'M165 104 C172 96 178 88 186 84', color: PRO, width: 5, at: 1, label: 'Hodixka pronefrikoa', sub: 'zuzena · 2 mutur', labelAt: [214, 108], pin: [176, 94] },
      { id: 'hodi', node: 'pr-hodi', kind: 'organ', d: blob(190, 82, 7, 7), color: PRO, at: 3, label: 'Hodi pronefrikoa', sub: 'alboko zabalguneak batuta', labelAt: [214, 64], pin: [190, 82] },
    ],
  },

  // ── 4. glomeruluak (irudia-4.jpg) ──
  {
    stage: 'glomeruluak',
    title: 'Glomeruluak eta korpuskulua',
    view: TRANS,
    tree: ['pr-pro'],
    parts: [
      { id: 'wall', kind: 'organ', d: 'M102 62 C110 38 190 38 198 62 C202 102 190 148 150 158 C110 148 98 102 102 62 Z', color: WALL },
      { id: 'nt', kind: 'organ', d: blob(150, 52, 8, 10), color: WALL },
      { id: 'zel', kind: 'organ', d: 'M116 108 C126 98 144 104 142 126 C138 142 118 140 114 124 Z M184 108 C174 98 156 104 158 126 C162 142 182 140 186 124 Z', color: WALL, label: 'Zeloma', labelAt: [86, 138], pin: [124, 126] },
      { id: 'ao', kind: 'organ', d: `${blob(141, 80, 6, 6)} ${blob(159, 80, 6, 6)}`, color: RED, at: 0, label: 'Aorta dortsala', labelAt: [86, 56], pin: [141, 80] },
      { id: 'ext', node: 'pr-glom', kind: 'vessel', d: 'M138 85 C132 94 128 104 126 112', color: RED, width: 3.5, at: 1, label: 'Kanpoko glomerulua', sub: 'zelomara zuzenean', labelAt: [86, 98], pin: [129, 104] },
      { id: 'ext-ball', node: 'pr-glom', kind: 'organ', d: blob(125, 114, 6, 5), color: RED, at: 1 },
      { id: 'int-stem', node: 'pr-glom', kind: 'vessel', d: 'M164 82 L175 86', color: RED, width: 3, at: 1 },
      { id: 'int', node: 'pr-glom', kind: 'organ', d: blob(178, 88, 6, 6), color: RED, at: 1, label: 'Barneko glomerulua', sub: 'hodixkarantz', labelAt: [214, 64], pin: [178, 88] },
      { id: 'tub', node: 'pr-hodix', kind: 'vessel', d: 'M179 79 C187 82 188 94 180 97 M186 88 L194 88', color: PRO, width: 4, at: 2, label: 'Hodixka (txanoa)', sub: 'fusiorik gabe', labelAt: [214, 106], pin: [188, 88] },
      { id: 'corp', node: 'pr-glom', kind: 'organ', d: blob(181, 88, 10, 10), color: PRO, at: 3, label: 'Korpuskulua', sub: 'ia ez funtzionala', labelAt: [214, 144], pin: [184, 94] },
    ],
  },

  // ── 5. mesonefrosa (irudia-6.jpg) ──
  {
    stage: 'mesonefrosa',
    title: 'Mesonefrosa eta gandor urogenitala',
    view: FRONT,
    tree: ['ms-meso', 'wf-hodi'],
    rules: [{ at: 2, text: 'Kordoi nefrogenoan 2 osagai: gernukoa + genitala → gandor urogenitala' }],
    parts: [
      { id: 'wall', kind: 'organ', d: 'M118 24 C104 52 104 142 126 170 L174 170 C196 142 196 52 182 24 Z', color: WALL },
      { id: 'pro-g', node: 'pr-pro', kind: 'organ', d: 'M130 34 h10 v5 h-10 Z M130 42 h10 v5 h-10 Z M160 34 h10 v5 h-10 Z M160 42 h10 v5 h-10 Z', color: PRO, at: 0, goneAt: 1, labelUntil: 0, label: 'Pronefrosa', sub: 'endekatzen', labelAt: [86, 40], pin: [134, 40] },
      { id: 'kord', node: 'ms-meso', kind: 'organ', d: 'M122 56 C116 86 118 124 130 144 L144 140 C138 118 138 86 142 56 Z M178 56 C184 86 182 124 170 144 L156 140 C162 118 162 86 158 56 Z', color: MESO, at: 1, goneAt: 3, labelUntil: 2, label: 'Kordoi nefrogenoak', sub: 'toraxetik sakrora', labelAt: [86, 92], pin: [128, 92] },
      { id: 'gernu', node: 'ms-gandor', kind: 'organ', d: 'M118 60 C114 86 116 122 126 140 L134 138 C128 118 128 86 130 60 Z M182 60 C186 86 184 122 174 140 L166 138 C172 118 172 86 170 60 Z', color: MESO, at: 3, label: 'Gernu gandorra', sub: 'alboko aldean', labelAt: [86, 86], pin: [122, 92] },
      { id: 'gon', node: 'ms-gandor', kind: 'organ', d: 'M136 72 C134 94 134 118 140 132 L146 130 C144 114 144 92 144 72 Z M164 72 C166 94 166 118 160 132 L154 130 C156 114 156 92 156 72 Z', color: GON, at: 3, label: 'Gonada gandorrak', sub: 'erdialdean', labelAt: [214, 126], pin: [160, 108] },
      { id: 'wf', node: 'wf-hodi', kind: 'vessel', d: 'M121 56 L124 146 L144 158 M179 56 L176 146 L156 158', color: WOLFF, width: 3.5, at: 1, label: 'Hodi mesonefrikoa', sub: 'Wolff hodia', labelAt: [214, 72], pin: [178, 80] },
      { id: 'mull', kind: 'thin', d: 'M115 62 L119 144 M185 62 L181 144', color: '#64748b', width: 2.5, at: 4, label: 'Hodi para- mesonefrikoa', sub: 'Müller hodia', labelAt: [86, 134], pin: [118, 128] },
      { id: 'klo', node: 'en-kloaka', kind: 'organ', d: blob(150, 162, 10, 7), color: ENDO, at: 1 },
    ],
  },

  // ── 6. mesonefros-hodixkak (irudia-5.jpg + irudia-7.jpg) ──
  {
    stage: 'mesonefros-hodixkak',
    title: 'Hodixka mesonefrikoak eta Bowman kapsula',
    view: TRANS,
    tree: ['ms-meso', 'wf-hodi'],
    rules: [{ at: 4, text: 'Glomerulua + Bowman kapsula = korpuskulua · mesonefrosa ez da funtzionala' }],
    parts: [
      { id: 'wall', kind: 'organ', d: 'M100 58 C112 36 188 36 200 58 C202 106 188 148 150 156 C112 148 98 106 100 58 Z', color: WALL },
      { id: 'ao', kind: 'organ', d: blob(132, 72, 8, 8), color: RED, at: 0, label: 'Aorta dortsala', labelAt: [86, 58], pin: [132, 72] },
      { id: 'zain', kind: 'organ', d: blob(166, 56, 7, 6), color: '#3b82f6', at: 0, label: 'Atzeko z. kardinala', labelAt: [214, 48], pin: [166, 56] },
      { id: 'gon', node: 'ms-gandor', kind: 'organ', d: blob(134, 126, 11, 13), color: GON, at: 0, label: 'Gonada gandorra', labelAt: [86, 136], pin: [134, 126] },
      { id: 'wf', node: 'wf-hodi', kind: 'organ', d: blob(184, 86, 8, 8), color: WOLFF, at: 0, label: 'Hodi mesonefrikoa', sub: 'Wolff (alboan)', labelAt: [214, 86], pin: [184, 86] },
      { id: 'xix', node: 'ms-hodix', kind: 'organ', d: blob(162, 96, 8, 7), color: MESO, at: 0, goneAt: 1, labelUntil: 0, label: 'Xixku mesonefrikoa', labelAt: [214, 124], pin: [162, 96] },
      { id: 'tub', node: 'ms-hodix', kind: 'vessel', d: 'M152 94 C156 76 168 78 166 96 C164 114 176 112 181 92', color: MESO, width: 4.5, at: 1, label: 'Hodixka mesonefrikoa', sub: '«S» forma · bihurritua', labelAt: [214, 130], pin: [168, 108] },
      { id: 'glom', node: 'ms-hodix', kind: 'vessel', d: 'M138 78 L149 92', color: RED, width: 3, at: 2 },
      { id: 'glom-b', node: 'ms-hodix', kind: 'organ', d: blob(150, 94, 6, 6), color: RED, at: 2, label: 'Glomerulua', sub: 'aferente / eferentea', labelAt: [86, 98], pin: [148, 94] },
      { id: 'bow', node: 'ms-hodix', kind: 'vessel', d: 'M148 84 C159 85 160 103 148 104', color: MESO, width: 4, at: 2, label: 'Bowman kapsula', sub: 'korpuskulua', labelAt: [150, 174], pin: [154, 102] },
    ],
  },

  // ── 7. metanefrosa (irudia-8.jpg) ──
  {
    stage: 'metanefrosa',
    title: 'Metanefrosa: ureter kimua eta blastema',
    view: SIDE,
    tree: ['km-kimua', 'bl-blast'],
    parts: [
      { id: 'wall', kind: 'organ', d: 'M108 32 C164 26 198 62 192 126 C188 158 164 174 134 170 C114 166 104 136 108 32 Z', color: WALL },
      { id: 'klo', node: 'en-kloaka', kind: 'organ', d: 'M118 96 C126 114 132 138 128 160 L144 160 C148 138 144 114 138 96 Z', color: ENDO, at: 0, label: 'Kloaka', labelAt: [86, 144], pin: [132, 142] },
      { id: 'wf', node: 'wf-hodi', kind: 'vessel', d: 'M152 34 C156 68 154 110 144 136 L136 144', color: WOLFF, width: 4.5, at: 0, label: 'Hodi mesonefrikoa', sub: 'mutur kaudala', labelAt: [86, 64], pin: [152, 68] },
      { id: 'kimu', node: 'km-kimua', kind: 'vessel', d: 'M148 128 C156 118 164 108 170 98', color: KIMU, width: 5, at: 1, label: 'Ureter kimua', sub: 'sistema biltzailea', labelAt: [214, 126], pin: [160, 114] },
      { id: 'kimu-tip', node: 'km-kimua', kind: 'organ', d: blob(171, 96, 6, 5), color: KIMU, at: 1 },
      { id: 'blast', node: 'bl-blast', kind: 'organ', d: blob(176, 86, 15, 19), color: BLAST, at: 2, label: 'Blastema metanefrikoa', sub: 'sistema iraizlea (sakroa)', labelAt: [214, 72], pin: [178, 84] },
      { id: 'ind', kind: 'flow', d: 'M156 122 L170 96', color: KIMU, width: 2.2, at: 3 },
    ],
  },

  // ── 8. sistema-biltzailea (irudia-9.jpg) ──
  {
    stage: 'sistema-biltzailea',
    title: 'Sistema biltzailea: ureter kimuaren adarkadura',
    view: CORONAL,
    tree: ['km-kimua'],
    parts: [
      { id: 'blast', node: 'bl-blast', kind: 'organ', d: 'M148 36 C114 36 102 68 104 98 C106 132 120 156 152 156 C172 156 178 134 170 116 C164 104 164 88 170 76 C178 58 172 36 148 36 Z', color: BLAST, at: 0, label: 'Blastema metanefrikoa', labelAt: [86, 46], pin: [122, 54] },
      { id: 'ureter', node: 'km-ureter', kind: 'vessel', d: 'M186 160 L186 106 L172 96', color: KIMU, width: 5.5, at: 0, label: 'Ureterra', sub: 'kanpoan', labelAt: [214, 148], pin: [186, 144] },
      { id: 'pelbis', node: 'km-ureter', kind: 'organ', d: 'M172 86 C160 88 156 96 156 96 C156 96 160 104 172 106 Z', color: KIMU, at: 1, label: 'Giltzurrun pelbisa', sub: 'inbutu nagusia', labelAt: [214, 98], pin: [166, 96] },
      { id: 'knag', node: 'km-kaliz', kind: 'vessel', d: 'M160 92 L144 68 M158 96 L140 96 M160 100 L144 124', color: KIMU, width: 4.5, at: 2, label: 'Kaliza nagusiak', sub: '2–3 adar', labelAt: [214, 56], pin: [148, 74] },
      { id: 'ktxik', node: 'km-kaliz', kind: 'vessel', d: 'M144 68 L132 54 M144 68 L130 74 M140 96 L126 88 M140 96 L126 104 M144 124 L130 118 M144 124 L132 138', color: KIMU, width: 3.2, at: 3, label: 'Kaliza txikiak', sub: '7. astea', labelAt: [86, 138], pin: [132, 132] },
      { id: 'biltz', node: 'km-biltz', kind: 'thin', d: 'M132 54 L120 46 M132 54 L124 62 M130 74 L116 70 M126 88 L112 84 M126 104 L112 108 M130 118 L116 122 M132 138 L120 146', color: KIMU, width: 2.2, at: 3, label: 'Hodi biltzaileak', sub: '9–10. astea', labelAt: [86, 92], pin: [116, 86] },
      { id: 'flow', kind: 'flow', d: 'M122 96 L176 96 L186 150', color: ENDO, width: 2.2, at: 4 },
    ],
  },

  // ── 9. nefrona (irudia-10.jpg + irudia-12.jpg) ──
  {
    stage: 'nefrona',
    title: 'Sistema iraizlea: nefronaren eraketa',
    view: FRONT,
    tree: ['bl-blast', 'km-biltz'],
    rules: [{ at: 5, text: 'Nefrona = unitate iraizle funtzionala (blastematik) · 14. astetik gernua' }],
    parts: [
      { id: 'biltz', node: 'km-biltz', kind: 'vessel', d: 'M184 32 L184 162 M184 72 L168 72', color: KIMU, width: 5.5, at: 0, label: 'Hodi biltzailea', sub: 'ureter kimutik', labelAt: [214, 118], pin: [184, 118] },
      { id: 'kaps', node: 'bl-kaps', kind: 'organ', d: 'M158 58 C170 54 176 68 164 76 C158 72 156 64 158 58 Z', color: BLAST, at: 0, goneAt: 1, labelUntil: 0, label: 'Kapsula metanefrikoa', labelAt: [86, 62], pin: [164, 66] },
      { id: 'xix', node: 'bl-kaps', kind: 'organ', d: blob(156, 72, 9, 8), color: BLAST, at: 1, goneAt: 2, labelUntil: 1, label: 'Xixku metanefrikoa', labelAt: [86, 72], pin: [156, 72] },
      { id: 'dist', node: 'bl-nefr', kind: 'vessel', d: 'M168 72 C164 60 154 62 152 76 C150 86 146 92 146 102', color: BLAST, width: 4, at: 2, label: 'Hodi distala', sub: 'hodi biltzailera', labelAt: [214, 58], pin: [160, 64] },
      { id: 'glom', node: 'bl-nefr', kind: 'organ', d: blob(116, 78, 7, 7), color: RED, at: 3, label: 'Glomerulua', sub: 'giltzurrun arterietatik', labelAt: [86, 60], pin: [116, 78] },
      { id: 'bow', node: 'bl-nefr', kind: 'vessel', d: 'M116 68 C128 68 128 88 116 88', color: BLAST, width: 4, at: 3, label: 'Bowman kapsula', sub: 'korpuskulua', labelAt: [86, 102], pin: [124, 84] },
      { id: 'prox', node: 'bl-nefr', kind: 'vessel', d: 'M126 78 C136 62 142 94 134 102', color: BLAST, width: 4, at: 4, label: 'Hodi proximala', sub: 'bihurgunetsua', labelAt: [86, 144], pin: [134, 96] },
      { id: 'henle', node: 'bl-nefr', kind: 'vessel', d: 'M134 102 L136 154 C136 164 146 164 146 154 L146 102', color: BLAST, width: 3.5, at: 4, label: 'Henle lakioa', sub: 'atal zuzena («U»)', labelAt: [214, 154], pin: [145, 148] },
    ],
  },

  // ── 10. giltzurrun-igoera (irudia-11.jpg + irudia-13.jpg) ──
  {
    stage: 'giltzurrun-igoera',
    title: 'Giltzurrunen igoera',
    view: FRONT,
    tree: ['bl-giltz', 'km-ureter'],
    rules: [{ at: 1, text: 'Gernua 12. astetik · nefrogenesia 35. astean amaitzen da' }],
    parts: [
      { id: 'wall', kind: 'organ', d: 'M116 24 C106 60 108 136 128 172 L172 172 C192 136 194 60 184 24 Z', color: WALL },
      { id: 'meso-g', node: 'ms-meso', kind: 'organ', d: `${blob(126, 86, 7, 16)} ${blob(174, 86, 7, 16)}`, color: MESO, at: 0, goneAt: 2, labelUntil: 1, label: 'Mesonefrosa', sub: 'endekatzen', labelAt: [86, 84], pin: [124, 86] },
      { id: 'giltz-behe', node: 'bl-giltz', kind: 'organ', d: `${blob(136, 134, 9, 11)} ${blob(164, 134, 9, 11)}`, color: BLAST, at: 0, thinAt: 2, labelUntil: 1, label: 'Giltzurruna (sakroa)', labelAt: [86, 134], pin: [136, 134] },
      { id: 'giltz-goi', node: 'bl-giltz', kind: 'organ', d: `${blob(128, 72, 10, 14)} ${blob(172, 72, 10, 14)}`, color: BLAST, at: 2, label: 'Giltzurruna (lunbarra)', sub: '12. astean gernua', labelAt: [86, 74], pin: [128, 72] },
      { id: 'adr', node: 'ms-fetu', kind: 'organ', d: 'M120 52 L136 52 L128 42 Z M164 52 L180 52 L172 42 Z', color: EKTO, at: 2, label: 'Giltzurrun- gainekoak', sub: 'tokian geratzen', labelAt: [210, 46], pin: [174, 48] },
      { id: 'gon', node: 'ms-gandor', kind: 'organ', d: `${blob(134, 128, 6, 8)} ${blob(166, 128, 6, 8)}`, color: GON, at: 2, label: 'Gonadak', sub: 'beherantz', labelAt: [214, 128], pin: [166, 128] },
      { id: 'ureter', node: 'km-ureter', kind: 'vessel', d: 'M132 84 C138 110 142 134 146 154 M168 84 C162 110 158 134 154 154', color: KIMU, width: 3.2, at: 3, label: 'Ureterrak', sub: 'luzatzen', labelAt: [214, 92], pin: [164, 104] },
      { id: 'mask', node: 'en-mask', kind: 'organ', d: blob(150, 160, 11, 9), color: ENDO, at: 0, label: 'Gernu maskuria', labelAt: [86, 160], pin: [144, 160] },
      { id: 'up', kind: 'flow', d: 'M128 124 L126 90', color: BLAST, width: 2.2, at: 2 },
      { id: 'dn', kind: 'flow', d: 'M166 94 L166 118', color: GON, width: 2.2, at: 3 },
    ],
  },

  // ── 11. giltzurrun-gaineko-guruinak ──
  {
    stage: 'giltzurrun-gaineko-guruinak',
    title: 'Giltzurrun gaineko guruinak',
    view: TRANS,
    tree: ['ms-fetu', 'ek-muina'],
    parts: [
      { id: 'ao', kind: 'organ', d: blob(150, 62, 10, 9), color: RED, at: 0, label: 'Aorta dortsala', labelAt: [86, 54], pin: [144, 62] },
      { id: 'kid', node: 'bl-giltz', kind: 'organ', d: `${blob(116, 126, 12, 14)} ${blob(184, 126, 12, 14)}`, color: BLAST, at: 0, label: 'Giltzurruna', labelAt: [86, 140], pin: [116, 128] },
      { id: 'fetu', node: 'ms-fetu', kind: 'organ', d: `${blob(126, 98, 16, 14)} ${blob(174, 98, 16, 14)}`, color: MESO, at: 1, thinAt: 4, label: 'Fetu-kortexa', sub: 'mesodermoa (6. astea)', labelAt: [86, 96], pin: [120, 98] },
      { id: 'muin', node: 'ek-muina', kind: 'organ', d: `${blob(128, 98, 7, 7)} ${blob(172, 98, 7, 7)}`, color: EKTO, at: 2, label: 'Muina', sub: 'gandor neuraletik', labelAt: [214, 96], pin: [172, 98] },
      { id: 'mig', kind: 'flow', d: 'M152 46 L168 86', color: EKTO, width: 2.2, at: 2, goneAt: 3 },
      { id: 'def', node: 'ms-fetu', kind: 'vessel', d: 'M110 98 C110 80 142 80 142 98 C142 116 110 116 110 98 Z M158 98 C158 80 190 80 190 98 C190 116 158 116 158 98 Z', color: '#9a3412', width: 3.5, at: 3, label: 'Behin-betiko kortexa', sub: 'kanpoko geruza', labelAt: [214, 138], pin: [186, 108] },
    ],
  },

  // ── 12. sinu-urogenitala (irudia-14.jpg + irudia-15.jpg) ──
  {
    stage: 'sinu-urogenitala',
    title: 'Kloaka eta sinu urogenitala',
    view: SIDE,
    tree: ['en-kloaka'],
    parts: [
      { id: 'wall', kind: 'organ', d: 'M108 32 C164 26 196 58 194 128 C192 162 164 176 130 172 C108 168 102 126 108 32 Z', color: WALL },
      { id: 'klo', node: 'en-kloaka', kind: 'organ', d: 'M122 80 C156 80 174 106 168 156 L126 156 C120 132 116 102 122 80 Z', color: ENDO, at: 0, goneAt: 1, labelUntil: 0, label: 'Kloaka', sub: 'kloaka mintza', labelAt: [86, 114], pin: [134, 114] },
      { id: 'uzki', node: 'en-kloaka', kind: 'organ', d: 'M160 58 C174 86 174 126 164 162 L176 162 C186 124 184 84 172 56 Z', color: '#92400e', at: 1, label: 'Ondestea / uzki hodia', labelAt: [214, 96], pin: [174, 104] },
      { id: 'trenk', node: 'en-kloaka', kind: 'organ', d: 'M152 84 L162 84 L156 156 L146 156 Z', color: WALL, at: 1, label: 'Trenkada urorrektala', labelAt: [214, 56], pin: [155, 92] },
      { id: 'mask', node: 'en-mask', kind: 'organ', d: 'M124 74 C144 74 152 94 148 118 L124 118 C116 102 116 82 124 74 Z', color: ENDO, at: 2, label: 'Gernu maskuria', sub: 'zabalgunea', labelAt: [86, 94], pin: [130, 96] },
      { id: 'pelb', node: 'en-pelb', kind: 'vessel', d: 'M136 118 L136 142', color: ENDO, width: 7, at: 3, label: 'Atal pelbianoa', sub: 'uretra atala', labelAt: [86, 130], pin: [136, 130] },
      { id: 'falo', node: 'en-sinudef', kind: 'organ', d: 'M120 144 C132 140 144 144 146 158 L122 162 C116 156 116 148 120 144 Z', color: ENDO, at: 3, label: 'Falo atala', sub: 'behin-betiko sinua', labelAt: [86, 162], pin: [130, 152] },
      { id: 'peri', node: 'en-kloaka', kind: 'organ', d: blob(153, 160, 7, 6), color: WALL, at: 4, label: 'Perineoa', labelAt: [214, 158], pin: [154, 160] },
      { id: 'alan', node: 'en-urako', kind: 'vessel', d: 'M128 76 C120 62 112 50 106 42', color: ENDO, width: 4.5, at: 6, label: 'Alantoidea → urakoa', sub: 'erdiko zilbor-lotailua', labelAt: [86, 46], pin: [114, 54] },
    ],
  },

  // ── 13. gernu-maskuria (irudia-17.jpg + irudia-18.jpg) ──
  {
    stage: 'gernu-maskuria',
    title: 'Gernu maskuria eta trigonoa',
    view: BACK,
    tree: ['en-mask', 'wf-hodi'],
    rules: [{ at: 4, text: 'Helduan epitelio osoa endodermikoa · trigonoaren aztarna beti geratzen da' }],
    parts: [
      { id: 'mask', node: 'en-mask', kind: 'organ', d: 'M150 48 C184 56 190 106 174 134 L162 152 L138 152 L126 134 C110 106 116 56 150 48 Z', color: ENDO, at: 0, label: 'Gernu maskuria', sub: 'atzeko horma', labelAt: [86, 86], pin: [122, 92] },
      { id: 'urako', node: 'en-urako', kind: 'vessel', d: 'M150 48 L150 28', color: ENDO, width: 4, at: 5, label: 'Urakoa', sub: 'erdiko zilbor-lotailua', labelAt: [86, 42], pin: [150, 36] },
      { id: 'ureter', node: 'km-ureter', kind: 'vessel', d: 'M116 42 C122 64 130 82 134 94 M184 42 C178 64 170 82 166 94', color: KIMU, width: 4.5, at: 1, label: 'Ureterrak', sub: 'gorago fusionatuta', labelAt: [214, 62], pin: [176, 66] },
      { id: 'wf', node: 'wf-hodi', kind: 'vessel', d: 'M122 140 C134 140 142 142 146 144 M178 140 C166 140 158 142 154 144', color: WOLFF, width: 3.5, at: 1, label: 'Hodi mesonefrikoak', sub: 'beherantz', labelAt: [214, 146], pin: [168, 142] },
      { id: 'trig', node: 'wf-trig', kind: 'organ', d: 'M134 94 L166 94 L150 144 Z', color: WOLFF, at: 3, label: 'Trigonoa', sub: 'mesodermikoa (aztarna)', labelAt: [214, 108], pin: [154, 110] },
      { id: 'fup', kind: 'flow', d: 'M128 112 L128 84', color: KIMU, width: 2.2, at: 1, goneAt: 3 },
      { id: 'fdn', kind: 'flow', d: 'M172 112 L172 136', color: WOLFF, width: 2.2, at: 1, goneAt: 3 },
    ],
  },

  // ── 14. uretra (irudia-19.jpg) ──
  {
    stage: 'uretra',
    title: 'Uretra: emakumea eta gizona',
    view: SIDE,
    tree: ['en-pelb', 'en-sinudef'],
    parts: [
      { id: 'div', kind: 'thin', d: 'M106 96 L194 96', color: WALL, width: 1.5, at: 0 },
      // Female (top half)
      { id: 'f-mask', node: 'en-mask', kind: 'organ', d: blob(138, 48, 14, 13), color: ENDO, at: 0 },
      { id: 'f-ure', node: 'en-pelb', kind: 'vessel', d: 'M138 61 L138 78', color: ENDO, width: 5.5, at: 1, label: '♀ Uretra laburra', sub: '~4 cm · guruinak', labelAt: [86, 62], pin: [138, 70] },
      { id: 'f-bag', kind: 'vessel', d: 'M164 42 L156 80', color: '#92400e', width: 5, at: 1, label: '♀ Bagina', labelAt: [214, 52], pin: [162, 56] },
      { id: 'f-best', node: 'en-sinudef', kind: 'organ', d: 'M130 80 L164 80 L158 90 L134 90 Z', color: ENDO, at: 2, label: '♀ Bagina bestibulua', sub: 'kanpoko zuloa', labelAt: [214, 82], pin: [150, 84] },
      // Male (bottom half)
      { id: 'm-mask', node: 'en-mask', kind: 'organ', d: blob(156, 114, 14, 12), color: ENDO, at: 0 },
      { id: 'm-prost', node: 'en-pelb', kind: 'organ', d: blob(156, 134, 10, 7), color: '#b45309', at: 3, label: '♂ Prostata', sub: '3. hilabete bukaeran', labelAt: [214, 134], pin: [162, 134] },
      { id: 'm-ure', node: 'en-sinudef', kind: 'vessel', d: 'M156 126 L156 150 L124 156', color: ENDO, width: 5, at: 3, label: '♂ Zakil uretra', sub: 'ildo koronarioraino', labelAt: [86, 132], pin: [142, 152] },
      { id: 'm-glan', node: 'ek-kordoi', kind: 'organ', d: blob(114, 158, 10, 9), color: EKTO, at: 4, label: '♂ Glandea', sub: 'ildo koronarioa', labelAt: [86, 166], pin: [114, 158] },
    ],
  },

  // ── 15. zakil-uretra (irudia-20.jpg) ──
  {
    stage: 'zakil-uretra',
    title: 'Hobi nabikularra eta prepuzioa',
    view: GLANS,
    tree: ['ek-kordoi'],
    parts: [
      { id: 'shaft', kind: 'organ', d: 'M192 64 L144 64 C132 58 112 66 108 96 C112 126 132 134 144 128 L192 128 Z', color: WALL, at: 0 },
      { id: 'ildo', node: 'ek-kordoi', kind: 'thin', d: 'M144 62 L144 74 M144 118 L144 130', color: WALL, width: 2.5, at: 0, label: 'Ildo koronarioa', labelAt: [214, 56], pin: [144, 68] },
      { id: 'ure', node: 'en-sinudef', kind: 'vessel', d: 'M192 96 L144 96', color: ENDO, width: 8, at: 0, label: 'Zakil uretra', sub: 'endodermikoa', labelAt: [214, 102], pin: [172, 96] },
      { id: 'kord', node: 'ek-kordoi', kind: 'vessel', d: 'M108 96 L142 96', color: EKTO, width: 6, at: 1, goneAt: 2, labelUntil: 1, label: 'Kordoi ektodermikoa', sub: 'muturretik barnerantz', labelAt: [86, 96], pin: [122, 96] },
      { id: 'hobi', node: 'ek-hobia', kind: 'organ', d: 'M108 92 L120 92 C126 86 136 86 144 92 L144 100 C136 106 126 106 120 100 L108 100 Z', color: EKTO, at: 2, label: 'Hobi nabikularra', sub: 'kanpoko uretra-zuloa', labelAt: [86, 98], pin: [126, 96] },
      { id: 'prep', node: 'ek-prep', kind: 'vessel', d: 'M146 66 C126 56 106 66 102 82 M146 126 C126 136 106 126 102 110', color: EKTO, width: 4, at: 4, label: 'Prepuzioa', sub: 'alboko trenkadak irekita', labelAt: [86, 52], pin: [120, 62] },
    ],
  },
];

export const PLATES_15: StagePlate[] = RAW.map(studyPlate).map((pl) => ({ ...pl, parts: spreadLabels(pl.parts) }));
