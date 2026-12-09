import type { PlatePart, PlateView, StagePlate } from '@/content/sim-scheme';

/**
 * Topic 22 (the eye, id 24) stage drawings for «Apunte bisualak» (300 × 190 frame, midline x = 150,
 * names in the side gutters x ≤ 92 / x ≥ 208). Colours follow the Langman germ-layer palette:
 * neuroectoderm #3a5fd9, surface ectoderm #7aa7f5, neural crest #2dd4bf, paraxial mesoderm #e0363f.
 */

const C = {
  neuro: '#3a5fd9',
  neuroLight: '#b4c6f7',
  ecto: '#7aa7f5',
  ectoLight: '#d5e4fc',
  crest: '#2dd4bf',
  crestDeep: '#0f9488',
  meso: '#e0363f',
  mesoLight: '#f6c2c5',
  pigment: '#8b5e3c',
  vitreous: '#f7d9c4',
  aqueous: '#c9f2db',
  posteriorCh: '#fce9a8',
  cornea: '#cfe5ff',
  sclera: '#e5e0d8',
  choroid: '#d97b7b',
  wall: '#b9b0a4',
  wallFill: '#efe9df',
  light: '#f59e0b',
  vein: '#3b82f6',
  cataract: '#c9c4b8',
};

const blob = (cx: number, cy: number, rx: number, ry: number) => {
  const k = ry * 1.33;
  return `M${cx - rx},${cy} C${cx - rx},${cy - k} ${cx + rx},${cy - k} ${cx + rx},${cy} C${cx + rx},${cy + k} ${cx - rx},${cy + k} ${cx - rx},${cy} Z`;
};

const SAG_EYE: PlateView = { name: 'Ebaketa sagitala (eskuineko begia)', top: 'goikoa', left: 'atzea (nerbioa)', right: 'aurrea (kornea)' };
const TRANS_FORE: PlateView = { name: 'Prosentzefaloaren zeharkako ebaketa', top: 'dortsala goian', left: 'eskuina', right: 'ezkerra' };
const CUP_LAT: PlateView = { name: 'Ikusmen kopa (eskuina)', top: 'goikoa', left: 'erdialdea', right: 'kanpoaldea' };
const LENS_SAG: PlateView = { name: 'Kristalinoaren ebaketa sagitala', top: 'goikoa', left: 'atzea (kopa)', right: 'aurrea (ekto.)' };
const RET_CROSS: PlateView = { name: 'Erretinaren zeharkako ebaketa', top: 'goikoa', left: 'kanpoaldea (koroidea)', right: 'barnealdea (beirakara)' };
const STALK_X: PlateView = { name: 'Ikusmen pedikuluaren ebaketa', top: 'goikoa', left: 'atzea', right: 'aurrea' };

/** Quiet sagittal eyeball base: optic nerve left (x=96..114), globe center (148,96), cornea right (x=194..202). */
const eyeShell = (): PlatePart[] => [
  { id: 'bg-nerve', kind: 'organ', color: '#e9e2d6', d: 'M98,86 L118,86 L118,106 L98,106 Z' },
  { id: 'bg-sclera', kind: 'organ', color: C.sclera, d: blob(148, 96, 46, 46) },
  { id: 'bg-vit', kind: 'organ', color: C.vitreous, d: blob(148, 96, 36, 36) },
  { id: 'bg-cornea', kind: 'organ', color: C.cornea, d: 'M184,68 C202,78 202,114 184,124 C190,110 190,82 184,68 Z' },
  { id: 'bg-lens', kind: 'organ', color: C.ectoLight, d: blob(174, 96, 8, 16) },
];

