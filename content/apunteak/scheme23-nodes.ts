import type { SchemeGroup, SchemeNode, SchemeRecap } from '@/content/sim-scheme';

/**
 * Topic 21 (the ear, internal id 23) lineage scheme for «Apunte bisualak».
 * Colours follow the Langman germ-layer palette (lib/sim/palette.ts):
 * surface ectoderm #5b8def, neural crest #2dd4bf, endoderm #f2c14e, mesoderm #ef4b4b.
 */
const at = (stage: string, beat: number) => ({ stage, beat });

export const GROUPS_23: SchemeGroup[] = [
  { id: 'ecto', title: 'Azaleko ektodermoa', short: 'Ektodermoa', color: '#5b8def', originNote: 'Entzumen plakoda → mintzezko labirintoa · 1. arraildura · pabiloia', at: at('entzumen-plakoda', 0) },
  { id: 'crest', title: 'Gandor neurala', short: 'Gandor neurala', color: '#2dd4bf', originNote: 'Gongoil estatoakustikoa (VIII) · hezurtxoak (I. eta II. arkuak)', at: at('entzumen-plakoda', 3) },
  { id: 'endo', title: 'Endodermoa (1. faringe poltsa)', short: 'Endodermoa', color: '#f2c14e', originNote: 'Tinpano kutxa · tinpanoaren barnea · Eustakioren tronpa', at: at('entzumen-plakoda', 4) },
  { id: 'meso', title: 'Mesodermoa / mesenkima', short: 'Mesodermoa', color: '#ef4b4b', originNote: 'Kartilagoa → hezurrezko labirintoa · tinpanoaren erdiko geruza', at: at('entzumen-plakoda', 1) },
];

