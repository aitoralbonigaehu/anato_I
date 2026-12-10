import type { SchemeGroup, SchemeNode, SchemeRecap } from '@/content/sim-scheme';

/**
 * Topic 15 (urogenital system: urinary tract & adrenals) lineage scheme.
 * Colours match week15-structures.ts: pronephros pink, mesonephros orange, mesonephric duct purple,
 * ureteric bud lilac, metanephric blastema magenta, endoderm (urogenital sinus) gold, ectoderm blue.
 */
const at = (stage: string, beat: number) => ({ stage, beat });

export const GROUPS_15: SchemeGroup[] = [
  { id: 'pro', title: 'Pronefrosa', short: 'Pronefrosa', color: '#e14d94', originNote: 'Bitarteko mesodermoa · lepo mailan', at: at('sarrera', 1) },
  { id: 'meso', title: 'Mesonefrosa eta gandorra', short: 'Mesonefrosa', color: '#ea7b1a', originNote: 'Kordoi nefrogenoa · toraxetik sakrora', at: at('sarrera', 1) },
  { id: 'wolff', title: 'Hodi mesonefrikoa (Wolff)', short: 'Wolff hodia', color: '#7c3aed', originNote: 'Luzetarako hodi biltzailea (more iluna)', at: at('mesonefrosa', 1) },
  { id: 'kimu', title: 'Ureter kimua (biltzailea)', short: 'Sistema biltzailea', color: '#8b5cf6', originNote: 'Hodi mesonefrikoaren mutur kaudaletik', at: at('metanefrosa', 1) },
  { id: 'blast', title: 'Blastema metanefrikoa (iraizlea)', short: 'Sistema iraizlea', color: '#db2777', originNote: 'Bitarteko mesodermotik · nefronak', at: at('metanefrosa', 2) },
  { id: 'endo', title: 'Endodermoa (sinu urogenitala)', short: 'Endodermoa', color: '#ca8a04', originNote: 'Kloaka → maskuria, uretra, urakoa', at: at('sinu-urogenitala', 0) },
  { id: 'ekto', title: 'Ektodermoa eta gandor neurala', short: 'Ektodermoa', color: '#2563eb', originNote: 'Giltzurrungaineko muina · hobi nabikularra', at: at('giltzurrun-gaineko-guruinak', 1) },
];

