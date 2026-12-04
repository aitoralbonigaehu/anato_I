import type { MigrationTopic, MNode } from '../migrations';

const n = (id: string, via?: string, kids?: MNode[], note?: string): MNode => ({ id, via, kids, note });
const l = (label: string, via?: string, kids?: MNode[], note?: string): MNode => ({ label, via, kids, note });

/** 21. gaia (id 23), Belarria (apunte zuzenduak). Emandako edukia bakarrik: urdinezko xehetasunak ez dira zuhaitzetan. */
export const SCHEMES_23: MigrationTopic = {
  week: 23,
  short: 'Belarria',
  flows: [
    {
      id: 'entzumen-xixkua-23',
      title: 'Entzumen plakodatik xixkuaren atalak',
      stage: 'xixkuaren-atalak',
      lead: '22. egunean ektodermoan entzumen plakoda; inbaginatu eta askatzean entzumen xixkua. 28. egunean mutur kranealean endolinfa luzakina, eta xixkuan bi eremu: utrikulu atala eta sakulu atala.',
      pitfalls: [
        'Utrikulua goian (dortsala) eta sakulua behean (bentrala); hodi utrikulusakularrak lotzen ditu.',
        'Endolinfa luzakinetik endolinfa hodia eta, muturrean, endolinfa zakua.',
      ],
      roots: [
        n('azaleko-ektodermoa', undefined, [
          n('entzumen-plakoda', 'lodigune (22. eguna)', [
            n('entzumen-hobitxoa', 'inbaginatu', [
              n('entzumen-xixkua', 'ektodermotik askatu', [
                n('endolinfa-luzakina', 'mutur kranealean (28. eguna)', [
                  n('endolinfa-hodia', 'hodi luzea'),
                  n('endolinfa-zakua', 'muturrean zabaldu'),
                ]),
                n('utrikulu-atala', 'eremu dortsala', [n('utrikulua', 'zabalgunea')]),
                n('sakulu-atala', 'eremu bentrala', [n('sakulua', 'zabalgunea')]),
                n('hodi-utrikulusakularra', 'bien arteko lotura estutu'),
              ]),
            ]),
          ]),
        ]),
      ],
    },
    {
      id: 'mintzezko-labirintoa-23',
      title: 'Utrikulutik eta sakulutik: hodi erdizirkularrak eta koklea',
      stage: 'hodi-erdizirkularrak',
      lead: '6. astean utrikulutik ebaginazio zapalak (hodi erdizirkularrak) eta sakuluaren beheko muturretik koklea-hodia. Oreka: anpuluak eta makulak; entzumena: koklea.',
      pitfalls: [
        'Ebaginazio zapalen hormak erdian fusionatu eta endekatzen dira: muturretan hodiak geratzen dira.',
        'Aurreko eta atzeko hodiek hodi komuna dute; hodi bakoitzak mutur batean bakarrik du anpulua.',
        'Makulak utrikuluan eta sakuluan; anpuluak hodien muturrean.',
      ],
      roots: [
        n('utrikulua', undefined, [
          n('ebaginazio-zapalak', 'ebaginatu (6. astea)', [
            n('itsatsitako-hormak', 'erdian fusionatu', undefined, 'endekatu'),
            n('hodi-erdizirkularrak', 'muturretan geratu', [
              n('aurreko-hodi-erdizirkularra', 'goikoa'),
              n('atzeko-hodi-erdizirkularra', 'atzean'),
              n('alboko-hodi-erdizirkularra', 'alboan'),
              n('hodi-komuna', 'aurrekoak eta atzekoak partekatu'),
              n('anpuluak', 'mutur batean zabaldu', undefined, 'oreka: buruaren errotazioa'),
            ]),
          ]),
          n('makulak', 'horman', undefined, 'oreka: tolespena eta hedapena'),
        ]),
        n('sakulua', undefined, [
          n('koklea-hodia', 'beheko muturretik ebaginatu (6. astea)', [
            n('koklea', 'bi buelta eta erdi (8. astea)', undefined, 'barraskilo forma'),
          ]),
          n('makulak', 'horman', undefined, 'otolito mintza eta otolitoak'),
        ]),
      ],
    },
    {
      id: 'koklea-ebakia-23',
      title: 'Koklea: kartilagotik arrapalak eta modioloa',
      stage: 'koklea-ebakia',
      lead: 'Koklea-hodia kartilagoz inguratzen da; 10. astean kartilagoa bakuolizatu eta bi arrapala sortzen dira, erdian hezurrezko ardatza (modioloa) geratzen dela.',
      pitfalls: [
        'Bestibulu-arrapala goian, tinpano-arrapala behean: perilinfa. Koklea-hodian endolinfa.',
        'Koklea-hodiaren sabaia bestibulu mintza da; zorua oinaldeko mintza, gainean Corti erraia.',
        'Modioloaren barnean gongoil kiribila.',
      ],
      roots: [
        n('koklea-hodia', undefined, [
          n('koklea-kartilagoa', 'inguratu', [
            n('bestibulu-arrapala', 'bakuolizatu (10. astea): goian', undefined, 'perilinfa'),
            n('tinpano-arrapala', 'bakuolizatu (10. astea): behean', undefined, 'perilinfa'),
            n('modioloa', 'erdian hezurtu', [n('gongoil-kiribila', 'barnean')]),
          ]),
          n('bestibulu-mintza', 'sabaia'),
          n('oinalde-mintza', 'zorua', [n('corti-erraia', 'gainean', undefined, 'entzumenaren erraia')]),
          n('lotailu-kiribila', 'kanpoko horma'),
        ]),
      ],
    },
    {
      id: 'gongoil-estatoakustikoa-23',
      title: 'Gongoil estatoakustikoa (VIII): bi jatorri',
      stage: 'gongoil-estatoakustikoa',
      lead: 'Xixkuaren alde medialean gongoil estatoakustikoa eratzen da: xixkutik bereizten diren zelulak eta gandor neuraleko zelulak.',
      pitfalls: [
        'Bi atal: orekarena (gongoil bestibularra) eta entzumenarena (gongoil kiribila).',
        'Nerbio koklearra eta bestibularra batuta: nerbio estatoakustikoa, VIII. bikote kraneala, sentsitiboa.',
      ],
      roots: [n('gandor-neuraleko-zelulak', 'mesenkimatik'), n('xixkuko-zelulak', 'xixkuaren horma medialetik')],
      joinVia: 'batu',
      join: n('gongoil-estatoakustikoa', undefined, [
        n('gongoil-bestibularra', 'orekarena', [n('nerbio-bestibularra', 'axoiak')]),
        n('gongoil-kiribila', 'entzumenarena', [n('nerbio-koklearra', 'axoiak')]),
      ]),
    },
    {
      id: 'hezurtxoak-23',
      title: 'Hezurtxoak: I. eta II. arkuak',
      stage: 'hezurtxoak',
      lead: 'Hezurtxoak mesenkimako gandor neuraleko zeluletatik datoz: I. arkutik mailua eta ingudea, II. arkutik ointokia.',
      pitfalls: ['8. hilabetean tinpano kutxa hezurtxoen inguruan hedatzen da.'],
      roots: [
        n('lehen-arkua', undefined, [
          n('mailua', 'gandor neuraleko mesenkimatik'),
          n('ingudea', 'gandor neuraleko mesenkimatik'),
        ]),
        n('bigarren-arkua', undefined, [n('ointokia', 'gandor neuraleko mesenkimatik', undefined, 'leiho obalean')]),
      ],
    },
    {
      id: 'tinpano-kutxa-23',
      title: 'Lehen poltsa eta lehen arraildura',
      stage: 'tinpano-kutxa',
      lead: 'Lehen poltsa luzatu eta muturra zabaltzen da: hasierako tinpano kutxa; lehen arrailduratik kanpoko entzumen hodia. Bien artean tinpano mintza.',
      pitfalls: [
        'Meato tapoiak entzumen hodia ixten du eta apoptosiz desagertzen da.',
        'Eustakioren tronpa umeetan horizontalagoa da: otitis ohikoagoak.',
      ],
      roots: [
        n('lehen-poltsa', undefined, [
          n('hasierako-tinpano-kutxa', 'muturra zabaldu', [
            n('tinpano-kutxa', 'hezurtxoen inguruan hedatu (8. hilabetea)'),
          ]),
          n('eustakioren-tronpa', 'faringerako lotura'),
        ]),
        n('lehen-arraildura', undefined, [
          n('kanpoko-entzumen-hodia', 'sakondu', [
            l('Meato tapoia', 'ixten du', undefined, 'apoptosiz desagertu'),
          ]),
        ]),
      ],
    },
    {
      id: 'tinpano-mintza-23',
      title: 'Tinpano mintza: hiru geruza',
      stage: 'tinpano-kutxa',
      lead: 'Tinpano mintzak hiru geruza ditu: ektodermoa kanpoan (lehen arraildura), mesodermoa erdian eta endodermoa barnean (lehen poltsa).',
      roots: [
        n('tinpano-kanpoko-epitelioa', 'ektodermoa (lehen arraildura)'),
        n('tinpano-tarteko-geruza', 'mesodermoa'),
        n('tinpano-barneko-epitelioa', 'endodermoa (lehen poltsa)'),
      ],
      joinVia: 'geruza',
      join: n('tinpano-mintza'),
    },
    {
      id: 'kanpoko-belarria-23',
      title: 'Pabiloia: sei goragune',
      stage: 'kanpoko-belarria',
      lead: 'I. eta II. arkuetan sei goragune agertzen dira, tolestu eta batzean belarriaren pabiloia eratzen dute; entzumen hodia lehen arrailduratik.',
      pitfalls: ['Ez daude bi pabiloi berdin.'],
      roots: [n('lehen-arkua', 'goraguneak'), n('bigarren-arkua', 'goraguneak')],
      joinVia: 'goraguneak',
      join: n('belarriaren-goraguneak', undefined, [n('belarriaren-pabiloia', 'tolestu eta batu')]),
    },
  ],
};

