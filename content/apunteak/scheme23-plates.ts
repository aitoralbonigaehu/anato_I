import type { PlatePart, PlateView, StagePlate } from '@/content/sim-scheme';

/**
 * Topic 21 (the ear, id 23) stage drawings for «Apunte bisualak» (300 × 190 frame, midline x = 150,
 * names in the side gutters x ≤ 92 / x ≥ 208). Colours match the Langman germ-layer palette:
 * ecto #5b8def, crest #2dd4bf, endo #f2c14e, meso #ef4b4b.
 */

const C = {
  ecto: '#5b8def',
  ectoLight: '#b9d1fb',
  ectoDeep: '#3a5fd9',
  crest: '#2dd4bf',
  crestDeep: '#0f9488',
  endo: '#f2c14e',
  endoLight: '#fae4a8',
  meso: '#ef4b4b',
  mesoLight: '#f8c4c4',
  bone: '#dfd6c8',
  boneStroke: '#a99e8e',
  wall: '#b9b0a4',
  wallFill: '#efe9df',
  neural: '#9aaee0',
  endolymph: '#9ec5fb',
  perilymph: '#f7d8b5',
  gel: '#c8defa',
  otolith: '#8d7355',
  plug: '#6e7685',
  sound: '#e67e22',
};

const blob = (cx: number, cy: number, rx: number, ry: number) => {
  const k = ry * 1.33;
  return `M${cx - rx},${cy} C${cx - rx},${cy - k} ${cx + rx},${cy - k} ${cx + rx},${cy} C${cx + rx},${cy + k} ${cx - rx},${cy + k} ${cx - rx},${cy} Z`;
};

const CORONAL_R: PlateView = { name: 'Ebaketa koronala (eskuineko belarria)', top: 'burua goian', left: 'kanpoaldea', right: 'erdialdea' };
const TRANS_HEAD: PlateView = { name: 'Buruaren zeharkako ebaketa', top: 'dortsala goian', left: 'kanpoaldea (esk.)', right: 'erdialdea' };
const LAB_LAT: PlateView = { name: 'Mintzezko labirintoa (eskuina, kanpotik)', top: 'dortsala goian', left: 'atzea', right: 'aurrea' };
const COCH_CROSS: PlateView = { name: 'Koklearen zeharkako ebaketa', top: 'goikoa', left: 'kanpoaldea', right: 'erdialdea (modioloa)' };
const HEAR_SCH: PlateView = { name: 'Entzumenaren ibilbidea (eskema)', top: 'goikoa', left: 'kanpoaldea', right: 'koklearen muturra' };
const SENSORS: PlateView = { name: 'Orekaren erraiak (handituta)', top: 'goikoa', left: 'anpulua', right: 'makula' };
const AUR_LAT: PlateView = { name: 'Buruaren eskuineko alboa', top: 'goikoa', left: 'atzea', right: 'aurrea' };

/** Quiet head-section context for the embryonic ear (ectoderm on left, rhombencephalon on right, pharynx below). */
const headContext = (): PlatePart[] => [
  { id: 'ctx-mes', kind: 'organ', color: C.wallFill, d: 'M116,16 C100,48 100,140 116,178 L200,178 L200,16 Z' },
  { id: 'ctx-rhomb', kind: 'organ', color: C.neural, d: 'M200,24 C178,26 174,56 176,84 C178,100 188,108 200,110 Z', label: 'Erronbentzefaloa', labelAt: [208, 36], pin: [188, 46] },
  { id: 'ctx-noto', kind: 'organ', color: '#8f8498', d: blob(194, 124, 4, 4) },
];

