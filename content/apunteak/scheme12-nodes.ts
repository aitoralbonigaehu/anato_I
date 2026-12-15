import type { SchemeGroup, SchemeNode, SchemeRecap } from '@/content/sim-scheme';

/**
 * Topic 12 (circulatory system III: arterial system) lineage scheme.
 * Colours match week12-structures.ts: aortic sac gold/ivory, 1st–2nd arches indigo/sky,
 * 3rd arch orange, 4th arch magenta, 6th arch blue, dorsal aortas red,
 * intersegmental arteries teal, vagus nerve yellow, limb axial arteries cyan.
 */
const at = (stage: string, beat: number) => ({ stage, beat });

export const GROUPS_12: SchemeGroup[] = [
  { id: 'zaku', title: 'Aorta zakua eta enborra', short: 'Aorta zakua', color: '#b5923c', originNote: 'Enbor arteriosoaren urrutiko atala', at: at('sarrera', 1) },
  { id: 'lehen', title: 'I., II. eta V. arkuak', short: 'I–II–V arkuak', color: '#6366f1', originNote: 'Endekatzen diren arkuak', at: at('eguna-27', 1) },
  { id: 'karot', title: 'III. arku aortikoak', short: 'III. arkua', color: '#ea7b1a', originNote: 'Bi aldeetan berdin · karotidak', at: at('eguna-27', 3) },
  { id: 'mako', title: 'IV. arku aortikoak', short: 'IV. arkua', color: '#d63384', originNote: 'Asimetrikoa: makoa vs esk. subklabioa', at: at('eguna-27', 3) },
  { id: 'birik', title: 'VI. arku aortikoak', short: 'VI. arkua', color: '#2563eb', originNote: 'Birika arteriak + hodi arteriosoa', at: at('eguna-27', 5) },
  { id: 'dort', title: 'Aorta dortsalak', short: 'Aorta dortsala', color: '#dc2626', originNote: 'T4tik behera fusionatuta → beheranzko aorta', at: at('arku-sistema', 1) },
  { id: 'seg', title: 'Segmentu arteko arteriak', short: 'Segmentu art.', color: '#0d9488', originNote: 'Somiten artean · 7. lepokoa → subklabioak', at: at('laugarren-arkua', 2) },
  { id: 'nerb', title: 'Nerbio bagoa (X)', short: 'Nerbio bagoa', color: '#ca8a04', originNote: 'IV. eta VI. arkuetako muskulu laringeoak', at: at('nerbio-atzerakariak', 0) },
  { id: 'ard', title: 'Gorputz adarretako ardatz arteriak', short: 'Ardatz art.', color: '#0891b2', originNote: 'Mesodermotik · besoan eta hankan', at: at('gorputz-adarrak', 0) },
];

