import type { StudyGuide } from './guide-types';

// The two groups study the same systems, with different slides and source orders.
const nerbioSistema: StudyGuide = {
  question: 'Nola lotzen dira nerbio-sistemaren garapena eta informazioak egiten duen bidea?',
  blocks: [
    { start: 'sarrera', title: 'Nerbio-sistemaren mapa', prompt: 'Nola sailkatzen dira atalak kokapenaren eta funtzioaren arabera?' },
    { start: 'gai-grisa-zuria', title: 'Estimulutik erantzunera', prompt: 'Zer bide egiten du seinaleak erreflexu batean eta borondatezko mugimendu batean?' },
    { start: 'plaka-neurala', title: 'Plakatik hodira', prompt: 'Non sortzen dira gandor neuraleko zelulak eta nora migratzen dute?' },
    { start: 'ornomuin-geruzak', title: 'Ornomuinaren garapena', prompt: 'Nola bereizten dira ornomuinaren alde sentsitiboa eta motorra?' },
    { start: 'meningeak', title: 'Mintzak eta espazioak', prompt: 'Zer alde dago ornomuina eta garuna inguratzen dituzten espazioen artean?' },
    { start: 'hiru-xixkuak', title: 'Xixkuak eta bentrikuluak', prompt: 'Nola lotzen dira garuneko xixkuak eta likido zefalorrakideoaren ibilbidea?' },
  ],
};

const entzefaloa: StudyGuide = {
  question: 'Nola antolatzen dira entzefaloaren atalak ornomuinetik hemisferioetaraino?',
  blocks: [
    { start: 'garun-ornomuin', title: 'Ornomuinetik enborrera', prompt: 'Zein hiru atalek osatzen dute entzefaloaren enborra?' },
    { start: 'erraboila', title: 'Entzefaloaren enborra', prompt: 'Nola aldatzen da hodi neuralaren barrunbea zubitik mesentzefalora?' },
    { start: 'dientzefaloa', title: 'Dientzefaloa eta hipofisia', prompt: 'Zein bi egiturak hartzen dute parte hipofisiaren eraketan?' },
    { start: 'telentzefaloa', title: 'Garuneko hemisferioak', prompt: 'Nola lotzen dira bi hemisferioak elkarren artean?' },
    { start: 'sinpatikoa', title: 'Sistema autonomoa', prompt: 'Nondik abiatzen dira bide sinpatikoak eta parasinpatikoak?' },
  ],
};

