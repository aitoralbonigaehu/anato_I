import type { SchemeGroup, SchemeNode, SchemeRecap } from '@/content/sim-scheme';

/**
 * Topic 11 (circulatory system II: septation of the heart) lineage scheme.
 * Colours match week11-structures.ts and topic 10's heart-tube segments:
 * endocardial cushions in teal/mint, atria orange, venous sinus / pulmonary veins violet,
 * ventricles cyan, bulbus green, great arteries red.
 */
const at = (stage: string, beat: number) => ({ stage, beat });

export const GROUPS_11: SchemeGroup[] = [
  { id: 'kuxin', title: 'Endokardio kuxinak', short: 'Kuxinak', color: '#3ea89c', originNote: 'Endokardioa + zelula kanpoko matrizea', at: at('trenkadatze-mekanismoak', 2) },
  { id: 'auri', title: 'Atal aurikularra', short: 'Aurikulak', color: '#ef7d2d', originNote: 'Aurikula komuna → bi aurikulak', at: at('septum-primum', 0) },
  { id: 'sinu', title: 'Zain sinua eta birika zainak', short: 'Zainak', color: '#9b7bf0', originNote: 'Atzeko pareta lisoak', at: at('zulo-obala', 0) },
  { id: 'bent', title: 'Atal bentrikularra', short: 'Bentrikuluak', color: '#22b8cf', originNote: 'Bi hasierako bentrikuluak', at: at('trenkadatze-mekanismoak', 5) },
  { id: 'bulb', title: 'Atal bulbarra', short: 'Bulbarra', color: '#3fbf73', originNote: 'Hurbilekoa · konoa · enbor arteriosoa', at: at('arteria-konoa', 0) },
  { id: 'art', title: 'Arteria handiak', short: 'Arteriak', color: '#e5484d', originNote: 'Aorta, birika arteria eta koronarioak', at: at('enbor-arteriosoa', 0) },
];

