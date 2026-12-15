import type { SchemeGroup, SchemeNode, SchemeRecap } from '@/content/sim-scheme';

/**
 * Topic 8 (skeletal system) lineage scheme: three origins of the mesenchyme (paraxial mesoderm, the
 * parietal layer of the lateral mesoderm, neural crest), two kinds of ossification, and what each
 * gives: skull vault, chondrocranium, viscerocranium, limbs, vertebrae and discs, ribs and sternum.
 */
const at = (stage: string, beat: number) => ({ stage, beat });

export const GROUPS_8: SchemeGroup[] = [
  { id: 'parax', title: 'Mesodermo paraxiala', short: 'Paraxiala', color: '#7c3aed', originNote: 'Somitomeroak eta somitak → esklerotoma', at: at('jatorriak', 0) },
  { id: 'pareta', title: 'Alboko mesodermoaren pareta-orria', short: 'Pareta-orria', color: '#b4532a', originNote: 'Gorputz-adarrak, esternoia, gerrikoak', at: at('jatorriak', 0) },
  { id: 'gandor', title: 'Gandor neurala', short: 'Gandor neurala', color: '#2563eb', originNote: 'Ektodermikoa · aurpegia eta burezurraren aurrealdea', at: at('jatorriak', 0) },
  { id: 'hezur', title: 'Hezurtzapen motak', short: 'Hezurtzapena', color: '#d97706', originNote: 'Mintzezkoa · endokondrala', at: at('hezurtzapena', 0) },
  { id: 'ganga', title: 'Buru-ganga (mintzezkoa)', short: 'Buru-ganga', color: '#e11d48', originNote: 'Hezur lauak · joskurak eta fontanelak', at: at('buru-ganga', 1) },
  { id: 'kondro', title: 'Kondrokraneoa (endokondrala)', short: 'Kondrokraneoa', color: '#ea580c', originNote: 'Burezurraren oinaldea', at: at('kondrokraneoa', 0) },
  { id: 'arku', title: 'Errai kraneoa: 1. eta 2. arkuak', short: 'Errai kraneoa', color: '#0891b2', originNote: 'Gandor neuraleko mesenkima', at: at('errai-kraneoa', 0) },
  { id: 'adar', title: 'Gorputz-adarrak', short: 'Gorputz-adarrak', color: '#65a30d', originNote: 'Pareta-orriko mesenkima · endokondralak', at: at('gorputz-adarrak', 0) },
  { id: 'orno', title: 'Ornoak eta diskoak', short: 'Ornoak', color: '#a16207', originNote: 'Esklerotoma zutabea · birsegmentazioa', at: at('ornoa', 0) },
  { id: 'saih', title: 'Saihetsak eta esternoia', short: 'Saihetsak', color: '#be185d', originNote: 'Esklerotoma + pareta-orria', at: at('saihetsak', 0) },
];