/** 22. gaia (id 24), Begia (apunte zuzenduak). Emandako edukia bakarrik. */
export const SCHEMES_24: MigrationTopic = {
  week: 24,
  short: 'Begia',
  flows: [
    {
      id: 'begiaren-jatorriak-24',
      title: 'Begiaren atalen jatorriak',
      stage: 'sarrera',
      lead: 'Begiaren atalek jatorri oso ezberdinak dituzte: azaleko ektodermoa, dientzefaloko neuroektodermoa, gandor neuraleko zelulak eta mesodermo paraxiala.',
      pitfalls: [
        'Kristalinoaren plakoda da, EZ begi plakoda.',
        'Kornea eta esklerotika geruza bakarra dira: kornea esklerotikaren aurreko atal gardena.',
        'Begi niniaren muskulu zabaltzailea eta esfinterra neuroektodermotik datoz.',
      ],
      roots: [
        n('azaleko-ektodermoa', undefined, [
          n('kristalinoa', 'kristalinoaren plakodatik'),
          n('kornea', 'gandor neuralarekin batera'),
        ]),
        n('dientzefaloa', undefined, [
          n('ikusmen-kopa', 'neuroektodermoa', [
            n('erretina', 'osoa'),
            n('nerbio-optikoa', 'pedikulutik'),
            n('begi-niniaren-muskuluak', 'zabaltzailea eta esfinterra'),
          ]),
        ]),
        n('gandor-neurala', undefined, [
          n('kornea', 'azaleko ektodermoarekin batera'),
          n('esklerotika', 'mesodermo paraxialarekin batera'),
          n('koroidea', 'zelulak'),
          n('ubea', 'zelulak'),
        ]),
        n('mesodermo-paraxiala', undefined, [n('esklerotika', 'gandor neuralarekin batera')]),
      ],
    },
    {
      id: 'ikusmen-kopa-24',
      title: 'Prosentzefalotik ikusmen kopara',
      stage: 'ikusmen-ildoak',
      lead: '22. egunean prosentzefalotik bi ildo alboetara; zabaldu eta xixkuak dira, eta kristalinoaren plakoda barnerantz sartzean kopak. Kopak bi geruza ditu; pedikuluak dientzefaloari lotzen dio.',
      pitfalls: [
        'Kopa eta pedikulua behetik irekita daude (ildo koroidea): hortik arteria hialoidea; 7. astean ixten da.',
        'Bi geruzen arteko erretinaren barrunbea galdu egiten da: 9. astean pigmentu geruza eta erretina fusionatuta.',
        'Irisa koparen muturretan eratzen da.',
      ],
      roots: [
        n('prosentzefaloa', undefined, [
          n('ikusmen-ildoak', 'alboetara luzatu (22. eguna)', [
            n('ikusmen-xixkua', 'zabaldu', [
              n('ikusmen-kopa', 'plakoda sartzean tolestu', [
                n('koparen-kanpoko-geruza', 'kanpoan', [n('pigmentu-geruza', 'pigmentua')]),
                n('koparen-barneko-geruza', 'barnean', [n('erretina', 'neurona geruzak')]),
                n('erretinaren-barrunbea', 'bien artean', undefined, 'galdu (9. astea)'),
                n('irisa', 'muturretan'),
                n('ildo-koroidea', 'behean irekita', [n('arteria-hialoidea', 'barnetik pasatu')]),
              ]),
              n('ikusmen-pedikulua', 'dientzefaloarekiko lotura', [n('nerbio-optikoa', 'axoiz bete')]),
            ]),
          ]),
        ]),
      ],
    },
    {
      id: 'kristalinoa-24',
      title: 'Kristalinoa: plakodatik zuntzetara',
      stage: 'kristalinoa',
      lead: 'Kristalinoaren plakoda barnerantz sartu eta askatzean kristalino-xixkua (5. astea); atzeko hormako zelulak luzatu eta zuntz bihurtzen dira, barrunbea bete arte (7. astea).',
      pitfalls: [
        'Zuntz sekundarioak bizitza osoan gehitzen dira, batez ere erdikaldean.',
        'Zuntzak opako bihurtzen badira: kataratak.',
      ],
      roots: [
        n('azaleko-ektodermoa', undefined, [
          n('kristalinoaren-plaka', 'xixkuen parean lodiztu', [
            n('kristalinoaren-hobitxoa', 'barnerantz sartu', [
              n('kristalino-xixkua', 'ektodermotik askatu (5. astea)', [
                n('kristalino-zuntzak', 'atzeko horma luzatu', [
                  n('kristalinoa', 'barrunbea bete (7. astea)', [
                    n('zuntz-sekundarioak', 'bizitza osoan gehitu', [n('katarata', 'opako bihurtzean')]),
                  ]),
                ]),
              ]),
            ]),
          ]),
        ]),
      ],
    },
    {
      id: 'erretina-geruzak-24',
      title: 'Erretina: neuroblastoetatik zeluletara',
      stage: 'erretina',
      lead: 'Koparen barneko geruzan neuroblastoak (5. astea) bi geruzatan banatzen dira: barnekotik zelula ganglionarrak, kanpokotik foto-hartzaileak (6. hilabetea).',
      pitfalls: [
        'Zelula ganglionarrak ez dira erregeneratzen (glaukoma).',
        'Erretina itsua: aurreko 1/5, zelula ganglionarrik ez. Ikusmen erretina: atzeko 4/5.',
      ],
      roots: [
        n('koparen-barneko-geruza', undefined, [
          n('neuroblastoak', 'ugaritu (5. astea)', [
            n('barneko-neuroblasto-geruza', 'banatu', [
              n('zelula-ganglionarrak', 'bereiztu', [
                n('nerbio-zuntzen-geruza', 'axoiak', [n('nerbio-optikoa', 'pedikuluan batu')]),
              ]),
            ]),
            n('kanpoko-neuroblasto-geruza', 'banatu', [
              n('foto-hartzaileak', 'bereiztu (6. hilabetea)', [
                n('konoak', 'koloreak, egunez'),
                n('bastoiak', 'zuri-beltzean, gauez'),
              ]),
            ]),
          ]),
        ]),
        n('koparen-kanpoko-geruza', undefined, [n('pigmentu-geruza', 'pigmentua', undefined, 'erretinarekin fusionatu (9. astea)')]),
      ],
    },
    {
      id: 'ikusmen-bidea-24',
      title: 'Argitik nerbiora: informazioaren bidea',
      stage: 'konoak-bastoiak',
      lead: 'Argiak erretina zeharkatzen du foto-hartzaileetara heltzeko; informazioa zelula bipolarretatik zelula ganglionarretara eta haien axoien bidez ikusmen nerbiora doa.',
      pitfalls: ['Kono familia bat galduta: daltonismoa.'],
      roots: [
        n('argi-izpiak', undefined, [
          n('foto-hartzaileak', 'erretina zeharkatu', [
            n('zelula-bipolarrak', 'sinapsia', [
              n('zelula-ganglionarrak', 'sinapsia', [n('nerbio-optikoa', 'axoiak')]),
            ]),
          ]),
        ]),
      ],
    },
    {
      id: 'ikusmen-nerbioa-24',
      title: 'Pedikulutik ikusmen nerbiora',
      stage: 'ikusmen-nerbioa',
      lead: 'Ikusmen nerbioa (II) pedikuluan eratzen da: zelula ganglionarren axoiak ugaritu, pedikuluaren bi geruzak fusionatu eta nerbioa axoiz betetzen da.',
      pitfalls: [
        'Arteria hialoidea desagertu: haren marka (hodi hialoidea) gorputz beirakarean.',
        'Haren tokian erretinaren erdiko arteria eta zaina; ez dute begia zeharkatzen, erretinaren gainetik adarkatzen dira.',
      ],
      roots: [
        n('ikusmen-pedikulua', undefined, [
          n('ildo-koroidea', 'behean', [
            n('arteria-hialoidea', 'barnean', [n('hodi-hialoidea', 'desagertu: marka')]),
          ]),
          n('axoiak', 'zelula ganglionarretatik ugaritu', [
            n('nerbio-optikoa', 'geruzak fusionatu (II)', [
              n('erretinaren-erdiko-arteria', 'hialoidearen tokian'),
              n('erretinaren-erdiko-zaina', 'arteriarekin batera'),
            ]),
          ]),
        ]),
      ],
    },
    {
      id: 'ubea-24',
      title: 'Ubea: koroidea, gorputz ziliarra eta irisa',
      stage: 'koroidea',
      lead: 'Ubea tarteko geruza baskularra da: atzeko 7/8ak koroidea; aurrean gorputz ziliarra eta irisa.',
      pitfalls: [
        'Muskulu ziliarra nerbio sistema begetatiboak mugitzen du; irisaren muskuluak autonomoak.',
        'Euspen lotailutik tiratzean kristalinoa argaldu; gutxiago tiratzean kurbadura handitu.',
      ],
      roots: [
        n('ubea', undefined, [
          n('koroidea', 'atzeko 7/8', undefined, 'erretina odoleztatu'),
          n('gorputz-ziliarra', 'irisaren eta koroidearen mugan', [
            n('muskulu-ziliarra', 'barnean', [n('euspen-lotailua', 'kristalinora', [n('kristalinoa', 'kurbadura aldatu')])]),
          ]),
          n('irisa', 'aurrean', [
            n('begi-ninia', 'erdiko zuloa'),
            n('begi-niniaren-muskuluak', 'barnean', undefined, 'ninia zabaldu edo estutu'),
          ]),
        ]),
      ],
    },
    {
      id: 'humore-urtsua-24',
      title: 'Humore urtsua eta ganbarak',
      stage: 'ganbarak',
      lead: 'Gorputz ziliarrak humore urtsua ekoizten du: atzeko ganbaratik begi ninia zeharkatuz aurreko ganbarara, eta Schlemm hodian zain sistemara xurgatzen da.',
      pitfalls: [
        'Ekoizpena eta xurgapena orekan ez badaude, presioa igo: glaukoma (zelula ganglionarrak hil).',
        'Aurreko ganbara kristalinoaren aurreko mesenkimaren bakuolizazioz (apoptosia) eratzen da.',
      ],
      roots: [
        n('gorputz-ziliarra', undefined, [
          n('humore-urtsua', 'ekoiztu', [
            n('atzeko-ganbara', 'bete', [
              n('aurreko-ganbara', 'begi ninia zeharkatu', [n('schlemm-hodia', 'xurgatu', undefined, 'zain sistemara')]),
            ]),
          ]),
        ]),
        n('mesenkima', undefined, [
          n('aurreko-ganbara', 'bakuolizatu (apoptosia)', undefined, 'kornearen eta kristalinoaren artean'),
          l('Begi niniaren mintza', 'kristalinoaren aurrean', undefined, 'endekatu'),
        ]),
      ],
    },
  ],
};
