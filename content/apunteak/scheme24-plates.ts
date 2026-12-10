import type { PlatePart, PlateView, StagePlate } from '@/content/sim-scheme';
import { spreadLabels, studyPlate } from './plate-kit';

/**
 * Topic 22 (the eye, id 24) stage drawings for «Apunte bisualak» (300 × 190 frame, midline x = 150,
 * names in the side gutters x ≤ 92 / x ≥ 208). Colours follow the Langman germ-layer palette:
 * neuroectoderm #3a5fd9, surface ectoderm #7aa7f5, neural crest #2dd4bf, paraxial mesoderm #e0363f.
 */

const C = {
  neuro: '#3a5fd9',
  neuroLight: '#bcccfb',
  neuroDeep: '#1f3fa3',
  ecto: '#7aa7f5',
  ectoLight: '#dbe8fd',
  crest: '#2dd4bf',
  crestDeep: '#0f8c80',
  meso: '#e0363f',
  mesoLight: '#f6c2c5',
  pigment: '#8b5e3c',
  pigmentDark: '#5e3c22',
  vitreous: '#f8dfd0',
  aqueous: '#c9f2db',
  posteriorCh: '#fce9a8',
  cornea: '#d3e7ff',
  sclera: '#e8e2d9',
  wall: '#b9b0a4',
  wallFill: '#f3eee6',
  light: '#f59e0b',
  vein: '#3b82f6',
  cataract: '#c6c0b4',
  skin: '#f2d3b9',
  white: '#ffffff',
};

const blob = (cx: number, cy: number, rx: number, ry: number) => {
  const k = ry * 1.33;
  return `M${cx - rx},${cy} C${cx - rx},${cy - k} ${cx + rx},${cy - k} ${cx + rx},${cy} C${cx + rx},${cy + k} ${cx - rx},${cy + k} ${cx - rx},${cy} Z`;
};

const SAG_EYE: PlateView = { name: 'Ebaketa sagitala (eskuineko begia)', top: 'goikoa', left: 'atzea (nerbioa)', right: 'aurrea (kornea)' };
const TRANS_FORE: PlateView = { name: 'Prosentzefaloaren zeharkako ebaketa', top: 'dortsala goian', left: 'eskuina', right: 'ezkerra' };
const CUP_LAT: PlateView = { name: 'Ikusmen kopa (eskuina)', top: 'goikoa', left: 'erdialdea', right: 'kanpoaldea' };
const LENS_SAG: PlateView = { name: 'Kristalinoaren ebaketa sagitala', top: 'goikoa', left: 'atzea (kopa)', right: 'aurrea (ekto.)' };
const RET_CROSS: PlateView = { name: 'Erretinaren zeharkako ebaketa', top: 'goikoa', left: 'kanpoaldea (koroidea)', right: 'barrualdea (beirakara)' };
const STALK_X: PlateView = { name: 'Ikusmen pedikuluaren ebaketa', top: 'goikoa', left: 'atzea', right: 'aurrea' };

/**
 * Anatomically sculpted sagittal eyeball base:
 * - optic nerve exiting left (x=96..112, y=88..106)
 * - spherical sclera (center 148,96, r=44) meeting a true bulging anterior cornea (x=184..204)
 * - vitreous chamber, biconvex lens (173,96), ciliary body & iris hints
 */
const eyeShell = (): PlatePart[] => [
  { id: 'bg-nerve', kind: 'organ', color: '#e6dfd3', d: 'M96,87 L116,89 L116,105 L96,107 Z' },
  { id: 'bg-sclera', kind: 'organ', color: C.sclera, d: 'M182,66 C164,46 112,48 104,88 L104,104 C112,144 164,146 182,126 C194,114 196,78 182,66 Z' },
  { id: 'bg-cornea', kind: 'organ', color: C.cornea, d: 'M181,67 C205,76 205,116 181,125 C189,112 189,80 181,67 Z' },
  { id: 'bg-vit', kind: 'organ', color: C.vitreous, d: 'M174,69 C158,54 116,58 112,96 C116,134 158,138 174,123 C180,110 180,82 174,69 Z' },
  { id: 'bg-lens', kind: 'organ', color: C.ectoLight, d: 'M173,80 C180,82 182,110 173,112 C164,110 166,82 173,80 Z' },
];