export const NODES_15: SchemeNode[] = [
  // ── PRONEFROSA ──
  {
    id: 'pr-pro', group: 'pro', label: 'Pronefrosa', sub: 'lepo mailan · 4. astea · ez funtzionala', kind: 'gone',
    structureId: 'pronefrosa', at: at('sarrera', 1),
  },
  {
    id: 'pr-nefr', group: 'pro', parentId: 'pr-pro', label: 'Nefrotomak (7–10 bikote)', sub: 'zelula metaketa → xixkua', kind: 'step',
    structureId: 'nefrotomak', at: at('pronefrosa', 1),
  },
  {
    id: 'pr-hodix', group: 'pro', parentId: 'pr-nefr', label: 'Hodixka pronefrikoak', sub: 'zuzenak · erdikoa zelomara', kind: 'step',
    structureId: 'hodixka-pronefrikoak', at: at('nefrotomak', 1),
  },
  {
    id: 'pr-hodi', group: 'pro', parentId: 'pr-hodix', label: 'Hodi pronefrikoa', sub: 'alboko zabalguneak batuta', kind: 'gone',
    structureId: 'hodi-pronefrikoa', at: at('nefrotomak', 3),
  },
  {
    id: 'pr-glom', group: 'pro', parentId: 'pr-hodix', label: 'Glomeruluak eta korpuskulua', sub: 'kanpokoak (zelomara) · barnekoak (txanoa)', kind: 'gone',
    structureId: 'glomeruluak', match: ['kanpoko-glomeruluak', 'barneko-glomeruluak', 'korpuskulua'], at: at('glomeruluak', 0),
  },

  // ── MESONEFROSA ──
  {
    id: 'ms-meso', group: 'meso', label: 'Mesonefrosa', sub: 'kordoi nefrogenoak · 4. astea', kind: 'origin',
    structureId: 'mesonefrosa', match: ['kordoi-nefrogenoa'], at: at('sarrera', 1),
  },
  {
    id: 'ms-gandor', group: 'meso', parentId: 'ms-meso', label: 'Gandor urogenitala', sub: 'gernu gandorra (alboan) + gonada (erdian)', kind: 'step',
    structureId: 'gandor-urogenitala', match: ['gernu-gandorra', 'gonada-gandorra'], at: at('mesonefrosa', 2),
  },
  {
    id: 'ms-hodix', group: 'meso', parentId: 'ms-gandor', label: 'Hodixka mesonefrikoak', sub: 'xixkutik · bihurrituak · Bowman kapsula', kind: 'gone',
    structureId: 'hodixka-mesonefrikoak', match: ['xixku-mesonefrikoa', 'kapsula-glomerularra', 'arteriola-aferentea', 'arteriola-eferentea'], at: at('mesonefros-hodixkak', 0),
  },
  {
    id: 'ms-fetu', group: 'meso', parentId: 'ms-gandor', label: 'Fetu-kortexa → kortexa', sub: 'giltzurrungaineko guruina (mesodermoa)', kind: 'fate',
    structureId: 'fetu-kortexa', match: ['behin-betiko-kortexa', 'giltzurrun-gaineko-guruinak'], at: at('giltzurrun-gaineko-guruinak', 1),
  },

  // ── HODI MESONEFRIKOA (WOLFF) ──
  {
    id: 'wf-hodi', group: 'wolff', label: 'Hodi mesonefrikoa (Wolff)', sub: 'more iluna · hodi biltzailea', kind: 'origin',
    structureId: 'hodi-mesonefrikoa', at: at('mesonefrosa', 1),
  },
  {
    id: 'wf-trig', group: 'wolff', parentId: 'wf-hodi', label: 'Trigonoa', sub: 'maskuriaren atzeko horman (mesodermoa)', kind: 'fate',
    structureId: 'trigonoa', at: at('gernu-maskuria', 3),
    late: { at: at('gernu-maskuria', 4), label: 'Trigonoa (epitelio endodermikoa)', sub: 'hirukiaren aztarna geratzen' },
  },

  // ── URETER KIMUA (SISTEMA BILTZAILEA) ──
  {
    id: 'km-kimua', group: 'kimu', label: 'Ureter kimua', sub: '28.–29. eguna · sistema biltzailea', kind: 'origin',
    structureId: 'ureter-kimua', match: ['metanefros-hasikina'], at: at('metanefrosa', 1),
  },
  {
    id: 'km-ureter', group: 'kimu', parentId: 'km-kimua', label: 'Ureterra eta pelbisa', sub: 'pelbisa inbutu nagusia (kanpoan)', kind: 'fate',
    structureId: 'giltzurrun-pelbisa', match: ['ureterra'], at: at('sistema-biltzailea', 1),
  },
  {
    id: 'km-kaliz', group: 'kimu', parentId: 'km-ureter', label: 'Kaliza nagusiak eta txikiak', sub: '2–3 nagusi · txikiak 7. astean', kind: 'step',
    structureId: 'kaliza-nagusiak', match: ['kaliza-txikiak'], at: at('sistema-biltzailea', 2),
  },
  {
    id: 'km-biltz', group: 'kimu', parentId: 'km-kaliz', label: 'Hodi biltzaileak', sub: '9.–10. astea · gernua biltzen', kind: 'fate',
    structureId: 'hodi-biltzaileak', at: at('sistema-biltzailea', 3),
  },

  // ── BLASTEMA METANEFRIKOA (SISTEMA IRAIZLEA) ──
  {
    id: 'bl-blast', group: 'blast', label: 'Blastema metanefrikoa', sub: 'alde sakroan · sistema iraizlea', kind: 'origin',
    structureId: 'blastema-metanefrikoa', match: ['metanefrosa'], at: at('metanefrosa', 2),
  },
  {
    id: 'bl-kaps', group: 'blast', parentId: 'bl-blast', label: 'Kapsula → xixku metanefrikoa', sub: 'hodi biltzailearen muturrean', kind: 'step',
    structureId: 'kapsula-metanefrikoa', match: ['xixku-metanefrikoa'], at: at('nefrona', 0),
  },
  {
    id: 'bl-nefr', group: 'blast', parentId: 'bl-kaps', label: 'Nefrona (unitate funtzionala)', sub: 'proximala · Henle lakioa · distala', kind: 'fate',
    structureId: 'nefrona', match: ['hodixka-bihurgunetsu-proximala', 'henle-lakioa', 'hodixka-bihurgunetsu-distala'], at: at('nefrona', 4),
  },
  {
    id: 'bl-giltz', group: 'blast', parentId: 'bl-blast', label: 'Behin betiko giltzurruna', sub: 'sakrotik lunbarrera igotzen', kind: 'fate',
    structureId: 'giltzurruna', at: at('giltzurrun-igoera', 0),
  },

  // ── ENDODERMOA (SINU UROGENITALA) ──
  {
    id: 'en-kloaka', group: 'endo', label: 'Kloaka → sinu urogenitala', sub: '4.–7. asteak · atzean uzki hodia', kind: 'origin',
    structureId: 'sinu-urogenitala', match: ['kloaka', 'uzki-hodia', 'perineoa', 'trenkada-uroerrektala'], at: at('sinu-urogenitala', 0),
  },
  {
    id: 'en-mask', group: 'endo', parentId: 'en-kloaka', label: 'Gernu maskuria', sub: 'goiko zabalgunea (epitelio endodermikoa)', kind: 'fate',
    structureId: 'gernu-maskuria', at: at('sinu-urogenitala', 2),
  },
  {
    id: 'en-urako', group: 'endo', parentId: 'en-mask', label: 'Alantoidea → urakoa', sub: 'erdiko zilbor-lotailua (fistulak ez bada ixten)', kind: 'fate',
    structureId: 'urakoa', match: ['alantoidea', 'erdiko-zilbor-lotailua', 'fistula-urakala'], at: at('sinu-urogenitala', 6),
  },
  {
    id: 'en-pelb', group: 'endo', parentId: 'en-kloaka', label: 'Atal pelbianoa → uretra', sub: 'eme: ~4 cm + guruinak · ar: prostatikoa + mintzezkoa', kind: 'fate',
    structureId: 'atal-pelbianoa', match: ['uretra', 'uretra-prostatikoa', 'mintzezko-uretra', 'prostata', 'uretra-guruinak'], at: at('sinu-urogenitala', 3),
  },
  {
    id: 'en-sinudef', group: 'endo', parentId: 'en-kloaka', label: 'Behin-betiko sinu urogenitala', sub: 'eme: baginaren bestibulua · ar: zakil uretra', kind: 'fate',
    structureId: 'behin-betiko-sinu-urogenitala', match: ['baginaren-bestibulua', 'zakil-uretra', 'zakila'], at: at('sinu-urogenitala', 4),
  },

  // ── EKTODERMOA ETA GANDOR NEURALA ──
  {
    id: 'ek-muina', group: 'ekto', label: 'Giltzurrungaineko muina', sub: 'gandor neuraletik · epinefrina/norepinefrina', kind: 'origin',
    structureId: 'gandor-neurala', at: at('giltzurrun-gaineko-guruinak', 1),
  },
  {
    id: 'ek-kordoi', group: 'ekto', label: 'Kordoi ektodermikoa', sub: 'glandearen muturretik barnerantz', kind: 'origin',
    structureId: 'kordoi-ektodermikoa', match: ['glandea', 'ildo-koronarioa'], at: at('zakil-uretra', 1),
  },
  {
    id: 'ek-hobia', group: 'ekto', parentId: 'ek-kordoi', label: 'Hobi nabikularra eta kanpo-zuloa', sub: 'epitelio ektodermikoa', kind: 'fate',
    structureId: 'hobi-nabikularra', match: ['kanpoko-uretra-zuloa'], at: at('zakil-uretra', 2),
  },
  {
    id: 'ek-prep', group: 'ekto', parentId: 'ek-kordoi', label: 'Prepuzioa', sub: 'alboko trenkadak → xixkuak → ireki', kind: 'fate',
    structureId: 'prepuzioa', at: at('zakil-uretra', 4),
  },
];

