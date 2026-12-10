import type { SchemeGroup, SchemeNode, SchemeRecap } from '@/content/sim-scheme';

/**
 * Topic 7 (body cavities) lineage scheme: the one intraembryonic coelom split by the septum transversum,
 * the pleuropericardial and the pleuroperitoneal membranes; the two layers of the lateral mesoderm that
 * line every cavity; the four parts of the diaphragm. Colours follow week7-structures.ts, made strong.
 */
const at = (stage: string, beat: number) => ({ stage, beat });

export const GROUPS_7: SchemeGroup[] = [
  { id: 'zel', title: 'Enbrioi barruko zeloma eta barrunbeak', short: 'Zeloma', color: '#e0507a', originNote: 'Alboko mesodermoaren bi orrien artean', at: at('zeloma', 1) },
  { id: 'orri', title: 'Alboko mesodermoaren orriak', short: 'Orriak', color: '#b4532a', originNote: 'Paretako orria · errai orria', at: at('zeloma', 1) },
  { id: 'sept', title: 'Septum transversuma', short: 'Septuma', color: '#ea7b1a', originNote: 'Bihotz hodiaren inguruko errai orritik · C3–C5', at: at('septum-transversum', 1) },
  { id: 'mintz', title: 'Mintzak', short: 'Mintzak', color: '#a21caf', originNote: 'Gorputz paretatik', at: at('pleura-perikardioa', 3) },
  { id: 'heste', title: 'Hestea eta eratorriak', short: 'Hestea', color: '#c99a06', originNote: 'Endodermoa', at: at('peritoneo-barrunbea', 0) },
  { id: 'hodi', title: 'Peritoneo kanpokoak eta diafragma zeharkatzen dutenak', short: 'Kanpokoak', color: '#dc2626', originNote: 'Peritoneo barrunbearen atzean', at: at('peritoneo-barrunbea', 4) },
  { id: 'nerb', title: 'Nerbio frenikoa', short: 'N. frenikoa', color: '#ca8a04', originNote: 'C3, C4, C5 nerbio espinalak', at: at('diafragma-eraketa', 2) },
  { id: 'diaf', title: 'Diafragmaren osagaiak eta atalak', short: 'Diafragma', color: '#be123c', originNote: 'Lau osagai → zentroa + atal muskularrak', at: at('septum-transversum', 3) },
];

