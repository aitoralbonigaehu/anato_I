import type { SchemeGroup, SchemeNode, SchemeRecap } from '@/content/sim-scheme';

/**
 * Topic 14 (digestive system + the respiratory annex) lineage scheme for the «Apunte bisualak» deck
 * only: the simulator's Eskema keeps its own topics untouched. Colours follow the topic's 3D models
 * (foregut orange, midgut pink, hindgut purple, pharyngeal gut turquoise, septum mesoderm amber).
 * Every `at` is the stage + beat whose narration first names the structure (tests check them).
 */
const at = (stage: string, beat: number) => ({ stage, beat });

export const GROUPS_14: SchemeGroup[] = [
  { id: 'ph', title: 'Faringe hestea', short: 'Faringea', color: '#1fb5ad', originNote: 'Mintz orofaringeotik arnas hastapeneraino', at: at('arnas-hastapena', 3) },
  { id: 'fg', title: 'Aurreko hestea', short: 'Aurrekoa', color: '#f08a3c', originNote: 'Arnas hastapenetik gibel hastapeneraino · enbor zeliakoa', at: at('heste-atalak', 1) },
  { id: 'mg', title: 'Bitarteko hestea', short: 'Bitartekoa', color: '#e0609a', originNote: 'Gibel hastapenetik zeharkako kolonaren 2/3raino · AMS', at: at('heste-atalak', 1) },
  { id: 'hg', title: 'Atzeko hestea', short: 'Atzekoa', color: '#8b5cf6', originNote: 'Zeharkakoaren 1/3etik kloaka mintzeraino · AMI', at: at('heste-atalak', 1) },
  { id: 'resp', title: 'Arnas aparatua', short: 'Arnasa', color: '#2f9e6e', originNote: 'Aurreko hestearen aurreko paretatik (endodermoa)', at: at('arnas-hastapena', 0) },
  { id: 'septum', title: 'Septum transversumeko mesodermoa', short: 'Septuma', color: '#c99a1e', originNote: 'Diafragma, gibelaren zelulak, aurreko mesogastrioa', at: at('mesenterioa', 0) },
  { id: 'meso', title: 'Peritoneoa eta atzeko mesoak', short: 'Mesoak', color: '#6f86a8', originNote: 'Alboko mesodermoaren errai orritik', at: at('mesenterioa', 0) },
];