export const NODES_12: SchemeNode[] = [
  // ── AORTA ZAKUA ──
  {
    id: 'zk-enbor', group: 'zaku', label: 'Aorta zakua', sub: 'enbor arteriosoaren urrutia', kind: 'origin',
    structureId: 'aorta-zakua', match: ['enbor-arteriosoa', 'aorta-arkuak'], at: at('sarrera', 1),
  },
  {
    id: 'zk-goranzko', group: 'zaku', parentId: 'zk-enbor', label: 'Goranzko aorta', sub: 'enbor arteriosotik + aorta zakutik', kind: 'fate',
    structureId: 'goranzko-aorta', at: at('eguna-29', 2),
  },
  {
    id: 'zk-makoa', group: 'zaku', parentId: 'zk-enbor', label: 'Aorta makoaren hasiera', sub: 'ezkerreko luzapena (lodiagoa)', kind: 'fate', side: 'ezk',
    structureId: 'aortaren-makoa', at: at('eguna-29', 4),
  },
  {
    id: 'zk-brakio', group: 'zaku', parentId: 'zk-enbor', label: 'Arteria brakiozefalikoa', sub: 'eskuineko luzapena (estuagoa) · BAKARRA', kind: 'fate', side: 'esk',
    structureId: 'enbor-brakiozefalikoa', at: at('eguna-29', 5),
  },

  // ── I., II. ETA V. ARKUAK ──
  {
    id: 'a1-arkua', group: 'lehen', label: 'I. aorta arkua', sub: 'ia osoa desagertzen', kind: 'gone',
    structureId: 'lehen-aorta-arkua', at: at('eguna-27', 1),
  },
  {
    id: 'a1-max', group: 'lehen', parentId: 'a1-arkua', label: 'Arteria maxilarrak', sub: 'I. arkuaren hondarretik', kind: 'fate',
    structureId: 'arteria-maxilarra', at: at('eguna-27', 1),
  },
  {
    id: 'a2-arkua', group: 'lehen', label: 'II. aorta arkua', sub: 'ia osoa desagertzen', kind: 'gone',
    structureId: 'bigarren-aorta-arkua', at: at('eguna-27', 2),
  },
  {
    id: 'a2-hio', group: 'lehen', parentId: 'a2-arkua', label: 'Hioide azpiko eta ointokiko a.', sub: 'II. arkuaren hondarretik', kind: 'fate',
    structureId: 'hioide-arteria', match: ['ointokiko-arteria'], at: at('eguna-27', 2),
  },
  {
    id: 'a5-arkua', group: 'lehen', label: 'V. aorta arkua', sub: 'guztiz desagertzen · ezer ez', kind: 'gone',
    structureId: 'bostgarren-aorta-arkua', at: at('eguna-27', 4),
  },

  // ── III. ARKUAK ──
  {
    id: 'a3-arkua', group: 'karot', label: 'III. aorta arkuak', sub: 'eskuin eta ezker berdin', kind: 'origin',
    structureId: 'hirugarren-aorta-arkua', at: at('eguna-27', 3),
  },
  {
    id: 'a3-kom', group: 'karot', parentId: 'a3-arkua', label: 'Karotida komunak', sub: 'bihotza jaistean luzatzen', kind: 'fate',
    structureId: 'karotida-komuna', at: at('hirugarren-arkua', 3),
  },
  {
    id: 'a3-barn', group: 'karot', parentId: 'a3-kom', label: 'Barneko karotidak', sub: 'hurbila III.etik · urrutia aorta dortsaletik', kind: 'fate',
    structureId: 'barneko-karotida', at: at('hirugarren-arkua', 3),
  },
  {
    id: 'a3-kanp', group: 'karot', parentId: 'a3-kom', label: 'Kanpoko karotidak', sub: 'karotida komunaren kimuak', kind: 'fate',
    structureId: 'kanpoko-karotida', at: at('hirugarren-arkua', 5),
  },

  // ── IV. ARKUAK ──
  {
    id: 'a4-arkua', group: 'mako', label: 'IV. aorta arkuak', sub: 'ezker eta eskuin desberdin', kind: 'origin',
    structureId: 'laugarren-aorta-arkua', at: at('eguna-27', 3),
  },
  {
    id: 'a4-mako', group: 'mako', parentId: 'a4-arkua', label: 'Aorta makoaren urrutiko atala', sub: 'ezk. karotida eta ezk. subklabioaren artean', kind: 'fate', side: 'ezk',
    structureId: 'makoaren-urrutiko-atala', at: at('laugarren-arkua', 1),
  },
  {
    id: 'a4-esksub', group: 'mako', parentId: 'a4-arkua', label: 'Esk. subklabioaren hasiera', sub: 'hurbila IV.etik · erdia a. dorts. · urrutia 7.etik', kind: 'fate', side: 'esk',
    structureId: 'eskuineko-subklabioa', at: at('laugarren-arkua', 3),
  },

  // ── VI. ARKUAK ──
  {
    id: 'a6-arkua', group: 'birik', label: 'VI. aorta arkuak', sub: 'hasierako birika arteriak', kind: 'origin',
    structureId: 'seigarren-aorta-arkua', match: ['hasierako-birika-arteriak', 'birika-arteria'], at: at('eguna-27', 5),
  },
  {
    id: 'a6-ezkbir', group: 'birik', parentId: 'a6-arkua', label: 'Ezkerreko birika arteria', sub: 'ezk. VI.aren hurbileko atala', kind: 'fate', side: 'ezk',
    structureId: 'ezkerreko-birika-arteria', at: at('seigarren-arkua', 1),
  },
  {
    id: 'a6-hodi', group: 'birik', parentId: 'a6-arkua', label: 'Hodi arteriosoa', sub: 'ezk. VI.aren urrutiko atala', kind: 'shunt', side: 'ezk',
    structureId: 'hodi-arteriosoa', match: ['lotailu-arteriosoa'], at: at('seigarren-arkua', 2),
    late: { at: at('nerbio-atzerakariak', 6), label: 'Lotailu arteriosoa', sub: 'jaio ondoren itxita', gone: true },
  },
  {
    id: 'a6-eskbir', group: 'birik', parentId: 'a6-arkua', label: 'Eskuineko birika arteria', sub: 'esk. VI. hurbila (urrutia desagertu)', kind: 'fate', side: 'esk',
    structureId: 'eskuineko-birika-arteria', at: at('seigarren-arkua', 3),
  },

  // ── AORTA DORTSALAK ──
  {
    id: 'dr-aortak', group: 'dort', label: 'Aorta dortsalak', sub: 'T4tik behera fusionatuta', kind: 'origin',
    structureId: 'aorta-dortsalak', at: at('arku-sistema', 1),
  },
  {
    id: 'dr-karot', group: 'dort', parentId: 'dr-aortak', label: 'Hodi karotideoak', sub: 'III. eta IV. arkuen artean · desagertzen', kind: 'gone',
    structureId: 'hodi-karotideoa', at: at('beste-aldaketak', 1),
  },
  {
    id: 'dr-beher', group: 'dort', parentId: 'dr-aortak', label: 'Beheranzko aorta', sub: 'ezk. aorta dortsala + fusionatua', kind: 'step',
    structureId: 'beheranzko-aorta', match: ['aorta'], at: at('beste-aldaketak', 2),
  },
  {
    id: 'dr-aurre', group: 'dort', parentId: 'dr-beher', label: 'Aurreko errai adarrak', sub: '5 hestegorri · zeliakoa, GAM, BAM', kind: 'fate',
    structureId: 'aurreko-errai-adarrak', match: ['hestegorriko-arteriak', 'enbor-zeliakoa', 'goiko-arteria-mesenterikoa', 'beheko-arteria-mesenterikoa', 'bitelo-arteriak'], at: at('adar-bentralak', 3),
  },
  {
    id: 'dr-alboko', group: 'dort', parentId: 'dr-beher', label: 'Alboko errai adarrak', sub: 'adrenalak, giltzurrunekoak, gonadalak', kind: 'fate',
    structureId: 'alboko-errai-adarrak', match: ['giltzurrun-gaineko-arteriak', 'giltzurrun-arteriak', 'arteria-gonadalak'], at: at('alboko-adarrak', 0),
  },
  {
    id: 'dr-zilbor', group: 'dort', parentId: 'dr-beher', label: 'Zilborreko arteriak', sub: 'barneko iliakora · jaioan itxi', kind: 'shunt',
    structureId: 'zilbor-arteriak', match: ['goiko-gernu-maskuri-arteria', 'erdialdeko-zilbor-lotailua'], at: at('zilbor-iliakoak', 0),
    late: { at: at('zilbor-iliakoak', 4), label: 'Erdialdeko zilbor lotailuak', sub: 'hurbila: goiko gernu maskuri a.', gone: true },
  },

  // ── SEGMENTU ARTEKO ARTERIAK ──
  {
    id: 'sg-7', group: 'seg', label: '7. segmentu arteko arteriak', sub: 'lepoko 7. mailan', kind: 'origin',
    structureId: 'zazpigarren-segmentu-arteko-arteria', match: ['segmentu-arteko-arteriak'], at: at('laugarren-arkua', 2),
  },
  {
    id: 'sg-ezksub', group: 'seg', parentId: 'sg-7', label: 'Ezkerreko arteria subklabioa', sub: 'ezk. 7.etik → aortaren makora igotzen', kind: 'fate', side: 'ezk',
    structureId: 'ezkerreko-subklabioa', at: at('laugarren-arkua', 2),
  },
  {
    id: 'sg-orno', group: 'seg', parentId: 'sg-7', label: 'Orno arteriak (anastomosiak)', sub: 'lepoko luzetarako anastomosiak', kind: 'fate',
    structureId: 'orno-arteria', match: ['luzetarako-anastomosiak'], at: at('alboko-adarrak', 4),
  },
  {
    id: 'sg-gorputz', group: 'seg', label: 'Torax, gerri eta sakrokoak', sub: 'saihets artekoak · lunbarrak · sakroak', kind: 'origin',
    structureId: 'saihets-arteko-arteriak', match: ['arteria-lunbarrak', 'alboko-arteria-sakroak'], at: at('alboko-adarrak', 5),
  },
  {
    id: 'sg-iliako', group: 'seg', label: 'Arteria iliako primitiboak', sub: 'gerriko V. segmentu arteko arteriatik', kind: 'origin',
    structureId: 'arteria-iliako-primitiboak', at: at('zilbor-iliakoak', 1),
  },
  {
    id: 'sg-kanp', group: 'seg', parentId: 'sg-iliako', label: 'Kanpoko iliakoa → femorala', sub: 'iztai lotailu azpitik · hanka gehiena', kind: 'fate',
    structureId: 'kanpoko-arteria-iliakoa', match: ['arteria-femorala'], at: at('zilbor-iliakoak', 2),
  },
  {
    id: 'sg-barn', group: 'seg', parentId: 'sg-iliako', label: 'Barneko arteria iliakoa', sub: 'pelbisa + ipurmasailak · zilborrekoarekin', kind: 'fate',
    structureId: 'barneko-arteria-iliakoa', at: at('zilbor-iliakoak', 3),
  },

  // ── NERBIO BAGOA ──
  {
    id: 'nb-bagoa', group: 'nerb', label: 'Nerbio bagoa (X)', sub: 'goiko nerbio laringeoa + atzerakaria', kind: 'origin',
    structureId: 'nerbio-bagoa', match: ['goiko-nerbio-laringeoa', 'nerbio-laringeo-atzerakaria'], at: at('nerbio-atzerakariak', 0),
  },
  {
    id: 'nb-ezk', group: 'nerb', parentId: 'nb-bagoa', label: 'Ezk. nerbio atzerakaria', sub: 'hodi / lotailu arteriosoa inguratzen', kind: 'fate', side: 'ezk',
    structureId: 'ezkerreko-nerbio-atzerakaria', at: at('nerbio-atzerakariak', 3),
  },
  {
    id: 'nb-esk', group: 'nerb', parentId: 'nb-bagoa', label: 'Esk. nerbio atzerakaria', sub: 'esk. subklabioa (IV. arkua) inguratzen', kind: 'fate', side: 'esk',
    structureId: 'eskuineko-nerbio-atzerakaria', at: at('nerbio-atzerakariak', 4),
  },

  // ── ARDATZ ARTERIAK ──
  {
    id: 'ar-ardatz', group: 'ard', label: 'Hasierako ardatz arteriak', sub: 'gorputz adarren mesodermotik', kind: 'origin',
    structureId: 'ardatz-arteria', at: at('gorputz-adarrak', 0),
  },
  {
    id: 'ar-goi', group: 'ard', parentId: 'ar-ardatz', label: 'Goiko gorputz adarra', sub: 'brakiala, hezur artekoa, kubitala, erradiala', kind: 'fate',
    structureId: 'arteria-brakiala', match: ['hezur-arteko-arteria', 'eskuaurreko-arku-sakona', 'arteria-kubitala', 'arteria-erradiala'], at: at('gorputz-adarrak', 2),
  },
  {
    id: 'ar-behe', group: 'ard', parentId: 'ar-ardatz', label: 'Beheko gorputz adarra', sub: 'ziatikoa, popliteoa, peroneoa (gehiena femoraletik)', kind: 'fate',
    structureId: 'arteria-ziatikoa', match: ['arteria-popliteoa', 'arteria-peroneoa'], at: at('gorputz-adarrak', 6),
  },
];

