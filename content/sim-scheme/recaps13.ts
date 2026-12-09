import type { SchemeRecap } from './types';

/**
 * Topic 13: one recap per notes section (2.1, 2.2, 2.3, 3, 4, 5). The key lines come from the
 * stages' «Gogoratu» rules, which follow the notes' prose.
 */
export const RECAPS_13: SchemeRecap[] = [
  {
    id: 'r-2.1',
    number: '2.1',
    title: 'Zain bitelinoak eta gibela',
    stages: ['bitelinoak', 'porta'],
    groups: ['vit'],
    keys: [
      'Porta → gibeleko sinusoideak → esk. hodi hepatokardiakoa → zain sinua',
      'Hodi hepatokardiako bakarra geratzen da: ESKUINEKOA (beheko kabaren gibel segmentua)',
      'Goiko mesenterikoa (eskuinean) + esplenikoa (ezkerrean) → porta zaina',
    ],
  },
  {
    id: 'r-2.2',
    number: '2.2',
    title: 'Zilborreko zainak',
    stages: ['zilbor-zainak'],
    groups: ['umb'],
    keys: [
      'Zilborrekoak karenatik datoz: odol OXIGENATUA',
      'ESKUINEKOA osorik desagertzen da; ezkerreko urrutikoa geratzen da',
      'Hodi benosoa: ezk. zilbor-zaina → esk. hodi hepatokardiakoa, gibela saihestuz',
    ],
  },
  {
    id: 'r-2.3',
    number: '2.3',
    title: 'Kardinal zainak eta azigos sistema',
    stages: ['kardinalak', 'azigos'],
    groups: ['ant', 'post', 'sub', 'sacro', 'supra'],
    keys: [
      'Aurrekoa + atzekoa → kardinal komuna → zain sinua',
      'Hiru sistema berri: azpikoak (giltzurrunak), sakrokardinalak (beheko gorputz-adarrak), gainekoak (saihets artekoak)',
      'Azigos = esk. gainekoa + esk. atzeko kardinalaren hurbileko atala → goiko kaba',
    ],
  },
  {
    id: 'r-3',
    number: '3',
    title: 'Kaba zainak',
    stages: ['kaba-zainak', 'beheko-kaba', 'sinu-koronarioa', 'goiko-kaba'],
    groups: ['vit', 'sub', 'sacro', 'ant', 'sinus'],
    pick: { vit: ['vit-hcR'], sub: ['sub-an', 'sub-gonadal', 'sub-ivc'], sacro: ['sacro-an', 'sacro-iliacR', 'sacro-ivc'], ant: ['ant-svc', 'ant-an', 'ant-low-gone', 'ant-jug', 'ant-bcR'] },
    keys: [
      'Beheko kaba = gibel segmentua (esk. hodi hep.) + giltzurrun segmentua (esk. azpikoa) + segmentu sakrokardinala',
      'Goiko kaba = esk. kardinal komuna + esk. aurreko kardinalaren hurbileko atala',
      'Zubi guztietan odola EZKERRETIK ESKUINERA: ezk. giltzurrun zaina, ezk. iliakoa, ezk. brakiozefalikoa',
    ],
  },
  {
    id: 'r-4',
    number: '4',
    title: 'Jaio aurreko eta ondoko zirkulazioa',
    stages: ['jaio-aurretik', 'jaiotza', 'jaio-ondoren'],
    groups: ['shunts', 'umb'],
    pick: { umb: ['umb-left'] },
    keys: [
      'Hiru lasterbide: hodi benosoak gibela saihesten du; zulo obalak eta hodi arteriosoak, birikak',
      'Jaiotzean denak ixten dira eta lotailu bihurtzen dira',
      'Zulo obala presioz ixten da (ezkerrean handiagoa); %20an iragazkor geratzen da',
    ],
  },
  {
    id: 'r-5',
    number: '5',
    title: 'Linfa sistema',
    stages: ['linfa'],
    groups: ['lymph'],
    keys: [
      'Linfa zakuak alboko mesodermoaren errai-orritik sortzen dira',
      'Kiloren zisterna da garrantzitsuena; bi hodi toraxikotik bakarra geratzen da',
      'Linfa ezkerreko lotura jugulosubklabikoan sartzen da zainetara',
    ],
  },
];