export const NODES_14: SchemeNode[] = [
  // ── FARINGE HESTEA ──
  { id: 'ph-root', group: 'ph', label: 'Faringe hestea', sub: 'mintz orofaringeotik arnas hastapeneraino', kind: 'origin', at: at('arnas-hastapena', 3) },
  { id: 'ph-poltsak', group: 'ph', parentId: 'ph-root', label: 'Faringe-poltsak', sub: 'alboko paretetatik, bi aldeetan', kind: 'fate', at: at('arnas-hastapena', 3) },

  // ── AURREKO HESTEA ──
  { id: 'fg-root', group: 'fg', label: 'Aurreko hestea', sub: 'arnas hastapenetik gibel hastapeneraino', kind: 'origin', at: at('heste-atalak', 1) },
  { id: 'fg-cel', group: 'fg', label: 'Enbor zeliakoa', sub: 'aurreko hestearen arteria', kind: 'origin', at: at('zirkulazioa', 0) },
  { id: 'fg-esof', group: 'fg', parentId: 'fg-root', label: 'Hestegorria', sub: '2/3 ilaskatua (X) · 1/3 lisoa', kind: 'fate', at: at('hestegorria', 0) },
  { id: 'fg-urdaila', group: 'fg', parentId: 'fg-root', label: 'Urdaila', sub: 'bi biraketa: 90° eskuinera + aurre-atzeko ardatza', kind: 'step', at: at('urdail-biraketak', 0) },
  { id: 'fg-handia', group: 'fg', parentId: 'fg-urdaila', label: 'Makurdura handia', sub: 'ezkerreko pareta (hasierako atzekoa)', kind: 'fate', at: at('urdail-biraketak', 2) },
  { id: 'fg-txikia', group: 'fg', parentId: 'fg-urdaila', label: 'Makurdura txikia', sub: 'eskuineko pareta (hasierako aurrekoa)', kind: 'fate', at: at('urdail-biraketak', 2) },
  { id: 'fg-duodeno', group: 'fg', parentId: 'fg-root', label: 'Duodenoa: 1. atala + 2.aren hasiera', sub: 'bulboa peritoneo barrukoa', kind: 'fate', at: at('duodenoa', 2) },
  { id: 'fg-gibel', group: 'fg', parentId: 'fg-root', label: 'Gibel hastapena', sub: 'septum transversumean sartzen da', kind: 'step', at: at('heste-atalak', 2) },
  { id: 'fg-hepato', group: 'fg', parentId: 'fg-gibel', label: 'Hepatozitoak', sub: 'gibeleko zelula garrantzitsuenak', kind: 'fate', at: at('gibela', 2) },
  {
    id: 'fg-gibelhodi', group: 'fg', parentId: 'fg-gibel', label: 'Gibel hodia', sub: 'aurreko hestearekin lotura', kind: 'step', at: at('gibela', 2),
    late: { at: at('behazun-xixkua', 1), label: 'Hodi koledokoa', sub: 'gibel hodia + hodi zistikoa' },
  },
  { id: 'fg-behazun', group: 'fg', parentId: 'fg-gibel', label: 'Behazun-xixkua', sub: 'koledokotik · hodi zistikoa', kind: 'fate', at: at('behazun-xixkua', 0) },
  { id: 'fg-area-aur', group: 'fg', parentId: 'fg-gibel', label: 'Arearen aurreko hastapena', sub: 'koledokoaren hasieratik', kind: 'step', at: at('area', 1) },
  { id: 'fg-area-atz', group: 'fg', parentId: 'fg-root', label: 'Arearen atzeko hastapena', sub: 'duodenoaren atzeko paretatik', kind: 'step', at: at('area', 1) },
  { id: 'fg-area-behe', group: 'fg', parentId: 'fg-area-aur', label: 'Buruaren behea + apofisi untziformea', sub: 'area txikia, arearen gakoa', kind: 'fate', at: at('area', 4) },
  { id: 'fg-area-goi', group: 'fg', parentId: 'fg-area-atz', label: 'Buruaren goia, gorputza, buztana', kind: 'fate', at: at('area', 4) },
  { id: 'fg-wirsung', group: 'fg', parentId: 'fg-area-aur', label: 'Wirsung hodia (nagusia)', sub: 'atzekoaren urrutikoa + aurrekoa · karunkula handia', kind: 'fate', at: at('area-hodiak', 1) },
  { id: 'fg-santorini', group: 'fg', parentId: 'fg-area-atz', label: 'Santorini hodia (laguntzailea)', sub: 'atzekoaren hurbilekoa · ez beti', kind: 'fate', at: at('area-hodiak', 2) },

  // ── BITARTEKO HESTEA ──
  { id: 'mg-root', group: 'mg', label: 'Bitarteko hestea', sub: 'koledokotik zeharkako kolonaren 2/3raino', kind: 'origin', at: at('heste-atalak', 1) },
  { id: 'mg-ams', group: 'mg', label: 'Goiko arteria mesenterikoa', sub: 'bitarteko hestearen arteria · lakioaren ardatza', kind: 'origin', at: at('zirkulazioa', 0) },
  { id: 'mg-bitelino', group: 'mg', parentId: 'mg-root', label: 'Hodi onfalomesenterikoa', sub: 'bitelinoa: bitelo zakura · ileonaren mailan', kind: 'step', at: at('heste-atalak', 3) },
  { id: 'mg-duod', group: 'mg', parentId: 'mg-root', label: 'Duodenoa: 2.aren urrutikoa, 3. eta 4.', sub: 'peritoneo atzekoak', kind: 'fate', at: at('duodenoa', 2) },
  { id: 'mg-lakio', group: 'mg', parentId: 'mg-root', label: 'Hasierako heste lakioa', sub: 'zilborrerantz hazten da', kind: 'step', at: at('heste-lakioa', 0) },
  { id: 'mg-zefal', group: 'mg', parentId: 'mg-lakio', label: 'Adar zefalikoa', kind: 'step', at: at('heste-lakioa', 1) },
  { id: 'mg-kaudal', group: 'mg', parentId: 'mg-lakio', label: 'Adar kaudala', kind: 'step', at: at('heste-lakioa', 1) },
  { id: 'mg-jejuno', group: 'mg', parentId: 'mg-zefal', label: 'Jejunoa + ileonaren hasiera', sub: 'lakio guztiak · mesenterioa', kind: 'fate', at: at('heste-lakioa', 2) },
  { id: 'mg-ileon', group: 'mg', parentId: 'mg-kaudal', label: 'Ileonaren urrutiko lakioak', kind: 'fate', at: at('heste-lakioa', 3) },
  { id: 'mg-itsua', group: 'mg', parentId: 'mg-kaudal', label: 'Kolon itsua', sub: 'azkena itzultzen · esk. hobi iliakoan', kind: 'fate', at: at('heste-lakioa', 3) },
  { id: 'mg-goranz', group: 'mg', parentId: 'mg-kaudal', label: 'Goranzko kolona', sub: 'peritoneo atzekoa · gibel angelua', kind: 'fate', at: at('heste-lakioa', 3) },
  { id: 'mg-zeharka', group: 'mg', parentId: 'mg-kaudal', label: 'Zeharkako kolonaren 2/3', sub: 'zeharkako mesokolona', kind: 'fate', at: at('heste-lakioa', 3) },

  // ── ATZEKO HESTEA ──
  { id: 'hg-root', group: 'hg', label: 'Atzeko hestea', sub: 'zeharkakoaren 1/3etik kloaka mintzeraino', kind: 'origin', at: at('heste-atalak', 1) },
  { id: 'hg-ami', group: 'hg', label: 'Beheko arteria mesenterikoa', sub: 'atzeko hestearen arteria', kind: 'origin', at: at('zirkulazioa', 0) },
  { id: 'hg-zeharka', group: 'hg', parentId: 'hg-root', label: 'Zeharkako kolonaren 1/3', sub: 'toledura esplenikoa', kind: 'fate', at: at('atzeko-hestea-eratorriak', 0) },
  { id: 'hg-beheranz', group: 'hg', parentId: 'hg-root', label: 'Beheranzko kolona', sub: 'peritoneo kanpokoa', kind: 'fate', at: at('atzeko-hestea-eratorriak', 0) },
  { id: 'hg-sigma', group: 'hg', parentId: 'hg-root', label: 'Kolon sigmoideoa', sub: 'peritoneo barrukoa, mesoarekin', kind: 'fate', at: at('atzeko-hestea-eratorriak', 0) },
  { id: 'hg-ondeste', group: 'hg', parentId: 'hg-root', label: 'Ondestea', sub: 'peritoneo kanpokoa', kind: 'fate', at: at('atzeko-hestea-eratorriak', 0) },
  { id: 'hg-kloaka', group: 'hg', parentId: 'hg-root', label: 'Kloaka', sub: 'kloaka mintza behean', kind: 'step', at: at('heste-atalak', 4) },
  { id: 'hg-alantoide', group: 'hg', parentId: 'hg-kloaka', label: 'Alantoidea', sub: 'endodermikoa · gorputz barnean', kind: 'step', at: at('heste-atalak', 4) },
  { id: 'hg-sinu', group: 'hg', parentId: 'hg-kloaka', label: 'Hasierako sinu urogenitala', sub: 'alantoidetik → gernu maskuria + uretra', kind: 'fate', at: at('kloaka', 2) },
  { id: 'hg-anorektal', group: 'hg', parentId: 'hg-kloaka', label: 'Hodi anoerrektala (uzki hodia)', sub: 'hurbilekoa endo · urrutikoa ekto', kind: 'fate', at: at('kloaka', 3) },
  {
    id: 'hg-uzkimintza', group: 'hg', parentId: 'hg-anorektal', label: 'Uzki mintza', sub: 'endo- eta ekto- atalen artean', kind: 'step', at: at('kloaka', 3),
    late: { at: at('kloaka', 4), label: 'Uzki zuloa', sub: 'mintza desagertzen da' },
  },
  { id: 'hg-perineo', group: 'hg', parentId: 'hg-kloaka', label: 'Perineoa', sub: 'trenkada uroerrektalak sortua', kind: 'fate', at: at('kloaka', 4) },

  // ── ARNAS APARATUA ──
  { id: 'resp-root', group: 'resp', label: 'Arnas hastapena', sub: '22. eguna · aurreko hestearen aurreko paretatik', kind: 'origin', at: at('arnas-hastapena', 0) },
  { id: 'resp-laringo', group: 'resp', parentId: 'resp-root', label: 'Hodi laringotrakeala', sub: 'laringea + trakea (zintzurrestea)', kind: 'fate', at: at('arnas-hastapena', 1) },
  { id: 'resp-birika', group: 'resp', parentId: 'resp-root', label: 'Birika hastapenak', sub: 'bronkio primarioak · ~16 adarkadura', kind: 'step', at: at('arnas-hastapena', 2) },
  { id: 'resp-sek', group: 'resp', parentId: 'resp-birika', label: 'Bronkio sekundarioak', sub: '5. astea · esk. 3, ezk. 2 (lobuluak)', kind: 'step', at: at('arnas-zuhaitza', 2) },
  { id: 'resp-ter', group: 'resp', parentId: 'resp-sek', label: 'Bronkio tertziarioak', sub: '6. astea · segmentarioak', kind: 'step', at: at('arnas-zuhaitza', 3) },
  { id: 'resp-bukaera', group: 'resp', parentId: 'resp-ter', label: 'Bukaerazko bronkioloak', sub: '16. asterako · kartilagorik ez', kind: 'step', at: at('albeoloak', 0) },
  { id: 'resp-arnasb', group: 'resp', parentId: 'resp-bukaera', label: 'Arnas bronkioloak', sub: '16.–28. asteak', kind: 'step', at: at('albeoloak', 1) },
  { id: 'resp-zakuak', group: 'resp', parentId: 'resp-arnasb', label: 'Bukaerazko zakuak', sub: 'hasierako albeoloak · 28.–36. asteak', kind: 'step', at: at('albeoloak', 2) },
  { id: 'resp-surf', group: 'resp', parentId: 'resp-zakuak', label: 'II. pneumozitoak: surfaktantea', sub: '7. hilabetetik · kolapsoa ekidin', kind: 'fate', at: at('albeoloak', 4) },
  { id: 'resp-heldu', group: 'resp', parentId: 'resp-zakuak', label: 'Albeolo helduak', sub: '36. astetik jaio ondoko 2–3 urtera', kind: 'fate', at: at('albeoloak', 5) },

  // ── SEPTUM TRANSVERSUMA ──
  { id: 'sep-root', group: 'septum', label: 'Septum transversumeko mesodermoa', sub: 'torax eta abdomen artean', kind: 'origin', at: at('mesenterioa', 0) },
  { id: 'sep-diafragma', group: 'septum', parentId: 'sep-root', label: 'Diafragma', kind: 'fate', at: at('aurreko-mesogastrioa', 0) },
  { id: 'sep-zelulak', group: 'septum', parentId: 'sep-root', label: 'Gibelaren gainerako zelulak', sub: 'hematopoietikoak, kapsula, erretikulu-endot., Kupffer', kind: 'fate', at: at('gibela', 3) },
  { id: 'sep-aurmeso', group: 'septum', parentId: 'sep-root', label: 'Aurreko mesogastrioa', sub: 'makurdura txikitik aurreko paretara', kind: 'step', at: at('mesenterioa', 6) },
  { id: 'sep-txikia', group: 'septum', parentId: 'sep-aurmeso', label: 'Epiploi txikia', sub: 'gastroepatikoa + duodenoepatikoa · Winslow', kind: 'fate', at: at('aurreko-mesogastrioa', 1) },
  { id: 'sep-faltzi', group: 'septum', parentId: 'sep-aurmeso', label: 'Lotailu faltziformea', sub: 'ertzean lotailu borobila', kind: 'fate', at: at('aurreko-mesogastrioa', 3) },
  { id: 'sep-koronario', group: 'septum', parentId: 'sep-root', label: 'Lotailu koronarioak', sub: 'artean area biluzia', kind: 'fate', at: at('gibel-lotailuak', 2) },

  // ── PERITONEOA ETA MESOAK ──
  { id: 'meso-barrunbe', group: 'meso', label: 'Peritoneo barrunbea', sub: 'enbrioi barruko zeloma, diafragma azpian', kind: 'origin', at: at('mesenterioa', 0) },
  { id: 'meso-root', group: 'meso', label: 'Mesenterio dortsala', sub: 'bi orri · atzeko paretako peritoneora', kind: 'origin', at: at('mesenterioa', 2) },
  { id: 'meso-torax', group: 'meso', parentId: 'meso-root', label: 'Toraxeko mesenterioa', sub: '5. astetik desagertzen da', kind: 'gone', at: at('mesenterioa', 5) },
  { id: 'meso-atzmg', group: 'meso', parentId: 'meso-root', label: 'Atzeko mesogastrioa', sub: 'mesogastrio dortsala · ezkerrera', kind: 'step', at: at('mesenterioa', 3) },
  { id: 'meso-poltsa', group: 'meso', parentId: 'meso-atzmg', label: 'Poltsa omentala', sub: 'urdailaren atzean · sarrera Winslow', kind: 'fate', at: at('poltsa-omentala', 2) },
  { id: 'meso-barea', group: 'meso', parentId: 'meso-atzmg', label: 'Barea (bazoa)', sub: 'mesogastrioaren bi orrien artean', kind: 'fate', at: at('atzeko-mesogastrioa', 0) },
  { id: 'meso-gastrospl', group: 'meso', parentId: 'meso-atzmg', label: 'Lotailu gastroesplenikoa', sub: 'urdaila ↔ barea', kind: 'fate', at: at('atzeko-mesogastrioa', 1) },
  { id: 'meso-esplenorren', group: 'meso', parentId: 'meso-atzmg', label: 'Lotailu esplenoerrenala', sub: 'barea ↔ atzeko pareta', kind: 'fate', at: at('atzeko-mesogastrioa', 1) },
  { id: 'meso-epiploi', group: 'meso', parentId: 'meso-atzmg', label: 'Epiploi handia', sub: 'amantala · gantzaz infiltratua', kind: 'fate', at: at('atzeko-mesogastrioa', 2) },
  {
    id: 'meso-luzapena', group: 'meso', parentId: 'meso-epiploi', label: 'Poltsaren beheranzko luzapena', sub: 'epiploiaren bi orrien artean', kind: 'step', at: at('atzeko-mesogastrioa', 3),
    late: { at: at('atzeko-mesogastrioa', 4), label: 'Orriak fusionatuta', sub: 'zeharkako kolonarekin ere', gone: true },
  },
  {
    id: 'meso-duod', group: 'meso', parentId: 'meso-root', label: 'Mesoduodeno dortsala', kind: 'step', at: at('mesenterioa', 3),
    late: { at: at('duodenoa', 4), label: 'Paretarekin fusionatuta', sub: 'duodenoa peritoneo atzekoa', gone: true },
  },
  { id: 'meso-mesenterio', group: 'meso', parentId: 'meso-root', label: 'Mesenterioa', sub: 'jejunoa eta ileona', kind: 'fate', at: at('mesenterioa', 3) },
  { id: 'meso-mesokolon', group: 'meso', parentId: 'meso-root', label: 'Mesokolon dortsala', sub: 'zeharkakoa eta sigmoideoa geratzen', kind: 'fate', at: at('mesenterioa', 3) },
];

