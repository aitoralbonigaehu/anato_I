import type { PlateView, StagePlate } from '@/content/sim-scheme';
import { blob, spreadLabels } from './plate-kit';

/**
 * Topic 11 stage drawings (300 × 190 frame, midline x = 150, names in the gutters x ≤ 92 / x ≥ 208).
 * Colours match week11-structures.ts and topic 10's heart-tube segments.
 * Each plate mirrors the composition of its notes figure (irudia-1..16).
 */

const C = {
  cushion: '#8fd3c7',
  cushionDeep: '#3ea89c',
  matrix: '#d7f3ee',
  atrium: '#ef7d2d',
  atriumLight: '#f8dcc4',
  sinus: '#9b7bf0',
  sinusLight: '#cdbdf8',
  vent: '#22b8cf',
  ventLight: '#c4edf4',
  bulb: '#3fbf73',
  prox: '#2fa865',
  conus: '#9ccc3c',
  trunk: '#d2bf86',
  aorta: '#e5484d',
  pulm: '#3b82f6',
  sp: '#6ba4e8',
  ss: '#d9c441',
  hole: '#ffd166',
  wall: '#f2ece1',
  myo: '#d96b6b',
  crista: '#a3306a',
  node: '#ffd23f',
};

const FRONT: PlateView = { name: 'Aurretik (ebaketa frontala)', top: 'goian', left: 'eskuina', right: 'ezkerra' };
const BACK: PlateView = { name: 'Atzetik ikusita', top: 'goian', left: 'ezkerra', right: 'eskuina' };
const TOP: PlateView = { name: 'Goitik ikusita', top: 'aurrea goian', left: 'eskuina', right: 'ezkerra' };
const CROSS: PlateView = { name: 'Zeharkako ebaketa', top: 'aurrea goian', left: 'eskuina', right: 'ezkerra' };