const RAW: StagePlate[] = [
  /* ═══════════════ 1 · Sarrera: hiru geruza eta jatorriak ═══════════════ */
  {
    stage: 'sarrera',
    title: 'Begia: hiru geruza eta jatorriak',
    view: SAG_EYE,
    tree: ['ne-erretina', 'cr-ubea', 'cr-esklero', 'ec-kristalinoa'],
    parts: [
      { id: 'nerve-sh', kind: 'organ', color: C.sclera, d: 'M96,86 L116,89 L116,105 L96,108 Z' },
      { id: 'nerve', group: 'neuro', width: 7.5, d: 'M96,97 L114,97', node: 'ne-nerbioa', label: 'Ikusmen nerbioa (II)', labelAt: [92, 102], pin: [104, 97] },
      { id: 'sclera', kind: 'organ', group: 'crest', d: 'M182,64 C164,44 108,46 102,96 C108,146 164,148 182,128 C188,114 188,78 182,64 Z', node: 'cr-esklero', label: 'Esklerotika', sub: 'kanpokoa, gogorrena', labelAt: [92, 36], pin: [130, 56] },
      { id: 'choroid', kind: 'organ', group: 'meso', d: 'M179,68 C162,50 112,52 107,96 C112,140 162,142 179,124 C184,110 184,82 179,68 Z', node: 'cr-ubea', label: 'Koroidea / ubea', sub: 'tartekoa (baskularra)', labelAt: [92, 68], pin: [120, 72] },
      { id: 'retina', kind: 'organ', group: 'neuro', d: 'M175,72 C160,56 116,58 112,96 C116,134 160,136 175,120 C179,108 179,84 175,72 Z', node: 'ne-erretina', label: 'Erretina', sub: 'barnekoa · neuroekt.', labelAt: [92, 146], pin: [126, 122] },
      { id: 'vit', kind: 'organ', color: C.vitreous, d: 'M172,74 C158,60 119,62 116,96 C119,130 158,132 172,118 Z' },
      { id: 'ant-ch', kind: 'organ', color: C.aqueous, d: 'M182,68 C201,78 201,114 182,124 L179,112 L179,80 Z' },
      { id: 'cornea', group: 'ecto', width: 4.5, d: 'M181,66 C206,77 206,115 181,126', node: 'ec-kornea', label: 'Kornea', sub: 'gardena · ekto + gandorra', labelAt: [208, 48], pin: [197, 82] },
      { id: 'iris', group: 'crest', width: 4.5, d: 'M183,72 L183,88 M183,104 L183,120', node: 'cr-ubea', label: 'Irisa', labelAt: [208, 126], pin: [183, 112] },
      { id: 'lens', kind: 'organ', group: 'ecto', d: 'M173,80 C181,82 182,110 173,112 C164,110 165,82 173,80 Z', node: 'ec-kristalinoa', label: 'Kristalinoa', sub: 'azaleko ektodermoa', labelAt: [208, 160], pin: [173, 102] },
      { id: 'light', kind: 'flow', color: C.light, d: 'M206,96 L118,96', at: 1, label: 'Argi izpiak', sub: 'erretinara', labelAt: [208, 92], pin: [194, 96] },
    ],
    rules: [
      { at: 0, text: '3 geruza: erretina (barruan) · koroidea (tartekoa) · esklerotika (kanpokoa)' },
      { at: 1, text: 'Aurreko egitura guztiak gardenak, argia erretinara heltzeko' },
      { at: 3, text: 'Kristalinoa ← azaleko ekto · erretina ← neuroektodermoa · ubea/esklerotika ← gandorra + meso' },
    ],
  },

  /* ═══════════════ 2 · Ikusmen ildoak, xixkuak eta kopak ═══════════════ */
  {
    stage: 'ikusmen-ildoak',
    title: 'Ikusmen ildoak → xixkuak → kopak',
    view: TRANS_FORE,
    tree: ['ne-ildoak', 'ne-xixkua', 'ne-kopa', 'ec-plakoda'],
    parts: [
      { id: 'head', kind: 'organ', color: C.wallFill, d: 'M150,20 C112,20 98,64 100,108 C102,148 122,168 150,168 C178,168 198,148 200,108 C202,64 188,20 150,20 Z' },
      { id: 'ecto', group: 'ecto', width: 3.5, d: 'M150,20 C112,20 98,64 100,108 C102,148 122,168 150,168 C178,168 198,148 200,108 C202,64 188,20 150,20 Z', label: 'Azaleko ektodermoa', labelAt: [208, 34], pin: [182, 38] },

      // Hollow prosencephalon (wall + ventricle lumen)
      { id: 'pros', kind: 'organ', group: 'neuro', d: 'M150,36 C168,36 172,62 170,90 C168,112 162,120 150,120 C138,120 132,112 130,90 C128,62 132,36 150,36 Z', label: 'Prosentzefaloa', sub: 'dientzefaloa', labelAt: [92, 34], pin: [138, 52] },
      { id: 'pros-l', kind: 'organ', color: C.white, d: 'M150,44 C161,44 163,66 162,88 C161,104 157,112 150,112 C143,112 139,104 138,88 C137,66 139,44 150,44 Z' },

      // Beat 0: hollow optic grooves budding laterally
      { id: 'grooves', group: 'neuro', width: 7, d: 'M132,92 L118,98 M168,92 L182,98', goneAt: 1, labelUntil: 0, node: 'ne-ildoak', label: 'Ikusmen ildoak', sub: '22. eguna', labelAt: [92, 96], pin: [122, 96] },

      // Beat 1–2: hollow optic vesicles reaching ectoderm
      { id: 'vesL', kind: 'organ', group: 'neuro', d: blob(116, 98, 13, 14), at: 1, goneAt: 3, labelUntil: 2, node: 'ne-xixkua', label: 'Ikusmen xixkuak', labelAt: [92, 96], pin: [116, 98] },
      { id: 'vesL-l', kind: 'organ', color: C.white, d: blob(116, 98, 7, 8), at: 1, goneAt: 3 },
      { id: 'vesR', kind: 'organ', group: 'neuro', d: blob(184, 98, 13, 14), at: 1, goneAt: 3, node: 'ne-xixkua' },
      { id: 'vesR-l', kind: 'organ', color: C.white, d: blob(184, 98, 7, 8), at: 1, goneAt: 3 },

      // Beat 2: thickened lens placodes on surface ectoderm
      { id: 'plakL', group: 'ecto', width: 7.5, d: 'M100,86 C97,96 97,104 100,112', at: 2, goneAt: 3, labelUntil: 2, node: 'ec-plakoda', label: 'Kristalinoaren plakoda', sub: 'EZ begi plakoda', labelAt: [208, 96], pin: [199, 98] },
      { id: 'plakR', group: 'ecto', width: 7.5, d: 'M200,86 C203,96 203,104 200,112', at: 2, goneAt: 3, node: 'ec-plakoda' },

      // Beat 3+: double-walled optic cups + invaginating lens pits
      { id: 'cupL', kind: 'organ', group: 'neuro', d: 'M108,80 C128,80 130,116 108,116 C118,110 118,86 108,80 Z', at: 3, node: 'ne-kopa', label: 'Ikusmen kopa', labelAt: [92, 84], pin: [118, 86] },
      { id: 'cupR', kind: 'organ', group: 'neuro', d: 'M192,80 C172,80 170,116 192,116 C182,110 182,86 192,80 Z', at: 3, node: 'ne-kopa' },
      { id: 'pitL', kind: 'organ', group: 'ecto', d: blob(108, 98, 6.5, 8.5), at: 3, node: 'ec-plakoda', label: 'Kristalinoaren hobitxoa', labelAt: [208, 98], pin: [192, 98] },
      { id: 'pitL-l', kind: 'organ', color: C.white, d: blob(107, 98, 3, 4.5), at: 3 },
      { id: 'pitR', kind: 'organ', group: 'ecto', d: blob(192, 98, 6.5, 8.5), at: 3, node: 'ec-plakoda' },
      { id: 'pitR-l', kind: 'organ', color: C.white, d: blob(193, 98, 3, 4.5), at: 3 },

      // Beat 4: optic stalk connecting cup to diencephalon
      { id: 'stalk', group: 'neuro', width: 5.5, d: 'M122,98 L136,96 M164,96 L178,98', at: 4, node: 'ne-pedikulu', label: 'Ikusmen pedikulua', sub: 'koparen oina', labelAt: [92, 134], pin: [128, 97] },
    ],
    rules: [
      { at: 0, text: '22. eguna: prosentzefalotik (neuroektodermoa) ikusmen ildoak' },
      { at: 2, text: 'Azaleko ektodermoan: kristalinoaren plakoda (EZ begi plakoda)' },
      { at: 3, text: 'Plakoda barnerantz → xixkua kopa bihurtu (ikusmen kopa)' },
      { at: 4, text: 'Kopa ↔ dientzefaloa lotura: ikusmen pedikulua' },
    ],
  },

  /* ═══════════════ 3 · Ikusmen kopa ═══════════════ */
  {
    stage: 'ikusmen-kopa',
    title: 'Ikusmen kopa, ildo koroidea eta a. hialoidea',
    view: CUP_LAT,
    tree: ['ne-kopa', 'ec-xixkua', 'me-hialoidea'],
    parts: [
      // Optic stalk & double-walled cutaway optic cup with visible intraretinal space
      { id: 'ped', group: 'neuro', width: 10, d: 'M102,96 L128,96', node: 'ne-pedikulu', label: 'Ikusmen pedikulua', labelAt: [92, 96], pin: [112, 96] },
      { id: 'space-bg', kind: 'organ', color: C.neuroLight, d: 'M126,86 C140,42 186,44 190,72 L184,74 C178,56 144,54 132,90 Z M126,106 C140,150 186,148 190,120 L184,118 C178,136 144,138 132,102 Z' },
      { id: 'outer', group: 'neuro', width: 4.5, d: 'M126,86 C140,42 186,44 190,72 M126,106 C140,150 186,148 190,120', node: 'ne-kopa', label: 'Kanpoko geruza', labelAt: [92, 50], pin: [148, 56] },
      { id: 'inner', group: 'neuro', width: 5.5, d: 'M132,90 C144,54 178,56 184,74 M132,102 C144,138 178,136 184,118', node: 'ne-kopa', label: 'Barneko geruza', labelAt: [208, 48], pin: [172, 64] },
      { id: 'space', kind: 'label', d: '', pin: [158, 56], label: 'Erretinaren barneko eremua', sub: 'galduko da', labelAt: [92, 22] },

      // Hollow lens vesicle inside cup mouth (5th week)
      { id: 'lensV', kind: 'organ', group: 'ecto', d: blob(184, 96, 13, 17), at: 1, node: 'ec-xixkua', label: 'Kristalino-xixkua', sub: '5. astea', labelAt: [208, 96], pin: [188, 96] },
      { id: 'lensV-l', kind: 'organ', color: C.white, d: blob(184, 96, 8, 11), at: 1 },

      // Choroid fissure open below → closes at 7th week; hyaloid artery branching to lens
      { id: 'fissure', kind: 'thin', color: C.meso, width: 3, d: 'M106,104 L168,134', at: 2, goneAt: 5, labelUntil: 4, label: 'Ildo koroidea', sub: 'behetik irekita', labelAt: [92, 136], pin: [138, 120] },
      { id: 'hyal', group: 'meso', width: 3.2, d: 'M104,114 C126,112 146,104 170,96 M156,102 L171,86 M156,102 L171,106', at: 3, node: 'me-hialoidea', label: 'Arteria hialoidea', sub: 'kristalinoa odoleztatu', labelAt: [208, 146], pin: [156, 104] },

      // Beat 4: stalk cross-section inset at bottom-left
      { id: 'st-out', group: 'neuro', width: 3, d: 'M116,170 C104,166 104,142 120,142 C136,142 136,166 124,170', at: 4, label: 'Pedikulua zeharka', sub: 'kanpo + barne + a. hial.', labelAt: [92, 168], pin: [112, 158] },
      { id: 'st-in', group: 'neuro', width: 2.5, d: 'M116,170 C112,156 128,156 124,170', at: 4 },
      { id: 'st-art', kind: 'organ', group: 'meso', d: blob(120, 166, 3, 3), at: 4 },

      { id: 'closed', kind: 'label', d: '', at: 5, pin: [154, 136], label: 'Ildo koroidea itxita', sub: '7. astea', labelAt: [208, 174] },
    ],
    rules: [
      { at: 0, text: 'Ikusmen kopa: kanpoko eta barneko geruzak; tartean erretinaren barneko eremua' },
      { at: 1, text: '5. astea: kristalino-xixkua (azaleko ektodermotik) kopa barnean' },
      { at: 3, text: 'Ildo koroidetik arteria hialoidea kristalinora' },
      { at: 5, text: '7. astean: ildo koroidea ixten da' },
    ],
  },

  /* ═══════════════ 4 · Kristalinoaren garapena ═══════════════ */
  {
    stage: 'kristalinoa',
    title: 'Kristalinoa: plakoda → xixkua → zuntzak',
    view: LENS_SAG,
    tree: ['ec-plakoda', 'ec-xixkua', 'ec-kristalinoa'],
    parts: [
      { id: 'cup', group: 'neuro', width: 6, d: 'M122,40 C102,68 102,124 122,152', label: 'Ikusmen kopa', labelAt: [92, 54], pin: [112, 68] },
      { id: 'ecto', group: 'ecto', width: 4, d: 'M194,24 L194,168', label: 'Azaleko ektodermoa', labelAt: [208, 36], pin: [194, 42] },

      // Beat 0: lens placode invaginating
      { id: 'plak0', kind: 'organ', group: 'ecto', d: 'M194,74 C178,82 178,110 194,118 C186,108 186,84 194,74 Z', goneAt: 1, labelUntil: 0, node: 'ec-plakoda', label: 'Kristalinoaren plakoda', labelAt: [208, 96], pin: [186, 96] },

      // Beat 1+: hollow lens vesicle → fills into solid biconvex lens
      { id: 'ves1', kind: 'organ', color: C.white, d: blob(152, 96, 27, 32), at: 1, goneAt: 3, labelUntil: 2, node: 'ec-xixkua', label: 'Kristalinoaren xixkua', sub: '5. astea · hutsik', labelAt: [92, 138], pin: [136, 118] },
      { id: 'lens3', kind: 'organ', color: C.ectoLight, d: blob(152, 96, 27, 32), at: 3, node: 'ec-kristalinoa', label: 'Kristalino trinkoa', sub: '7. astea', labelAt: [92, 138], pin: [136, 118] },
      { id: 'vesRim', group: 'ecto', width: 3.5, d: blob(152, 96, 27, 32), at: 1 },
      // Anterior cuboidal epithelium cells on front wall
      { id: 'antEp', kind: 'thin', color: C.neuro, width: 3, d: 'M174,74 C180,86 180,106 174,118', at: 1 },

      // Beat 2: posterior cells elongating forward halfway across cavity
      { id: 'fib2', group: 'ecto', width: 2.2, d: 'M130,80 C140,82 148,84 156,84 M126,88 C138,89 148,90 158,90 M126,96 L158,96 M126,104 C138,103 148,102 158,102 M130,112 C140,110 148,108 156,108', at: 2, goneAt: 3, labelUntil: 2, label: 'Hasierako zuntzak', sub: 'atzeko hormatik aurrera', labelAt: [208, 96], pin: [148, 94] },

      // Beat 3+: primary fibers reaching anterior wall (solid lens)
      { id: 'fib3', group: 'ecto', width: 2.2, d: 'M132,74 C146,78 160,78 172,74 M128,82 C144,85 160,85 175,82 M126,90 L177,90 M126,98 L177,98 M128,106 C144,104 160,104 175,106 M132,114 C146,110 160,110 172,114', at: 3, node: 'ec-kristalinoa', label: 'Hasierako zuntzak', sub: 'aurreko hormaraino', labelAt: [208, 76], pin: [164, 84] },

      // Beat 4+: concentric secondary lens fibers added throughout life
      { id: 'sec4', kind: 'thin', color: C.neuro, width: 1.8, d: 'M152,66 C172,72 172,120 152,126 M152,66 C132,72 132,120 152,126 M152,72 C166,78 166,114 152,120 M152,72 C138,78 138,114 152,120', at: 4, label: 'Zuntz sekundarioak', sub: 'bizitza osoan', labelAt: [208, 118], pin: [164, 108] },

      // Beat 5: cloudy central cataract opacity
      { id: 'cat5', kind: 'organ', color: C.cataract, d: blob(152, 96, 15, 17), at: 5, label: 'Katarata (opakoa)', sub: 'gardentasuna galduta', labelAt: [208, 156], pin: [156, 106] },
    ],
    rules: [
      { at: 1, text: '5. astea: plakoda ektodermotik askatu → kristalinoaren xixkua' },
      { at: 2, text: 'Atzeko hormako zelulak aurrerantz → hasierako kristalino zuntzak' },
      { at: 3, text: '7. astea: xixkua zuntzez betea → kristalino trinkoa' },
      { at: 5, text: 'Zuntz sekundarioak opako bihurtzean → kataratak' },
    ],
  },

  /* ═══════════════ 5 · Erretina ═══════════════ */
  {
    stage: 'erretina',
    title: 'Erretina: pigmentu geruza eta neuroblastoak',
    view: RET_CROSS,
    tree: ['ne-pigmentu', 'ne-erretina', 'ne-ganglio'],
    parts: [
      { id: 'chor', kind: 'organ', color: C.mesoLight, d: 'M98,28 L112,28 L112,162 L98,162 Z', label: 'Koroidea', labelAt: [92, 42], pin: [105, 48] },
      // Cuboidal pigmented epithelium cells
      { id: 'pig', kind: 'organ', color: C.pigment, d: 'M112,28 L125,28 L125,162 L112,162 Z', node: 'ne-pigmentu', label: 'Pigmentu geruza', sub: 'koparen kanpokoa', labelAt: [92, 96], pin: [118, 96] },
      { id: 'pig-div', kind: 'thin', color: C.pigmentDark, width: 1, d: 'M112,50 L125,50 M112,72 L125,72 M112,94 L125,94 M112,116 L125,116 M112,138 L125,138' },

      // Intraretinal space (disappears at 9th week)
      { id: 'gap0', kind: 'organ', color: C.white, d: 'M125,28 L135,28 L135,162 L125,162 Z', goneAt: 2, labelUntil: 1, label: 'Erretinaren barrunbea', sub: '9. astean desagertu', labelAt: [92, 148], pin: [130, 140] },
      { id: 'in0', kind: 'organ', color: C.neuroLight, d: 'M135,28 L178,28 L178,162 L135,162 Z', goneAt: 2, labelUntil: 0, label: 'Koparen barneko geruza', labelAt: [208, 42], pin: [158, 52] },
      { id: 'nb1', kind: 'label', d: '', at: 1, labelUntil: 2, pin: [156, 96], label: 'Neuroblastoak (5. astea)', sub: 'neuro-epitelioa', labelAt: [208, 96] },

      // Beat 2+: fused retina organized into outer & inner neuroblastic layers with cell nuclei
      { id: 'outNB', kind: 'organ', color: '#a8bff7', d: 'M125,28 L152,28 L152,162 L125,162 Z', at: 2, node: 'ne-erretina', labelFrom: 3, label: 'Kanpoko neuroblasto geruza', sub: '→ foto-hartzaileak', labelAt: [208, 46], pin: [138, 54] },
      { id: 'outNuc', kind: 'organ', color: '#6b91ec', d: `${blob(134, 44, 3, 4)} ${blob(144, 56, 3, 4)} ${blob(134, 72, 3, 4)} ${blob(144, 86, 3, 4)} ${blob(134, 102, 3, 4)} ${blob(144, 118, 3, 4)} ${blob(134, 134, 3, 4)} ${blob(144, 148, 3, 4)}`, at: 3 },
      { id: 'inNB', kind: 'organ', color: '#7ea2f2', d: 'M152,28 L178,28 L178,162 L152,162 Z', at: 2, node: 'ne-erretina', labelFrom: 3, label: 'Barneko neuroblasto geruza', labelAt: [208, 86], pin: [164, 86] },
      { id: 'inNuc', kind: 'organ', color: C.neuro, d: `${blob(162, 48, 3, 4)} ${blob(168, 76, 3, 4)} ${blob(162, 104, 3, 4)} ${blob(168, 132, 3, 4)}`, at: 3 },

      // Beat 5+: ganglion cell bodies sending curving axons into nerve fiber layer
      { id: 'gang', kind: 'organ', group: 'neuro', d: `${blob(182, 52, 5, 5)} ${blob(182, 82, 5, 5)} ${blob(182, 112, 5, 5)} ${blob(182, 142, 5, 5)}`, at: 5, node: 'ne-ganglio', label: 'Zelula ganglionarrak', sub: 'ez dira erregeneratzen', labelAt: [208, 126], pin: [182, 112] },
      { id: 'g-ax', kind: 'thin', color: C.neuroDeep, width: 1.8, d: 'M186,52 C192,52 192,62 192,158 M186,82 C192,82 192,92 192,158 M186,112 C192,112 192,122 192,158 M186,142 C192,142 192,150 192,158', at: 5 },
      { id: 'fibers', group: 'neuro', width: 4, d: 'M192,32 L192,158', at: 5, node: 'ne-nerbioa', label: 'Nerbio zuntzen geruza', sub: '→ II. nerbioa', labelAt: [208, 162], pin: [192, 148] },
      { id: 'm3', kind: 'label', d: '', at: 4, pin: [148, 148], label: '3. hilab.: erretina eratuta', labelAt: [92, 152] },
    ],
    rules: [
      { at: 0, text: 'Kanpoko geruza → pigmentu geruza · barnekoa → erretina' },
      { at: 1, text: '5. astea: neuroblastoak · 9. astea: pigmentu geruza + erretina fusionatu' },
      { at: 4, text: '3. hilabetean erretina eratuta (neuroblastorik ez)' },
      { at: 5, text: 'Barneko geruzatik zelula ganglionarrak → II. nerbioa (ez dira erregeneratzen)' },
    ],
  },

  /* ═══════════════ 6 · Konoak eta bastoiak ═══════════════ */
  {
    stage: 'konoak-bastoiak',
    title: 'Foto-hartzaileak: konoak, bastoiak, sinapsiak',
    view: RET_CROSS,
    tree: ['ne-foto', 'ne-bipolar', 'ne-ganglio'],
    parts: [
      { id: 'pig', kind: 'organ', color: C.pigment, d: 'M102,28 L116,28 L116,162 L102,162 Z', label: 'Pigmentu epitelioa', labelAt: [92, 42], pin: [109, 48] },
      { id: 'retbg', kind: 'organ', color: '#eef3fd', d: 'M116,28 L194,28 L194,162 L116,162 Z' },

      // Cylindrical Rods (grey) with outer segment + soma
      { id: 'rods', kind: 'organ', color: '#64748b', d: 'M116,46 L128,46 L128,53 L116,53 Z M116,94 L128,94 L128,101 L116,101 Z M116,138 L128,138 L128,145 L116,145 Z', node: 'ne-foto', label: 'Bastoiak', sub: 'zuri-beltz · gauez', labelAt: [92, 96], pin: [124, 98] },
      { id: 'rodN', kind: 'organ', color: '#475569', d: `${blob(133, 49.5, 3.5, 3)} ${blob(133, 97.5, 3.5, 3)} ${blob(133, 141.5, 3.5, 3)}`, node: 'ne-foto' },

      // Conical R/G/B Cones
      { id: 'coneR', kind: 'organ', color: '#e0363f', d: 'M116,66 L133,72 L116,78 Z', node: 'ne-foto' },
      { id: 'coneG', kind: 'organ', color: '#2f9e6e', d: 'M116,114 L133,120 L116,126 Z', node: 'ne-foto', label: 'Konoak (3 familia)', sub: 'koloreak · egunez', labelAt: [92, 134], pin: [124, 120] },
      { id: 'coneB', kind: 'organ', color: '#3a5fd9', d: 'M116,152 L133,157 L116,162 Z', node: 'ne-foto' },

      // Light traversing transparent retina (right → left) + signal returning (left → right)
      { id: 'light', kind: 'flow', color: C.light, d: 'M198,36 L120,36', at: 2, label: 'Argia (erretina gardena)', labelAt: [208, 36], pin: [182, 36] },
      { id: 'bip', kind: 'organ', group: 'ecto', d: `${blob(156, 62, 5.5, 5)} ${blob(156, 100, 5.5, 5)} ${blob(156, 138, 5.5, 5)}`, at: 3, node: 'ne-bipolar', label: 'Zelula bipolarrak', sub: 'barneko nukleo geruza', labelAt: [208, 84], pin: [158, 100] },
      { id: 'gang', kind: 'organ', group: 'neuro', d: `${blob(182, 74, 6, 5.5)} ${blob(182, 122, 6, 5.5)}`, at: 3, node: 'ne-ganglio', label: 'Zelula ganglionarrak', sub: '→ II. nerbioa', labelAt: [208, 128], pin: [184, 122] },
      { id: 'syn', kind: 'thin', color: C.neuro, width: 2, d: 'M135,72 L150,62 M136,98 L150,100 M134,120 L150,138 M162,64 L176,74 M162,102 L176,120 M162,136 L176,124', at: 3 },
      { id: 'sig', kind: 'flow', color: C.neuroDeep, d: 'M138,154 L194,154', at: 3 },
      { id: 'dalt', kind: 'label', d: '', at: 4, pin: [126, 158], label: 'Kono familia galduta', sub: '→ daltonismoa (Ishihara)', labelAt: [92, 168] },
    ],
    rules: [
      { at: 0, text: '6. hilabetea, kanpoko neuroblasto geruzatik: konoak eta bastoiak' },
      { at: 2, text: 'Erretina bera ere gardena: argiak zeharkatzen du foto-hartzaileetara' },
      { at: 3, text: 'Sinapsia: foto-hartzaileak → zelula bipolarrak → zelula ganglionarrak' },
      { at: 4, text: 'Kono familia bat galduta → daltonismoa (gorri-berde ohikoena)' },
    ],
  },

  /* ═══════════════ 7 · Ubea: koroidea ═══════════════ */
  {
    stage: 'koroidea',
    title: 'Ubea: koroidea (geruza baskularra)',
    view: SAG_EYE,
    tree: ['cr-ubea'],
    parts: [
      ...eyeShell(),
      { id: 'chor', group: 'meso', width: 6, d: 'M179,68 C162,48 112,52 108,96 C112,140 162,144 179,124', node: 'cr-ubea', label: 'Koroidea (atzeko 7/8)', sub: 'geruza baskularra', labelAt: [92, 52], pin: [120, 64] },
      { id: 'ret', group: 'neuro', width: 3.5, d: 'M175,72 C160,56 117,60 113,96 C117,132 160,136 175,120', at: 1, node: 'ne-erretina', label: 'Erretina (odoleztatua)', labelAt: [92, 134], pin: [120, 120] },
      { id: 'cil', kind: 'organ', group: 'crest', d: 'M176,66 C182,66 186,70 184,76 L176,74 Z M176,126 C182,126 186,122 184,116 L176,118 Z', node: 'cr-ubea', label: 'Gorputz + muskulu ziliarra', sub: 'makurdura aldatu', labelAt: [208, 56], pin: [182, 70] },
      { id: 'iris', group: 'crest', width: 4.5, d: 'M183,75 L183,88 M183,104 L183,117', node: 'cr-ubea', label: 'Irisa', labelAt: [208, 126], pin: [183, 112] },
      { id: 'lens', kind: 'organ', group: 'ecto', d: 'M173,80 C180,82 181,110 173,112 C165,110 166,82 173,80 Z', at: 2, node: 'ec-kristalinoa', label: 'Kristalinoa', labelAt: [208, 92], pin: [176, 96] },
    ],
    rules: [
      { at: 0, text: 'Ubea = koroidea (atzeko 7/8) + gorputz ziliarra + irisa' },
      { at: 1, text: 'Koroidea: odol-hodiz eratua (baskularra), erretina odoleztatzen du' },
      { at: 2, text: 'Muskulu ziliarrak: kristalinoaren makurdura aldatu enfokatzeko' },
    ],
  },

  /* ═══════════════ 8 · Irisa eta begi ninia ═══════════════ */
  {
    stage: 'irisa',
    title: 'Irisa eta begi ninia',
    view: SAG_EYE,
    tree: ['cr-ubea', 'ne-iris-m'],
    parts: [
      ...eyeShell(),
      { id: 'ret', group: 'neuro', width: 3.2, d: 'M180,70 C162,52 116,58 112,96 C116,134 162,140 180,122', node: 'ne-erretina', label: 'Ikusmen koparen muturrak', labelAt: [92, 56], pin: [148, 58] },
      { id: 'lens', kind: 'organ', group: 'ecto', d: 'M172,80 C180,82 181,110 172,112 C163,110 164,82 172,80 Z', at: 2, node: 'ec-kristalinoa', label: 'Kristalinoa', sub: 'niniaren atzean', labelAt: [92, 134], pin: [168, 102] },
      { id: 'iris', group: 'crest', width: 6, d: 'M183,70 L183,88 M183,104 L183,122', node: 'cr-ubea', label: 'Irisa (koloreduna)', labelAt: [208, 56], pin: [183, 78] },
      { id: 'pupil', kind: 'label', d: '', at: 1, pin: [183, 96], label: 'Begi ninia', sub: 'erdiko zuloa', labelAt: [208, 96] },
      { id: 'musc', group: 'neuro', width: 3, d: 'M180,83 L180,89 M180,103 L180,109', at: 3, node: 'ne-iris-m', label: 'Irisaren muskuluak', sub: 'autonomoak · neuroekt.', labelAt: [208, 136], pin: [180, 106] },
      { id: 'light', kind: 'flow', color: C.light, d: 'M206,96 L154,96', at: 4, label: 'Argi gutxi → dilatatu', sub: 'argi asko → uzkurtu', labelAt: [92, 96], pin: [164, 96] },
    ],
    rules: [
      { at: 0, text: 'Irisa: ikusmen koparen muturretan, begiaren koloredun zatia' },
      { at: 1, text: 'Erdiko zuloa = begi ninia; kristalinoa niniaren atzean' },
      { at: 3, text: 'Ninia ez da mugitzen, irisaren muskulu autonomoak baizik' },
      { at: 4, text: 'Argi gutxi → dilatatu · argi asko → uzkurtu' },
    ],
  },

  /* ═══════════════ 9 · Gorputz eta muskulu ziliarrak ═══════════════ */
  {
    stage: 'gorputz-ziliarra',
    title: 'Gorputz ziliarra, lotailua eta erretina itsua',
    view: SAG_EYE,
    tree: ['cr-ubea', 'ne-itsua', 'ne-iris-m', 'me-kanpomusk'],
    parts: [
      ...eyeShell(),
      { id: 'extm', group: 'meso', width: 5, d: 'M116,44 L154,48 M116,148 L154,144', at: 5, node: 'me-kanpomusk', label: 'Kanpoko muskuluak', sub: 'borondatezkoak (III, IV, VI)', labelAt: [92, 34], pin: [136, 46] },
      { id: 'vret', group: 'neuro', width: 4, d: 'M166,58 C134,54 112,72 112,96 C112,120 134,138 166,134', at: 6, node: 'ne-erretina', label: 'Ikusmen erretina (4/5)', sub: 'ganglionarrekin', labelAt: [92, 96], pin: [112, 96] },
      { id: 'bret', group: 'neuro', width: 2.5, d: 'M166,58 L180,70 M166,134 L180,122', at: 6, node: 'ne-itsua', label: 'Erretina itsua (1/5)', sub: 'ganglionarrik ez', labelAt: [92, 150], pin: [172, 130] },

      // Finger-like ciliary body + delicate suspensory zonular fibers
      { id: 'cil', kind: 'organ', group: 'crest', d: 'M175,64 C182,64 186,70 183,76 L175,74 Z M175,128 C182,128 186,122 183,116 L175,118 Z', node: 'cr-ubea', label: 'Gorputz + muskulu ziliarra', sub: 'begetatiboa', labelAt: [208, 42], pin: [182, 68] },
      { id: 'zon', kind: 'thin', color: '#6b6359', width: 1.8, d: 'M176,74 L172,82 M180,74 L175,82 M176,118 L172,110 M180,118 L175,110', at: 1, label: 'Euspen lotailua', sub: 'tiratu → argaldu', labelAt: [208, 76], pin: [178, 78] },
      { id: 'lens', kind: 'organ', group: 'ecto', d: 'M172,80 C179,82 180,110 172,112 C164,110 165,82 172,80 Z', at: 1, node: 'ec-kristalinoa' },
      { id: 'aq', kind: 'flow', color: C.crestDeep, d: 'M182,74 C188,82 190,94 192,102', at: 3, label: 'Humore urtsua', sub: 'atzeko → ninia → aurreko', labelAt: [208, 114], pin: [190, 96] },
      { id: 'sch', kind: 'organ', color: C.vein, d: `${blob(187, 67, 2.5, 2.5)} ${blob(187, 125, 2.5, 2.5)}`, at: 4, label: 'Berxurgapena (ertzak)', sub: '→ zain sistema', labelAt: [208, 156], pin: [187, 125] },
    ],
    rules: [
      { at: 1, text: 'Euspen lotailua: muskulu ziliarretik kristalinora (enfokatzeko)' },
      { at: 2, text: 'Tiratu → kristalinoa argaldu · gutxiago tiratu → kurbadura handiago' },
      { at: 3, text: 'Gorputz ziliarrak humore urtsua ekoitzi → atzeko → ninia → aurreko ganbara' },
      { at: 5, text: 'Kanpoko muskuluak borondatezkoak · barnekoak autonomoak (neuroekt.)' },
      { at: 6, text: 'Erretina itsua = aurreko 1/5 (ganglionarrik ez) · ikusmen erretina = atzeko 4/5' },
    ],
  },

  /* ═══════════════ 10 · Esklerotika eta kornea ═══════════════ */
  {
    stage: 'esklerotika',
    title: 'Esklerotika eta kornea',
    view: SAG_EYE,
    tree: ['cr-esklero', 'cr-kornea', 'ec-kornea'],
    parts: [
      ...eyeShell(),
      { id: 'scl', group: 'crest', width: 6.5, d: 'M182,66 C164,44 106,48 102,96 C106,144 164,148 182,126', node: 'cr-esklero', label: 'Esklerotika', sub: 'exoeskeletoa · zuria', labelAt: [92, 64], pin: [114, 68] },
      { id: 'cor', group: 'ecto', width: 5.5, d: 'M182,66 C206,77 206,115 182,126', at: 1, node: 'ec-kornea', label: 'Kornea', sub: 'gardena · ekto + gandorra', labelAt: [208, 64], pin: [197, 82] },
      { id: 'light', kind: 'flow', color: C.light, d: 'M208,96 L180,96', at: 1 },
      { id: 'avasc', kind: 'label', d: '', at: 2, pin: [196, 108], label: 'Odoleztatu gabea', sub: 'transplanteetan errefusik ez', labelAt: [208, 128] },
    ],
    rules: [
      { at: 0, text: 'Esklerotika = geruzarik gogorrena (exoeskeletoa, begiaren atal zuria)' },
      { at: 1, text: 'Aurreko atal gardena = kornea (gandor neurala + azaleko ektodermoa)' },
      { at: 2, text: 'Kornea ez dago odoleztatuta → transplanteetan errefusik ez' },
    ],
  },

  /* ═══════════════ 11 · Arteria hialoidea eta gorputz beirakara ═══════════════ */
  {
    stage: 'arteria-hialoidea',
    title: 'Arteria hialoidea → hodi hialoidea',
    view: SAG_EYE,
    tree: ['me-hialoidea', 'me-erdikoak'],
    parts: [
      ...eyeShell(),
      { id: 'chor', group: 'crest', width: 4, d: 'M179,68 C162,50 112,56 108,96 C112,136 162,142 179,124', node: 'cr-ubea', labelFrom: 3, label: 'Koroidea', labelAt: [92, 46], pin: [124, 62] },
      { id: 'ret', group: 'neuro', width: 3.5, d: 'M175,72 C160,56 118,62 114,96 C118,130 160,136 175,120', goneAt: 4, labelUntil: 3, labelFrom: 3, node: 'ne-erretina', label: 'Erretina', labelAt: [92, 146], pin: [124, 126] },
      { id: 'retDet', group: 'neuro', width: 3.5, d: 'M175,72 C160,56 128,68 126,96 C118,130 160,136 175,120', at: 4, node: 'ne-erretina', label: 'Erretinaren desprendimendua', sub: 'koroidetik askatuta', labelAt: [92, 148], pin: [126, 90] },

      { id: 'hyal', group: 'meso', width: 3.5, d: 'M98,96 L166,96', goneAt: 1, node: 'me-hialoidea', label: 'Arteria hialoidea', sub: 'desagertu → hodi hialoidea', labelAt: [208, 48], pin: [148, 96] },
      { id: 'canal', kind: 'label', d: '', at: 1, pin: [148, 96], label: 'Hodi hialoidea', sub: 'marka gorputz beirakarean', labelAt: [208, 96] },
      { id: 'centA', group: 'meso', width: 2.4, d: 'M98,94 L114,94 C118,76 138,66 154,64 M114,94 C118,112 138,124 154,126', at: 2, node: 'me-erdikoak', label: 'Erretinaren erdiko a. + z.', sub: 'erretinaren gainetik', labelAt: [92, 96], pin: [106, 94] },
      { id: 'centV', color: C.vein, width: 1.8, d: 'M98,99 L114,99 C119,82 136,72 150,70 M114,99 C119,116 136,126 150,128', at: 2 },
      { id: 'vitLbl', kind: 'label', d: '', at: 3, pin: [152, 114], label: 'Humore beirakara', sub: 'erretina koroidearen kontra', labelAt: [208, 148] },
    ],
    rules: [
      { at: 1, text: 'Arteria hialoidea desagertu → hodi hialoidea (gorputz beirakarean)' },
      { at: 2, text: 'Erretinaren erdiko arteria eta zaina: nerbiotik, erretinaren gainetik' },
      { at: 3, text: 'Humore beirakarak erretina koroidearen kontra mantentzen du' },
      { at: 4, text: 'Askatzean → erretinaren desprendimendua (odoleztatu gabe hil)' },
    ],
  },

  /* ═══════════════ 12 · Kornea eta aurreko ganbara ═══════════════ */
  {
    stage: 'kornea',
    title: 'Kornea, bakuolizazioa eta aurreko ganbara',
    view: LENS_SAG,
    tree: ['me-ganbara', 'ec-kornea'],
    parts: [
      { id: 'mes', kind: 'organ', color: C.mesoLight, d: 'M152,32 L186,32 C194,64 194,128 186,160 L152,160 Z', goneAt: 1, labelUntil: 0, label: 'Mesenkima', sub: 'bakuolizazioa (apoptosia)', labelAt: [208, 52], pin: [172, 62] },
      { id: 'cup', group: 'neuro', width: 5.5, d: 'M112,40 C136,42 154,54 162,76 M112,152 C136,150 154,138 162,116', node: 'ne-kopa', label: 'Ikusmen kopa / irisa', labelAt: [92, 50], pin: [144, 54] },
      { id: 'lens', kind: 'organ', group: 'ecto', d: 'M138,68 C150,72 152,120 138,124 C124,120 126,72 138,68 Z', node: 'ec-kristalinoa', label: 'Kristalinoa', sub: 'gardena', labelAt: [92, 104], pin: [134, 98] },
      { id: 'cor', group: 'ecto', width: 5, d: 'M184,32 C202,64 202,128 184,160', node: 'ec-kornea', label: 'Kornea', sub: 'odoleztatu gabea', labelAt: [208, 44], pin: [194, 62] },

      { id: 'vac0', kind: 'organ', color: C.aqueous, d: blob(172, 96, 7.5, 16), goneAt: 1, labelUntil: 0, node: 'me-ganbara', label: 'Aurreko ganbararen hasikina', labelAt: [208, 98], pin: [172, 96] },
      { id: 'ant1', kind: 'organ', color: C.aqueous, d: 'M164,50 C190,62 192,130 164,142 C158,116 158,76 164,50 Z', at: 1, node: 'me-ganbara', label: 'Aurreko ganbara', sub: 'kornea ↔ kristalinoa', labelAt: [208, 96], pin: [176, 96] },
      { id: 'pmem', group: 'meso', width: 3.5, d: 'M160,76 L160,116', at: 2, goneAt: 3, label: 'Begi-niniaren mintza', sub: 'endekatu → zuloa', labelAt: [92, 152], pin: [160, 108] },
      { id: 'light', kind: 'flow', color: C.light, d: 'M206,96 L112,96', at: 3, label: 'Argiaren bidea libre', labelAt: [208, 148], pin: [182, 96] },
    ],
    rules: [
      { at: 0, text: 'Kristalinoaren aurreko mesenkima bakuolizatu (apoptosia) → hasikina' },
      { at: 1, text: 'Barrunbea handitu → aurreko ganbara (kornea ↔ kristalinoa)' },
      { at: 3, text: 'Begi-niniaren mintza endekatu + kristalinoa gardena → bidea libre' },
    ],
  },

  /* ═══════════════ 13 · Ganbarak eta glaukoma ═══════════════ */
  {
    stage: 'ganbarak',
    title: 'Hiru ganbarak, humore urtsua eta glaukoma',
    view: SAG_EYE,
    tree: ['me-ganbara', 'ne-ganglio'],
    parts: [
      ...eyeShell(),
      { id: 'antCh', kind: 'organ', color: C.aqueous, d: 'M182,69 C202,80 202,112 182,123 L179,114 L179,78 Z', node: 'me-ganbara', label: 'Aurreko ganbara', sub: 'kornea – irisa – kristalinoa', labelAt: [208, 44], pin: [190, 82] },
      { id: 'postCh', kind: 'organ', color: C.posteriorCh, d: 'M175,74 L183,76 L183,116 L175,118 Z', label: 'Atzeko ganbara', sub: 'irisaren azpian', labelAt: [208, 86], pin: [180, 86] },
      { id: 'vitLbl', kind: 'label', d: '', pin: [144, 96], label: 'Gorputz beirakara', sub: 'atzeko alde osoa', labelAt: [92, 46] },
      { id: 'iris', group: 'crest', width: 4.5, d: 'M183,74 L183,88 M183,104 L183,118' },
      { id: 'lens', kind: 'organ', group: 'ecto', d: 'M172,80 C179,82 180,110 172,112 C164,110 165,82 172,80 Z' },

      { id: 'aqFlow', kind: 'flow', color: C.crestDeep, d: 'M180,78 C184,92 190,104 188,122', at: 1, label: 'Humore urtsua', sub: 'gorputz ziliarra → ninia', labelAt: [208, 124], pin: [186, 102] },
      { id: 'sch', kind: 'organ', color: C.vein, d: `${blob(187, 68, 3, 3)} ${blob(187, 124, 3, 3)}`, at: 2, label: 'Schlemm hodia', sub: 'xurgapena → zain sistema', labelAt: [208, 162], pin: [187, 124] },
      { id: 'press', kind: 'flow', color: C.meso, d: 'M162,96 L118,96', at: 3, label: 'Glaukoma: presioa ↑', sub: 'zelula ganglionarrak hil', labelAt: [92, 102], pin: [136, 96] },
      { id: 'ret', group: 'neuro', width: 4, d: 'M175,70 C158,54 114,60 112,96 C114,132 158,138 175,122', at: 3, node: 'ne-ganglio', label: 'Itsumen eremua', sub: 'ez dira erregeneratzen', labelAt: [92, 152], pin: [118, 122] },
    ],
    rules: [
      { at: 0, text: '3 ganbara: aurrekoa (berdea) · atzekoa (horia) · gorputz beirakararena' },
      { at: 2, text: 'Humore urtsua: gorputz ziliarra → atzekoa → ninia → aurrekoa → Schlemm hodia' },
      { at: 3, text: 'Glaukoma (hereditarioa): presioa ↑ → zelula ganglionarrak hil' },
      { at: 4, text: 'Prebentzioa: familian aurrekariak → presioa aldizka neurtu' },
    ],
  },

  /* ═══════════════ 14 · Betazalak eta pigmentu geruza ═══════════════ */
  {
    stage: 'betazalak',
    title: 'Betazalak (10.–26. astea) eta pigmentu geruza',
    view: SAG_EYE,
    tree: ['ec-betazalak', 'ne-pigmentu'],
    parts: [
      ...eyeShell(),
      { id: 'pig', group: 'neuro', width: 4, d: 'M176,70 C158,54 114,60 112,96 C114,132 158,138 176,122', at: 3, node: 'ne-pigmentu', label: 'Pigmentodun epitelioa', sub: 'gehiegizko argia hartu', labelAt: [92, 64], pin: [120, 68] },
      { id: 'alb', kind: 'label', d: '', at: 3, pin: [118, 122], label: 'Albinoak: pigmenturik ez', sub: 'betaurreko ilunak', labelAt: [92, 134] },

      // Sculpted skin folds for eyelids: open buds (beat 0) → fused closed (beat 1) → reopened (beat 2+)
      { id: 'lid0', kind: 'organ', color: C.skin, d: 'M184,42 L198,42 L202,68 L194,68 Z M184,150 L198,150 L202,124 L194,124 Z', goneAt: 1, labelUntil: 0, node: 'ec-betazalak', label: 'Bi tolespen (larruazala)', labelAt: [208, 56], pin: [198, 60] },
      { id: 'lid0-w', group: 'ecto', width: 2.5, d: 'M198,42 L202,68 M198,150 L202,124', goneAt: 1 },

      { id: 'lid1', kind: 'organ', color: C.skin, d: 'M184,42 L202,42 L204,95 L196,95 Z M184,150 L202,150 L204,97 L196,97 Z', at: 1, goneAt: 2, labelUntil: 1, node: 'ec-betazalak', label: '10. astea: batuta', labelAt: [208, 96], pin: [202, 96] },
      { id: 'lid1-w', group: 'ecto', width: 2.5, d: 'M202,42 L204,95 L196,95 M202,150 L204,97 L196,97', at: 1, goneAt: 2 },

      { id: 'lid2', kind: 'organ', color: C.skin, d: 'M184,42 L202,42 L202,74 C198,76 194,74 194,70 Z M184,150 L202,150 L202,118 C198,116 194,118 194,122 Z', at: 2, node: 'ec-betazalak', label: '26. astea: irekita', sub: 'betazalak', labelAt: [208, 64], pin: [198, 66] },
      { id: 'lid2-w', group: 'ecto', width: 2.5, d: 'M202,42 L202,74 C198,76 194,74 194,70 M202,150 L202,118 C198,116 194,118 194,122', at: 2 },
      { id: 'light', kind: 'flow', color: C.light, d: 'M206,96 L122,96', at: 3, label: 'Argi izpiak', labelAt: [208, 126], pin: [188, 96] },
    ],
    rules: [
      { at: 0, text: 'Betazalak: kornearen aurrean, larruazaleko bi tolespen' },
      { at: 1, text: '10. astean batuta · 26. astean berriro irekita' },
      { at: 3, text: 'Pigmentodun epitelioak gehiegizko argia hartzen du (albinoak)' },
    ],
  },

  /* ═══════════════ 15 · Ikusmen nerbioa (II) ═══════════════ */
  {
    stage: 'ikusmen-nerbioa',
    title: 'Ikusmen nerbioa (II): axoiak eta erdiko hodiak',
    view: STALK_X,
    tree: ['ne-pedikulu', 'ne-nerbioa', 'me-erdikoak'],
    parts: [
      // Beat 0–1: open C-shaped choroid fissure + few axons + hyaloid artery
      { id: 'out0', group: 'neuro', width: 6, d: 'M138,142 C104,132 104,52 150,52 C196,52 196,132 162,142', goneAt: 2, labelUntil: 1, node: 'ne-pedikulu', label: 'Pedikuluaren kanpoko geruza', labelAt: [92, 52], pin: [120, 68] },
      { id: 'in0', group: 'neuro', width: 6, d: 'M138,142 C122,92 178,92 162,142', goneAt: 2, labelUntil: 1, label: 'Barneko geruza + axoi gutxi', labelAt: [208, 72], pin: [168, 108] },
      { id: 'ax0', kind: 'organ', color: '#facc15', d: `${blob(142, 114, 3, 3)} ${blob(150, 110, 3, 3)} ${blob(158, 114, 3, 3)}`, goneAt: 2 },
      { id: 'fis0', kind: 'label', d: '', goneAt: 2, labelUntil: 1, pin: [150, 142], label: 'Ildo koroidea', labelAt: [92, 146] },
      { id: 'hyal0', kind: 'organ', group: 'meso', d: blob(150, 128, 6.5, 6.5), goneAt: 3, labelUntil: 2, node: 'me-hialoidea', label: 'Arteria hialoidea', labelAt: [208, 134], pin: [150, 128] },

      // Beat 2+: mature round optic nerve packed with axon fascicles + central retinal artery & vein
      { id: 'nerve2', kind: 'organ', color: C.neuroLight, d: blob(150, 96, 42, 42), at: 2, node: 'ne-nerbioa', label: 'Ikusmen nerbioa (II)', sub: 'geruzak fusionatuta', labelAt: [92, 56], pin: [122, 68] },
      { id: 'rim2', group: 'neuro', width: 5.5, d: blob(150, 96, 42, 42), at: 2 },
      {
        id: 'axons', kind: 'organ', group: 'neuro',
        d: `${blob(134, 72, 4.5, 4.5)} ${blob(150, 66, 4.5, 4.5)} ${blob(166, 72, 4.5, 4.5)} ${blob(122, 92, 4.5, 4.5)} ${blob(178, 92, 4.5, 4.5)} ${blob(128, 114, 4.5, 4.5)} ${blob(150, 124, 4.5, 4.5)} ${blob(172, 114, 4.5, 4.5)} ${blob(134, 88, 3.5, 3.5)} ${blob(166, 88, 3.5, 3.5)} ${blob(140, 112, 3.5, 3.5)} ${blob(160, 112, 3.5, 3.5)}`,
        at: 2, label: 'Zelula ganglionarren axoiak', sub: 'nerbioa betetzen', labelAt: [92, 124], pin: [128, 114],
      },
      { id: 'vessel-sheath', kind: 'organ', color: C.white, d: blob(150, 96, 12, 10), at: 3 },
      { id: 'centA', kind: 'organ', group: 'meso', d: blob(155, 96, 5, 5), at: 3, node: 'me-erdikoak', label: 'Erretinaren erdiko arteria', sub: 'a. hialoidearen tokian', labelAt: [208, 76], pin: [156, 96] },
      { id: 'centV', kind: 'organ', color: C.vein, d: blob(145, 96, 5, 5), at: 3, node: 'me-erdikoak', label: 'Erretinaren erdiko zaina', labelAt: [208, 124], pin: [145, 96] },
    ],
    rules: [
      { at: 0, text: 'Hasieran pedikuluak ildo koroidea, arteria hialoidea eta axoi gutxi ditu' },
      { at: 1, text: 'Ikusmen nerbioa (II) = zelula ganglionarren axoiak batuta' },
      { at: 2, text: 'Axoiak ugaritu → kanpoko eta barneko geruzak fusionatu' },
      { at: 3, text: 'Arteria hialoidearen tokian: erretinaren erdiko arteria eta zaina' },
    ],
  },
];

/** Names stacked so none overlaps in the simulator's Eskema panel too (the slides also spread them per beat). */
export const PLATES_24: StagePlate[] = RAW.map(studyPlate).map((pl) => ({ ...pl, parts: spreadLabels(pl.parts) }));