/** One recap per block of the notes; the key lines follow the notes' prose. */
export const RECAPS_14: SchemeRecap[] = [
  {
    id: 'r-2',
    number: '2',
    title: 'Hesteen ezaugarriak',
    stages: ['sarrera', 'heste-atalak', 'arnas-hastapena', 'zirkulazioa', 'mesenterioa'],
    groups: ['ph', 'fg', 'mg', 'hg', 'meso'],
    pick: { fg: ['fg-root', 'fg-cel', 'fg-gibel'], mg: ['mg-root', 'mg-ams', 'mg-bitelino'], hg: ['hg-root', 'hg-ami', 'hg-alantoide'] },
    keys: [
      'Faringea (orofaringeotik arnas hastapenera) · aurrekoa (→ gibel hastapena) · bitartekoa (→ zeharkakoaren 2/3) · atzekoa (→ kloaka mintza)',
      'Arteriak: enbor zeliakoa → aurrekoa · AMS → bitartekoa · AMI → atzekoa',
      'Mesoak organoaren izena: mesogastrio, mesoduodeno, mesenterio, mesokolon dortsalak',
    ],
  },
  {
    id: 'r-3a',
    number: '3.1–3.2',
    title: 'Hestegorria, urdaila eta mesogastrioak',
    stages: ['hestegorria', 'urdail-biraketak', 'poltsa-omentala', 'atzeko-mesogastrioa', 'aurreko-mesogastrioa'],
    groups: ['fg', 'meso', 'septum'],
    pick: { fg: ['fg-esof', 'fg-handia', 'fg-txikia'], meso: ['meso-poltsa', 'meso-barea', 'meso-gastrospl', 'meso-esplenorren', 'meso-luzapena'], septum: ['sep-diafragma', 'sep-txikia', 'sep-faltzi'] },
    keys: [
      'Urdaila: 90° eskuinera → ezkerreko pareta = makurdura handia; aurre-atzeko ardatza → kardiasa behera-ezkerrera, piloroa gora-eskuinera',
      'Atzeko mesogastrioa ezkerrera → poltsa omentala, barea, gastroesplenikoa, esplenoerrenala, epiploi handia',
      'Aurreko mesogastrioa (septumetik) → epiploi txikia eta lotailu faltziformea',
    ],
  },
  {
    id: 'r-3b',
    number: '3.3–3.6',
    title: 'Duodenoa, gibela, behazun-xixkua eta area',
    stages: ['duodenoa', 'gibela', 'gibel-lotailuak', 'behazun-xixkua', 'area', 'area-hodiak'],
    groups: ['fg', 'mg', 'septum'],
    pick: {
      fg: ['fg-duodeno', 'fg-hepato', 'fg-gibelhodi', 'fg-behazun', 'fg-area-behe', 'fg-area-goi', 'fg-wirsung', 'fg-santorini'],
      mg: ['mg-duod'],
      septum: ['sep-zelulak', 'sep-koronario'],
    },
    keys: [
      'Duodenoa: jatorri bikoitza (aurrekoa + bitartekoa) → irrigazio bikoitza (zeliakoa + AMS); bulboa bakarrik peritoneo barrukoa',
      'Gibela: endodermoa → hepatozitoak; septumeko mesodermoa → gainerako zelulak eta lotailuak',
      'Area: aurreko hastapena (koledokotik) + atzekoa (duodenotik) → fusioa; Wirsung nagusia, Santorini laguntzailea',
    ],
  },
  {
    id: 'r-4',
    number: '4',
    title: 'Bitarteko hestea',
    stages: ['bitarteko-hestea', 'heste-lakioa', 'hernia-fisiologikoa', 'peritoneo-egiturak'],
    groups: ['mg'],
    keys: [
      'Lakioa: adar zefalikoa (duodeno urrutia, jejunoa, ileon hasiera) · adar kaudala (ileon urrutia, itsua, goranzkoa, zeharkakoaren 2/3)',
      'Ardatza AMS · antihorarioa: 90° irtetean + 180° itzultzean = 270°',
      'Hernia fisiologikoa 6. astean; 12. aste inguruan itzulera: jejunoa lehena, kolon itsua azkena',
    ],
  },
  {
    id: 'r-5',
    number: '5',
    title: 'Atzeko hestea eta kloaka',
    stages: ['atzeko-hestea-eratorriak', 'kloaka', 'irrigazioa', 'eratorrien-kokapena'],
    groups: ['hg'],
    keys: [
      'Atzeko hestea: zeharkakoaren 1/3, beheranzkoa, sigma, ondestea, uzki hodiaren hurbilekoa · AMI',
      'Trenkada uroerrektala: kloaka → sinu urogenitala (aurrean) + hodi anoerrektala (atzean); artean perineoa',
      'Uzki hodia: hurbilekoa endodermikoa, urrutikoa ektodermikoa (proktodeoa); uzki mintza → uzki zuloa',
    ],
  },
  {
    id: 'r-arnas',
    number: 'Arnasa',
    title: 'Arnas aparatua',
    stages: ['arnas-zuhaitza', 'albeoloak'],
    groups: ['resp'],
    keys: [
      '22. eguna: arnas hastapena → birika hastapenak → 5. astea sekundarioak (esk. 3, ezk. 2) → 6. astea tertziarioak',
      '16. astea bukaerazko bronkioloak · 16–28 arnas bronkioloak · 28–36 bukaerazko zakuak · 36 kapilarrak',
      'II. pneumozitoak, 7. hilabetetik: surfaktantea → albeoloak ez dira kolapsatzen',
    ],
  },
];
