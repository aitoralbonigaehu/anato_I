import type { PlatePart, PlateView, StagePlate } from '@/content/sim-scheme';
import { spreadLabels, studyPlate } from './plate-kit';

/**
 * Topic 21 (the ear, id 23) stage drawings for «Apunte bisualak» (300 × 190 frame, midline x = 150,
 * names in the side gutters x ≤ 92 / x ≥ 208). Colours follow the Langman germ-layer palette:
 * ecto #5b8def, crest #2dd4bf, endo #f2c14e, meso #ef4b4b.
 */

const C = {
  ecto: '#5b8def',
  ectoLight: '#cfe0fc',
  ectoMid: '#94b8f7',
  ectoDeep: '#2e52c4',
  crest: '#2dd4bf',
  crestLight: '#b5f3ea',
  crestDeep: '#0f8c80',
  endo: '#f2c14e',
  endoLight: '#fbe8b3',
  endoDeep: '#c78f16',
  meso: '#ef4b4b',
  mesoLight: '#f8c8c8',
  bone: '#e6dfd3',
  boneDeep: '#cfc5b4',
  wall: '#b9b0a4',
  wallFill: '#f3eee6',
  neural: '#9bb0e0',
  neuralLumen: '#dce5f7',
  endolymph: '#a8cdfb',
  perilymph: '#f9deb8',
  gel: '#cbe0fb',
  otolith: '#7d6245',
  plug: '#6e7685',
  sound: '#e67e22',
  hair: '#1f3b8a',
  white: '#ffffff',
};

const blob = (cx: number, cy: number, rx: number, ry: number) => {
  const k = ry * 1.33;
  return `M${cx - rx},${cy} C${cx - rx},${cy - k} ${cx + rx},${cy - k} ${cx + rx},${cy} C${cx + rx},${cy + k} ${cx - rx},${cy + k} ${cx - rx},${cy} Z`;
};

const CORONAL_R: PlateView = { name: 'Ebaketa koronala (eskuineko belarria)', top: 'burua goian', left: 'kanpoaldea', right: 'erdialdea' };
const TRANS_HEAD: PlateView = { name: 'Buruaren zeharkako ebaketa', top: 'dortsala goian', left: 'kanpoaldea (esk.)', right: 'erdialdea' };
const LAB_LAT: PlateView = { name: 'Mintzezko labirintoa (eskuina, kanpotik)', top: 'dortsala goian', left: 'atzea', right: 'aurrea' };
const COCH_CROSS: PlateView = { name: 'Koklearen zeharkako ebaketa', top: 'goikoa', left: 'kanpoaldea', right: 'erdialdea (modioloa)' };
const HEAR_SCH: PlateView = { name: 'Entzumenaren ibilbidea (eskema)', top: 'goikoa', left: 'kanpoaldea', right: 'barrualdea (koklearen muturra)' };
const SENSORS: PlateView = { name: 'Orekaren erraiak, handituta: ezkerrean anpulua, eskuinean makula', top: 'goikoa' };
const AUR_LAT: PlateView = { name: 'Buruaren eskuineko alboa', top: 'goikoa', left: 'atzea', right: 'aurrea' };

/** Quiet embryonic head cross-section: mesenchyme, rhombencephalon with lumen, notochord, dorsal aorta. */
const headContext = (): PlatePart[] => [
  { id: 'ctx-mes', kind: 'organ', color: C.wallFill, d: 'M116,14 C100,48 100,140 116,178 L200,178 L200,14 Z' },
  { id: 'ctx-rhomb', kind: 'organ', color: C.neural, d: 'M200,22 C178,24 172,54 175,84 C177,102 188,110 200,112 Z', label: 'Erronbentzefaloa', labelAt: [208, 34], pin: [186, 44] },
  { id: 'ctx-rlum', kind: 'organ', color: C.neuralLumen, d: 'M200,34 C188,36 184,56 186,80 C187,94 194,100 200,102 Z' },
  { id: 'ctx-noto', kind: 'organ', color: '#7e7188', d: blob(194, 124, 4, 4) },
  { id: 'ctx-aorta', kind: 'organ', color: '#e5989b', d: blob(176, 126, 6, 4.5) },
];