export const NODES_23: SchemeNode[] = [
  // ── AZALEKO EKTODERMOA ──
  { id: 'ec-plakoda', structureId: 'entzumen-plakoda', group: 'ecto', label: 'Entzumen plakoda', sub: '22. eguna · azaleko ektodermoko lodigunea', kind: 'origin', at: at('entzumen-plakoda', 0) },
  { id: 'ec-hobitxo', structureId: 'entzumen-hobitxoa', group: 'ecto', parentId: 'ec-plakoda', label: 'Entzumen hobitxoa', sub: 'mesenkimarantz inbaginatua', kind: 'step', at: at('entzumen-plakoda', 1) },
  { id: 'ec-xixkua', structureId: 'entzumen-xixkua', match: ['mintzezko-labirintoa'], group: 'ecto', parentId: 'ec-hobitxo', label: 'Entzumen xixkua', sub: 'ektodermotik askatua · mintzezko labirintoa', kind: 'step', at: at('entzumen-plakoda', 2) },
  { id: 'ec-endoluz', structureId: 'endolinfa-luzakina', group: 'ecto', parentId: 'ec-xixkua', label: 'Endolinfa luzakina', sub: '28. eguna · mutur kranealean', kind: 'step', at: at('xixkuaren-atalak', 1) },
  { id: 'ec-endohodi', structureId: 'endolinfa-hodia', match: ['endolinfa-zakua'], group: 'ecto', parentId: 'ec-endoluz', label: 'Endolinfa hodia eta zakua', sub: 'endolinfaren berxurgapena', kind: 'fate', at: at('xixkuaren-atalak', 4) },
  { id: 'ec-utr-atala', structureId: 'utrikulu-atala', group: 'ecto', parentId: 'ec-xixkua', label: 'Utrikulu atala', sub: 'alde dortsala', kind: 'step', at: at('xixkuaren-atalak', 2) },
  { id: 'ec-utrikulua', structureId: 'utrikulua', match: ['hodi-utrikulusakularra'], group: 'ecto', parentId: 'ec-utr-atala', label: 'Utrikulua', sub: '30–31. eguna · makula (oreka)', kind: 'fate', at: at('xixkuaren-atalak', 3) },
  { id: 'ec-sak-atala', structureId: 'sakulu-atala', group: 'ecto', parentId: 'ec-xixkua', label: 'Sakulu atala', sub: 'alde bentrala', kind: 'step', at: at('xixkuaren-atalak', 2) },
  { id: 'ec-sakulua', structureId: 'sakulua', group: 'ecto', parentId: 'ec-sak-atala', label: 'Sakulua', sub: '30–31. eguna · makula · hodi utrikulusakularra', kind: 'fate', at: at('xixkuaren-atalak', 3) },
  { id: 'ec-koklea', structureId: 'koklea-hodia', match: ['hodi-sakulokoklearra', 'koklea', 'endolinfa'], group: 'ecto', parentId: 'ec-sakulua', label: 'Koklea-hodia', sub: '6.–8. astea · 2,5 buelta · endolinfa', kind: 'fate', at: at('koklea-hodia', 1) },
  { id: 'ec-corti', structureId: 'corti-erraia', group: 'ecto', parentId: 'ec-koklea', label: 'Corti erraia', sub: 'oinaldeko mintzean · zelula ziliatuak', kind: 'fate', at: at('koklea-ebakia', 5) },
  { id: 'ec-hodiak', structureId: 'hodi-erdizirkularrak', match: ['aurreko-hodi-erdizirkularra', 'atzeko-hodi-erdizirkularra', 'alboko-hodi-erdizirkularra', 'hodi-komuna', 'ebaginazio-zapalak', 'itsatsitako-hormak'], group: 'ecto', parentId: 'ec-utrikulua', label: 'Hiru hodi erdizirkularrak', sub: '6. astea · aurrekoa, atzekoa, albokoa (90°)', kind: 'fate', at: at('hodi-erdizirkularrak', 3) },
  { id: 'ec-anpuluak', structureId: 'anpuluak', match: ['kupula-anpularra'], group: 'ecto', parentId: 'ec-hodiak', label: 'Anpuluak (kupula)', sub: 'mutur batean · buruaren errotazioa', kind: 'fate', at: at('hodi-erdizirkularrak', 4) },
  { id: 'ec-makulak', structureId: 'makulak', match: ['otolito-mintza', 'otolitoak'], group: 'ecto', parentId: 'ec-utrikulua', label: 'Makulak / orbanak (otolitoak)', sub: 'utrikuluan eta sakuluan · tolespen-hedapena', kind: 'fate', at: at('hodi-erdizirkularrak', 5) },
  { id: 'ec-xixku-zel', structureId: 'xixkuko-zelulak', group: 'ecto', parentId: 'ec-xixkua', label: 'Xixkuko horma medialeko zelulak', sub: 'gongoil estatoakustikoaren parte', kind: 'fate', at: at('entzumen-plakoda', 3) },

  // Kanpoko belarria (ektodermoa)
  { id: 'ec-arraildura', group: 'ecto', label: '1. faringe arraildura', sub: 'kanpoko ektodermoa', kind: 'origin', at: at('entzumen-plakoda', 4) },
  { id: 'ec-hodia', structureId: 'kanpoko-belarria', match: ['meato-tapoia'], group: 'ecto', parentId: 'ec-arraildura', label: 'Kanpoko entzumen hodia', sub: 'meato tapoia apoptosiz desagertu', kind: 'fate', at: at('tinpano-kutxa', 1) },
  { id: 'ec-tinp-kanpo', group: 'ecto', parentId: 'ec-arraildura', label: 'Tinpano mintzaren kanpoko epitelioa', sub: 'geruza ektodermikoa', kind: 'fate', at: at('tinpano-kutxa', 3) },
  { id: 'ec-goragune', group: 'ecto', label: '6 goraguneak (I. eta II. arkuak)', sub: 'ektodermoa', kind: 'origin', at: at('kanpoko-belarria', 1) },
  { id: 'ec-pabiloia', structureId: 'kanpoko-belarria', group: 'ecto', parentId: 'ec-goragune', label: 'Belarriaren pabiloia', sub: 'goraguneak tolestuz · ez daude bi berdin', kind: 'fate', at: at('kanpoko-belarria', 2) },

  // ── GANDOR NEURALA ──
  { id: 'cr-root', structureId: 'gandor-neuraleko-zelulak', group: 'crest', label: 'Gandor neuraleko zelulak', sub: 'mesenkiman migratuak', kind: 'origin', at: at('entzumen-plakoda', 3) },
  { id: 'cr-gongoila', structureId: 'gongoil-estatoakustikoa', group: 'crest', parentId: 'cr-root', label: 'Gongoil estatoakustikoa (VIII)', sub: 'xixkuaren alde medialean (+ xixkuko zelulak)', kind: 'step', at: at('gongoil-estatoakustikoa', 0) },
  { id: 'cr-bestib', structureId: 'gongoil-bestibularra', match: ['nerbio-bestibularra'], group: 'crest', parentId: 'cr-gongoila', label: 'Gongoil bestibularra (oreka)', sub: 'hodi erdizirkular, utrikulu, sakulutik', kind: 'fate', at: at('gongoil-estatoakustikoa', 2) },
  { id: 'cr-kiribil', structureId: 'gongoil-kiribila', match: ['nerbio-koklearra'], group: 'crest', parentId: 'cr-gongoila', label: 'Gongoil kiribila (entzumena)', sub: 'modioloaren barnean · nerbio koklearra', kind: 'fate', at: at('gongoil-estatoakustikoa', 2) },
  { id: 'cr-viii', structureId: 'gongoil-estatoakustikoa', match: ['nerbio-bestibularra', 'nerbio-koklearra'], group: 'crest', parentId: 'cr-gongoila', label: 'Nerbio estatoakustikoa (VIII)', sub: 'sentsitiboa · bestibularra + koklearra', kind: 'fate', at: at('gongoil-estatoakustikoa', 3) },
  { id: 'cr-arku1', structureId: 'hezurtxoak', match: ['hezurtxoen-metaketak'], group: 'crest', parentId: 'cr-root', label: 'Mailua eta ingudea', sub: 'I. arkutik', kind: 'fate', at: at('hezurtxoak', 1) },
  { id: 'cr-arku2', structureId: 'hezurtxoak', match: ['leiho-obala'], group: 'crest', parentId: 'cr-root', label: 'Ointokia', sub: 'II. arkutik · leiho obalera', kind: 'fate', at: at('hezurtxoak', 1) },

  // ── ENDODERMOA (1. FARINGE POLTSA) ──
  { id: 'en-poltsa', group: 'endo', label: '1. faringe poltsa', sub: 'endodermoa · kanporantz luzatu', kind: 'origin', at: at('entzumen-plakoda', 4) },
  {
    id: 'en-kutxa', structureId: 'hasierako-tinpano-kutxa', match: ['tarteko-belarria'], group: 'endo', parentId: 'en-poltsa', label: 'Hasierako tinpano kutxa', sub: 'muturra zabalduz', kind: 'step', at: at('tinpano-kutxa', 0),
    late: { at: at('tinpano-kutxa', 4), label: 'Tinpano kutxa', sub: '8. hilabetean hezurtxoak barnean' },
  },
  { id: 'en-tinp-barne', group: 'endo', parentId: 'en-poltsa', label: 'Tinpano mintzaren barneko epitelioa', sub: 'geruza endodermikoa', kind: 'fate', at: at('tinpano-kutxa', 3) },
  { id: 'en-tronpa', group: 'endo', parentId: 'en-poltsa', label: 'Eustakioren tronpa', sub: 'hodi faringotinpanikoa · tinpanoa ↔ faringea', kind: 'fate', at: at('tinpano-kutxa', 6) },

  // ── MESODERMOA / MESENKIMA ──
  { id: 'me-root', structureId: 'koklea-kartilagoa', group: 'meso', label: 'Inguruko mesenkima', sub: 'kartilagoa → hezurra', kind: 'origin', at: at('entzumen-plakoda', 1) },
  { id: 'me-hezurlab', structureId: 'hezurrezko-labirintoa', match: ['perilinfa', 'hezur-tenporalaren-harkaitza'], group: 'meso', parentId: 'me-root', label: 'Hezurrezko labirintoa', sub: 'babesa · barnean perilinfa', kind: 'fate', at: at('labirintoak', 1) },
  { id: 'me-arrapalak', structureId: 'bestibulu-arrapala', match: ['tinpano-arrapala'], group: 'meso', parentId: 'me-hezurlab', label: 'Bestibulu eta tinpano arrapalak', sub: '10. astea · kartilagoaren bakuolizazioa · perilinfa', kind: 'fate', at: at('koklea-ebakia', 1) },
  { id: 'me-modiolo', structureId: 'modioloa', match: ['lotailu-kiribila'], group: 'meso', parentId: 'me-hezurlab', label: 'Modioloa (kolumela)', sub: 'koklearen hezurrezko ardatza', kind: 'fate', at: at('koklea-ebakia', 2) },
  { id: 'me-tinp-erdi', group: 'meso', parentId: 'me-root', label: 'Tinpano mintzaren erdiko geruza', sub: 'mesodermikoa', kind: 'fate', at: at('tinpano-kutxa', 3) },
];