export const NODES_8: SchemeNode[] = [
  // ── MESODERMO PARAXIALA ──
  { id: 'px-somita', group: 'parax', label: 'Somitomeroak eta somitak', sub: 'aurrean somitomeroak · okzipitaletik behera somitak', kind: 'origin', structureId: 'somita-okzipitalak', at: at('jatorriak', 1) },
  { id: 'px-esklero', group: 'parax', parentId: 'px-somita', label: 'Esklerotoma', sub: 'aurreko eta erdiko paretetatik', kind: 'step', structureId: 'somitaren-aurreko-pareta', match: ['somitaren-erdialdeko-pareta', 'esklerotoma-segmentuak'], at: at('jatorriak', 2) },
  { id: 'px-dermo', group: 'parax', parentId: 'px-somita', label: 'Dermomiotoma', sub: 'atzeko paretatik', kind: 'fate', structureId: 'somitaren-atzeko-pareta', at: at('jatorriak', 2) },
  { id: 'px-mesenk', group: 'parax', parentId: 'px-esklero', label: 'Mesenkima', sub: 'zelula mugikorrak', kind: 'step', structureId: 'mesenkima', at: at('jatorriak', 3) },
  { id: 'px-zelulak', group: 'parax', parentId: 'px-mesenk', label: 'Fibroblastoak, kondroblastoak, osteoblastoak', kind: 'fate', structureId: 'fibroblastoak', match: ['kondroblastoak', 'osteoblastoak'], at: at('jatorriak', 5) },

  // ── PARETA-ORRIA ──
  { id: 'pr-orria', group: 'pareta', label: 'Pareta-orriko mesenkima', kind: 'origin', at: at('jatorriak', 6) },
  { id: 'pr-adarrak', group: 'pareta', parentId: 'pr-orria', label: 'Gorputz-adarretako hezurrak', kind: 'fate', structureId: 'gorputz-adarretako-hezurrak', at: at('jatorriak', 6) },
  { id: 'pr-gerri', group: 'pareta', parentId: 'pr-orria', label: 'Gerrialdeko hezurrak', kind: 'fate', structureId: 'gerriko-hezurrak', at: at('jatorriak', 6) },

  // ── GANDOR NEURALA ──
  { id: 'gn-zelulak', group: 'gandor', label: 'Gandor neuraleko zelulak', sub: 'alde zefalikoan · ektodermikoak', kind: 'origin', structureId: 'gandor-neuraleko-zelulak', at: at('jatorriak', 7) },
  { id: 'gn-aurpegi', group: 'gandor', parentId: 'gn-zelulak', label: 'Aurpegiko hezurrak + neurokraneoaren aurrealdea', sub: 'hipofisi hodiaren aurrean', kind: 'fate', structureId: 'errai-kraneoa', at: at('jatorriak', 7) },

  // ── HEZURTZAPEN MOTAK ──
  { id: 'hz-mintz', group: 'hezur', label: 'Mintzezko hezurtzapena', sub: 'zuzenean · kartilagorik gabe', kind: 'origin', structureId: 'mintzezko-hezurtzapena', at: at('hezurtzapena', 1) },
  { id: 'hz-espik', group: 'hezur', parentId: 'hz-mintz', label: 'Hezurtzapen zentroak → espikulak', kind: 'fate', structureId: 'hezur-espikulak', at: at('hezurtzapena', 2) },
  { id: 'hz-endo', group: 'hezur', label: 'Hezurtzapen endokondrala', sub: 'kartilagotik', kind: 'origin', structureId: 'hezurtzapen-endokondrala', at: at('hezurtzapena', 3) },
  { id: 'hz-kart', group: 'hezur', parentId: 'hz-endo', label: 'Kartilago hialinozko eredua', kind: 'step', structureId: 'kartilago-eredua', match: ['kondroblastoak'], at: at('hezurtzapena', 3) },
  { id: 'hz-hezurtu', group: 'hezur', parentId: 'hz-kart', label: 'Hezurtzapen zentroak → hezurra', kind: 'fate', structureId: 'osteoblastoak', at: at('hezurtzapena', 4) },

  // ── BURU-GANGA ──
  { id: 'bg-ganga', group: 'ganga', label: 'Buru-ganga', sub: 'entzefaloaren goiko eta alboko mesenkimatik', kind: 'origin', structureId: 'buru-ganga', at: at('buru-ganga', 1) },
  { id: 'bg-front', group: 'ganga', parentId: 'bg-ganga', label: '2 hezur frontal', kind: 'fate', structureId: 'hezur-frontala', at: at('buru-ganga', 2) },
  { id: 'bg-pariet', group: 'ganga', parentId: 'bg-ganga', label: '2 hezur parietal', kind: 'fate', structureId: 'hezur-parietala', at: at('buru-ganga', 2) },
  { id: 'bg-okz', group: 'ganga', parentId: 'bg-ganga', label: 'Okzipitalaren ezkata', kind: 'fate', structureId: 'okzipitalaren-ezkata', at: at('buru-ganga', 2) },
  { id: 'bg-loki', group: 'ganga', parentId: 'bg-ganga', label: 'Loki hezurraren ezkata', kind: 'fate', structureId: 'tenporalaren-ezkata', at: at('buru-ganga', 5) },
  { id: 'bg-josk', group: 'ganga', parentId: 'bg-ganga', label: 'Joskurak', sub: 'bi hezurren artean', kind: 'step', structureId: 'joskurak', match: ['joskura-koronala', 'joskura-sagitala', 'joskura-lanbdoidea', 'joskura-metopikoa'], at: at('buru-ganga', 3) },
  { id: 'bg-font', group: 'ganga', parentId: 'bg-ganga', label: 'Fontanelak', sub: 'aurrekoa, atzekoa, esfenoidala, mastoidea', kind: 'step', structureId: 'fontanelak', match: ['aurreko-fontanela', 'atzeko-fontanela', 'fontanela-esfenoidala', 'fontanela-mastoidea'], at: at('buru-ganga', 4) },

  // ── KONDROKRANEOA ──
  { id: 'kk-oin', group: 'kondro', label: 'Kondrokraneoa', sub: 'kutxaren zorua', kind: 'origin', structureId: 'kondrokraneoa', at: at('kondrokraneoa', 0) },
  { id: 'kk-parak', group: 'kondro', parentId: 'kk-oin', label: 'Kartilago parakordalak', kind: 'step', structureId: 'kartilago-parakordalak', match: ['esklerotoma-okzipitalak'], at: at('kondrokraneoa', 2) },
  { id: 'kk-okz', group: 'kondro', parentId: 'kk-parak', label: 'Okzipitalaren oinaldea', sub: 'atal basilarra', kind: 'fate', structureId: 'okzipitalaren-oinaldea', at: at('kondrokraneoa', 2) },
  { id: 'kk-hipo', group: 'kondro', parentId: 'kk-oin', label: 'Hipofisi kartilagoak', kind: 'step', structureId: 'hipofisi-kartilagoak', at: at('kondrokraneoa', 3) },
  { id: 'kk-esfg', group: 'kondro', parentId: 'kk-hipo', label: 'Esfenoidesaren gorputza', sub: 'hipofisi hodia', kind: 'fate', structureId: 'esfenoidesaren-gorputza', match: ['hipofisi-hobitxoa'], at: at('kondrokraneoa', 3) },
  { id: 'kk-trenk', group: 'kondro', parentId: 'kk-oin', label: 'Trenkada kranealak', kind: 'step', structureId: 'trenkada-kranialak', at: at('kondrokraneoa', 4) },
  { id: 'kk-etm', group: 'kondro', parentId: 'kk-trenk', label: 'Etmoidesaren gorputza', kind: 'fate', structureId: 'etmoidesa', at: at('kondrokraneoa', 4) },
  { id: 'kk-kaps', group: 'kondro', parentId: 'kk-oin', label: 'Kapsula periotikoa', kind: 'step', structureId: 'kapsula-periotikoa', at: at('kondrokraneoa', 5) },
  { id: 'kk-hark', group: 'kondro', parentId: 'kk-kaps', label: 'Harkaitza + mastoide apofisia', sub: 'barneko belarria', kind: 'fate', structureId: 'harkaitza', at: at('kondrokraneoa', 5) },
  { id: 'kk-hegoT', group: 'kondro', parentId: 'kk-oin', label: 'Hego tenporala', kind: 'step', structureId: 'hego-tenporala', at: at('kondrokraneoa', 6) },
  { id: 'kk-hegoH', group: 'kondro', parentId: 'kk-hegoT', label: 'Esfenoidesaren hego nagusia', kind: 'fate', structureId: 'esfenoidesaren-hego-handia', at: at('kondrokraneoa', 6) },
  { id: 'kk-begi', group: 'kondro', parentId: 'kk-oin', label: 'Begizulo hegoak', kind: 'step', structureId: 'begizulo-hegoa', at: at('kondrokraneoa', 6) },
  { id: 'kk-hegoTx', group: 'kondro', parentId: 'kk-begi', label: 'Esfenoidesaren hego txikiak', kind: 'fate', structureId: 'esfenoidesaren-hego-txikia', at: at('kondrokraneoa', 6) },

  // ── ERRAI KRANEOA ──
  { id: 'ak-max', group: 'arku', label: 'Prozesu maxilarra', sub: '1. arkuaren atal dortsala', kind: 'origin', structureId: 'prozesu-maxilarra', at: at('errai-kraneoa', 1) },
  { id: 'ak-ptery', group: 'arku', parentId: 'ak-max', label: 'Barra pterigopalatino karratua', kind: 'step', structureId: 'barra-pterigopalatino-karratua', at: at('errai-kraneoa', 2) },
  { id: 'ak-ing', group: 'arku', parentId: 'ak-ptery', label: 'Ingudea', kind: 'fate', structureId: 'ingudea', at: at('errai-kraneoa', 5) },
  { id: 'ak-goimax', group: 'arku', parentId: 'ak-ptery', label: 'Goiko maxilarra, malarra, loki ezkata', sub: 'inguruko mesenkimatik', kind: 'fate', structureId: 'goiko-maxilarra', match: ['hezur-malarra'], at: at('errai-kraneoa', 5) },
  { id: 'ak-bar', group: 'arku', label: 'Barail prozesua', sub: '1. arkuaren atal bentrala', kind: 'origin', structureId: 'barail-prozesua', at: at('errai-kraneoa', 1) },
  { id: 'ak-meck', group: 'arku', parentId: 'ak-bar', label: 'Meckel kartilagoa', kind: 'step', structureId: 'meckel-kartilagoa', at: at('errai-kraneoa', 3) },
  { id: 'ak-mail', group: 'arku', parentId: 'ak-meck', label: 'Mailua', kind: 'fate', structureId: 'mailua', at: at('errai-kraneoa', 6) },
  { id: 'ak-baraila', group: 'arku', parentId: 'ak-meck', label: 'Beheko maxilarra (baraila)', sub: 'inguruko mesenkimatik', kind: 'fate', at: at('errai-kraneoa', 6) },
  { id: 'ak-reich', group: 'arku', label: 'Reichert kartilagoa', sub: 'barail prozesua + 2. arkua', kind: 'origin', structureId: 'reichert-kartilagoa', match: ['hioide-arkua'], at: at('errai-kraneoa', 4) },
  { id: 'ak-oint', group: 'arku', parentId: 'ak-reich', label: 'Estriboa / ointokia', kind: 'fate', structureId: 'ointokia', at: at('errai-kraneoa', 7) },

  // ── GORPUTZ-ADARRAK ──
  { id: 'ga-hast', group: 'adar', label: 'Gorputz-adarren hastapenak', sub: '4. astea · goikoak lehenago', kind: 'origin', structureId: 'gorputz-adarren-mesenkima', at: at('gorputz-adarrak', 0) },
  { id: 'ga-aer', group: 'adar', parentId: 'ga-hast', label: 'Erpineko ektodermo ertza', kind: 'step', structureId: 'erpineko-ektodermo-ertza', at: at('gorputz-adarrak', 1) },
  { id: 'ga-izpi', group: 'adar', parentId: 'ga-hast', label: 'Hatzen izpiak', sub: '4 ildo erradiatu · apoptosia', kind: 'step', structureId: 'apoptosia', at: at('gorputz-adarrak', 4) },
  { id: 'ga-kart', group: 'adar', parentId: 'ga-hast', label: 'Kartilagoak (6. astea)', sub: 'endokondralak', kind: 'step', structureId: 'eskuko-kartilagoak', match: ['tartsoaren-kartilagoak', 'metatartsoaren-kartilagoak', 'humeroa', 'femurra'], at: at('gorputz-adarrak', 5) },
  { id: 'ga-diaf', group: 'adar', parentId: 'ga-kart', label: 'Diafisia', sub: 'zentro primarioa', kind: 'fate', structureId: 'diafisia', at: at('hezur-luzeak', 1) },
  { id: 'ga-epif', group: 'adar', parentId: 'ga-kart', label: 'Epifisiak', sub: 'zentro sekundarioak (jaio ondoren)', kind: 'fate', structureId: 'epifisiak', match: ['hezurtzapen-zentro-sekundarioak'], at: at('hezur-luzeak', 1) },
  { id: 'ga-plaka', group: 'adar', parentId: 'ga-kart', label: 'Hazkuntza plaka', sub: 'metafisia · gero desagertu', kind: 'gone', structureId: 'hazkuntza-plaka', at: at('hezur-luzeak', 4) },

  // ── ORNOAK ──
  { id: 'or-zutabe', group: 'orno', label: 'Mesenkima zutabea', sub: 'hodi neurala eta notokorda inguruan', kind: 'origin', structureId: 'mesenkima-zutabea', at: at('bizkarrezurra', 1) },
  { id: 'or-gorputza', group: 'orno', label: 'Orno gorputza', sub: 'bi segmentu erditatik', kind: 'fate', structureId: 'orno-gorputza', match: ['birsegmentazioa'], at: at('ornoa', 0) },
  { id: 'or-arkua', group: 'orno', label: 'Arku neurala', sub: 'pedikuluak + laminak · apofisiak', kind: 'fate', structureId: 'orno-arkua', match: ['pedikulua', 'lamina', 'apofisi-zeharrak', 'arantza-apofisia', 'apofisi-artikularrak'], at: at('ornoa', 1) },
  { id: 'or-zuloa', group: 'orno', label: 'Orno zuloa → hodi errakideoa', kind: 'fate', structureId: 'orno-zuloa', match: ['hodi-errakideoa'], at: at('ornoa', 5) },
  { id: 'or-diskoa', group: 'orno', parentId: 'or-zutabe', label: 'Ornoarteko diskoa', sub: 'gune pulposoa (notokorda) + eraztun fibrosoa', kind: 'fate', structureId: 'ornoarteko-diskoa', match: ['gune-pulposoa', 'eraztun-fibrosoa'], at: at('bizkarrezurra', 6) },
  { id: 'or-makur', group: 'orno', parentId: 'or-zutabe', label: 'Makurdurak', sub: 'zifosia (jaio aurretik) · lordosia (ondoren)', kind: 'fate', structureId: 'zifosia', match: ['lordosia'], at: at('bizkarrezurra', 10) },

  // ── SAIHETSAK ──
  { id: 'sh-hezur', group: 'saih', label: 'Saihets hezurra', sub: 'esklerotomatik · alboko muga gurutzatuta', kind: 'fate', structureId: 'saihets-hezurra', match: ['somitaren-alboko-muga'], at: at('saihetsak', 0) },
  { id: 'sh-kart', group: 'saih', label: 'Saihets kartilagoa', sub: 'pareta-orritik', kind: 'fate', structureId: 'saihets-kartilagoa', at: at('saihetsak', 0) },
  { id: 'sh-ester', group: 'saih', label: 'Esternoia', sub: 'kirtena, gorputza, xifoide apofisia', kind: 'fate', structureId: 'esternoi-barrak', match: ['kirtena', 'esternoiaren-gorputza', 'apofisi-xifoidea'], at: at('saihetsak', 4) },
];

