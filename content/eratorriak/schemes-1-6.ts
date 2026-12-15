import type { MigrationTopic, MNode } from '../migrations';

// Each stage links to the simulator passage for the same section of the notes.
const n = (id: string, via?: string, kids?: MNode[], note?: string): MNode => ({ id, via, kids, note });
const step = (label: string, via: string, kids?: MNode[]): MNode => ({ label, via, kids });

export const SCHEMES_1_6: MigrationTopic[] = [
  {
    week: 1, short: 'Lehen astea',
    flows: [
      {
        id: 'gametoen-topaketa', title: 'Obulutegitik tronparen anpulura', stage: 'ibilbidea',
        lead: 'Obulazioan askatzen den zelula obozito sekundarioa da. Tronparen anpuluan elkartu ohi dira gametoak.',
        roots: [
          n('folikulu-heldua', undefined, [
            n('obozito-sekundarioa', 'obulazioan askatu', [
              n('infundibulua', 'finbriek jaso', [n('anpulua', 'tronpan zehar')]),
            ]),
            n('gorputz-luteoa', 'folikuluaren hondarretatik'),
          ]),
        ],
      },
      {
        id: 'ernalkuntza-faseak', title: 'Espermatozoidearen eta obozitoaren erantzunak', stage: 'ernalkuntza',
        lead: 'Kapazitazioak espermatozoidea prestatzen du. Gametoen mintzak elkartzean, obozitoa aktibatzen da.',
        roots: [
          n('espermatozoidea', undefined, [n('kapazitazioa', 'emakumearen sexu-bideetan', [
            n('akrosoma-erreakzioa', 'entzimen askapena', [n('mintz-peluzidoa', 'zeharkatu')]),
          ])]),
          n('obozito-sekundarioa', undefined, [
            n('erreakzio-kortikala', 'mintzak fusionatzean', [step('Polispermiaren blokeoa', 'mintz peluzidoa aldatu')]),
            n('obulua', 'II. meiosia osatu', [n('pronukleoak', 'amaren eta aitaren material genetikoa')]),
          ]),
        ],
        pitfalls: ['Akrosoma-erreakzioa espermatozoidean gertatzen da eta erreakzio kortikala obozitoan.'],
      },
      {
        id: 'zigototik-blastozistora', title: 'Zigotoa, morula eta blastozistoa', stage: 'segmentazioa',
        lead: 'Segmentazioan zelula kopurua handitzen da, baina mintz peluzidoaren barruko multzoaren tamaina ia ez da aldatzen.',
        roots: [n('zigotoa', undefined, [n('blastomeroak', 'mitosiak', [
          n('morula', 'trinkotu', [n('blastozistoa', 'likidoa sartu eta blastozelea eratu')]),
        ])])],
      },
      {
        id: 'blastozistoaren-poloak', title: 'Blastozistoaren antolaketa eta habiratzea', stage: 'habiratzea',
        lead: 'Mintz peluzidoa galdu ondoren, blastozistoa mutur enbrionariotik atxikitzen zaio endometrioari.',
        roots: [n('blastozistoa', undefined, [
          n('enbrioblastoa', 'barruko zelula-masa', [n('mutur-enbrionarioa', 'kokapena')]),
          n('trofoblastoa', 'kanpoko geruza', [n('endometrio-epitelioa', 'hari atxiki', [
            n('habiratzea', '6.–7. egunetan hasi'),
          ])]),
          n('blastozelea', 'likidoz betetako barrunbea'),
        ])],
      },
    ],
  },
  {
    week: 2, short: 'Bigarren astea',
    flows: [
      {
        id: 'diskoaren-bi-orriak', title: 'Enbrioblastoa eta bi orriko diskoa', stage: 'eguna-8',
        lead: 'Epiblastoa amnios-barrunbearen aldean dago eta hipoblastoa blastozistoaren barrunbearen aldean.',
        roots: [n('enbrioblastoa', undefined, [n('bi-orriko-diskoa', 'bi geruzatan bereizi', [
          n('epiblastoa', 'dortsala', [n('amnioblastoak', 'bereizi', [n('amnios-barrunbea', 'sabaia mugatu')])]),
          n('hipoblastoa', 'bentrala', [n('heuser-mintza', 'zelulak hedatu', [n('hasierako-bitelo-zakua', 'horma mugatu')])]),
        ])])],
      },
      {
        id: 'trofoblastoaren-geruzak', title: 'Trofoblastoaren bi geruzak eta lakuak', stage: 'eguna-9',
        lead: 'Zitotrofoblastoko zelulak zatitu eta kanpoko geruza multinukleatuan txertatzen dira.',
        roots: [n('trofoblastoa', undefined, [
          n('zitotrofoblastoa', 'barruan', undefined, 'zelulen arteko mugak ikusgai'),
          n('sinzitiotrofoblastoa', 'kanpoan', [
            n('bakuolak', 'barruan agertu', [n('lakuak', 'bat egin', [n('sare-lakunarra', 'elkarren artean komunikatu')])]),
            n('sinusoideak', 'amaren hodien pareta higatu', [n('zirkulazio-uteroplazentarioa', 'amaren odola lakuetara sartu')]),
          ]),
        ])],
      },
      {
        id: 'korionaren-barrunbea', title: 'Enbrioi kanpoko mesodermoaren banaketa', stage: 'eguna-11-12',
        lead: 'Mesodermoan espazioak ireki eta elkartu ahala, korion-barrunbeak bi orri bereizten ditu.',
        roots: [n('enbrioi-kanpoko-mesodermoa', undefined, [
          n('korion-barrunbea', 'espazioak batu'),
          n('somatopleura-kanpokoa', 'zitotrofoblastoa eta amniosa estali'),
          n('esplaknopleura-kanpokoa', 'bitelo-zakua estali'),
          n('finkapen-pedikulua', 'zatitu gabeko zubia', [n('zilborrestea', 'haren eraketan parte hartu')]),
        ])],
      },
      {
        id: 'hamahirugarren-eguna', title: 'Bitelo-zaku berria eta lehen biloxkak', stage: 'eguna-13',
        lead: 'Barruan bitelo-zakua berrantolatzen den bitartean, kanpoan lehen biloxkak agertzen dira.',
        roots: [
          n('hasierako-bitelo-zakua', undefined, [
            n('bitelo-zaku-sekundarioa', 'hipoblastoko zelulek berriz mugatu'),
            n('kiste-exozelomikoak', 'askatutako hondarrak', undefined, 'korion-barrunbean'),
          ]),
          n('zitotrofoblastoa', undefined, [n('biloxka-primarioa', 'sinzitiotrofoblastoan zutabeak eratu', undefined, 'oraindik odol-hodirik gabe')]),
        ],
      },
    ],
  },
  {
    week: 3, short: 'Hirugarren astea',
    flows: [
      {
        id: 'epiblastoaren-hiru-bideak', title: 'Gastrulazioa eta hiru ernetze-orriak', stage: 'gastrulazioa',
        lead: 'Epiblastoko zelulen ibilbideak erabakitzen du zein ernetze-orri osatuko duten.',
        roots: [n('epiblastoa', undefined, [
          n('lerro-primitiboa', 'zelulak inbaginatu', [
            n('endodermoa', 'lehenek hipoblastoa ordeztu'),
            n('mesodermo-intraenbrionarioa', 'hurrengoak bi orrien artean kokatu'),
          ]),
          n('ektodermoa', 'gainazalean geratu'),
        ])],
        pitfalls: ['Enbrioiaren hiru orriak epiblastotik datoz, baita behin betiko endodermoa ere.'],
      },
      {
        id: 'mesodermoaren-mugak', title: 'Mesodermorik gabeko bi mintzak', stage: 'mesodermoa-hedatzen',
        lead: 'Mesodermoa alboetara eta kranealki hedatzen da. Bi gunetan ektodermoa eta endodermoa zuzenean ukitzen dira.',
        roots: [n('hiru-orriko-diskoa', undefined, [
          n('mintz-bukofaringeoa', 'mutur kranealean', [n('estomodeoa', 'aho primitiboaren sakonunean')]),
          n('kloaka-mintza', 'mutur kaudalean', [n('proktodeoa', 'uzki primitiboaren sakonunean')]),
        ])],
      },
      {
        id: 'notokordaren-ardatza', title: 'Nodotik notokordara', stage: 'notokorda',
        lead: 'Zelulak erdiko lerroan mugitzen dira plaka prekordalerantz. Notokordak gorputzaren ardatza markatzen du.',
        roots: [n('nodo-primitiboa', undefined, [
          n('zelula-prenotokordalak', 'hobitxotik sartu', [
            n('notokorda-plaka', 'endodermoan txertatu', [
              n('notokorda', 'plaka tolestu eta askatu', [n('plaka-neurala', 'gaineko ektodermoa induzitu')]),
            ]),
          ]),
        ])],
        pitfalls: ['Plaka neurala ektodermotik dator. Notokordak haren eraketa induzitzen du.'],
      },
      {
        id: 'biloxken-heldutasuna', title: 'Biloxka primariotik tertziariora', stage: 'biloxkak',
        lead: 'Biloxkaren erdigunean zer dagoen begiratuta bereiz daitezke hiru faseak.',
        roots: [n('biloxka-primarioa', undefined, [
          n('biloxka-sekundarioa', 'enbrioi kanpoko mesodermoa sartu', [
            n('biloxka-tertziarioa', 'kapilarrak eratu', [
              n('biloxka-kapilarrak', 'fetuaren odola barruan'),
              n('biloxka-arteko-espazioa', 'amaren odola kanpoan'),
            ]),
          ]),
        ], 'zitotrofoblastoa barruan, sinzitiotrofoblastoa kanpoan')],
      },
    ],
  },
  {
    week: 4, short: 'Enbrioi garaia',
    flows: [
      {
        id: 'nerbio-hodiaren-itxiera', title: 'Neurulazioa eta nerbio-sistema zentrala', stage: 'neurulazioa',
        lead: 'Plaka neuralaren erdialdea hondoratu eta ertzak altxatzen dira. Tolesdurak elkartzean hodi neurala ixten da.',
        roots: [n('ektodermoa', undefined, [
          n('plaka-neurala', 'loditu', [n('ildo-neurala', 'erdialdea hondoratu', [
            n('tolesdura-neuralak', 'alboetan altxatu', [n('hodi-neurala', 'fusionatu', [
              step('Hiru garun-xixku primarioak', 'mutur kranealean', [
                n('prosentzefaloa', 'aurrean'), n('mesentzefaloa', 'erdian'), n('erronbentzefaloa', 'atzean'),
              ]),
              n('ornomuina', 'zati kaudalean'),
            ])]),
          ])]),
          n('azaleko-ektodermoa', 'hodiaren gainetik itxi', [step('Epidermisa', 'bereizi')]),
        ])],
      },
      {
        id: 'gandorraren-ibilbideak', title: 'Gandor neuralaren migrazioak', stage: 'gandor-neurala',
        lead: 'Gandor neuraleko zelulak tolesdura neuralen ertzetatik askatu eta gorputzeko hainbat eskualdetara migratzen dira.',
        roots: [n('gandor-neurala', undefined, [
          n('buru-aurpegi-hezurrak', 'buru aldera', undefined, 'hezur batzuen mesenkima'),
          n('odontoblastoak', 'hortz-hasieretara'),
          n('gongoil-errakideoak', 'ornomuinaren alboetara'),
          n('schwann-zelulak', 'nerbio periferikoetan zehar'),
          n('giltzurrun-gaineko-muina', 'giltzurrun gaineko guruinera'),
          n('melanozitoak', 'azalerantz'),
        ])],
      },
      {
        id: 'mesodermoaren-hiru-zatiak', title: 'Mesodermoa erditik alboetara', stage: 'mesodermoa-banatzen',
        lead: 'Notokordatik kanporantz hiru eremu bereizten dira. Alboko mesodermoaren bi orrien artean zeloma irekitzen da.',
        roots: [n('mesodermo-intraenbrionarioa', undefined, [
          n('mesodermo-paraxiala', 'ardatzaren ondoan', [n('somitak', 'segmentatu', [
            n('esklerotoma', 'bentromediala', [n('ornoak', 'notokordaren inguruan'), n('saihetsak', 'toraxean')]),
            n('dermatomiotoma', 'dortsala', [n('dermatoma', 'bizkarreko dermisa'), n('miotoma', 'eskeleto-muskuluak')]),
          ])]),
          n('bitarteko-mesodermoa', 'erdiko eremuan', [n('kordoi-nefrogenoa', 'alde kaudalean', [n('giltzurruna', 'garapenean parte hartu')])]),
          n('alboko-mesodermoa', 'kanpoalderantz', [
            n('paretako-orria', 'ektodermoaren ondoan'),
            n('enbrioi-barruko-zeloma', 'orrien artean'),
            n('errai-orria', 'endodermoaren ondoan'),
          ]),
        ])],
      },
      {
        id: 'tolespenak-eta-hestea', title: 'Tolespenak eta heste primitiboaren hiru eremuak', stage: 'endodermoa',
        lead: 'Tolespen kraneokaudalak eta alboko tolespenek bitelo-zakuaren zati bat enbrioiaren barruan uzten dute.',
        roots: [n('endodermoa', undefined, [step('Heste primitiboaren epitelioa', 'tolespenen ondorioz', [
          n('aurreko-hestea', 'kranealki', [n('arnas-hastapena', 'pareta bentraletik')]),
          n('erdiko-hestea', 'erdian', [n('hodi-onfalomesenterikoa', 'bitelo-zakuarekiko lotura')]),
          n('atzeko-hestea', 'kaudalki', [n('kloaka', 'bertan amaitu')]),
        ])])],
        pitfalls: ['Hestearen epitelioa endodermotik dator. Pareta muskularra eta ehun konektiboa errai-orritik datoz.'],
      },
    ],
  },
  {
    week: 5, short: 'Enbrioia eta fetua',
    flows: [
      {
        id: 'aurpegiko-aldaketak', title: 'Aurpegiko plakak eta belarriaren goraguneak', stage: 'enbrioia-42-56',
        lead: 'Plakak gainazaleko lodiguneak dira. Barrurantz sartzean hobitxoak sortzen dituzte.',
        roots: [
          n('kristalinoaren-plaka', undefined, [n('kristalinoaren-hobitxoa', 'inbaginatu', [step('Kristalinoaren xixkua', 'ektodermotik askatu')])]),
          n('sudur-plaka', undefined, [n('sudur-hobia', 'erdialdea hondoratu')]),
          n('belarriaren-goraguneak', undefined, [n('belarriaren-pabiloia', 'elkartu eta birmoldatu')]),
        ],
      },
      {
        id: 'adarretako-plakak', title: 'Gorputz-adarren hasikinetatik hatzetara', stage: 'gorputz-adarrak',
        lead: 'Hasikinaren mutur distala lautzen da. Plakan izpiak agertzen dira eta haien arteko ehuna desagertzean hatzak bereizten dira.',
        roots: [
          n('goiko-gorputz-adarraren-hasikina', undefined, [
            n('esku-plaka', 'muturra lautu', [n('hatzetako-izpiak', 'plakan agertu', [n('atzamarrak', 'izpien artean ehuna galdu')])]),
            n('besoa', 'zati proximala'), n('besaurrea', 'tarteko zatia'),
          ]),
          n('beheko-gorputz-adarraren-hasikina', undefined, [
            n('oin-plaka', 'muturra lautu', [n('hatzetako-izpiak', 'plakan agertu', [n('behatzak', 'izpien artean ehuna galdu')])]),
            n('izterra', 'zati proximala'), n('berna', 'tarteko zatia'),
          ]),
        ],
        pitfalls: ['Goiko adarrak lehenago garatzen dira. Eskuetako hatzak oinetakoak baino lehen bereizten dira.'],
      },
      {
        id: 'enbrioitik-fetura', title: 'Enbrioi-arotik fetu-arora', stage: 'iraupena',
        lead: 'Garapenaren asteak ernalkuntzatik zenbatzen dira. Haurdunaldiaren adin klinikoa azken hilekoaren lehen egunetik zenbatzen da.',
        roots: [
          n('ernalkuntza', undefined, [n('enbrioi-aroa', '3.–8. asteetan', [
            n('fetu-aroa', '9. astetik jaiotzara', [n('erditze-data', 'ernalkuntzatik 38 aste inguru')], 'hazkundea eta organoen heltzea'),
          ], 'organogenesia')]),
          n('azken-hilekoa', undefined, [n('erditze-data', 'lehen egunetik 40 aste inguru')]),
        ],
      },
      {
        id: 'lakioen-itzulera', title: 'Heste-lakioen irteera eta itzulera', stage: 'hirugarren-hilabetea',
        lead: 'Hestea azkar luzatzen denean, barrunbe abdominalean ez dago oraindik lakio guztientzako lekurik.',
        roots: [n('erdiko-hestea', undefined, [n('heste-lakioak', 'luzatu eta tolestu', [
          n('zilbor-ernia-fisiologikoa', '6. astean zilborrestera irten', [
            n('barrunbe-abdominala', 'barrunbea handitu ahala itzuli'),
          ]),
        ])])],
      },
    ],
  },
  {
    week: 6, short: 'Fetua eta karena',
    flows: [
      {
        id: 'korionaren-bi-aldeak', title: 'Korion hostotsua eta korion leuna', stage: 'korion-hostotsua',
        lead: 'Biloxkek ez dute bilakaera bera korion osoan. Mutur enbrionarioan ugaritzen dira eta kontrako aldean atzera egiten dute.',
        roots: [n('korioia', undefined, [
          n('korion-hostotsua', 'biloxkak ugaritu', [n('dezidua-basala', 'ondoan')]),
          n('korion-leuna', 'biloxkak galdu', [
            n('dezidua-kapsularra', 'hasieran ondoan'),
            n('paretako-dezidua', 'kapsularra endekatzean harekin fusionatu'),
          ]),
        ])],
      },
      {
        id: 'karenaren-bi-jatorriak', title: 'Karenaren fetu-atala eta ama-atala', stage: 'karena-aterminoa',
        lead: 'Fetuaren aurpegian hodi korionikoak bereizten dira. Amaren aurpegian deziduaren trenkadek kotiledoiak mugatzen dituzte.',
        roots: [
          n('korion-hostotsua', undefined, [n('karenaren-fetu-atala', 'osatu')]),
          n('dezidua-basala', undefined, [n('karenaren-ama-atala', 'osatu')]),
        ],
        joinVia: 'elkarrekin osatu',
        join: n('karena', undefined, [
          n('fetuaren-aurpegia', 'amniosak estalita', [n('korioneko-odol-hodiak', 'zilborrestetik adarkatu')]),
          n('amaren-aurpegia', 'itxura lobulatua', [n('kotiledoiak', 'trenkadek mugatu')]),
        ]),
      },
      {
        id: 'karenaren-bi-zirkuituak', title: 'Amaren eta fetuaren odolaren ibilbideak', stage: 'biloxka-askeak',
        lead: 'Amaren odolak biloxkak inguratzen ditu. Fetuaren odola biloxken kapilarren barrutik igarotzen da.',
        roots: [
          n('arteria-espiralak', undefined, [n('biloxka-arteko-espazioa', 'amaren odola sartu', [
            n('endometrio-zainak', 'amaren zirkulaziora itzuli'),
          ])]),
          { label: 'Bi zilbor-arteriak', kids: [n('korioneko-odol-hodiak', 'fetutik karenara', [
            n('biloxka-kapilarrak', 'gasak eta mantenugaiak trukatu', [
              step('Zilbor-zaina', 'odol oxigenatua fetura itzuli'),
            ]),
          ])] },
        ],
        pitfalls: ['Bi odol-fluxuen arteko elkartrukea karena-mugan zehar egiten da. Normalean ez dira zuzenean nahasten.'],
      },
      {
        id: 'zilbor-hestearen-bilakaera', title: 'Hasierako zilbor-hestetik behin betikora', stage: 'zilbor-hestea',
        lead: 'Amniosa zabaltzean finkapen-pedikulua eta hodi onfalomesenterikoa inguratzen ditu.',
        roots: [n('hasierako-zilbor-hestea', undefined, [
          n('heste-lakioak', 'aldi baterako barruan', [n('barrunbe-abdominala', 'bertara itzuli')]),
          n('hodi-onfalomesenterikoa', 'bitelo-zakuarekiko lotura', [{ label: 'Desagertu', gone: true, via: 'endekatu' }]),
          n('behin-betiko-zilbor-hestea', 'birmoldatu', [
            n('zilbor-hodiak', 'bi arteria eta zain bat'),
            n('wharton-gelatina', 'hodiak inguratu eta babestu'),
          ]),
        ])],
      },
    ],
  },
];