const RAW: StagePlate[] = [
  /* ═══════════════ 1 · Sarrera: belarriaren hiru atalak ═══════════════ */
  {
    stage: 'sarrera',
    title: 'Belarria: kanpokoa, tartekoa, barnekoa',
    view: CORONAL_R,
    tree: ['ec-pabiloia', 'en-kutxa', 'ec-koklea'],
    parts: [
      // Temporal bone (petrous part) background
      { id: 'petrous', kind: 'organ', color: C.bone, d: 'M132,32 C154,28 186,34 202,44 L202,158 C182,164 156,166 136,158 L134,116 L138,80 Z', node: 'me-hezurlab', label: 'Hezur tenporalaren harkaitza', labelAt: [208, 152], pin: [186, 140] },

      // Sculpted human auricle (pinna) with helix & concha
      { id: 'auricle', kind: 'organ', group: 'ecto', d: 'M112,44 C98,42 92,68 95,98 C97,122 103,144 112,140 C118,136 116,120 114,112 C118,108 118,88 114,82 C118,68 120,46 112,44 Z', node: 'ec-pabiloia', label: 'Belarriaren pabiloia', labelAt: [92, 46], pin: [104, 64] },
      { id: 'aur-helix', kind: 'thin', color: C.white, width: 2, d: 'M112,52 C102,52 99,74 101,98 C103,116 108,128 112,126' },
      { id: 'aur-concha', kind: 'organ', color: C.ectoMid, d: 'M112,86 C105,86 105,108 113,108 Z' },

      // External acoustic meatus (canal walls + lumen)
      { id: 'meatus-bg', kind: 'organ', color: C.ectoLight, d: 'M112,89 L144,88 L142,106 L112,105 Z', node: 'ec-hodia', label: 'Kanpoko entzumen hodia', labelAt: [92, 96], pin: [126, 97] },
      { id: 'meatus-w', group: 'ecto', width: 2.5, d: 'M112,89 L144,88 M112,105 L142,106', node: 'ec-hodia' },

      // Tympanic cavity + Eustachian tube (endoderm)
      { id: 'cav', kind: 'organ', color: C.endoLight, d: 'M144,68 C154,62 170,66 172,82 L172,118 C166,124 150,124 143,112 Z', node: 'en-kutxa', label: 'Tinpano kutxa', labelAt: [208, 120], pin: [158, 114] },
      { id: 'eust', group: 'endo', width: 5, d: 'M164,118 C174,136 186,154 198,172', node: 'en-tronpa', label: 'Eustakioren tronpa', labelAt: [92, 170], pin: [176, 138] },

      // Angled tympanic membrane
      { id: 'tymp', color: C.endoDeep, width: 3.5, d: 'M145,84 L141,110', node: 'en-tinp-barne', label: 'Tinpano mintza', sub: 'kanpoko ↔ tarteko muga', labelAt: [92, 136], pin: [143, 102] },

      // Recognizable 3 ossicles: malleus (handle on tymp + head), incus, stapes (stirrup on oval window)
      { id: 'malleus', kind: 'organ', group: 'crest', d: 'M143,102 L149,82 C146,74 154,70 156,77 L153,86 L146,104 Z', node: 'cr-arku1', label: 'Hezurtxoak', sub: 'mailua, ingudea, ointokia', labelAt: [208, 32], pin: [156, 78] },
      { id: 'incus', kind: 'organ', group: 'crest', d: 'M156,74 C162,72 164,80 161,88 L163,94 L159,95 L156,84 Z', node: 'cr-arku1' },
      { id: 'stapes', group: 'crest', width: 2.2, d: 'M162,92 L170,89 L170,96 L162,92 M171,88 L171,97', node: 'cr-arku2' },

      // Inner ear: 3 semicircular canals + vestibule + 2.5-turn snail cochlea
      { id: 'vest', kind: 'organ', color: C.ectoMid, d: blob(178, 92, 6, 8), node: 'ec-utrikulua' },
      { id: 'canals', group: 'ecto', width: 2.6, d: 'M175,84 C172,62 186,60 185,82 M182,84 C190,66 198,74 184,90 M176,90 C168,84 168,98 176,95', node: 'ec-hodiak' },
      { id: 'cochlea', group: 'ecto', width: 3.2, d: 'M182,98 C196,94 202,110 192,116 C182,120 178,108 186,104 C192,102 194,110 189,111', node: 'ec-koklea', label: 'Barneko belarria', sub: 'harkaitzaren barnean', labelAt: [208, 82], pin: [194, 106] },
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
      // Pharynx with endodermal lining
      { id: 'pharynx', kind: 'organ', color: C.endoLight, d: 'M200,138 L152,140 C142,142 142,158 152,160 L200,162 Z', label: 'Faringea', labelAt: [208, 152], pin: [180, 150] },
      { id: 'ph-wall', group: 'endo', width: 2.5, d: 'M200,138 L152,140 C142,142 142,158 152,160 L200,162' },

      // Beat 0: surface ectoderm + thickened columnar otic placode
      { id: 'ecto0', group: 'ecto', width: 3.5, d: 'M116,14 C106,36 106,46 112,56 C122,62 122,74 112,80 C106,102 106,144 116,178', goneAt: 1, labelUntil: 0, label: 'Azaleko ektodermoa', labelAt: [92, 34], pin: [108, 36] },
      { id: 'plak', kind: 'organ', group: 'ecto', d: 'M110,54 C124,58 124,78 110,82 C116,74 116,62 110,54 Z', goneAt: 1, labelUntil: 0, node: 'ec-plakoda', label: 'Entzumen plakoda', sub: '22. eguna', labelAt: [92, 70], pin: [118, 68] },

      // Beat 1: deep flask-shaped otic pit invaginating into mesenchyme
      { id: 'ecto1', group: 'ecto', width: 3.5, d: 'M116,14 C106,36 106,48 114,58 C124,54 144,50 148,68 C144,86 124,82 114,78 C106,102 106,144 116,178', at: 1, goneAt: 2 },
      { id: 'pit-lum', kind: 'organ', color: C.white, d: 'M114,62 C126,58 142,56 144,68 C142,80 126,78 114,74 Z', at: 1, goneAt: 2, labelUntil: 1, node: 'ec-hobitxo', label: 'Entzumen hobitxoa', labelAt: [92, 68], pin: [132, 68] },
      { id: 'meslbl', kind: 'label', d: '', at: 1, node: 'me-root', pin: [152, 108], label: 'Mesenkima', labelAt: [92, 108] },

      // Beat 2+: smooth surface ectoderm + closed hollow otic vesicle (wall + lumen)
      { id: 'ecto2', group: 'ecto', width: 3.5, d: 'M116,14 C104,48 104,96 112,130 C122,136 122,146 112,152 C110,162 112,170 116,178', at: 2, label: 'Azaleko ektodermoa', labelAt: [92, 34], pin: [108, 40] },
      { id: 'ves-wall', kind: 'organ', group: 'ecto', d: blob(142, 68, 13, 18), at: 2, node: 'ec-xixkua', label: 'Entzumen xixkua', labelAt: [92, 68], pin: [138, 68] },
      { id: 'ves-lum', kind: 'organ', color: C.ectoLight, d: blob(142, 68, 8, 13), at: 2, node: 'ec-xixkua' },

      // Beat 3+: medial-wall ectoderm cells + neural crest cells forming ganglion VIII
      { id: 'gang-ec', kind: 'organ', group: 'ecto', d: `${blob(158, 60, 3.5, 4)} ${blob(159, 70, 3.5, 4)}`, at: 3, node: 'ec-xixku-zel', label: 'Xixkuko zelulak', labelAt: [208, 64], pin: [159, 62] },
      { id: 'gang-cr', kind: 'organ', group: 'crest', d: 'M162,74 C168,70 174,76 172,84 C170,90 160,88 160,80 Z', at: 3, node: 'cr-root', label: 'Gandor neurala → gongoila (VIII)', labelAt: [208, 94], pin: [166, 80] },

      // Beat 4: 1st pharyngeal pouch & 1st cleft approaching
      { id: 'pouch', kind: 'organ', color: C.endoLight, d: 'M152,140 L124,138 C120,141 120,149 124,151 L152,152 Z', at: 4, node: 'en-poltsa', label: '1. faringe poltsa', labelAt: [208, 126], pin: [136, 144] },
      { id: 'pouch-w', group: 'endo', width: 2.5, d: 'M152,140 L124,138 C120,141 120,149 124,151 L152,152', at: 4, node: 'en-poltsa' },
      { id: 'cleft', group: 'ecto', width: 4, d: 'M112,134 C118,138 118,144 112,148', at: 4, node: 'ec-arraildura', label: '1. faringe arraildura', labelAt: [92, 144], pin: [116, 141] },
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
      // Beat 0: smooth hollow pear-shaped otic vesicle
      { id: 'ves0', kind: 'organ', group: 'ecto', d: 'M150,72 C168,72 176,92 174,116 C172,140 162,154 150,154 C138,154 128,140 126,116 C124,92 132,72 150,72 Z', goneAt: 1, labelUntil: 0, node: 'ec-xixkua', label: 'Entzumen xixkua', labelAt: [92, 110], pin: [142, 110] },
      { id: 'ves0-l', kind: 'organ', color: C.ectoLight, d: 'M150,79 C163,79 169,95 167,116 C165,135 158,147 150,147 C142,147 135,135 133,116 C131,95 137,79 150,79 Z', goneAt: 1 },

      // Beat 1: vesicle with cranial endolymphatic appendage sprouting
      { id: 'ves1', kind: 'organ', group: 'ecto', d: 'M144,74 C144,54 142,36 146,34 C150,34 150,54 152,74 C168,78 176,96 174,118 C172,140 162,154 150,154 C138,154 128,140 126,118 C124,96 132,78 144,74 Z', at: 1, goneAt: 2, labelUntil: 1, node: 'ec-xixkua', label: 'Entzumen xixkua', labelAt: [92, 114], pin: [142, 114] },
      { id: 'ves1-l', kind: 'organ', color: C.ectoLight, d: 'M150,80 C163,82 169,98 167,118 C165,135 158,147 150,147 C142,147 135,135 133,118 C131,98 137,82 150,80 Z', at: 1, goneAt: 2 },
      { id: 'app1', group: 'ecto', width: 6, d: 'M146,76 L146,34', at: 1, goneAt: 3, labelUntil: 2, node: 'ec-endoluz', label: 'Endolinfa luzakina', sub: '28. eguna', labelAt: [208, 42], pin: [146, 52] },

      // Beat 2: dorsal utricular bulge + ventral saccular bulge with central constriction
      { id: 'utr2', kind: 'organ', group: 'ecto', d: 'M148,74 C168,70 180,82 176,98 C172,110 158,112 148,110 C138,108 134,94 138,82 C140,76 144,74 148,74 Z', at: 2, goneAt: 3, labelUntil: 2, node: 'ec-utr-atala', label: 'Utrikulu atala', sub: 'dortsala', labelAt: [208, 88], pin: [164, 90] },
      { id: 'utr2-l', kind: 'organ', color: C.ectoLight, d: 'M150,80 C164,78 172,86 169,96 C166,104 156,106 149,104 C142,102 140,94 143,86 Z', at: 2, goneAt: 3 },
      { id: 'sak2', kind: 'organ', group: 'ecto', d: 'M148,112 C162,114 168,128 164,144 C160,158 144,160 138,148 C132,136 136,114 148,112 Z', at: 2, goneAt: 3, labelUntil: 2, node: 'ec-sak-atala', label: 'Sakulu atala', sub: 'bentrala', labelAt: [208, 138], pin: [154, 136] },
      { id: 'sak2-l', kind: 'organ', color: C.ectoLight, d: 'M149,119 C158,120 162,130 159,142 C156,151 146,152 142,144 C138,136 141,120 149,119 Z', at: 2, goneAt: 3 },

      // Beat 3–4: distinct hollow utricle & saccule joined by narrow utriculosaccular duct
      { id: 'utr3', kind: 'organ', group: 'ecto', d: 'M152,104 C150,82 164,66 178,72 C190,78 186,102 168,110 C160,113 153,110 152,104 Z', at: 3, node: 'ec-utrikulua', label: 'Utrikulua', sub: '30–31. eguna', labelAt: [208, 82], pin: [172, 88] },
      { id: 'utr3-l', kind: 'organ', color: C.endolymph, d: 'M157,101 C156,86 166,74 175,78 C183,82 180,98 168,104 C162,106 158,105 157,101 Z', at: 3, node: 'ec-utrikulua' },
      { id: 'sak3', kind: 'organ', group: 'ecto', d: 'M150,126 C164,126 170,142 166,158 C162,170 144,172 138,160 C132,146 138,126 150,126 Z', at: 3, node: 'ec-sakulua', label: 'Sakulua', labelAt: [208, 154], pin: [154, 148] },
      { id: 'sak3-l', kind: 'organ', color: C.endolymph, d: 'M150,132 C159,132 163,144 160,155 C157,164 146,165 142,156 C138,146 142,132 150,132 Z', at: 3, node: 'ec-sakulua' },
      { id: 'ductus', group: 'ecto', width: 3.5, d: 'M154,108 L150,128', at: 3, node: 'ec-sakulua', label: 'Hodi utrikulusakularra', labelAt: [208, 120], pin: [152, 118] },
      { id: 'app3', group: 'ecto', width: 5, d: 'M152,116 C140,114 136,100 136,42', at: 3, goneAt: 4, labelUntil: 3, node: 'ec-endoluz', label: 'Endolinfa luzakina', labelAt: [92, 62], pin: [136, 62] },

      // Beat 4: slender endolymphatic duct + expanded hollow endolymphatic sac
      { id: 'ed4', group: 'ecto', width: 3.5, d: 'M152,116 C140,114 136,100 136,48', at: 4, node: 'ec-endohodi', label: 'Endolinfa hodia', labelAt: [92, 82], pin: [136, 80] },
      { id: 'es4', kind: 'organ', group: 'ecto', d: 'M136,18 C144,18 146,34 142,46 C140,50 132,50 130,46 C126,34 128,18 136,18 Z', at: 4, node: 'ec-endohodi', label: 'Endolinfa zakua', labelAt: [92, 34], pin: [136, 34] },
      { id: 'es4-l', kind: 'organ', color: C.endolymph, d: 'M136,23 C140,23 141,34 139,43 L133,43 C131,34 132,23 136,23 Z', at: 4, node: 'ec-endohodi' },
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
      // Bony labyrinth outer shell following the real labyrinth silhouette (canals + vestibule + cochlea)
      { id: 'bony', kind: 'organ', color: C.bone, d: 'M146,20 C176,20 198,42 196,76 C194,98 184,106 184,122 C184,154 166,174 142,174 C118,174 104,154 108,128 C110,114 114,106 112,86 C110,48 122,20 146,20 Z', at: 1, node: 'me-hezurlab', label: 'Hezurrezko labirintoa', sub: 'babesa eta euskarria', labelAt: [208, 42], pin: [184, 52] },
      { id: 'bony-rim', kind: 'thin', color: C.boneDeep, width: 2.5, d: 'M146,20 C176,20 198,42 196,76 C194,98 184,106 184,122 C184,154 166,174 142,174 C118,174 104,154 108,128 C110,114 114,106 112,86 C110,48 122,20 146,20 Z', at: 1 },

      // Perilymph space between bony and membranous labyrinths
      { id: 'peri', kind: 'organ', color: C.perilymph, d: 'M146,32 C170,32 186,50 184,78 C182,96 174,104 174,120 C174,146 160,162 142,162 C124,162 116,148 118,128 C120,114 124,104 122,86 C120,56 128,32 146,32 Z', at: 2, label: 'Perilinfa', sub: 'bi labirintoen artean', labelAt: [208, 98], pin: [172, 96] },

      // Recognizable membranous labyrinth inside (semicircular canals + utricle + saccule + cochlea + endolymphatic sac)
      { id: 'mem-canals', group: 'ecto', width: 4, d: 'M150,74 C144,44 174,40 166,76 M150,74 C162,48 184,64 164,86', node: 'ec-hodiak' },
      { id: 'mem-utr', kind: 'organ', color: C.endolymph, d: blob(156, 86, 13, 12), node: 'ec-utrikulua', label: 'Mintzezko labirintoa', sub: 'egitura bigunak', labelAt: [92, 92], pin: [146, 86] },
      { id: 'mem-utr-w', group: 'ecto', width: 2.2, d: blob(156, 86, 13, 12), node: 'ec-utrikulua' },
      { id: 'mem-sak', kind: 'organ', color: C.endolymph, d: blob(148, 114, 10, 10), node: 'ec-sakulua' },
      { id: 'mem-sak-w', group: 'ecto', width: 2.2, d: blob(148, 114, 10, 10), node: 'ec-sakulua' },
      { id: 'mem-coch', group: 'ecto', width: 4.5, d: 'M148,124 C162,130 162,154 142,154 C126,154 126,134 140,136 C148,137 148,146 140,146', node: 'ec-koklea', label: 'Endolinfa', sub: 'mintzezkoaren barnean', labelAt: [92, 146], pin: [134, 148] },
      { id: 'mem-d', group: 'ecto', width: 3, d: 'M152,98 L150,104 M150,102 C136,100 132,90 132,52', node: 'ec-endohodi' },
      { id: 'mem-sac', kind: 'organ', group: 'ecto', d: 'M132,32 C138,32 139,44 136,52 L128,52 C125,44 126,32 132,32 Z', node: 'ec-endohodi', labelFrom: 3, label: 'Endolinfa zakua', sub: 'berxurgapena', labelAt: [92, 48], pin: [132, 44] },
      { id: 'reabs', kind: 'flow', color: C.ectoDeep, d: 'M130,30 C124,20 116,18 104,18', at: 3, label: '→ zain-sistemara', labelAt: [92, 18], pin: [114, 19] },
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
      { id: 'utr', kind: 'organ', color: C.ectoLight, d: blob(132, 34, 14, 11), node: 'ec-utrikulua', label: 'Utrikulua', labelAt: [92, 32], pin: [126, 34] },
      { id: 'sak', kind: 'organ', group: 'ecto', d: 'M142,48 C156,48 160,62 156,74 C152,82 134,82 130,72 C126,60 132,48 142,48 Z', node: 'ec-sakulua', label: 'Sakulua', labelAt: [92, 66], pin: [134, 64] },
      { id: 'sak-l', kind: 'organ', color: C.endolymph, d: blob(143, 64, 9, 10), node: 'ec-sakulua' },

      // Beat 0: ventral evagination budding from saccule
      { id: 'bud0', group: 'ecto', width: 8, d: 'M144,78 C144,96 132,106 118,104', goneAt: 1, labelUntil: 0, node: 'ec-koklea', label: 'Ebaginazioa', sub: '6. astea', labelAt: [92, 108], pin: [130, 100] },

      // Beat 1+: ductus reuniens + full 2.5-turn snail-shell spiral
      { id: 'duct1', group: 'ecto', width: 4.5, d: 'M156,66 L172,66', at: 1, node: 'ec-koklea', label: 'Hodi sakulukoklearra', labelAt: [208, 56], pin: [164, 66] },
      {
        id: 'coil-shell', kind: 'organ', color: C.ectoLight,
        d: 'M144,94 C172,94 184,116 180,144 C176,166 154,176 132,172 C110,168 104,142 112,118 C118,100 132,94 144,94 Z',
        at: 1, node: 'ec-koklea',
      },
      {
        id: 'coil', group: 'ecto', width: 7.5,
        d: 'M172,66 C182,88 182,138 166,158 C146,176 112,164 112,132 C112,102 140,92 158,106 C170,118 166,144 146,148 C130,150 122,134 130,122 C136,112 150,116 148,128 C147,134 140,134 140,128',
        at: 1, node: 'ec-koklea', label: 'Koklea-hodia', sub: '2,5 bira · 8. astea', labelAt: [208, 118], pin: [166, 118],
      },
      { id: 'axis', kind: 'thin', color: C.meso, width: 3, d: 'M142,88 L142,170', at: 2, node: 'me-modiolo', label: 'Modioloa', sub: 'hezurrezko ardatza', labelAt: [92, 152], pin: [142, 152] },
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
      // Beat 0–1: cartilage; Beat 2+: bony labyrinth shell
      { id: 'cart0', kind: 'organ', color: C.mesoLight, d: blob(150, 98, 52, 64), goneAt: 2, labelUntil: 1, label: 'Kartilagoa', sub: 'mesenkimatik', labelAt: [208, 36], pin: [176, 50] },
      { id: 'bone2', kind: 'organ', color: C.bone, d: blob(150, 98, 54, 68), at: 2, node: 'me-hezurlab', label: 'Hezurrezko labirintoa', labelAt: [208, 28], pin: [178, 42] },
      { id: 'bone-rim', kind: 'thin', color: C.boneDeep, width: 2.5, d: blob(150, 98, 54, 68), at: 2 },

      // Scala vestibuli (top) & Scala tympani (bottom) filled with perilymph
      { id: 'sv', kind: 'organ', color: C.perilymph, d: 'M116,58 C132,36 174,36 188,68 C192,82 184,90 166,94 L112,68 Z', at: 1, node: 'me-arrapalak', label: 'Bestibulu-arrapala', sub: 'goian · perilinfa', labelAt: [208, 56], pin: [164, 58] },
      { id: 'st', kind: 'organ', color: C.perilymph, d: 'M112,118 L166,104 C184,108 192,118 188,132 C174,160 132,160 116,138 Z', at: 1, node: 'me-arrapalak', label: 'Tinpano-arrapala', sub: 'behean · perilinfa', labelAt: [208, 152], pin: [160, 144] },

      // Bony modiolus + osseous spiral lamina projecting into cochlear duct apex
      { id: 'mod', kind: 'organ', color: C.boneDeep, d: 'M164,95 L202,84 L202,114 L164,104 Z', at: 2, node: 'me-modiolo', label: 'Modioloa (kolumela)', labelAt: [208, 92], pin: [192, 94] },

      // Beat 0–2: oval cochlear duct; Beat 3+: triangular cochlear duct (scala media)
      { id: 'cd0', kind: 'organ', color: C.endolymph, d: blob(144, 98, 22, 15), goneAt: 3, labelUntil: 2, node: 'ec-koklea', label: 'Koklea-hodia', sub: 'endolinfa', labelAt: [92, 98], pin: [134, 98] },
      { id: 'cd3', kind: 'organ', color: C.endolymph, d: 'M112,68 L166,96 L166,102 L112,116 Z', at: 3, node: 'ec-koklea', label: 'Koklea-hodia', sub: 'hiruki · endolinfa', labelAt: [92, 90], pin: [130, 92] },

      // Spiral ligament anchoring lateral base of triangle
      { id: 'lig', kind: 'organ', color: C.meso, d: 'M102,64 C106,64 112,66 112,68 L112,116 C112,118 106,120 102,120 C99,102 99,82 102,64 Z', at: 5, label: 'Lotailu kiribila', labelAt: [92, 118], pin: [106, 108] },

      // Vestibular (Reissner) & Basilar membranes
      { id: 'vm', group: 'ecto', width: 3.2, d: 'M112,68 L166,96', at: 4, label: 'Bestibulu mintza', sub: 'sabaia (mintzezkoa)', labelAt: [92, 52], pin: [136, 80] },
      { id: 'bm', group: 'ecto', width: 3.2, d: 'M112,116 L166,102', at: 4, label: 'Oinaldeko mintza', sub: 'zorua (mintzezkoa)', labelAt: [92, 146], pin: [132, 111] },

      // Detailed Organ of Corti: sensory mound + hair cells + arching tectorial membrane
      { id: 'corti', kind: 'organ', color: C.ectoDeep, d: 'M126,112 C128,100 136,98 140,104 C144,98 150,100 154,105 Z', at: 5, node: 'ec-corti', label: 'Corti erraia', sub: 'zelula ziliatuak', labelAt: [92, 172], pin: [140, 106] },
      { id: 'tect', kind: 'thin', color: '#475569', width: 2.2, d: 'M162,100 C152,96 142,95 134,98', at: 5 },

      // Spiral ganglion inside modiolus + axons running to Corti
      { id: 'sgang', kind: 'organ', group: 'crest', d: blob(184, 100, 9, 6.5), at: 6, node: 'cr-kiribil', label: 'Gongoil kiribila', sub: '+ axoiak', labelAt: [208, 122], pin: [184, 100] },
      { id: 'axon', group: 'crest', width: 2.4, d: 'M144,106 L178,100 M152,104 L178,100', at: 6 },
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
      // Ear canal walls + curved sound waves
      { id: 'meatus-bg', kind: 'organ', color: C.ectoLight, d: 'M96,84 L120,84 L120,108 L96,108 Z', node: 'ec-hodia', label: 'Kanpoko entzumen hodia', labelAt: [92, 126], pin: [106, 102] },
      { id: 'meatus-w', group: 'ecto', width: 2.5, d: 'M96,84 L120,84 M96,108 L120,108' },
      { id: 'waves', kind: 'thin', color: C.sound, width: 2.2, d: 'M100,88 C103,92 103,100 100,104 M106,87 C110,92 110,100 106,105 M112,86 C116,92 116,100 112,106', label: 'Soinu uhinak', labelAt: [92, 64], pin: [106, 92] },

      // Tympanic membrane + vibration arcs
      { id: 'tymp', color: C.endoDeep, width: 4, d: 'M120,76 L118,114', label: 'Tinpano mintza', sub: 'uhin mekanikoa', labelAt: [92, 162], pin: [119, 110] },
      { id: 'vib', kind: 'thin', color: C.sound, width: 1.8, d: 'M115,82 C113,95 115,108 115,108 M123,82 C125,95 123,108 123,108', at: 1 },

      // Recognizable malleus → incus → stapes chain pushing oval window
      { id: 'mal', kind: 'organ', group: 'crest', d: 'M120,98 L126,78 C124,72 132,70 133,76 L128,86 L122,100 Z', at: 2, node: 'cr-arku1', label: 'Mailua → ingudea → ointokia', labelAt: [92, 32], pin: [130, 78] },
      { id: 'inc', kind: 'organ', group: 'crest', d: 'M133,74 C139,72 140,80 137,88 L139,92 L134,92 Z', at: 2, node: 'cr-arku1' },
      { id: 'sta', group: 'crest', width: 2.2, d: 'M138,88 L148,74 L148,82 L138,88', at: 2, node: 'cr-arku2' },
      { id: 'oval', color: C.crestDeep, width: 4, d: 'M150,64 L150,84', at: 2, label: 'Leiho obala', labelAt: [208, 32], pin: [150, 74] },
      { id: 'round', color: C.wall, width: 3, d: 'M150,114 L150,130', at: 3 },

      // Uncoiled cochlea: scala vestibuli + scala tympani (perilymph)
      { id: 'sv', kind: 'organ', color: C.perilymph, d: 'M152,60 L198,60 C204,60 204,86 198,86 L152,86 Z', at: 3, node: 'me-arrapalak', label: 'Bestibulu-arrapala (perilinfa)', labelAt: [208, 60], pin: [186, 72] },
      { id: 'st', kind: 'organ', color: C.perilymph, d: 'M152,110 L198,110 C204,110 204,134 198,134 L152,134 Z', at: 3, node: 'me-arrapalak', label: 'Tinpano-arrapala (perilinfa)', labelAt: [208, 134], pin: [186, 124] },
      { id: 'pflow', kind: 'flow', color: '#c47b2a', d: 'M154,73 L196,73 C202,97 202,122 196,122 L154,122', at: 3 },

      // Cochlear duct (endolymph) + membranes + Organ of Corti + Spiral ganglion
      { id: 'cd', kind: 'organ', color: C.endolymph, d: 'M152,86 L194,86 L194,110 L152,110 Z', at: 4, node: 'ec-koklea' },
      { id: 'vm', group: 'ecto', width: 2.8, d: 'M152,86 L194,86', at: 4, label: 'Bestibulu + oinaldeko mintzak', sub: 'artazi-mugimendua', labelAt: [208, 94], pin: [184, 86] },
      { id: 'bm', group: 'ecto', width: 2.8, d: 'M152,110 L194,110', at: 4 },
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
      // Beat 0–1: flat disc-like pocket evaginations protruding from utricle
      { id: 'flange0', kind: 'organ', color: C.ectoLight, d: 'M134,94 C104,58 122,22 150,42 C176,20 196,58 166,96 Z', goneAt: 2, labelUntil: 1, label: 'Ebaginazio zapalak', sub: '6. astea', labelAt: [92, 48], pin: [126, 54] },
      { id: 'flange-r', group: 'ecto', width: 2.5, d: 'M134,94 C104,58 122,22 150,42 C176,20 196,58 166,96', goneAt: 2 },
      { id: 'fuse1', kind: 'organ', color: C.plug, d: `${blob(133, 62, 11, 13)} ${blob(167, 62, 11, 13)}`, at: 1, goneAt: 2, labelUntil: 1, label: 'Hormak erdian fusionatuta', labelAt: [208, 52], pin: [167, 62] },

      // Hollow utricle & saccule base
      { id: 'utr', kind: 'organ', group: 'ecto', d: blob(150, 108, 19, 15), node: 'ec-utrikulua', label: 'Utrikulua', labelAt: [92, 116], pin: [138, 108] },
      { id: 'utr-l', kind: 'organ', color: C.endolymph, d: blob(150, 108, 14, 10), node: 'ec-utrikulua' },
      { id: 'sak', kind: 'organ', color: C.ectoLight, d: blob(150, 148, 14, 14), node: 'ec-sakulua', label: 'Sakulua', labelAt: [92, 150], pin: [140, 148] },
      { id: 'sak-w', group: 'ecto', width: 2, d: blob(150, 148, 14, 14), node: 'ec-sakulua' },
      { id: 'us-d', group: 'ecto', width: 3, d: 'M150,123 L150,134' },

      // Beat 2+: 3 crisp perpendicular semicircular canals + crus commune
      { id: 'ant', group: 'ecto', width: 5.5, d: 'M152,94 C152,66 156,30 174,34 C192,38 188,86 168,100', at: 2, node: 'ec-hodiak', labelFrom: 3, label: 'Aurrekoa / goikoa', labelAt: [208, 36], pin: [178, 40] },
      { id: 'post', group: 'ecto', width: 5.5, d: 'M152,94 C152,66 144,30 126,34 C108,38 112,86 132,100', at: 2, node: 'ec-hodiak', labelFrom: 3, label: 'Atzekoa', labelAt: [92, 36], pin: [122, 40] },
      { id: 'lat', group: 'ecto', width: 5, d: 'M132,106 C108,96 108,122 138,118', at: 2, node: 'ec-hodiak', labelFrom: 3, label: 'Albokoa (laterala)', sub: 'solte · 90°', labelAt: [92, 82], pin: [116, 108] },
      { id: 'com', group: 'ecto', width: 6.5, d: 'M152,94 L152,60', at: 3, node: 'ec-hodiak', label: 'Hodi komuna', labelAt: [208, 72], pin: [152, 74] },

      // Beat 4+: ampullae (one bulging dilation per canal)
      { id: 'amp', kind: 'organ', color: C.ectoDeep, d: `${blob(168, 98, 6.5, 5.5)} ${blob(132, 98, 6.5, 5.5)} ${blob(126, 118, 5.5, 4.5)}`, at: 4, node: 'ec-anpuluak', label: 'Anpuluak', sub: 'mutur batean bakarrik', labelAt: [208, 104], pin: [168, 98] },

      // Beat 5: maculae highlighted in utricle & saccule
      { id: 'mac', kind: 'organ', color: C.crest, d: `${blob(152, 109, 6.5, 4)} ${blob(150, 148, 5.5, 4)}`, at: 5, node: 'ec-makulak', label: 'Makulak / orbanak', sub: 'utrikuluan eta sakuluan', labelAt: [208, 148], pin: [152, 148] },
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
      // Left: Cutaway ampulla with crista ridge, hair cells + stereocilia tufts, gelatinous cupula
      { id: 'amp-wall', kind: 'organ', color: C.endolymph, d: 'M96,86 C96,50 110,40 122,40 C134,40 148,50 148,86 C148,118 136,134 122,134 C108,134 96,118 96,86 Z', node: 'ec-anpuluak', label: 'Anpulua', sub: 'endolinfa', labelAt: [92, 46], pin: [110, 56] },
      { id: 'amp-rim', group: 'ecto', width: 2.2, d: 'M96,86 C96,50 110,40 122,40 C134,40 148,50 148,86 C148,118 136,134 122,134 C108,134 96,118 96,86 Z' },
      { id: 'crista', kind: 'organ', color: '#e6c5a8', d: 'M108,130 C110,108 134,108 136,130 Z', node: 'ec-anpuluak', label: 'Zelula ziliatuak', labelAt: [92, 134], pin: [118, 120] },
      { id: 'amp-cilia0', kind: 'thin', color: C.hair, width: 1.6, d: 'M116,112 L116,98 M122,110 L122,94 M128,112 L128,98', goneAt: 1 },
      { id: 'cup0', kind: 'organ', color: C.gel, d: 'M113,112 C110,76 118,54 122,54 C126,54 134,76 131,112 Z', goneAt: 1, labelUntil: 0, label: 'Kupula', sub: 'gai gelatinosoa', labelAt: [92, 86], pin: [122, 82] },
      // Bent cupula + bent cilia at beat 1+
      { id: 'cup1', kind: 'organ', color: C.gel, d: 'M113,112 C116,80 130,58 138,60 C142,64 136,88 131,112 Z', at: 1, label: 'Kupula mugituta', sub: 'errotazioa', labelAt: [92, 86], pin: [128, 80] },
      { id: 'amp-cilia1', kind: 'thin', color: C.hair, width: 1.6, d: 'M116,112 L122,98 M122,110 L128,94 M128,112 L134,98', at: 1 },
      { id: 'eflow', kind: 'flow', color: C.ectoDeep, d: 'M102,68 C114,54 132,56 144,72', at: 1 },

      // Right: Macula with sensory hair cells, visible cilia, otolithic membrane, faceted otoliths
      { id: 'mac-bg', kind: 'organ', color: C.endolymph, d: 'M154,50 L202,50 L202,134 L154,134 Z', at: 3, node: 'ec-makulak', label: 'Makula (orbana)', sub: 'utrikulua / sakulua', labelAt: [208, 36], pin: [188, 56] },
      { id: 'mac-ep', kind: 'organ', color: '#e6c5a8', d: 'M156,114 L200,114 L200,132 L156,132 Z', at: 3, label: 'Ziliodun zelulak', labelAt: [208, 128], pin: [186, 122] },
      { id: 'mac-cells', kind: 'organ', group: 'ecto', d: `${blob(164, 122, 3, 5)} ${blob(174, 122, 3, 5)} ${blob(184, 122, 3, 5)} ${blob(194, 122, 3, 5)}`, at: 3 },
      { id: 'omintz', kind: 'organ', color: C.gel, d: 'M158,86 L198,86 L198,114 L158,114 Z', at: 3, label: 'Otolito mintza', sub: 'gai gelatinakara', labelAt: [208, 102], pin: [188, 98] },
      { id: 'mac-cilia', kind: 'thin', color: C.hair, width: 1.5, d: 'M164,114 L167,100 M174,114 L177,100 M184,114 L187,100 M194,114 L196,100', at: 3 },
      { id: 'oto', kind: 'organ', color: C.otolith, d: 'M161,80 L168,78 L170,84 L162,85 Z M173,78 L180,79 L181,84 L172,84 Z M184,80 L191,78 L192,84 L184,85 Z M193,79 L198,80 L198,85 L193,84 Z', at: 3, label: 'Otolitoak', sub: 'CaCO₃ harri txikiak', labelAt: [208, 74], pin: [186, 81] },
      { id: 'gflow', kind: 'flow', color: C.meso, d: 'M162,70 L196,75', at: 4, label: 'Grabitatea', sub: 'tolespen-hedapena', labelAt: [208, 152], pin: [180, 72] },
      { id: 'vertigo', kind: 'organ', color: C.meso, d: 'M160,60 L166,58 L167,64 L161,64 Z M188,58 L195,57 L196,63 L189,63 Z', at: 5, label: 'Otolitoak lekuz kanpo', sub: '→ bertigoa', labelAt: [208, 178], pin: [192, 60] },
    ],
    rules: [
      { at: 0, text: 'Anpulua: zilioak kupulan; endolinfak kupula mugitu → buruaren errotazioa' },
      { at: 2, text: 'Anpuluak = buruaren errotazioa (biraketa)' },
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
      // Full membranous labyrinth on left
      { id: 'canals', group: 'ecto', width: 4, d: 'M122,74 C106,40 134,34 136,68 M136,68 C144,34 164,46 146,78 M122,78 C108,74 108,90 124,88', node: 'ec-hodiak', label: 'Hodi erdizirkularrak', labelAt: [92, 42], pin: [120, 48] },
      { id: 'utr', kind: 'organ', group: 'ecto', d: blob(134, 84, 14, 12), node: 'ec-utrikulua', label: 'Utrikulua eta sakulua', labelAt: [92, 88], pin: [126, 86] },
      { id: 'utr-l', kind: 'organ', color: C.endolymph, d: blob(134, 84, 9, 8) },
      { id: 'sak', kind: 'organ', group: 'ecto', d: blob(132, 114, 11, 10), node: 'ec-sakulua' },
      { id: 'sak-l', kind: 'organ', color: C.endolymph, d: blob(132, 114, 7, 6) },
      { id: 'coch', group: 'ecto', width: 5, d: 'M132,124 C146,144 136,170 116,164 C104,160 106,138 122,142 C130,144 128,154 120,152', node: 'ec-koklea', label: 'Koklea', labelAt: [92, 156], pin: [116, 158] },

      // Beat 0–1: single statoacoustic ganglion + 2 cellular origins
      { id: 'gang0', kind: 'organ', group: 'crest', d: blob(166, 102, 11, 16), goneAt: 2, labelUntil: 1, node: 'cr-gongoila', label: 'Gongoil estatoakustikoa', sub: 'alde medialean', labelAt: [208, 96], pin: [172, 102] },
      { id: 'src-cr', kind: 'flow', color: C.crestDeep, d: 'M188,68 L172,92', at: 1, goneAt: 2, labelUntil: 1, label: 'Gandor neuraletik', labelAt: [208, 60], pin: [182, 76] },
      { id: 'src-ec', kind: 'flow', color: C.ectoDeep, d: 'M146,96 L158,100', at: 1, goneAt: 2, labelUntil: 1, label: 'Xixkuaren horma medialetik', labelAt: [92, 122], pin: [150, 98] },

      // Beat 2+: vestibular ganglion (upper) + spiral ganglion (lower) + nerve branches + VIII
      { id: 'gvest', kind: 'organ', group: 'crest', d: blob(164, 84, 10, 9), at: 2, node: 'cr-bestib', label: 'Gongoil bestibularra', sub: 'oreka (estato)', labelAt: [208, 66], pin: [168, 82] },
      { id: 'gspir', kind: 'organ', group: 'crest', d: blob(160, 136, 10, 9), at: 2, node: 'cr-kiribil', label: 'Gongoil kiribila', sub: 'entzumena (akustiko)', labelAt: [208, 144], pin: [164, 136] },

      { id: 'nvest', group: 'crest', width: 3, d: 'M146,74 L156,80 M146,86 L156,86 M142,110 L158,90 M172,88 L188,104', at: 3, node: 'cr-bestib' },
      { id: 'ncoch', group: 'crest', width: 3, d: 'M136,144 L152,138 M132,156 L152,140 M168,132 L188,110', at: 3, node: 'cr-kiribil' },
      { id: 'nviii', group: 'crest', width: 7.5, d: 'M186,106 L204,106', at: 3, node: 'cr-viii', label: 'Nerbio estatoakustikoa', sub: 'VIII. bikotea · sentsitiboa', labelAt: [208, 106], pin: [198, 106] },
      { id: 'brain', kind: 'flow', color: C.crestDeep, d: 'M188,106 L204,106', at: 4 },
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
      { id: 'ecto', group: 'ecto', width: 3.5, d: 'M116,14 C104,54 104,104 114,132 C124,138 124,148 114,154 L116,178' },
      { id: 'pouch', kind: 'organ', color: C.endoLight, d: 'M200,142 L130,138 C126,142 126,148 130,152 L200,154 Z', node: 'en-poltsa', label: '1. faringe poltsa', labelAt: [208, 148], pin: [168, 145] },
      { id: 'pouch-w', group: 'endo', width: 2.5, d: 'M200,142 L130,138 C126,142 126,148 130,152 L200,154' },
      { id: 'utr', kind: 'organ', group: 'ecto', d: blob(166, 62, 10, 12), node: 'ec-utrikulua', labelFrom: 2, label: 'Utrikulua', labelAt: [208, 66], pin: [170, 62] },
      { id: 'utr-l', kind: 'organ', color: C.endolymph, d: blob(166, 62, 6, 8) },
      { id: 'sak', kind: 'organ', group: 'ecto', d: blob(164, 92, 9, 11), node: 'ec-sakulua', labelFrom: 2, label: 'Sakulua', labelAt: [208, 96], pin: [168, 92] },
      { id: 'sak-l', kind: 'organ', color: C.endolymph, d: blob(164, 92, 5.5, 7) },

      // Beat 0: neural crest condensation; Beat 1+: distinct malleus, incus, stapes
      { id: 'cond0', kind: 'organ', group: 'crest', d: blob(140, 114, 16, 13), goneAt: 1, labelUntil: 0, node: 'cr-root', label: 'Gandor neuralaren metaketa', sub: 'mesenkiman', labelAt: [92, 104], pin: [134, 114] },
      { id: 'mall', kind: 'organ', group: 'crest', d: 'M124,126 L130,104 C128,96 136,96 138,104 L132,126 Z', at: 1, node: 'cr-arku1', label: 'Mailua + ingudea', sub: 'I. arkutik', labelAt: [92, 86], pin: [132, 104] },
      { id: 'inc', kind: 'organ', group: 'crest', d: 'M138,100 C145,98 148,106 144,116 L146,120 L141,120 Z', at: 1, node: 'cr-arku1' },
      { id: 'stap', group: 'crest', width: 2.6, d: 'M146,114 L158,108 L158,118 L146,114 M159,107 L159,119', at: 1, node: 'cr-arku2', label: 'Ointokia', sub: 'II. arkutik', labelAt: [92, 136], pin: [154, 114] },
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

      // Beat 0–3: primitive tympanic cavity below ossicles; Beat 4+: expanded cavity enclosing ossicles
      { id: 'cav0', kind: 'organ', color: C.endoLight, d: 'M152,98 C158,86 176,86 178,104 L178,136 L152,136 Z', goneAt: 4, labelUntil: 3, node: 'en-kutxa', label: 'Hasierako tinpano kutxa', sub: '1. poltsa', labelAt: [208, 112], pin: [170, 112] },
      { id: 'cav4', kind: 'organ', color: C.endoLight, d: 'M140,48 C154,38 180,44 180,68 L180,136 L142,136 Z', at: 4, node: 'en-kutxa', label: 'Tinpano kutxa', sub: '8. hilabetea', labelAt: [208, 46], pin: [172, 56] },
      { id: 'cav4-w', group: 'endo', width: 2.2, d: 'M140,48 C154,38 180,44 180,68 L180,136', at: 4 },
      { id: 'eust', group: 'endo', width: 7, d: 'M166,134 L198,168', node: 'en-tronpa', labelFrom: 6, label: 'Eustakioren tronpa', sub: 'tinpanoa ↔ faringea', labelAt: [208, 162], pin: [184, 152] },

      // External acoustic meatus + meatal plug (apoptosis at beat 2)
      { id: 'meatus-bg', kind: 'organ', color: C.ectoLight, d: 'M100,88 L136,104 L132,118 L100,104 Z', at: 1, node: 'ec-hodia', label: 'Kanpoko entzumen hodia', sub: '1. arraildura', labelAt: [92, 72], pin: [114, 102] },
      { id: 'meatus-w', group: 'ecto', width: 2.5, d: 'M100,88 L136,104 M100,104 L132,118', at: 1 },
      { id: 'plug', kind: 'organ', color: C.plug, d: 'M116,96 L138,106 L134,119 L112,109 Z', at: 1, goneAt: 2, label: 'Meato tapoia', sub: 'apoptosiz hil', labelAt: [92, 112], pin: [126, 108] },

      // Tympanic membrane 3 distinct germ layers at beat 3+
      { id: 'tm-ec', group: 'ecto', width: 2.6, d: 'M135,98 L142,126', at: 3, node: 'ec-tinp-kanpo', label: 'Tinpanoa: kanpoan ekto', labelAt: [92, 134], pin: [137, 112] },
      { id: 'tm-me', group: 'meso', width: 2.6, d: 'M138,98 L145,126', at: 3, node: 'me-tinp-erdi', label: 'Erdian mesodermoa', labelAt: [92, 156], pin: [141, 118] },
      { id: 'tm-en', group: 'endo', width: 2.6, d: 'M141,98 L148,126', at: 3, node: 'en-tinp-barne', label: 'Barnean endodermoa', labelAt: [92, 178], pin: [145, 122] },

      // Recognizable malleus, incus, stapes chain
      { id: 'mal', kind: 'organ', group: 'crest', d: 'M144,108 L150,72 C148,64 157,64 158,72 L152,86 L147,110 Z', node: 'cr-arku1', label: 'Hezurtxoen katea', sub: 'mailua → ingudea → ointokia', labelAt: [92, 38], pin: [154, 72] },
      { id: 'inc', kind: 'organ', group: 'crest', d: 'M158,68 C166,66 168,76 164,86 L166,92 L160,92 Z', node: 'cr-arku1' },
      { id: 'sta', group: 'crest', width: 2.4, d: 'M165,86 L179,80 L179,91 L165,86', node: 'cr-arku2' },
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
      // Beat 0–1: pharyngeal arches I & II + 1st cleft + 6 hillocks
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

      // Beat 2+: sculpted human auricle (helix, antihelix, tragus, concha, earlobe)
      {
        id: 'pab', kind: 'organ', group: 'ecto',
        d: 'M152,28 C122,26 106,60 112,104 C116,134 128,166 148,166 C164,166 170,150 166,136 C176,126 180,104 176,82 C180,52 170,30 152,28 Z',
        at: 2, node: 'ec-pabiloia', label: 'Belarriaren pabiloia', sub: '6 goraguneak tolestuz', labelAt: [208, 68], pin: [172, 74],
      },
      { id: 'concha', kind: 'organ', color: C.ectoLight, d: 'M158,84 C140,80 134,104 142,122 C148,132 162,128 164,112 C166,98 164,86 158,84 Z', at: 2, node: 'ec-pabiloia' },
      { id: 'helix', kind: 'thin', color: C.white, width: 3, d: 'M166,54 C156,36 124,40 120,76 C118,108 128,144 148,148', at: 2 },
      { id: 'antihelix', kind: 'thin', color: C.ectoDeep, width: 2.2, d: 'M154,62 C136,58 130,82 134,106 C136,124 144,132 152,130', at: 2 },
      { id: 'tragus', kind: 'organ', color: C.ectoMid, d: 'M168,94 C160,96 160,114 168,116 Z', at: 2 },
      { id: 'hole', kind: 'organ', color: C.ectoDeep, d: blob(156, 108, 7, 9), at: 2, node: 'ec-hodia', label: 'Kanpoko entzumen hodia', labelAt: [92, 114], pin: [152, 108] },
    ],
    rules: [
      { at: 0, text: 'Kanpoko belarria: pabiloia (ektodermoa) + entzumen hodia (1. arraildura)' },
      { at: 1, text: 'I. eta II. arkuetan 6 goragune (3 + 3)' },
      { at: 2, text: '6 goraguneak tolestu → belarriaren pabiloia' },
      { at: 3, text: 'Ez daude bi pabiloi berdin, ezta norberaren biak ere' },
    ],
  },
];

/** Names stacked so none overlaps in the simulator's Eskema panel too (the slides also spread them per beat). */
export const PLATES_23: StagePlate[] = RAW.map(studyPlate).map((pl) => ({ ...pl, parts: spreadLabels(pl.parts) }));