export const courseGuides: Record<number, StudyGuide> = {
  1: {
    question: 'Zer gertatzen da obulaziotik blastozistoa umetokian habiratu arte?',
    blocks: [
      { start: 'terminoak', title: 'Kokapena eta ibilbidea', prompt: 'Non gertatzen dira ernalkuntza eta habiratzea?' },
      { start: 'ernalkuntza', title: 'Zigototik morulara', prompt: 'Zer aldatzen da lehen zatiketetan zelula kopuruari eta tamainari dagokienez?' },
      { start: 'blastozistoa', title: 'Blastozistoa eta habiratzea', prompt: 'Zein aldetatik eta nola sartzen da blastozistoa endometrioan?' },
    ],
  },
  2: {
    question: 'Nola aldatzen dira blastozistoaren barrualdea eta endometrioarekiko lotura bigarren astean?',
    blocks: [
      { start: 'eguna-8', title: '8. eta 9. egunak', prompt: 'Zein geruza bereizten dira trofoblastoan eta enbrioblastoan?' },
      { start: 'eguna-11-12', title: '11. egunetik 13.era', prompt: 'Nola hasten da amaren odola trofoblastoan barrena zirkulatzen?' },
    ],
  },
  3: {
    question: 'Nola eratzen dira enbrioiaren hiru orriak eta amarekiko truke-eremua?',
    blocks: [
      { start: '2-astearen-amaiera', title: 'Bi orritik hirura', prompt: 'Nondik datoz gastrulazioan sortzen diren hiru orriak?' },
      { start: 'notokorda', title: 'Ardatza eta hazkundea', prompt: 'Non eratzen da notokorda eta nola aldatzen da diskoaren forma?' },
      { start: 'biloxkak', title: 'Biloxketatik zirkulaziora', prompt: 'Zer gehitzen zaio biloxkari fase bakoitzean odola bertatik igaro ahal izateko?' },
    ],
  },
  4: {
    question: 'Nola hartzen du gorputzaren forma enbrioiaren disko lauak?',
    moves: [['endodermoa', 'neurulazioa']],
    blocks: [
      { start: 'tolespenak', title: 'Tolesturak eta hestea', prompt: 'Nola geratzen da endodermoa enbrioiaren barruan tolesturen ondorioz?' },
      { start: 'neurulazioa', title: 'Hodia eta gandorra', prompt: 'Zer gertatzen zaie plaka neuralaren ertzetako zelulei hodia ixtean?' },
      { start: 'mesodermoa-banatzen', title: 'Mesodermoaren eskualdeak', prompt: 'Zer sortzen da mesodermoaren eskualde bakoitzetik, erditik alboetara?' },
    ],
  },
  5: {
    question: 'Zein ezaugarriri erreparatuta bereiz daitezke garapenaren etapak?',
    moves: [['iraupena', 'enbrioia-28-32']],
    blocks: [
      { start: 'iraupena', title: 'Haurdunaldiaren egutegia', prompt: 'Zergatik aldatzen da aste kopurua zenbatzen hasteko dataren arabera?' },
      { start: 'enbrioia-28-32', title: 'Enbrioiaren itxura', prompt: 'Nola aldatzen dira aurpegia eta gorputz-adarrak 28. egunetik 56.era?' },
      { start: 'buruaren-proportzioa', title: 'Fetuaren hazkundea', prompt: 'Noiz hazten da fetua batez ere luzeran eta noiz pisuan?' },
    ],
  },
  6: {
    question: 'Nola egiten dira amaren eta fetuaren arteko trukeak karenaren bidez?',
    blocks: [
      { start: 'karena-muga', title: 'Biloxka gertutik', prompt: 'Non dago amaren odola eta non fetuarena biloxkaren inguruan?' },
      { start: 'korion-hostotsua', title: 'Karenaren bi aurpegiak', prompt: 'Zein egitura bereizten dira karenaren alde bakoitzean?' },
      { start: 'zilbor-hestea', title: 'Zilbor-hestea eta amniosa', prompt: 'Zer gertatzen zaie zilbor-eraztuneko egiturei amniosa handitzean?' },
    ],
  },
  8: {
    question: 'Nola lotzen dira hezur baten kokapena, enbrioi-jatorria eta hezurtzeko modua?',
    blocks: [
      { start: 'jatorriak', title: 'Hezurren sorrera', prompt: 'Zer alde dago mintzezko hezurtzapenaren eta endokondralaren artean?' },
      { start: 'buru-ganga', title: 'Burezurra eta aurpegia', prompt: 'Zertan bereizten dira buru-gangaren eta oinaldearen garapena?' },
      { start: 'gorputz-adarrak', title: 'Gorputz-adarren hazkundea', prompt: 'Non hasten da hezur luze baten hezurtzapena eta nondik luzatzen da?' },
      { start: 'ornoa', title: 'Bizkarrezurra eta toraxa', prompt: 'Nola antolatzen dira ornoak eta diskoak notokordaren inguruan?' },
    ],
  },
  9: {
    question: 'Nola lotzen dira muskulu baten jatorria, kokapena eta inerbazioa?',
    moves: [['ehun-konektiboa', 'somitomeroak-burua']],
    blocks: [
      { start: 'muskulu-motak', title: 'Muskuluen jatorria', prompt: 'Zerk gidatzen du mioblastoen antolaketa eskualde bakoitzean?' },
      { start: 'somitomeroak-burua', title: 'Burua eta lepoa', prompt: 'Zein muskulu sortzen dira somitomeroetatik eta zein somita okzipitaletatik?' },
      { start: 'somitaren-paretak', title: 'Somitatik muskulura', prompt: 'Zer bereizten du somitaren alboko mugak?' },
      { start: 'nerbio-espinala', title: 'Nerbio espinalaren adarrak', prompt: 'Zein adar heltzen da muskulu epaxialetara eta zein hipaxialetara?' },
      { start: 'muskulu-lisoa', title: 'Muskulu leuna eta miokardioa', prompt: 'Nondik datoz erraietako muskulu leuna eta bihotzekoa?' },
    ],
  },
  17: {
    question: 'Nola jakin daiteke buruko edo lepoko egitura bakoitza nondik datorren?',
    moves: [['josturak-fontanelak', 'kondrokraneoa'], ['arkuen-mapa', 'lehen-arkua-luzapenak']],
    blocks: [
      { start: 'sarrera', title: 'Kraneoaren garapena', prompt: 'Zein hezurtze mota da nagusi kraneoaren oinaldean?' },
      { start: 'faringe-arkuak', title: 'Faringe-arkuen mapa', prompt: 'Nola laguntzen du nerbioak muskuluaren jatorrizko arkua identifikatzen?' },
      { start: 'lehen-arkua-luzapenak', title: 'Lehen arkua', prompt: 'Zer lotura dago barailaren, murtxikatzaileen eta trigeminoaren artean?' },
      { start: 'bigarren-arkua', title: 'II. eta III. arkuak', prompt: 'Hioidearen zein zati dator arku bakoitzetik?' },
      { start: 'bosgarren-arkua', title: 'Laringea eta bagoa', prompt: 'Bagoaren zein adar dagokio IV. arkuari eta zein VI.ari?' },
    ],
  },
  18: {
    question: 'Nola azaltzen dute ehunen mugimenduek eta fusioek aurpegiaren eta lepoaren azken forma?',
    moves: [['lehen-arraildura', 'bigarren-poltsa'], ['beste-arraildurak', 'bigarren-poltsa']],
    blocks: [
      { start: 'sarrera', title: 'Arraildurak eta poltsak', prompt: 'Non egiten dute bat lehen arraildurak eta lehen poltsak?' },
      { start: 'bigarren-poltsa', title: 'Poltsen eratorriak', prompt: 'Zergatik geratzen da III. poltsako paratiroidea IV. poltsakoa baino beherago?' },
      { start: 'mihiaren-gorputza', title: 'Mihia eta tiroidea', prompt: 'Zer lotura dago mihiaren zulo itsuaren eta tiroidearen ibilbidearen artean?' },
      { start: 'aurpegia-hasiera', title: 'Aurpegiaren eraketa', prompt: 'Zein luzapen elkartzen dira goiko ezpaina eratzeko?' },
      { start: 'maxilar-arteko-segmentua', title: 'Aho-sabaia eta sudurra', prompt: 'Nola bereizten dira aho-barrunbea eta sudur-barrunbeak?' },
      { start: 'hortz-lamina', title: 'Hortzen garapena', prompt: 'Zein zelulak sortzen du hortzaren geruza bakoitza?' },
    ],
  },
  19: {
    ...nerbioSistema,
    moves: [['meningeak', 'puntzioa-epidurala'], ['garuneko-meningeak', 'puntzioa-epidurala']],
  },
  20: {
    ...entzefaloa,
    moves: [['mesentzefaloa', 'bikote-kranealak']],
  },
  21: {
    ...nerbioSistema,
    moves: [
      ['gai-grisa-zuria', 'sustraiak-gongoila'],
      ['plaka-neurala', 'gandor-neurala'],
      ['meningeak', 'puntzioa-epidurala'],
      ['garuneko-meningeak', 'puntzioa-epidurala'],
    ],
  },
  22: {
    ...entzefaloa,
    moves: [['garuntxoa', 'mesentzefaloa']],
  },
};