export const NODES_7: SchemeNode[] = [
  // ── ZELOMA ETA BARRUNBEAK ──
  { id: 'zl-zeloma', group: 'zel', label: 'Enbrioi barruko zeloma', sub: 'barrunbe bakarra', kind: 'origin', at: at('zeloma', 1), match: ['hasierako-perikardio-barrunbea'] },
  { id: 'zl-perik', group: 'zel', parentId: 'zl-zeloma', label: 'Hasierako perikardio barrunbea', sub: 'septumaren gainean', kind: 'step', structureId: 'hasierako-perikardio-barrunbea', at: at('septum-transversum', 2) },
  { id: 'zl-perit', group: 'zel', parentId: 'zl-zeloma', label: 'Peritoneo barrunbea', sub: 'septumaren azpian', kind: 'fate', at: at('septum-transversum', 2) },
  {
    id: 'zl-erret', group: 'zel', parentId: 'zl-zeloma', label: 'Erreten perikardioperitonealak', sub: 'atze-alboan · behin-behinekoak', kind: 'gone',
    structureId: 'erreten-perikardioperitonealak', at: at('septum-transversum', 4),
    late: { at: at('diafragma-eraketa', 5), label: 'Erretenak itxita (7. astea)', gone: true },
  },
  { id: 'zl-pleura', group: 'zel', parentId: 'zl-perik', label: 'Bi pleura barrunbe', sub: 'atze-alboan · birikak', kind: 'fate', at: at('pleura-perikardioa', 2), match: ['birikak'] },
  { id: 'zl-perikB', group: 'zel', parentId: 'zl-perik', label: 'Behin-betiko perikardio barrunbea', sub: 'aurre-erdian · bihotza', kind: 'fate', at: at('pleura-perikardioa', 4), match: ['bihotza'] },
  { id: 'zl-mediast', group: 'zel', parentId: 'zl-perik', label: 'Mediastinoa', sub: 'bi pleura barrunbeen artean', kind: 'fate', structureId: 'mediastinoa', at: at('pleura-perikardioa', 9) },

  // ── ALBOKO MESODERMOAREN ORRIAK ──
  { id: 'or-alboko', group: 'orri', label: 'Alboko mesodermoa', sub: 'paraxiala · bitartekoa · albokoa', kind: 'origin', at: at('zeloma', 1) },
  { id: 'or-pareta', group: 'orri', parentId: 'or-alboko', label: 'Paretako orria', kind: 'step', structureId: 'gorputz-paretako-mesodermoa', at: at('zeloma', 1) },
  { id: 'or-errai', group: 'orri', parentId: 'or-alboko', label: 'Errai orria', kind: 'step', at: at('zeloma', 1) },
  { id: 'or-mesent', group: 'orri', parentId: 'or-errai', label: 'Mesenterio dortsala', sub: 'bi orri · hestea zintzilik', kind: 'fate', at: at('peritoneo-barrunbea', 1) },
  { id: 'or-perit-p', group: 'orri', parentId: 'or-pareta', label: 'Paretako peritoneoa', kind: 'fate', structureId: 'paretako-peritoneoa', at: at('peritoneo-barrunbea', 2) },
  { id: 'or-perit-e', group: 'orri', parentId: 'or-errai', label: 'Errai peritoneoa', kind: 'fate', structureId: 'errai-peritoneoa', at: at('peritoneo-barrunbea', 2) },
  { id: 'or-pleura-p', group: 'orri', parentId: 'or-pareta', label: 'Paretako pleura', kind: 'fate', structureId: 'paretako-pleura', at: at('pleura-perikardioa', 6) },
  { id: 'or-pleura-e', group: 'orri', parentId: 'or-errai', label: 'Errai pleura', sub: 'birikaren gainean', kind: 'fate', structureId: 'errai-pleura', at: at('pleura-perikardioa', 6) },
  { id: 'or-perik-p', group: 'orri', parentId: 'or-pareta', label: 'Paretako perikardioa', kind: 'fate', structureId: 'paretako-perikardioa', at: at('pleura-perikardioa', 7) },
  { id: 'or-perik-e', group: 'orri', parentId: 'or-errai', label: 'Errai perikardioa', sub: 'bihotzaren gainean', kind: 'fate', structureId: 'errai-perikardioa', at: at('pleura-perikardioa', 7) },

  // ── SEPTUM TRANSVERSUMA ──
  { id: 'st-septum', group: 'sept', label: 'Septum transversuma', sub: '4. astea · C3–C5 lepo mailan', kind: 'origin', structureId: 'septum-transversum', at: at('septum-transversum', 1) },
  { id: 'st-mio', group: 'sept', parentId: 'st-septum', label: 'Mioblastoak → miozitoak', sub: 'mesenkiman', kind: 'step', structureId: 'mioblastoak', match: ['miozitoak'], at: at('diafragma-eraketa', 1) },
  { id: 'st-zentro', group: 'sept', parentId: 'st-septum', label: 'Zentro tendinosoa', sub: 'zentro frenikoa · 3 hosto', kind: 'fate', structureId: 'zentro-tendinosoa', at: at('diafragma-eraketa', 7) },

  // ── MINTZAK ──
  { id: 'mz-pperik', group: 'mintz', label: 'Mintz pleuroperikardikoak', sub: '4. ast. · 5. astean fusioa', kind: 'origin', structureId: 'mintz-pleuroperikardikoak', at: at('pleura-perikardioa', 3) },
  { id: 'mz-pperit', group: 'mintz', label: 'Mintz pleuroperitonealak', sub: '5. ast. · 7. astean fusioa', kind: 'origin', structureId: 'mintz-pleuroperitonealak', at: at('diafragma-eraketa', 5) },

  // ── HESTEA ETA ERATORRIAK ──
  { id: 'hs-heste', group: 'heste', label: 'Hestea', sub: 'zefalikotik kaudalera', kind: 'origin', at: at('peritoneo-barrunbea', 0) },
  { id: 'hs-barru', group: 'heste', parentId: 'hs-heste', label: 'Peritoneo barruko egiturak', sub: 'errai peritoneoz inguratuak', kind: 'fate', structureId: 'peritoneo-barruko-egiturak', at: at('peritoneo-barrunbea', 3) },
  { id: 'hs-atzeko', group: 'heste', parentId: 'hs-barru', label: 'Peritoneo atzeko egiturak', sub: 'mesenterioa paretarekin fusionatuta', kind: 'fate', structureId: 'peritoneo-atzeko-egiturak', match: ['goranzko-kolona', 'beheranzko-kolona'], at: at('peritoneo-barrunbea', 5) },
  { id: 'hs-birika', group: 'heste', parentId: 'hs-heste', label: 'Birika hastapenak', sub: 'aurreko hestearen aurreko paretatik', kind: 'fate', structureId: 'birika-hastapenak', match: ['hodi-laringotrakeala', 'birikak'], at: at('pleura-perikardioa', 0) },
  { id: 'hs-hgorri', group: 'heste', parentId: 'hs-heste', label: 'Hestegorria', sub: 'hestegorriaren hiatoa', kind: 'fate', structureId: 'hestegorria', match: ['hestegorriaren-hiatoa'], at: at('diafragma-heldua', 3) },

  // ── PERITONEO KANPOKOAK / DIAFRAGMA ZEHARKATZEN ──
  { id: 'hd-giltz', group: 'hodi', label: 'Giltzurrunak', sub: 'bitarteko mesodermotik', kind: 'origin', structureId: 'peritoneo-kanpoko-egiturak', at: at('peritoneo-barrunbea', 4) },
  { id: 'hd-aorta', group: 'hodi', label: 'Aorta', sub: 'aortaren hiatoa · T12', kind: 'origin', structureId: 'aorta', match: ['aortaren-hiatoa'], at: at('peritoneo-barrunbea', 4) },
  { id: 'hd-kaba', group: 'hodi', label: 'Beheko kaba zaina', sub: 'zentro tendinosoan', kind: 'origin', structureId: 'beheko-kaba-zaina', match: ['beheko-kabaren-zuloa'], at: at('peritoneo-barrunbea', 4) },

  // ── NERBIO FRENIKOA ──
  { id: 'nb-c35', group: 'nerb', label: 'C3, C4, C5 nerbio espinalak', sub: 'aurreko adarrak (errakideoak)', kind: 'origin', structureId: 'lepoko-nerbio-espinalak', at: at('diafragma-eraketa', 2) },
  { id: 'nb-fren', group: 'nerb', parentId: 'nb-c35', label: 'Nerbio frenikoa', sub: 'luzatzen da septuma jaistean', kind: 'fate', structureId: 'nerbio-frenikoa', at: at('diafragma-eraketa', 2) },

  // ── DIAFRAGMA ──
  { id: 'df-mesenk', group: 'diaf', label: 'Hestegorri inguruko mesenkima', sub: 'aurreko hestearen ingurukoa', kind: 'origin', structureId: 'hestegorri-inguruko-mesenkima', at: at('septum-transversum', 3) },
  { id: 'df-gerri', group: 'diaf', parentId: 'df-mesenk', label: 'Gerriko atala', sub: 'atal lunbarra', kind: 'fate', structureId: 'gerriko-atala', at: at('diafragma-eraketa', 6) },
  { id: 'df-zutabe', group: 'diaf', parentId: 'df-gerri', label: 'Bi zutabe', sub: 'esk. L1–L3 (luzeagoa) · ezk. L1–L2', kind: 'fate', structureId: 'diafragmaren-zutabeak', match: ['erdiko-lotailu-arkutua'], at: at('diafragma-heldua', 2) },
  { id: 'df-paraxial', group: 'diaf', label: 'Mesodermo paraxiala', sub: 'toraxeko beheko sei somitak', kind: 'origin', at: at('diafragma-eraketa', 6) },
  { id: 'df-perif', group: 'diaf', parentId: 'df-paraxial', label: 'Alde periferikoa', sub: 'eraztun formakoa', kind: 'fate', structureId: 'diafragmaren-alde-periferikoa', at: at('diafragma-eraketa', 6) },
  { id: 'df-bular', group: 'diaf', label: 'Bularrezur atala', sub: 'bularrezurraren atzeko aurpegian', kind: 'fate', structureId: 'bularrezur-atala', at: at('diafragma-heldua', 1) },
  { id: 'df-saihets', group: 'diaf', label: 'Saihets-hezur atala', sub: '7–12 saihets-hezurretan', kind: 'fate', structureId: 'saihets-hezur-atala', at: at('diafragma-heldua', 1) },
];