const RAW: StagePlate[] = [
  /* ═══════════════ 1 · Trenkadatze mekanismoak ═══════════════ */
  {
    stage: 'trenkadatze-mekanismoak',
    title: 'Trenkadak sortzeko bi mekanismoak',
    view: FRONT,
    tree: ['kx-kuxin', 'bn-bi'],
    rules: [
      { at: 1, text: '27.–37. egunak (4.–5. asteak): trenkadatze garaia' },
      { at: 3, text: '1. mekanismoa: bi kuxin fusionatu, edo kuxin bakarra luzatu' },
      { at: 6, text: '2. mekanismoa: pareta muskularrak hazi → trenkada muskularra (ez osoa)' },
    ],
    parts: [
      // Beat 0–1: heart loop overview (mirrors irudia-1)
      { id: 'loop-atr', kind: 'organ', color: C.atriumLight, d: blob(150, 56, 44, 22), goneAt: 2, labelUntil: 1, label: 'Atal aurikularra', labelAt: [208, 44], pin: [182, 54] },
      { id: 'loop-bulb', kind: 'organ', color: C.prox, d: blob(124, 120, 22, 32), goneAt: 2, labelUntil: 1, label: 'Atal bulbarra', labelAt: [92, 118], pin: [116, 120] },
      { id: 'loop-vent', kind: 'organ', color: C.vent, d: blob(172, 122, 24, 30), goneAt: 2, labelUntil: 1, label: 'Atal bentrikularra', labelAt: [208, 122], pin: [182, 122] },
      { id: 'loop-out', color: C.trunk, width: 10, d: 'M130,90 C134,64 140,44 146,24', goneAt: 2, labelUntil: 1, label: 'Enbor arteriosoa', labelAt: [92, 36], pin: [142, 42] },
      // Beats 2–4: mechanism 1 — endocardial cushions in a chamber
      { id: 'm1-box', kind: 'organ', color: C.wall, d: blob(150, 74, 44, 34), at: 2, label: 'Barrunbearen pareta', labelAt: [208, 42], pin: [186, 56] },
      { id: 'm1-cL', kind: 'organ', color: C.cushion, d: blob(118, 74, 13, 15), at: 2, goneAt: 3, labelUntil: 2, node: 'kx-kuxin', label: 'Endokardio kuxina', sub: 'matrizea + endokardioa', labelAt: [92, 68], pin: [118, 74] },
      { id: 'm1-cR', kind: 'organ', color: C.cushion, d: blob(182, 74, 13, 15), at: 2, goneAt: 3, node: 'kx-kuxin' },
      { id: 'm1-mat', kind: 'organ', color: C.matrix, d: blob(118, 74, 6, 7), at: 2, goneAt: 3, labelUntil: 2, label: 'Zelula kanpoko matrizea', labelAt: [208, 76], pin: [120, 74] },
      { id: 'm1-fused', kind: 'organ', color: C.cushionDeep, d: 'M108,65 C128,69 172,69 192,65 L192,83 C172,79 128,79 108,83 Z', at: 3, node: 'kx-kuxin', label: 'Bi kuxin fusionatuta', sub: '1. mekanismoa: trenkada', labelAt: [92, 66], pin: [148, 74] },
      { id: 'm1-one', kind: 'flow', color: C.cushionDeep, width: 2.5, d: 'M112,86 L184,86', at: 4, label: 'Edo kuxin bakarra luzatuz', labelAt: [208, 86], pin: [164, 86] },
      // Beats 5–6: mechanism 2 — two primitive ventricles + muscular septum (incomplete)
      { id: 'm2-vR', kind: 'organ', color: C.prox, d: blob(126, 146, 22, 26), at: 5, node: 'bn-bi', label: 'Hasierako esk. bentrikulua', labelAt: [92, 142], pin: [118, 148] },
      { id: 'm2-vL', kind: 'organ', color: C.vent, d: blob(174, 146, 22, 26), at: 5, node: 'bn-bi', label: 'Hasierako ezk. bentrikulua', labelAt: [208, 142], pin: [182, 148] },
      { id: 'm2-sept', kind: 'organ', color: C.myo, d: 'M144,166 L144,138 C144,132 156,132 156,138 L156,166 Z', at: 6, node: 'bn-musk', label: 'Trenkada muskularra', sub: 'ez da osoa', labelAt: [150, 176], pin: [150, 152] },
      { id: 'm2-gap', kind: 'organ', color: C.hole, d: blob(150, 130, 7, 5), at: 6, label: 'Goian irekita', labelAt: [208, 114], pin: [152, 130] },
    ],
  },

  /* ═══════════════ 2 · Septum primum (mirrors irudia-2 & 3) ═══════════════ */
  {
    stage: 'septum-primum',
    title: 'Septum primuma eta bi ostiumak',
    view: FRONT,
    tree: ['au-kom', 'kx-ab'],
    rules: [
      { at: 4, text: 'Ostium primuma: septum primumaren eta kuxinen artean' },
      { at: 5, text: 'Ostium primuma itxi aurretik, goian ostium secunduma' },
    ],
    parts: [
      { id: 'atria', kind: 'organ', color: C.atriumLight, d: 'M98,64 C98,32 202,32 202,64 C202,94 184,108 150,108 C116,108 98,94 98,64 Z', node: 'au-kom', label: 'Aurikula komuna', labelAt: [92, 42], pin: [112, 54] },
      { id: 'vent', kind: 'organ', color: C.ventLight, d: 'M106,118 C106,102 194,102 194,118 C194,164 176,178 150,178 C124,178 106,164 106,118 Z', label: 'Atal bentrikularra', labelAt: [208, 152], pin: [178, 150] },
      { id: 'avc', kind: 'organ', color: C.wall, d: 'M130,100 L170,100 L170,118 L130,118 Z', label: 'Erreten AB', labelAt: [92, 114], pin: [136, 110] },
      { id: 'sp-start', kind: 'organ', color: C.sp, d: 'M145,38 L155,38 L155,58 L145,58 Z', at: 1, goneAt: 2, labelUntil: 1, node: 'au-sp', label: 'Septum primum', sub: 'sabaian · 4. aste amaiera', labelAt: [208, 42], pin: [152, 48] },
      { id: 'sp-grow', kind: 'organ', color: C.sp, d: 'M145,38 L155,38 L155,86 C153,82 147,82 145,86 Z', at: 2, node: 'au-sp', label: 'Septum primum', sub: 'ilargi erdia', labelAt: [208, 44], pin: [152, 62] },
      { id: 'cush', kind: 'organ', color: C.cushion, d: blob(150, 108, 15, 9), at: 3, node: 'kx-ab', label: 'Endokardio kuxinak', sub: 'goikoa eta behekoa', labelAt: [92, 134], pin: [146, 108] },
      { id: 'op', kind: 'organ', color: C.hole, d: blob(150, 92, 8, 7), at: 4, goneAt: 6, node: 'au-op', label: 'Ostium primum', sub: 'ixten da', labelAt: [92, 88], pin: [148, 92] },
      { id: 'op-flow', kind: 'flow', color: '#ffffff', width: 2, d: 'M126,86 C140,92 160,92 174,86', at: 4, goneAt: 6 },
      { id: 'os', kind: 'organ', color: C.hole, d: blob(150, 56, 7, 8), at: 5, node: 'au-os', label: 'Ostium secundum', sub: 'goiko aldean', labelAt: [208, 74], pin: [152, 56] },
      { id: 'os-flow', kind: 'flow', color: '#ffffff', width: 2, d: 'M126,60 C140,56 160,56 174,60', at: 5 },
      { id: 'op-close', kind: 'organ', color: C.cushionDeep, d: 'M144,86 L156,86 L156,102 L144,102 Z', at: 6, node: 'kx-ab', label: 'Kuxinen luzapenak', sub: 'ostium primuma itxita', labelAt: [208, 106], pin: [152, 94] },
    ],
  },

  /* ═══════════════ 3 · Septum secundum eta zulo obala (mirrors irudia-4) ═══════════════ */
  {
    stage: 'zulo-obala',
    title: 'Septum secunduma eta zulo obala',
    view: FRONT,
    tree: ['au-kom', 'sn-sinua'],
    rules: [
      { at: 4, text: 'Primuma (goian ostium secunduma) + secunduma (behean zulo obala)' },
      { at: 5, text: 'Jaio arte: esk. aurikula → zulo obala → ostium secunduma → ezk. aurikula' },
    ],
    parts: [
      { id: 'atria', kind: 'organ', color: C.atriumLight, d: 'M98,66 C98,32 202,32 202,66 C202,102 184,116 150,116 C116,116 98,102 98,66 Z', node: 'au-kom', label: 'Eskuineko aurikula', labelAt: [92, 46], pin: [112, 58] },
      { id: 'la-lbl', kind: 'label', d: '', label: 'Ezkerreko aurikula', labelAt: [208, 44], pin: [186, 58] },
      { id: 'sinus', kind: 'organ', color: C.sinusLight, d: blob(112, 74, 11, 20), node: 'sn-sinua', label: 'Zain sinua', sub: 'esk. atzeko paretan', labelAt: [92, 76], pin: [110, 74] },
      { id: 'cush', kind: 'organ', color: C.cushion, d: blob(150, 118, 18, 10), node: 'kx-ab', label: 'Septum intermedium', labelAt: [92, 134], pin: [144, 118] },
      { id: 'vent', kind: 'organ', color: C.ventLight, d: 'M106,126 C106,114 194,114 194,126 C194,166 176,178 150,178 C124,178 106,166 106,126 Z' },
      // Septum primum (left of viewer's midline = embryo's left = x=156)
      { id: 'sp-top', kind: 'organ', color: C.sp, d: 'M154,38 L161,38 L161,50 L154,50 Z', goneAt: 6, labelUntil: 5 },
      { id: 'sp-bot', kind: 'organ', color: C.sp, d: 'M154,68 L161,68 L161,110 L154,110 Z', node: 'au-sp', label: 'Septum primum', labelAt: [208, 96], pin: [158, 92], renamed: { at: 6, label: 'Zulo obalaren balbula', sub: 'primumaren beheko atala' } },
      { id: 'os', kind: 'organ', color: C.hole, d: blob(158, 59, 6, 9), node: 'au-os', label: 'Ostium secundum', sub: 'goian', labelAt: [208, 66], pin: [158, 59] },
      // Septum secundum (embryo's right = viewer's left = x=142)
      { id: 'ss', kind: 'organ', color: C.ss, d: 'M138,38 L147,38 L147,82 L138,82 Z M138,100 L147,100 L147,110 L138,110 Z', at: 1, node: 'au-ss', label: 'Septum secundum', sub: 'eskuinaldean', labelAt: [92, 28], pin: [142, 48] },
      { id: 'zo', kind: 'organ', color: C.hole, d: blob(142, 91, 6, 9), at: 2, node: 'au-zo', label: 'Zulo obala', sub: 'behean', labelAt: [92, 108], pin: [142, 91] },
      { id: 'spur', color: C.sinus, width: 3, d: 'M132,40 L140,56', at: 3, node: 'au-ss', label: 'Septum spurium + ezk. balbula', labelAt: [208, 128], pin: [136, 48] },
      { id: 'oblique', kind: 'flow', color: '#e5484d', width: 2.5, d: 'M122,94 C138,94 148,84 152,70 C156,58 168,54 184,54', at: 5, label: 'Ibilbide laprana', sub: 'jaio arte', labelAt: [208, 156], pin: [168, 56] },
    ],
  },

  /* ═══════════════ 4 · Jaiotza: zulo obala ixten da ═══════════════ */
  {
    stage: 'jaiotza',
    title: 'Jaiotza: zulo obala ixten da',
    view: FRONT,
    tree: ['au-sp', 'au-zo'],
    rules: [
      { at: 2, text: 'Birika zainak → ezk. aurikulan presioa gora → primuma secundumaren aurka' },
      { at: 5, text: 'Kasuen %20an fusioa ez osoa (arraildura txikia)' },
    ],
    parts: [
      { id: 'atria', kind: 'organ', color: C.atriumLight, d: 'M98,74 C98,38 202,38 202,74 C202,118 184,134 150,134 C116,134 98,118 98,74 Z', label: 'Eskuineko aurikula', labelAt: [92, 54], pin: [112, 68] },
      { id: 'la-fill', kind: 'organ', color: '#f8c2be', d: 'M152,42 C186,42 198,58 198,76 C198,110 182,128 152,128 Z', at: 2, label: 'Ezkerreko aurikula', sub: 'presioa handitzen', labelAt: [208, 86], pin: [182, 86] },
      { id: 'pveins', color: C.aorta, width: 3.5, d: 'M202,60 L184,66 M202,78 L184,78 M202,96 L184,90', at: 1, node: 'sn-birikaz', label: 'Birika zainak', sub: 'odol oxigenatua', labelAt: [208, 52], pin: [194, 64] },
      { id: 'ss', kind: 'organ', color: C.ss, d: 'M140,42 L148,42 L148,88 L140,88 Z M140,108 L148,108 L148,130 L140,130 Z', node: 'au-ss', label: 'Septum secundum', labelAt: [92, 34], pin: [144, 56] },
      { id: 'zo', kind: 'organ', color: C.hole, d: blob(144, 98, 5, 10), goneAt: 4, labelUntil: 3, node: 'au-zo', label: 'Zulo obala', labelAt: [92, 98], pin: [144, 98] },
      { id: 'sp-open', kind: 'organ', color: C.sp, d: 'M155,70 L162,70 L162,130 L155,130 Z', goneAt: 3, labelUntil: 2, node: 'au-sp', label: 'Septum primum', sub: 'zulo obalaren balbula', labelAt: [208, 126], pin: [158, 108] },
      { id: 'push', kind: 'flow', color: C.aorta, width: 2.5, d: 'M180,96 L154,96', at: 3, goneAt: 5, labelUntil: 3, label: 'Presioak bultzatzen', labelAt: [208, 114], pin: [168, 96] },
      { id: 'sp-shut', kind: 'organ', color: C.sp, d: 'M148,70 L155,70 L155,130 L148,130 Z', at: 3, node: 'au-sp', label: 'Primuma eta secunduma', sub: 'fusionatzen (1. urtea)', labelAt: [150, 168], pin: [151, 120], labelFrom: 4 },
      { id: 'slit', kind: 'flow', color: C.pulm, width: 2, d: 'M126,98 C138,98 148,86 164,86', at: 5, node: 'au-zo', label: 'Arraildura (%20)', sub: 'fusioa ez osoa · zianosia', labelAt: [92, 134], pin: [136, 96] },
    ],
  },

  /* ═══════════════ 5 · Aurikulen paretak (mirrors irudia-5) ═══════════════ */
  {
    stage: 'aurikulen-paretak',
    title: 'Aurikulen paretak: bi jatorri',
    view: FRONT,
    tree: ['sn-sinua', 'au-esktrab', 'sn-birikaz', 'au-ezktrab'],
    rules: [
      { at: 2, text: 'Eskuineko aurikula: lisoa = zain sinua · trabekulatua = atal aurikularra' },
      { at: 6, text: 'Ezkerreko aurikula: lisoa = 4 birika zain · trabekulatua = atal aurikularra' },
    ],
    parts: [
      // Right atrium (viewer's left)
      { id: 'ra-trab', kind: 'organ', color: C.atrium, d: 'M98,84 C98,48 124,42 138,44 L138,136 C112,136 98,118 98,84 Z', node: 'au-esktrab', label: 'Esk. atal trabekulatua', sub: 'belarritxoa · m. pektinioak', labelAt: [92, 116], pin: [108, 102] },
      { id: 'ra-pect', kind: 'thin', color: '#9c4814', width: 2, d: 'M102,68 L118,72 M100,86 L118,88 M102,104 L118,104', at: 2, node: 'au-esktrab' },
      { id: 'ra-smooth', kind: 'organ', color: C.sinus, d: 'M122,46 C136,44 146,52 146,88 C146,124 136,134 122,130 C118,104 118,74 122,46 Z', node: 'sn-eskliso', label: 'Esk. atal lisoa', sub: 'zain sinutik', labelAt: [92, 82], pin: [134, 88] },
      { id: 'svc', kind: 'organ', color: C.pulm, d: 'M126,24 L138,24 L138,48 L126,48 Z', at: 1, node: 'sn-eskliso', label: 'Goiko bena kaba', labelAt: [92, 32], pin: [130, 34] },
      { id: 'ivc', kind: 'organ', color: C.pulm, d: 'M126,128 L138,128 L138,162 L126,162 Z', at: 1, node: 'sn-eskliso', label: 'Beheko bena kaba', labelAt: [92, 154], pin: [130, 148] },
      { id: 'cs', kind: 'organ', color: '#6a4bc4', d: blob(140, 122, 4, 4), at: 1, node: 'sn-eskliso', label: 'Sinu koronarioa', labelAt: [150, 178], pin: [140, 124] },
      { id: 'crista', color: C.crista, width: 3.5, d: 'M120,48 C116,74 116,104 120,130', at: 3, node: 'au-esktrab', label: 'Gandor terminala', labelAt: [92, 62], pin: [118, 66] },
      { id: 'sa', kind: 'organ', color: C.node, d: blob(121, 50, 4, 4), at: 3, node: 'au-esktrab', label: 'Nodulu sinusala', labelAt: [92, 48], pin: [120, 50] },
      // Interatrial septum
      { id: 'sept', kind: 'organ', color: C.wall, d: 'M146,44 L154,44 L154,134 L146,134 Z' },
      // Left atrium (viewer's right)
      { id: 'la-trab', kind: 'organ', color: C.atrium, d: 'M162,44 C176,42 202,48 202,84 C202,118 188,136 162,136 Z', at: 4, node: 'au-ezktrab', label: 'Ezk. atal trabekulatua', sub: 'belarritxoa · m. pektinioak', labelAt: [208, 126], pin: [192, 108] },
      { id: 'la-smooth', kind: 'organ', color: '#e87c7f', d: 'M154,48 C170,46 184,58 184,88 C184,118 170,130 154,128 Z', at: 6, node: 'sn-ezkliso', label: 'Ezk. atal lisoa', sub: '4 birika zainetatik', labelAt: [208, 94], pin: [172, 92] },
      { id: 'pv-prim', color: C.aorta, width: 4, d: 'M172,72 L192,62', at: 4, goneAt: 5, labelUntil: 4, node: 'sn-birikaz', label: 'Birika zain primitiboa', sub: 'ebaginazio bakarra', labelAt: [208, 56], pin: [184, 66] },
      { id: 'pv4', color: C.aorta, width: 3, d: 'M160,64 L168,52 M176,64 L196,52 M160,104 L168,116 M176,104 L196,116', at: 5, node: 'sn-birikaz', label: '4 birika zain', sub: '2 ezker + 2 eskuin', labelAt: [208, 52], pin: [188, 56] },
    ],
  },

  /* ═══════════════ 6 · Erreten AB (mirrors irudia-6, 7, 9) ═══════════════ */
  {
    stage: 'erreten-ab',
    title: 'Erreten aurikulubentrikularraren trenkadatzea',
    view: FRONT,
    tree: ['bn-erreten', 'kx-ab'],
    rules: [
      { at: 1, text: 'Ertz bulbobentrikularra lautzen da' },
      { at: 2, text: 'Erreten AB eskuinera mugitzen, plano frontalean (ez horizontalean): aurikulak goi-atzean' },
      { at: 5, text: 'Goiko + beheko kuxinak → septum intermedium → bi zulo AB (plano frontalean)' },
    ],
    parts: [
      { id: 'trunk', color: C.trunk, width: 12, d: 'M136,24 L136,68', label: 'Enbor arteriosoa', labelAt: [92, 32], pin: [134, 40] },
      { id: 'atria', kind: 'organ', color: C.atriumLight, d: blob(150, 62, 48, 22), label: 'Aurikula komuna', sub: 'goi-atzean', labelAt: [208, 40], pin: [186, 56] },
      { id: 'vents', kind: 'organ', color: C.ventLight, d: 'M102,114 C102,74 198,74 198,114 C198,162 178,176 150,176 C122,176 102,162 102,114 Z' },
      { id: 'vR', kind: 'label', d: '', label: 'Esk. bentrikulua', labelAt: [92, 134], pin: [118, 132] },
      { id: 'vL', kind: 'label', d: '', label: 'Ezk. bentrikulua', labelAt: [208, 134], pin: [182, 132] },
      { id: 'ridge', color: C.myo, width: 6, d: 'M144,68 C144,86 146,98 152,102', goneAt: 2, thinAt: 1, labelUntil: 1, node: 'bn-erreten', label: 'Ertz bulbobentrikularra', sub: 'lautzen da', labelAt: [92, 68], pin: [145, 86] },
      // AV canal on left initially (beat 0–1), shifts right to center (beat 2+)
      { id: 'avc0', kind: 'organ', color: C.hole, d: blob(168, 114, 15, 11), goneAt: 2, labelUntil: 1, node: 'bn-erreten', label: 'Erreten AB', sub: 'ezkerrean hasieran', labelAt: [208, 102], pin: [176, 112] },
      { id: 'shift', kind: 'flow', color: C.aorta, width: 2.5, d: 'M166,114 L136,114', at: 2, goneAt: 4, labelUntil: 3, label: 'Eskuinera mugitzen', sub: 'plano frontalean', labelAt: [92, 98], pin: [148, 114] },
      { id: 'avc1', kind: 'organ', color: C.hole, d: blob(150, 114, 22, 13), at: 2, goneAt: 5, labelUntil: 4, node: 'bn-erreten', label: 'Erreten AB', sub: 'bi bentrikuluekin', labelAt: [208, 96], pin: [166, 112] },
      // 4 cushions (beat 4)
      { id: 'cTop', kind: 'organ', color: C.cushion, d: blob(150, 104, 10, 6), at: 4, goneAt: 5, labelUntil: 4, node: 'kx-ab', label: 'Goiko kuxina', sub: 'dortsala', labelAt: [208, 72], pin: [154, 103] },
      { id: 'cBot', kind: 'organ', color: C.cushion, d: blob(150, 124, 10, 6), at: 4, goneAt: 5, labelUntil: 4, node: 'kx-ab', label: 'Beheko kuxina', sub: 'bentrala', labelAt: [92, 158], pin: [146, 125] },
      { id: 'cLat', kind: 'organ', color: C.cushion, d: `${blob(128, 114, 5, 7)} ${blob(172, 114, 5, 7)}`, at: 4, node: 'kx-ab', label: 'Alboko kuxinak', labelAt: [208, 160], pin: [172, 116] },
      // Fused septum intermedium + 2 AV orifices (beat 5+)
      { id: 'septInt', kind: 'organ', color: C.cushionDeep, d: 'M144,100 L156,100 L156,128 L144,128 Z', at: 5, node: 'kx-zuloab', label: 'Septum intermedium', sub: 'goiko + beheko kuxinak', labelAt: [208, 76], pin: [152, 114] },
      { id: 'oR', kind: 'organ', color: C.hole, d: blob(134, 114, 8, 11), at: 5, node: 'kx-zuloab', label: 'Esk. zulo AB', labelAt: [92, 102], pin: [132, 114] },
      { id: 'oL', kind: 'organ', color: C.hole, d: blob(166, 114, 8, 11), at: 5, node: 'kx-zuloab', label: 'Ezk. zulo AB', labelAt: [208, 104], pin: [168, 114] },
      { id: 'ivs0', kind: 'organ', color: C.myo, d: 'M144,166 L144,142 C144,136 156,136 156,142 L156,166 Z', at: 8, node: 'bn-musk', label: 'Zulo primarioa', sub: 'bentrikuluen artean', labelAt: [150, 176], pin: [150, 134] },
    ],
  },

  /* ═══════════════ 7 · Balbula AB-ak (mirrors irudia-8 & 10) ═══════════════ */
  {
    stage: 'balbula-ab',
    title: 'Balbula aurikulubentrikularrak',
    view: FRONT,
    tree: ['kx-balbab', 'bn-papil'],
    rules: [
      { at: 1, text: 'Eskuinean trikuspidea (3 balba) · ezkerrean bikuspidea/mitrala (2 balba)' },
      { at: 3, text: 'Soka tendinosoak (3 mota): balbak ↔ muskulu papilarrak' },
    ],
    parts: [
      { id: 'atria', kind: 'organ', color: C.atriumLight, d: 'M100,66 C100,32 200,32 200,66 C200,88 184,96 150,96 C116,96 100,88 100,66 Z', label: 'Aurikulak', labelAt: [92, 42], pin: [116, 56] },
      { id: 'vents', kind: 'organ', color: C.ventLight, d: 'M102,102 C102,88 198,88 198,102 C198,158 178,176 150,176 C122,176 102,158 102,102 Z' },
      { id: 'septInt', kind: 'organ', color: C.cushionDeep, d: 'M143,84 L157,84 L157,104 L143,104 Z', label: 'Septum intermedium', labelAt: [208, 44], pin: [150, 90] },
      { id: 'ivs', kind: 'organ', color: C.myo, d: 'M144,104 L156,104 L156,174 L144,174 Z', label: 'Bentrikuluarteko trenkada', labelAt: [150, 184], pin: [150, 160] },
      // Mesenchymal swellings -> leaflets
      { id: 'tri', kind: 'organ', color: C.cushion, d: 'M108,96 L124,116 L129,96 Z M132,96 L138,116 L143,96 Z', node: 'kx-balbab', label: 'Balbula trikuspidea', sub: 'eskuinean · 3 balba', labelAt: [92, 92], pin: [122, 104] },
      { id: 'mit', kind: 'organ', color: C.cushion, d: 'M157,96 L163,116 L169,96 Z M174,96 L180,116 L192,96 Z', node: 'kx-balbab', label: 'Balbula mitrala', sub: 'ezkerrean · 2 balba', labelAt: [208, 92], pin: [178, 104] },
      { id: 'flow', kind: 'flow', color: C.aorta, width: 2, d: 'M126,74 L126,112 M174,74 L174,112', at: 2, goneAt: 3, labelUntil: 2, label: 'Odolak balbak mehetzen', labelAt: [208, 68], pin: [174, 88] },
      // Chordae tendineae + papillary muscles
      { id: 'chR', color: '#7a7268', width: 2, d: 'M124,116 L120,142 M138,116 L136,142', at: 3, node: 'bn-papil', label: 'Soka tendinosoak', sub: '1., 2. eta 3. mailakoak', labelAt: [92, 128], pin: [122, 130] },
      { id: 'chL', color: '#7a7268', width: 2, d: 'M163,116 L164,142 M180,116 L180,142', at: 3, node: 'bn-papil' },
      { id: 'papR', kind: 'organ', color: C.myo, d: `${blob(119, 152, 6, 12)} ${blob(136, 152, 6, 12)}`, at: 3, node: 'bn-papil', label: 'Muskulu papilarrak', labelAt: [92, 150], pin: [119, 154] },
      { id: 'papL', kind: 'organ', color: C.myo, d: `${blob(164, 152, 6, 12)} ${blob(181, 152, 6, 12)}`, at: 3, node: 'bn-papil', label: 'Ezk. muskulu papilarrak', labelAt: [208, 154], pin: [181, 154] },
    ],
  },

  /* ═══════════════ 8 · Bentrikuluen arteko trenkada (mirrors irudia-9 & 16) ═══════════════ */
  {
    stage: 'bentrikulu-arteko-trenkada',
    title: 'Bentrikuluen arteko trenkada: bi atal',
    view: FRONT,
    tree: ['bn-bi', 'kx-mintz'],
    rules: [
      { at: 3, text: 'Zati muskularra: ez osoa, goitik odola pasatzen da' },
      { at: 4, text: 'Mintzezko atala (konoaren trenkadaren behea) → itxiera osoa' },
    ],
    parts: [
      { id: 'vR', kind: 'organ', color: C.prox, d: 'M102,94 C102,66 138,66 146,88 L146,162 C120,174 102,150 102,94 Z', node: 'bn-bi', label: 'Hasierako esk. bentrikulua', sub: 'hurbileko ataletik', labelAt: [92, 86], pin: [118, 100] },
      { id: 'vL', kind: 'organ', color: C.vent, d: 'M198,94 C198,66 162,66 154,88 L154,162 C180,174 198,150 198,94 Z', node: 'bn-bi', label: 'Hasierako ezk. bentrikulua', sub: 'atal bentrikularretik', labelAt: [208, 86], pin: [182, 100] },
      { id: 'trab', kind: 'thin', color: '#1b6d7c', width: 2, d: 'M108,116 L122,122 M108,136 L124,140 M176,120 L192,116 M174,140 L190,136', at: 2, node: 'bn-musk', label: 'Muskulu trenkadak', sub: 'eta muskulu papilarrak', labelAt: [92, 146], pin: [114, 138] },
      { id: 'musc', kind: 'organ', color: C.myo, d: 'M142,172 L142,112 C142,104 158,104 158,112 L158,172 Z', at: 3, node: 'bn-musk', label: 'Zati muskularra', sub: 'paretak hurbilduta · ez osoa', labelAt: [208, 148], pin: [152, 146] },
      { id: 'shunt', kind: 'flow', color: C.hole, width: 2.5, d: 'M130,94 L170,94', at: 3, goneAt: 4, labelUntil: 3, label: 'Goitik komunikazioa', labelAt: [150, 40], pin: [150, 94] },
      { id: 'conus', kind: 'organ', color: C.conus, d: 'M138,34 L162,34 L162,74 L138,74 Z', at: 4, node: 'bl-konoa', label: 'Arteria konoa', labelAt: [92, 42], pin: [146, 50] },
      { id: 'memb', kind: 'organ', color: C.cushionDeep, d: 'M144,74 L156,74 L156,110 L144,110 Z', at: 4, node: 'kx-mintz', label: 'Mintzezko atala', sub: 'konoaren trenkadaren behea', labelAt: [208, 48], pin: [152, 90] },
    ],
  },

  /* ═══════════════ 9 · Arteria konoa (mirrors irudia-16 & 11) ═══════════════ */
  {
    stage: 'arteria-konoa',
    title: 'Arteria konoaren trenkada laprana',
    view: FRONT,
    tree: ['bl-bulboa', 'kx-konog'],
    rules: [
      { at: 2, text: 'Bi gandor (atze-esk. eta aurre-ezk.) → trenkada laprana' },
      { at: 4, text: 'Beheko luzapena + trenkada muskularra + beheko kuxina = mintzezko zatia' },
    ],
    parts: [
      { id: 'trunk', kind: 'organ', color: C.trunk, d: 'M134,24 L166,24 L166,46 L134,46 Z', node: 'bl-enbor', label: 'Enbor arteriosoa', labelAt: [208, 34], pin: [158, 34] },
      { id: 'conus', kind: 'organ', color: C.conus, d: 'M126,46 L174,46 L178,108 L122,108 Z', node: 'bl-konoa', label: 'Arteria konoa', labelAt: [92, 52], pin: [132, 60], labelUntil: 2 },
      { id: 'vR', kind: 'organ', color: C.prox, d: blob(122, 144, 24, 28), node: 'bl-bulboa', label: 'Esk. bentrikulua', sub: 'atal trabekulatua', labelAt: [92, 148], pin: [112, 146] },
      { id: 'vL', kind: 'organ', color: C.vent, d: blob(178, 144, 24, 28), label: 'Ezk. bentrikulua', labelAt: [208, 148], pin: [188, 146] },
      { id: 'ivsM', kind: 'organ', color: C.myo, d: 'M144,126 L156,126 L156,174 L144,174 Z', node: 'bn-musk', label: 'Trenkada muskularra', labelAt: [150, 184], pin: [150, 158] },
      // Conus ridges (beat 1)
      { id: 'r1', kind: 'organ', color: C.cushion, d: blob(130, 74, 10, 16), at: 1, goneAt: 2, labelUntil: 1, node: 'kx-konog', label: 'Atze-esk. gandorra', labelAt: [92, 82], pin: [130, 74] },
      { id: 'r2', kind: 'organ', color: C.cushion, d: blob(170, 74, 10, 16), at: 1, goneAt: 2, labelUntil: 1, node: 'kx-konog', label: 'Aurre-ezk. gandorra', labelAt: [208, 82], pin: [170, 74] },
      // Oblique conal septum (beat 2+)
      { id: 'cSept', kind: 'organ', color: C.cushionDeep, d: 'M136,48 L146,48 L164,108 L154,108 Z', at: 2, node: 'kx-konot', label: 'Konoaren trenkada', sub: 'laprana', labelAt: [92, 76], pin: [148, 76] },
      // Infundibula (beat 3+)
      { id: 'infR', kind: 'flow', color: C.pulm, width: 3, d: 'M126,126 C128,96 132,74 138,48', at: 3, node: 'bl-eskinf', label: 'Esk. infundibulua', sub: 'aurre-eskuinean → birika', labelAt: [92, 108], pin: [130, 96] },
      { id: 'infL', kind: 'flow', color: C.aorta, width: 3, d: 'M172,126 C168,96 164,74 158,48', at: 3, node: 'bl-ezkinf', label: 'Ezk. infundibulua', sub: 'atze-ezkerrean → aorta', labelAt: [208, 96], pin: [166, 92] },
      // Membranous extension (beat 4)
      { id: 'memb', kind: 'organ', color: C.cushion, d: 'M144,104 L156,104 L156,128 L144,128 Z', at: 4, node: 'kx-mintz', label: 'Mintzezko zatia', sub: 'beheko luzapena', labelAt: [208, 120], pin: [152, 116] },
    ],
  },

  /* ═══════════════ 10 · Enbor arteriosoa (mirrors irudia-12) ═══════════════ */
  {
    stage: 'enbor-arteriosoa',
    title: 'Enbor arteriosoa: trenkada aortiko-pulmonar kiribila',
    view: FRONT,
    tree: ['kx-enborg', 'ar-aorta', 'ar-birika'],
    rules: [
      { at: 2, text: 'Behean: birika aurrean · Tartean: aorta esk. / birika ezk. · Goian: aorta aurrean' },
      { at: 5, text: 'Enborreko trenkada kiribila + konoaren trenkada: jarraiak dira' },
    ],
    parts: [
      // Trunk tube
      { id: 'trunk', kind: 'organ', color: C.wall, d: 'M116,28 L164,28 L170,154 L110,154 Z', node: 'bl-enbor' },
      // Spiral septum
      { id: 'spiral', color: C.cushionDeep, width: 6, d: 'M140,152 C116,126 164,96 140,66 C122,46 146,34 154,28', at: 1, node: 'kx-aortpulm', label: 'Trenkada aortiko- pulmonarra', sub: 'kiribila (espirala)', labelAt: [92, 92], pin: [138, 94] },
      // Pulmonary & aortic flow twisting
      { id: 'pulm', color: C.pulm, width: 5, d: 'M122,152 C118,124 128,98 148,74 C156,58 152,42 146,24', at: 0, node: 'ar-birika', label: 'Birika arteria', sub: 'esk. infundibulutik', labelAt: [92, 134], pin: [122, 134] },
      { id: 'aor', color: C.aorta, width: 5, d: 'M158,152 C162,124 150,98 130,74 C122,58 128,42 136,24', at: 0, node: 'ar-aorta', label: 'Goranzko aorta', sub: 'ezk. infundibulutik', labelAt: [92, 46], pin: [132, 42] },
      // 3 level cross-sections on the right (mirrors irudia-12!)
      { id: 'lvl-dist', kind: 'organ', color: C.wall, d: blob(188, 44, 13, 13), at: 4, label: 'Urrutikoa (goian)', sub: 'aorta aurrean', labelAt: [208, 44], pin: [198, 44] },
      { id: 'lvl-dist-s', color: C.cushionDeep, width: 3, d: 'M176,44 L200,44', at: 4 },
      { id: 'lvl-dist-a', kind: 'organ', color: C.aorta, d: blob(188, 37, 4, 3), at: 4 },
      { id: 'lvl-dist-p', kind: 'organ', color: C.pulm, d: blob(188, 51, 4, 3), at: 4 },

      { id: 'lvl-mid', kind: 'organ', color: C.wall, d: blob(188, 94, 13, 13), at: 3, label: 'Tartekoa (erdian)', sub: 'aorta esk. · birika ezk.', labelAt: [208, 94], pin: [198, 94] },
      { id: 'lvl-mid-s', color: C.cushionDeep, width: 3, d: 'M188,82 L188,106', at: 3 },
      { id: 'lvl-mid-a', kind: 'organ', color: C.aorta, d: blob(181, 94, 3, 4), at: 3 },
      { id: 'lvl-mid-p', kind: 'organ', color: C.pulm, d: blob(195, 94, 3, 4), at: 3 },

      { id: 'lvl-prox', kind: 'organ', color: C.wall, d: blob(188, 144, 13, 13), at: 2, label: 'Hurbilekoa (behean)', sub: 'birika aurrean', labelAt: [208, 144], pin: [198, 144] },
      { id: 'lvl-prox-s', color: C.cushionDeep, width: 3, d: 'M176,144 L200,144', at: 2 },
      { id: 'lvl-prox-p', kind: 'organ', color: C.pulm, d: blob(188, 137, 4, 3), at: 2 },
      { id: 'lvl-prox-a', kind: 'organ', color: C.aorta, d: blob(188, 151, 4, 3), at: 2 },

      { id: 'cont', kind: 'label', d: '', at: 5, node: 'kx-konot', label: 'Konoaren trenkadarekin jarraia', labelAt: [150, 178], pin: [140, 152] },
    ],
  },

  /* ═══════════════ 11 · Balbula semilunarrak (mirrors irudia-13 & 15) ═══════════════ */
  {
    stage: 'balbula-semilunarrak',
    title: 'Balbula semilunarrak eta arteria koronarioak',
    view: CROSS,
    tree: ['kx-semi', 'ar-koron'],
    rules: [
      { at: 2, text: 'Aorta: 2 alboko + atzekoa · Birika: 2 alboko + aurrekoa' },
      { at: 3, text: 'Arteria koronarioak: aorta balbularen alboko sinuetatik' },
    ],
    parts: [
      // Pulmonary valve (anterior = top)
      { id: 'pulm-ring', kind: 'organ', color: '#cfe0fb', d: blob(150, 62, 26, 22), node: 'ar-birika', label: 'Birika balbula', sub: 'aurrean · 3 balba', labelAt: [92, 48], pin: [130, 56] },
      { id: 'p-ant', kind: 'organ', color: C.cushion, d: blob(150, 48, 11, 7), at: 0, node: 'kx-semi', label: 'Aurreko balba', sub: 'birika balbulan', labelAt: [208, 44], pin: [156, 48] },
      { id: 'p-lat', kind: 'organ', color: C.cushion, d: `${blob(135, 68, 9, 7)} ${blob(165, 68, 9, 7)}`, at: 0, node: 'kx-semi', label: 'Bi alboko balbak', labelAt: [208, 70], pin: [168, 68] },
      // Aortic valve (posterior = bottom)
      { id: 'aor-ring', kind: 'organ', color: '#fbd0d1', d: blob(150, 130, 26, 22), node: 'ar-aorta', label: 'Aorta balbula', sub: 'atzean · 3 balba', labelAt: [92, 132], pin: [130, 130] },
      { id: 'a-latR', kind: 'organ', color: C.cushionDeep, d: blob(135, 122, 9, 7), at: 0, node: 'kx-semi' },
      { id: 'a-latL', kind: 'organ', color: C.cushionDeep, d: blob(165, 122, 9, 7), at: 0, node: 'kx-semi' },
      { id: 'a-post', kind: 'organ', color: C.cushionDeep, d: blob(150, 143, 11, 7), at: 0, node: 'kx-semi', label: 'Atzeko balba', sub: 'aorta balbulan', labelAt: [208, 152], pin: [156, 144] },
      // Hollowed pockets (beat 1)
      { id: 'cups', kind: 'thin', color: '#ffffff', width: 2, d: 'M144,48 C148,52 152,52 156,48 M130,122 C134,126 138,126 140,122 M160,122 C164,126 168,126 170,122', at: 1, label: 'Enara kabiko forma', sub: 'ahurrak (goitik zulatuak)', labelAt: [92, 90], pin: [135, 122] },
      // Coronary arteries (beat 3)
      { id: 'corR', color: C.aorta, width: 3.5, d: 'M128,120 C116,118 108,126 104,140', at: 3, node: 'ar-koron', label: 'Esk. arteria koronarioa', sub: 'alboko sinutik', labelAt: [92, 162], pin: [112, 126] },
      { id: 'corL', color: C.aorta, width: 3.5, d: 'M172,120 C184,118 192,126 196,140', at: 3, node: 'ar-koron', label: 'Ezk. arteria koronarioa', sub: 'miokardioa irrigatzen', labelAt: [208, 118], pin: [186, 124] },
    ],
  },

  /* ═══════════════ 12 · Jatorriak (summary map) ═══════════════ */
  {
    stage: 'jatorriak',
    title: 'Bihotz hodiatik bihotzera: jatorriak',
    view: FRONT,
    tree: ['bl-bulboa', 'bn-bi', 'au-kom', 'sn-sinua'],
    rules: [
      { at: 2, text: 'Bentrikulu trabekulatuak: esk. hurbileko ataletik · ezk. atal bentrikularretik' },
      { at: 4, text: 'Infundibuluak: arteria konotik · Aorta eta birika enborra: enbor arteriosotik' },
      { at: 5, text: 'Aurikula lisoak: esk. zain sinutik · ezk. 4 birika zainetatik' },
    ],
    parts: [
      // Beats 0–1: straight / looping tube
      { id: 't-enbor', kind: 'organ', color: C.trunk, d: blob(150, 32, 12, 10), goneAt: 2, labelUntil: 1, node: 'bl-enbor', label: 'Enbor arteriosoa', labelAt: [208, 32], pin: [158, 32] },
      { id: 't-kono', kind: 'organ', color: C.conus, d: blob(150, 54, 13, 10), goneAt: 2, labelUntil: 1, node: 'bl-konoa', label: 'Arteria konoa', labelAt: [92, 54], pin: [142, 54] },
      { id: 't-hurbil', kind: 'organ', color: C.prox, d: blob(150, 78, 15, 11), goneAt: 2, labelUntil: 1, node: 'bl-bulboa', label: 'Hurbileko atala', labelAt: [208, 78], pin: [160, 78] },
      { id: 't-bent', kind: 'organ', color: C.vent, d: blob(150, 106, 17, 13), goneAt: 2, labelUntil: 1, node: 'bn-bi', label: 'Atal bentrikularra', labelAt: [92, 106], pin: [138, 106] },
      { id: 't-auri', kind: 'organ', color: C.atrium, d: blob(150, 134, 19, 12), goneAt: 2, labelUntil: 1, node: 'au-kom', label: 'Atal aurikularra', labelAt: [208, 134], pin: [164, 134] },
      { id: 't-sinu', kind: 'organ', color: C.sinus, d: blob(150, 160, 22, 10), goneAt: 2, labelUntil: 1, node: 'sn-sinua', label: 'Zain sinua', labelAt: [92, 160], pin: [134, 160] },
      // Beats 2–6: septated heart front view (colour-coded by origin; embryo's right on viewer's left)
      { id: 'h-aor', color: C.trunk, width: 7, d: 'M158,90 C158,64 148,42 138,26', at: 4, node: 'ar-aorta', label: 'Aorta (enborretik)', labelAt: [92, 34], pin: [144, 38] },
      { id: 'h-pulm', color: C.trunk, width: 7, d: 'M136,90 C138,64 150,46 164,34', at: 4, node: 'ar-birika', label: 'Birika enborra (enborretik)', labelAt: [208, 34], pin: [158, 40] },
      { id: 'h-infR', kind: 'organ', color: C.conus, d: blob(136, 98, 12, 14), at: 3, node: 'bl-eskinf', label: 'Infundibuluak', sub: 'arteria konotik', labelAt: [92, 62], pin: [132, 92] },
      { id: 'h-infL', kind: 'organ', color: C.conus, d: blob(160, 98, 12, 14), at: 3, node: 'bl-ezkinf' },
      { id: 'h-vR', kind: 'organ', color: C.prox, d: blob(126, 138, 22, 28), at: 2, node: 'bl-bulboa', label: 'Esk. bentrikulua', sub: 'hurbileko ataletik', labelAt: [92, 148], pin: [116, 142] },
      { id: 'h-vL', kind: 'organ', color: C.vent, d: blob(172, 138, 22, 28), at: 2, node: 'bn-bi', label: 'Ezk. bentrikulua', sub: 'atal bentrikularretik', labelAt: [208, 148], pin: [182, 142] },
      { id: 'h-aR', kind: 'organ', color: C.atrium, d: blob(112, 82, 14, 18), at: 2, node: 'au-esktrab', label: 'Aurikula trabekulatuak', sub: 'atal aurikularretik', labelAt: [208, 72], pin: [188, 82] },
      { id: 'h-aL', kind: 'organ', color: C.atrium, d: blob(188, 82, 14, 18), at: 2, node: 'au-ezktrab' },
      // Beat 5: smooth walls (right atrium = viewer's left, left atrium = viewer's right)
      { id: 'b-ra', kind: 'organ', color: C.sinus, d: blob(126, 78, 13, 17), at: 5, node: 'sn-eskliso', label: 'Esk. atal lisoa', sub: 'zain sinutik', labelAt: [92, 102], pin: [124, 78] },
      { id: 'b-la', kind: 'organ', color: C.aorta, d: blob(174, 78, 13, 17), at: 5, node: 'sn-ezkliso', label: 'Ezk. atal lisoa', sub: '4 birika zainetatik', labelAt: [208, 108], pin: [174, 78] },
    ],
  },
];

export const PLATES_11: StagePlate[] = RAW.map((pl) => ({ ...pl, parts: spreadLabels(pl.parts) }));