export const RECAPS_15: SchemeRecap[] = [
  {
    id: 'r-1',
    number: '1.1–1.2',
    title: 'Pronefrosa eta mesonefrosa (ez funtzionalak)',
    stages: ['sarrera', 'pronefrosa', 'nefrotomak', 'glomeruluak', 'mesonefrosa', 'mesonefros-hodixkak'],
    groups: ['pro', 'meso', 'wolff'],
    pick: {
      pro: ['pr-hodi', 'pr-glom'],
      meso: ['ms-hodix'],
      wolff: ['wf-hodi'],
    },
    keys: [
      'Bitarteko mesodermotik 3 azpisistema kronologikoki (kranealetik kaudalera): pronefrosa (4. astea), mesonefrosa (4. astea), metanefrosa (funtzionala)',
      'Pronefrosa: 7–10 nefrotoma bikote → hodixka zuzenak → hodi pronefrikoa; kanpoko eta barneko glomeruluak (fusiorik gabe)',
      'Mesonefrosa: gandor urogenitala (gernu gandorra + gonada gandorra); hodixka bihurrituak (Bowman kapsula) hodi mesonefrikoan (Wolff)',
    ],
  },
  {
    id: 'r-2',
    number: '1.3–2.1',
    title: 'Metanefrosa, giltzurrunen igoera eta giltzurrungainekoak',
    stages: ['metanefrosa', 'sistema-biltzailea', 'nefrona', 'giltzurrun-igoera', 'giltzurrun-gaineko-guruinak'],
    groups: ['kimu', 'blast', 'ekto'],
    pick: {
      kimu: ['km-biltz'],
      blast: ['bl-nefr', 'bl-giltz'],
      ekto: ['ek-muina'],
    },
    keys: [
      'Sistema biltzailea (ureter kimutik): ureterra → pelbisa → kaliza nagusiak (2–3) → kaliza txikiak (7. astea) → hodi biltzaileak (9.–10. astea)',
      'Sistema iraizlea (blastema metanefrikotik): kapsula → xixkua → nefrona (Bowman kapsula, proximala, Henle lakioa, distala)',
      'Giltzurrunak sakrotik lunbarrera igotzen (mugimendu pasiboa); giltzurrungainekoak tokian geratzen (kortexa mesodermoa, muina gandor neurala)',
    ],
  },
  {
    id: 'r-3',
    number: '2.2–2.4',
    title: 'Sinu urogenitala, gernu maskuria eta uretra',
    stages: ['sinu-urogenitala', 'gernu-maskuria', 'uretra', 'zakil-uretra'],
    groups: ['endo', 'wolff', 'ekto'],
    pick: {
      endo: ['en-urako', 'en-pelb', 'en-sinudef'],
      wolff: ['wf-trig'],
      ekto: ['ek-hobia', 'ek-prep'],
    },
    keys: [
      'Kloaka (4.–7. asteak) → uzki hodia + sinu urogenitala: gernu maskuria (alantoidea → urakoa → erdiko zilbor-lotailua), atal pelbianoa, behin-betiko sinua',
      'Maskuriaren atzeko horman trigonoa (hodi mesonefrikoetatik, mesodermikoa; helduetan epitelio endodermikoak estaltzen du, aztarna geratuz)',
      'Uretra: emakumean laburra (~4 cm, baginaren bestibuluan); gizonean zakil uretra (ildo koronarioraino) + kordoi ektodermikoa → hobi nabikularra + prepuzioa',
    ],
  },
];
