import type { SchemeGroup, SchemeNode, SchemeRecap } from '@/content/sim-scheme';

/**
 * Topic 22 (the eye, internal id 24) lineage scheme for «Apunte bisualak».
 * Colours follow the Langman germ-layer palette (lib/sim/palette.ts):
 * neuroectoderm #3a5fd9, surface ectoderm #7aa7f5, neural crest #2dd4bf, paraxial mesoderm #e0363f.
 */
const at = (stage: string, beat: number) => ({ stage, beat });

export const GROUPS_24: SchemeGroup[] = [
  { id: 'neuro', title: 'Dientzefaloko neuroektodermoa', short: 'Neuroektodermoa', color: '#3a5fd9', originNote: 'Ikusmen ildoak → kopa → erretina, irisaren muskuluak, II. nerbioa', at: at('ikusmen-ildoak', 0) },
  { id: 'ecto', title: 'Azaleko ektodermoa', short: 'Azaleko ekto.', color: '#7aa7f5', originNote: 'Kristalinoaren plakoda → kristalinoa · kornea · betazalak', at: at('ikusmen-ildoak', 2) },
  { id: 'crest', title: 'Gandor neurala', short: 'Gandor neurala', color: '#2dd4bf', originNote: 'Koroidea, ubea, esklerotika, kornea (mesenkimarekin batera)', at: at('sarrera', 4) },
  { id: 'meso', title: 'Mesodermo paraxiala / mesenkima', short: 'Mesodermoa', color: '#e0363f', originNote: 'Esklerotika, koroidea, ubea, arteria hialoidea, kanpoko muskuluak', at: at('sarrera', 4) },
];