export const RECAPS_8: SchemeRecap[] = [
  {
    id: 'r-1',
    number: '1–3.2',
    title: 'Jatorriak, hezurtzapena eta burezurra',
    stages: ['jatorriak', 'hezurtzapena', 'buru-ganga', 'kondrokraneoa', 'errai-kraneoa'],
    groups: ['hezur', 'ganga', 'kondro', 'arku'],
    pick: {
      hezur: ['hz-espik', 'hz-hezurtu'],
      ganga: ['bg-josk', 'bg-font'],
      kondro: ['kk-okz', 'kk-esfg', 'kk-etm', 'kk-hark'],
      arku: ['ak-ing', 'ak-mail', 'ak-oint'],
    },
    keys: [
      'Mesenkima hiru jatorritatik: mesodermo paraxiala (esklerotoma), pareta-orria (gorputz-adarrak, esternoia) eta gandor neurala (aurpegia)',
      'Buru-ganga mintzezkoa (hezur lauak, joskurak, fontanelak); kondrokraneoa endokondrala; hipofisi hodiaren aurrean gandor neurala, atzean paraxiala',
      'Hezurtxoak: mailua–Meckel, ingudea–pterigopalatino, ointokia–Reichert',
    ],
  },
  {
    id: 'r-2',
    number: '4–5.4',
    title: 'Gorputz-adarrak, bizkarrezurra eta saihetsak',
    stages: ['gorputz-adarrak', 'hezur-luzeak', 'ornoa', 'bizkarrezurra', 'saihetsak'],
    groups: ['adar', 'orno', 'saih'],
    pick: {
      adar: ['ga-diaf', 'ga-epif', 'ga-plaka'],
      orno: ['or-diskoa', 'or-makur'],
      saih: ['sh-hezur', 'sh-kart', 'sh-ester'],
    },
    keys: [
      'Gorputz-adarrak endokondralak; 8. astean goikoak 90° kanpora (flexoreak aurrean), behekoak 90° barrura (hedatzaileak aurrean)',
      'Birsegmentazioa: segmentu baten beheko erdia + azpikoaren goiko erdia = orno gorputza; diskoan gune pulposoa (notokorda) eta eraztun fibrosoa',
      'Saihets hezurra esklerotomatik, kartilagoa pareta-orritik; esternoia: kirtena, gorputza eta xifoide apofisia',
    ],
  },
];