export const NODES_11: SchemeNode[] = [
  // ── ENDOKARDIO KUXINAK ──
  {
    id: 'kx-kuxin', group: 'kuxin', label: 'Endokardio kuxinak', sub: 'matrizea + endokardioa', kind: 'origin',
    structureId: 'endokardio-kuxinak', match: ['kuxinaren-matrizea', 'endokardioa'], at: at('trenkadatze-mekanismoak', 2),
  },
  {
    id: 'kx-ab', group: 'kuxin', parentId: 'kx-kuxin', label: 'Kuxin aurikulubentrikularrak', sub: 'goikoa, behekoa, albokoak', kind: 'step',
    structureId: 'kuxin-aurikulubentrikularrak', match: ['goiko-kuxina', 'beheko-kuxina', 'alboko-kuxinak'], at: at('septum-primum', 3),
  },
  {
    id: 'kx-zuloab', group: 'kuxin', parentId: 'kx-ab', label: 'Zulo aurikulubentrikularrak', sub: 'septum intermedium · esk. eta ezk.', kind: 'fate',
    structureId: 'zulo-aurikulubentrikularrak', match: ['eskuineko-zulo-ab', 'ezkerreko-zulo-ab'], at: at('erreten-ab', 5),
  },
  {
    id: 'kx-balbab', group: 'kuxin', parentId: 'kx-ab', label: 'Balbula aurikulubentrikularrak', sub: 'trikuspidea (3) · mitrala (2)', kind: 'fate',
    structureId: 'balbula-aurikulubentrikularrak', match: ['balbula-trikuspidea', 'balbula-mitrala'], at: at('balbula-ab', 0),
  },
  {
    id: 'kx-konog', group: 'kuxin', parentId: 'kx-kuxin', label: 'Arteria konoaren gandorrak', sub: 'atze-esk. eta aurre-ezk.', kind: 'step',
    structureId: 'konoaren-gandorrak', at: at('arteria-konoa', 1),
  },
  {
    id: 'kx-konot', group: 'kuxin', parentId: 'kx-konog', label: 'Arteria konoaren trenkada', sub: 'laprana', kind: 'step',
    structureId: 'konoaren-trenkada', at: at('arteria-konoa', 2),
  },
  {
    id: 'kx-mintz', group: 'kuxin', parentId: 'kx-konot', label: 'Bentrikulu arteko mintzezko zatia', sub: 'konoaren trenkadaren behea', kind: 'fate',
    structureId: 'mintzezko-trenkada', at: at('arteria-konoa', 4),
  },
  {
    id: 'kx-enborg', group: 'kuxin', parentId: 'kx-kuxin', label: 'Enbor arteriosoaren gandorrak', sub: 'goi-esk. eta behe-ezk.', kind: 'step',
    structureId: 'enborraren-gandorrak', at: at('enbor-arteriosoa', 1),
  },
  {
    id: 'kx-aortpulm', group: 'kuxin', parentId: 'kx-enborg', label: 'Trenkada aortiko-pulmonarra', sub: 'kiribila (espirala)', kind: 'fate',
    structureId: 'trenkada-aortikopulmonarra', at: at('enbor-arteriosoa', 1),
  },
  {
    id: 'kx-semi', group: 'kuxin', parentId: 'kx-kuxin', label: 'Balbula semilunarrak', sub: '3 balba · enara kabia', kind: 'fate',
    structureId: 'balbula-semilunarrak', match: ['aorta-balbula', 'birika-balbula'], at: at('balbula-semilunarrak', 0),
  },

  // ── ATAL AURIKULARRA ──
  {
    id: 'au-kom', group: 'auri', label: 'Aurikula komuna', sub: 'goi-atzealdean · 2 zabalkuntza', kind: 'origin',
    structureId: 'aurikula-komuna', match: ['atal-aurikularra', 'hasierako-eskuineko-aurikula', 'hasierako-ezkerreko-aurikula'], at: at('septum-primum', 0),
  },
  {
    id: 'au-sp', group: 'auri', parentId: 'au-kom', label: 'Septum primum', sub: 'ilargi erdia · 4. aste amaiera', kind: 'step',
    structureId: 'septum-primum', match: ['aurikula-arteko-trenkada'], at: at('septum-primum', 1),
    late: { at: at('zulo-obala', 6), label: 'Zulo obalaren balbula', sub: 'beheko atala · jaiotzean itxi' },
  },
  {
    id: 'au-op', group: 'auri', parentId: 'au-sp', label: 'Ostium primum', sub: 'kuxinen luzapenek ixten', kind: 'gone',
    structureId: 'ostium-primuma', at: at('septum-primum', 4),
  },
  {
    id: 'au-os', group: 'auri', parentId: 'au-sp', label: 'Ostium secundum', sub: 'goiko aldean', kind: 'step',
    structureId: 'ostium-secunduma', at: at('septum-primum', 5),
  },
  {
    id: 'au-ss', group: 'auri', parentId: 'au-kom', label: 'Septum secundum', sub: 'eskuinaldean · ilargi erdia', kind: 'step',
    structureId: 'septum-secundum', match: ['septum-spurium', 'ezkerreko-zain-balbula'], at: at('zulo-obala', 1),
  },
  {
    id: 'au-zo', group: 'auri', parentId: 'au-ss', label: 'Zulo obala', sub: 'behean · jaiotzean ixten', kind: 'shunt',
    structureId: 'zulo-obala', match: ['zulo-obalaren-balbula'], at: at('zulo-obala', 2),
    late: { at: at('jaiotza', 4), label: 'Zulo obala itxita', sub: '1. urtean (%20 ez osoa)' },
  },
  {
    id: 'au-esktrab', group: 'auri', parentId: 'au-kom', label: 'Esk. atal trabekulatua', sub: 'belarritxoa · muskulu pektinioak', kind: 'fate', side: 'esk',
    structureId: 'atal-trabekulatua', match: ['belarritxoa', 'muskulu-pektinioak', 'gandor-terminala', 'nodulu-sinusala'], at: at('aurikulen-paretak', 2),
  },
  {
    id: 'au-ezktrab', group: 'auri', parentId: 'au-kom', label: 'Ezk. atal trabekulatua', sub: 'belarritxoa · muskulu pektinioak', kind: 'fate', side: 'ezk',
    structureId: 'ezkerreko-aurikularen-atal-trabekulatua', match: ['ezkerreko-aurikula-jaiotakoan'], at: at('aurikulen-paretak', 6),
  },

  // ── ZAIN SINUA ETA BIRIKA ZAINAK ──
  {
    id: 'sn-sinua', group: 'sinu', label: 'Zain sinua', sub: 'esk. aurikulan inkorporatua', kind: 'origin',
    structureId: 'zain-sinua', at: at('zulo-obala', 0),
  },
  {
    id: 'sn-eskliso', group: 'sinu', parentId: 'sn-sinua', label: 'Esk. aurikularen atal lisoa', sub: 'goiko/beheko kabak · sinu koronarioa', kind: 'fate', side: 'esk',
    structureId: 'atal-lisoa', match: ['goiko-kaba-zaina', 'beheko-kaba-zaina', 'sinu-koronarioa'], at: at('aurikulen-paretak', 1),
  },
  {
    id: 'sn-birikaz', group: 'sinu', label: 'Birika zain primitiboa', sub: 'ebaginazioa → 4 birika zain', kind: 'origin',
    structureId: 'birika-zain-primitiboa', match: ['birika-zainak', 'birika-hastapenak'], at: at('aurikulen-paretak', 4),
  },
  {
    id: 'sn-ezkliso', group: 'sinu', parentId: 'sn-birikaz', label: 'Ezk. aurikularen atal lisoa', sub: '4 birika zainak bertan', kind: 'fate', side: 'ezk',
    structureId: 'ezkerreko-aurikularen-atal-lisoa', at: at('aurikulen-paretak', 6),
  },

  // ── ATAL BENTRIKULARRA ──
  {
    id: 'bn-bi', group: 'bent', label: 'Bi hasierako bentrikuluak', sub: 'esk. (hurbilekoa) · ezk. (bentrikularra)', kind: 'origin',
    structureId: 'atal-bentrikularra', match: ['hasierako-eskuineko-bentrikulua', 'hasierako-ezkerreko-bentrikulua', 'bentrikulu-arteko-zulo-primarioa'], at: at('trenkadatze-mekanismoak', 5),
  },
  {
    id: 'bn-erreten', group: 'bent', parentId: 'bn-bi', label: 'Erreten aurikulubentrikularra', sub: 'eskuinera mugitzen · plano frontalean', kind: 'step',
    structureId: 'erreten-aurikulubentrikularra', match: ['ertz-bulbobentrikularra'], at: at('erreten-ab', 0),
  },
  {
    id: 'bn-papil', group: 'bent', parentId: 'bn-bi', label: 'Muskulu papilarrak eta sokak', sub: 'soka tendinosoak (3 mota)', kind: 'fate',
    structureId: 'muskulu-papilarrak', match: ['soka-tendinosoak'], at: at('balbula-ab', 3),
  },
  {
    id: 'bn-musk', group: 'bent', parentId: 'bn-bi', label: 'Trenkada muskularra', sub: 'pareta muskularrak · ez osoa', kind: 'fate',
    structureId: 'trenkada-muskularra', match: ['bentrikulu-arteko-trenkada', 'muskulu-trenkadak'], at: at('trenkadatze-mekanismoak', 6),
  },

  // ── ATAL BULBARRA ──
  {
    id: 'bl-bulboa', group: 'bulb', label: 'Atal bulbarra', sub: 'hurbilekoa · konoa · enborra', kind: 'origin',
    structureId: 'atal-bulbarra', match: ['bulboaren-hurbileko-atala'], at: at('arteria-konoa', 0),
  },
  {
    id: 'bl-konoa', group: 'bulb', parentId: 'bl-bulboa', label: 'Arteria konoa', sub: 'erdiko azpiatala', kind: 'step',
    structureId: 'arteria-konoa', match: ['infundibuluak'], at: at('arteria-konoa', 1),
  },
  {
    id: 'bl-eskinf', group: 'bulb', parentId: 'bl-konoa', label: 'Esk. bentrikuluaren infundibulua', sub: 'aurre-eskuinean · birika arteria', kind: 'fate', side: 'esk',
    structureId: 'eskuineko-infundibulua', at: at('arteria-konoa', 3),
  },
  {
    id: 'bl-ezkinf', group: 'bulb', parentId: 'bl-konoa', label: 'Ezk. bentrikuluaren infundibulua', sub: 'atze-ezkerrean · aorta', kind: 'fate', side: 'ezk',
    structureId: 'ezkerreko-infundibulua', at: at('arteria-konoa', 3),
  },
  {
    id: 'bl-enbor', group: 'bulb', parentId: 'bl-bulboa', label: 'Enbor arteriosoa', sub: 'urrutiko azpiatala', kind: 'step',
    structureId: 'enbor-arteriosoa', at: at('arteria-konoa', 0),
  },

  // ── ARTERIA HANDIAK ──
  {
    id: 'ar-aorta', group: 'art', label: 'Goranzko aorta', sub: 'ezk. infundibulutik · enborretik', kind: 'origin',
    structureId: 'aorta', at: at('enbor-arteriosoa', 0),
  },
  {
    id: 'ar-birika', group: 'art', label: 'Birika arteria (enborra)', sub: 'esk. infundibulutik · enborretik', kind: 'origin',
    structureId: 'birika-arteria', at: at('enbor-arteriosoa', 0),
  },
  {
    id: 'ar-koron', group: 'art', parentId: 'ar-aorta', label: 'Arteria koronarioak', sub: 'aorta balbularen alboko sinuetatik', kind: 'fate',
    structureId: 'arteria-koronarioak', at: at('balbula-semilunarrak', 3),
  },
];