export const NODES_24: SchemeNode[] = [
  // ── DIENTZEFALOKO NEUROEKTODERMOA ──
  { id: 'ne-ildoak', structureId: 'ikusmen-ildoak', group: 'neuro', label: 'Ikusmen ildoak', sub: '22. eguna · prosentzefalotik alboetara', kind: 'origin', at: at('ikusmen-ildoak', 0) },
  { id: 'ne-xixkua', structureId: 'ikusmen-xixkua', group: 'neuro', parentId: 'ne-ildoak', label: 'Ikusmen xixkuak', sub: 'ildoak zabalduz', kind: 'step', at: at('ikusmen-ildoak', 1) },
  { id: 'ne-kopa', structureId: 'ikusmen-kopa', match: ['koparen-kanpoko-geruza', 'koparen-barneko-geruza', 'koparen-barrunbea'], group: 'neuro', parentId: 'ne-xixkua', label: 'Ikusmen kopa', sub: 'bi geruza + ildo koroidea (7. astean itxi)', kind: 'step', at: at('ikusmen-ildoak', 3) },
  { id: 'ne-pedikulu', structureId: 'ikusmen-pedikulua', match: ['pedikuluaren-kanpoko-geruza', 'pedikuluaren-barneko-geruza', 'pedikuluaren-barrunbea'], group: 'neuro', parentId: 'ne-kopa', label: 'Ikusmen pedikulua', sub: 'kopa ↔ dientzefaloa', kind: 'step', at: at('ikusmen-ildoak', 4) },
  { id: 'ne-pigmentu', structureId: 'pigmentu-geruza', group: 'neuro', parentId: 'ne-kopa', label: 'Pigmentu geruza', sub: 'koparen kanpoko geruza · gehiegizko argia hartu', kind: 'fate', at: at('erretina', 0) },
  { id: 'ne-erretina', structureId: 'ikusmen-erretina', match: ['erretina', 'kanpoko-neuroblasto-geruza', 'barneko-neuroblasto-geruza', 'erretinaren-barrunbea'], group: 'neuro', parentId: 'ne-kopa', label: 'Ikusmen erretina (atzeko 4/5)', sub: '5. astea neuroblastoak · 9. astea fusioa · 3. hilab. eratua', kind: 'step', at: at('erretina', 1) },
  { id: 'ne-foto', structureId: 'foto-hartzaileak', match: ['konoak', 'bastoiak'], group: 'neuro', parentId: 'ne-erretina', label: 'Konoak eta bastoiak', sub: 'kanpoko neuroblasto geruza · 6. hilabetea', kind: 'fate', at: at('konoak-bastoiak', 0) },
  { id: 'ne-bipolar', structureId: 'zelula-bipolarrak', match: ['barneko-nukleo-geruza'], group: 'neuro', parentId: 'ne-erretina', label: 'Zelula bipolarrak', sub: 'barneko nukleo geruza · sinapsia', kind: 'fate', at: at('konoak-bastoiak', 3) },
  { id: 'ne-ganglio', structureId: 'zelula-ganglionarrak', match: ['nerbio-zuntzen-geruza'], group: 'neuro', parentId: 'ne-erretina', label: 'Zelula ganglionarrak', sub: 'barneko neuroblasto geruza · ez dira erregeneratzen', kind: 'fate', at: at('erretina', 5) },
  { id: 'ne-itsua', structureId: 'erretina-itsua', group: 'neuro', parentId: 'ne-kopa', label: 'Erretina itsua (aurreko 1/5)', sub: 'zelula ganglionarrik ez · ez funtzionala', kind: 'fate', at: at('gorputz-ziliarra', 6) },
  { id: 'ne-iris-m', structureId: 'begi-niniaren-muskuluak', group: 'neuro', parentId: 'ne-kopa', label: 'Begi niniaren muskuluak', sub: 'zabaltzailea + esfinterra · autonomoak', kind: 'fate', at: at('gorputz-ziliarra', 5) },
  { id: 'ne-nerbioa', structureId: 'axoiak', group: 'neuro', parentId: 'ne-pedikulu', label: 'Ikusmen nerbioa (II)', sub: 'zelula ganglionarren axoiak · II. bikote kraneala', kind: 'fate', at: at('ikusmen-nerbioa', 1) },

  // ── AZALEKO EKTODERMOA ──
  { id: 'ec-plakoda', group: 'ecto', label: 'Kristalinoaren plakoda', sub: 'xixkuen parean (ez begi plakoda)', kind: 'origin', at: at('ikusmen-ildoak', 2) },
  { id: 'ec-xixkua', structureId: 'kristalino-xixkua', match: ['kristalinoaren-barrunbea'], group: 'ecto', parentId: 'ec-plakoda', label: 'Kristalinoaren xixkua', sub: '5. astea · koparen barnean', kind: 'step', at: at('ikusmen-kopa', 1) },
  { id: 'ec-kristalinoa', structureId: 'kristalinoa', match: ['kristalino-zuntzak', 'zuntz-sekundarioak'], group: 'ecto', parentId: 'ec-xixkua', label: 'Kristalinoa (trinkoa)', sub: '7. astea hasierako zuntzak · sekundarioak bizitza osoan', kind: 'fate', at: at('kristalinoa', 3) },
  { id: 'ec-kornea', structureId: 'kornea', group: 'ecto', label: 'Kornearen azaleko epitelioa', sub: 'gardena · odoleztatu gabea', kind: 'fate', at: at('sarrera', 4) },
  { id: 'ec-betazalak', group: 'ecto', label: 'Betazalak', sub: 'larruazaleko 2 tolespen · 10. astean batuta · 26.ean irekita', kind: 'fate', at: at('betazalak', 0) },

  // ── GANDOR NEURALA ──
  { id: 'cr-root', group: 'crest', label: 'Gandor neuraleko zelulak', sub: 'begiaren inguruko mesenkima', kind: 'origin', at: at('sarrera', 4) },
  { id: 'cr-ubea', structureId: 'ubea', match: ['koroidea', 'gorputz-ziliarra', 'irisa', 'muskulu-ziliarra'], group: 'crest', parentId: 'cr-root', label: 'Ubea (koroidea, gorputz ziliarra, irisa)', sub: 'geruza baskularra · erretina odoleztatu', kind: 'fate', at: at('koroidea', 0) },
  { id: 'cr-esklero', structureId: 'esklerotika', group: 'crest', parentId: 'cr-root', label: 'Esklerotika', sub: 'kanpoko geruza gogorrena (exoeskeletoa)', kind: 'fate', at: at('esklerotika', 0) },
  { id: 'cr-kornea', structureId: 'kornea', group: 'crest', parentId: 'cr-root', label: 'Kornea (stroma)', sub: 'esklerotikaren aurreko atal gardena', kind: 'fate', at: at('esklerotika', 1) },

  // ── MESODERMO PARAXIALA / MESENKIMA ──
  { id: 'me-root', group: 'meso', label: 'Mesodermo paraxiala / mesenkima', sub: 'esklerotika, koroidea eta hodiak', kind: 'origin', at: at('sarrera', 4) },
  {
    id: 'me-hialoidea', structureId: 'arteria-hialoidea', match: ['hodi-hialoidea'], group: 'meso', parentId: 'me-root', label: 'Arteria hialoidea', sub: 'ildo koroidetik kristalinora', kind: 'step', at: at('ikusmen-kopa', 3),
    late: { at: at('arteria-hialoidea', 1), label: 'Hodi hialoidea', sub: 'arteria desagertu → marka gorputz beirakarean', gone: true },
  },
  { id: 'me-erdikoak', structureId: 'erretinaren-erdiko-arteria', match: ['erretinaren-erdiko-zaina'], group: 'meso', parentId: 'me-root', label: 'Erretinaren erdiko arteria eta zaina', sub: 'nerbioaren barnetik, erretinaren gainetik', kind: 'fate', at: at('arteria-hialoidea', 2) },
  { id: 'me-ganbara', structureId: 'aurreko-ganbara', match: ['begi-niniaren-mintza'], group: 'meso', parentId: 'me-root', label: 'Aurreko ganbara', sub: 'mesenkimaren bakuolizazioa (apoptosia)', kind: 'fate', at: at('kornea', 0) },
  { id: 'me-kanpomusk', group: 'meso', parentId: 'me-root', label: 'Begiaren kanpoko muskuluak', sub: 'borondatezkoak · esklerotikan txertatuak', kind: 'fate', at: at('gorputz-ziliarra', 5) },
];

