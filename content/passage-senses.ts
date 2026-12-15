import type { Part } from './passage-focus';

export const sensoryPaths: Record<string, readonly Part[]> = {
  'w19/2/p8/s1': [
    ['sare zerbikala (lepokoa), nerbio sare brakiala (besokoa)', 'zentrala-periferikoa', 4],
    ['lunbar/sakroan nerbio sare lunbarra eta sakroa', 'zentrala-periferikoa', 5],
  ],
  'w19/3.1/p4/s3': [
    ['nahiz eta luzapena larruazalerantz joan', 'sustraiak-gongoila', 4],
    ['larruazaletik neurona sentsitiboen somarantz', 'aktu-erreflexua', 2],
  ],
  'w19/3.1/p5/s1': [
    ['atzeko sustrai gongoilean dauden neuronen somara', 'sustraiak-gongoila', 3],
    ['luzapen zentraletik (zentripetoa) bizkarrezur-muinera bideratzen da', 'aktu-erreflexua', 3],
  ],
  'w19/3.2/p4/s1': [
    ['informazio sentsitiboa bizkarrezur-muinera iristen denean', 'aktu-erreflexua', 3],
    ['sinapsi baten bidez interneuronetara transmititzen da', 'aktu-erreflexua', 4],
    ['neurona motorrak aktibatzen dituzte', 'aktu-erreflexua', 5],
  ],
  'w19/3.2/p8/s2': [
    ['kortex sentsitiboko neurona batek', 'borondatezko-mugimenduak', 3],
    ['informazio hori kortex motorrera pasatuko du', 'borondatezko-mugimenduak', 4],
  ],
  'w19/4/p4/s2': [
    ['gandor neuraleko zelulak askatu eta bereiztu egiten dira', 'gandor-neurala', 3],
    ['egitura desberdinak eratuko dituzte', 'gandor-neurala', 4],
  ],
  'w19/5/p4/s6': [
    ['hasieran geruza marginala deitzen zaio', 'ornomuin-geruzak', 4],
    ['gero gai zuria izango da', 'gai-grisa-zuria', 4],
  ],
  'w19/5.1/p6/s2': [
    ['garapenean bizkarrezurra ornomuina baino gehiago luzatzen denez', 'ornomuinaren-igoera', 1],
    ['zuloak beheruntz mugitu egin dira bizkarra luzatu egin delako', 'ornomuinaren-igoera', 3],
  ],
  'w19/5.1/p16/s1': [
    ['Dura materra burmuinean kraneoari lotuta dago', 'garuneko-meningeak', 4],
    ['bizkarrezurrean ez dago hezurrari lotuta', 'garuneko-meningeak', 5],
    ['hezurra eta Dura materraren artean: gantza, nerbioak eta odol hodiak daude', 'meningeak', 5],
  ],
  'w19/5.1/p17/s1': [
    ['zaldi buztanaren erdian agertzen da', 'ornomuinaren-igoera', 4],
    ['pia materraren luzapen bat da', 'ornomuinaren-igoera', 6],
  ],
  'w19/7/p4/s1': [
    ['Hodia zabaltzen bada, barrunbea zabalduko da', 'bentrikuluak', 2],
    ['telentzefaloaren barruan 2 bentrikuluak agertuko dira: alboko bentrikuluak', 'bentrikuluak', 3],
  ],
  'w19/8/p6/s1': [
    ['Alboko bentrikuluetan dagoen likidoa', 'bentrikuluak', 3],
    ['III bentrikulura pasatu behar da Monroe zuloa', 'likido-zefalorrakideoa', 4],
  ],
  'w19/9/p9/s1': [
    ['hezurra eta duramaterraren artean espazio epidurala sortzen da', 'garuneko-meningeak', 5],
    ['espazio horretan gantza, zain txikiak eta nerbioak aurki daitezke', 'meningeak', 5],
  ],

  'w20/2.1.3/p3/s6': [
    ['hodi neural hori geroz eta estuagoa da', 'mesentzefaloa', 1],
    ['erdian garun-akueduktoa', 'mesentzefaloa', 3],
  ],
  'w20/2.3/p8/s4': [
    ['talamotik pasatu behar dira eta bertan sinapsia egin behar dute', 'dientzefaloa', 3],
    ['usaimenarena izan ezik', 'dientzefaloa', 4],
  ],
  'w20/2.3.1/p3/s4': [
    ['hipofisi poltsa gero eta handiagoa egiten delako, gorutz mugitu', 'hipofisia', 3, 0.4],
    ['azkenean estomodeotik askatzen delako', 'hipofisia', 3],
    ['infundibuluan garatzen ari den neurohipofisiarekin batuz (fusionatu gabe)', 'hipofisia', 4],
  ],
  'w20/2.3.1/p3/s5': [
    ['infundibulutik (dientzefalotik, hipotalamotik) ateratakoa neurohipofisi', 'hipofisia', 4],
    ['estomodeotik (Rathke poltsatik) ateratzen den atala adenohipofisia', 'hipofisia', 3],
  ],
  'w20/2.3.1/p3/s7': [
    ['Hiposifi osoa hipotalamotik eskegita geratuko da', 'hipofisia', 1],
    ['lotzen dituen “lepoari” infundibulua deitzen jarraituko zaio', 'hipofisia', 4],
  ],
  'w20/2.4/p4/s1': [
    ['5. astean garun kortexa lamina nahiko fina da', 'telentzefaloa', 3, 0.354],
    ['gero loditzen joango da', 'telentzefaloa', 3, 0.398],
    ['bihurguneak eratzen dira gizakien hemisferioetan', 'telentzefaloa', 3],
  ],
  'w20/2.4/p7/s1': [
    ['Tartean dientzefaloaren talamo eta hipotalamoa kokatzen dira', 'dientzefaloa', 2],
    ['hemisferio bien oinaldean beste egitura bat dago, oinaldeko nukleoak', 'telentzefaloa', 4],
  ],
  'w20/2.4.1/p6/s1': [
    ['Aurrekaldean: Aurreko komisura', 'komisurak', 1],
    ['Atzekaldean (epitalamoaren mailan): Atzeko komisura', 'komisurak', 3],
    ['Gorputz kailukara (10. astean eratuko dena aurrekaldetik atzekaldera)', 'komisurak', 2],
  ],
  'w20/3.1/p4/s1': [
    ['Neurona sinpatikoen somak ornomuineko adar lateraletan kokatzen dira', 'sinpatikoa', 1],
    ['gero aurreko sustraitxoetatik ateratzen dira', 'sinpatikoa', 2],
  ],
  'w20/3.1/p5/s2': [
    ['ornomuinetik datorren axoiarena, adar komunikante zuria', 'sinpatikoa', 2],
    ['adar komunikante grisa (ez dagoelako mielinizatuta)', 'sinpatikoa', 3],
  ],
  'w20/3.2/p5/s1': [
    ['Nerbio bagoa dagokion erraietaraino iristen da', 'parasinpatikoa', 3],
    ['erraiaren horman egiten du sinapsia', 'parasinpatikoa', 4],
  ],

  'w21/2/p20/s2': [
    ['atzeko sustraieko gongoilera iritsiko dira', 'sustraiak-gongoila', 3],
    ['beste adarretik (atzeko sustraia) ornomuinera sartuko da', 'sustraiak-gongoila', 4],
  ],
  'w21/3/p4/s3': [
    ['Garunean hezurrari (kraneoari) itsatsita egongo da', 'garuneko-meningeak', 2],
    ['ez dago bizkarrezurrari (ornomiunari) lotuta', 'meningeak', 2],
  ],
  'w21/3/p8/s1': [
    ['Neuroblastoetatik neuronak aterako dira', 'ornomuin-geruzak', 3],
    ['gai grisa aurkitzen da (manto geruzatik dator)', 'ornomuin-geruzak', 4],
    ['bertan neuronen somak egongo dira', 'sustraiak-gongoila', 1],
  ],
  'w21/3/p12/s3': [
    ['sentsazio hori ornomuinean sartu', 'aktu-erreflexua', 2],
    ['sistema sentsitiboak informazioa pasako dio sistema motorrari', 'aktu-erreflexua', 3],
    ['neurona motore horrek bidaliko du agindua muskulura hanka mugitzeko', 'aktu-erreflexua', 4],
  ],
  'w21/4/p3/s2': [
    ['Larruazaleko nerbiotik sartu', 'borondatezko-mugimenduak', 2],
    ['burmuinean, konsziente egingo da', 'borondatezko-mugimenduak', 3],
    ['burmuineko neurona sentsitiboak neurona motorrari agindua bidaliko dio', 'borondatezko-mugimenduak', 4],
    ['nerbio motoreak muskuluari agindua bidaliko dio', 'borondatezko-mugimenduak', 5],
  ],
  'w21/4/p4/s1': [
    ['Sentsazioak atzeko sustraietatik heltzen dira', 'borondatezko-mugimenduak', 2],
    ['agindu motorra aurreko sustraitik ateratzen da', 'borondatezko-mugimenduak', 5],
  ],
  'w21/5/p8/s1': [
    ['Sentsazioak atzeko sustraietatik heltzen dira', 'aktu-erreflexua', 2],
    ['agindu motorra aurreko sustraitik ateratzen da', 'aktu-erreflexua', 4],
  ],
  'w21/6/p3/s1': [
    ['hasieran plaka bezala gelditzen dira gandor neuraleko zelulak', 'gandor-neurala', 2],
    ['gero banatu egiten dira hodiaren alde bietarantz', 'gandor-neurala', 3],
    ['atze-alboetan metatu —> atzeko sustraietako gongoilak eratu', 'gandor-neurala', 4],
  ],
  'w21/7/p10/s1': [
    ['neuroepitelioko zelulek', 'ornomuin-geruzak', 2],
    ['(neuroblastoetatik eratorriak) neuronak emango dituzte', 'ornomuin-geruzak', 3],
    ['hauek gai grisa eratuko dute', 'ornomuin-geruzak', 4],
    ['hauen axoiak kanporantz geratuko dira eta gai zuria osatuko dute', 'ornomuin-plakak', 3],
  ],
  'w21/8/p4/s2': [
    ['ornomuina (trinkoa) ez da bizkarrezuraren amaierararte iritsiko', 'ornomuinaren-igoera', 3],
    ['gutxigorabehera L1-T12/L2 mailetara bakarrik iritsiko da', 'ornomuinaren-igoera', 4],
  ],
  'w21/12/p3/s5': [
    ['xixkuak eratzen direnean', 'bentrikuluak', 1],
    ['barneko hutsune horiek zabaldu egiten dira eta bentrikuluak sortzen dira', 'bentrikuluak', 2],
  ],
  'w21/12/p7/s1': [
    ['Dientzefaloan (talamoaren mailan)→III. bentrikulua', 'bentrikuluak', 5],
    ['Alboko bentrikuluak eta III. bentrikulua komunikatzeko', 'likido-zefalorrakideoa', 3],
  ],
  'w21/13/p4/s1': [
    ['likidoa bentrikulu lateraletatatik', 'bentrikuluak', 4],
    ['bentrikulu arteko zuloa/Monro zuloa', 'bentrikuluak', 5],
    ['3.bentrikulura iritsi, akueduktutik pasatu eta 4. bentrikulura iritsiko da', 'likido-zefalorrakideoa', 3],
  ],
  'w21/13/p5/s2': [
    ['likidoa 4.bentrikulura iristean', 'likido-zefalorrakideoa', 3],
    ['zati batek hodi ependimarioaren barnetik jarraituko du', 'likido-zefalorrakideoa', 4],
    ['nerbio-sistema zentrala inguratzeko', 'likido-zefalorrakideoa', 5],
  ],

  'w22/2.1.2/p2/s2': [
    ['sabai plaka zabaldu egiten da', 'zubia', 2, 0.346],
    ['alde dortsalean zegoen hegal plaka alboetarantz irekitzen dira', 'zubia', 2],
  ],
  'w22/2.1.2/p5/s2': [
    ['4. bentrikuluaren sabaian zerebeloa (edo garuntxoa) eratuko da', 'garuntxoa', 3],
    ['zoruan zubia egongo da', 'zubia', 4],
  ],
  'w22/2.2/p3/s2': [
    ['4. bentrikuluaren sabaian zerebeloa (edo garuntxoa) eratuko da', 'garuntxoa', 3],
    ['zoruan zubia egongo da', 'zubia', 4],
  ],
  'w22/2.2/p4/s3': [
    ['ezpain erronbikoak alde medialera hazten doaz', 'garuntxoa', 2, 0.477],
    ['alde medialean batu egingo dira, zerebelo plaka eratuz', 'garuntxoa', 2],
  ],
  'w22/2.2/p4/s4': [
    ['Zereblo plaka alde kaudalerantz hazi', 'garuntxoa', 3, 0.82],
    ['4. bentrikuluaren zorua estalita geldituko da', 'garuntxoa', 3],
  ],
  'w22/2.3.1/p3/s1': [
    ['dientzefaloan dagoen hipotalamotik', 'dientzefaloa', 5],
    ['beheranzko luzapen bat hasten da: infundibulua', 'hipofisia', 2],
  ],
  'w22/2.3.1/p3/s2': [
    ['estomodeoaren sabaitik', 'hipofisia', 2, 0.216],
    ['ektodermozko ebaginazio bat ateratzen da goruntz Rathke poltsa', 'hipofisia', 2],
  ],
  'w22/2.4/p3/s2': [
    ['Biak handituko dira hemisferioak sortuz', 'telentzefaloa', 1, 0.059],
    ['dientzefaloa estaliko dute', 'telentzefaloa', 1],
  ],
  'w22/2.4/p3/s4': [
    ['pareta lodituko dira', 'telentzefaloa', 2, 0.224],
    ['bentriikuluak gero eta txikiagak egingo dira', 'telentzefaloa', 2],
  ],
  'w22/2.4/p3/s6': [
    ['telentzefaloa hazten denean', 'telentzefaloa', 3, 0.39],
    ['bihurguneak egingo ditu', 'telentzefaloa', 3],
  ],
  'w22/2.4/p5/s1': [
    ['Garun pedunkuluetaraino heldu diren axoiak', 'mesentzefaloa', 2],
    ['telentzefaloraino barneko kapsulatik iristen dira', 'telentzefaloa', 5],
  ],
  'w22/3.1/p7/s1': [
    ['Alboko adarrean dagoen neurona sinpatikoaren axoi mielinizatua', 'sinpatikoa', 1],
    ['aurreko sutraitik ateratzen da', 'sinpatikoa', 2, 0.225],
    ['(adar komunikante zuritik) da eta bertatik katera pasatzen da', 'sinpatikoa', 2],
  ],
  'w22/3.1/p8/s1': [
    ['Gongoil parabentrebralean dagoen neurona batekin sinaptatzea', 'sinpatikoa', 3, 0.398],
    ['gongoiletik axoia ateratzea (gongoil osteko/atzeko neuronarena)', 'sinpatikoa', 3],
  ],
  'w22/3.1/p9/s1': [
    ['Kate sinpatikoko gongoiletik pasa eta aurreantz jarraitzea', 'sinpatikoa', 4, 0.568],
    ['beste gongoil batera, gongoil prbentrebralera iristen da', 'sinpatikoa', 4],
  ],
  'w22/3.2/p5/s2': [
    ['Bagoa zeharkako kolonaren lehen ⅔ etara heltzen da', 'parasinpatikoa', 3],
    ['erraien inguruan dauden nerbio sareetaraino iristen dira', 'parasinpatikoa', 4],
  ],

  'w23/2.1/p3/s2': [
    ['Entzumen plakodaren ektodermoa', 'entzumen-plakoda', 1],
    ['inbaginatuz doa mesenkimarantz', 'entzumen-plakoda', 2, 0.286],
    ['zabaldu egiten da barnean, entzumen hobitxoa sortuz', 'entzumen-plakoda', 2],
    ['hobitxo hau ektodermotik askatu eta entzumen xixkua eratuko da', 'entzumen-plakoda', 3],
  ],
  'w23/2.1/p7/s3': [
    ['luzakina luzatzen doan heinean', 'xixkuaren-atalak', 2],
    ['bi eremu bereizten hasten dira', 'xixkuaren-atalak', 3],
  ],
  'w23/2.1.1/p3/s1': [
    ['sakuluaren beheko muturretik ebaginazio bat hazten da', 'koklea-hodia', 1],
    ['luzatzen da hodi forma hartuz', 'koklea-hodia', 2, 0.402],
    ['hemen entzumenaren erraia aurkituko dugu', 'koklea-ebakia', 6],
  ],
  'w23/2.1.1/p3/s2': [
    ['Hau kiribildu egingo da', 'koklea-hodia', 2, 0.465],
    ['8. asterako ardatz bertikalean bi buelta eta erdi emanda izango ditu', 'koklea-hodia', 2],
    ['piramide forma hartuz', 'koklea-hodia', 3],
  ],
  'w23/2.1.1/p4/s3': [
    ['kartilago zelula bihurtzen dira', 'koklea-ebakia', 1],
    ['horiek gero hezur-zelulak bihurtuko dira', 'koklea-ebakia', 3],
  ],
  'w23/2.1.1/p12/s1': [
    ['eremu batzuk likidoz beteta egotearen', 'koklea-ebakia', 8],
    ['soinuak, uhinak dira, tinpano mintzera heltzen direnak', 'entzumena', 1],
    ['tinpano-mintza mugitzea', 'entzumena', 2],
  ],
  'w23/2.1.1/p12/s3': [
    ['Tinpano-mintza mugitzean', 'entzumena', 2],
    ['kate moduan antolatutako hezurtxoetatik leiho obaleko mintzera arte', 'entzumena', 3],
    ['barne belarriko perilinfa mugitzea', 'entzumena', 4],
  ],
  'w23/2.1.1/p12/s5': [
    ['mugimendu horren informazioa da neuronek hartzen dutena', 'entzumena', 6],
    ['gongoil kiribiletako beste neuronetara transmititzen da', 'entzumena', 7],
  ],
  'w23/2.1.2/p3/s6': [
    ['fusionatutako/itsatsitako hormak', 'hodi-erdizirkularrak', 2],
    ['desagertu/endekatu egiten dira', 'hodi-erdizirkularrak', 3, 0.408],
    ['utrikuluari lotuta dauden hodiak bakarrik geratzen dira', 'hodi-erdizirkularrak', 3],
  ],
  'w23/2.1.2/p8/s2': [
    ['Burua biratzean, belarrietako endolinfa mugitzen da', 'anpulua-makula', 2, 0.207],
    ['kupula migitu egiten da', 'anpulua-makula', 2, 0.253],
    ['zilioak ezkerretara edo eskuinera mugituko dira', 'anpulua-makula', 2],
  ],
  'w23/2.1.2/p20/s2': [
    ['Gandor neuraleko zelulak migratzen dute', 'gongoil-estatoakustikoa', 2, 0.31],
    ['kokatzen dira entzumen xixkuaren alde medialean', 'gongoil-estatoakustikoa', 2],
    ['bai orekaren gongoila bai gongoil kiribila, entzumenarena', 'gongoil-estatoakustikoa', 3],
  ],
  'w23/3.1/p5/s1': [
    ['1. faringe arrailduratik kanpoko entzumen hodia eratzen dabil', 'kanpoko-belarria', 1],
    ['meato tapoi bat izango du', 'tinpano-kutxa', 2],
  ],
  'w23/3.1/p8/s1': [
    ['hezurtxoen inguruan dauden mesenkimako zelulak hil egiten dira', 'tinpano-kutxa', 5, 0.63],
    ['bertan tinpano kutxa eratzen da (barnean hezurtxoak)', 'tinpano-kutxa', 5],
  ],
  'w23/3.1/p8/s2': [
    ['Mailua tinpanoari lotuta dago', 'tinpano-kutxa', 6],
    ['tinpanoa mugitzean', 'entzumena', 2],
    ['ointokiak lehio obalean dagoen mintza mugituz', 'entzumena', 3],
  ],
  'w23/4.1/p3/s2': [
    ['tolestu egingo dira', 'kanpoko-belarria', 3, 0.61],
    ['belarriaren pabiloia eratuz', 'kanpoko-belarria', 3],
  ],

  'w24/1/p4/s6': [
    ['plakodak, jada lodiagoak, barnerantz sartzen dira', 'ikusmen-ildoak', 4, 0.684],
    ['xixkuak kopa itxura hartuko dute', 'ikusmen-ildoak', 4],
  ],
  'w24/1/p6/s1': [
    ['Argi uhinek zeharkatu egin behar dituzte egitura guzti horiek', 'sarrera', 2],
    ['erretinara heltzeko', 'konoak-bastoiak', 3],
    ['argia hartzen dituzten neuronak erretinan daudelako', 'konoak-bastoiak', 1],
  ],
  'w24/2/p3/s1': [
    ['barneko eta kanpoko geruzak', 'erretina', 1],
    ['bien hartean erretinaren barneko eremua', 'ikusmen-kopa', 1],
    ['garapenean zehar galduko dena', 'erretina', 3],
  ],
  'w24/2/p3/s4': [
    ['Hasieran kristalinoaren hobitxoa zena ikusmen kopan barneratuko da', 'kristalinoa', 1],
    ['kanpoko ektodermotik askatu', 'kristalinoa', 2],
    ['barnean xixku bat sortuz 5.astean: kristalino-xixkua', 'ikusmen-kopa', 2],
  ],
  'w24/2/p3/s9': [
    ['Hasieran irekita zegoen ildoa', 'ikusmen-kopa', 3],
    ['garapenaren 7. astean ixten da', 'ikusmen-kopa', 6],
  ],
  'w24/2/p3/s10': [
    ['pedikuluaren kanpoko geruza, barneko geruza', 'ikusmen-kopa', 5],
    ['arteria hialoidea (ildo koroidetik pasatzen dena)', 'ikusmen-kopa', 4],
  ],
  'w24/2.1/p4/s1': [
    ['Kristalinoaren atzeko horman dauden zelulak mugitzen hasten dira aurrerantz', 'kristalinoa', 3, 0.41],
    ['hasierako kristalino zuntzak eratzuz (itxura luzanga)', 'kristalinoa', 3],
  ],
  'w24/2.1/p5/s2': [
    ['Zuntz sekundario horiek', 'kristalinoa', 5],
    ['opako bihurtzen badira, kristalinoak gardentasuna galduko du', 'kristalinoa', 6],
  ],
  'w24/3.1/p4/s5': [
    ['Kanpoko neuroblasto geruzatik', 'erretina', 4],
    ['kono eta bastoien nukleoak', 'konoak-bastoiak', 1],
    ['zelula horietara argia iristeko', 'konoak-bastoiak', 3],
    ['aurreko atalak gardenak izan behar dira', 'sarrera', 2],
  ],
  'w24/3.1/p4/s7': [
    ['Barneko neuroblasto geruzatik', 'erretina', 4],
    ['zelula ganglionarrak eratuko dira', 'erretina', 6],
  ],
  'w24/3.1/p4/s10': [
    ['Axoi horietatik', 'erretina', 6],
    ['ikusmen nerbioa (II. bikote kraneala) eratuz', 'ikusmen-nerbioa', 2],
  ],
  'w24/3.1.1/p3/s1': [
    ['Kanpoko neuroblasto geruzan foto hartzaileak sortuko dira', 'konoak-bastoiak', 1],
    ['konoak (koloreak ikusteko) eta bastoiak (zuri beltzez ikusteko)', 'konoak-bastoiak', 2],
  ],
  'w24/3.1.1/p3/s3': [
    ['begiaren aurreko egiturak gardenak edo zulatuak izan behar', 'sarrera', 2],
    ['erretina bera ere gardena izan behar da', 'konoak-bastoiak', 3],
  ],
  'w24/3.2.2/p4/s1': [
    ['Irisean muskulu batzuk daude, estutu edo zabaldu egiten direnak', 'irisa', 4],
    ['begi-ninitik sartzen den izpi-kontzentrazioa kontrolatuz', 'irisa', 5],
  ],
  'w24/3.2.3/p3/s2': [
    ['Muskulu ziliarretik', 'gorputz-ziliarra', 1],
    ['kristalinora soka ezberdinez eratutako lotailu bat zabaltzen da', 'gorputz-ziliarra', 2],
  ],
  'w24/3.2.3/p4/s2': [
    ['Humore urtsua, atzeko ganbarara pasatzen da', 'gorputz-ziliarra', 4, 0.508],
    ['begi niniaren bidez, aurreko ganbarara heltzen da', 'gorputz-ziliarra', 4],
  ],
  'w24/3.3.1/p3/s1': [
    ['Hasieran kristalinoa odoleztatzeko geneukan arteria hialoidea', 'arteria-hialoidea', 1],
    ['desagertu egiten da', 'arteria-hialoidea', 2, 0.277],
    ['arteriak utzitako marka bat: hodi hialoidea', 'arteria-hialoidea', 2],
  ],
  'w24/3.3.2/p4/s1': [
    ['kristalinoaren aurrean begi-niniaren mintz bat dago', 'kornea', 3],
    ['mintz hori denborarekin endekatu egiten da', 'kornea', 4],
  ],
  'w24/4/p7/s2': [
    ['Humore urtsua ekoizten da gorputz ziliarretatik atzeko ganbarara', 'ganbarak', 2, 0.286],
    ['begi-ninia zeharkatuz pasatzen da aurreko ganbarara', 'ganbarak', 2],
  ],
  'w24/5/p3/s2': [
    ['betazalak luzatuz doaz', 'betazalak', 1],
    ['garapenaren 10.astean betazalak batuta daude', 'betazalak', 2],
  ],
  'w24/6/p3/s4': [
    ['pedikuluak ildo koroidea zeukan', 'ikusmen-kopa', 3],
    ['horren barnean arteria hialoidea', 'ikusmen-kopa', 4],
    ['axoi gutxi batzuz inguratuta', 'ikusmen-nerbioa', 1],
  ],
  'w24/6/p4/s1': [
    ['zelula ganglionarrak garatzen diren bitartean', 'erretina', 6],
    ['gero eta axoi gehiago agertuko dira', 'ikusmen-nerbioa', 3, 0.61],
    ['kanpoko geruza eta barneko geruza fusionatu egiten dira, axoiez beteko dira', 'ikusmen-nerbioa', 3],
    ['erretinaren erdiko arteria/ arteria zentrala, erretinaren erdiko zainaz', 'ikusmen-nerbioa', 4],
  ],
  'w24/6/p4/s2': [
    ['Arteria hialoidea zeharkatzen zuen erditik begia', 'arteria-hialoidea', 1],
    ['erretinaren gainetik zabalduko dira adarrak emanez', 'arteria-hialoidea', 3],
    ['nerbioaren barnean ibilbide berdina duten', 'ikusmen-nerbioa', 4],
  ],
};