export const PLATES_23: StagePlate[] = [
  /* ═══════════════ 1 · Sarrera: belarriaren hiru atalak ═══════════════ */
  {
    stage: 'sarrera',
    title: 'Belarria: kanpokoa, tartekoa, barnekoa',
    view: CORONAL_R,
    tree: [],
    parts: [
      { id: 'petrous', kind: 'organ', color: C.bone, d: 'M140,26 L202,38 L202,160 L144,168 L138,128 L142,84 Z', labelFrom: 3, label: 'Hezur tenporalaren harkaitza', labelAt: [208, 152], pin: [188, 140] },
      { id: 'auricle', kind: 'organ', group: 'ecto', d: 'M108,42 C96,42 94,76 96,104 C98,132 106,144 114,136 C116,120 112,110 112,96 C112,78 118,52 108,42 Z', labelFrom: 1, label: 'Belarriaren pabiloia', labelAt: [92, 52], pin: [102, 66] },
      { id: 'meatus', group: 'ecto', width: 9, d: 'M112,96 L144,96', labelFrom: 1, label: 'Kanpoko entzumen hodia', labelAt: [92, 96], pin: [126, 96] },
      { id: 'tymp', color: C.endo, width: 4, d: 'M144,82 L144,110', labelFrom: 1, label: 'Tinpano mintza', sub: 'kanpoko ↔ tarteko muga', labelAt: [92, 140], pin: [144, 108] },
      { id: 'cav', kind: 'organ', group: 'endo', d: 'M146,72 C154,66 168,68 170,80 L170,116 C164,122 152,122 146,114 Z', at: 0, labelFrom: 2, label: 'Tinpano kutxa', labelAt: [208, 118], pin: [160, 112] },
      { id: 'eust', group: 'endo', width: 4, d: 'M164,116 L196,168', at: 0, labelFrom: 2, label: 'Eustakioren tronpa', labelAt: [92, 172], pin: [176, 136] },
      { id: 'oss', group: 'crest', width: 4, d: 'M146,96 L154,84 L162,92 L172,92', at: 0, labelFrom: 2, label: 'Hezurtxoak', sub: 'mailua, ingudea, ointokia', labelAt: [208, 32], pin: [158, 86] },
      { id: 'canals', group: 'ecto', width: 3, d: 'M176,84 C172,62 188,60 188,78 C196,68 202,82 190,88', at: 0 },
      { id: 'cochlea', group: 'ecto', width: 4, d: 'M184,96 C198,96 202,114 190,116 C180,118 180,104 190,104', at: 0, labelFrom: 3, label: 'Barneko belarria', sub: 'harkaitzaren barnean', labelAt: [208, 82], pin: [194, 104] },
    ],
    rules: [
      { at: 0, text: 'Hiru atal: kanpoko belarria · tarteko belarria · barneko belarria' },
      { at: 1, text: 'Tinpano mintza: kanpoko eta tarteko belarrien arteko muga' },
      { at: 3, text: 'Barneko belarria: hezur tenporalaren harkaitzaren barnean' },
    ],
  },

  /* ═══════════════ 2 · Entzumen plakoda, hobitxoa eta xixkua ═══════════════ */
  {
    stage: 'entzumen-plakoda',
    title: 'Plakoda → hobitxoa → xixkua',
    view: TRANS_HEAD,
    tree: ['ec-plakoda', 'cr-root'],
    parts: [
      ...headContext(),
      { id: 'pharynx', kind: 'organ', group: 'endo', d: 'M200,138 L152,140 C142,142 142,158 152,160 L200,162 Z', label: 'Faringea', labelAt: [208, 152], pin: [180, 150] },
      { id: 'ecto0', group: 'ecto', width: 4, d: 'M116,16 C106,36 106,46 112,56 C122,62 122,74 112,80 C106,102 106,144 116,178', goneAt: 1, labelUntil: 0, label: 'Azaleko ektodermoa', labelAt: [92, 34], pin: [108, 36] },
      { id: 'plak', group: 'ecto', width: 8, d: 'M113,56 C122,62 122,74 113,80', goneAt: 1, labelUntil: 0, node: 'ec-plakoda', label: 'Entzumen plakoda', sub: '22. eguna', labelAt: [92, 70], pin: [118, 68] },

      { id: 'ecto1', group: 'ecto', width: 4, d: 'M116,16 C106,36 106,46 112,58 C126,58 136,52 144,68 C136,84 126,78 112,78 C106,102 106,144 116,178', at: 1, goneAt: 2 },
      { id: 'pit', kind: 'organ', color: C.ectoLight, d: blob(132, 68, 12, 10), at: 1, goneAt: 2, labelUntil: 1, node: 'ec-hobitxo', label: 'Entzumen hobitxoa', labelAt: [92, 68], pin: [132, 68] },
      { id: 'meslbl', kind: 'label', d: '', at: 1, node: 'me-root', pin: [152, 108], label: 'Mesenkima', labelAt: [92, 108] },

      { id: 'ecto2', group: 'ecto', width: 4, d: 'M116,16 C104,48 104,96 112,130 C122,136 122,146 112,152 C110,162 112,170 116,178', at: 2, label: 'Azaleko ektodermoa', labelAt: [92, 34], pin: [108, 40] },
      { id: 'ves', kind: 'organ', group: 'ecto', d: blob(144, 68, 12, 16), at: 2, node: 'ec-xixkua', label: 'Entzumen xixkua', labelAt: [92, 68], pin: [142, 68] },

      { id: 'gang-ec', kind: 'organ', group: 'ecto', d: blob(160, 64, 4, 5), at: 3, node: 'ec-xixku-zel', label: 'Xixkuko zelulak', labelAt: [208, 66], pin: [160, 64] },
      { id: 'gang-cr', kind: 'organ', group: 'crest', d: blob(166, 76, 6, 7), at: 3, node: 'cr-root', label: 'Gandor neurala → gongoila (VIII)', labelAt: [208, 94], pin: [166, 76] },

      { id: 'pouch', group: 'endo', width: 6, d: 'M152,146 L124,142', at: 4, node: 'en-poltsa', label: '1. faringe poltsa', labelAt: [208, 128], pin: [138, 144] },
      { id: 'cleft', group: 'ecto', width: 5, d: 'M112,136 L120,141', at: 4, node: 'ec-arraildura', label: '1. faringe arraildura', labelAt: [92, 144], pin: [116, 139] },
    ],
    rules: [
      { at: 0, text: '22. eguna (4. astea): azaleko ektodermoko lodigunea → entzumen plakoda' },
      { at: 2, text: 'Plakoda → hobitxoa → entzumen xixkua (ektodermotik askatuta)' },
      { at: 3, text: 'Gongoil estatoakustikoa = xixkuko zelulak + gandor neuraleko zelulak' },
      { at: 4, text: 'Aldi berean: 1. poltsa eta 1. arraildura hurbiltzen (tinpanoa)' },
    ],
  },

  /* ═══════════════ 3 · Utrikulua eta sakulua ═══════════════ */
  {
    stage: 'xixkuaren-atalak',
    title: 'Utrikulua, sakulua eta endolinfa luzakina',
    view: LAB_LAT,
    tree: ['ec-xixkua', 'ec-endoluz', 'ec-utr-atala', 'ec-sak-atala'],
    parts: [
      { id: 'ves0', kind: 'organ', group: 'ecto', d: blob(150, 108, 22, 32), goneAt: 2, labelUntil: 1, node: 'ec-xixkua', label: 'Entzumen xixkua', labelAt: [92, 108], pin: [140, 108] },
      { id: 'app1', group: 'ecto', width: 7, d: 'M146,78 L142,36', at: 1, goneAt: 4, labelUntil: 3, node: 'ec-endoluz', label: 'Endolinfa luzakina', sub: '28. eguna', labelAt: [208, 42], pin: [143, 52] },
      { id: 'utr2', kind: 'organ', group: 'ecto', d: blob(156, 86, 18, 18), at: 2, goneAt: 3, labelUntil: 2, node: 'ec-utr-atala', label: 'Utrikulu atala', sub: 'dortsala', labelAt: [208, 86], pin: [162, 86] },
      { id: 'sak2', kind: 'organ', group: 'ecto', d: blob(148, 134, 16, 18), at: 2, goneAt: 3, labelUntil: 2, node: 'ec-sak-atala', label: 'Sakulu atala', sub: 'bentrala', labelAt: [208, 136], pin: [152, 134] },

      { id: 'utr3', kind: 'organ', group: 'ecto', d: blob(162, 84, 18, 22), at: 3, node: 'ec-utrikulua', label: 'Utrikulua', sub: '30–31. eguna', labelAt: [208, 84], pin: [168, 84] },
      { id: 'sak3', kind: 'organ', group: 'ecto', d: blob(150, 146, 15, 20), at: 3, node: 'ec-sakulua', label: 'Sakulua', labelAt: [208, 150], pin: [156, 146] },
      { id: 'ductus', group: 'ecto', width: 4, d: 'M152,102 L150,128', at: 3, label: 'Hodi utrikulusakularra', labelAt: [208, 118], pin: [151, 115] },

      { id: 'ed4', group: 'ecto', width: 4, d: 'M150,114 C140,112 136,100 136,44', at: 4, node: 'ec-endohodi', label: 'Endolinfa hodia', labelAt: [92, 74], pin: [136, 72] },
      { id: 'es4', kind: 'organ', group: 'ecto', d: blob(136, 30, 8, 15), at: 4, node: 'ec-endohodi', label: 'Endolinfa zakua', labelAt: [92, 32], pin: [136, 30] },
    ],
    rules: [
      { at: 1, text: '28. eguna: xixkuaren mutur kranealean endolinfa luzakina' },
      { at: 2, text: 'Bi eremu: utrikulu atala (dortsala) + sakulu atala (bentrala)' },
      { at: 3, text: '30–31. eguna: utrikulua + sakulua, hodi utrikulusakularraz lotuta' },
      { at: 4, text: 'Endolinfa luzakinetik: endolinfa hodia + endolinfa zakua' },
    ],
  },

  /* ═══════════════ 4 · Bi labirintoak: endolinfa eta perilinfa ═══════════════ */
  {
    stage: 'labirintoak',
    title: 'Bi labirintoak: endolinfa eta perilinfa',
    view: LAB_LAT,
    tree: ['ec-xixkua', 'me-hezurlab'],
    parts: [
      { id: 'bony', kind: 'organ', color: C.bone, d: 'M150,24 C178,24 196,46 196,86 C196,126 184,168 150,168 C118,168 106,132 108,88 C110,48 124,24 150,24 Z', at: 1, node: 'me-hezurlab', label: 'Hezurrezko labirintoa', sub: 'babesa', labelAt: [208, 42], pin: [184, 52] },
      { id: 'peri', kind: 'organ', color: C.perilymph, d: 'M150,36 C170,36 184,54 184,88 C184,122 174,156 150,156 C126,156 118,126 120,88 C122,56 132,36 150,36 Z', at: 2, label: 'Perilinfa', sub: 'bi labirintoen artean', labelAt: [208, 96], pin: [176, 94] },
      { id: 'mem-utr', kind: 'organ', group: 'ecto', d: blob(156, 84, 15, 18), node: 'ec-utrikulua', label: 'Mintzezko labirintoa', sub: 'egitura bigunak', labelAt: [92, 92], pin: [146, 86] },
      { id: 'mem-sak', kind: 'organ', group: 'ecto', d: blob(148, 134, 13, 15), node: 'ec-sakulua' },
      { id: 'mem-d', group: 'ecto', width: 4, d: 'M152,100 L150,120 M150,110 C138,108 134,96 134,56', node: 'ec-endohodi' },
      { id: 'mem-sac', kind: 'organ', group: 'ecto', d: blob(134, 44, 7, 11), node: 'ec-endohodi', labelFrom: 3, label: 'Endolinfa zakua', sub: 'berxurgapena', labelAt: [92, 44], pin: [134, 44] },
      { id: 'endo-lbl', kind: 'label', d: '', pin: [152, 134], label: 'Endolinfa', sub: 'mintzezkoaren barnean', labelAt: [92, 142] },
      { id: 'reabs', kind: 'flow', color: C.ectoDeep, d: 'M134,36 C128,22 118,18 106,18', at: 3, label: '→ zain-sistemara', labelAt: [92, 18], pin: [116, 19] },
    ],
    rules: [
      { at: 0, text: 'Mintzezko labirintoa (biguna): barnean endolinfa' },
      { at: 1, text: 'Hezurrezko labirintoa: babesa eta euskarria' },
      { at: 2, text: 'Perilinfa = mintzezko eta hezurrezko labirintoen artean' },
      { at: 3, text: 'Endolinfaren atal bat endolinfa zakuan berxurgatu → zain-sistemara' },
    ],
  },

  /* ═══════════════ 5 · Sakulu-atala: koklea-hodia ═══════════════ */
  {
    stage: 'koklea-hodia',
    title: 'Koklea-hodia: 2,5 bira sakulutik',
    view: LAB_LAT,
    tree: ['ec-sakulua', 'ec-koklea'],
    parts: [
      { id: 'utr', kind: 'organ', color: C.ectoLight, d: blob(132, 34, 14, 12), label: 'Utrikulua', labelAt: [92, 32], pin: [126, 34] },
      { id: 'sak', kind: 'organ', group: 'ecto', d: blob(142, 64, 16, 15), node: 'ec-sakulua', label: 'Sakulua', labelAt: [92, 66], pin: [134, 64] },
      { id: 'bud0', group: 'ecto', width: 7, d: 'M144,78 C144,94 134,102 122,100', goneAt: 1, labelUntil: 0, node: 'ec-koklea', label: 'Ebaginazioa', sub: '6. astea', labelAt: [92, 108], pin: [132, 98] },
      { id: 'duct1', group: 'ecto', width: 5, d: 'M156,64 L168,64', at: 1, label: 'Hodi sakulukoklearra', labelAt: [208, 56], pin: [162, 64] },
      {
        id: 'coil', group: 'ecto', width: 7,
        d: 'M168,64 C178,86 178,136 164,156 C146,174 114,162 114,132 C114,104 140,94 156,108 C168,120 164,144 146,148 C132,150 124,134 132,122 C138,114 150,118 148,128 C147,134 140,134 140,128',
        at: 1, node: 'ec-koklea', label: 'Koklea-hodia', sub: '2,5 bira · 8. astea', labelAt: [208, 118], pin: [164, 118],
      },
      { id: 'axis', kind: 'thin', color: C.meso, width: 2.5, d: 'M142,92 L142,166', at: 2, node: 'me-modiolo', label: 'Modioloa', sub: 'hezurrezko ardatza', labelAt: [92, 152], pin: [142, 152] },
      { id: 'pyr', kind: 'label', d: '', at: 2, pin: [144, 128], label: 'Barraskiloa (koklea)', sub: 'piramide forma', labelAt: [208, 158] },
    ],
    rules: [
      { at: 0, text: '6. astea: sakuluaren beheko muturretik ebaginazioa' },
      { at: 1, text: '8. asterako: ardatz bertikalean 2,5 bira → koklea-hodia (endolinfa)' },
      { at: 2, text: 'Piramide forma (barraskiloa), erdian hezurrezko ardatza (modioloa)' },
    ],
  },

  /* ═══════════════ 6 · Koklea zeharka: arrapalak eta mintzak ═══════════════ */
  {
    stage: 'koklea-ebakia',
    title: 'Koklea zeharka: hiru hodi eta bi mintz',
    view: COCH_CROSS,
    tree: ['ec-koklea', 'ec-corti', 'me-arrapalak', 'me-modiolo'],
    parts: [
      { id: 'cart0', kind: 'organ', color: C.mesoLight, d: blob(150, 98, 52, 64), goneAt: 2, labelUntil: 1, label: 'Kartilagoa', sub: 'mesenkimatik', labelAt: [208, 36], pin: [176, 50] },
      { id: 'bone2', kind: 'organ', color: C.bone, d: blob(150, 98, 54, 68), at: 2, node: 'me-hezurlab', label: 'Hezurrezko labirintoa', labelAt: [208, 28], pin: [178, 42] },
      { id: 'sv', kind: 'organ', color: C.perilymph, d: 'M116,60 C130,36 174,36 188,68 C192,82 184,90 166,94 L112,68 Z', at: 1, node: 'me-arrapalak', label: 'Bestibulu-arrapala', sub: 'goian · perilinfa', labelAt: [208, 56], pin: [164, 58] },
      { id: 'st', kind: 'organ', color: C.perilymph, d: 'M112,118 L166,104 C184,108 192,118 188,132 C174,160 130,160 116,136 Z', at: 1, node: 'me-arrapalak', label: 'Tinpano-arrapala', sub: 'behean · perilinfa', labelAt: [208, 152], pin: [160, 144] },
      { id: 'mod', kind: 'organ', color: '#cfc3ae', d: 'M164,92 L202,86 L202,112 L164,106 Z', at: 2, node: 'me-modiolo', label: 'Modioloa (kolumela)', labelAt: [208, 92], pin: [192, 96] },

      { id: 'cd0', kind: 'organ', color: C.endolymph, d: blob(144, 98, 22, 16), goneAt: 3, labelUntil: 2, node: 'ec-koklea', label: 'Koklea-hodia', sub: 'endolinfa', labelAt: [92, 98], pin: [134, 98] },
      { id: 'cd3', kind: 'organ', color: C.endolymph, d: 'M112,68 L166,96 L166,102 L112,116 Z', at: 3, node: 'ec-koklea', label: 'Koklea-hodia', sub: 'hiruki · endolinfa', labelAt: [92, 92], pin: [130, 94] },

      { id: 'lig', kind: 'organ', color: C.meso, d: 'M102,64 L112,68 L112,116 L102,120 Z', at: 5, label: 'Lotailu kiribila', labelAt: [92, 118], pin: [106, 108] },
      { id: 'vm', group: 'ecto', width: 3.5, d: 'M112,68 L166,96', at: 4, label: 'Bestibulu mintza', sub: 'sabaia (mintzezkoa)', labelAt: [92, 52], pin: [136, 80] },
      { id: 'bm', group: 'ecto', width: 3.5, d: 'M112,116 L166,102', at: 4, label: 'Oinaldeko mintza', sub: 'zorua (mintzezkoa)', labelAt: [92, 146], pin: [132, 111] },

      { id: 'corti', kind: 'organ', color: C.ectoDeep, d: 'M126,112 C128,98 148,96 154,105 Z', at: 5, node: 'ec-corti', label: 'Corti erraia', sub: 'zelula ziliatuak', labelAt: [92, 172], pin: [140, 106] },
      { id: 'sgang', kind: 'organ', group: 'crest', d: blob(184, 100, 8, 6), at: 6, node: 'cr-kiribil', label: 'Gongoil kiribila', sub: '+ axoiak', labelAt: [208, 122], pin: [184, 100] },
      { id: 'axon', group: 'crest', width: 2.5, d: 'M146,106 L180,100', at: 6 },
    ],
    rules: [
      { at: 1, text: '10. astea: kartilagoaren bakuolizazioa → bestibulu- eta tinpano-arrapalak' },
      { at: 4, text: 'Dena hezurrezkoa sabaia (bestibulu mintza) eta zorua (oinaldeko mintza) izan ezik' },
      { at: 5, text: 'Benetako entzumen-erraia = Corti erraia (oinaldeko mintzean)' },
      { at: 7, text: 'Koklea-hodian endolinfa · bi arrapaletan perilinfa' },
    ],
  },

  /* ═══════════════ 7 · Nola entzuten dugu ═══════════════ */
  {
    stage: 'entzumena',
    title: 'Nola entzuten dugu: tinpanotik Cortira',
    view: HEAR_SCH,
    tree: ['ec-corti', 'cr-kiribil'],
    parts: [
      { id: 'meatus', group: 'ecto', width: 10, d: 'M96,94 L118,94', label: 'Kanpoko entzumen hodia', labelAt: [92, 126], pin: [106, 94] },
      { id: 'sound', kind: 'flow', color: C.sound, d: 'M94,94 L116,94', label: 'Soinu uhinak', labelAt: [92, 64], pin: [104, 94] },
      { id: 'tymp', color: C.endo, width: 4, d: 'M118,76 L118,112', label: 'Tinpano mintza', sub: 'uhin mekanikoa', labelAt: [92, 162], pin: [118, 110] },
      { id: 'vib', kind: 'thin', color: C.sound, width: 2, d: 'M114,80 C112,94 114,108 114,108 M122,80 C124,94 122,108 122,108', at: 1 },
      { id: 'oss', group: 'crest', width: 4.5, d: 'M120,94 L130,80 L138,88 L148,76', at: 2, label: 'Mailua → ingudea → ointokia', labelAt: [92, 32], pin: [132, 82] },
      { id: 'oval', color: C.crestDeep, width: 4, d: 'M150,66 L150,86', at: 2, label: 'Leiho obala', labelAt: [208, 32], pin: [150, 74] },

      { id: 'sv', kind: 'organ', color: C.perilymph, d: 'M152,62 L202,62 L202,86 L152,86 Z', at: 3, label: 'Bestibulu-arrapala (perilinfa)', labelAt: [208, 60], pin: [186, 72] },
      { id: 'st', kind: 'organ', color: C.perilymph, d: 'M152,110 L202,110 L202,134 L152,134 Z', at: 3, label: 'Tinpano-arrapala (perilinfa)', labelAt: [208, 134], pin: [186, 124] },
      { id: 'pflow', kind: 'flow', color: '#c47b2a', d: 'M154,74 L196,74 C200,98 200,122 196,122 L154,122', at: 3 },

      { id: 'cd', kind: 'organ', color: C.endolymph, d: 'M152,86 L196,86 L196,110 L152,110 Z', at: 4 },
      { id: 'vm', group: 'ecto', width: 3, d: 'M152,86 L196,86', at: 4, label: 'Bestibulu + oinaldeko mintzak', sub: 'artazi-mugimendua', labelAt: [208, 94], pin: [184, 86] },
      { id: 'bm', group: 'ecto', width: 3, d: 'M152,110 L196,110', at: 4 },
      { id: 'corti', kind: 'organ', color: C.ectoDeep, d: 'M162,110 C166,96 184,96 188,110 Z', at: 5, node: 'ec-corti', label: 'Endolinfa → Corti erraia', labelAt: [208, 166], pin: [176, 102] },
      { id: 'gang', kind: 'organ', group: 'crest', d: blob(176, 158, 10, 8), at: 6, node: 'cr-kiribil', label: 'Gongoil kiribila → VIII', labelAt: [92, 182], pin: [170, 158] },
      { id: 'syn', group: 'crest', width: 2.5, d: 'M176,110 L176,150', at: 6 },
    ],
    rules: [
      { at: 1, text: 'Soinu uhinak → tinpano mintza (uhin mekanikoa)' },
      { at: 2, text: 'Hezurtxoen katea → leiho obala → perilinfa mugitu' },
      { at: 4, text: 'Bi mintzek artazi-mugimenduak → endolinfa mugitu → Corti erraia' },
      { at: 6, text: 'Hezurrezkoak balira, ez lirateke mugituko eta ez genuke entzungo' },
    ],
  },

  /* ═══════════════ 8 · Hodi erdizirkularrak ═══════════════ */
  {
    stage: 'hodi-erdizirkularrak',
    title: 'Utrikulutik hiru hodi erdizirkular',
    view: LAB_LAT,
    tree: ['ec-utrikulua', 'ec-hodiak', 'ec-anpuluak', 'ec-makulak'],
    parts: [
      { id: 'utr', kind: 'organ', group: 'ecto', d: blob(148, 106, 18, 16), node: 'ec-utrikulua', label: 'Utrikulua', labelAt: [92, 114], pin: [138, 106] },
      { id: 'sak', kind: 'organ', color: C.ectoLight, d: blob(148, 146, 14, 14), node: 'ec-sakulua', label: 'Sakulua', labelAt: [92, 148], pin: [140, 146] },

      { id: 'flange0', kind: 'organ', color: C.ectoLight, d: 'M136,92 C110,60 124,26 150,40 C172,22 194,58 164,96 Z', goneAt: 2, labelUntil: 1, label: 'Ebaginazio zapalak', sub: '6. astea', labelAt: [92, 48], pin: [128, 54] },
      { id: 'fuse1', kind: 'organ', color: C.plug, d: `${blob(134, 62, 10, 12)} ${blob(166, 62, 10, 12)}`, at: 1, goneAt: 2, labelUntil: 1, label: 'Hormak erdian fusionatuta', labelAt: [208, 52], pin: [166, 62] },

      { id: 'ant', group: 'ecto', width: 5, d: 'M152,92 C152,66 156,34 172,38 C188,42 186,84 166,98', at: 2, node: 'ec-hodiak', labelFrom: 3, label: 'Aurrekoa / goikoa', labelAt: [208, 36], pin: [176, 42] },
      { id: 'post', group: 'ecto', width: 5, d: 'M152,92 C152,66 144,34 128,38 C112,42 114,84 134,98', at: 2, node: 'ec-hodiak', labelFrom: 3, label: 'Atzekoa', labelAt: [92, 36], pin: [124, 42] },
      { id: 'lat', group: 'ecto', width: 5, d: 'M134,104 C112,96 112,118 136,116', at: 2, node: 'ec-hodiak', labelFrom: 3, label: 'Albokoa (laterala)', sub: 'solte · 90°', labelAt: [92, 82], pin: [118, 104] },
      { id: 'com', group: 'ecto', width: 6, d: 'M152,92 L152,64', at: 3, label: 'Hodi komuna', labelAt: [208, 72], pin: [152, 74] },

      { id: 'amp', kind: 'organ', color: C.ectoDeep, d: `${blob(168, 96, 6, 5)} ${blob(132, 96, 6, 5)} ${blob(126, 114, 5, 4)}`, at: 4, node: 'ec-anpuluak', label: 'Anpuluak', sub: 'mutur batean bakarrik', labelAt: [208, 104], pin: [168, 96] },
      { id: 'mac', kind: 'organ', color: C.crest, d: `${blob(152, 108, 6, 4)} ${blob(150, 146, 5, 4)}`, at: 5, node: 'ec-makulak', label: 'Makulak / orbanak', sub: 'utrikuluan eta sakuluan', labelAt: [208, 146], pin: [152, 146] },
    ],
    rules: [
      { at: 0, text: '6. astea: utrikulutik ebaginazio zapalak (ez luzakinak)' },
      { at: 1, text: 'Hormak erdian fusionatu eta endekatu → muturretan hodiak' },
      { at: 3, text: '3 hodi perpendikular (90°): aurrekoa + atzekoa (hodi komuna), albokoa' },
      { at: 5, text: 'Oreka: anpuluak (hodietan) · makulak (utrikuluan eta sakuluan)' },
    ],
  },

  /* ═══════════════ 9 · Oreka: anpuluak eta makulak ═══════════════ */
  {
    stage: 'anpulua-makula',
    title: 'Anpulua (errotazioa) eta makula (tolespena)',
    view: SENSORS,
    tree: ['ec-anpuluak', 'ec-makulak'],
    parts: [
      // Left side: Ampulla (x: 98..146)
      { id: 'amp-wall', kind: 'organ', color: C.endolymph, d: 'M98,74 C104,42 140,42 146,74 L146,120 C140,136 104,136 98,120 Z', node: 'ec-anpuluak', label: 'Anpulua', sub: 'endolinfa', labelAt: [92, 46], pin: [110, 56] },
      { id: 'amp-cells', kind: 'organ', group: 'ecto', d: 'M110,118 C114,104 130,104 134,118 L134,132 L110,132 Z', label: 'Zelula ziliatuak', labelAt: [92, 134], pin: [118, 122] },
      { id: 'cup0', kind: 'organ', color: C.gel, d: 'M114,110 C112,74 120,58 122,58 C124,58 132,74 130,110 Z', goneAt: 1, labelUntil: 0, label: 'Kupula', sub: 'gai gelatinosoa', labelAt: [92, 86], pin: [122, 82] },
      { id: 'cup1', kind: 'organ', color: C.gel, d: 'M114,110 C116,80 130,62 136,62 C140,64 136,86 130,110 Z', at: 1, label: 'Kupula mugituta', sub: 'errotazioa', labelAt: [92, 86], pin: [128, 80] },
      { id: 'eflow', kind: 'flow', color: C.ectoDeep, d: 'M104,68 C116,58 132,60 142,74', at: 1 },

      // Right side: Macula (x: 154..202)
      { id: 'mac-bg', kind: 'organ', color: C.endolymph, d: 'M154,52 L202,52 L202,134 L154,134 Z', at: 3, node: 'ec-makulak', label: 'Makula (orbana)', sub: 'utrikulua / sakulua', labelAt: [208, 36], pin: [188, 56] },
      { id: 'mac-cells', kind: 'organ', group: 'ecto', d: 'M156,112 L200,112 L200,132 L156,132 Z', at: 3, label: 'Ziliodun zelulak', labelAt: [208, 128], pin: [186, 122] },
      { id: 'omintz', kind: 'organ', color: C.gel, d: 'M158,86 L198,86 L198,112 L158,112 Z', at: 3, label: 'Otolito mintza', sub: 'gai gelatinakara', labelAt: [208, 102], pin: [188, 98] },
      { id: 'oto', kind: 'organ', color: C.otolith, d: `${blob(166, 82, 4, 3)} ${blob(176, 80, 4, 3)} ${blob(186, 82, 4, 3)} ${blob(194, 80, 3, 3)}`, at: 3, label: 'Otolitoak', sub: 'CaCO₃ harri txikiak', labelAt: [208, 76], pin: [186, 81] },
      { id: 'gflow', kind: 'flow', color: C.meso, d: 'M162,70 L196,76', at: 4, label: 'Grabitatea', sub: 'tolespen-hedapena', labelAt: [208, 152], pin: [180, 73] },
      { id: 'vertigo', kind: 'organ', color: C.meso, d: `${blob(162, 62, 3.5, 3)} ${blob(192, 60, 3.5, 3)}`, at: 5, label: 'Otolitoak lekuz kanpo', sub: '→ bertigoa', labelAt: [208, 178], pin: [192, 60] },
    ],
    rules: [
      { at: 0, text: 'Anpulua: zilioak kupulan; endolinfak kupula mugitu → buruaren errotazioa' },
      { at: 3, text: 'Makula: zilioak otolito mintzean + otolitoak gainean' },
      { at: 4, text: 'Tolestu/hedatu → grabitateak otolitoak mugitu → zilioak' },
      { at: 5, text: 'Otolitoak lekuz kanpo → mugimendu kaotikoa → bertigoa' },
    ],
  },

  /* ═══════════════ 10 · Gongoil estatoakustikoa (VIII) ═══════════════ */
  {
    stage: 'gongoil-estatoakustikoa',
    title: 'Gongoil estatoakustikoa eta VIII. nerbioa',
    view: LAB_LAT,
    tree: ['cr-gongoila', 'cr-bestib', 'cr-kiribil', 'cr-viii'],
    parts: [
      { id: 'canals', group: 'ecto', width: 4, d: 'M122,74 C106,42 134,36 136,68 M136,68 C144,36 164,46 146,78', label: 'Hodi erdizirkularrak', labelAt: [92, 42], pin: [120, 48] },
      { id: 'utr', kind: 'organ', group: 'ecto', d: blob(134, 84, 14, 13), label: 'Utrikulua eta sakulua', labelAt: [92, 88], pin: [126, 86] },
      { id: 'sak', kind: 'organ', group: 'ecto', d: blob(132, 114, 12, 11) },
      { id: 'coch', group: 'ecto', width: 5, d: 'M132,126 C144,144 136,168 118,164 C106,160 108,140 122,144', label: 'Koklea', labelAt: [92, 156], pin: [116, 158] },

      { id: 'gang0', kind: 'organ', group: 'crest', d: blob(166, 102, 11, 16), goneAt: 2, labelUntil: 1, node: 'cr-gongoila', label: 'Gongoil estatoakustikoa', sub: 'alde medialean', labelAt: [208, 96], pin: [172, 102] },
      { id: 'src-cr', kind: 'flow', color: C.crestDeep, d: 'M188,68 L172,92', at: 1, goneAt: 2, labelUntil: 1, label: 'Gandor neuraletik', labelAt: [208, 60], pin: [182, 76] },
      { id: 'src-ec', kind: 'flow', color: C.ectoDeep, d: 'M146,96 L158,100', at: 1, goneAt: 2, labelUntil: 1, label: 'Xixkuaren horma medialetik', labelAt: [92, 122], pin: [150, 98] },

      { id: 'gvest', kind: 'organ', group: 'crest', d: blob(164, 84, 10, 9), at: 2, node: 'cr-bestib', label: 'Gongoil bestibularra', sub: 'oreka (estato)', labelAt: [208, 66], pin: [168, 82] },
      { id: 'gspir', kind: 'organ', group: 'crest', d: blob(160, 134, 10, 9), at: 2, node: 'cr-kiribil', label: 'Gongoil kiribila', sub: 'entzumena (akustiko)', labelAt: [208, 144], pin: [164, 134] },

      { id: 'nvest', group: 'crest', width: 3.5, d: 'M146,84 L156,84 M172,88 L190,104', at: 3 },
      { id: 'ncoch', group: 'crest', width: 3.5, d: 'M136,144 L152,136 M168,130 L190,110', at: 3 },
      { id: 'nviii', group: 'crest', width: 7, d: 'M188,106 L204,106', at: 3, node: 'cr-viii', label: 'Nerbio estatoakustikoa', sub: 'VIII. bikotea · sentsitiboa', labelAt: [208, 106], pin: [198, 106] },
      { id: 'brain', kind: 'flow', color: C.crestDeep, d: 'M190,106 L204,106', at: 4 },
    ],
    rules: [
      { at: 1, text: 'Bi jatorri: gandor neuraleko zelulak + xixkuaren horma medialeko zelulak' },
      { at: 2, text: 'Bi atal: oreka (bestibularra/estato) + entzumena (kiribila/akustiko)' },
      { at: 3, text: 'Nerbio koklearra + bestibularra = nerbio estatoakustikoa (VIII, sentsitiboa)' },
    ],
  },

  /* ═══════════════ 11 · Tarteko belarria: hezurtxoak ═══════════════ */
  {
    stage: 'hezurtxoak',
    title: 'Hezurtxoak: I. eta II. arkuak',
    view: CORONAL_R,
    tree: ['cr-root', 'cr-arku1', 'cr-arku2'],
    parts: [
      ...headContext(),
      { id: 'ecto', group: 'ecto', width: 4, d: 'M116,16 C104,54 104,104 114,132 C124,138 124,148 114,154 L116,178' },
      { id: 'pouch', group: 'endo', width: 6, d: 'M200,148 L130,142', label: '1. faringe poltsa', labelAt: [208, 148], pin: [168, 145] },
      { id: 'utr', kind: 'organ', group: 'ecto', d: blob(166, 62, 10, 12), labelFrom: 2, label: 'Utrikulua', labelAt: [208, 66], pin: [170, 62] },
      { id: 'sak', kind: 'organ', group: 'ecto', d: blob(164, 92, 9, 11), labelFrom: 2, label: 'Sakulua', labelAt: [208, 96], pin: [168, 92] },

      { id: 'cond0', kind: 'organ', group: 'crest', d: blob(140, 114, 15, 13), goneAt: 1, labelUntil: 0, node: 'cr-root', label: 'Gandor neuralaren metaketa', sub: 'mesenkiman', labelAt: [92, 104], pin: [134, 114] },
      { id: 'mall', kind: 'organ', group: 'crest', d: blob(128, 112, 7, 10), at: 1, node: 'cr-arku1', label: 'Mailua + ingudea', sub: 'I. arkutik', labelAt: [92, 86], pin: [130, 106] },
      { id: 'inc', kind: 'organ', group: 'crest', d: blob(140, 108, 7, 9), at: 1, node: 'cr-arku1' },
      { id: 'stap', kind: 'organ', color: C.crestDeep, d: blob(154, 112, 7, 6), at: 1, node: 'cr-arku2', label: 'Ointokia', sub: 'II. arkutik', labelAt: [92, 134], pin: [152, 114] },
    ],
    rules: [
      { at: 0, text: 'Mesenkimako gandor neuraleko zelulak → tarteko belarriko hezurtxoak' },
      { at: 1, text: 'I. arkutik mailua eta ingudea · II. arkutik ointokia' },
      { at: 2, text: 'Barneko belarriaren atalekin batera eratzen dira' },
    ],
  },

  /* ═══════════════ 12 · Tinpano kutxa eta tinpano mintza ═══════════════ */
  {
    stage: 'tinpano-kutxa',
    title: 'Tinpano kutxa, mintza eta Eustakioren tronpa',
    view: CORONAL_R,
    tree: ['en-poltsa', 'en-kutxa', 'en-tronpa', 'ec-hodia'],
    parts: [
      { id: 'mes', kind: 'organ', color: C.wallFill, d: 'M100,22 L202,22 L202,174 L100,174 Z' },
      { id: 'inner', kind: 'organ', color: C.bone, d: 'M182,36 L202,36 L202,132 L182,132 Z' },
      { id: 'oval', color: C.crestDeep, width: 4, d: 'M182,78 L182,94', at: 5, label: 'Leiho obala', labelAt: [208, 76], pin: [182, 86] },

      { id: 'cav0', kind: 'organ', color: C.endoLight, d: 'M152,96 C158,84 176,84 178,104 L178,136 L152,136 Z', goneAt: 4, labelUntil: 3, node: 'en-kutxa', label: 'Hasierako tinpano kutxa', sub: '1. poltsa', labelAt: [208, 112], pin: [170, 112] },
      { id: 'cav4', kind: 'organ', color: C.endoLight, d: 'M140,48 C154,40 180,44 180,68 L180,136 L142,136 Z', at: 4, node: 'en-kutxa', label: 'Tinpano kutxa', sub: '8. hilabetea', labelAt: [208, 46], pin: [172, 56] },
      { id: 'eust', group: 'endo', width: 7, d: 'M166,134 L198,168', node: 'en-tronpa', labelFrom: 6, label: 'Eustakioren tronpa', sub: 'tinpanoa ↔ faringea', labelAt: [208, 162], pin: [184, 152] },

      { id: 'meatus', group: 'ecto', width: 11, d: 'M100,96 L134,114', at: 1, node: 'ec-hodia', label: 'Kanpoko entzumen hodia', sub: '1. arraildura', labelAt: [92, 72], pin: [114, 102] },
      { id: 'plug', kind: 'organ', color: C.plug, d: 'M116,96 L138,108 L134,120 L112,108 Z', at: 1, goneAt: 2, label: 'Meato tapoia', sub: 'apoptosiz hil', labelAt: [92, 112], pin: [126, 108] },

      // Tympanic membrane 3 layers at beat 3+
      { id: 'tm-ec', group: 'ecto', width: 2.5, d: 'M135,98 L142,126', at: 3, node: 'ec-tinp-kanpo', label: 'Tinpanoa: kanpoan ekto', labelAt: [92, 134], pin: [137, 112] },
      { id: 'tm-me', group: 'meso', width: 2.5, d: 'M138,98 L145,126', at: 3, node: 'me-tinp-erdi', label: 'Erdian mesodermoa', labelAt: [92, 156], pin: [141, 118] },
      { id: 'tm-en', group: 'endo', width: 2.5, d: 'M141,98 L148,126', at: 3, node: 'en-tinp-barne', label: 'Barnean endodermoa', labelAt: [92, 178], pin: [145, 122] },

      { id: 'oss', group: 'crest', width: 5, d: 'M144,104 L152,72 L164,82 L178,86', label: 'Hezurtxoen katea', sub: 'mailua → ingudea → ointokia', labelAt: [92, 38], pin: [154, 74] },
    ],
    rules: [
      { at: 0, text: '1. poltsa zabaldu → hasierako tinpano kutxa; hezurtxoak U forman' },
      { at: 2, text: 'Meato tapoia apoptosiz hil → kanpoko entzumen hodia ireki' },
      { at: 3, text: 'Tinpano mintza: 3 jatorri (ekto kanpoan · meso erdian · endo barnean)' },
      { at: 4, text: '8. hilabetean: hezurtxoen inguruko mesenkima hil → tinpano kutxa' },
      { at: 6, text: '1. poltsatik Eustakioren tronpa (umeetan horizontala → otitisak)' },
    ],
  },

  /* ═══════════════ 13 · Kanpoko belarria: pabiloia ═══════════════ */
  {
    stage: 'kanpoko-belarria',
    title: 'Pabiloia: 6 goragune I. eta II. arkuetan',
    view: AUR_LAT,
    tree: ['ec-goragune', 'ec-pabiloia', 'ec-arraildura'],
    parts: [
      { id: 'head', kind: 'organ', color: C.wallFill, d: 'M102,22 L198,22 L198,172 L102,172 Z' },
      { id: 'arch1', kind: 'organ', color: C.ectoLight, d: 'M154,40 C180,40 192,66 190,104 C188,136 176,154 154,154 Z', goneAt: 2, labelUntil: 1, label: 'I. arku brankiala', labelAt: [208, 50], pin: [176, 62] },
      { id: 'arch2', kind: 'organ', color: '#d7e5fb', d: 'M146,40 C120,40 108,66 110,104 C112,136 124,154 146,154 Z', goneAt: 2, labelUntil: 1, label: 'II. arku brankiala', labelAt: [92, 50], pin: [124, 62] },
      { id: 'cleft', color: C.ectoDeep, width: 5, d: 'M150,48 L150,148', goneAt: 2, labelUntil: 1, node: 'ec-arraildura', label: '1. faringe arraildura', sub: '→ entzumen hodia', labelAt: [92, 152], pin: [150, 140] },

      {
        id: 'h1', kind: 'organ', group: 'ecto',
        d: `${blob(164, 62, 10, 11)} ${blob(164, 96, 10, 11)} ${blob(164, 130, 10, 11)}`,
        at: 1, goneAt: 2, labelUntil: 1, node: 'ec-goragune', label: '3 goragune (I. arkua)', labelAt: [208, 102], pin: [168, 96],
      },
      {
        id: 'h2', kind: 'organ', group: 'ecto',
        d: `${blob(136, 62, 10, 11)} ${blob(136, 96, 10, 11)} ${blob(136, 130, 10, 11)}`,
        at: 1, goneAt: 2, labelUntil: 1, node: 'ec-goragune', label: '3 goragune (II. arkua)', labelAt: [92, 102], pin: [132, 96],
      },

      {
        id: 'pab', kind: 'organ', group: 'ecto',
        d: 'M148,30 C118,30 106,66 112,108 C116,144 132,166 150,164 C166,162 174,144 172,126 C176,108 184,84 178,56 C174,38 162,30 148,30 Z',
        at: 2, node: 'ec-pabiloia', label: 'Belarriaren pabiloia', sub: '6 goraguneak tolestuz', labelAt: [208, 68], pin: [172, 74],
      },
      { id: 'helix', kind: 'thin', color: '#ffffff', width: 3, d: 'M162,48 C134,42 120,70 124,106 C128,136 142,148 154,142', at: 2 },
      { id: 'hole', kind: 'organ', color: C.ectoDeep, d: blob(156, 106, 9, 11), at: 2, node: 'ec-hodia', label: 'Kanpoko entzumen hodia', labelAt: [92, 114], pin: [152, 108] },
      { id: 'uniq', kind: 'label', d: '', at: 3, pin: [148, 152], label: 'Ez daude bi pabiloi berdin', labelAt: [208, 146] },
    ],
    rules: [
      { at: 0, text: 'Kanpoko belarria: pabiloia (ektodermoa) + entzumen hodia (1. arraildura)' },
      { at: 1, text: 'I. eta II. arkuetan 6 goragune (3 + 3)' },
      { at: 2, text: '6 goraguneak tolestu → belarriaren pabiloia' },
      { at: 3, text: 'Ez daude bi pabiloi berdin, ezta norberaren biak ere' },
    ],
  },
];
