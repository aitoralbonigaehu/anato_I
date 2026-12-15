import type { SchemeGroup, SchemeNode, SchemeRecap } from '@/content/sim-scheme';

/**
 * Topic 16 (urogenital system: gonads, genital ducts, descent & external genitalia) lineage scheme.
 * Colours match week16-structures.ts: germ cells gold-yellow, gonads teal, mesonephric duct purple,
 * paramesonephric duct orange, urogenital sinus amber, gubernaculum slate, external genitalia rose.
 */
const at = (stage: string, beat: number) => ({ stage, beat });

export const GROUPS_16: SchemeGroup[] = [
  { id: 'hozi', title: 'Hasierako hozi zelulak', short: 'Hozi zelulak', color: '#ca8a04', originNote: 'Bitelo zakuaren endodermoa · 3.–6. asteak', at: at('hozi-zelulak', 0) },
  { id: 'gonad', title: 'Gonada gandorra', short: 'Gonadak', color: '#0d9488', originNote: 'Gandor urogenitaletik · 7. astetik desberdintzen', at: at('sarrera', 0) },
  { id: 'wolff', title: 'Hodi mesonefrikoa (Wolff)', short: 'Wolff hodia', color: '#7c3aed', originNote: 'Arretan mantendu · emeetan endekatu', at: at('sarrera', 1) },
  { id: 'muller', title: 'Hodi paramesonefrikoa (Müller)', short: 'Müller hodia', color: '#ea580c', originNote: 'Emeetan mantendu · arretan endekatu (AMH)', at: at('sarrera', 1) },
  { id: 'endo', title: 'Sinu urogenitala (endodermoa)', short: 'Endodermoa', color: '#b45309', originNote: 'Erraboil sinubaginala → baginaren 2/3', at: at('bagina', 0) },
  { id: 'gub', title: 'Gubernakulua eta jaisketa', short: 'Jaisketa', color: '#64748b', originNote: 'Mesonefrosarekin lotua · jaisketa pasiboa', at: at('jaisketa', 1) },
  { id: 'kanpo', title: 'Kanpo genitalak', short: 'Kanpo genitalak', color: '#db2777', originNote: '4.–7. asteak berdin · 8. astetik desberdintzen', at: at('kanpo-genitalak', 0) },
];

