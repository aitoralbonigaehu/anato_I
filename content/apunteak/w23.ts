import type { Deck } from './types';

/**
 * Topic 21 (the ear, internal id 23) as study slides. Source: content/notes-text/w23.ts,
 * one slide per simulator stage, every citable sentence cited. Blue sentences (not mentioned
 * in class this year) sit in their own steps or are marked [[u:…]] inline.
 */
export const DECK_23: Deck = {
  week: 23,
  title: 'Belarria',
  sections: [
    { number: '1', title: 'Sarrera' },
    { number: '2', title: 'Barneko belarria' },
    { number: '2.1', title: 'Barneko belarriaren egitura ezberdinen sorrera' },
    { number: '2.1.1', title: 'Sakulu-atala: koklea-hodia' },
    { number: '2.1.2', title: 'Utrikulu-atala: hodi erdizirkularrak' },
    { number: '3', title: 'Bitarteko belarria' },
    { number: '3.1', title: 'Tinpano kutxa' },
    { number: '4', title: 'Kanpoko belarria' },
    { number: '4.1', title: 'Belarriaren pabiloia' },
  ],
  items: [
    // ——————————————————————————————— 1 ———————————————————————————————
    {
      kind: 'slide',
      id: 'sarrera',
      section: '1',
      title: 'Belarria: hiru atal',
      stage: 'sarrera',
      lead: '[[u:Belarria entzumenaren eta orekaren organoa da.]] [[n:Hiru]] atal ditu: kanpoko belarria, tarteko belarria eta barneko belarria.',
      notes: ['w23/1/p3/s1-s2'],
      steps: [
        {
          head: 'Hiru atal',
          text: 'Belarria kanpotik barnera [[n:3]] ataletan banatzen da: kanpoko belarria, tarteko belarria eta barneko belarria.',
          beat: 0,
          notes: ['w23/1/p3/s2'],
        },
        {
          head: 'Kanpoko belarria',
          text: 'Kanpoaldean [[ecto:pabiloia]] eta [[ecto:kanpoko entzumen hodia]] daude; [[k:tinpano mintza]] da kanpoko eta tarteko belarrien arteko muga.',
          beat: 1,
          notes: ['w23/1/p4/s1'],
        },
        {
          head: 'Tarteko belarria',
          text: 'Bertan [[endo:tinpano kutxa]] eta [[crest:hezurtxoak]] (mailua, ingudea eta ointokia) aurkituko ditugu.',
          beat: 2,
          notes: ['w23/1/p5/s1'],
        },
        {
          head: 'Barneko belarria',
          text: 'Barneko belarria [[meso:hezur tenporalaren harkaitzaren]] barnean dago babestuta.',
          beat: 3,
          notes: ['w23/1/p6/s1'],
        },
      ],
      exam: [
        'Hiru atal: kanpokoa (muga: tinpano mintza) · tartekoa (tinpano kutxa + hezurtxoak) · barnekoa (hezur tenporalaren harkaitzaren barnean).',
      ],
      ask: [
        ['Zer da kanpoko eta tarteko belarrien arteko muga?', 'Tinpano mintza.'],
        ['Non dago barneko belarria?', 'Hezur tenporalaren harkaitzaren barnean.'],
      ],
      figures: [
        { file: 'irudia-10.jpg', caption: 'Eskuineko belarria ebaketa koronalean: kanpoko, tarteko eta barneko belarria.' },
      ],
    },

    // ——————————————————————————————— 2 · 2.1 ———————————————————————————————
    {
      kind: 'slide',
      id: 'entzumen-plakoda',
      section: '2.1',
      title: 'Plakoda, hobitxoa eta xixkua',
      stage: 'entzumen-plakoda',
      lead: '[[n:4. astearen hasieran]] ([[n:22. egunean]]) [[ecto:azaleko ektodermotik]] sortzen da barneko belarriaren hasikina: [[k:plakoda → hobitxoa → xixkua]].',
      steps: [
        {
          head: '22. eguna: entzumen plakoda',
          text: '[[n:4. astearen hasieran]], [[n:22. egunean]], [[ecto:ektodermoko kanpoko azalean]] sakongune edo lodigune bat eratzen hasten da: [[ecto:entzumen plakoda]].',
          beat: 0,
          notes: ['w23/2.1/p3/s1'],
        },
        {
          head: 'Inbaginatu: entzumen hobitxoa',
          text: 'Entzumen plakodaren ektodermoa [[meso:mesenkimarantz]] inbaginatuz doa eta barnean zabaltzen da: [[ecto:entzumen hobitxoa]].',
          beat: 1,
          notes: ['w23/2.1/p3/s2'],
        },
        {
          head: 'Askatu: entzumen xixkua',
          text: 'Azkenik, hobitxoa ektodermotik askatu eta [[ecto:entzumen xixkua]] eratzen da (barneko belarriaren abiapuntua).',
          beat: 2,
          notes: ['w23/2.1/p3/s2'],
        },
        {
          head: 'Gongoil estatoakustikoaren zelulak',
          text: 'Xixkutik zelula berezi batzuk bereizi eta askatzen dira [[crest:gongoil estatoakustikoak]] emateko. Bi motatako zelulek hartzen dute parte: [[ecto:entzumen xixkutik ateratzen diren zelula ektodermikoek]] eta mesenkiman dauden [[crest:gandor neuraleko zelulek]].',
          beat: 3,
          notes: ['w23/2.1/p4/s1-s2', 'w23/2.1/p5/s1', 'w23/2.1/p6/s1'],
        },
        {
          head: 'Dena batera garatzen da',
          text: 'Aldi berean, [[endo:1. faringe poltsa]] hasita dago eta [[ecto:1. arraildura]] ia batuta dago poltsarekin tinpanoa eratzeko.',
          beat: 4,
          notes: ['w23/2.1/p7/s1'],
        },
      ],
      exam: [
        '22. eguna (4. astea): entzumen plakoda (azaleko ektodermoa) → entzumen hobitxoa → entzumen xixkua.',
        'Gongoil estatoakustikoa (VIII): xixkuko zelula ektodermikoak + gandor neuraleko zelulak.',
      ],
      ask: [
        ['Noiz eta zein geruzatatik agertzen da entzumen plakoda?', '4. astearen hasieran (22. egunean), azaleko ektodermotik.'],
        ['Zein bi zelula motak eratzen dute gongoil estatoakustikoa?', 'Entzumen xixkutik bereizten diren zelula ektodermikoek eta gandor neuraleko zelulek.'],
      ],
      figures: [
        { file: 'irudia-3.jpg', caption: '22. eguna (A–C): entzumen-plakoda inbaginatzen, entzumen-hobitxoa, entzumen-xixkua, gongoil estatoakustikoa, faringea eta 1. arraildura.' },
      ],
    },
    {
      kind: 'slide',
      id: 'xixkuaren-atalak',
      section: '2.1',
      title: 'Utrikulua, sakulua eta endolinfa luzakina',
      stage: 'xixkuaren-atalak',
      lead: '[[n:28. egunean]] [[ecto:entzumen xixkutik]] [[ecto:endolinfa luzakina]] ateratzen da eta xixkua bi eremutan banatzen da: [[k:utrikulu atala]] eta [[k:sakulu atala]].',
      steps: [
        {
          head: '28. eguna: endolinfa luzakina',
          text: '[[n:28. egunean]], [[ecto:entzumen xixkuaren]] mutur kranealean luzapen bat ateratzen da: [[ecto:endolinfa luzakina]].',
          beat: 1,
          notes: ['w23/2.1/p7/s2'],
        },
        {
          head: 'Utrikulu eta sakulu atalak',
          text: 'Luzakina luzatzen doan heinean, xixkuan bertan bi eremu bereizten hasten dira: [[ecto:utrikulu atala]] [[u:(alde dortsalean)]] eta [[ecto:sakulu atala]] [[u:(alde bentralean)]].',
          beat: 2,
          notes: ['w23/2.1/p7/s3'],
        },
        {
          head: 'Utrikulua, sakulua eta hodi utrikulusakularra',
          text: '[[u:30–31. egunean]], goikaldean zaku bat dago: [[ecto:utrikulua]] (utrikulu ataletik), eta behekaldean beste zaku bat: [[ecto:sakulua]] (sakulu ataletik). Bien artean komunikabide estu bat: [[k:hodi utrikulusakularra]].',
          beat: 3,
          notes: ['w23/2.1/p7/s5-s6'],
        },
        {
          head: 'Endolinfa hodia eta zakua',
          text: '[[ecto:Endolinfa luzakinetik]] [[k:endolinfa hodia]] sortzen da, eta hodiaren muturrean zabalgune bat: [[k:endolinfa zakua]].',
          beat: 4,
          notes: ['w23/2.1/p7/s7'],
        },
        {
          head: 'Sakonduta: sistema garatuta',
          text: '[[u:Sistema garatuta dagoenean, endolinfa luzakinetik hodi forma duen atal luzea (endolinfa hodia) eta muturreko zabalgunea (endolinfa zakua) ateratzen dira. Utrikulu-ataletik (dortsala) utrikulua, sakulu-ataletik (bentrala) sakulua, eta bien arteko komunikabidea estutuz hodi utrikulusakularra.]]',
          beat: 4,
          notes: ['w23/2.1/p8/s1-s2', 'w23/2.1/p9/s1-s2'],
        },
      ],
      exam: [
        '28. eguna: endolinfa luzakina (mutur kranealean) → endolinfa hodia + endolinfa zakua.',
        'Utrikulu atala (dortsala) → utrikulua · sakulu atala (bentrala) → sakulua · bien artean hodi utrikulusakularra.',
      ],
      ask: [
        ['Zer sortzen da endolinfa luzakinetik?', 'Endolinfa hodia eta, haren muturrean, endolinfa zakua.'],
        ['Zerk lotzen ditu utrikulua eta sakulua?', 'Hodi utrikulusakularrak.'],
      ],
      figures: [
        { file: 'irudia-8.jpg', caption: '28.–30. egunak: entzumen-xixkua, endolinfa-luzakina, utrikulu- eta sakulu-atalak, utrikulua, sakulua eta hodi utrikulusakularra.' },
      ],
    },
    {
      kind: 'slide',
      id: 'labirintoak',
      section: '2.1',
      title: 'Bi labirintoak: endolinfa eta perilinfa',
      stage: 'labirintoak',
      lead: 'Barneko belarrian [[n:bi]] labirinto daude: [[ecto:mintzezko labirintoa]] barnean ([[k:endolinfa]]) eta [[meso:hezurrezko labirintoa]] kanpoan; bien artean [[k:perilinfa]].',
      steps: [
        {
          head: '1. Mintzezko labirintoa',
          text: 'Egitura bigunekin eratua ([[ecto:xixkuaren eratorriak]]); haren barnean [[k:endolinfa]] likidoa aurkituko dugu.',
          beat: 0,
          notes: ['w23/2.1/p10/s1'],
        },
        {
          head: '2. Hezurrezko labirintoa',
          text: '[[meso:Hezurrezko labirintoak]] mintzezko labirintoari [[k:babesa]] ematen dio [[u:(euskarria ere bada)]].',
          beat: 1,
          notes: ['w23/2.1/p10/s2'],
        },
        {
          head: 'Bien artean: perilinfa',
          text: 'Mintzezko eta hezurrezko labirintoen artean [[k:perilinfa]] likidoa dago.',
          beat: 2,
          notes: ['w23/2.1/p10/s3'],
        },
        {
          head: 'Endolinfaren garrantzia',
          text: '[[u:Endolinfaren mugimenduak zelulen zilioen mugimenduak eragiten ditu, entzumenaren eta orekaren informazioa hartzeko.]]',
          beat: 2,
          notes: ['w23/2.1/p11/s1'],
        },
        {
          head: 'Ekoizpena eta berxurgapena',
          text: 'Endolinfa etengabe ekoizten eta xurgatzen ari da. Endolinfaren atal bat [[ecto:endolinfa zakuan]] berxurgatzen da, eta hortik [[k:zain-sistemara]] pasatzen da [[u:(beste liburu batzuen arabera linfa sistemara)]].',
          beat: 3,
          notes: ['w23/2.1/p11/s2', 'w23/2.1/p11/s4', 'w23/2.1/p11/s5'],
        },
        {
          head: 'Ekoizpen-lekuaren eta linfaren teoriak',
          text: '[[u:Ekoizpenari buruz bi teoria: biek koklean ekoizten dela diote (batek koklean bakarrik, besteak koklean eta bestibuluan). Linfa sistemara pasatuta ere, linfa zain sisteman amaitzen denez, toki berean amaitzen du.]]',
          beat: 3,
          notes: ['w23/2.1/p11/s3', 'w23/2.1/p11/s6'],
        },
      ],
      exam: [
        'Mintzezko labirintoa (barnean: endolinfa) · hezurrezko labirintoa (babesa) · bien artean: perilinfa.',
        'Endolinfaren atal bat endolinfa zakuan berxurgatzen da → zain-sistemara.',
      ],
      ask: [
        ['Non dago endolinfa eta non perilinfa?', 'Endolinfa mintzezko labirintoaren barnean; perilinfa mintzezko eta hezurrezko labirintoen artean.'],
        ['Non berxurgatzen da endolinfaren atal bat?', 'Endolinfa zakuan, handik zain-sistemara pasatzeko.'],
      ],
      figures: [
        { file: 'irudia-8.jpg', caption: 'Behean eskuinean: mintzezko labirintoa (endolinfa), hezurrezko labirintoa eta perilinfa.' },
      ],
    },

    // ——————————————————————————————— 2.1.1 ———————————————————————————————
    {
      kind: 'slide',
      id: 'koklea-hodia',
      section: '2.1.1',
      title: 'Koklea-hodia: 2,5 bira sakulutik',
      stage: 'koklea-hodia',
      lead: '[[n:6. astean]] [[ecto:sakuluaren]] beheko muturretik [[ecto:koklea-hodia]] hazten da, eta [[n:8. asterako]] [[n:2,5 buelta]] emanda ditu: [[k:barraskiloa]] edo [[k:koklea]].',
      steps: [
        {
          head: '6. astea: sakulutik ebaginazioa',
          text: '[[n:6. astean]], [[ecto:sakuluaren beheko muturretik]] ebaginazio bat hazten da eta luzatu egiten da hodi forma hartuz: [[ecto:koklea-hodia]], hemen aurkituko baitugu entzumenaren erraia.',
          beat: 0,
          notes: ['w23/2.1.1/p3/s1'],
        },
        {
          head: '8. astea: 2,5 buelta',
          text: 'Koklea-hodia kiribildu egiten da, eta [[n:8. asterako]] ardatz bertikalean [[n:bi buelta eta erdi]] emanda ditu, piramide forma hartuz.',
          beat: 1,
          notes: ['w23/2.1.1/p3/s2'],
        },
        {
          head: 'Barraskiloa edo koklea',
          text: 'Biribilketa gorantz egiten du, bertikalki, barraskilo forma hartuz; horregatik deitzen zaio [[k:barraskilo]] edo [[k:koklea]].',
          beat: 2,
          notes: ['w23/2.1.1/p3/s3-s4'],
        },
        {
          head: 'Ohar osagarriak: endolinfa eta modioloa',
          text: '[[u:Koklea sakulutik ateratzen denez, barnean endolinfa dago. Koklearen erdian dagoen hezurrezko ardatzari modiolo deitzen zaio.]]',
          beat: 2,
          notes: ['w23/2.1.1/p13/s1-s2'],
        },
      ],
      exam: [
        '6. astea: sakuluaren beheko muturretik koklea-hodia → 8. asterako 2,5 buelta bertikalki (piramide / barraskilo forma).',
      ],
      ask: [
        ['Nondik eta noiz hazten da koklea-hodia?', 'Sakuluaren beheko muturretik, 6. astean.'],
        ['Zenbat buelta ditu kokleak 8. asterako?', 'Bi buelta eta erdi (2,5).'],
      ],
      figures: [
        { file: 'irudia-9.jpg', caption: '6. astetik 8. astera: sakuluaren ebaginazioa, hodi sakulukoklearra eta koklea-hodia 2,5 bira emanda.' },
      ],
    },
    {
      kind: 'slide',
      id: 'koklea-ebakia',
      section: '2.1.1',
      title: 'Koklea zeharka: arrapalak eta mintzak',
      stage: 'koklea-ebakia',
      lead: '[[n:10. astean]] inguruko [[meso:kartilagoa]] bakuolizatzean [[k:bestibulu-arrapala]] (goian) eta [[k:tinpano-arrapala]] (behean) sortzen dira; erdian [[ecto:koklea-hodia]] hiruki forman, [[k:Corti erraiarekin]].',
      steps: [
        {
          head: 'Hasieran: hodia, mintza, kartilagoa',
          text: 'Erdian [[ecto:koklea-hodia]] (mintzezko labirintoaren atala denez, barnean [[k:endolinfa]]), inguruan mintza eta kanpotik [[meso:kartilagoa]] (mesenkima kartilago bihurtzen hasia).',
          beat: 0,
          notes: ['w23/2.1.1/p4/s1-s2'],
        },
        {
          head: '10. astea: bakuolizazioa → bi arrapala',
          text: '[[u:Hezurtze-prozesuarekin batera]], inguruko kartilagoa [[k:bakuolizatzen]] da ([[n:10. astean]]): [[meso:bestibulu-arrapala]] (koklea-hodiaren goian) eta [[meso:tinpano-arrapala]] (behean).',
          beat: 1,
          notes: ['w23/2.1.1/p4/s4-s5'],
        },
        {
          head: 'Modioloa eta hezurrezko labirintoa',
          text: 'Kanpoko kartilago zelulak hezur-zelula bihurtzen dira: [[meso:hezurrezko labirintoa]]. Bi arrapalen artean hezurrezko atala: [[meso:modioloa]] edo [[k:kolumela]] (koklea-hodiko hezurrezko atal bakarra).',
          beat: 2,
          notes: ['w23/2.1.1/p4/s3', 'w23/2.1.1/p4/s6'],
        },
        {
          head: 'Koklea-hodia: hiruki forma',
          text: '[[ecto:Koklea-hodiak]] [[k:hiruki forma]] hartzen du [[u:(erpina alde medialerantz, eta gelditzen den kartilagoa hezur bihurtzen da kolumela eratuz)]].',
          beat: 3,
          notes: ['w23/2.1.1/p4/s7'],
        },
        {
          head: 'Bi mintz: bestibulua eta oinaldea',
          text: 'Soinuaren informazioa pasatzeko bi mintz garrantzitsu: [[ecto:bestibulu mintza]] (bestibulu-arrapalaren eta koklea-hodiaren artean, sabaia) eta [[ecto:oinaldeko mintza]] (koklea-hodiaren eta tinpano-arrapalaren artean, zorua).',
          beat: 4,
          notes: ['w23/2.1.1/p5/s1', 'w23/2.1.1/p6/s1', 'w23/2.1.1/p7/s1'],
        },
        {
          head: 'Corti erraia, kolumela eta lotailu kiribila',
          text: 'Oinaldeko mintzean kokatzen da [[ecto:Corti erraia]]. [[meso:Kolumela]] hezurrezko luzapena da koklea-hodia eusteko; hirukiaren oinaldea alboko hezurrari [[meso:lotailu kiribilaren]] bidez lotzen zaio.',
          beat: 5,
          notes: ['w23/2.1.1/p8/s1-s2'],
        },
        {
          head: 'Modioloan axoiak; Corti = entzumen-erraia',
          text: 'Modioloaren barnetik pasatzen dira [[crest:gongoileko neuronen axoiak]] Corti erraira. Corti erraian [[k:zelula ziliatuak]] daude: benetako entzumen-erraia [[ecto:Corti erraia]] da (oreka utrikuluan ere nabaritzen da).',
          beat: 6,
          notes: ['w23/2.1.1/p9/s1-s3', 'w23/2.1.1/p10/s1-s2'],
        },
        {
          head: 'Bi atal mintzezkoak eta bi likidoak',
          text: 'Dena hezurrezkoa da [[k:sabaia]] (bestibulu mintza) eta [[k:zorua]] (oinaldeko mintza) izan ezik. Koklea-hodian [[k:endolinfa]] dago; bestibulu eta tinpano arrapaletan [[k:perilinfa]] (peri = inguruan).',
          beat: 7,
          notes: ['w23/2.1.1/p11/s1-s2'],
        },
      ],
      exam: [
        '10. astea: kartilagoaren bakuolizazioa → bestibulu-arrapala (goian) + tinpano-arrapala (behean); erdian modioloa (kolumela).',
        'Sabaia = bestibulu mintza · zorua = oinaldeko mintza (Corti erraia, zelula ziliatuak) · alboan lotailu kiribila.',
        'Koklea-hodian endolinfa; arrapaletan perilinfa.',
      ],
      ask: [
        ['Zer bereizten du bestibulu mintzak eta zer oinaldeko mintzak?', 'Bestibulu mintzak bestibulu-arrapala eta koklea-hodia; oinaldeko mintzak koklea-hodia eta tinpano-arrapala.'],
        ['Non dago Corti erraia eta zer zelula ditu?', 'Oinaldeko mintzaren gainean; zelula ziliatuak ditu (benetako entzumen-erraia).'],
        ['Zer pasatzen da modioloaren barnetik?', 'Gongoil kiribileko neuronen axoiak, Corti erraitik burmuinera.'],
      ],
      figures: [
        { file: 'irudia-4.jpg', caption: 'Koklea zeharka (A–C, 10. astea): kartilagoa, arrapalak, modioloa (kolumela), bestibulu- eta oinalde-mintzak, lotailu kiribila eta gongoil kiribila.' },
      ],
    },
    {
      kind: 'slide',
      id: 'entzumena',
      section: '2.1.1',
      title: 'Nola entzuten dugu: tinpanotik Cortira',
      stage: 'entzumena',
      lead: 'Soinu uhinak [[k:uhin mekaniko]] bihurtzen dira tinpanoan, hezurtxoen kateak [[k:perilinfa]] mugitzen du, eta kokleako bi mintzek [[k:endolinfa]] mugiarazten dute.',
      notes: ['w23/2.1.1/p14/s1'],
      steps: [
        {
          head: 'Soinu uhinak tinpanora',
          text: 'Soinuak uhinak dira: kanpoko entzumen hodian zehar [[ecto:tinpano mintzera]] heltzen dira eta mugiarazten dute.',
          beat: 0,
          notes: ['w23/2.1.1/p12/s1'],
        },
        {
          head: 'Transmisio mekanikoa',
          text: 'Entzumen uhinak [[k:uhin mekaniko]] (transmisio mekaniko) bihurtzen dira tinpano mintzean.',
          beat: 1,
          notes: ['w23/2.1.1/p12/s2'],
        },
        {
          head: 'Hezurtxoen katea → leiho obala',
          text: 'Bibrazioa kate moduan antolatutako [[crest:hezurtxoetatik]] (mailua → ingudea → ointokia) pasatzen da [[k:leiho obaleko mintzera]] arte (barneko belarriaren hasiera).',
          beat: 2,
          notes: ['w23/2.1.1/p12/s3'],
        },
        {
          head: 'Perilinfa mugitzen da',
          text: 'Leiho obaleko mintzaren mugimenduak barneko belarriko [[k:perilinfa]] mugitzen du arrapaletan.',
          beat: 3,
          notes: ['w23/2.1.1/p12/s3'],
        },
        {
          head: 'Bi mintzek artazi-mugimenduak',
          text: 'Koklearen sabaia (bestibulu mintza) eta zorua (oinaldeko mintza) [[k:mintzezkoak]] direnez, perilinfa mugitzean [[k:artazi-mugimenduak]] egiten dituzte.',
          beat: 4,
          notes: ['w23/2.1.1/p12/s4'],
        },
        {
          head: 'Endolinfa mugitu → neuronak',
          text: 'Ondorioz barruko [[k:endolinfa]] ere mugitzen da, eta mugimendu horren informazioa [[ecto:Corti erraiko neuronek]] hartzen dute.',
          beat: 5,
          notes: ['w23/2.1.1/p12/s5'],
        },
        {
          head: 'Gongoil kiribilera · zergatik mintzezkoak',
          text: 'Informazioa sinapsi bidez [[crest:gongoil kiribiletako]] beste neuronetara transmititzen da. Sabaia eta zorua [[k:hezurrezkoak balira]], ez lirateke mugituko eta ez genuke entzungo.',
          beat: 6,
          notes: ['w23/2.1.1/p12/s5-s6'],
        },
      ],
      exam: [
        'Ibilbidea: soinu uhina → tinpano mintza (uhin mekanikoa) → mailua–ingudea–ointokia → leiho obala → perilinfa → bi mintzen artazi-mugimendua → endolinfa → Corti → gongoil kiribila.',
        'Koklearen sabaia eta zorua hezurrezkoak balira, ez lirateke mugituko eta ez genuke entzungo.',
      ],
      ask: [
        ['Zein da soinuaren bidea tinpano mintzetik endolinfara?', 'Tinpano mintza → mailua, ingudea, ointokia → leiho obala → perilinfa → bestibulu eta oinaldeko mintzen artazi-mugimendua → endolinfa.'],
        ['Zergatik izan behar dira mintzezkoak koklearen sabaia eta zorua?', 'Hezurrezkoak balira ez liratekeelako mugituko perilinfa mugitzean, eta ez genuke entzungo.'],
      ],
      figures: [
        { file: 'irudia-2.jpg', caption: 'Entzumenaren ibilbidea: kanpoko entzumen-hodia, tinpano-mintza, hezurtxoak, leiho obala, arrapalak, koklea-hodia eta VIII. nerbioa.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-211', recap: 'r-211' },

    // ——————————————————————————————— 2.1.2 ———————————————————————————————
    {
      kind: 'slide',
      id: 'hodi-erdizirkularrak',
      section: '2.1.2',
      title: 'Utrikulu-atala: hodi erdizirkularrak',
      stage: 'hodi-erdizirkularrak',
      lead: '[[n:6. astean]] [[ecto:utrikulutik]] ebaginazio zapalak ateratzen dira; hormak erdian fusionatu eta [[x:endekatzean]], [[n:3]] [[ecto:hodi erdizirkular]] perpendikular geratzen dira.',
      steps: [
        {
          head: '6. astea: ebaginazio zapalak',
          text: '[[ecto:Utrikulutik]] [[n:3]] hodi erdizirkular aterako dira (mintzezko labirintoa). [[n:6. astean]], utrikuluaren muturrean [[k:ebaginazio zapal edo lauak]] ateratzen dira (ez luzakinak).',
          beat: 0,
          notes: ['w23/2.1.2/p3/s1-s3'],
        },
        {
          head: 'Hormak erdian fusionatu',
          text: 'Ebaginazioen hormak [[k:erdikaldean batu eta fusionatu]] egiten dira, baina muturretan ez; hortaz, muturretan hodi batzuk eratzen dira.',
          beat: 1,
          notes: ['w23/2.1.2/p3/s4-s5'],
        },
        {
          head: 'Itsatsitako hormak endekatu',
          text: '[[x:Fusionatutako hormak]] desagertu (endekatu) egiten dira eta utrikuluari lotutako hodiak bakarrik geratzen dira; lehen hormak zeuden lekuan [[k:zuloa]] geratzen da.',
          beat: 2,
          notes: ['w23/2.1.2/p3/s6-s7'],
        },
        {
          head: 'Hiru hodi, hodi komuna eta 90°',
          text: 'Hiru hodi erdizirkular (barnean endolinfa): [[u:aurrekoa]]/[[k:goikoa]], [[k:atzekoa]] eta [[k:laterala]] (albokoa, solte dagoena). Aurreko/goikoak eta atzekoak [[k:hodi komuna]] dute [[u:(hemen utrikulua izango da)]]. Hirurek [[n:90°]]-ko angelua eratzen dute (perpendikularrak).',
          beat: 3,
          notes: ['w23/2.1.2/p4/s1-s4'],
        },
        {
          head: 'Mutur batean: anpuluak',
          text: 'Hodiak oinaldeetan lotuta daude utrikuluari; hodi bakoitzaren [[k:mutur batean bakarrik]] zabalgune bat eratzen da: [[ecto:anpulua]].',
          beat: 4,
          notes: ['w23/2.1.2/p4/s5-s6'],
        },
        {
          head: 'Orekaren egiturak: anpuluak eta makulak',
          text: 'Guztien barnean [[k:endolinfa]] dago (mintzezko labirintoa). Oreka hartzeko egiturak: hodi erdizirkularretan [[ecto:anpuluak]], eta utrikulu eta sakuluan [[ecto:makulak edo orbanak]].',
          beat: 5,
          notes: ['w23/2.1.2/p5/s1-s2', 'w23/2.1.2/p6/s1', 'w23/2.1.2/p7/s1'],
        },
        {
          head: 'Hezurrezko babesa eta hiru egiturak',
          text: '[[u:Sakulua, utrikulua eta hodi erdizirkularrak mintzezkoak dira, eta kanpotik hezurrezko labirintoa dute eskeleto eta babes gisa. Oreka prozesatzeko hiru egitura: hodi erdizirkularrak, sakulua eta utrikulua.]]',
          beat: 5,
          notes: ['w23/2.1.2/p13/s1-s2', 'w23/2.1.2/p15/s1', 'w23/2.1.2/p16/s1', 'w23/2.1.2/p17/s1', 'w23/2.1.2/p18/s1'],
        },
      ],
      exam: [
        '6. astea: utrikulutik ebaginazio zapalak → erdiko hormak fusionatu eta endekatu → 3 hodi (aurrekoa/goikoa, atzekoa, albokoa), 90°.',
        'Aurreko eta atzeko hodiek hodi komuna dute; albokoa solte. Hodi bakoitzak anpulu bat, mutur batean bakarrik.',
        'Oreka: anpuluak (hodi erdizirkularretan) eta makulak/orbanak (utrikuluan eta sakuluan).',
      ],
      ask: [
        ['Nola sortzen dira hodi erdizirkularrak utrikulutik?', 'Ebaginazio zapalen hormak erdikaldean fusionatu eta endekatzean; muturretan hodiak geratzen dira.'],
        ['Zein bi hodik partekatzen dute hodi komuna?', 'Aurreko (goiko) eta atzeko hodi erdizirkularrek.'],
        ['Non daude makulak eta non anpuluak?', 'Makulak utrikuluan eta sakuluan; anpuluak hodi erdizirkularren mutur batean.'],
      ],
      figures: [
        { file: 'irudia-1.jpg', caption: 'Hodi erdizirkularren sorrera (A–F): ebaginazio zapalak, hormak itsatsita eta hiru hodiak anpuluekin.' },
      ],
    },
    {
      kind: 'slide',
      id: 'anpulua-makula',
      section: '2.1.2',
      title: 'Oreka: anpuluak eta makulak',
      stage: 'anpulua-makula',
      lead: '[[ecto:Anpuluek]] buruaren [[k:errotazioa]] detektatzen dute (kupula); [[ecto:makulek]] (utrikulua eta sakulua) [[k:tolespen-hedapena]] (otolitoak eta grabitatea).',
      steps: [
        {
          head: 'Anpulua: zilioak kupulan',
          text: 'Anpuluetan orekaren informazioa hartzen duten [[ecto:neuronak]] daude; haien zilioak [[k:kupulan]] (gai gelatinosoa) sartuta daude.',
          beat: 0,
          notes: ['w23/2.1.2/p8/s1'],
        },
        {
          head: 'Burua biratzean: endolinfa → kupula',
          text: 'Burua biratzean endolinfa mugitzen da; mugimenduaren arabera [[k:kupula]] mugitzen da, eta horrek zilioak ezkerrera edo eskuinera mugitzen ditu.',
          beat: 1,
          notes: ['w23/2.1.2/p8/s2'],
        },
        {
          head: 'Anpuluak = errotazioa',
          text: 'Anpuluetatik hartzen den orekaren informazioa buruaren [[k:errotazioarena (biraketarena)]] da.',
          beat: 2,
          notes: ['w23/2.1.2/p8/s3'],
        },
        {
          head: 'Makulak: otolito mintza eta otolitoak',
          text: '[[ecto:Makulak]] (orbanak) bat sakuluan eta bestea utrikuluan daude, endolinfaz inguratuta. Ziliodun zelulen zilioak [[k:otolito mintzean]] (gai gelatinakara) daude, eta gainean [[k:otolitoak]] ([[u:karbonato kaltzikozko]] harri txikiak).',
          beat: 3,
          notes: ['w23/2.1.2/p9/s1-s2', 'w23/2.1.2/p10/s1-s4'],
        },
        {
          head: 'Grabitatea → tolespen-hedapena',
          text: 'Burua aurrera (tolestu) edo atzera (hedatu) mugitzean, [[k:grabitateak]] otolitoak mugitzen ditu → otolito mintza → zilioak; garunak [[k:tolespen eta hedapen]] mugimendua detektatzen du.',
          beat: 4,
          notes: ['w23/2.1.2/p10/s5-s7'],
        },
        {
          head: 'Hiru sistemak batera',
          text: '[[u:Anpuluek eta makulek (hodi erdizirkularrek, utrikuluak eta sakuluak) batera lan egiten dute: mugimenduak konplexuak direnez eta plano ezberdinetan gertatzen direnez, sistema guztiek batera prozesatzen dute oreka.]]',
          beat: 4,
          notes: ['w23/2.1.2/p11/s1', 'w23/2.1.2/p12/s1-s3'],
        },
        {
          head: 'Otolitoak lekuz kanpo: bertigoa',
          text: '[[k:Bertigo]] mota batzuk otolitoen kokapen desegokiagatik agertzen dira: lekuz kanpo kaotikoki mugitzen dira, eta batzuk anormalki mugitzea nahikoa da garunera informazio nahastua heltzeko (zorabioak, bertigoa).',
          beat: 5,
          notes: ['w23/2.1.2/p14/s1-s4'],
        },
      ],
      exam: [
        'Anpuluak (hodi erdizirkularrak): zilioak kupulan · endolinfak mugitua → buruaren errotazioa.',
        'Makulak (utrikulua, sakulua): zilioak otolito mintzean + otolitoak (grabitatea) → tolespen-hedapena.',
        'Otolitoak lekuz kanpo → mugimendu kaotikoa → bertigoa eta zorabioak.',
      ],
      ask: [
        ['Zer diferentzia dago anpuluek eta makulek detektatzen duten mugimenduan?', 'Anpuluek buruaren errotazioa (biraketa); makulek tolespena eta hedapena (grabitatearen bidez).'],
        ['Zergatik sortzen da bertigoa otolitoak lekuz kanpo daudenean?', 'Kaotikoki mugitzen direlako, eta gutxi batzuk anormalki mugitzea nahikoa da garunera informazio nahastua heltzeko.'],
      ],
      figures: [
        { file: 'irudia-12.jpg', caption: 'Goian: anpulua eta kupula (buruaren biraketa). Behean: makula, otolito-mintza, otolitoak eta grabitatea (burua tolestuta).' },
      ],
    },
    {
      kind: 'slide',
      id: 'gongoil-estatoakustikoa',
      section: '2.1.2',
      title: 'Gongoil estatoakustikoa (VIII)',
      stage: 'gongoil-estatoakustikoa',
      lead: '[[ecto:Entzumen xixkuaren]] alde medialean [[crest:gongoil estatoakustikoa]] garatzen da: [[crest:gandor neuraleko]] + [[ecto:xixkuko horma medialeko]] zelulak → [[k:VIII. bikote kraneala]].',
      steps: [
        {
          head: 'Xixkuaren alde medialean',
          text: 'Entzumen xixkuaren alde medialean [[n:VIII.]] bikote kranealaren (estatoakustiko/bestibulokoklearra) gongoila garatzen da: [[crest:gongoil estatoakustikoa]].',
          beat: 0,
          notes: ['w23/2.1.2/p19/s1'],
        },
        {
          head: 'Bi jatorri: gandor neurala + xixkua',
          text: 'Neuronak [[crest:gandor neuraletik]] datoz (migratu eta xixkuaren alde medialean kokatzen dira). Haiez gain, [[ecto:xixkuaren horma medialetik]] bereizten diren zelulak ere mesenkiman sartu eta gongoilaren atal bat sortzen dute.',
          beat: 1,
          notes: ['w23/2.1.2/p20/s1', 'w23/2.1.2/p20/s3-s4', 'w23/2.1.2/p21/s1'],
        },
        {
          head: 'Bi atal: oreka eta entzumena',
          text: 'Gongoila [[n:2]] ataletan bereizten da: [[crest:orekaren gongoila]] ("estato") eta [[crest:gongoil kiribila]] ("akustiko", entzumenarena).',
          beat: 2,
          notes: ['w23/2.1.2/p20/s2', 'w23/2.1.2/p21/s2'],
        },
        {
          head: 'Bi nerbioak elkartu',
          text: 'Kokleatik [[crest:nerbio koklearra]] (entzumena) eta hodi erdizirkular, utrikulu eta sakulutik [[crest:orekaren osagaia]] ateratzen dira; hezurretik irtetean elkartu eta [[crest:nerbio estatoakustikoa]] osatzen dute, bi axoiak batera garunera eramanez.',
          beat: 3,
          notes: ['w23/2.1.2/p21/s3-s5'],
        },
        {
          head: 'VIII. bikote kraneala: sentsitiboa',
          text: 'Nerbio hau [[k:VIII. bikote kraneala]] da eta [[k:sentsitiboa]] da: informazio estatoakustikoa garuneraino garraiatzen du.',
          beat: 4,
          notes: ['w23/2.1.2/p21/s6'],
        },
        {
          head: 'Somak, luzapenak eta sinonimoak',
          text: '[[u:Gongoiletan neuronen somak daude, 2 luzapen motarekin: zentripetoak (garunera, nerbio bestibulokoklearra) eta zentrifugoak (kolumeletako gongoil kiribiletarantz). Kokleatik nerbio koklearra (behekoa) eta orekako egituretatik bestibularra (goikoa) → batera kraneora (VIII. bikotea, bi osagai). Bestibulu-oreka, koklear-entzumen = estato-oreka, akustiko-entzumen.]]',
          beat: 4,
          notes: ['w23/2.1.2/p22/s1-s2', 'w23/2.1.2/p23/s1-s4', 'w23/2.1.2/p24/s1'],
        },
      ],
      exam: [
        'Gongoil estatoakustikoa (xixkuaren alde medialean) = gandor neuraleko zelulak + xixkuaren horma medialeko zelulak.',
        'Bi atal: oreka (estato / bestibularra) + entzumena (akustiko / gongoil kiribila) → nerbio estatoakustikoa (VIII. bikotea, sentsitiboa).',
      ],
      warn: [
        {
          text: 'Apunteetako ohar urdinean «entzumen gongoilaren luzapen zentrifugoak, kolumeletan zeuden gongoil kiribiletarantz» esaten da; anatomikoki luzapen periferikoak gongoil kiribiletik Corti erraiko zelula ziliatuetarantz doaz.',
          notes: ['w23/2.1.2/p22/s2'],
        },
      ],
      ask: [
        ['Zein bi zelula jatorrik osatzen dute gongoil estatoakustikoa?', 'Gandor neuraleko zelulek eta entzumen xixkuaren horma medialetik bereizten diren zelulek.'],
        ['Zein bikote kraneal da nerbio estatoakustikoa eta zer motatakoa?', 'VIII. bikote kraneala, sentsitiboa.'],
      ],
      figures: [
        { file: 'irudia-7.jpg', caption: 'Gongoil estatoakustikoa (VIII. garun-nerbioa) entzumen-xixkuaren alde medialean (A–C).' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-212', recap: 'r-212' },

    // ——————————————————————————————— 3 ———————————————————————————————
    {
      kind: 'slide',
      id: 'hezurtxoak',
      section: '3',
      title: 'Tarteko belarria: hezurtxoak',
      stage: 'hezurtxoak',
      lead: 'Barneko belarria eratzen ari den bitartean, mesenkimako [[crest:gandor neuraleko zelulek]] [[k:hezurtxoak]] eratzen dituzte: [[n:I.]] arkutik mailua eta ingudea, [[n:II.]] arkutik ointokia.',
      steps: [
        {
          head: 'Mesenkimako gandor neuraletik',
          text: 'Sakulu-atala, utrikulu-atala, koklea eta hodi erdizirkularrak eratzen ari diren bitartean, mesenkiman [[crest:gandor neuraleko zelulak]] hezurtxoak eratzen hasten dira.',
          beat: 0,
          notes: ['w23/3/p3/s1'],
        },
        {
          head: 'I. eta II. arkuetatik',
          text: '[[n:1. arkutik]]: [[crest:mailua]] eta [[crest:ingudea]]. [[n:2. arkutik]]: [[crest:ointokia]].',
          beat: 1,
          notes: ['w23/3/p4/s1', 'w23/3/p5/s1'],
        },
        {
          head: 'Barneko belarriarekin batera',
          text: 'Hezurtxoak ere [[k:batera]] eratzen dira, barneko belarriaren utrikulu eta sakulu atalekin batera.',
          beat: 2,
          notes: ['w23/2.1/p7/s4'],
        },
      ],
      exam: [
        'Hezurtxoak ← mesenkimako gandor neuraleko zelulak.',
        'I. arkua → mailua + ingudea · II. arkua → ointokia.',
      ],
      warn: [
        {
          text: 'Apunteek «sakulu-atala, bentrikulu atala» diote 3. atalean; «utrikulu-atala» da (errata).',
          notes: ['w23/3/p3/s1'],
        },
      ],
      ask: [
        ['Zein arkutatik datoz mailua, ingudea eta ointokia?', 'Mailua eta ingudea I. arkutik; ointokia II. arkutik.'],
        ['Zein zelulatatik sortzen dira tarteko belarriko hezurtxoak?', 'Mesenkimako gandor neuraleko zeluletatik.'],
      ],
      figures: [
        { file: 'irudia-5.jpg', caption: 'Ezkerrean: utrikulu- eta sakulu-atalak, mesenkima-metaketa, 1. arraildura eta errezesu tinpanikoa. Eskuinean: tarteko belarriko hezurtxoak.' },
      ],
    },

    // ——————————————————————————————— 3.1 ———————————————————————————————
    {
      kind: 'slide',
      id: 'tinpano-kutxa',
      section: '3.1',
      title: 'Tinpano kutxa, mintza eta Eustakioren tronpa',
      stage: 'tinpano-kutxa',
      lead: '[[endo:1. faringe poltsatik]] [[endo:tinpano kutxa]] eta [[endo:Eustakioren tronpa]] sortzen dira; [[k:tinpano mintzak]] [[n:3]] jatorri ditu (ektodermoa, mesodermoa, endodermoa).',
      steps: [
        {
          head: '1. poltsa → hasierako tinpano kutxa',
          text: '[[endo:1. faringe poltsa]] kanporantz luzatzen da eta muturra asko zabaltzen du, [[endo:hasierako tinpano kutxa]] eratuz. Garai honetan [[crest:hezurtxoak]] jada eratuta daude eta U forma hartzen dute, eta belarri pabiloia eratzen ari da.',
          beat: 0,
          notes: ['w23/3.1/p3/s1-s2', 'w23/3.1/p4/s1', 'w23/3.1/p7/s1'],
        },
        {
          head: '1. arraildura eta meato tapoia',
          text: '[[ecto:1. faringe arrailduratik]] [[ecto:kanpoko entzumen hodia]] eratzen dabil; hasieran [[x:meato tapoi]] bat du.',
          beat: 1,
          notes: ['w23/3.1/p5/s1'],
        },
        {
          head: 'Apoptosia: hodia irekitzen da',
          text: '[[x:Tapoiaren zelulak]] aurrerago [[k:apoptosi bidez]] hiltzen dira, kanpoko entzumen hodia irekiz. Barnetik [[k:tinpano mintzean]] (kanpoko eta tarteko belarriaren muga) amaitzen da.',
          beat: 2,
          notes: ['w23/3.1/p5/s2-s3'],
        },
        {
          head: 'Tinpano mintza: 3 jatorri',
          text: 'Tinpano mintzak [[n:3]] jatorri ditu: [[ecto:ektodermikoa]] kanpotik (1. arrailduratik), [[meso:mesodermikoa]] erdian (mesenkimatik) eta [[endo:barneko epitelio endodermikoa]] (1. poltsatik).',
          beat: 3,
          notes: ['w23/3.1/p6/s1', 'w23/3.1/p3/s1', 'w23/3.1/p5/s1'],
        },
        {
          head: '8. hilabetea: kutxa hezurtxoen inguruan',
          text: '[[n:8. hilabetean]] hezurtxoen inguruko [[x:mesenkimako zelulak]] hiltzen dira eta bertan [[endo:tinpano kutxa]] eratzen da, hezurtxoak barnean dituela.',
          beat: 4,
          notes: ['w23/3.1/p8/s1'],
        },
        {
          head: 'Hezurtxoen katea',
          text: '[[crest:Mailua]] tinpanoari lotuta dago → [[crest:ingudeari]] → [[crest:ointokiari]] → [[k:leiho obaleko mintza]] mugitu, perilinfa mugitzeko (katean daude).',
          beat: 5,
          notes: ['w23/3.1/p8/s2-s3'],
        },
        {
          head: 'Eustakioren tronpa, presioa eta otitisak',
          text: '[[endo:1. faringe poltsatik]] [[endo:Eustakioren tronpa]] (hodi faringotinpanikoa) eratzen da, tinpano eta faringearen artean. Presio aldaketetan (hegazkinean) mukosa batzen da eta belarriak taponatzen dira (ahoa mugituz edo sudurra tapatuz putz eginda despegatzen da). Jaioberrietan tronpa [[k:horizontala]] da (helduetan [[k:laprana]], aurpegiaren hazkuntzagatik): umeetan zailagoa da despegatzea eta faringeko infekzioak errazago zabaltzen dira → [[k:otitisak]] ohikoagoak.',
          beat: 6,
          notes: ['w23/3.1/p9/s1', 'w23/3.1/p10/s1-s3', 'w23/3.1/p11/s1-s2'],
        },
      ],
      exam: [
        'Tinpano mintza: ektodermoa kanpoan (1. arraildura) · mesodermoa erdian · endodermoa barnean (1. poltsa).',
        'Meato tapoia apoptosiz desagertu; 8. hilabetean hezurtxoen inguruko mesenkima hil → tinpano kutxa.',
        '1. poltsatik Eustakioren tronpa: jaioberrietan horizontala (otitis ohikoagoak), helduetan laprana.',
      ],
      ask: [
        ['Zein dira tinpano mintzaren hiru geruzak eta bakoitzaren jatorria?', 'Kanpokoa ektodermoa (1. arraildura), erdikoa mesodermoa (mesenkima), barnekoa endodermoa (1. poltsa).'],
        ['Nola irekitzen da kanpoko entzumen hodia?', 'Meato tapoia eratzen duten zelulak apoptosi bidez hilda.'],
        ['Zergatik dira otitisak ohikoagoak umeetan?', 'Jaioberrietan Eustakioren tronpa horizontalki kokatuta dagoelako (helduetan lapranki), eta faringeko infekzioak errazago zabaltzen direlako.'],
      ],
      figures: [
        { file: 'irudia-5.jpg', caption: 'Eskuinean (B): meato-tapoia, hasierako tinpano-kutxa, hezurtxoak eta Eustakioren tronpa.' },
        { file: 'irudia-11.jpg', caption: 'Tinpano-barrunbea, hezurtxoak (mailua, ingudea, ointokia), leiho obala eta tinpano-mintzaren hiru geruzak.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-3', recap: 'r-3' },

    // ——————————————————————————————— 4 · 4.1 ———————————————————————————————
    {
      kind: 'slide',
      id: 'kanpoko-belarria',
      section: '4.1',
      title: 'Kanpoko belarria eta pabiloia',
      stage: 'kanpoko-belarria',
      lead: 'Kanpoko belarriak [[n:bi]] jatorri ditu: [[ecto:ektodermotik]] belarriaren pabiloia (I. eta II. arkuetako [[n:6]] goragune) eta [[ecto:1. arrailduratik]] kanpoko entzumen hodia.',
      steps: [
        {
          head: 'Bi jatorri',
          text: '[[ecto:Ektodermotik]]: belarriaren [[ecto:pabiloia]]. [[ecto:1. faringe arrailduratik]]: [[ecto:kanpoko entzumen hodia]] (gogoratu meato tapoiaren apoptosia).',
          beat: 0,
          notes: ['w23/4/p3/s1', 'w23/4/p4/s1', 'w23/4/p5/s1'],
        },
        {
          head: '6 goragune I. eta II. arkuetan',
          text: 'Hasieran, [[n:I. eta II. arku brankialetan]] (ektodermoan) [[n:6 goragune]] agertzen dira.',
          beat: 1,
          notes: ['w23/4.1/p3/s1'],
        },
        {
          head: 'Tolestu → belarriaren pabiloia',
          text: 'Sei goraguneak [[k:tolestu]] egiten dira, azkenean [[ecto:belarriaren pabiloia]] eratuz.',
          beat: 2,
          notes: ['w23/4.1/p3/s2'],
        },
        {
          head: 'Ez daude bi pabiloi berdin',
          text: 'Ez daude [[k:bi pabiloi berdin]]: gizaki bakoitzak ezberdinak ditu, eta norberaren biak ere ezberdinak dira.',
          beat: 3,
          notes: ['w23/4.1/p3/s3'],
        },
      ],
      exam: [
        'Kanpoko belarria: pabiloia (I. eta II. arkuetako 6 goraguneak tolestuz, ektodermoa) + kanpoko entzumen hodia (1. arraildura).',
      ],
      warn: [
        {
          text: 'Apunteek «belarriaren pabiloia (gaztelaniazko oído)» diote; gaztelaniaz pabiloia «oreja / pabellón auricular» da («oído» belarri osoa da).',
          notes: ['w23/4/p4/s1'],
        },
      ],
      ask: [
        ['Nondik sortzen da belarriaren pabiloia?', 'I. eta II. arku brankialetan (ektodermoan) agertzen diren 6 goraguneak tolestuz.'],
        ['Zein dira kanpoko belarriaren bi atalak eta jatorriak?', 'Pabiloia (ektodermoa, I.–II. arkuetako 6 goraguneak) eta kanpoko entzumen hodia (1. faringe arraildura).'],
      ],
      figures: [
        { file: 'irudia-6.jpg', caption: 'I. eta II. arkuetako 6 goraguneak (1–6) tolesten jaioberriaren belarri-pabiloiraino.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-4', recap: 'r-4' },
  ],
};