export const RECAPS_24: SchemeRecap[] = [
  {
    id: 'r-2',
    number: '1–2.1',
    title: 'Ikusmen ildoak, ikusmen kopa eta kristalinoa',
    stages: ['sarrera', 'ikusmen-ildoak', 'ikusmen-kopa', 'kristalinoa'],
    groups: ['neuro', 'ecto', 'meso'],
    pick: {
      neuro: ['ne-ildoak', 'ne-xixkua', 'ne-kopa', 'ne-pedikulu'],
      ecto: ['ec-plakoda', 'ec-xixkua', 'ec-kristalinoa'],
      meso: ['me-hialoidea'],
    },
    keys: [
      '22. eguna: prosentzefalotik (neuroektodermoa) ikusmen ildoak → xixkuak → ikusmen kopa + pedikulua.',
      'Azaleko ektodermoan kristalinoaren plakoda (EZ begi plakoda) → 5. astean kristalino-xixkua → 7. astean zuntzez betea (trinkoa); zuntz sekundarioak opako → kataratak.',
      'Ildo koroidea (kopa + pedikulua, behean): bertatik arteria hialoidea kristalinora; 7. astean ixten da.',
    ],
  },
  {
    id: 'r-31',
    number: '3.1',
    title: 'Erretina, konoak eta bastoiak',
    stages: ['erretina', 'konoak-bastoiak'],
    groups: ['neuro'],
    pick: {
      neuro: ['ne-kopa', 'ne-pigmentu', 'ne-erretina', 'ne-foto', 'ne-bipolar', 'ne-ganglio'],
    },
    keys: [
      'Koparen kanpoko geruza → pigmentu geruza; barneko geruza → erretina (5. astean neuroblastoak, 9. astean fusioa, 3. hilabetean eratuta).',
      '6. hilabetea, kanpoko neuroblasto geruzatik: bastoiak (zuri-beltz, gauez) eta konoak (koloreak, egunez, 3 familia; kaltea → daltonismoa, Ishihara).',
      'Barneko neuroblasto geruzatik zelula ganglionarrak (ez dira erregeneratzen) → nerbio zuntzen geruza → II. nerbioa; bidea: foto-hartzaileak → bipolarrak → ganglionarrak.',
    ],
  },
  {
    id: 'r-32',
    number: '3.2',
    title: 'Ubea: koroidea, irisa eta gorputz ziliarra',
    stages: ['koroidea', 'irisa', 'gorputz-ziliarra'],
    groups: ['crest', 'neuro', 'meso'],
    pick: {
      crest: ['cr-root', 'cr-ubea'],
      neuro: ['ne-itsua', 'ne-iris-m'],
      meso: ['me-kanpomusk'],
    },
    keys: [
      'Ubea (tarteko geruza baskularra): atzeko 7/8 koroidea (erretina odoleztatu) + gorputz ziliarra + irisa.',
      'Irisa (koparen muturretan): erdian begi ninia; muskulu zabaltzailea eta esfinterra autonomoak (neuroektodermotik).',
      'Gorputz ziliarrak humore urtsua ekoizten du; muskulu ziliarrak (begetatiboa) euspen lotailuaren bidez kristalinoaren kurbadura aldatzen du. Erretina itsua = aurreko 1/5 (ganglionarrik ez).',
    ],
  },
  {
    id: 'r-33',
    number: '3.3',
    title: 'Esklerotika, kornea eta arteria hialoidea',
    stages: ['esklerotika', 'arteria-hialoidea', 'kornea'],
    groups: ['crest', 'ecto', 'meso'],
    pick: {
      crest: ['cr-esklero', 'cr-kornea'],
      ecto: ['ec-kornea'],
      meso: ['me-hialoidea', 'me-erdikoak', 'me-ganbara'],
    },
    keys: [
      'Esklerotika = kanpoko geruza gogorrena (exoeskeletoa); aurreko atal gardena = kornea (odoleztatu gabea → transplanteetan errefusik ez).',
      'Arteria hialoidea desagertu → hodi hialoidea gorputz beirakarean; humore beirakarak erretina koroidearen kontra mantentzen du (askatzean → desprendimendua).',
      'Kristalinoaren aurreko mesenkima bakuolizatu (apoptosia) → aurreko ganbara; begi niniaren mintza endekatu → argiaren bidea libre.',
    ],
  },
  {
    id: 'r-46',
    number: '4–6',
    title: 'Ganbarak, betazalak eta ikusmen nerbioa (II)',
    stages: ['ganbarak', 'betazalak', 'ikusmen-nerbioa'],
    groups: ['ecto', 'neuro', 'meso'],
    pick: {
      ecto: ['ec-betazalak'],
      neuro: ['ne-pedikulu', 'ne-nerbioa'],
      meso: ['me-ganbara', 'me-erdikoak'],
    },
    keys: [
      'Humore urtsua: gorputz ziliarra → atzeko ganbara → begi ninia → aurreko ganbara → Schlemm hodia (zain sistema). Oreka haustean → glaukoma (presioa ↑ → zelula ganglionarrak hil).',
      'Betazalak (larruazaleko 2 tolespen): 10. astean batuta, 26. astean berriro irekita; pigmentu epitelioak gehiegizko argia hartzen du (albinoak).',
      'Ikusmen nerbioa (II): pedikulua zelula ganglionarren axoiez bete → geruzak fusionatu; arteria hialoidearen tokian erretinaren erdiko arteria eta zaina.',
    ],
  },
];