export const RECAPS_11: SchemeRecap[] = [
  {
    id: 'r-1',
    number: '1–2',
    title: 'Trenkadatze mekanismoak eta aurikula arteko trenkada',
    stages: ['trenkadatze-mekanismoak', 'septum-primum', 'zulo-obala', 'jaiotza', 'aurikulen-paretak'],
    groups: ['kuxin', 'auri', 'sinu'],
    pick: {
      kuxin: ['kx-kuxin', 'kx-ab'],
      auri: ['au-op', 'au-os', 'au-zo', 'au-esktrab', 'au-ezktrab'],
    },
    keys: [
      'Bi mekanismo (27.–37. egunak): endokardio kuxinak (bi aurrez aurre edo bakarra) eta pareta muskularren hazkuntza (ez osoa)',
      'Aurikula artean: septum primum (ostium primum itxi, ostium secundum goian) + septum secundum (zulo obala behean) → jaiotzean ixten (%20 ez osoa)',
      'Atal lisoa: eskuinean zain sinutik (kabak, sinu koronarioa), ezkerrean 4 birika zainetatik; atal trabekulatuak atal aurikularretik',
    ],
  },
  {
    id: 'r-2',
    number: '3–4',
    title: 'Erreten aurikulubentrikularra, balbulak eta bentrikulu arteko trenkada',
    stages: ['erreten-ab', 'balbula-ab', 'bentrikulu-arteko-trenkada'],
    groups: ['kuxin', 'bent'],
    pick: {
      kuxin: ['kx-zuloab', 'kx-balbab'],
      bent: ['bn-erreten', 'bn-papil', 'bn-musk'],
    },
    keys: [
      'Erreten AB (plano frontalean) eskuinera mugitu; goiko eta beheko kuxinak fusionatu (septum intermedium) → esk. eta ezk. zulo AB-ak',
      'Balbula AB-ak: eskuinean trikuspidea (3 balba), ezkerrean bikuspidea/mitrala (2); soka tendinosoek (3 mota) muskulu papilarrekin lotzen dituzte',
      'Bentrikulu arteko trenkada: zati muskularra (ez osoa) + mintzezko zatia (arteria konoaren trenkadaren beheko aldea)',
    ],
  },
  {
    id: 'r-3',
    number: '5',
    title: 'Atal bulbarra: konoa, enbor arteriosoa eta balbula semilunarrak',
    stages: ['arteria-konoa', 'enbor-arteriosoa', 'balbula-semilunarrak', 'jatorriak'],
    groups: ['kuxin', 'bulb', 'art'],
    pick: {
      kuxin: ['kx-mintz', 'kx-aortpulm', 'kx-semi'],
      bulb: ['bl-eskinf', 'bl-ezkinf', 'bl-enbor'],
      art: ['ar-birika', 'ar-koron'],
    },
    keys: [
      'Arteria konoaren trenkada laprana: aurre-eskuinean esk. infundibulua (birika arteria), atze-ezkerrean ezk. infundibulua (aorta); behean mintzezko zatia',
      'Enbor arteriosoan trenkada aortiko-pulmonar kiribila: behean birika aurrean, tartean parean (aorta esk.), goian aorta aurrean',
      'Balbula semilunarrak (3 balba ahur): aortan 2 alboko + atzekoa (alboko sinuetatik koronarioak); birikan 2 alboko + aurrekoa',
    ],
  },
];
