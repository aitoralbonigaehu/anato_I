import type { PlateView, StagePlate } from '@/content/sim-scheme';
import { blob, spreadLabels, studyPlate } from './plate-kit';

/**
 * Schematic plates for Topic 16 (gonads, genital ducts, descent & external genitalia).
 * Each plate mirrors the composition of its matching figure in public/apunteak/16/.
 * Colours match GROUPS_16 in scheme16-nodes.ts.
 */
const HOZI = '#ca8a04';
const GONAD = '#0d9488';
const WOLFF = '#7c3aed';
const MULLER = '#ea580c';
const ENDO = '#b45309';
const GUB = '#64748b';
const KANPO = '#db2777';
const WALL = '#9a8c7a';
const PERI = '#f472b6';

const FRONT: PlateView = { name: 'Aurretik', left: 'eskuina', right: 'ezkerra', top: 'goian' };
const BACK: PlateView = { name: 'Atzetik', left: 'ezkerra', right: 'eskuina', top: 'goian' };
const SIDE: PlateView = { name: 'Albotik', left: 'aurrea', right: 'atzea', top: 'goian' };
const TRANS: PlateView = { name: 'Zeharkako ebaketa', left: 'eskuina', right: 'ezkerra', top: 'bizkarra goian' };
const PERINEO: PlateView = { name: 'Behetik', left: 'eskuina', right: 'ezkerra', top: 'aurrea goian' };

