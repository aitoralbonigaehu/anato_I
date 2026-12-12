import type { StudyGuide } from './guide-types';

/** Anchors are slide IDs. Keep each recap with the slides it checks. */
export const authoredGuides: Record<number, StudyGuide> = {
  7: {
    question: 'Nola sortzen dira barrunbe bakarretik bihotzaren, biriken eta sabeleko organoen barrunbeak?',
    blocks: [
      { start: 'zeloma', title: 'Zeloma eta peritoneoa', prompt: 'Nola banatzen du septum transversumak hasierako zeloma?' },
      { start: 'pleura-perikardioa', title: 'Pleura eta perikardioa', prompt: 'Zerk bereizten ditu biriken barrunbeak bihotzarenetik?' },
      { start: 'diafragma-jaitsiera', title: 'Diafragmaren eraketa', prompt: 'Zergatik dator diafragmaren nerbioa lepotik?' },
    ],
  },
  10: {
    question: 'Nola hartzen dute bihotz hodiaren atalek behin betiko kokapena?',
    // Locate the inlet and outlet on the tube before tracing the vessels.
    moves: [['bihotz-hodiaren-muturrak', 'aortak']],
    blocks: [
      { start: 'eskualde-kardiogenikoa', title: 'Bihotz hodiaren sorrera', prompt: 'Nola elkartzen dira bi hodiak toraxean?' },
      { start: 'bihotz-hodiaren-muturrak', title: 'Odolaren noranzkoa', prompt: 'Zein muturretatik sartzen da odola eta nondik irteten da?' },
      { start: 'bihotz-atalak', title: 'Bihotz lakioa', prompt: 'Hodia tolestean, non geratzen dira aurikulak eta bentrikuluak?' },
      { start: 'atal-bulbarra', title: 'Atalen eratorriak', prompt: 'Bihotz hodiaren zein atalek osatzen dute bentrikulu bakoitza?' },
      { start: 'zain-sinua', title: 'Eskuineko aurikula', prompt: 'Zein jatorri dute aurikularen zati lisoak eta trabekulatuak?' },
    ],
  },
  11: {
    question: 'Nola bereizten dira bihotzaren eskuineko eta ezkerreko odol bideak?',
    blocks: [
      { start: 'trenkadatze-mekanismoak', title: 'Aurikulen arteko trenkada', prompt: 'Nola igarotzen da odola aurikula batetik bestera jaio aurretik?' },
      { start: 'erreten-ab', title: 'Erretena eta bentrikuluak', prompt: 'Nola osatzen dira bentrikuluen arteko trenkadaren bi zatiak?' },
      { start: 'arteria-konoa', title: 'Bihotzaren irteerak', prompt: 'Nola lotzen da bentrikulu bakoitza dagokion arteriarekin?' },
    ],
  },
  12: {
    question: 'Nola bihurtzen da hasierako arteria sare simetrikoa helduaren sare asimetriko?',
    blocks: [
      { start: 'sarrera', title: 'Arku aortikoen sorrera', prompt: 'Zer lotzen du arku bakoitzak eta noiz agertzen da asimetria?' },
      { start: 'hirugarren-arkua', title: 'Arkuen eratorriak', prompt: 'Zer geratzen da arku bakoitzetik eskuinean eta ezkerrean?' },
      { start: 'adar-bentralak', title: 'Beheranzko aortaren adarrak', prompt: 'Aortaren zein adarretatik iristen da odola erraietara eta gorputz adarretara?' },
    ],
  },
  13: {
    question: 'Nola itzultzen da odola bihotzera enbrioian, fetuan eta jaio ondoren?',
    blocks: [
      { start: 'sarrera', title: 'Hiru zain bikoteak', prompt: 'Nondik dakar odola zain bikote bakoitzak?' },
      { start: 'bitelinoak', title: 'Gibela eta zilborra', prompt: 'Zer bide egiten du odolak gibelaren parean, bitelo zakutik badator edo karenatik badator?' },
      { start: 'kardinalak', title: 'Zain kardinalak', prompt: 'Zein zainetatik sortzen dira azigos eta hemiazigos zainak?' },
      { start: 'kaba-zainak', title: 'Bi kaba zainak', prompt: 'Zein zain elkartzen dira goiko eta beheko kaba zainak osatzeko?' },
      { start: 'jaio-aurretik-1', title: 'Jaiotzako aldaketak', prompt: 'Zer bide erabiltzen ditu fetuaren odolak eta zein ixten dira jaiotzean?' },
      { start: 'linfa', title: 'Linfaren itzulera', prompt: 'Non isurtzen da linfa zain sistemara?' },
    ],
  },
  14: {
    question: 'Nola azaltzen dituzte hestearen hazkundeak eta biraketek organoen azken kokapenak?',
    blocks: [
      { start: 'sarrera', title: 'Hestearen mapa', prompt: 'Zein arteria dagokio hasierako hestearen atal bakoitzari?' },
      { start: 'hestegorria', title: 'Urdaila eta mesoak', prompt: 'Nola aldatzen dira mesoen kokapenak urdaila biratzean?' },
      { start: 'duodenoa', title: 'Duodenoa eta guruinak', prompt: 'Duodenoaren zein zatitan irekitzen dira koledokoa eta Wirsung hodia?' },
      { start: 'bitarteko-hestea', title: 'Heste lakioaren biraketa', prompt: 'Nola kokatzen dira heste meharra eta lodia sabelera itzultzean?' },
      { start: 'atzeko-hestea', title: 'Atzeko hestea', prompt: 'Nola bereizten dira digestio bidea eta gernu bidea kloakan?' },
      { start: 'arnas-zuhaitza', title: 'Arnas aparatua', prompt: 'Nola adarkatzen da arnas hastapena albeoloetaraino?' },
    ],
  },
  15: {
    question: 'Nola osatzen da gernuaren bidea nefronatik kanpoalderaino?',
    blocks: [
      { start: 'sarrera', title: 'Lehen bi sistemak', prompt: 'Zer alde dago pronefrosaren eta mesonefrosaren hodien artean?' },
      { start: 'metanefrosa', title: 'Behin betiko giltzurruna', prompt: 'Zer sortzen da ureter kimutik eta zer blastematik?' },
      { start: 'sinu-urogenitala', title: 'Maskuria eta uretra', prompt: 'Sinu urogenitalaren zein ataletatik sortzen dira maskuria eta uretra?' },
    ],
  },
  16: {
    question: 'Nola garatzen dira hasierako egitura beretatik gonadak, hodiak eta kanpo genitalak?',
    // Follow the fusion of the ducts into the broad ligament, then keep both vagina views together.
    moves: [['lotailu-zabala', 'bagina']],
    blocks: [
      { start: 'sarrera', title: 'Hasiera komuna', prompt: 'Nora iristen dira hozi zelulak eta zer hodi daude inguruan?' },
      { start: 'barrabila', title: 'Barrabila eta hodiak', prompt: 'Nola lotzen da barrabila Wolff hoditik sortutako egiturekin?' },
      { start: 'obarioa', title: 'Obarioa eta hodiak', prompt: 'Müller hodien zein zati elkartzen dira eta zein geratzen dira bereizita?' },
      { start: 'jaisketa', title: 'Gonaden jaisketa', prompt: 'Non amaitzen da gonada bakoitzaren jaisketa?' },
      { start: 'kanpo-genitalak', title: 'Kanpo genitalak', prompt: 'Zein egiturak dute jatorri bera arretan eta emeetan?' },
    ],
  },
  23: {
    question: 'Nola bereizten dira belarrian entzumenaren eta orekaren egiturak?',
    blocks: [
      { start: 'sarrera', title: 'Barneko belarriaren sorrera', prompt: 'Zein atal bereizten dira entzumen xixkuan?' },
      { start: 'koklea-hodia', title: 'Koklea eta entzumena', prompt: 'Nola iristen da bibrazioa tinpanotik Cortiren organora?' },
      { start: 'hodi-erdizirkularrak', title: 'Oreka', prompt: 'Zer mugimendu hautematen dituzte anpuluek eta zer mugimendu makulek?' },
      { start: 'hezurtxoak', title: 'Tarteko belarria', prompt: 'Zein arkutatik dator hezurtxo bakoitza?' },
      { start: 'kanpoko-belarria', title: 'Kanpoko belarria', prompt: 'Nola osatzen da belarriaren pabiloia arkuen goraguneetatik?' },
    ],
  },
  24: {
    question: 'Nola antolatzen dira begiaren geruzak argia erretinara iristeko?',
    // Keep the transparent front of the sclera and the formation of the cornea together.
    moves: [['kornea', 'arteria-hialoidea']],
    blocks: [
      { start: 'sarrera', title: 'Kopa eta kristalinoa', prompt: 'Nola kokatzen dira ikusmen kopa eta kristalinoa elkarren ondoan?' },
      { start: 'erretina', title: 'Erretina', prompt: 'Zer sortzen da ikusmen koparen geruza bakoitzetik?' },
      { start: 'koroidea', title: 'Ubea', prompt: 'Nola jarraitzen du koroideak begiaren aurrealderantz?' },
      { start: 'esklerotika', title: 'Babesa eta gardentasuna', prompt: 'Nola geratzen da libre argiaren bidea korneatik kristalinora?' },
      { start: 'ganbarak', title: 'Begiaren ganbarak', prompt: 'Non daude hiru ganbarak kristalinoarekiko eta irisarekiko?' },
    ],
  },
};
