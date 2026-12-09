import type { Deck } from './types';

/**
 * Topic 13 (venous system) as study slides. Source: the commission's notes (content/notes-text/w13.ts),
 * reorganised: one idea per slide, repeated facts said once where they belong (the valves of the right
 * atrium go with the coronary sinus; "right hepatocardiac channel → IVC" is told once, with what stays),
 * every sentence still cited. Figures: the six figures of the notes.
 */
export const DECK_13: Deck = {
  week: 13,
  title: 'Zain-sistema',
  sections: [
    { number: '1', title: 'Sarrera' },
    { number: '2', title: 'Zain nagusien garapena' },
    { number: '2.1', title: 'Zain bitelinoak' },
    { number: '2.2', title: 'Zilborreko zainak' },
    { number: '2.3', title: 'Kardinal zainak' },
    { number: '3', title: 'Goiko eta beheko kaba zainak' },
    { number: '4', title: 'Zirkulazio sistemak' },
    { number: '5', title: 'Linfa sistema' },
  ],
  items: [
    // ——————————————————————————————— 1 ———————————————————————————————
    {
      kind: 'slide',
      id: 'sarrera',
      section: '1',
      title: 'Hiru zain bikote zain sinura',
      stage: 'sarrera',
      lead: 'Garapenaren [[n:5. astean]] hiru zain mota heltzen dira enbrioiaren zain sinura, denak bikoitzak (eskuinekoa eta ezkerrekoa). Bik oxigeno gutxiko odola dakarte eta batek odol oxigenatua: zain sinuan nahasten dira.',
      notes: ['w13/1/p3/s1'],
      steps: [
        {
          head: 'Zain bitelinoak (onfalomesenterikoak)',
          text: 'Hasieran bi dira, eskuinekoa eta ezkerrekoa. [[vit:Bitelo zakutik]] itzultzen dira eta [[k:oxigeno gutxiko odola]] (desoxigenatua) daramate zain sinura.',
          beat: 1,
          notes: ['w13/1/p4/s1-s2'],
        },
        {
          head: 'Zilborreko zainak',
          text: 'Bi zain, eskuinekoa eta ezkerrekoa. [[umb:Karenatik]] bueltatzen dira, eta karenatik datozenez [[k:odol oxigenatua]] daramate zain sinura.',
          beat: 2,
          notes: ['w13/1/p5/s1-s2'],
        },
        {
          head: 'Zain kardinal komunak',
          text: '[[ant:Aurreko kardinalek]] enbrioiaren alde zefalikoko odola hartzen dute, eta [[post:atzeko kardinalek]] alde kaudalekoa. Alde bakoitzean biak elkartu eta [[k:zain kardinal komuna]] osatzen dute: ezkerrekoa eta eskuinekoa, biak zain sinura. Odol hau ere oxigeno gutxikoa da.',
          beat: 3,
          notes: ['w13/1/p6/s1-s3'],
        },
        {
          head: 'Zain sinuan: odol nahasketa',
          text: 'Hiru motak zain sinuaren alboko luzapenetara heltzen dira: ezkerreko zainak ezkerreko luzapenera eta eskuinekoak eskuinekora. Bihotz hodiaren zain sinuan [[k:odola nahasten da]]: oxigeno gutxiko odola karenatik datorren odol oxigenatuarekin.',
          beat: 4,
          notes: ['w13/1/p6/s4-s5'],
        },
      ],
      exam: [
        'Hiru bikote heltzen dira zain sinura: zain bitelinoak (bitelo zakutik, oxigeno gutxi), zilborreko zainak (karenatik, oxigenatua) eta kardinal komunak (enbrioiaren gorputzetik, oxigeno gutxi).',
        'Ezkerreko zainak ezkerreko luzapenera doaz eta eskuinekoak eskuinekora; zain sinuan odola nahasten da.',
      ],
      ask: [
        ['Zein zainek daramate odol oxigenatua zain sinura?', 'Zilborreko zainek: karenatik datoz.'],
        ['Zer osatzen dute aurreko eta atzeko kardinalek elkartzean?', 'Zain kardinal komuna, alde bakoitzean bat.'],
      ],
      figures: [{ file: 'irudia-1.jpg', caption: 'Enbrioiaren zirkulazioa: bitelo, zilborreko eta kardinal zainak zain sinura (bihotza).' }],
    },

    // ——————————————————————————————— 2 ———————————————————————————————
    {
      kind: 'slide',
      id: 'arau-nagusia',
      section: '2',
      title: 'Arau nagusia: ezkerretik eskuinera',
      stage: 'zain-nagusiak',
      lead: 'Zain nagusien garapen osoa arau bakar batek gidatzen du: zainen arteko anastomosien bidez ezkerreko odola eskuinera doa, eta ezkerreko aldea garrantzia galtzen joaten da.',
      steps: [
        {
          head: 'Abiapuntua',
          text: 'Zain sinuak eskuineko eta ezkerreko luzapena ditu, eta bakoitzera hiru zain motak heltzen dira: [[ant:kardinal komunak]], [[vit:zain bitelinoak]] eta [[umb:zilborreko zainak]].',
          beat: 0,
          notes: ['w13/2/p3/s1'],
        },
        {
          head: 'Anastomosiak',
          text: 'Zainen artean [[k:anastomosiak]] (loturak, zubiak) sortzen dira, eta haien bidez ezkerreko zainetako odola normalean [[k:eskuinera]] abiatzen da.',
          beat: 1,
          notes: ['w13/2/p3/s2'],
        },
        {
          head: 'Ondorioa',
          text: 'Horregatik zain sinuaren [[sinus:ezkerreko luzapenak]] gero eta garrantzi gutxiago du. (Zertan geratzen den 3.1 atalean: sinu koronarioa.)',
          beat: 2,
          notes: ['w13/2/p3/s3'],
        },
      ],
      exam: ['Gai osoko araua: anastomosiak sortu → odola ezkerretik eskuinera → ezkerreko egiturak txikitu edo desagertu, eskuinekoak geratu.'],
      ask: [['Zergatik galtzen du garrantzia zain sinuaren ezkerreko luzapenak?', 'Anastomosien bidez ezkerreko zainetako odola eskuinera doalako.']],
    },

    // ——————————————————————————————— 2.1 ———————————————————————————————
    {
      kind: 'slide',
      id: 'bitelinoak',
      section: '2.1.1',
      title: 'Zain bitelinoak: bi plexu eta bi hodi',
      stage: 'bitelinoak',
      lead: 'Zain bitelinoek bitelo zakuko odola zain sinura daramate, baina bidean bi sare osatzen dituzte: lehenik duodenoaren inguruan, gero gibelaren barruan.',
      steps: [
        {
          head: 'Nondik nora',
          text: '[[vit:Zaku bitelinoaren]] eratorri desberdinetatik hartzen dute odola, eta zain sinuaren eskuineko eta ezkerreko luzapenetan irekitzen dira.',
          beat: 0,
          notes: ['w13/2.1.1/p3/s1-s2'],
        },
        {
          head: '1. plexua: duodenoaren inguruan',
          text: 'Bidean zain bitelinoak [[k:duodenoaren]] inguruan adarkatzen dira (heste meharraren lehen zatia, aurreko eta bitarteko hestetik sortua). Bertan bien artean [[k:anastomosiak]] (= bi egituren arteko loturak) sortzen dira, eta [[k:duodeno inguruko zain plexua]] osatzen da.',
          beat: 1,
          notes: ['w13/2.1.1/p3/s3-s4'],
        },
        {
          head: 'Gibela agertzen da',
          text: 'Plexua sortuta dagoenean, [[k:septum transversumaren]] mesodermoan gibela garatzen hasten da: aurreko hestetik ebaginazio endodermiko bat irten eta septum transversumean sartzen da; hori da [[k:gibel hastapena]]. (Septum transversumak gero diafragmaren eraketan parte hartuko du.)',
          beat: 2,
          notes: ['w13/2.1.1/p4/s1-s2', 'w13/2.1.1/p6/s1'],
        },
        {
          head: '2. plexua: gibelaren barruan',
          text: 'Zain bitelinoak garatzen ari den gibelean sartu eta bertan adarkatzen dira: [[k:gibel barneko zain plexua]] sortzen dute. Sare horretako zainei [[k:gibeleko sinusoideak]] deitzen zaie.',
          beat: 3,
          notes: ['w13/2.1.1/p4/s3-s5'],
        },
        {
          head: 'Gibeletik bihotzera: hodi hepatokardiakoak',
          text: 'Sinusoideetako odola, gibeletik ateratzean, zain sinuaren bi luzapenetara heltzen da [[k:hodi hepatokardiakoen]] bidez. Bi dira, eskuinekoa eta ezkerrekoa, eta zain bitelinoen azken atalak dira.',
          beat: 4,
          notes: ['w13/2.1.1/p5/s1-s3'],
        },
      ],
      exam: [
        'Zain bitelinoek bi plexu osatzen dituzte: duodeno ingurukoa (anastomosiak) eta gibel barnekoa (gibeleko sinusoideak).',
        'Hodi hepatokardiakoak zain bitelinoen azken atalak dira: gibeletik zain sinura.',
      ],
      ask: [
        ['Nola deitzen zaie gibel barneko zain plexuko zainei?', 'Gibeleko sinusoideak.'],
        ['Non garatzen da gibela?', 'Septum transversumaren mesodermoan, aurreko hestetik irteten den gibel hastapenetik.'],
      ],
      figures: [{ file: 'irudia-2.jpg', caption: 'A: zain bitelinoak duodenoaren inguruan eta gibel hastapena. B: gibeleko sinusoideak eta bi hodi hepatokardiakoak.' }],
    },
    {
      kind: 'slide',
      id: 'bitelinoak-geratu',
      section: '2.1.3',
      title: 'Zer desagertzen da eta zer geratzen da',
      stage: 'bitelinoak',
      lead: 'Zain bitelinoen atal gehienak desagertzen dira. Bi atal bakarrik geratzen dira, biak eskuinekoak: porta zaina eta eskuineko hodi hepatokardiakoa, beheko kabaren gibel segmentua izango dena.',
      steps: [
        {
          head: 'Desagertzen dira',
          text: 'Zain bitelinoen hurbileko eta urrutiko atalak gero eta txikiagoak egiten dira eta desagertzen dira. Zehazki: [[x:ezkerrekoaren urrutiko atala]], [[x:ezkerrekoaren hurbileko atala]] (hau da, [[x:ezkerreko hodi hepatokardiakoa]]) eta [[x:eskuinekoaren urrutiko atala]].',
          beat: 6,
          notes: ['w13/2.1.1/p7/s1-s2'],
        },
        {
          head: 'Hodi hepatokardiako bakarra',
          text: 'Hodi hepatokardiakoak bi dira hasieran eta bakarra geratzen da: [[x:ezkerrekoa]] desagertzen da eta [[vit:eskuinekoa]] geratzen da.',
          stage: 'porta',
          beat: 4,
          notes: ['w13/2.1.3/p3/s1', 'w13/2.1.3/p4/s1'],
        },
        {
          head: 'Eskuinekoaren patua',
          text: 'Hortik datorkie garrantzia: garapenean [[vit:eskuineko hodi hepatokardiakoa]] [[k:beheko bena kabaren gibel segmentua]] izango da.',
          stage: 'porta',
          beat: 6,
          notes: ['w13/2.1.1/p5/s4', 'w13/2.1.3/p5/s1'],
        },
        {
          head: 'Bestea: porta zaina',
          text: 'Geratzen den [[vit:eskuineko zain bitelinoaren duodeno inguruko ataletik]] [[k:porta zaina]] sortzen da. Bena portara abdomeneko errai batzuetako odola heltzen da, batez ere errai zeliakoetakoa.',
          beat: 7,
          notes: ['w13/2.1.1/p7/s3-s4'],
        },
      ],
      exam: [
        'Desagertzen dira: ezkerreko zain bitelinoaren urrutiko eta hurbileko atalak (hurbilekoa = ezkerreko hodi hepatokardiakoa) eta eskuinekoaren urrutiko atala.',
        'Eskuineko hodi hepatokardiakoa → beheko bena kabaren gibel segmentua.',
        'Eskuineko zain bitelinoaren duodeno inguruko atala → porta zaina.',
      ],
      ask: [
        ['Zer bihurtzen da eskuineko hodi hepatokardiakoa?', 'Beheko bena kabaren gibel segmentua.'],
        ['Zein hodi hepatokardiako desagertzen da?', 'Ezkerrekoa (ezkerreko zain bitelinoaren hurbileko atala).'],
      ],
      figures: [{ file: 'irudia-6.jpg', caption: 'A: eskuineko hodi hepatokardiakoa eta hodi benosoa. B: beheko kabaren zati hepatikoa, porta bena, goiko mesenterikoa eta esplenikoa.' }],
    },
    {
      kind: 'slide',
      id: 'porta',
      section: '2.1.2',
      title: 'Porta zaina eta haren bi adarrak',
      stage: 'porta',
      lead: 'Porta zaina duodeno inguruko plexutik sortzen da, eskuineko zain bitelinotik. Bi zain nagusi bukatzen dira bertan, eta porta gibelean zehar bihotzera iristen da.',
      steps: [
        {
          head: 'Jatorria',
          text: '[[vit:Porta zaina]] duodenoaren inguruko plexutik sortzen da, eskuineko zain bitelinotik. Bertan bukatzen diren (irekitzen diren) zain garrantzitsuenak bi dira:',
          beat: 0,
          notes: ['w13/2.1.2/p3/s1'],
        },
        {
          head: 'Goiko zain mesenterikoa',
          text: '[[k:Goiko zain mesenterikoa]]: portaren eskuinean; hau ere [[vit:eskuineko zain bitelinotik]] sortzen da.',
          beat: 1,
          notes: ['w13/2.1.2/p4/s1'],
        },
        {
          head: 'Zain esplenikoa',
          text: '[[k:Zain esplenikoa]]: portaren ezkerrean. Baretik dator, eta [[vit:bi zain bitelinoen (ezkerrekoa eta eskuinekoa) arteko anastomositik]] sortzen da. Bertara [[k:beheko zain mesenterikoa]] heltzen da, [[vit:ezkerreko zain bitelinoaren urrutiko ataletik]] sortua, abdomeneko errai jakin batzuetako odolarekin. Odol hori gero gibelera sartu eta beheko bena kabara iristen da.',
          beat: 2,
          notes: ['w13/2.1.2/p5/s1-s4'],
        },
        {
          head: 'Bidea gibelean zehar',
          text: 'Bi zainak elkartu eta porta zainera heltzen dira. Porta gibelean sartzen da (behetik) eta adarkatzen da; odola [[k:gibel barneko zain plexutik]] pasatu, gibeletik irten eta [[vit:eskuineko hodi hepatokardiakora]] (goian) doa, eta hortik zain sinuaren eskuineko luzapenera.',
          beat: 5,
          notes: ['w13/2.1.2/p6/s1-s3', 'w13/2.1.3/p4/s2'],
        },
      ],
      exam: [
        'Porta zaina = eskuineko zain bitelinoaren duodeno inguruko atala.',
        'Goiko mesenterikoa portaren eskuinean dago (eskuineko bitelinotik); esplenikoa ezkerrean (bi bitelinoen anastomositik), eta hara heltzen da beheko mesenterikoa (ezkerreko bitelinoaren urrutiko atala).',
        'Bidea: porta → gibel barneko plexua (sinusoideak) → eskuineko hodi hepatokardiakoa → zain sinuaren eskuineko luzapena.',
      ],
      ask: [
        ['Nondik sortzen da zain esplenikoa?', 'Bi zain bitelinoen arteko anastomositik.'],
        ['Zein zain heltzen da zain esplenikora?', 'Beheko zain mesenterikoa (ezkerreko zain bitelinoaren urrutiko ataletik).'],
      ],
      figures: [{ file: 'irudia-6.jpg', caption: 'B: porta bena, goiko b. mesenterikoa eta b. esplenikoa; gibeletik beheko kabaren zati hepatikora.' }],
    },
    { kind: 'recap', id: 'errepasoa-2.1', recap: 'r-2.1' },

    // ——————————————————————————————— 2.2 ———————————————————————————————
    {
      kind: 'slide',
      id: 'zilbor-zainak',
      section: '2.2',
      title: 'Zilborreko zainak: hodi benosoa',
      stage: 'zilbor-zainak',
      lead: 'Zilborreko zainek karenako odol oxigenatua dakarte. Ezkerreko zainaren urrutiko atala bakarrik geratzen da, eta hodi benosoaren bidez gibela saihesten du.',
      steps: [
        {
          head: 'Hasieran',
          text: 'Zilborreko bi zainak gibelaren bi aldeetatik pasatzen dira eta zain sinuaren ezkerreko eta eskuineko luzapenetara heltzen dira. Bidean adarkatu eta [[k:gibel barneko zain plexuarekin]] (zain sarearekin) kontaktatzen dute.',
          beat: 1,
          notes: ['w13/2.2/p3/s1-s2'],
        },
        {
          head: 'Desagertzen dira',
          text: 'Lehenik bi zainen [[x:hurbileko atalak]] (bihotzetik hurbilenak) desagertzen dira. Gero, garapenean, [[x:eskuineko zilborreko zain osoa]] desagertzen da.',
          beat: 3,
          notes: ['w13/2.2/p3/s3', 'w13/2.2/p4/s1', 'w13/2.2/p5/s1'],
        },
        {
          head: 'Ezkerrekoa: hodi benosoa',
          text: '[[umb:Ezkerreko zilborreko zainaren]] hurbileko ataltxoa ere desagertzen da; urrutiko atala bakarrik mantentzen da, eta zuzeneko komunikazioa (anastomosia) egiten du eskuineko hodi hepatokardiakoarekin: [[k:hodi benosoa]].',
          beat: 4,
          notes: ['w13/2.2/p6/s1-s2'],
        },
        {
          head: 'Odolaren bidea',
          text: 'Karenako odol oxigenatua [[umb:ezkerreko zilborreko zainetik]] → [[k:hodi benosotik]] (hau ere odol oxigenatua, gibelaren azalean) → eskuineko hodi hepatokardiakora doa, hau da, gero beheko bena kabaren gibel segmentua izango denera. Odol hau [[k:ez dago kontaktuan]] gibel barneko zain plexutik doan odolarekin.',
          beat: 5,
          notes: ['w13/2.2/p7/s1-s5'],
        },
      ],
      exam: [
        'Eskuineko zilborreko zaina osorik desagertzen da; ezkerrekoaren urrutiko atala geratzen da.',
        'Hodi benosoa: ezkerreko zilborreko zaina → eskuineko hodi hepatokardiakoa (beheko kaba); gibela saihesten du.',
      ],
      warn: [
        { text: 'Hodi benosoa gibelaren AZALEAN dago, ez barruan, irudietan hala dirudien arren.', notes: ['w13/2.2/p9/s1'] },
        { text: 'Egelako dokumentuan «arteria» jartzen du: ez da arteria, EZKERREKO ZILBORREKO ZAINA da.', notes: ['w13/2.2/p8/s1'] },
      ],
      ask: [
        ['Zein zilborreko zain desagertzen da osorik?', 'Eskuinekoa.'],
        ['Zer lotzen du hodi benosoak?', 'Ezkerreko zilborreko zaina eta eskuineko hodi hepatokardiakoa (beheko kaba).'],
      ],
      figures: [
        { file: 'irudia-6.jpg', caption: 'A: hodi benosoa, ezkerreko zilborreko benatik eskuineko hodi hepatokardiakora.' },
        { file: 'irudia-5.jpg', caption: 'Zilbor-hestea: bi arteria eta zain bat, fetuaren eta amaren odol hodien artean (plazenta).' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-2.2', recap: 'r-2.2' },

    // ——————————————————————————————— 2.3 ———————————————————————————————
    {
      kind: 'slide',
      id: 'kardinalak',
      section: '2.3',
      title: 'Kardinalak eta hiru sistema berri',
      stage: 'kardinalak',
      lead: '[[n:5. astera]] arte kardinal sistema simetrikoa da. [[n:5.–7. asteetan]] hiru zain sistema bilateral berri agertzen dira, eta haietatik sortuko dira bi kaba zainak.',
      steps: [
        {
          head: 'Aurrekoak eta atzekoak',
          text: '[[n:5. astera]] arte bi kardinal mota daude: [[ant:aurreko kardinalak]], enbrioiaren alde zefalikoko paretetatik odola hartzen dutenak, eta [[post:atzeko kardinalak]], alde kaudaleko paretetatik hartzen dutenak.',
          beat: 0,
          notes: ['w13/2.3/p3/s1', 'w13/2.3/p4/s1', 'w13/2.3/p5/s1'],
        },
        {
          head: 'Kardinal komunak',
          text: 'Elkartzean [[ant:kardinal komunak]] osatzen dituzte, ezkerrekoa eta eskuinekoa, eta zain sinuaren alboetako luzapenetan irekitzen dira.',
          beat: 1,
          notes: ['w13/2.3/p6/s1-s2'],
        },
        {
          head: 'Simetria eta hiru sistema berri',
          text: 'Hasieran sistema [[k:simetrikoa]] da. Baina [[n:5.–7. asteetan]] [[k:hiru zain sistema berri]] agertzen dira, guztiak bilateralak (eskuineko bat eta ezkerreko beste bat). Haietatik eratuko dira gorputzeko zainik garrantzitsuenak: goiko eta beheko bena kabak.',
          beat: 2,
          notes: ['w13/2.3/p7/s1-s3'],
        },
        {
          head: '1. Kardinal azpikoak (subkardinalak)',
          text: 'Abdomenean daude. [[sub:Giltzurrunetako]] eta gonadetako zain odola (desoxigenatua) jasotzen dute batez ere.',
          beat: 3,
          notes: ['w13/2.3/p7/s4-s5'],
        },
        {
          head: '2. Zain sakrokardinalak',
          text: '[[sacro:Beheko gorputz adarretako]] zain odola heltzen zaie.',
          beat: 4,
          notes: ['w13/2.3/p7/s6'],
        },
        {
          head: '3. Kardinal gainekoak',
          text: 'Eskuineko eta ezkerreko [[supra:kardinal gaineko zainetara]] odola batez ere [[k:saihets arteko zainetatik]] heltzen da; gerriko bi zainetako odola ere hara heltzen da.',
          beat: 6,
          notes: ['w13/2.3/p7/s7', 'w13/2.3.1/p4/s1'],
        },
        {
          head: 'Atzeko kardinalen lana hartzen dute',
          text: 'Goialdetik atzeko kardinalen hurbileko atalekin jarraiak dira, eta gorputz paretetako zain odola jasotzen dute. Hasieran lan hori [[post:atzeko kardinalek]] egiten dute, baina haien atal gehienak [[x:desagertzen dira]] eta lana [[supra:kardinal gaineko zainek]] hartzen dute. Kardinal gaineko bi zainak euren artean [[k:anastomosi]] batez lotuta daude.',
          beat: 8,
          notes: ['w13/2.3.1/p3/s1-s5'],
        },
      ],
      exam: [
        'Hiru sistema berri (5.–7. asteak, bilateralak): kardinal azpikoak → giltzurrunak eta gonadak; sakrokardinalak → beheko gorputz adarrak; kardinal gainekoak → saihets arteko zainak.',
        '[[u:Atzeko kardinal gehienak desagertzen dira; haien lana kardinal gainekoek hartzen dute.]]',
      ],
      ask: [
        ['Zer odol jasotzen dute kardinal azpiko zainek?', 'Giltzurrunetakoa eta gonadetakoa.'],
        ['Nondik heltzen zaie odola kardinal gaineko zainei batez ere?', 'Saihets arteko zainetatik (eta gerriko bi zainetatik).'],
      ],
      figures: [{ file: 'irudia-3.jpg', caption: 'A: aurreko, atzeko, kardinal gaineko (supra-) eta kardinal azpiko zainak. B: emaitza helduan.' }],
    },
    {
      kind: 'slide',
      id: 'azigos',
      section: '2.3.1',
      title: 'Kardinal gainekoak: azigos sistema',
      stage: 'azigos',
      lead: 'Eskuineko kardinal gainekoa azigos zaina bihurtzen da. Ezkerrekoa bi zainetan geratzen da (hemiazigos eta laguntzailea), eta biek beren odola azigosera eramaten dute: ezkerretik eskuinera.',
      steps: [
        {
          head: 'Azigos zaina',
          text: '[[supra:Eskuineko kardinal gaineko zainetik]] eta [[post:eskuineko atzeko kardinalaren hurbileko ataletik]] [[k:azigos zaina]] eratzen da ([[u:paretako zain bat]]).',
          beat: 1,
          notes: ['w13/2.3.1/p5/s1'],
        },
        {
          head: 'Zer heltzen da azigosera',
          text: 'Eskuineko saihets arteko zain gehienak heltzen zaizkio. Goian, [[k:mako]] bat eginez, [[k:goiko bena kaban]] irekitzen da.',
          beat: 2,
          notes: ['w13/2.3.1/p5/s2-s3'],
        },
        {
          head: 'Zain lunbarra',
          text: 'Maila lunbarretik igotzen den zain lunbarra azigosarekin elkartzen da, eta horrela goiko bena kabaraino heltzen da.',
          beat: 3,
          notes: ['w13/2.3.1/p5/s4'],
        },
        {
          head: 'Ezkerreko kardinal gainekoa: bi zain',
          text: '[[supra:Ezkerreko kardinal gaineko zainetik]] bi zain sortzen dira: [[k:hemiazigos zaina]], ezkerreko [[n:9., 10. eta 11.]] saihets arteko espazioetako zainak jasotzen dituena, eta [[k:hemiazigos laguntzailea]], pixka bat gorago, ezkerreko [[n:4., 5., 6., 7. eta 8.]] espazioetakoak jasotzen dituena.',
          beat: 5,
          notes: ['w13/2.3.1/p6/s1', 'w13/2.3.1/p7/s1', 'w13/2.3.1/p8/s1-s2'],
        },
        {
          head: 'Ezkerretik eskuinera',
          text: 'Biek, zeharkako komunikazioen bidez ([[u:anastomosi bidez]]), ezkerreko odola [[k:azigos zainera]] eramaten dute, eta hortik goiko bena kabara doa.',
          beat: 7,
          notes: ['w13/2.3.1/p9/s1'],
        },
        {
          head: 'Ezkerreko lehen hiru espazioak',
          text: 'Ezkerreko [[n:1., 2. eta 3.]] saihets arteko espazioetako zainek beste enbor bat osatzen dute: [[k:goi ezkerreko saihets arteko zaina]]. Zuzenean [[ant:ezkerreko zain brakiozefalikora]] heltzen da (ez azigosera).',
          beat: 7,
          notes: ['w13/2.3.1/p9/s2-s3'],
        },
      ],
      exam: [
        'Azigos = eskuineko kardinal gainekoa + eskuineko atzeko kardinalaren hurbileko atala → goiko kaba (makoa eginez).',
        'Hemiazigos (9.–11. espazioak) eta hemiazigos laguntzailea (4.–8.) = ezkerreko kardinal gainekoa → anastomosiz azigosera.',
        'Ezkerreko 1.–3. espazioak: goi ezkerreko saihets arteko zaina → ezkerreko zain brakiozefalikoa.',
      ],
      ask: [
        ['Zein saihets arteko espazio jasotzen ditu hemiazigos zainak?', 'Ezkerreko 9., 10. eta 11.a.'],
        ['Nora doa goi ezkerreko saihets arteko zaina?', 'Zuzenean ezkerreko zain brakiozefalikora.'],
      ],
      figures: [{ file: 'irudia-3.jpg', caption: 'B: azigos b., hemiazigos b. eta goi-ezkerreko saihetsarteko b. (ezkerreko brakiozefalikora).' }],
    },
    { kind: 'recap', id: 'errepasoa-2.3', recap: 'r-2.3' },

    // ——————————————————————————————— 3 ———————————————————————————————
    {
      kind: 'slide',
      id: 'kaba-zainak',
      section: '3',
      title: 'Bi kaba zainak: hiru sistematik bi',
      stage: 'kaba-zainak',
      lead: 'Hiru zain sistema berrietatik bi sistema nagusi sortzen dira: goiko eta beheko bena kaba. Biak eskuineko aurikulan irekitzen dira.',
      steps: [
        {
          head: 'Bi sistema nagusi',
          text: '[[supra:Kardinal gaineko zainetatik]], [[sub:kardinal azpikoetatik]] eta [[sacro:zain sakrokardinaletatik]] [[k:bi zain sistema nagusi]] sortzen dira, eta haietatik gorputzeko zainik garrantzitsuenak: [[k:goiko bena kaba]] eta [[k:beheko bena kaba]].',
          beat: 1,
          notes: ['w13/3/p3/s1-s2'],
        },
        {
          head: 'Arau bera',
          text: 'Zain sistemaren garapen osoan bezala, ezkerreko zainetako odola [[k:eskuinekoetara]] pasatzen da, eskuineko eta ezkerreko zainen arteko anastomosiei (komunikazioei) esker.',
          beat: 3,
          notes: ['w13/3/p4/s1'],
        },
        {
          head: 'Non irekitzen dira',
          text: 'Bi bena kabak [[k:eskuineko aurikulara]] heltzen dira, zehazki haren atzeko pareta lisora. (Aurikulako balbulak: sinu koronarioaren diapositiban.)',
          beat: 2,
          notes: ['w13/3/p5/s1'],
        },
      ],
      exam: [
        'Goiko eta beheko kabak eskuineko aurikularen atzeko pareta lisoan irekitzen dira.',
        'Kaba bakoitza ezkerretik eskuinerako anastomosien ondorioa da.',
      ],
      ask: [['Zein sistematatik sortzen dira kaba zainak?', 'Kardinal gainekoetatik, kardinal azpikoetatik eta sakrokardinaletatik.']],
    },
    {
      kind: 'slide',
      id: 'beheko-kaba-1',
      section: '3.1',
      title: 'Beheko kaba (I): gibel eta giltzurrun segmentuak',
      stage: 'beheko-kaba',
      lead: 'Beheko kaba gorputzaren behealdeko zainik garrantzitsuena da. Hiru segmentu ditu, bakoitza jatorri batetik: gibel segmentua, giltzurrun segmentua eta segmentu sakrokardinala.',
      notes: ['w13/3.1/p3/s1', 'w13/3.1/p4/s1'],
      steps: [
        {
          head: 'Ibilbidea',
          text: 'Beheko gorputz adarretako odola [[sacro:zain iliako primitiboetatik]] beheko kabara heltzen da; kaba abdomenetik gora doa, diafragma zeharkatzen du eta eskuineko aurikulara iristen da.',
          beat: 0,
          notes: ['w13/3.1/p3/s2'],
        },
        {
          head: 'Goian: gibel segmentua',
          text: 'Goiko segmentua [[vit:gibel segmentua]] (gibel-bihotzeko segmentua) da, eta [[vit:eskuineko hodi hepatokardiakotik]] sortzen da. Hara heltzen da bena portatik gibelera sartu den odola.',
          beat: 1,
          notes: ['w13/3.1/p5/s1-s2'],
        },
        {
          head: 'Kardinal azpikoen arteko zubia',
          text: 'Eskuineko eta ezkerreko [[sub:kardinal azpiko zainen]] artean [[k:anastomosi]] bat agertzen da, ezkerreko zainetako odola eskuinekoetara eramateko.',
          beat: 2,
          notes: ['w13/3.1/p6/s1'],
        },
        {
          head: 'Ezkerreko kardinal azpikoa',
          text: 'Anastomositik → [[sub:ezkerreko giltzurrun zaina]]. Ezkerreko kardinal azpikoaren urrutiko ataletik → [[sub:ezkerreko zain gonadala]] [[u:(obulutegikoa edo barrabilekoa), eskuineko kardinal azpikora heltzen dena]]. Hurbileko atala → [[x:desagertzen da]].',
          beat: 3,
          notes: ['w13/3.1/p6/s2', 'w13/3.1/p7/s1-s2', 'w13/3.1/p8/s1'],
        },
        {
          head: 'Eskuineko kardinal azpikoa',
          text: '[[sub:Eskuineko kardinal azpiko zainetik]] → [[k:beheko bena kabaren giltzurrun segmentua]].',
          beat: 4,
          notes: ['w13/3.1/p8/s1'],
        },
      ],
      exam: [
        'Gibel segmentua ← eskuineko hodi hepatokardiakoa (zain bitelinoa).',
        'Kardinal azpikoen zubia → ezkerreko giltzurrun zaina; ezkerreko azpikoaren urrutiko atala → ezkerreko zain gonadala; eskuineko azpikoa → giltzurrun segmentua.',
      ],
      ask: [
        ['Nondik sortzen da ezkerreko giltzurrun zaina?', 'Kardinal azpiko zainen arteko anastomositik.'],
        ['Nondik sortzen da ezkerreko zain gonadala?', 'Ezkerreko kardinal azpiko zainaren urrutiko ataletik.'],
      ],
      figures: [{ file: 'irudia-3.jpg', caption: 'A: kardinal azpikoen anastomosia, ezkerreko giltzurrun b. eta gonadala. B: gibel, giltzurrun eta sakrokardinal segmentuak.' }],
    },
    {
      kind: 'slide',
      id: 'beheko-kaba-2',
      section: '3.1',
      title: 'Beheko kaba (II): sakrokardinalak eta fusioa',
      stage: 'beheko-kaba',
      lead: 'Behean, sakrokardinalen arteko zubitik eta eskuineko sakrokardinaletik sortzen dira iliakoak eta kabaren beheko segmentua. Gero hiru segmentuak fusionatzen dira kaba bakar batean.',
      steps: [
        {
          head: 'Sakrokardinalen arteko zubia',
          text: 'Eskuineko eta ezkerreko [[sacro:zain sakrokardinalen]] artean beste [[k:anastomosi]] bat agertzen da.',
          beat: 5,
          notes: ['w13/3.1/p9/s1'],
        },
        {
          head: 'Zer sortzen da',
          text: 'Anastomositik → [[sacro:ezkerreko zain iliako primitiboa]]. Eskuineko sakrokardinalaren urrutiko ataletik → [[sacro:eskuineko zain iliako primitiboa]]; hurbileko ataletik → [[k:beheko bena kabaren segmentu sakrokardinala]].',
          beat: 6,
          notes: ['w13/3.1/p9/s2', 'w13/3.1/p10/s1', 'w13/3.1/p11/s1'],
        },
        {
          head: 'Iliakoak elkartzen dira',
          text: 'Bi zain iliako primitiboak elkartu eta beheko kabarekin jarraitzen dute (eskuineko sakrokardinalaren hurbileko atalarekin): hala eratzen da kabaren atal sakrokardinala. Iliako komunera ezkerreko eta eskuineko zain iliakoak heltzen dira.',
          beat: 7,
          notes: ['w13/3.1/p12/s1-s2'],
        },
        {
          head: 'Hiru segmentuak fusionatzen dira',
          text: 'Beheko kabaren [[k:hiru segmentuak fusionatzen dira]]: gibel segmentua (goian) giltzurrun segmentuarekin (erdian), eta hau segmentu sakrokardinalarekin (behean).',
          beat: 8,
          notes: ['w13/3.1/p13/s1-s2'],
        },
        {
          head: 'Zer heltzen da beheko kabara',
          text: 'Zain iliako primitiboak (barneko eta kanpoko iliakoak haietan bukatzen dira), abdomeneko errai batzuetako odola (giltzurrunetakoa…) eta beheko zain lunbarrak. Kaba eskuineko aurikularen atzeko pareta lisora heltzen da. Eta gogoratu: [[vit:portako odola]] gibel barneko plexutik pasatu eta eskuineko hodi hepatokardiakora (gibel segmentua) doa; beraz, hura ere beheko kabara iristen da.',
          beat: 9,
          notes: ['w13/3.1/p14/s1-s4'],
        },
      ],
      exam: [
        'Sakrokardinalen zubia → ezkerreko iliako primitiboa. Eskuineko sakrokardinala: urrutiko atala → eskuineko iliako primitiboa; hurbilekoa → segmentu sakrokardinala.',
        'Beheko kaba = gibel segmentua (eskuineko hodi hepatokardiakoa) + giltzurrun segmentua (eskuineko kardinal azpikoa) + segmentu sakrokardinala (eskuineko sakrokardinala), fusionatuta: hiruak ESKUINEKOAK.',
      ],
      ask: [
        ['Nondik sortzen da ezkerreko zain iliako primitiboa?', 'Zain sakrokardinalen arteko anastomositik.'],
        ['Zein dira beheko kabaren hiru segmentuak, goitik behera?', 'Gibel segmentua, giltzurrun segmentua eta segmentu sakrokardinala.'],
      ],
      figures: [{ file: 'irudia-3.jpg', caption: 'B: beheko kabaren gibel segmentua, giltzurrun s. eta segmentu sakrokardinala.' }],
    },
    {
      kind: 'slide',
      id: 'sinu-koronarioa',
      section: '3.1',
      title: 'Eskuineko aurikula: balbulak eta sinu koronarioa',
      stage: 'sinu-koronarioa',
      lead: 'Eskuineko aurikulara bi kabak eta sinu koronarioa heltzen dira, bakoitza bere sarrerarekin. Sinu koronarioa zain sinuaren ezkerreko luzapenetik dator (apunteetan, aurten aipatu gabe).',
      steps: [
        {
          head: 'Sarrerak eta balbulak',
          text: '[[k:Beheko bena kabaren]] sarrera zuloan balbula bat dago, [[k:eskuineko zain balbulatik]] sortua. Horiez gain, eskuineko aurikulara [[sinus:sinu koronarioa]] ere heltzen da, beste balbula batekin.',
          beat: 2,
          notes: ['w13/3/p5/s2-s3'],
        },
        {
          head: 'Ezkerreko luzapena txikitzen da',
          text: 'Ezkerreko eta eskuineko zainen arteko anastomosien ondorioz, zain sinuaren [[sinus:ezkerreko luzapenak]] garrantzia galtzen du eta odol osoa eskuineko luzapenera doa.',
          beat: 0,
          notes: ['w13/3.1/p15/s1'],
        },
        {
          head: 'Zer geratzen da',
          text: 'Baina ez da guztiz desagertzen: bi egitura sortzen dira, [[sinus:sinu koronarioa]] (atzeko paretako zain berezi bat) eta hara heltzen den [[sinus:ezkerreko aurikularen zain laprana]].',
          beat: 1,
          notes: ['w13/3.1/p15/s2-s3'],
        },
        {
          head: 'Bi balbula, balbula benoso batetik',
          text: 'Eskuineko aurikula deskribatzean ikusi zen bezala, behean [[k:eskuineko balbula benosotik]] bi balbula sortzen dira: beheko bena kabarena eta sinu koronarioarena. Sinu koronarioa ere eskuineko aurikulan irekitzen da.',
          beat: 2,
          notes: ['w13/3.1/p15/s4-s5'],
        },
      ],
      exam: [
        'Eskuineko aurikulan: beheko kabaren sarrerako balbula (eskuineko zain balbulatik) eta sinu koronarioaren balbula.',
        '[[u:Zain sinuaren ezkerreko luzapena → sinu koronarioa + ezkerreko aurikularen zain laprana.]]',
      ],
      ask: [
        ['Nondik sortzen da beheko kabaren sarrerako balbula?', 'Eskuineko zain balbulatik.'],
        ['[[u:Zer bi egitura sortzen dira zain sinuaren ezkerreko luzapenetik?]]', 'Sinu koronarioa eta ezkerreko aurikularen zain laprana.'],
      ],
    },
    {
      kind: 'slide',
      id: 'goiko-kaba',
      section: '3.2',
      title: 'Goiko kaba eta zain brakiozefalikoak',
      stage: 'goiko-kaba',
      lead: 'Goiko kaba eskuineko kardinal komunetik eta eskuineko aurreko kardinalaren hurbileko ataletik sortzen da. Lepoko zubi batek ezkerreko odola eskuinera darama: ezkerreko zain brakiozefalikoa.',
      notes: ['w13/3.2/p3/s1'],
      steps: [
        {
          head: 'Aurreko kardinalen arteko zubia',
          text: 'Ezkerreko eta eskuineko [[ant:aurreko kardinalen]] artean [[k:anastomosi]] bat sortzen da. Hortik garatzen dira bi zain brakiozefalikoak:',
          beat: 1,
          notes: ['w13/3.2/p4/s1-s2'],
        },
        {
          head: 'Ezkerreko zain brakiozefalikoa',
          text: 'Zubitik → [[ant:ezkerreko zain brakiozefalikoa]] ([[u:odola ezkerretik eskuinera darama]]). Bi zain nagusi heltzen zaizkio: [[ant:ezkerreko barneko jugularra]], ezkerreko aurreko kardinalaren urrutiko ataletik sortua, buruaren [[u:eta aurpegiaren]] ezkerreko aldeko odola hartzen duena; eta [[k:ezkerreko zain subklabioa]] [[u:(lepauztaipekoa)]], ezkerreko goiko gorputz adarraren hastapenean sortua, gorputz adar horretako odola hartzen duena.',
          beat: 3,
          notes: ['w13/3.2/p5/s1-s2', 'w13/3.2/p6/s1-s2', 'w13/3.2/p7/s1-s2'],
        },
        {
          head: 'Eskuineko zain brakiozefalikoa',
          text: 'Hau ere bi zainek osatzen dute: [[ant:eskuineko barneko jugularra]], eskuineko aurreko kardinalaren urrutiko ataletik, eta [[k:eskuineko zain subklabioa]] [[u:(lepauztaipekoa)]], eskuineko goiko gorputz adarretik irten eta barneko jugularrera heltzen dena.',
          beat: 4,
          notes: ['w13/3.2/p8/s1', 'w13/3.2/p9/s1', 'w13/3.2/p10/s1-s2'],
        },
        {
          head: 'Goiko bena kaba: bi jatorri',
          text: 'Bi brakiozefalikoak elkartzean [[k:goiko bena kabaren enborra]] hasten da. Enborrak bi jatorri ditu: [[ant:eskuineko kardinal komuna]] eta [[ant:eskuineko aurreko kardinalaren hurbileko atala]].',
          beat: 5,
          notes: ['w13/3.2/p10/s3-s4'],
        },
        {
          head: 'Bi atal',
          text: 'Goiko kaban bi atal bereizten dira: [[ant:hasierako atala]], eskuineko aurreko kardinaletik sortua, eta [[ant:bukaerako atala]], eskuineko kardinal komunetik.',
          beat: 7,
          notes: ['w13/3.2/p10/s7', 'w13/3.2/p11/s1', 'w13/3.2/p12/s1'],
        },
        {
          head: 'Gainera: kanpoko jugularrak',
          text: 'Kanpoko zain jugularrak aurpegiko zain sare batetik sortzen dira (ezkerrekoa eta eskuinekoa), eta subklabioetan bukatzen dira.',
          beat: 6,
          notes: ['w13/3.2/p10/s5-s6'],
        },
      ],
      exam: [
        'Aurreko kardinalen zubia → ezkerreko zain brakiozefalikoa.',
        'Barneko jugularrak = aurreko kardinalen urrutiko atalak.',
        'Goiko kabaren enborra = eskuineko kardinal komuna + eskuineko aurreko kardinalaren hurbileko atala.',
      ],
      ask: [
        ['Nondik sortzen da ezkerreko zain brakiozefalikoa?', 'Aurreko kardinalen arteko anastomositik.'],
        ['Zein bi jatorri ditu goiko bena kabak?', 'Eskuineko aurreko kardinalaren hurbileko atala eta eskuineko kardinal komuna.'],
      ],
      figures: [{ file: 'irudia-3.jpg', caption: 'A: aurreko kardinalen arteko anastomosia. B: ezkerreko b. brakiozefalikoa eta goiko kaba b.' }],
    },
    {
      kind: 'slide',
      id: 'jakin-beharrekoa',
      section: '3.2',
      title: 'Jakin beharrekoa: zer heltzen da kaba bakoitzera',
      stage: 'laburpena',
      lead: 'Apunteek «jakin beharrekoa» deitzen diote: zain garrantzitsuenak, zer heltzen den kaba bakoitzera eta zein ataletatik eratzen den beheko kaba.',
      notes: ['w13/3.2/p13/s1'],
      steps: [
        {
          head: 'Goiko bena kabara',
          text: 'Heltzen diren zainik garrantzitsuenak: [[ant:eskuineko eta ezkerreko zain brakiozefalikoak]] eta [[supra:azigos zaina]].',
          beat: 0,
          notes: ['w13/3.2/p14/s1-s2'],
        },
        {
          head: 'Beheko bena kabara',
          text: 'Beheko gorputz adarretako zain odol guztia, zain desberdinetatik: [[sacro:iliakoak]], [[vit:porta]] (gibeletik), abdomeneko errai desberdinetakoa…',
          beat: 1,
          notes: ['w13/3.2/p15/s1'],
        },
        {
          head: 'Behin betiko beheko kabaren atalak',
          text: '[[sacro:Atal sakrokardinala]] (hortik ezkerreko eta eskuineko zain iliako primitiboak), [[sub:giltzurrun atala]] (eskuineko kardinal azpiko zainetik) eta [[vit:gibel atala]] (eskuineko hodi hepatokardiakotik).',
          beat: 2,
          notes: ['w13/3.2/p17/s1', 'w13/4.1.2/p3/s9'],
        },
      ],
      exam: [
        '[[u:Goiko kabara: bi zain brakiozefalikoak eta azigos zaina.]]',
        '[[u:Beheko kabara: beheko gorputz adarretako odol guztia (iliakoak), porta (gibeletik) eta abdomeneko erraiak.]]',
      ],
      ask: [['[[u:Zein zain nagusi heltzen dira goiko bena kabara?]]', 'Bi zain brakiozefalikoak eta azigos zaina.']],
    },
    { kind: 'recap', id: 'errepasoa-3', recap: 'r-3' },

    // ——————————————————————————————— 4 ———————————————————————————————
    {
      kind: 'slide',
      id: 'jaio-aurretik-1',
      section: '4.1.1',
      title: 'Jaio aurretik (I): odol oxigenatuaren bidea',
      stage: 'jaio-aurretik',
      lead: 'Karenako odol oxigenatuak bi lasterbide hartzen ditu: hodi benosoak gibela saihesten du, eta zulo obalak eskuineko aurikulatik ezkerrekora pasatzen du. Bidean hainbat aldiz nahasten da.',
      steps: [
        {
          head: 'Karenatik hodi benosora',
          text: 'Karenatik itzultzen den [[umb:odol oxigenatua]] ([[n:%80]] inguruko saturazioa) [[umb:ezkerreko zilborreko zainetik]] dator. Gehiena gibelaren azaleko [[k:hodi benosotik]] pasatzen da ([[u:hodi hepatokardiakoan barneratzen da]]), eta hortik beheko bena kabara (garapenaren amaieran hodi hepatokardiakoa kabaren segmentu hepatikoa bihurtzen da).',
          beat: 1,
          notes: ['w13/4.1.1/p3/s1-s2', 'w13/4.1.1/p3/s5'],
        },
        {
          head: 'Gibelean, zati txiki bat',
          text: 'Odol kantitate txiki bat, gibelaren mailara heltzean, [[k:gibel barneko plexura]] sartzen da, eta han portatik datorren odolarekin nahasten da.',
          beat: 1,
          notes: ['w13/4.1.1/p3/s3-s4'],
        },
        {
          head: 'Nahasketak',
          text: 'Beheko kabatik [[k:zain odola]] ere igotzen denez (giltzurrunetatik, adibidez), [[k:odol nahasketa]] gertatzen da: zilborreko odol oxigenatua + beheko kabako oxigeno gutxikoa. [[vit:Bena portako]] odol desoxigenatuarekin eta gibeletik pasatzen denarekin ere nahasten da. Ondorioz oxigeno kontzentrazioa jaisten da.',
          beat: 3,
          notes: ['w13/4.1.1/p3/s6-s8'],
        },
        {
          head: 'Zulo obala',
          text: 'Nahastutako odola beheko kabatik [[k:eskuineko aurikulara]] heltzen da. Gehiena (ez osoa) aurikula arteko trenkadatik pasatzen da, [[k:zulo obala]] zeharkatuz, [[k:ezkerreko aurikulara]]. Han biriketatik datorren odol desoxigenatu kopuru txiki batekin nahasten da (birikak ez dira oraindik funtzionatzen ari).',
          beat: 4,
          notes: ['w13/4.1.1/p3/s9-s10'],
        },
        {
          head: 'Ezkerreko bentrikulua eta aorta',
          text: 'Ezkerreko zulo aurikulobentrikularretik [[k:ezkerreko bentrikulura]], eta hortik [[k:aortatik]] (goranzkoa, makoa, beheranzkoa) gorputz osora. [[k:Miokardioa eta entzefaloa]] nahiko ondo oxigenatuta daude, aortaren lehen adarrek hornitzen dituztelako.',
          beat: 5,
          notes: ['w13/4.1.1/p3/s11-s12'],
        },
      ],
      exam: [
        'Bidea: ezkerreko zilborreko zaina (%80) → hodi benosoa → hodi hepatokardiakoa → beheko kaba → eskuineko aurikula → zulo obala → ezkerreko aurikula → ezkerreko bentrikulua → aorta.',
        'Bidean nahasten da: beheko kabako eta portako odolarekin, eta biriketako odol apurrarekin.',
      ],
      ask: [
        ['Zenbatekoa da karenatik datorren odolaren saturazioa?', '%80 inguru.'],
        ['Zergatik daude ondo oxigenatuta miokardioa eta entzefaloa?', 'Aortaren lehen adarrek hornitzen dituztelako.'],
      ],
      figures: [{ file: 'irudia-4.jpg', caption: 'Ezkerrean, jaio aurreko zirkulazioa: hodi benosoa, zulo obala, hodi arteriosoa eta zilborreko arteriak.' }],
    },
    {
      kind: 'slide',
      id: 'jaio-aurretik-2',
      section: '4.1.2',
      title: 'Jaio aurretik (II): hodi arteriosoa eta zilbor arteriak',
      stage: 'jaio-aurretik',
      lead: 'Eskuineko aurikulan geratzen den odolak birikak saihesten ditu hodi arteriosotik, eta zilbor arteriek odol nahastua karenara itzultzen dute.',
      steps: [
        {
          head: 'Eskuinean geratzen dena',
          text: 'Beheko kabaren odol guztia ez da ezkerreko aurikulara iristen (beheko gorputz adarretako eta giltzurrunetako zain odola da, saturazio baxukoa). Kantitate txiki bat eskuineko aurikulan geratzen da, [[k:septum secundumaren beheko atalak]] ez duelako uzten ezkerrera pasatzen, eta han [[k:goiko bena kabako]] odol desoxigenatuarekin nahasten da.',
          beat: 6,
          notes: ['w13/4.1.2/p3/s1-s4'],
        },
        {
          head: 'Eskuineko bentrikulua',
          text: 'Odol hori eskuineko zulo aurikulobentrikularretik [[k:eskuineko bentrikulura]] pasatzen da, eta [[k:birika enborretik]] irteten da.',
          beat: 7,
          notes: ['w13/4.1.2/p3/s5'],
        },
        {
          head: 'Hodi arteriosoa',
          text: 'Jaio aurretik biriketako odol hodietan [[k:erresistentzia handia]] dago: odol gutxi heltzen da biriketara. Gehiena [[shunts:hodi arteriosotik]] aortara pasatzen da, eta aortatik jaisten den odolarekin nahasten da.',
          beat: 8,
          notes: ['w13/4.1.2/p3/s6-s7'],
        },
        {
          head: 'Beheranzko aorta: oxigeno gutxiago',
          text: 'Odol oxigenatuena aortaren [[k:lehen adarretatik]] goiko egituretara (burua…) doa. Beherantz doana hodi arteriosoko odolarekin nahasten da, eta saturazioa asko jaisten da.',
          beat: 9,
          notes: ['w13/4.1.2/p3/s8-s9'],
        },
        {
          head: 'Zilbor arteriak',
          text: 'Horregatik [[shunts:zilborreko arterietako]] odolak (aortaren aurreko paretatik sortuak) saturazio askoz baxuagoa du: [[n:%58]] inguru, edo apur bat gutxiago. Odol hori karenara itzultzen da berriro oxigenatzeko.',
          beat: 10,
          notes: ['w13/4.1.2/p3/s10-s11'],
        },
        {
          head: 'Zilbor arterien jatorria aldatzen da',
          text: 'Hasieran zilbor arteriak aortatik zuzenean irteten dira; gero gerriko [[n:5. arteria segmentuetatik]] irteten den arteria iliako komunaren barneko adarrekin kontaktatzen dute, eta odolak bide hori egiten du karenara.',
          beat: 11,
          notes: ['w13/4.1.2/p3/s12'],
        },
      ],
      exam: [
        'Hodi arteriosoa: birika enborra → aorta (birikak saihesten ditu, erresistentzia handia dutelako).',
        'Zilbor arteriak: %58 inguruko saturazioa, karenara itzultzen dira.',
      ],
      ask: [
        ['Zergatik heltzen da odol gutxi biriketara jaio aurretik?', 'Biriketako odol hodietan erresistentzia handia dagoelako.'],
        ['Zenbatekoa da zilbor arterietako odolaren saturazioa?', '%58 inguru (edo apur bat gutxiago).'],
      ],
      figures: [{ file: 'irudia-4.jpg', caption: 'Ezkerrean: hodi arteriosoa birika enborretik aortara, eta zilborreko arteriak karenara.' }],
    },
    {
      kind: 'slide',
      id: 'jaiotza-1',
      section: '4.2',
      title: 'Jaiotzean (I): zilbor hodiak lotailu bihurtzen dira',
      stage: 'jaiotza',
      lead: 'Jaiotzean birika zirkulazioa hasten da eta lau aldaketa nagusi gertatzen dira. Lehenengoak zilborreko hodiak ixtea dira: arteriak eta zaina lotailu bihurtzen dira.',
      notes: ['w13/4.2/p3/s1'],
      steps: [
        {
          head: 'Zilbor arteriak ixten dira',
          text: 'Jaio eta [[n:2–3 minutura]] zilbor arterien paretako muskulu lisoak uzkurtzen dira eta [[shunts:zilborreko arteriak]] ixten dira: itxiera funtzionala. Itxiera fisikoa beranduago gertatzen da ([[n:hiru hilabete]] inguru jaio ondoren).',
          beat: 1,
          notes: ['w13/4.2/p4/s1-s2'],
        },
        {
          head: 'Arterien bi atalak',
          text: 'Urrutiko atala → [[k:erdialdeko zilborreko lotailuak]] (fibrosiz, jaio osteko hilabeteetan). Hurbileko atala irekita geratzen da → [[k:goiko gernu maskuriaren arteriak]], barneko arteria iliakoen zatiak.',
          beat: 3,
          notes: ['w13/4.2/p5/s1', 'w13/4.2/p6/s1'],
        },
        {
          head: 'Zilborreko zaina eta hodi benosoa',
          text: 'Arteriak baino apur bat beranduago (hurrengo minutuetan) [[umb:ezkerreko zilborreko zaina]] eta haren jarraipena den [[umb:hodi benosoa]] ixten dira, eta lotailu bihurtzen dira: zaina → [[k:gibelaren lotailu borobila]] (gibeletik zilborrera); hodi benosoa → [[k:gibelaren lotailu benosoa]] (gibelaren azalean).',
          beat: 5,
          notes: ['w13/4.2/p7/s1-s2', 'w13/4.2/p8/s1-s2', 'w13/4.2/p9/s1'],
        },
      ],
      exam: [
        'Zilbor arteriak: urrutiko atala → erdialdeko zilborreko lotailuak; hurbilekoa → goiko gernu maskuriaren arteriak.',
        'Ezkerreko zilborreko zaina → gibelaren lotailu borobila; hodi benosoa → lotailu benosoa.',
      ],
      ask: [
        ['Zer bihurtzen da ezkerreko zilborreko zaina?', 'Gibelaren lotailu borobila.'],
        ['Zer geratzen da zilbor arterien hurbileko ataletik?', 'Goiko gernu maskuriaren arteriak.'],
      ],
      figures: [{ file: 'irudia-4.jpg', caption: 'Eskuinean, jaio ondoren: gibelaren lotailu borobila, lotailu arteriosoa, goiko gernu-arteria eta erdialdeko zilborreko lotailua.' }],
    },
    {
      kind: 'slide',
      id: 'jaiotza-2',
      section: '4.2',
      title: 'Jaiotzean (II): hodi arteriosoa eta zulo obala',
      stage: 'jaiotza',
      lead: 'Bihotzaren ondoko bi lasterbideak ere ixten dira: hodi arteriosoa lotailu bihurtzen da, eta zulo obala presioz ixten da, poliki.',
      steps: [
        {
          head: 'Hodi arteriosoa',
          text: '[[shunts:Hodi arteriosoa]] ixten da eta [[k:lotailu arteriosoa]] bihurtzen da [[n:hirugarren hilabeterako]]. Haren inguruan [[k:ezkerreko nerbio laringeo atzerakaria]] dago. Ondorioz birika arteriaren eta aortaren arteko komunikazioa eteten da.',
          beat: 6,
          notes: ['w13/4.2/p10/s1-s3'],
        },
        {
          head: 'Zulo obala ixten da',
          text: 'Birika zirkulazioa hastean [[k:ezkerreko aurikularen presioa]] asko handitzen da (odol oxigenatua heltzen zaio), eta [[k:zulo obalaren balbula]] (septum primumaren beheko aldetik sortua) [[k:septum secundumaren]] aurka bultzatzen du.',
          beat: 7,
          notes: ['w13/4.2/p11/s1'],
        },
        {
          head: 'Fusioa: urtebete',
          text: 'Septum primuma eta secunduma poliki fusionatzen dira (ez da bat-batekoa) eta aurikulen arteko komunikazioa ixten da. Prozesuak [[n:urtebete]] inguru irauten du.',
          beat: 8,
          notes: ['w13/4.2/p11/s2-s3'],
        },
        {
          head: 'Ez beti',
          text: 'Hala ere, kasuen [[n:%20an]] komunikazioa iragazkor geratzen da: odol apur bat (oso gutxi) pasa daiteke eskuineko aurikulatik ezkerrekora.',
          beat: 9,
          notes: ['w13/4.2/p11/s4'],
        },
      ],
      exam: [
        'Hodi arteriosoa → lotailu arteriosoa (hirugarren hilabeterako); inguruan ezkerreko nerbio laringeo atzerakaria.',
        'Zulo obala: ezkerreko aurikulan presioa igo → balbula septum secundumaren aurka → fusioa urtebete ingurutan; %20an iragazkor geratzen da.',
      ],
      ask: [
        ['Zein nerbio dago lotailu arteriosoaren inguruan?', 'Ezkerreko nerbio laringeo atzerakaria.'],
        ['Kasuen zenbatean geratzen da zulo obala iragazkor?', '%20an.'],
      ],
      figures: [{ file: 'irudia-4.jpg', caption: 'Eskuinean: zulo obala itxita eta lotailu arteriosoa.' }],
    },
    {
      kind: 'slide',
      id: 'jaio-ondoren',
      section: '4.3',
      title: 'Jaio ondoren: zirkulazio heldua',
      stage: 'jaio-ondoren',
      lead: 'Lasterbide guztiak itxita, odolak bi zirkuitu egiten ditu: zain odola biriketara doa, eta odol oxigenatua ezkerreko bihotzetik aortara.',
      steps: [
        {
          head: 'Zain odola biriketara',
          text: 'Gorputzeko zain odol guztia [[k:goiko eta beheko bena kaben]] bidez eskuineko aurikulara heltzen da; eskuineko zulo aurikulobentrikularretik [[k:eskuineko bentrikulura]]; eta [[k:birika arteriaren]] eskuineko eta ezkerreko arterietatik biriketara, oxigenatzeko.',
          beat: 2,
          notes: ['w13/4.3/p3/s1-s3'],
        },
        {
          head: 'Odol oxigenatua aortara',
          text: 'Oxigenatuta, [[n:lau]] [[k:birika zainetatik]] ezkerreko aurikulara itzultzen da; ezkerreko zulo aurikulobentrikularretik ezkerreko bentrikulura; eta [[k:aortatik]] (goranzkoa, makoa, beheranzkoa) eta haren adarretatik gorputzeko ehun eta atal guztietara.',
          beat: 4,
          notes: ['w13/4.3/p3/s4-s5'],
        },
        {
          head: 'Aortaren irteera',
          text: 'Aortaren irteeran [[n:3]] balbaz osatutako balbula bat dago; alboetan [[k:Valsalvaren sinuak]]. Sinuen paretetatik [[k:arteria koronarioak]] (eskuinekoa eta ezkerrekoa) irteten dira; aorta makotik, berriz, arteria brakiozefalikoa eta ezkerreko arteria karotida komuna.',
          beat: 6,
          notes: ['w13/4.3/p4/s1-s2'],
        },
        {
          head: 'Oxigenoa bidean galtzen da',
          text: 'Arteria koronarioetan saturazioa oso altua da, eta horri esker [[k:miokardioa eta entzefaloa]] ondo hornitzen dira. Organo horietan oxigeno apur bat geratzen denez, beheranzko aortako odola gero eta pobreagoa da. Oxigenoa galdu ondoren, zainek berriro eskuineko aurikulara daramate odola (batez ere bi kaben bidez).',
          beat: 7,
          notes: ['w13/4.3/p4/s3-s4', 'w13/4.3/p5/s1'],
        },
        {
          head: 'Jaioberri zianotikoak',
          text: 'Jaioberriak askotan [[k:zianotikoak]] (urdinak) dira, aurikula arteko trenkada ez delako guztiz ixten eta odola nahasten delako. Hala ere komunikazioa txikia da eta odol gutxi nahasten da.',
          beat: 8,
          notes: ['w13/4.3/p6/s1-s2'],
        },
      ],
      exam: [
        'Zain odola: kabak → eskuineko aurikula → eskuineko bentrikulua → birika arteria → birikak.',
        'Odol oxigenatua: 4 birika zain → ezkerreko aurikula → ezkerreko bentrikulua → aorta.',
        '[[u:Arteria koronarioak aortaren irteerako Valsalvaren sinuetatik irteten dira.]]',
      ],
      ask: [
        ['Zenbat birika zainetatik itzultzen da odol oxigenatua ezkerreko aurikulara?', 'Lau birika zainetatik.'],
        ['Zergatik dira askotan zianotikoak jaioberriak?', 'Aurikula arteko trenkada ez delako guztiz ixten eta odola nahasten delako.'],
      ],
      figures: [{ file: 'irudia-4.jpg', caption: 'Eskuinean, jaio osteko zirkulazioa.' }],
    },
    { kind: 'recap', id: 'errepasoa-4', recap: 'r-4' },

    // ——————————————————————————————— 5 ———————————————————————————————
    {
      kind: 'slide',
      id: 'linfa',
      section: '5',
      title: 'Linfa sistema',
      stage: 'linfa',
      lead: 'Linfa zakuak eta linfa hodiak alboko mesodermoaren errai orritik garatzen dira. Linfa guztia kiloren zisternan biltzen da eta hodi toraxikotik ezkerreko lotura yugulosubklabikoan isurtzen da.',
      notes: ['w13/5/p3/s1'],
      steps: [
        {
          head: 'Goian: bi zaku jugular',
          text: 'Buruko, lepoko, enborreko eta goiko gorputz adarretako [[lymph:linfa hodiak]] jugular inguruko [[k:bi linfa zaku jugularretara]] heltzen dira.',
          beat: 1,
          notes: ['w13/5/p4/s1-s2'],
        },
        {
          head: 'Abdomenean: lau zaku',
          text: 'Beheko gorputz adarretako eta abdomeneko linfa hodiak beste [[n:4]] [[k:zaku linfatikotara]] heltzen dira: [[k:peritoneo atzeko linfa zakua]] (peritoneoaren atzean); [[k:kiloren zisterna]] (Pecquet zisterna; abdomenean, garrantzitsuena); eta [[k:bi atzeko linfa zakuak]], eskuinekoa eta ezkerrekoa (barneko eta kanpoko zain iliakoak batzen diren eskualdeetan).',
          beat: 5,
          notes: ['w13/5/p5/s1', 'w13/5/p6/s1', 'w13/5/p7/s1', 'w13/5/p8/s1-s2', 'w13/5/p11/s1'],
        },
        {
          head: 'Hodi toraxikoak',
          text: 'Zaku guztietako linfa [[k:kiloren zisternara]] bideratzen da, eta hortik bi linfa hodi nagusi igotzen dira: [[lymph:hodi toraxikoak]]. Garapenean bakarra mantentzen da: [[k:toraxeko linfa hodia]].',
          beat: 7,
          notes: ['w13/5/p9/s1-s2'],
        },
        {
          head: 'Zainetara itzultzen da',
          text: 'Hodi toraxikoak diafragma zeharkatu, mediastinotik gora egin eta ezkerrera jotzen du, [[k:ezkerreko lotura yugulosubklabikoan]] irekitzeko: ezkerreko zain jugularra eta ezkerreko zain subklabioa elkartzen diren puntuan.',
          beat: 9,
          notes: ['w13/5/p10/s1-s2'],
        },
      ],
      exam: [
        '[[u:Linfa zakuak: 2 jugular + abdomenean 4 (peritoneo atzekoa, kiloren zisterna —garrantzitsuena— eta 2 atzeko).]]',
        '[[u:Kiloren zisterna → bi hodi toraxiko → bakarra geratzen da → ezkerreko lotura yugulosubklabikoa.]]',
      ],
      ask: [
        ['[[u:Zein da linfa zakurik garrantzitsuena?]]', 'Kiloren (Pecquet) zisterna, abdomenean.'],
        ['[[u:Non isurtzen da hodi toraxikoa?]]', 'Ezkerreko lotura yugulosubklabikoan (ezkerreko jugularra + ezkerreko subklabioa).'],
      ],
    },
    { kind: 'recap', id: 'errepasoa-5', recap: 'r-5' },
  ],
};