export const NODES_16: SchemeNode[] = [
  // ── HOZI ZELULAK ──
  {
    id: 'hz-hozi', group: 'hozi', label: 'Hasierako hozi zelulak', sub: 'bitelo zakua → alantoidea → atzeko hestea → gonada', kind: 'origin',
    structureId: 'hasierako-hozi-zelulak', at: at('hozi-zelulak', 0),
  },

  // ── GONADAK ──
  {
    id: 'gn-gandor', group: 'gonad', label: 'Gonada gandorra (desberdindu gabe)', sub: 'hasierako sexu kordoiak · 6.–7. asteak', kind: 'origin',
    structureId: 'gonada-gandorra', match: ['gonadaren-epitelioa', 'hasierako-sexu-kordoiak'], at: at('sarrera', 0),
  },
  {
    id: 'gn-barr', group: 'gonad', parentId: 'gn-gandor', label: 'Barrabila (♂)', sub: 'muin kordoiak · tunika albuginea · rete testis', kind: 'fate',
    structureId: 'barrabila', match: ['muin-kordoiak', 'tunika-albuginea', 'barrabil-sarea', 'barrabil-kordoiak'], at: at('barrabila', 0),
  },
  {
    id: 'gn-semi', group: 'gonad', parentId: 'gn-barr', label: 'Hodixka seminiferoak · Sertoli · Leydig', sub: 'Sertoli (AMH, 4. hil.) · Leydig (testosterona, 8. ast.)', kind: 'fate',
    structureId: 'hodixka-seminiferoak', match: ['sertoli-zelulak', 'leydig-zelulak'], at: at('barrabila', 3),
  },
  {
    id: 'gn-obar', group: 'gonad', parentId: 'gn-gandor', label: 'Obarioa (♀)', sub: 'muin kordoiak endekatu · kortex kordoiak (2. bel.)', kind: 'fate',
    structureId: 'obarioa', match: ['obarioaren-muina', 'obarioaren-kortexa', 'kortex-kordoiak'], at: at('obarioa', 1),
  },
  {
    id: 'gn-oboz', group: 'gonad', parentId: 'gn-obar', label: 'Obozito primarioak eta folikulu zelulak', sub: '4.–5. hilabeteak', kind: 'fate',
    structureId: 'obozito-primarioak', match: ['folikulu-zelulak'], at: at('obarioa', 2),
  },

  // ── WOLFF (HODI MESONEFRIKOA) ──
  {
    id: 'wf-hodi', group: 'wolff', label: 'Hodi mesonefrikoa (Wolff)', sub: 'hodixka epigenitalak + paragenitalak', kind: 'origin',
    structureId: 'hodi-mesonefrikoa', match: ['hodixka-epigenitalak', 'hodixka-paragenitalak'], at: at('sarrera', 1),
  },
  {
    id: 'wf-efer', group: 'wolff', parentId: 'wf-hodi', label: 'Hodixka eferenteak (♂)', sub: 'epigenitaletatik · rete testis ↔ epididimoa', kind: 'fate',
    structureId: 'hodixka-eferenteak', at: at('hodi-genitalak-arrak', 1),
  },
  {
    id: 'wf-parad', group: 'wolff', parentId: 'wf-hodi', label: 'Paradidimoa (♂ aztarna)', sub: 'paragenitaletatik · ez funtzionala', kind: 'gone',
    structureId: 'paradidimoa', at: at('hodi-genitalak-arrak', 2),
  },
  {
    id: 'wf-epid', group: 'wolff', parentId: 'wf-hodi', label: 'Epididimoa → hodi deferentea (♂)', sub: 'semen xixkua + hodi isurlea → uretra prostatikoa', kind: 'fate',
    structureId: 'epididimoa', match: ['hodi-deferentea', 'semen-xixkua', 'hodi-isurlea'], at: at('hodi-genitalak-arrak', 3),
  },
  {
    id: 'wf-epoo', group: 'wolff', parentId: 'wf-hodi', label: 'Epooforoa eta paraooforoa (♀ aztarnak)', sub: 'mesoobarioan · ez funtzionalak', kind: 'gone',
    structureId: 'epooforoa', match: ['paraooforoa'], at: at('hodi-genitalak-emeak', 4),
  },

  // ── MÜLLER (HODI PARAMESONEFRIKOA) ──
  {
    id: 'ml-hodi', group: 'muller', label: 'Hodi paramesonefrikoa (Müller)', sub: 'goian zelomara irekita · behean tuberkulua', kind: 'origin',
    structureId: 'hodi-paramesonefrikoa', match: ['tuberkulu-paramesonefrikoa'], at: at('sarrera', 1),
  },
  {
    id: 'ml-azt', group: 'muller', parentId: 'ml-hodi', label: 'Barrabil apendizea + utrikulu prostatikoa', sub: '♂ aztarnak (AMH) · funtziorik gabe', kind: 'gone',
    structureId: 'barrabil-apendizea', match: ['prostataren-utrikulua'], at: at('barrabila', 5),
  },
  {
    id: 'ml-tronp', group: 'muller', parentId: 'ml-hodi', label: 'Falopioren tronpak (♀)', sub: 'goiko atala · obarioetara irekita', kind: 'fate',
    structureId: 'falopioren-tronpak', at: at('hodi-genitalak-emeak', 3),
  },
  {
    id: 'ml-utero', group: 'muller', parentId: 'ml-hodi', label: 'Utero hodia → uteroa (♀)', sub: 'endometrioa · lotailu zabala (2 zaku-hondo)', kind: 'fate',
    structureId: 'uteroa', match: ['utero-hodia', 'lotailu-zabala', 'zaku-hondo-uterobesikala', 'zaku-hondo-uteroerrektala', 'mesoa'], at: at('hodi-genitalak-emeak', 2),
  },
  {
    id: 'ml-forn', group: 'muller', parentId: 'ml-utero', label: 'Baginaren goiko herena (fornixa)', sub: 'mesodermikoa', kind: 'fate',
    structureId: 'baginaren-fornixa', at: at('bagina', 2),
  },

  // ── ENDODERMOA (SINU UROGENITALA) ──
  {
    id: 'en-bulbo', group: 'endo', label: 'Erraboil sinubaginala → plaka baginala', sub: '9. astean bakuolizatu · 5. hilabetean lumena', kind: 'origin',
    structureId: 'bulbo-sinubaginalak', match: ['plaka-baginala'], at: at('bagina', 0),
  },
  {
    id: 'en-bag', group: 'endo', parentId: 'en-bulbo', label: 'Baginaren beheko bi herenak + himena', sub: 'endodermikoa · himena aro perinatalean zulatu', kind: 'fate',
    structureId: 'bagina', match: ['himena'], at: at('bagina', 1),
  },

  // ── GUBERNAKULUA ETA JAISKETA ──
  {
    id: 'gb-gub', group: 'gub', label: 'Gubernakulua', sub: 'egitura gidaria · jaisketa pasiboa', kind: 'origin',
    structureId: 'gubernakulua', at: at('jaisketa', 1),
  },
  {
    id: 'gb-arr', group: 'gub', parentId: 'gb-gub', label: 'Luzapen baginala → iztai hodia (♂)', sub: 'geruza baginala · hernia arriskua', kind: 'fate',
    structureId: 'luzapen-baginala', match: ['iztai-hodia', 'geruza-baginala', 'horma-abdominala'], at: at('jaisketa-arrak', 1),
  },
  {
    id: 'gb-eme', group: 'gub', parentId: 'gb-gub', label: 'Lotailu utero-obarikoa + biribila (♀)', sub: 'iztai hodia itxita (lotailu biribila bakarrik)', kind: 'fate',
    structureId: 'lotailu-utero-obarikoa', match: ['uteroaren-lotailu-biribila', 'obarioaren-euspen-lotailua'], at: at('jaisketa-emeak', 1),
  },

  // ── KANPO GENITALAK ──
  {
    id: 'kg-tub', group: 'kanpo', label: 'Tuberkulu genitala', sub: '4. astea · kloaka mintzaren aurrean', kind: 'origin',
    structureId: 'tuberkulu-genitala', at: at('kanpo-genitalak', 0),
  },
  {
    id: 'kg-klit', group: 'kanpo', parentId: 'kg-tub', label: 'Klitoriaren glandea (♀)', sub: 'gutxi hazi · barnerantz tolestu', kind: 'fate',
    structureId: 'klitoria', at: at('kanpo-genitalak-emeak', 0),
  },
  {
    id: 'kg-falo', group: 'kanpo', parentId: 'kg-tub', label: 'Faloa → zakila (♂)', sub: 'luzatu · zakil errafea', kind: 'fate',
    structureId: 'faloa', at: at('kanpo-genitalak-arrak', 0),
  },
  {
    id: 'kg-tol', group: 'kanpo', label: 'Tolespen urogenitalak eta ildoa', sub: 'kloaka tolespenetatik · 7. astea', kind: 'origin',
    structureId: 'tolespen-urogenitalak', match: ['kloaka-tolespenak', 'ildo-urogenitala'], at: at('kanpo-genitalak', 1),
  },
  {
    id: 'kg-ezpt', group: 'kanpo', parentId: 'kg-tol', label: 'Ezpain txikiak + bestibulua (♀)', sub: 'uretra aurrean · bagina atzean', kind: 'fate',
    structureId: 'ezpain-txikiak', match: ['baginaren-zuloa'], at: at('kanpo-genitalak-emeak', 1),
  },
  {
    id: 'kg-gor', group: 'kanpo', label: 'Tolespen ezpaineskrotalak', sub: 'goragune genitaletatik (kanporago)', kind: 'origin',
    structureId: 'tolespen-ezpaineskrotalak', match: ['goragune-genitalak'], at: at('kanpo-genitalak', 1),
  },
  {
    id: 'kg-ezpn', group: 'kanpo', parentId: 'kg-gor', label: 'Ezpain nagusiak (♀)', sub: 'lateralago', kind: 'fate',
    structureId: 'ezpain-nagusiak', at: at('kanpo-genitalak-emeak', 2),
  },
  {
    id: 'kg-eskr', group: 'kanpo', parentId: 'kg-gor', label: 'Eskroto poltsa + errafea (♂)', sub: 'barnetik trenkadatuta', kind: 'fate',
    structureId: 'eskrotoa', match: ['eskroto-goragunea'], at: at('kanpo-genitalak-arrak', 2),
  },
];