const RAW: StagePlate[] = [
  // ── 1. sarrera (irudia-15.jpg) ──
  {
    stage: 'sarrera',
    title: 'Gonadak eta bi hodi urogenitalak',
    view: FRONT,
    tree: ['gn-gandor', 'wf-hodi', 'ml-hodi'],
    parts: [
      { id: 'meso', kind: 'organ', d: 'M118 38 C112 72 114 112 126 132 L138 128 C132 104 132 72 134 38 Z M182 38 C188 72 186 112 174 132 L162 128 C168 104 168 72 166 38 Z', color: WALL },
      { id: 'gon', node: 'gn-gandor', kind: 'organ', d: `${blob(136, 76, 9, 18)} ${blob(164, 76, 9, 18)}`, color: GONAD, at: 0, label: 'Gandor gonadala', sub: 'mesonefrosaren aurrean', labelAt: [90, 62], pin: [134, 72] },
      { id: 'wf', node: 'wf-hodi', kind: 'vessel', d: 'M122 44 L126 134 L144 152 M178 44 L174 134 L156 152', color: WOLFF, width: 3.5, at: 1, label: 'Hodi mesonefrikoa', labelAt: [90, 118], pin: [125, 114] },
      { id: 'ml', node: 'ml-hodi', kind: 'vessel', d: 'M114 42 C110 88 118 122 146 138 L146 154 M186 42 C190 88 182 122 154 138 L154 154', color: MULLER, width: 3.5, at: 1, label: 'Hodi para- mesonefrikoa', labelAt: [210, 82], pin: [185, 86] },
      { id: 'sinu', kind: 'organ', d: blob(150, 160, 14, 10), color: ENDO, at: 1, label: 'Sinu urogenitala', labelAt: [210, 158], pin: [160, 160] },
      { id: 'jaisk', kind: 'flow', d: 'M136 96 L136 134 M164 96 L164 134', color: GUB, width: 2.2, at: 2 },
    ],
  },

  // ── 2. hozi-zelulak (irudia-1.jpg) ──
  {
    stage: 'hozi-zelulak',
    title: 'Hasierako hozi zelulen bidaia',
    view: SIDE,
    tree: ['hz-hozi'],
    parts: [
      { id: 'zaku', kind: 'organ', d: blob(124, 134, 24, 24), color: HOZI, at: 0, label: 'Bitelo zakua', sub: 'endodermoa (3. astea)', labelAt: [90, 148], pin: [112, 142] },
      { id: 'alan', kind: 'vessel', d: 'M146 122 C160 118 172 114 182 108', color: ENDO, width: 4.5, at: 0, label: 'Alantoidea', sub: 'gida', labelAt: [210, 118], pin: [168, 114] },
      { id: 'heste', kind: 'vessel', d: 'M146 118 C154 96 160 76 166 56', color: ENDO, width: 6, at: 2, label: 'Atzeko hestea', sub: 'eta mesenterioa', labelAt: [210, 74], pin: [160, 84] },
      { id: 'gon', node: 'gn-gandor', kind: 'organ', d: blob(168, 48, 12, 10), color: GONAD, at: 2, label: 'Gandor genitala', sub: '6. asterako', labelAt: [90, 48], pin: [162, 48] },
      { id: 'hozi', node: 'hz-hozi', kind: 'organ', d: `${blob(144, 124, 4, 4)} ${blob(152, 106, 3.5, 3.5)} ${blob(158, 86, 3.5, 3.5)} ${blob(164, 64, 3.5, 3.5)}`, color: HOZI, at: 1, label: 'Hasierako hozi zelulak', labelAt: [90, 96], pin: [152, 106] },
      { id: 'bidea', kind: 'flow', d: 'M144 122 C152 102 158 80 166 54', color: HOZI, width: 2.2, at: 2 },
    ],
  },

  // ── 3. desberdindu-gabea (irudia-2.jpg) ──
  {
    stage: 'desberdindu-gabea',
    title: 'Desberdindu gabeko gonada',
    view: TRANS,
    tree: ['gn-gandor'],
    rules: [{ at: 2, text: '7. astetik gonadak desberdintzen · sexua fekundazioan determinatuta' }],
    parts: [
      { id: 'wall', kind: 'organ', d: 'M106 54 C118 40 182 40 194 54 L194 114 C178 106 166 110 156 126 C146 110 132 106 106 114 Z', color: WALL },
      { id: 'epi', node: 'gn-gandor', kind: 'vessel', d: 'M126 106 C132 138 168 138 174 106', color: GONAD, width: 5, at: 0, label: 'Epitelio loditua', labelAt: [90, 140], pin: [134, 126] },
      { id: 'kord', node: 'gn-gandor', kind: 'vessel', d: 'M136 124 L138 102 M146 128 L146 100 M156 128 L156 100 M164 124 L162 102', color: GONAD, width: 3.5, at: 0, label: 'Hasierako sexu kordoiak', sub: 'sexu bietan berdin', labelAt: [210, 134], pin: [162, 114] },
      { id: 'hozi', node: 'hz-hozi', kind: 'organ', d: `${blob(142, 112, 3.5, 3.5)} ${blob(152, 116, 3.5, 3.5)} ${blob(160, 110, 3.5, 3.5)}`, color: HOZI, at: 0, label: 'Hozi zelulak', sub: '6.–7. asteak (XX/XY)', labelAt: [90, 96], pin: [142, 112] },
      { id: 'wf', node: 'wf-hodi', kind: 'organ', d: blob(180, 74, 7, 7), color: WOLFF, at: 1, label: 'Hodi mesonefrikoa', labelAt: [210, 58], pin: [180, 74] },
      { id: 'ml', node: 'ml-hodi', kind: 'organ', d: blob(184, 96, 6, 6), color: MULLER, at: 1, label: 'Hodi para- mesonefrikoa', labelAt: [210, 96], pin: [184, 96] },
    ],
  },

  // ── 4. muller-hodia (irudia-15.jpg) ──
  {
    stage: 'muller-hodia',
    title: 'Hodi paramesonefrikoa (Müller)',
    view: FRONT,
    tree: ['ml-hodi', 'wf-hodi'],
    parts: [
      { id: 'meso', kind: 'organ', d: 'M122 44 C118 76 120 108 130 124 L140 120 C134 100 134 74 136 44 Z M178 44 C182 76 180 108 170 124 L160 120 C166 100 166 74 164 44 Z', color: WALL, thinAt: 1 },
      { id: 'gon', node: 'gn-gandor', kind: 'organ', d: `${blob(138, 76, 8, 15)} ${blob(162, 76, 8, 15)}`, color: GONAD, at: 0 },
      { id: 'wf', node: 'wf-hodi', kind: 'vessel', d: 'M124 44 L128 134 L142 152 M176 44 L172 134 L158 152', color: WOLFF, width: 3.5, at: 0, label: 'Hodi mesonefrikoa', labelAt: [90, 96], pin: [126, 98] },
      { id: 'ml', node: 'ml-hodi', kind: 'vessel', d: 'M116 44 C112 88 122 120 147 138 L147 152 M184 44 C188 88 178 120 153 138 L153 152', color: MULLER, width: 4, at: 0, label: 'Hodi para- mesonefrikoa', sub: 'gainetik pasatzen', labelAt: [210, 94], pin: [182, 94] },
      { id: 'ireki', node: 'ml-hodi', kind: 'organ', d: `${blob(116, 40, 6, 4)} ${blob(184, 40, 6, 4)}`, color: MULLER, at: 2, label: 'Zelomara irekita', sub: '→ Falopioren tronpak', labelAt: [210, 44], pin: [184, 40] },
      { id: 'tub', node: 'ml-hodi', kind: 'organ', d: blob(150, 154, 11, 8), color: ENDO, at: 3, label: 'Tuberkulu para- mesonefrikoa', sub: 'fusionatu gabe (trenkada)', labelAt: [90, 154], pin: [144, 154] },
    ],
  },

  // ── 5. barrabila (irudia-3.jpg) ──
  {
    stage: 'barrabila',
    title: 'Barrabila: kordoiak, Sertoli eta Leydig',
    view: TRANS,
    tree: ['gn-barr', 'ml-azt'],
    rules: [{ at: 3, text: 'Sertoli zelulak (4. hil.): euspena + espermatozoideen ekoizpenaren erregulazioa' }],
    parts: [
      { id: 'alb', node: 'gn-barr', kind: 'organ', d: 'M136 52 C178 44 196 76 192 110 C188 144 156 156 136 140 C128 122 128 74 136 52 Z', color: GONAD, at: 1, label: 'Tunika albuginea', sub: 'epitelio loditua', labelAt: [210, 52], pin: [176, 60] },
      { id: 'kord', node: 'gn-semi', kind: 'vessel', d: 'M144 72 C176 62 182 80 144 86 M144 96 C182 90 184 110 144 112 M144 122 C178 122 174 138 144 132', color: '#0f766e', width: 4, at: 0, label: 'Barrabil kordoiak', sub: 'pubertaroan seminiferoak', labelAt: [210, 102], pin: [174, 102] },
      { id: 'rete', node: 'gn-barr', kind: 'vessel', d: 'M134 74 L144 74 M134 96 L144 96 M134 122 L144 122 M138 72 L138 126', color: '#14b8a6', width: 3, at: 2, label: 'Barrabil sarea', sub: 'rete testis', labelAt: [90, 54], pin: [138, 74] },
      { id: 'leydig', node: 'gn-semi', kind: 'organ', d: `${blob(164, 88, 3.5, 3.5)} ${blob(166, 116, 3.5, 3.5)}`, color: '#f97316', at: 4, label: 'Leydig (8. ast.) · Sertoli (4. hil.)', sub: 'testosterona · AMH', labelAt: [210, 150], pin: [166, 116] },
      { id: 'wf', node: 'wf-hodi', kind: 'vessel', d: 'M116 44 L118 156 M118 76 L134 76 M118 96 L134 96 M118 120 L134 120', color: WOLFF, width: 3.5, at: 2, label: 'Hodi mesonefrikoa', labelAt: [90, 106], pin: [118, 106] },
      { id: 'ml', node: 'ml-azt', kind: 'vessel', d: 'M110 44 C108 90 112 132 126 156', color: MULLER, width: 3, at: 0, goneAt: 5, label: 'Hodi para- mesonefrikoa', sub: 'AMH → 2 aztarna', labelAt: [90, 152], pin: [118, 144] },
    ],
  },

  // ── 6. hiloa (irudia-4.jpg) ──
  {
    stage: 'hiloa',
    title: 'Barrabilaren hiloa eta sistema heldua',
    view: SIDE,
    tree: ['gn-barr', 'wf-epid'],
    parts: [
      { id: 'mask', kind: 'organ', d: blob(144, 62, 20, 18), color: ENDO, at: 0, label: 'Gernu maskuria', labelAt: [90, 54], pin: [132, 58] },
      { id: 'prost', kind: 'organ', d: blob(148, 92, 12, 10), color: '#b45309', at: 1, label: 'Prostata', labelAt: [210, 92], pin: [158, 92] },
      { id: 'xix', node: 'wf-epid', kind: 'organ', d: blob(168, 76, 8, 5), color: WOLFF, at: 1, label: 'Semen xixkua', labelAt: [210, 62], pin: [168, 76] },
      { id: 'def', node: 'wf-epid', kind: 'vessel', d: 'M132 142 C122 106 130 46 164 62 L152 92', color: WOLFF, width: 3.5, at: 1, label: 'Hodi deferentea', labelAt: [90, 96], pin: [124, 96] },
      { id: 'ure', kind: 'vessel', d: 'M148 80 L148 110 L114 118 L110 144', color: ENDO, width: 4, at: 1, label: 'Uretra', labelAt: [90, 128], pin: [118, 118] },
      { id: 'barr', node: 'gn-barr', kind: 'organ', d: blob(138, 150, 10, 13), color: GONAD, at: 0, label: 'Barrabila (hiloa)', sub: 'barrabil trenkada', labelAt: [210, 150], pin: [144, 150] },
    ],
  },

  // ── 7. hodi-genitalak-arrak (irudia-5.jpg) ──
  {
    stage: 'hodi-genitalak-arrak',
    title: 'Hodi genitalak arretan (Wolff)',
    view: FRONT,
    tree: ['wf-hodi'],
    parts: [
      { id: 'barr', node: 'gn-barr', kind: 'organ', d: blob(162, 112, 18, 24), color: GONAD, at: 0, label: 'Barrabila eta sarea', labelAt: [210, 108], pin: [168, 112] },
      { id: 'efer', node: 'wf-efer', kind: 'vessel', d: 'M134 100 L150 104 M134 108 L150 110 M134 116 L150 116', color: WOLFF, width: 3, at: 1, label: 'Hodixka eferenteak', sub: 'epigenitaletatik', labelAt: [90, 96], pin: [140, 104] },
      { id: 'para', node: 'wf-parad', kind: 'organ', d: blob(144, 146, 5, 4), color: '#a78bfa', at: 2, label: 'Paradidimoa', sub: 'paragenitalen aztarna', labelAt: [210, 154], pin: [146, 146] },
      { id: 'epid', node: 'wf-epid', kind: 'vessel', d: 'M134 98 C126 116 142 126 132 142 C126 154 134 162 126 154', color: WOLFF, width: 5, at: 3, label: 'Epididimoa', sub: 'oso bihurritua', labelAt: [90, 146], pin: [132, 138] },
      { id: 'def', node: 'wf-epid', kind: 'vessel', d: 'M124 152 L124 44 C124 30 144 30 144 48 L144 62', color: WOLFF, width: 4, at: 4, label: 'Hodi deferentea', sub: 'luzea eta zuzena', labelAt: [90, 56], pin: [124, 62] },
      { id: 'xix', node: 'wf-epid', kind: 'organ', d: blob(136, 48, 6, 4), color: '#9b7bf0', at: 5, label: 'Semen xixkua → hodi isurlea', sub: 'uretra prostatikora', labelAt: [210, 52], pin: [144, 52] },
    ],
  },

  // ── 8. semen-bidea (irudia-5.jpg) ──
  {
    stage: 'semen-bidea',
    title: 'Semen bidea eta Müller aztarnak',
    view: FRONT,
    tree: ['wf-epid', 'ml-azt'],
    parts: [
      { id: 'barr', node: 'gn-barr', kind: 'organ', d: blob(162, 118, 17, 22), color: GONAD, at: 0, label: 'Tubulu seminiferoak', sub: '→ barrabil sarea', labelAt: [210, 116], pin: [168, 118] },
      { id: 'bide', node: 'wf-epid', kind: 'vessel', d: 'M152 114 L134 114 L134 154 L124 154 L124 44 C124 30 146 30 146 58', color: WOLFF, width: 4.5, at: 0, label: 'Epididimoa → deferentea', sub: 'iztai hoditik pelbisera', labelAt: [90, 96], pin: [124, 96] },
      { id: 'flow', kind: 'flow', d: 'M124 140 L124 48', color: WOLFF, width: 2.2, at: 0 },
      { id: 'xix', node: 'wf-epid', kind: 'organ', d: blob(138, 52, 6, 4), color: '#9b7bf0', at: 3, label: 'Semen xixkua + hodi isurlea', sub: '→ uretra prostatikoa', labelAt: [90, 48], pin: [138, 52] },
      { id: 'apen', node: 'ml-azt', kind: 'organ', d: blob(152, 92, 5, 4), color: MULLER, at: 1, label: 'Barrabil apendizea', sub: 'Müller aztarna', labelAt: [210, 82], pin: [152, 92] },
      { id: 'utr', node: 'ml-azt', kind: 'organ', d: blob(156, 56, 5, 6), color: MULLER, at: 1, label: 'Prostataren utrikulua', sub: 'zaku itsua (Müller)', labelAt: [210, 48], pin: [156, 56] },
    ],
  },

  // ── 9. obarioa (irudia-6.jpg) ──
  {
    stage: 'obarioa',
    title: 'Emeen desberdintzapena: obarioa',
    view: TRANS,
    tree: ['gn-obar'],
    parts: [
      { id: 'epi', node: 'gn-obar', kind: 'organ', d: 'M136 52 C178 44 196 76 192 110 C188 144 156 156 136 140 C128 122 128 74 136 52 Z', color: GONAD, at: 0, label: 'Azaleko epitelioa', sub: 'kortexa loditua', labelAt: [210, 52], pin: [176, 60] },
      { id: 'muin', node: 'gn-obar', kind: 'thin', d: 'M140 82 L160 88 M140 100 L162 100 M140 118 L160 112', color: WALL, width: 2.5, at: 0, goneAt: 1, label: 'Hasierako kordoiak', sub: 'muinean endekatzen', labelAt: [90, 54], pin: [150, 88] },
      { id: 'kort', node: 'gn-obar', kind: 'organ', d: `${blob(174, 72, 5, 5)} ${blob(182, 90, 5, 5)} ${blob(182, 110, 5, 5)} ${blob(174, 128, 5, 5)}`, color: '#14b8a6', at: 2, label: 'Folikulu zelulak', sub: '2. kortex kordoiak (4. hil.)', labelAt: [210, 138], pin: [174, 128] },
      { id: 'oboz', node: 'gn-oboz', kind: 'organ', d: `${blob(174, 72, 2.5, 2.5)} ${blob(182, 90, 2.5, 2.5)} ${blob(182, 110, 2.5, 2.5)} ${blob(174, 128, 2.5, 2.5)}`, color: HOZI, at: 3, label: 'Obozito primarioak', sub: 'oogoniak (5. hil.)', labelAt: [210, 96], pin: [182, 90] },
      { id: 'wf', node: 'wf-epoo', kind: 'vessel', d: 'M116 44 L118 156', color: WOLFF, width: 3, at: 0, goneAt: 1, label: 'Hodi mesonefrikoa', sub: 'endekatzen', labelAt: [90, 146], pin: [118, 138] },
      { id: 'ml', node: 'ml-hodi', kind: 'vessel', d: 'M110 44 C108 90 114 132 128 156', color: MULLER, width: 4, at: 0, label: 'Hodi para- mesonefrikoa', labelAt: [90, 102], pin: [110, 96] },
    ],
  },

  // ── 10. hodi-genitalak-emeak (irudia-7.jpg) ──
  {
    stage: 'hodi-genitalak-emeak',
    title: 'Hodi genitalak emeetan',
    view: FRONT,
    tree: ['ml-tronp', 'ml-utero', 'wf-epoo'],
    rules: [{ at: 1, text: 'Testosteronarik ez + estrogenoak → Müller mantendu, Wolff endekatu' }],
    parts: [
      { id: 'utero', node: 'ml-utero', kind: 'organ', d: 'M134 86 L166 86 L158 134 L142 134 Z', color: MULLER, at: 2, label: 'Uteroa (gorputza, lepoa)', sub: 'endometrioa (Müller)', labelAt: [210, 114], pin: [160, 106] },
      { id: 'tronp', node: 'ml-tronp', kind: 'vessel', d: 'M136 88 C122 86 112 76 108 60 M164 88 C178 86 188 76 192 60', color: MULLER, width: 5, at: 3, label: 'Falopioren tronpak', sub: 'goian irekita', labelAt: [210, 62], pin: [186, 72] },
      { id: 'obar', node: 'gn-obar', kind: 'organ', d: `${blob(120, 64, 9, 6)} ${blob(180, 64, 9, 6)}`, color: GONAD, at: 0, label: 'Obarioa', labelAt: [90, 52], pin: [120, 64] },
      { id: 'epoo', node: 'wf-epoo', kind: 'organ', d: `${blob(116, 78, 5, 3)} ${blob(126, 82, 3, 2.5)}`, color: WOLFF, at: 4, label: 'Epooforoa · paraooforoa', sub: 'Wolff aztarnak', labelAt: [90, 94], pin: [118, 78] },
      { id: 'lot', node: 'gb-eme', kind: 'thin', d: 'M112 58 L108 42 M128 68 L138 86 M136 96 L122 126', color: GUB, width: 2.5, at: 5, label: '3 lotailuak', sub: 'euspena · utero-ob. · biribila', labelAt: [90, 138], pin: [126, 118] },
      { id: 'bag', node: 'en-bag', kind: 'organ', d: 'M143 136 L157 136 L155 160 L145 160 Z', color: ENDO, at: 2, label: 'Erraboil sinubaginala', labelAt: [210, 152], pin: [154, 148] },
    ],
  },

  // ── 11. bagina (irudia-9.jpg) ──
  {
    stage: 'bagina',
    title: 'Bagina eta himena (9.–20. asteak)',
    view: FRONT,
    tree: ['ml-forn', 'en-bulbo'],
    parts: [
      { id: 'utero', node: 'ml-utero', kind: 'organ', d: 'M122 42 C136 52 164 52 178 42 L164 92 L136 92 Z', color: MULLER, at: 0, label: 'Utero hodia', sub: 'gorputza eta lepoa', labelAt: [90, 58], pin: [134, 66] },
      { id: 'forn', node: 'ml-forn', kind: 'organ', d: 'M136 92 L164 92 L162 114 L138 114 Z', color: MULLER, at: 2, label: 'Bagina (goiko herena)', sub: 'mesodermikoa (Müller)', labelAt: [210, 96], pin: [160, 102] },
      { id: 'bulb', node: 'en-bulbo', kind: 'organ', d: 'M138 114 L162 114 L160 156 L140 156 Z', color: ENDO, at: 0, label: 'Bagina (beheko 2/3)', sub: 'endodermikoa (9.–20. ast.)', labelAt: [210, 134], pin: [158, 134] },
      { id: 'himen', node: 'en-bag', kind: 'vessel', d: 'M138 158 L162 158', color: '#dc2626', width: 3.5, at: 3, label: 'Himena', sub: 'aro perinatalean zulatu', labelAt: [90, 158], pin: [142, 158] },
    ],
  },

  // ── 12. lotailu-zabala (irudia-10.jpg + irudia-12.jpg) ──
  {
    stage: 'lotailu-zabala',
    title: 'Lotailu zabala eta zaku-hondoak',
    view: TRANS,
    tree: ['ml-utero'],
    parts: [
      { id: 'pelb', kind: 'organ', d: blob(150, 100, 48, 52), color: WALL, at: 0 },
      { id: 'ond', kind: 'organ', d: blob(150, 74, 11, 10), color: '#92400e', at: 0, label: 'Ondestea', labelAt: [90, 54], pin: [144, 70] },
      { id: 'mask', kind: 'organ', d: blob(150, 138, 13, 9), color: ENDO, at: 2, label: 'Gernu maskuria', labelAt: [90, 152], pin: [142, 138] },
      { id: 'lotz', node: 'ml-utero', kind: 'vessel', d: 'M106 106 L194 106', color: PERI, width: 7, at: 1, label: 'Lotailu zabala', sub: 'mesometrioa', labelAt: [210, 108], pin: [182, 106] },
      { id: 'utero', node: 'ml-utero', kind: 'organ', d: blob(150, 106, 12, 8), color: MULLER, at: 0, label: 'Uteroa', sub: 'bi hodiak elkartuta', labelAt: [90, 104], pin: [142, 106] },
      { id: 'obar', node: 'gn-obar', kind: 'organ', d: `${blob(124, 96, 7, 5)} ${blob(176, 96, 7, 5)}`, color: GONAD, at: 4, label: 'Obarioak', sub: 'atzeko aldean', labelAt: [210, 66], pin: [176, 94] },
      { id: 'zh-er', node: 'ml-utero', kind: 'label', d: '', label: 'Zaku-hondo utero- errektala', sub: 'haurdunaldi ektopikoa', labelAt: [210, 44], pin: [164, 86], at: 2 },
      { id: 'zh-ub', node: 'ml-utero', kind: 'label', d: '', label: 'Zaku-hondo utero- besikala', labelAt: [210, 152], pin: [164, 122], at: 2 },
    ],
  },

  // ── 13. baginaren-jatorria (irudia-11.jpg + irudia-13.jpg) ──
  {
    stage: 'baginaren-jatorria',
    title: 'Baginaren jatorri bikoitza',
    view: FRONT,
    tree: ['en-bulbo', 'ml-forn'],
    parts: [
      { id: 'utero', node: 'ml-utero', kind: 'organ', d: 'M126 36 L174 36 L160 88 L140 88 Z', color: MULLER, at: 0, label: 'Umetokia', sub: 'mesodermikoa', labelAt: [90, 56], pin: [136, 62] },
      { id: 'forn', node: 'ml-forn', kind: 'organ', d: 'M136 88 L164 88 L162 110 L138 110 Z', color: MULLER, at: 3, label: 'Baginaren fornixa', sub: 'mesodermikoa', labelAt: [210, 92], pin: [160, 98] },
      { id: 'bulb', node: 'en-bulbo', kind: 'organ', d: `${blob(144, 120, 8, 9)} ${blob(156, 120, 8, 9)}`, color: ENDO, at: 1, goneAt: 2, labelUntil: 1, label: 'Bulbo sinubaginalak', labelAt: [210, 126], pin: [158, 120] },
      { id: 'plaka', node: 'en-bag', kind: 'organ', d: 'M140 110 L160 110 L158 154 L142 154 Z', color: ENDO, at: 2, label: 'Plaka baginala → bagina', sub: '5. hilabetean lumena', labelAt: [210, 138], pin: [158, 134] },
      { id: 'himen', node: 'en-bag', kind: 'vessel', d: 'M140 156 L160 156', color: '#dc2626', width: 3.5, at: 3, label: 'Himena', sub: 'bi zelula mota', labelAt: [90, 156], pin: [142, 156] },
    ],
  },

  // ── 14. jaisketa (irudia-16.jpg) ──
  {
    stage: 'jaisketa',
    title: 'Gonaden jaisketa: gubernakulua',
    view: FRONT,
    tree: ['gb-gub'],
    parts: [
      { id: 'wall', kind: 'organ', d: 'M116 28 C108 68 110 132 130 166 L170 166 C190 132 192 68 184 28 Z', color: WALL, at: 0 },
      { id: 'giltz', kind: 'organ', d: `${blob(130, 56, 9, 12)} ${blob(170, 56, 9, 12)}`, color: '#db2777', at: 0, label: 'Giltzurrunak (gora)', labelAt: [90, 52], pin: [128, 56] },
      { id: 'gon', node: 'gn-gandor', kind: 'organ', d: `${blob(136, 108, 8, 11)} ${blob(164, 108, 8, 11)}`, color: GONAD, at: 0, label: 'Gonadak (behera)', sub: 'jaisketa pasiboa', labelAt: [210, 102], pin: [168, 108] },
      { id: 'gub', node: 'gb-gub', kind: 'vessel', d: 'M136 119 L140 160 M164 119 L160 160', color: GUB, width: 4, at: 1, label: 'Gubernakulua', sub: 'larruazalean ainguratua', labelAt: [210, 148], pin: [162, 144] },
      { id: 'up', kind: 'flow', d: 'M128 84 L128 64', color: '#db2777', width: 2.2, at: 0 },
      { id: 'dn', kind: 'flow', d: 'M164 82 L164 102', color: GONAD, width: 2.2, at: 2 },
    ],
  },

  // ── 15. jaisketa-arrak (irudia-14.jpg) ──
  {
    stage: 'jaisketa-arrak',
    title: 'Barrabilaren jaisketa eta iztai hodia',
    view: SIDE,
    tree: ['gb-arr'],
    rules: [{ at: 2, text: 'Luzapenak abdomen hormaren geruza guztiak eskrotora darama' }],
    parts: [
      { id: 'abdo', kind: 'organ', d: 'M116 34 L184 34 L184 114 L152 114 L144 162 L124 162 L124 114 L116 114 Z', color: WALL, at: 0 },
      { id: 'pubis', kind: 'organ', d: blob(156, 122, 8, 11), color: '#d6d3d1', at: 0, label: 'Sinfisi pubikoa', labelAt: [210, 118], pin: [158, 122] },
      { id: 'luz', node: 'gb-arr', kind: 'organ', d: 'M134 94 L144 94 L144 156 L130 156 L130 112 Z', color: PERI, at: 1, label: 'Luzapen baginala', sub: 'geruza baginala', labelAt: [90, 124], pin: [134, 126] },
      { id: 'barr', node: 'gn-barr', kind: 'organ', d: blob(138, 146, 8, 10), color: GONAD, at: 0, label: 'Barrabila', sub: 'eskrotoan (jaiotzean)', labelAt: [210, 152], pin: [142, 146] },
      { id: 'gub', node: 'gb-gub', kind: 'vessel', d: 'M138 156 L138 164', color: GUB, width: 4, at: 0, goneAt: 4, label: 'Gubernakulua', sub: 'laburtu → desagertu', labelAt: [90, 162], pin: [138, 160] },
      { id: 'iztai', node: 'gb-arr', kind: 'vessel', d: 'M132 104 L144 104', color: WOLFF, width: 4, at: 4, label: 'Iztai hodia', sub: 'ez guztiz itxia (herniak)', labelAt: [90, 74], pin: [136, 104] },
    ],
  },

  // ── 16. jaisketa-emeak (irudia-8.jpg + irudia-17.jpg) ──
  {
    stage: 'jaisketa-emeak',
    title: 'Obulutegien jaisketa eta lotailuak',
    view: FRONT,
    tree: ['gb-eme'],
    parts: [
      { id: 'utero', node: 'ml-utero', kind: 'organ', d: 'M136 74 L164 74 L158 118 L142 118 Z', color: MULLER, at: 0, label: 'Uteroa', labelAt: [210, 96], pin: [160, 96] },
      { id: 'obar', node: 'gn-obar', kind: 'organ', d: `${blob(116, 62, 9, 7)} ${blob(184, 62, 9, 7)}`, color: GONAD, at: 0, label: 'Obulutegiak', sub: 'pelbisean geratzen', labelAt: [90, 56], pin: [116, 62] },
      { id: 'eusp', node: 'gb-eme', kind: 'vessel', d: 'M114 55 L110 38 M186 55 L190 38', color: GUB, width: 3, at: 1, label: 'Euspen lotailua', labelAt: [210, 44], pin: [188, 44] },
      { id: 'utob', node: 'gb-eme', kind: 'vessel', d: 'M124 66 L138 78 M176 66 L162 78', color: GUB, width: 3.5, at: 1, label: 'Lotailu utero- obarikoa', labelAt: [90, 92], pin: [130, 72] },
      { id: 'birib', node: 'gb-eme', kind: 'vessel', d: 'M138 86 L120 152 M162 86 L180 152', color: '#ca8a04', width: 3.5, at: 1, label: 'Uteroaren lotailu biribila', sub: 'ezpain nagusietara', labelAt: [210, 146], pin: [174, 134] },
      { id: 'iztai', node: 'gb-eme', kind: 'organ', d: `${blob(126, 126, 5, 5)} ${blob(174, 126, 5, 5)}`, color: WOLFF, at: 2, label: 'Iztai hodia', sub: 'guztiz itxita', labelAt: [90, 142], pin: [126, 126] },
    ],
  },

  // ── 17. kanpo-genitalak (irudia-18.jpg) ──
  {
    stage: 'kanpo-genitalak',
    title: 'Kanpo genitalak: desberdindu gabekoa',
    view: PERINEO,
    tree: ['kg-tub', 'kg-tol', 'kg-gor'],
    parts: [
      { id: 'gor', node: 'kg-gor', kind: 'organ', d: 'M116 68 C108 92 112 122 128 134 L132 122 C122 110 122 86 126 68 Z M184 68 C192 92 188 122 172 134 L168 122 C178 110 178 86 174 68 Z', color: '#e9b48f', at: 1, label: 'Tolespen ezpain- eskrotalak', sub: 'goragune genitaletatik', labelAt: [90, 118], pin: [120, 108] },
      { id: 'tol', node: 'kg-tol', kind: 'organ', d: 'M136 62 C130 84 132 114 144 128 L148 126 C140 112 140 84 144 64 Z M164 62 C170 84 168 114 156 128 L152 126 C160 112 160 84 156 64 Z', color: KANPO, at: 1, label: 'Tolespen uro- genitalak', sub: 'kloaka tolespenetatik', labelAt: [210, 82], pin: [162, 88] },
      { id: 'tub', node: 'kg-tub', kind: 'organ', d: blob(150, 52, 12, 13), color: KANPO, at: 0, label: 'Tuberkulu genitala', sub: '4. astea', labelAt: [90, 52], pin: [144, 52] },
      { id: 'ildo', node: 'kg-tol', kind: 'vessel', d: 'M150 68 L150 122', color: '#3a1622', width: 4.5, at: 3, label: 'Ildo urogenitala', sub: '7. aste bukaeran', labelAt: [210, 120], pin: [150, 102] },
      { id: 'peri', kind: 'organ', d: blob(150, 134, 8, 5), color: WALL, at: 2, label: 'Perineoa', labelAt: [90, 148], pin: [146, 134] },
      { id: 'uzki', kind: 'organ', d: blob(150, 152, 9, 8), color: '#92400e', at: 2, label: 'Uzki mintza', labelAt: [210, 154], pin: [154, 152] },
    ],
  },

  // ── 18. kanpo-genitalak-emeak (irudia-19.jpg) ──
  {
    stage: 'kanpo-genitalak-emeak',
    title: 'Kanpo genitalak emeetan',
    view: PERINEO,
    tree: ['kg-klit', 'kg-ezpt', 'kg-ezpn'],
    parts: [
      { id: 'ezpn', node: 'kg-ezpn', kind: 'organ', d: 'M116 58 C106 88 110 126 130 140 L134 128 C120 112 120 82 128 60 Z M184 58 C194 88 190 126 170 140 L166 128 C180 112 180 82 172 60 Z', color: '#e9b48f', at: 2, label: 'Ezpain nagusiak', sub: '← ezpaineskrotalak', labelAt: [90, 126], pin: [118, 112] },
      { id: 'ezpt', node: 'kg-ezpt', kind: 'organ', d: 'M136 62 C130 88 134 118 144 132 L148 128 C140 114 140 84 144 64 Z M164 62 C170 88 166 118 156 132 L152 128 C160 114 160 84 156 64 Z', color: KANPO, at: 1, label: 'Ezpain txikiak', sub: '← tolespen urogenitalak', labelAt: [90, 82], pin: [136, 86] },
      { id: 'klit', node: 'kg-klit', kind: 'organ', d: blob(150, 56, 10, 10), color: KANPO, at: 0, label: 'Klitoriaren glandea', sub: '← tuberkulu genitala', labelAt: [210, 54], pin: [154, 56] },
      { id: 'best', node: 'kg-ezpt', kind: 'vessel', d: 'M150 72 L150 126', color: '#3a1622', width: 5, at: 1, label: 'Bagina bestibulua', sub: 'uretra aurrean · bagina atzean', labelAt: [210, 104], pin: [150, 102] },
      { id: 'uzki', kind: 'organ', d: blob(150, 152, 8, 7), color: '#92400e', at: 0, label: 'Uzkia', labelAt: [210, 154], pin: [154, 152] },
    ],
  },

  // ── 19. kanpo-genitalak-arrak (irudia-20.jpg) ──
  {
    stage: 'kanpo-genitalak-arrak',
    title: 'Kanpo genitalak arretan',
    view: PERINEO,
    tree: ['kg-falo', 'kg-eskr'],
    parts: [
      { id: 'falo', node: 'kg-falo', kind: 'organ', d: 'M138 40 C138 28 162 28 162 40 L160 98 L140 98 Z', color: KANPO, at: 0, label: 'Faloa (zakila)', sub: '← tuberkulu genitala', labelAt: [90, 54], pin: [144, 58] },
      { id: 'glan', node: 'kg-falo', kind: 'organ', d: blob(150, 38, 12, 9), color: '#2563eb', at: 3, label: 'Glandea', sub: 'kordoi ektodermikoa', labelAt: [210, 42], pin: [156, 38] },
      { id: 'eskr', node: 'kg-eskr', kind: 'organ', d: `${blob(132, 114, 18, 22)} ${blob(168, 114, 18, 22)}`, color: '#e9b48f', at: 2, label: 'Eskroto poltsa', sub: '← ezpaineskrotalak', labelAt: [210, 116], pin: [176, 114] },
      { id: 'ure', node: 'kg-falo', kind: 'vessel', d: 'M150 96 L150 48', color: ENDO, width: 4, at: 1, label: 'Zakil uretra · errafea', sub: 'atzetik aurrera itxia (4. hil.)', labelAt: [90, 94], pin: [150, 74] },
      { id: 'err', node: 'kg-eskr', kind: 'thin', d: 'M150 96 L150 138', color: '#78350f', width: 2.5, at: 2, label: 'Eskroto errafea', sub: 'barnetik trenkadatuta', labelAt: [90, 134], pin: [150, 124] },
      { id: 'uzki', kind: 'organ', d: blob(150, 156, 8, 7), color: '#92400e', at: 0, label: 'Uzkia', labelAt: [210, 156], pin: [154, 156] },
    ],
  },
];

export const PLATES_16: StagePlate[] = RAW.map(studyPlate).map((pl) => ({ ...pl, parts: spreadLabels(pl.parts) }));