export const PLATES_24: StagePlate[] = [
  /* ═══════════════ 1 · Sarrera: hiru geruza eta jatorriak ═══════════════ */
  {
    stage: 'sarrera',
    title: 'Begia: hiru geruza eta jatorriak',
    view: SAG_EYE,
    tree: [],
    parts: [
      { id: 'nerve', group: 'neuro', width: 8, d: 'M96,96 L114,96', labelFrom: 3, label: 'Ikusmen nerbioa (II)', labelAt: [92, 102], pin: [104, 96] },
      { id: 'sclera', kind: 'organ', group: 'crest', d: blob(148, 96, 46, 46), label: 'Esklerotika', sub: 'kanpokoa, gogorrena', labelAt: [92, 36], pin: [130, 56] },
      { id: 'choroid', kind: 'organ', group: 'meso', d: blob(148, 96, 41, 41), label: 'Koroidea / ubea', sub: 'tartekoa (baskularra)', labelAt: [92, 68], pin: [122, 72] },
      { id: 'retina', kind: 'organ', group: 'neuro', d: blob(148, 96, 36, 36), label: 'Erretina', sub: 'barnekoa · neuroekt.', labelAt: [92, 146], pin: [126, 122] },
      { id: 'vit', kind: 'organ', color: C.vitreous, d: blob(148, 96, 32, 32) },
      { id: 'cornea', group: 'ecto', width: 5, d: 'M186,66 C202,80 202,112 186,126', labelFrom: 1, label: 'Kornea', sub: 'gardena · ekto + gandorra', labelAt: [208, 52], pin: [196, 84] },
      { id: 'iris', group: 'crest', width: 4, d: 'M184,74 L184,88 M184,104 L184,118', labelFrom: 4, label: 'Irisa', labelAt: [208, 128], pin: [184, 112] },
      { id: 'lens', kind: 'organ', group: 'ecto', d: blob(174, 96, 8, 15), labelFrom: 1, label: 'Kristalinoa', sub: 'azaleko ektodermoa', labelAt: [208, 160], pin: [174, 102] },
      { id: 'light', kind: 'flow', color: C.light, d: 'M204,96 L118,96', at: 1, label: 'Argi izpiak', sub: 'erretinara', labelAt: [208, 96], pin: [192, 96] },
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
      { id: 'head', kind: 'organ', color: C.wallFill, d: 'M150,22 C112,22 98,64 100,108 C102,148 122,168 150,168 C178,168 198,148 200,108 C202,64 188,22 150,22 Z' },
      { id: 'ecto', group: 'ecto', width: 4, d: 'M150,22 C112,22 98,64 100,108 C102,148 122,168 150,168 C178,168 198,148 200,108 C202,64 188,22 150,22 Z', label: 'Azaleko ektodermoa', labelAt: [208, 34], pin: [182, 40] },
      { id: 'pros', kind: 'organ', color: C.neuroLight, d: blob(150, 74, 20, 34), label: 'Prosentzefaloa', sub: 'dientzefaloa', labelAt: [92, 34], pin: [138, 52] },

      { id: 'grooves', group: 'neuro', width: 6, d: 'M134,88 L120,96 M166,88 L180,96', goneAt: 1, labelUntil: 0, node: 'ne-ildoak', label: 'Ikusmen ildoak', sub: '22. eguna', labelAt: [92, 96], pin: [124, 94] },
      { id: 'vesL', kind: 'organ', group: 'neuro', d: blob(116, 98, 12, 13), at: 1, goneAt: 3, labelUntil: 2, node: 'ne-xixkua', label: 'Ikusmen xixkuak', labelAt: [92, 96], pin: [116, 98] },
      { id: 'vesR', kind: 'organ', group: 'neuro', d: blob(184, 98, 12, 13), at: 1, goneAt: 3, node: 'ne-xixkua' },

      { id: 'plakL', group: 'ecto', width: 7, d: 'M100,88 C98,98 98,106 100,112', at: 2, goneAt: 3, labelUntil: 2, node: 'ec-plakoda', label: 'Kristalinoaren plakoda', sub: 'EZ begi plakoda', labelAt: [208, 96], pin: [198, 98] },
      { id: 'plakR', group: 'ecto', width: 7, d: 'M200,88 C202,98 202,106 200,112', at: 2, goneAt: 3, node: 'ec-plakoda' },

      { id: 'cupL', group: 'neuro', width: 6, d: 'M108,82 C124,84 126,112 108,114', at: 3, node: 'ne-kopa', label: 'Ikusmen kopa', labelAt: [92, 84], pin: [116, 86] },
      { id: 'cupR', group: 'neuro', width: 6, d: 'M192,82 C176,84 174,112 192,114', at: 3, node: 'ne-kopa' },
      { id: 'pitL', kind: 'organ', group: 'ecto', d: blob(108, 98, 6, 8), at: 3, node: 'ec-plakoda', label: 'Kristalinoaren hobitxoa', labelAt: [208, 98], pin: [192, 98] },
      { id: 'pitR', kind: 'organ', group: 'ecto', d: blob(192, 98, 6, 8), at: 3, node: 'ec-plakoda' },

      { id: 'stalk', group: 'neuro', width: 5, d: 'M122,98 L136,96 M164,96 L178,98', at: 4, node: 'ne-pedikulu', label: 'Ikusmen pedikulua', sub: 'koparen oina', labelAt: [92, 134], pin: [128, 97] },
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
    views: [{ at: 4, view: STALK_X }, { at: 5, view: CUP_LAT }],
    tree: ['ne-kopa', 'ec-xixkua', 'me-hialoidea'],
    parts: [
      // Cup view (beats 0–3, and beat 5)
      { id: 'ped', group: 'neuro', width: 10, d: 'M102,96 L128,96', goneAt: 4, alsoAt: [5], node: 'ne-pedikulu', label: 'Ikusmen pedikulua', labelAt: [92, 96], pin: [112, 96] },
      { id: 'outer', group: 'neuro', width: 5, d: 'M126,86 C140,42 186,44 190,72 M126,106 C140,150 186,148 190,120', goneAt: 4, alsoAt: [5], node: 'ne-kopa', label: 'Kanpoko geruza', labelAt: [92, 50], pin: [148, 56] },
      { id: 'inner', group: 'neuro', width: 6, d: 'M132,90 C144,54 178,56 184,74 M132,102 C144,138 178,136 184,118', goneAt: 4, alsoAt: [5], node: 'ne-kopa', label: 'Barneko geruza', labelAt: [208, 48], pin: [172, 64] },
      { id: 'space', kind: 'label', d: '', goneAt: 4, alsoAt: [5], pin: [158, 58], label: 'Erretinaren barneko eremua', sub: 'galduko da', labelAt: [92, 22] },

      { id: 'lensV', kind: 'organ', group: 'ecto', d: blob(184, 96, 13, 17), at: 1, goneAt: 4, alsoAt: [5], node: 'ec-xixkua', label: 'Kristalino-xixkua', sub: '5. astea', labelAt: [208, 96], pin: [188, 96] },
      { id: 'fissure', kind: 'thin', color: C.meso, width: 3, d: 'M106,104 L168,134', at: 2, goneAt: 4, labelUntil: 3, label: 'Ildo koroidea', sub: 'behetik irekita', labelAt: [92, 148], pin: [138, 120] },
      { id: 'hyal', group: 'meso', width: 3.5, d: 'M104,114 C126,112 146,104 172,98', at: 3, goneAt: 4, alsoAt: [5], node: 'me-hialoidea', label: 'Arteria hialoidea', sub: 'kristalinoa odoleztatu', labelAt: [208, 146], pin: [156, 104] },
      { id: 'closed', kind: 'label', d: '', at: 5, pin: [144, 134], label: 'Ildo koroidea itxita', sub: '7. astea', labelAt: [92, 156] },

      // Beat 4: stalk cross-section
      { id: 'st-out', group: 'neuro', width: 5, d: 'M140,126 C116,120 116,66 150,66 C184,66 184,120 160,126', at: 4, goneAt: 5, labelUntil: 4, label: 'Pedikuluaren kanpoko geruza', labelAt: [92, 62], pin: [128, 76] },
      { id: 'st-in', group: 'neuro', width: 5, d: 'M140,126 C130,96 170,96 160,126', at: 4, goneAt: 5, labelUntil: 4, label: 'Pedikuluaren barneko geruza', labelAt: [208, 92], pin: [164, 106] },
      { id: 'st-art', kind: 'organ', group: 'meso', d: blob(150, 122, 6, 6), at: 4, goneAt: 5, labelUntil: 4, label: 'Arteria hialoidea', sub: 'ildo koroidean', labelAt: [208, 136], pin: [150, 122] },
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
      { id: 'cup', group: 'neuro', width: 6, d: 'M120,44 C104,70 104,122 120,148', label: 'Ikusmen kopa', labelAt: [92, 54], pin: [112, 68] },
      { id: 'ecto', group: 'ecto', width: 4, d: 'M194,26 L194,166', label: 'Azaleko ektodermoa', labelAt: [208, 36], pin: [194, 42] },

      { id: 'plak0', group: 'ecto', width: 8, d: 'M194,76 C182,84 182,108 194,116', goneAt: 1, labelUntil: 0, node: 'ec-plakoda', label: 'Kristalinoaren plakoda', labelAt: [208, 96], pin: [186, 96] },
      { id: 'ves1', kind: 'organ', color: C.ectoLight, d: blob(152, 96, 26, 30), at: 1, node: 'ec-xixkua', label: 'Kristalinoaren xixkua', sub: '5. astea · hutsik', labelAt: [92, 138], pin: [136, 118], renamed: { at: 3, label: 'Kristalino trinkoa', sub: '7. astea' } },
      { id: 'vesRim', group: 'ecto', width: 3.5, d: blob(152, 96, 26, 30), at: 1 },

      { id: 'fib2', group: 'ecto', width: 2.5, d: 'M130,82 L152,82 M127,90 L156,90 M127,98 L156,98 M130,106 L152,106', at: 2, goneAt: 3, labelUntil: 2, label: 'Hasierako zuntzak', sub: 'atzeko hormatik aurrera', labelAt: [208, 96], pin: [148, 94] },
      { id: 'fib3', group: 'ecto', width: 2.5, d: 'M132,76 L172,76 M128,84 L176,84 M126,92 L178,92 M126,100 L178,100 M128,108 L176,108 M132,116 L172,116', at: 3, node: 'ec-kristalinoa', label: 'Hasierako zuntzak', sub: 'aurreko hormaraino', labelAt: [208, 76], pin: [164, 84] },
      { id: 'sec4', kind: 'thin', color: C.neuro, width: 2, d: 'M152,70 C170,74 170,118 152,122 M152,70 C134,74 134,118 152,122', at: 4, label: 'Zuntz sekundarioak', sub: 'bizitza osoan', labelAt: [208, 118], pin: [164, 108] },
      { id: 'cat5', kind: 'organ', color: C.cataract, d: blob(152, 96, 16, 18), at: 5, label: 'Katarata (opakoa)', sub: 'gardentasuna galduta', labelAt: [208, 156], pin: [156, 106] },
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
    title: 'Erretina: pigmentua, neuroblastoak, ganglionarrak',
    view: RET_CROSS,
    tree: ['ne-pigmentu', 'ne-erretina', 'ne-ganglio'],
    parts: [
      { id: 'chor', kind: 'organ', color: C.mesoLight, d: 'M98,28 L112,28 L112,162 L98,162 Z', label: 'Koroidea', labelAt: [92, 42], pin: [105, 48] },
      { id: 'pig', kind: 'organ', color: C.pigment, d: 'M112,28 L124,28 L124,162 L112,162 Z', node: 'ne-pigmentu', label: 'Pigmentu geruza', sub: 'koparen kanpokoa', labelAt: [92, 96], pin: [118, 96] },
      { id: 'gap0', kind: 'organ', color: '#ffffff', d: 'M124,28 L134,28 L134,162 L124,162 Z', goneAt: 2, labelUntil: 1, label: 'Erretinaren barrunbea', sub: '9. astean desagertu', labelAt: [92, 148], pin: [129, 140] },

      { id: 'in0', kind: 'organ', color: C.neuroLight, d: 'M134,28 L178,28 L178,162 L134,162 Z', goneAt: 2, labelUntil: 0, label: 'Koparen barneko geruza', labelAt: [208, 42], pin: [158, 52] },
      { id: 'nb1', kind: 'label', d: '', at: 1, labelUntil: 2, pin: [156, 96], label: 'Neuroblastoak (5. astea)', sub: 'neuro-epitelioa', labelAt: [208, 96] },

      // Fused retina from beat 2+
      { id: 'outNB', kind: 'organ', color: '#9ab4f5', d: 'M124,28 L152,28 L152,162 L124,162 Z', at: 2, node: 'ne-erretina', labelFrom: 3, label: 'Kanpoko neuroblasto geruza', sub: '→ foto-hartzaileak', labelAt: [208, 46], pin: [138, 54] },
      { id: 'inNB', kind: 'organ', color: '#6b91ec', d: 'M152,28 L178,28 L178,162 L152,162 Z', at: 2, node: 'ne-erretina', labelFrom: 3, label: 'Barneko neuroblasto geruza', labelAt: [208, 86], pin: [164, 86] },
      { id: 'gang', kind: 'organ', group: 'neuro', d: `${blob(182, 52, 5, 5)} ${blob(182, 82, 5, 5)} ${blob(182, 112, 5, 5)} ${blob(182, 142, 5, 5)}`, at: 5, node: 'ne-ganglio', label: 'Zelula ganglionarrak', sub: 'ez dira erregeneratzen', labelAt: [208, 126], pin: [182, 112] },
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
      { id: 'rods', kind: 'organ', color: '#6b7280', d: `${blob(126, 48, 8, 4)} ${blob(126, 98, 8, 4)} ${blob(126, 146, 8, 4)}`, node: 'ne-foto', label: 'Bastoiak', sub: 'zuri-beltz · gauez', labelAt: [92, 96], pin: [124, 98] },
      { id: 'coneR', kind: 'organ', color: '#e0363f', d: 'M118,66 L134,72 L118,78 Z', node: 'ne-foto' },
      { id: 'coneG', kind: 'organ', color: '#2f9e6e', d: 'M118,116 L134,122 L118,128 Z', node: 'ne-foto', label: 'Konoak (3 familia)', sub: 'koloreak · egunez', labelAt: [92, 138], pin: [124, 122] },
      { id: 'coneB', kind: 'organ', color: '#3a5fd9', d: 'M118,154 L134,158 L118,162 Z', node: 'ne-foto' },

      { id: 'light', kind: 'flow', color: C.light, d: 'M198,38 L122,38', at: 2, label: 'Argia (erretina gardena)', labelAt: [208, 36], pin: [182, 38] },
      { id: 'bip', kind: 'organ', group: 'ecto', d: `${blob(156, 62, 6, 5)} ${blob(156, 102, 6, 5)} ${blob(156, 138, 6, 5)}`, at: 3, node: 'ne-bipolar', label: 'Zelula bipolarrak', sub: 'barneko nukleo geruza', labelAt: [208, 82], pin: [158, 100] },
      { id: 'gang', kind: 'organ', group: 'neuro', d: `${blob(182, 74, 6, 5)} ${blob(182, 122, 6, 5)}`, at: 3, node: 'ne-ganglio', label: 'Zelula ganglionarrak', sub: '→ II. nerbioa', labelAt: [208, 124], pin: [184, 122] },
      { id: 'syn', kind: 'thin', color: C.neuro, width: 2, d: 'M134,72 L150,62 M134,98 L150,102 M134,122 L150,138 M162,64 L176,74 M162,104 L176,120 M162,136 L176,124', at: 3 },
      { id: 'dalt', kind: 'label', d: '', at: 4, pin: [126, 72], label: 'Kono familia galduta', sub: '→ daltonismoa (Ishihara)', labelAt: [208, 162] },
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
      { id: 'chor', group: 'meso', width: 6, d: 'M182,66 C164,46 112,52 108,96 C112,140 164,146 182,126', node: 'cr-ubea', label: 'Koroidea (atzeko 7/8)', sub: 'geruza baskularra', labelAt: [92, 52], pin: [120, 64] },
      { id: 'ret', group: 'neuro', width: 3.5, d: 'M178,70 C162,54 118,58 114,96 C118,134 162,138 178,122', at: 1, label: 'Erretina (odoleztatua)', labelAt: [92, 134], pin: [120, 120] },
      { id: 'cil', kind: 'organ', group: 'crest', d: `${blob(182, 70, 5, 6)} ${blob(182, 122, 5, 6)}`, label: 'Gorputz + muskulu ziliarra', sub: 'makurdura aldatu', labelAt: [208, 56], pin: [184, 70] },
      { id: 'iris', group: 'crest', width: 4, d: 'M184,76 L184,88 M184,104 L184,116', label: 'Irisa', labelAt: [208, 124], pin: [184, 112] },
      { id: 'lens', kind: 'organ', group: 'ecto', d: blob(174, 96, 8, 15), at: 2, label: 'Kristalinoa', labelAt: [208, 92], pin: [176, 96] },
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
      { id: 'ret', group: 'neuro', width: 3, d: 'M182,70 C162,52 116,58 112,96 C116,134 162,140 182,122', label: 'Ikusmen koparen muturrak', labelAt: [92, 56], pin: [148, 58] },
      { id: 'lens', kind: 'organ', group: 'ecto', d: blob(172, 96, 9, 16), at: 2, label: 'Kristalinoa', sub: 'niniaren atzean', labelAt: [92, 134], pin: [168, 102] },
      { id: 'iris', group: 'crest', width: 6, d: 'M184,70 L184,88 M184,104 L184,122', node: 'cr-ubea', label: 'Irisa (koloreduna)', labelAt: [208, 56], pin: [184, 78] },
      { id: 'pupil', kind: 'label', d: '', at: 1, pin: [184, 96], label: 'Begi ninia', sub: 'erdiko zuloa', labelAt: [208, 96] },
      { id: 'musc', group: 'neuro', width: 3, d: 'M182,84 L182,90 M182,102 L182,108', at: 3, node: 'ne-iris-m', label: 'Irisaren muskuluak', sub: 'autonomoak · neuroekt.', labelAt: [208, 136], pin: [182, 106] },
      { id: 'light', kind: 'flow', color: C.light, d: 'M204,96 L154,96', at: 4, label: 'Argi gutxi → dilatatu', sub: 'argi asko → uzkurtu', labelAt: [92, 96], pin: [164, 96] },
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
      { id: 'extm', group: 'meso', width: 5, d: 'M118,44 L154,48 M118,148 L154,144', at: 5, node: 'me-kanpomusk', label: 'Kanpoko muskuluak', sub: 'borondatezkoak (III, IV, VI)', labelAt: [92, 34], pin: [136, 46] },
      { id: 'vret', group: 'neuro', width: 4, d: 'M166,58 C134,54 112,72 112,96 C112,120 134,138 166,134', at: 6, label: 'Ikusmen erretina (4/5)', sub: 'ganglionarrekin', labelAt: [92, 96], pin: [112, 96] },
      { id: 'bret', group: 'neuro', width: 2.5, d: 'M166,58 L182,70 M166,134 L182,122', at: 6, node: 'ne-itsua', label: 'Erretina itsua (1/5)', sub: 'ganglionarrik ez', labelAt: [92, 150], pin: [172, 130] },

      { id: 'cil', kind: 'organ', group: 'crest', d: `${blob(180, 68, 6, 7)} ${blob(180, 124, 6, 7)}`, node: 'cr-ubea', label: 'Gorputz + muskulu ziliarra', sub: 'begetatiboa', labelAt: [208, 42], pin: [182, 68] },
      { id: 'zon', kind: 'thin', color: '#7a7066', width: 2, d: 'M178,74 L174,82 M182,74 L176,82 M178,118 L174,110 M182,118 L176,110', at: 1, label: 'Euspen lotailua', sub: 'tiratu → argaldu', labelAt: [208, 76], pin: [178, 78] },
      { id: 'lens', kind: 'organ', group: 'ecto', d: blob(172, 96, 8, 15), at: 1 },
      { id: 'aq', kind: 'flow', color: C.crestDeep, d: 'M182,74 C188,82 190,94 192,102', at: 3, label: 'Humore urtsua', sub: 'atzeko → ninia → aurreko', labelAt: [208, 114], pin: [190, 96] },
      { id: 'sch', kind: 'organ', color: C.vein, d: `${blob(188, 66, 2.5, 2.5)} ${blob(188, 126, 2.5, 2.5)}`, at: 4, label: 'Berxurgapena (ertzak)', sub: '→ zain sistema', labelAt: [208, 156], pin: [188, 126] },
    ],
    rules: [
      { at: 1, text: 'Euspen lotailua: tiratu → kristalinoa argaldu · gutxiago → kurbadura handiago' },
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
      { id: 'scl', group: 'crest', width: 7, d: 'M184,66 C166,44 106,48 102,96 C106,144 166,148 184,126', node: 'cr-esklero', label: 'Esklerotika', sub: 'exoeskeletoa · zuria', labelAt: [92, 64], pin: [114, 68] },
      { id: 'cor', group: 'ecto', width: 6, d: 'M184,66 C202,80 202,112 184,126', at: 1, node: 'ec-kornea', label: 'Kornea', sub: 'gardena · ekto + gandorra', labelAt: [208, 64], pin: [196, 82] },
      { id: 'light', kind: 'flow', color: C.light, d: 'M206,96 L180,96', at: 1 },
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
      { id: 'chor', group: 'crest', width: 4, d: 'M180,68 C162,50 112,56 108,96 C112,136 162,142 180,124', labelFrom: 3, label: 'Koroidea', labelAt: [92, 46], pin: [124, 62] },
      { id: 'ret', group: 'neuro', width: 3.5, d: 'M176,72 C160,56 118,62 114,96 C118,130 160,136 176,120', goneAt: 4, labelUntil: 3, labelFrom: 3, label: 'Erretina', labelAt: [92, 146], pin: [124, 126] },
      { id: 'retDet', group: 'neuro', width: 3.5, d: 'M176,72 C160,56 128,68 126,96 C118,130 160,136 176,120', at: 4, label: 'Erretinaren desprendimendua', sub: 'koroidetik askatuta', labelAt: [92, 148], pin: [126, 90] },

      { id: 'hyal', group: 'meso', width: 3.5, d: 'M98,96 L166,96', goneAt: 1, node: 'me-hialoidea', label: 'Arteria hialoidea', sub: 'desagertu → hodi hialoidea', labelAt: [208, 48], pin: [148, 96] },
      { id: 'canal', kind: 'label', d: '', at: 1, pin: [148, 96], label: 'Hodi hialoidea', sub: 'marka gorputz beirakarean', labelAt: [208, 96] },
      { id: 'centA', group: 'meso', width: 2.5, d: 'M98,94 L114,94 C118,76 138,66 154,64 M114,94 C118,112 138,124 154,126', at: 2, node: 'me-erdikoak', label: 'Erretinaren erdiko a. + z.', sub: 'erretinaren gainetik', labelAt: [92, 96], pin: [106, 94] },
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
      { id: 'mes', kind: 'organ', color: C.mesoLight, d: 'M152,32 L188,32 L188,160 L152,160 Z', goneAt: 1, labelUntil: 0, label: 'Mesenkima', sub: 'bakuolizazioa (apoptosia)', labelAt: [208, 52], pin: [172, 62] },
      { id: 'cup', group: 'neuro', width: 5, d: 'M112,42 C136,44 154,54 162,76 M112,150 C136,148 154,138 162,116', label: 'Ikusmen kopa / irisa', labelAt: [92, 50], pin: [144, 54] },
      { id: 'lens', kind: 'organ', group: 'ecto', d: blob(138, 96, 16, 26), label: 'Kristalinoa', sub: 'gardena', labelAt: [92, 104], pin: [134, 98] },
      { id: 'cor', group: 'ecto', width: 5, d: 'M184,34 C198,64 198,128 184,158', node: 'ec-kornea', label: 'Kornea', sub: 'odoleztatu gabea', labelAt: [208, 44], pin: [192, 62] },

      { id: 'vac0', kind: 'organ', color: C.aqueous, d: blob(172, 96, 7, 16), goneAt: 1, labelUntil: 0, node: 'me-ganbara', label: 'Aurreko ganbararen hasikina', labelAt: [208, 98], pin: [172, 96] },
      { id: 'ant1', kind: 'organ', color: C.aqueous, d: 'M164,52 C186,62 188,130 164,140 C158,116 158,76 164,52 Z', at: 1, node: 'me-ganbara', label: 'Aurreko ganbara', sub: 'kornea ↔ kristalinoa', labelAt: [208, 96], pin: [174, 96] },
      { id: 'pmem', group: 'meso', width: 3.5, d: 'M160,76 L160,116', at: 2, goneAt: 3, label: 'Begi-niniaren mintza', sub: 'endekatu → zuloa', labelAt: [92, 152], pin: [160, 108] },
      { id: 'light', kind: 'flow', color: C.light, d: 'M204,96 L112,96', at: 3, label: 'Argiaren bidea libre', labelAt: [208, 148], pin: [182, 96] },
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
      { id: 'antCh', kind: 'organ', color: C.aqueous, d: 'M184,70 C198,82 198,110 184,122 L180,114 L180,78 Z', node: 'me-ganbara', label: 'Aurreko ganbara', sub: 'kornea–irisa–kristalinoa', labelAt: [208, 44], pin: [188, 82] },
      { id: 'postCh', kind: 'organ', color: C.posteriorCh, d: 'M176,74 L183,76 L183,116 L176,118 Z', label: 'Atzeko ganbara', sub: 'irisaren azpian', labelAt: [208, 86], pin: [180, 86] },
      { id: 'vitLbl', kind: 'label', d: '', pin: [144, 96], label: 'Gorputz beirakara', sub: 'atzeko alde osoa', labelAt: [92, 46] },
      { id: 'iris', group: 'crest', width: 4, d: 'M183,74 L183,88 M183,104 L183,118' },
      { id: 'lens', kind: 'organ', group: 'ecto', d: blob(172, 96, 8, 15) },

      { id: 'aqFlow', kind: 'flow', color: C.crestDeep, d: 'M180,78 C184,92 190,104 188,122', at: 1, label: 'Humore urtsua', sub: 'gorputz ziliarra → ninia', labelAt: [208, 124], pin: [186, 102] },
      { id: 'sch', kind: 'organ', color: C.vein, d: `${blob(187, 68, 3, 3)} ${blob(187, 124, 3, 3)}`, at: 2, label: 'Schlemm hodia', sub: 'xurgapena → zain sistema', labelAt: [208, 162], pin: [187, 124] },
      { id: 'press', kind: 'flow', color: C.meso, d: 'M162,96 L118,96', at: 3, label: 'Glaukoma: presioa ↑', sub: 'zelula ganglionarrak hil', labelAt: [92, 102], pin: [136, 96] },
      { id: 'ret', group: 'neuro', width: 4, d: 'M176,70 C158,54 114,60 112,96 C114,132 158,138 176,122', at: 3, node: 'ne-ganglio', label: 'Itsumen eremua', sub: 'ez dira erregeneratzen', labelAt: [92, 152], pin: [118, 122] },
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
      { id: 'pig', group: 'neuro', width: 4, d: 'M178,70 C160,54 114,60 112,96 C114,132 160,138 178,122', at: 3, node: 'ne-pigmentu', label: 'Pigmentodun epitelioa', sub: 'gehiegizko argia hartu', labelAt: [92, 64], pin: [120, 68] },
      { id: 'alb', kind: 'label', d: '', at: 3, pin: [118, 122], label: 'Albinoak: pigmenturik ez', sub: 'betaurreko ilunak', labelAt: [92, 134] },

      { id: 'lid0', group: 'ecto', width: 6, d: 'M192,46 L198,66 M192,146 L198,126', goneAt: 1, labelUntil: 0, node: 'ec-betazalak', label: 'Bi tolespen (larruazala)', labelAt: [208, 56], pin: [196, 62] },
      { id: 'lid1', group: 'ecto', width: 6, d: 'M192,46 L202,94 M192,146 L202,98', at: 1, goneAt: 2, labelUntil: 1, node: 'ec-betazalak', label: '10. astea: batuta', labelAt: [208, 96], pin: [202, 96] },
      { id: 'lid2', group: 'ecto', width: 6, d: 'M192,46 L200,72 M192,146 L200,120', at: 2, node: 'ec-betazalak', label: '26. astea: irekita', sub: 'betazalak', labelAt: [208, 64], pin: [198, 68] },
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
      // Beat 0–1: open fissure + few axons + hyaloid artery
      { id: 'out0', group: 'neuro', width: 6, d: 'M138,142 C104,132 104,52 150,52 C196,52 196,132 162,142', goneAt: 2, labelUntil: 1, node: 'ne-pedikulu', label: 'Pedikuluaren kanpoko geruza', labelAt: [92, 52], pin: [120, 68] },
      { id: 'in0', group: 'neuro', width: 6, d: 'M138,142 C122,92 178,92 162,142', goneAt: 2, labelUntil: 1, label: 'Barneko geruza + axoi gutxi', labelAt: [208, 72], pin: [168, 108] },
      { id: 'fis0', kind: 'label', d: '', goneAt: 2, labelUntil: 1, pin: [150, 142], label: 'Ildo koroidea', labelAt: [92, 146] },
      { id: 'hyal0', kind: 'organ', group: 'meso', d: blob(150, 128, 7, 7), goneAt: 3, labelUntil: 2, node: 'me-hialoidea', label: 'Arteria hialoidea', labelAt: [208, 134], pin: [150, 128] },

      // Beat 2+: fused full optic nerve filled with axons
      { id: 'nerve2', kind: 'organ', color: C.neuroLight, d: blob(150, 96, 42, 42), at: 2, node: 'ne-nerbioa', label: 'Ikusmen nerbioa (II)', sub: 'geruzak fusionatuta', labelAt: [92, 56], pin: [122, 68] },
      { id: 'rim2', group: 'neuro', width: 5, d: blob(150, 96, 42, 42), at: 2 },
      {
        id: 'axons', kind: 'organ', group: 'neuro',
        d: `${blob(134, 76, 4, 4)} ${blob(150, 70, 4, 4)} ${blob(166, 76, 4, 4)} ${blob(126, 96, 4, 4)} ${blob(174, 96, 4, 4)} ${blob(134, 116, 4, 4)} ${blob(150, 122, 4, 4)} ${blob(166, 116, 4, 4)}`,
        at: 2, label: 'Zelula ganglionarren axoiak', sub: 'nerbioa betetzen', labelAt: [92, 124], pin: [130, 114],
      },
      { id: 'centA', kind: 'organ', group: 'meso', d: blob(155, 96, 5.5, 5.5), at: 3, node: 'me-erdikoak', label: 'Erretinaren erdiko arteria', sub: 'a. hialoidearen tokian', labelAt: [208, 76], pin: [156, 96] },
      { id: 'centV', kind: 'organ', color: C.vein, d: blob(144, 96, 5.5, 5.5), at: 3, node: 'me-erdikoak', label: 'Erretinaren erdiko zaina', labelAt: [208, 124], pin: [144, 96] },
    ],
    rules: [
      { at: 0, text: 'Hasieran pedikuluak ildo koroidea, arteria hialoidea eta axoi gutxi ditu' },
      { at: 1, text: 'Ikusmen nerbioa (II) = zelula ganglionarren axoiak batuta' },
      { at: 2, text: 'Axoiak ugaritu → kanpoko eta barneko geruzak fusionatu' },
      { at: 3, text: 'Arteria hialoidearen tokian: erretinaren erdiko arteria eta zaina' },
    ],
  },
];