export const RECAPS_23: SchemeRecap[] = [
  {
    id: 'r-211',
    number: '2.1.1',
    title: 'Barneko belarria I: xixkua, labirintoak eta koklea',
    stages: ['sarrera', 'entzumen-plakoda', 'xixkuaren-atalak', 'labirintoak', 'koklea-hodia', 'koklea-ebakia', 'entzumena'],
    groups: ['ecto', 'meso'],
    pick: {
      ecto: ['ec-plakoda', 'ec-hobitxo', 'ec-xixkua', 'ec-endohodi', 'ec-utrikulua', 'ec-sakulua', 'ec-koklea', 'ec-corti'],
      meso: ['me-root', 'me-hezurlab', 'me-arrapalak', 'me-modiolo'],
    },
    keys: [
      '22. eguna: plakoda → hobitxoa → xixkua (ektodermoa). 28. eguna: endolinfa luzakina; utrikulua (dortsala) + sakulua (bentrala).',
      'Mintzezko labirintoan endolinfa; hezurrezkoaren eta mintzezkoaren artean perilinfa (arrapaletan perilinfa, koklea-hodian endolinfa).',
      'Koklea (6.–8. astea, 2,5 bira): 10. astean bakuolizazioa → bestibulu eta tinpano arrapalak; sabaia (bestibulu mintza) eta zorua (oinaldeko mintza, Corti erraia) mintzezkoak.',
    ],
  },
  {
    id: 'r-212',
    number: '2.1.2',
    title: 'Barneko belarria II: hodi erdizirkularrak, oreka eta VIII. nerbioa',
    stages: ['hodi-erdizirkularrak', 'anpulua-makula', 'gongoil-estatoakustikoa'],
    groups: ['ecto', 'crest'],
    pick: {
      ecto: ['ec-utrikulua', 'ec-hodiak', 'ec-anpuluak', 'ec-makulak', 'ec-xixku-zel'],
      crest: ['cr-root', 'cr-gongoila', 'cr-bestib', 'cr-kiribil', 'cr-viii'],
    },
    keys: [
      '6. astea: utrikulutik ebaginazio zapalak → hormak erdian fusionatu eta endekatu → 3 hodi perpendikular (90°); mutur batean anpulua.',
      'Oreka: anpuluak (kupula → buruaren errotazioa) eta makulak utrikulu-sakuluetan (otolito mintza + otolitoak → tolespen-hedapena; lekuz kanpo → bertigoa).',
      'Gongoil estatoakustikoa (VIII): gandor neurala + xixkuaren horma medialeko zelulak → bestibularra + koklearra = nerbio estatoakustikoa (sentsitiboa).',
    ],
  },
  {
    id: 'r-3',
    number: '3',
    title: 'Tarteko belarria: hezurtxoak, tinpano kutxa eta mintza',
    stages: ['hezurtxoak', 'tinpano-kutxa'],
    groups: ['crest', 'endo', 'meso', 'ecto'],
    pick: {
      crest: ['cr-root', 'cr-arku1', 'cr-arku2'],
      endo: ['en-poltsa', 'en-kutxa', 'en-tinp-barne', 'en-tronpa'],
      meso: ['me-tinp-erdi'],
      ecto: ['ec-arraildura', 'ec-hodia', 'ec-tinp-kanpo'],
    },
    keys: [
      'Hezurtxoak (gandor neurala): I. arkutik mailua eta ingudea; II. arkutik ointokia (katean, tinpanotik leiho obalera).',
      '1. faringe poltsatik (endodermoa): tinpano kutxa (8. hilabetean hezurtxoen inguruan) eta Eustakioren tronpa (umeetan horizontala → otitisak).',
      'Tinpano mintzak 3 jatorri: ektodermoa kanpotik (1. arraildura), mesodermoa erdian, endodermoa barnetik (1. poltsa).',
    ],
  },
  {
    id: 'r-4',
    number: '4',
    title: 'Kanpoko belarria eta jatorrien laburpena',
    stages: ['kanpoko-belarria'],
    groups: ['ecto'],
    pick: {
      ecto: ['ec-arraildura', 'ec-hodia', 'ec-goragune', 'ec-pabiloia'],
    },
    keys: [
      'Kanpoko belarria: pabiloia (ektodermoa) + kanpoko entzumen hodia (1. faringe arraildura; meato tapoia apoptosiz desagertzen da).',
      'Pabiloia: I. eta II. arku brankialetan 6 goragune → tolestuz eratzen da; ez daude bi pabiloi berdin.',
      'Belarri osoan lau jatorri: ektodermoa (barneko mintzezkoa + kanpokoa), gandor neurala (VIII + hezurtxoak), endodermoa (kutxa + tronpa), mesenkima (hezurrezko labirintoa).',
    ],
  },
];