export const RECAPS_12: SchemeRecap[] = [
  {
    id: 'r-1',
    number: '1–2.2',
    title: 'Arku sistemaren eraketa: 27. eta 29. egunak',
    stages: ['sarrera', 'arku-sistema', 'eguna-27', 'eguna-29'],
    groups: ['zaku', 'lehen', 'dort'],
    pick: {
      zaku: ['zk-goranzko', 'zk-makoa', 'zk-brakio'],
      lehen: ['a1-max', 'a2-hio', 'a5-arkua'],
      dort: ['dr-aortak'],
    },
    keys: [
      '6 aorta arku bikote kronologikoki, aorta zakuaren eta bi aorta dortsalen artean; aorta dortsalak T4tik behera fusionatzen dira',
      '27.–29. egunetan: I. (maxilarrak) eta II. (hioide azpikoa, ointokikoa) desagertzen; III., IV. handitu; V. desagertu; VI. birika enborrarekin',
      'Aorta zakuaren luzapen asimetrikoak: ezkerrekoa (lodiagoa) → aorta makoaren hasiera; eskuinekoa (estuagoa) → arteria brakiozefalikoa',
    ],
  },
  {
    id: 'r-2',
    number: '2.3–2.4',
    title: 'Arkuen eratorriak, nerbio atzerakariak eta aorta heldua',
    stages: ['hirugarren-arkua', 'laugarren-arkua', 'seigarren-arkua', 'beste-aldaketak', 'nerbio-atzerakariak', 'aorta-heldua'],
    groups: ['karot', 'mako', 'birik', 'nerb'],
    pick: {
      karot: ['a3-barn', 'a3-kanp'],
      mako: ['a4-mako', 'a4-esksub'],
      birik: ['a6-ezkbir', 'a6-hodi', 'a6-eskbir'],
      nerb: ['nb-ezk', 'nb-esk'],
    },
    keys: [
      'III. arkuak → karotida komunak + barneko karotiden hurbila (urrutia aorta dortsaletik; kanpokoa kimu gisa); hodi karotideoak desagertu',
      'IV. arkuak: ezkerrekoa → makoaren urrutia; eskuinekoa → esk. subklabioaren hasiera (+ esk. aorta dortsala + esk. 7. seg.). Ezk. subklabioa = ezk. 7. seg.',
      'VI. arkuak → birika arteriak + (ezk. urrutia) hodi → lotailu arteriosoa. Nerbio atzerakariak: ezk. lotailu arteriosoa, esk. esk. subklabioa inguratzen',
    ],
  },
  {
    id: 'r-3',
    number: '2.5–2.7',
    title: 'Beheranzko aortaren adarrak, zilborrekoak eta gorputz-adarrak',
    stages: ['adar-bentralak', 'alboko-adarrak', 'zilbor-iliakoak', 'gorputz-adarrak'],
    groups: ['dort', 'seg', 'ard'],
    pick: {
      dort: ['dr-aurre', 'dr-alboko', 'dr-zilbor'],
      seg: ['sg-orno', 'sg-gorputz', 'sg-kanp', 'sg-barn'],
      ard: ['ar-goi', 'ar-behe'],
    },
    keys: [
      'Aurreko errai adarrak (biteloetatik): 5 hestegorri + enbor zeliakoa, GAM, BAM. Albokoak: adrenalak, giltzurrunekoak, gonadalak (eta beheko diafragmakoak)',
      'Segmentu artekoak: lepoan anastomosiak (orno a., 7. subklabioak), saihets artekoak, lunbarrak, sakroak; gerriko V.etik iliako primitiboak',
      'Zilborrekoak: barneko iliakora → jaioan erdialdeko zilbor lotailuak + goiko gernu maskuri a. Besokoak ardatz arteriatik; hankako gehienak femoraletik',
    ],
  },
];