export const RECAPS_7: SchemeRecap[] = [
  {
    id: 'r-1',
    number: '1–2.1',
    title: 'Zeloma, septum transversuma eta peritoneo barrunbea',
    stages: ['zeloma', 'septum-transversum', 'peritoneo-barrunbea'],
    groups: ['zel', 'orri', 'heste'],
    pick: {
      zel: ['zl-perik', 'zl-perit', 'zl-erret'],
      orri: ['or-mesent', 'or-perit-p', 'or-perit-e'],
      heste: ['hs-barru', 'hs-atzeko'],
    },
    keys: [
      'Alboko mesodermoaren paretako eta errai orrien artean zeloma; tolespenen ondoren gorputz barruan, korion barrunbetik isolatuta',
      'Septum transversumak (4. astea, C3–C5) zeloma bitan: goian hasierako perikardio barrunbea, behean peritoneo barrunbea; atzean erreten perikardioperitonealak',
      'Hestetik sortutakoak peritoneo barrukoak; giltzurrunak, aorta eta beheko kaba kanpokoak; mesenterioa paretarekin fusionatuta → atzekoak',
    ],
  },
  {
    id: 'r-2',
    number: '2.2–4',
    title: 'Pleura eta perikardio barrunbeak, diafragma',
    stages: ['pleura-perikardioa', 'diafragma-eraketa', 'diafragma-heldua'],
    groups: ['zel', 'mintz', 'sept', 'diaf'],
    pick: {
      zel: ['zl-pleura', 'zl-perikB', 'zl-mediast'],
      mintz: ['mz-pperik', 'mz-pperit'],
      sept: ['st-zentro'],
      diaf: ['df-gerri', 'df-perif'],
    },
    keys: [
      'Hasierako perikardio barrunbea: mintz pleuroperikardikoek (5. astea) bi pleura barrunbe eta perikardio barrunbea bereizten; espazio birtualak',
      'Diafragmaren lau osagai: septum transversuma (zentro tendinosoa), mintz pleuroperitonealak, hestegorri inguruko mesenkima (gerriko atala), mesodermo paraxiala (periferia)',
      'Nerbio frenikoa C3–C5: septuma lepoan zegoelako; jaistean luzatzen da',
    ],
  },
];