export const RECAPS_16: SchemeRecap[] = [
  {
    id: 'r-1',
    number: '1–2.1',
    title: 'Hozi zelulak, aro desberdindu gabea eta Müller hodia',
    stages: ['sarrera', 'hozi-zelulak', 'desberdindu-gabea', 'muller-hodia'],
    groups: ['hozi', 'gonad', 'wolff', 'muller'],
    pick: {
      hozi: ['hz-hozi'],
      gonad: ['gn-gandor'],
      wolff: ['wf-hodi'],
      muller: ['ml-hodi'],
    },
    keys: [
      'Hasierako hozi zelulak: 3. astean bitelo zakuaren endodermotik (alantoidetik hurbil) → atzeko hestea → mesoa → gonada gandorrak (6. astea)',
      '6.–7. asteak: aro desberdindu gabea (morfologikoki berdin, genetikoki XX/XY); 7. astetik desberdintzapena (sexua fekundazioan determinatuta)',
      'Hodi paramesonefrikoa (Müller): mesonefrikoaren aurre-alboan, goian zelomara irekita, behean sinu urogenitaleko tuberkulu paramesonefrikoan batera (fusionatu gabe)',
    ],
  },
  {
    id: 'r-2',
    number: '3.1–3.2',
    title: 'Arren desberdintzapena: barrabila eta semen bidea',
    stages: ['barrabila', 'hiloa', 'hodi-genitalak-arrak', 'semen-bidea'],
    groups: ['gonad', 'wolff', 'muller'],
    pick: {
      gonad: ['gn-semi'],
      wolff: ['wf-efer', 'wf-parad', 'wf-epid'],
      muller: ['ml-azt'],
    },
    keys: [
      'Barrabila (7. astetik): muin kordoiak + tunika albuginea + barrabil sarea; 8. ast. Leydig (testosterona), 4. hil. Sertoli (AMH), pubertaroan hodixka seminiferoak',
      'Semen bidea (Wolff): tubulu seminiferoak → rete testis → hodixka eferenteak (epigenitalak) → epididimoa → hodi deferentea (+ semen xixkua → hodi isurlea) → uretra prostatikoa',
      'Aztarnak: paragenitalak → paradidimoa; Müller hodia (AMH-gatik endekatua) → barrabil apendizea eta prostataren utrikulua',
    ],
  },
  {
    id: 'r-3',
    number: '3.3–3.4',
    title: 'Emeen desberdintzapena: obarioa, uteroa eta bagina',
    stages: ['obarioa', 'hodi-genitalak-emeak', 'bagina', 'lotailu-zabala', 'baginaren-jatorria'],
    groups: ['gonad', 'muller', 'endo', 'wolff'],
    pick: {
      gonad: ['gn-oboz'],
      muller: ['ml-tronp', 'ml-forn'],
      endo: ['en-bag'],
      wolff: ['wf-epoo'],
    },
    keys: [
      'Obarioa: hasierako kordoiak endekatu → kortex kordoien 2. belaunaldia → folikulu zelulak (4. hil.) + oogoniak → obozito primarioak (4.–5. hil.)',
      'Müller hodia → Falopioren tronpak, uteroa (endometrioa; miometrio/perimetrioa mesenkimatik) eta lotailu zabala (zaku-hondo uterobesikala eta uteroerrektala); Wolff aztarnak: epooforoa, paraooforoa',
      'Baginaren jatorri bikoitza: goiko 1/3 (fornixa) mesodermikoa (Müller); beheko 2/3 endodermikoa (erraboil sinubaginala → plaka baginala); himena aro perinatalean zulatzen da',
    ],
  },
  {
    id: 'r-4',
    number: '4–6',
    title: 'Gonaden jaisketa eta kanpo genitalak',
    stages: ['jaisketa', 'jaisketa-arrak', 'jaisketa-emeak', 'kanpo-genitalak', 'kanpo-genitalak-emeak', 'kanpo-genitalak-arrak'],
    groups: ['gub', 'kanpo'],
    pick: {
      gub: ['gb-arr', 'gb-eme'],
      kanpo: ['kg-klit', 'kg-falo', 'kg-ezpt', 'kg-ezpn', 'kg-eskr'],
    },
    keys: [
      'Jaisketa pasiboa (gubernakulua): ♂ luzapen baginala → iztai hodia (ez guztiz itxia → herniak) + barrabila eskrotoan; ♀ obulutegiak pelbisean, gubernakulua → lotailu utero-obarikoa + biribila',
      'Kanpo genitalak (4.–7. asteak berdin): tuberkulu genitala → ♀ klitoriaren glandea / ♂ faloa; tolespen urogenitalak → ♀ ezpain txikiak / ♂ zakil uretra itxi (4. hil.)',
      'Tolespen ezpaineskrotalak → ♀ ezpain nagusiak / ♂ eskroto poltsa (eskroto errafea); ♂ glandean kordoi ektodermikoak kanpoko hodia',
    ],
  },
];
