import type { Part } from './passage-focus';

export const organPaths: Record<string, readonly Part[]> = {
  'w10/1/p23/s2': [
    ['zilborrekoak (2 dira, eta odol oxigenatua garraiatzen dute)', 'zirkulazio-goiztiarra', 7],
    ['bitelinoak (2 dira, eta odol ez-oxigenatua garraiatzen dute)', 'zirkulazio-goiztiarra', 6],
    ['kardinal komunak', 'zirkulazio-goiztiarra', 5],
  ],
  'w10/1/p24/s1': [
    ['Goiko muturra (zefalikoa)→ Arteria muturra', 'zirkulazio-goiztiarra', 3],
    ['dauden arku aortikoen bitartez, aorta dortsaletara pasatu', 'zirkulazio-goiztiarra', 8],
  ],
  'w10/2/p3/s1': [
    ['Bihotz hodiaren goiko muturra, arteria muturra deitzen da', 'bihotz-atalak', 1],
    ['arku aortikoen bitartez odola pasatzen da aorta dortsaletara', 'zirkulazio-goiztiarra', 8],
  ],
  'w10/2/p7/s1': [
    ['Zain-sinuak (bilaterala eta bikoitza)', 'bihotz-atalak', 5],
    ['zilborreko zainak', 'zirkulazio-goiztiarra', 7],
    ['zain bitelino/onfalomesenterikoak', 'zirkulazio-goiztiarra', 6],
    ['zain kardinal komunak', 'zirkulazio-goiztiarra', 5],
  ],
  'w10/2/p8/s4': [
    ['Zainak → Zain sinuak', 'bihotz-atalak', 5],
    ['Aurikulak → Atal bentrikularra', 'bihotz-atalak', 4],
    ['Atal bulbarra', 'bihotz-atalak', 3],
  ],
  'w10/2/p15/s1': [
    ['ezkerrera, atzera eta gora', 'bihotz-lakioa', 3, 0.32],
    ['atal bulbarraren goi atzekaldean gelditu', 'bihotz-lakioa', 7],
  ],
  'w10/2/p18/s2': [
    ['atal bulbarra (behera eta eskuinera jaisten da)', 'bihotz-lakioa', 2],
    ['ezkerrean dagoen atal bentrikularrarekin (ezkerrean) jarraia da', 'bihotz-lakioa', 7],
    ['erreten aurikulubentrikularraren (zuloa) bitartez', 'atal-bentrikularra', 3],
  ],
  'w10/3.2/p6/s1': [
    ['goi-atzekaldean gelditu den bihotz lakioaren atal aurikularrarekin', 'atal-aurikularra', 3],
    ['erreten/hodi aurikulubentrikularraren bitartez', 'atal-bentrikularra', 3],
  ],
  'w10/3.4/p8/s3': [
    ['Hasierako aurikularen eta zain sinuaren arteko komunikazioa eskumalderantz mugitzen da', 'zain-sinua', 5],
    ['zain-sinua aurikula komunaren atzeko paretarekin komunikatzen delarik', 'eskuineko-aurikula', 1],
  ],
  'w10/3.4/p11/s1': [
    ['honako trenkada hau, ezkerreko zain balbularekin batera', 'eskuineko-aurikula', 2],
    ['aurikularteko trenkadarekin fusionatuko da', 'eskuineko-aurikula', 3],
  ],
  'w10/3.4/p12/s1': [
    ['hasierako eskuineko aurikularen atzealdean kokatuta zegoen zain sinua', 'eskuineko-aurikula', 1],
    ['hasierako eskuineko aurikularen atzeko paretan poliki-poliki inkorporatuko da', 'eskuineko-aurikula', 5],
  ],
  'w10/3.4/p14/s1': [
    ['atzeko atal lisoa non bukatzen diren zain egitura ezberdinak', 'eskuineko-aurikula', 6],
    ['atal trabekulatua (gainerako pareta): aurreko pareta muskularra, belarritxoa', 'eskuineko-aurikula', 7],
  ],
  'w10/3.4/p20/s1': [
    ['atzeko pareta lisoa da sortu delakoz zain sinuaren eskuineko luzapenetik', 'eskuineko-aurikula', 6],
    ['konkretuki kasu honetan eskuineko hasierako aurikulatik', 'eskuineko-aurikula', 7],
  ],
  'w11/1/p3/s1': [
    ['Hasieran zuzena zen bihotz hodia', 'jatorriak', 1],
    ['tolesten hasten da bihotz lakioa eratuz', 'jatorriak', 2],
  ],
  'w11/1/p3/s4': [
    ['behin betiko aurikula eta bentrikulen eraketa emango da', 'jatorriak', 3],
    ['bentrikulu horietako atal lisoetatik', 'jatorriak', 4],
    ['birika enborra/arteria eta aorta sortuko direlarik', 'jatorriak', 5],
  ],
  'w11/1/p5/s3': [
    ['Barrunbeen paretetako zelula endokardikoak ugaldu eta, endokardio masa sortzen da', 'trenkadatze-mekanismoak', 3],
    ['bi endokardio kuxin horiek hazi eta elkarrengana hurbiltzen dira fusionatu arte', 'trenkadatze-mekanismoak', 4],
  ],
  'w11/2.1/p4/s2': [
    ['endokardio almoadilatxo horien artean', 'septum-primum', 4],
    ['zulo bat eratzen da: Ostium primum-a', 'septum-primum', 5],
  ],
  'w11/2.2/p3/s4': [
    ['Hau ere beherantz hedatzen da', 'zulo-obala', 2],
    ['haren beheko aldean zulo bat ere baitu: zulo obala', 'zulo-obala', 3],
  ],
  'w11/2.2/p4/s1': [
    ['septum primum-a (goiko partean ostium secundum zuloarekin)', 'zulo-obala', 1],
    ['bere eskuinaldean kokatzen den septum secundum-a', 'zulo-obala', 2],
    ['beheko aldean zulo obalarekin', 'zulo-obala', 3],
  ],
  'w11/2.2/p5/s1': [
    ['ibilbide lapran (“oblicuo”) bat jarraitzen du', 'zulo-obala', 6],
    ['beheko aldean dagoen zulo obaletik pasatu behar da', 'zulo-obala', 3],
    ['goiko aldean dagoen ostium secundum zulo horretatik igaro behar da', 'zulo-obala', 1],
  ],
  'w11/2.2/p7/s5': [
    ['zulo obalaren balbula zulo obalaren aurka bultzatuko du', 'jaiotza', 4],
    ['fusionatzen hasiko dira bi aurikulen arteko komunikazioa itxiz', 'jaiotza', 5],
  ],
  'w11/2.2/p8/s1': [
    ['Aurikula komuna, bihotz lakioaren atal aurikularra', 'septum-primum', 1],
    ['atzean dagoen zain sinuarekin mantentzen dira komunikatuak', 'aurikulen-paretak', 1],
  ],
  'w11/2.2/p14/s2': [
    ['Hasieran ebaginazio bakarra izan arren', 'aurikulen-paretak', 5],
    ['adarkatu egiten da eta lau adar sortzen dira', 'aurikulen-paretak', 6],
    ['birika zainak (bi ezkerreko birikarako eta bi eskuinekorako)', 'aurikulen-paretak', 7],
  ],
  'w11/2.2/p14/s3': [
    ['birika zain horiek hasierako ezkerreko aurikularen atzeko paretara inkorporatzen dira', 'aurikulen-paretak', 7],
    ['behin betiko ezkerreko aurikulan dagoen atzeko pareta lisoa osatzeko', 'jatorriak', 6],
  ],
  'w11/5.2/p7/s8': [
    ['birika arteria aortaren aurrealdean kokatuta dago', 'enbor-arteriosoa', 3],
    ['tarteko aldean aorta eta birika arteria parean daude', 'enbor-arteriosoa', 4],
    ['goialdean aorta aurretik kokatzen da', 'enbor-arteriosoa', 5],
  ],
  'w11/5.2/p7/s10': [
    ['Atal trabekulatuak garatu egiten dira hasierako eskuineko eta ezkerreko bentrikulotik', 'bentrikulu-arteko-trenkada', 1],
    ['bi bentrikulo horietako atal lisoak arteria kono espaziotik garatzen dira', 'jatorriak', 4],
  ],
  'w11/5.2/p9/s2': [
    ['bi arteria horietako hasierako zatietan hiru gandor agertu', 'balbula-semilunarrak', 1],
    ['gora gune horiek goiko aldetik zulatzen dira', 'balbula-semilunarrak', 2],
    ['arteria koronarioak, bihotza irrigatuko dutenak', 'balbula-semilunarrak', 4],
    ['bi albokoak eta atzekoa (aortan) edo aurrekoa (arteria pulmonarrean)', 'balbula-semilunarrak', 3],
  ],
  'w12/1/p4/s3': [
    ['Bihotz-lakioaren alde bulbarraren urrutiko atalari arteria enbor eta arteria bulboa deritzo', 'sarrera', 2],
    ['birika- arteria/birika enborra eta aorta-arteria', 'eguna-29', 3],
  ],
  'w12/2/p5/s1': [
    ['Aorta dortsalak hasiera batean banatuta egongo dira', 'arku-sistema', 2],
    ['4. maila torazikotik (T4) behera fusionatuko egiten dira', 'arku-sistema', 4],
  ],
  'w12/2.1/p5/s1': [
    ['Lehenengo aorta-arku bikotea agertzen da', 'eguna-27', 2],
    ['ia arku osoa desagertu egiten da', 'eguna-29', 1],
  ],
  'w12/2.1/p6/s2': [
    ['Agertu eta garapenean egituraren atal garrantzitsuenak desagertzen dira', 'eguna-27', 3],
    ['hioide azpiko arteria/arteria infrahioideoak eta ointoki hezurraren arteria', 'hirugarren-arkua', 2],
  ],
  'w12/2.2.1/p8/s2': [
    ['Enbor arteriosotik, trenkada eratu ondoren 2 arteria desberdin bereizten dira', 'eguna-29', 3],
    ['aortaren hasierako zatia/goranzko aorta', 'aorta-heldua', 2],
    ['birika-enborra', 'aorta-heldua', 7],
  ],
  'w12/2.2.2/p6/s1': [
    ['Arteria brakiozefalikoa edo besondo buruetako enborra eratu', 'eguna-29', 6],
    ['Bertatik eskuineko karotida komuna eta eskuineko arteria subklabioa eratuko dira', 'aorta-heldua', 5],
  ],
  'w12/2.3.2/p10/s1': [
    ['ezkerreko zazpigarren segmentuarteko arteria batetik eratu', 'laugarren-arkua', 3],
    ['garapenean askoz gorago kokatu', 'beste-aldaketak', 5],
  ],
  'w12/2.3.4/p9/s2': [
    ['urrutiko ataletik hodi arteriosoa garatzen da', 'seigarren-arkua', 3],
    ['ezkerreko birika-arteria aorta-arteriarekin komunikatzen duena', 'nerbio-atzerakariak', 6],
  ],
  'w12/2.4/p6/s1': [
    ['hasieran goikaldean kokatzen den bihotz-hodia, lepo-eskualdera jaitsi', 'beste-aldaketak', 4],
    ['ondoren, torax barrunbean ere kokatuko da', 'beste-aldaketak', 6],
  ],
  'w12/2.4/p10/s1': [
    ['ezkerreko nerbio atzerakariak inguratzen du ezkerreko seigarren arkuaren urrutiko atala', 'nerbio-atzerakariak', 4],
    ['bertan hodi arteriosoa kokatzen da', 'nerbio-atzerakariak', 6],
  ],
  'w12/2.4/p14/s3': [
    ['hodi arterioso hau', 'nerbio-atzerakariak', 6],
    ['lotailu bat bihurtzen da: LOTAILU ARTERIOSOA', 'nerbio-atzerakariak', 7],
  ],
  'w12/2.4/p16/s3': [
    ['Aortaren makoa (hasierako zatia, enbor arteriosoaren ezkerreko adarretik sortzen da)', 'aorta-heldua', 3],
    ['eskuineko aldean, arteria brakiozefaliko bat irtetzen da', 'aorta-heldua', 5],
  ],
  'w12/2.5/p3/s3': [
    ['aorta dortsalak, fusionatuta daude torax mailatik behera', 'arku-sistema', 4],
    ['aorta bakarra eratuz, beheranzko aorta', 'aorta-heldua', 4],
  ],
  'w12/2.7/p3/s2': [
    ['Goiko gorputz adarrak lepauztepeko arteriak (arteria subklabioak)', 'gorputz-adarrak', 5],
    ['beheko gorputz adarretako arteria femoralekin konektatzen dute', 'gorputz-adarrak', 6],
  ],
  'w12/2.7.1/p4/s4': [
    ['goiko gorputz adarreko arteria sistematik sortzen dira', 'gorputz-adarrak', 4],
    ['subklabioekin konektatu bakarrik egiten dira', 'gorputz-adarrak', 5],
  ],
  'w13/2.1.3/p4/s2': [
    ['zain portatik (behetik) gibelera sartzen den odola', 'porta', 4],
    ['gibel barneko zain plexutik pasatuko da', 'porta', 6],
    ['ESKUINEKO hodi hepatokardiakora (goian) iristeko', 'porta', 7],
  ],
  'w13/2.3.1/p5/s1': [
    ['Eskuineko kardinal gaineko zainetik eta eskuineko atzeko kardinalaren hurbileko ataletik', 'azigos', 1],
    ['Azigos zaina eratzen da', 'azigos', 2],
  ],
  'w13/3/p3/s2': [
    ['Sistema hauetatik gure gorputzean ditugun zainik garrantzitsuenak sortuko dira', 'kaba-zainak', 1],
    ['goiko kaba bena eta beheko kaba bena', 'kaba-zainak', 2],
  ],
  'w13/3.1/p6/s2': [
    ['Ezkerreko eta eskuineko kardinal azpiko zainen anastomositik', 'beheko-kaba', 3],
    ['ezkerreko giltzurrun zaina', 'beheko-kaba', 4],
  ],
  'w13/3.1/p8/s1': [
    ['Hurbileko atala → desagertu', 'beheko-kaba', 4],
    ['Eskuineko kardinal azpiko zainetik → beheko bena kabaren giltzurrun segmentua', 'beheko-kaba', 5],
  ],
  'w13/3.1/p9/s2': [
    ['Ezkerreko eta eskuineko zain sakrokardinalen anastomositik', 'beheko-kaba', 6],
    ['ezkerreko zain iliako primitiboa', 'beheko-kaba', 7],
  ],
  'w13/3.1/p13/s2': [
    ['Gibel segmentua (goikoa)', 'beheko-kaba', 2],
    ['giltzurrun segmentuarekin (tartekoa)', 'beheko-kaba', 5],
    ['giltzurrun segmentua segmentu sakrokardinalarekin (behekoa) fusionatzen da', 'beheko-kaba', 9],
  ],
  'w13/3.1/p14/s4': [
    ['bena portatik doan odola eskuineko hodi hepatokardiakora heltzen dela', 'porta', 6],
    ['hori beheko bena kabaren gibel segmentua denez', 'porta', 7],
    ['beheko bena kabara iritsiko da', 'beheko-kaba', 10],
  ],
  'w13/3.2/p17/s1': [
    ['Atal sakrokardinala (honetatik ezkerreko eta eskuineko zain iliako primitiboak garatu)', 'beheko-kaba', 7],
    ['Gibel atala (eskuineko hodi hepatotokardiakotik sortzen da)', 'beheko-kaba', 2],
  ],
  'w13/4.1.1/p3/s6': [
    ['odol-nahasketa bat ematen da', 'jaio-aurretik', 3],
    ['zilborreko zainetatik datorren odol oxigenatua (karenatik datorrelako)', 'jaio-aurretik', 1],
  ],
  'w13/4.1.2/p3/s12': [
    ['Hasieran aortatik zuzenean irteten dira zilbor arteriak', 'jaio-aurretik', 11],
    ['arteria iliako komunaren barneko adarrekin kontaktatzen dute', 'jaio-aurretik', 12],
  ],
  'w13/4.2/p10/s1': [
    ['Hodi arteriosoa', 'jaio-aurretik', 9],
    ['itxi egiten da eta lotailu arteriosoa bihurtzen da', 'jaiotza', 7],
  ],
  'w13/4.2/p11/s1': [
    ['jaio ostean, birika zirkulazioa hastean', 'jaiotza', 1],
    ['ezkerreko aurikularen presioa zeharo handitzen da', 'jaiotza', 8],
  ],
  'w13/5/p9/s1': [
    ['kiloren zisternara bideratzen da', 'linfa', 5],
    ['bertatik bi linfa-hodi nagusi hasten dira gorantz: hodi toraxikoak', 'linfa', 7],
  ],
  'w14/1/p3/s1': [
    ['bi tolespenengatik (zeharkako planoan eta plano sagitalean)', 'sarrera', 1],
    ['endodermoa eta bitelo zakuaren zatirik garrantzitsuena enbrioi gorputzaren barnean gelditzen dela', 'sarrera', 3],
  ],
  'w14/2.1/p5/s1': [
    ['hasieran nahiko zabala', 'heste-atalak', 4, 0.68],
    ['gero askoz estuagoa den hodi onfalomesenterikoa', 'heste-atalak', 4],
  ],
  'w14/2.1/p9/s1': [
    ['(hodi laringeotrakeala) laringea eta zintzurrestea garatzen dira', 'arnas-hastapena', 2],
    ['bere urrutiko ataletik bi birika hastapen agertzen dira', 'arnas-hastapena', 3],
  ],
  'w14/2.2/p8/s1': [
    ['goiko arteria mesenterikotik aterako dira', 'zirkulazioa', 3],
    ['atzeko hestearen ataletara iritsiko direnak beheko ateria mesenterikotik', 'zirkulazioa', 4],
  ],
  'w14/2.3/p3/s4': [
    ['Organo guztein inguruan kokatzen den errai peritoneo hori', 'mesenterioa', 2],
    ['bi orriz osatutako atzeko lotura baten bitartez atzekaldeko paretako peritoneoarekin', 'mesenterioa', 3],
  ],
  'w14/2.3/p8/s2': [
    ['Atzeko meso bat edukitzeaz gain', 'urdail-biraketak', 7],
    ['baita ere dauka aurreko meso bat', 'mesenterioa', 7],
  ],
  'w14/3.1/p3/s3': [
    ['Hestegorria hasieran egitura laburra da', 'hestegorria', 3, 0.39],
    ['bihotzak egiten duen jeitsieragatik eta birikek egiten duten hazkuntzagatik', 'hestegorria', 3, 0.45],
    ['askoz luzeagoa egiten da', 'hestegorria', 3],
  ],
  'w14/3.2/p4/s1': [
    ['Luzetarako ardatz baten inguruan, 90º biratu egiten du eskuinera', 'urdail-biraketak', 2, 0.22],
    ['urdailaren hasierako atzeko pareta ezkerrean kokatzen da', 'urdail-biraketak', 2],
  ],
  'w14/3.2/p8/s1': [
    ['urdailak eskumara egiten duen biraketarekin batera', 'urdail-biraketak', 2],
    ['atzeko lotura hori ezkerrera abiatzen da', 'poltsa-omentala', 2],
  ],
  'w14/3.2/p11/s5': [
    ['Atzeko mesogastrio honetan, barearen eraketarekin', 'atzeko-mesogastrioa', 1],
    ['Lotailu gastroesplenikoa edo gastrolienala', 'atzeko-mesogastrioa', 2],
  ],
  'w14/3.3/p9/s3': [
    ['aurreko hestearen arteria enbor zeliakotik', 'zirkulazioa', 2],
    ['bitarteko hestearen arteria goiko arteria mesenterikotik', 'zirkulazioa', 3],
    ['duodenoak jatorri bikoitza duelako', 'duodenoa', 3],
  ],
  'w14/3.3/p11/s4': [
    ['duodenoaren lehenengo atala (duodenoaren bulboa) peritoneo barrunbekoa', 'duodenoa', 6],
    ['bigarren, hirugarren eta laugarren atalak peritoneo atzeko atalak', 'eratorrien-kokapena', 2],
  ],
  'w14/3.4/p4/s3': [
    ['gibel hodiaren bitartez', 'gibela', 3],
    ['bihazun xixkuko hodi zistikoarekin elkartzean hodi koledokoa bilakatuko dena', 'behazun-xixkua', 2],
  ],
  'w14/3.4/p14/s1': [
    ['gibela peritoneo barruko organoa da', 'gibela', 5],
    ['epiploi txikia', 'gibel-lotailuak', 2],
    ['lotailu faltziformea', 'gibel-lotailuak', 1],
  ],
  'w14/3.6/p7/s1': [
    ['Duodenoak eskubitara egiten duen biraketarekin batera', 'area', 3, 0.46],
    ['arearen aurreko hastapena atzerantza abiatzen da', 'area', 3, 0.52],
    ['fusionatu egiten da atzeko arearen hastapenarekin behe atzekaldean', 'area', 3],
  ],
  'w14/3.6/p19/s1': [
    ['duodenoaren biraketarekin batera mesoduodeno hori desagertzen da', 'duodenoa', 5],
    ['area ere peritoneoaren atzekaldean kokatzen da ia guztiz', 'area-hodiak', 5],
  ],
  'w14/4/p5/s1': [
    ['dueondenoaren bigarren ataleko urrutiko atala, hirugarren eta laugarren atalak', 'heste-lakioa', 3],
    ['heste meharreko jejuno eta iliona', 'peritoneo-egiturak', 2],
    ['kolon itsua, goranzko kolona eta zeharkako kolonaren hasierako bi herenak', 'heste-lakioa', 4],
  ],
  'w14/4.1/p9/s2': [
    ['adar zefaliko eta kaudaletik', 'heste-lakioa', 2],
    ['arteria mesenteriko honen inguruan', 'heste-lakioa', 5],
    ['biratzen dutelako (ardatz honen ingurura)', 'heste-lakioa', 6],
  ],
  'w14/4.2/p3/s3': [
    ['sortutako hesta lakioiak izugarri luzatu direlako', 'heste-lakioa', 1],
    ['6. astean heste lakio hauek barrunbe abdominalatik irten eta zilbor hestera sartzen dira', 'hernia-fisiologikoa', 1],
  ],
  'w14/4.2/p7/s1': [
    ['Kolon itsuaren jeitsiera honen ondorioz', 'hernia-fisiologikoa', 5, 0.78],
    ['(goranzko kolona) abdomenaren eskuinaldean gelditzen da', 'hernia-fisiologikoa', 5],
    ['angelu bat eginez (gibel angelua) jarraitzeko zeharkako kolonarekin', 'hernia-fisiologikoa', 6],
  ],
  'w14/4.4/p4/s2': [
    ['duodenoaren atzeko mesoa eskumara egiten duen biraketaren ondorioz', 'duodenoa', 5],
    ['mesoduodenoa fusionatu egiten da atzekaldeko partea peritoneoarekin eta desagertu egiten da', 'peritoneo-egiturak', 1],
  ],
  'w14/5/p3/s2': [
    ['zeharkako kolonaren urrutiko atala, beheranzko kolona', 'atzeko-hestea-eratorriak', 2],
    ['kolon sigmoideoa/sigma, ondestea', 'atzeko-hestea-eratorriak', 4],
    ['uzki hodia (atal endodermikoa)', 'kloaka', 4],
  ],
  'w14/5/p12/s3': [
    ['mesodermoz osatutako trenkada bat sortzen da', 'kloaka', 2, 0.26],
    ['honen hazkuntzagatik kloaka mintzeraino hedatzen da', 'kloaka', 2, 0.31],
    ['kloaka bitan banatu egiten du', 'kloaka', 2],
  ],
  'w14/arnas/p3/s1': [
    ['5.astean, agertzen dira bronkio sekuendarioen hastapenak', 'arnas-zuhaitza', 3],
    ['aste bat beranduago agertzen dira bronkio tertziarioen hastapenak', 'arnas-zuhaitza', 4],
  ],
  'w14/arnas/p4/s1': [
    ['bronkio hastapen tertzarioetatik', 'arnas-zuhaitza', 4],
    ['16 asterako agertzen diren bronkioak bukaerazko bronkioloak dira', 'albeoloak', 1],
  ],
  'w14/arnas/p5/s2': [
    ['arnas bronkioloetatik', 'albeoloak', 2],
    ['adarkadura zapalak agertzen dira, bukaerazko zakuak edo hasierako albeoloak', 'albeoloak', 3],
  ],
  'w14/arnas/p5/s3': [
    ['bukaerazko zaku hauen inguruan', 'albeoloak', 3],
    ['kapilarrak agertu egiten dira, eta kontatatzen dute bukaerazko zaku hauekin', 'albeoloak', 4],
  ],
  'w14/arnas/p11/s1': [
    ['Jaiotzaren momentuan albeolo hauek likidoz beterik daude', 'albeoloak', 7, 0.87],
    ['hori guztia zirkulazio sistemara pasatzen da', 'albeoloak', 7, 0.93],
    ['bakarrik gelditzen da metatuta albeoloetan surfaktantea', 'albeoloak', 7],
  ],
  'w14/arnas/p12/s2': [
    ['Zintzurresteak C itxura daukan kartilago eznerdinez osatuta dago', 'arnas-zuhaitza', 5],
    ['birika barruan jarraiak dira bronkio lobarrekin', 'arnas-zuhaitza', 3],
    ['bronkio segmentarioekin', 'arnas-zuhaitza', 4],
  ],
  'w15/1.1/p4/s5': [
    ['hasieran, tarteko mesodermoan, zelula metaketa bat egongo da', 'nefrotomak', 1, 0.025],
    ['pixkanaka zelulak bereiziz/aldenduz joango dira', 'nefrotomak', 1, 0.09],
    ['amaieran xixku bat', 'nefrotomak', 1],
  ],
  'w15/1.1/p6/s1': [
    ['hodixka pronefrikoen alde lateraleko zabalguneak', 'nefrotomak', 3],
    ['euren artean batuko dira beste luzetarako hodi bat eratuz, hodi pronefrikoa', 'nefrotomak', 4],
  ],
  'w15/1.2/p12/s1': [
    ['Xixku hori', 'mesonefros-hodixkak', 1],
    ['alborantz eta alde medialerantz luzatu (“S” forma hartuz)', 'mesonefros-hodixkak', 2],
  ],
  'w15/1.2/p17/s3': [
    ['Hodixka horren alde medialean glomerulurantz', 'mesonefros-hodixkak', 3],
    ['glomerulua inguratuz txano formako egitura bat eratzen du, glomerulu kapsula', 'mesonefros-hodixkak', 4],
  ],
  'w15/1.3/p5/s1': [
    ['Sistema iraizlea/iraitz sistema → (blastema metanefrikotik)', 'metanefrosa', 4],
    ['Metanefrosaren unitate funtzionalak hemen aurkitzen dira', 'nefrona', 6],
  ],
  'w15/1.3/p8/s10': [
    ['ureter kimuaren adarkadura nolakoa den', 'sistema-biltzailea', 4],
    ['gernuaren bilketa adarkadura gertatu den kontrako norabidean gertatuko da', 'sistema-biltzailea', 5],
  ],
  'w15/1.3/p14/s7': [
    ['Hodi biltzaileetatik adarrak ateratzen dira', 'sistema-biltzailea', 4],
    ['adarren muturraren inguruan txano itxurako zelula metaketak ematen dira', 'nefrona', 1],
  ],
  'w15/1.3/p14/s9': [
    ['Hasieran trinkoa da', 'nefrona', 1],
    ['metaketa hau xixku bihurtzen (bakuolizatu ondoren) da', 'nefrona', 2],
  ],
  'w15/2.2/p7/s3': [
    ['alantoidearen enbrioi barruko zatiko barrunbea itxi egiten da', 'sinu-urogenitala', 7],
    ['urakoa izeneko kordoi fibrotikoa eratzen da', 'gernu-maskuria', 6],
  ],
  'w15/2.3/p3/s1': [
    ['Hasieran enbrioia oso kiribilduta dago', 'gernu-maskuria', 1, 0.02],
    ['gero zuzenago jarriko da', 'gernu-maskuria', 1, 0.08],
    ['atzeko paretako giltzurrunak altxatuko dira', 'gernu-maskuria', 1],
  ],
  'w15/2.3/p3/s2': [
    ['hasieran enbrioiaren lepo-atala oso handia da eta atal lunbarra oso txikia', 'gernu-maskuria', 1, 0.02],
    ['garapenean atal lunbarra hazten da eta giltzurrunak gorantz bultzatuko ditu', 'gernu-maskuria', 1],
  ],
  'w15/2.3/p8/s7': [
    ['hodien askapenaren', 'gernu-maskuria', 2],
    ['mugimenduaren ondorioz (bata gora eta bestea behera)', 'gernu-maskuria', 3],
    ['hiruki formako egitura bat sortuko da: trigonoa', 'gernu-maskuria', 4],
  ],
  'w15/2.4/p4/s2': [
    ['gernu maskuria trenkadaren aurrealdean dagoen lehenengo zabalgunea dela', 'sinu-urogenitala', 3],
    ['gernu maskuriaren ostean hodia estutu egiten dela, atal pelbianoa sortuz', 'sinu-urogenitala', 4],
  ],
  'w15/2.4/p7/s2': [
    ['uretra laburra denez bagina bestibuluan amaitzen da', 'uretra', 2],
    ['hor ikusiko dugu uretraren kanpoko zuloa', 'uretra', 3],
  ],
  'w15/2.4/p9/s3': [
    ['Uretra zakilaren zehar luzatu eta berarekin garatuko da', 'uretra', 4],
    ['ildo koronario ingurura iritsi arte', 'zakil-uretra', 1],
    ['ez dauka kanporatzeko zulorik', 'uretra', 5],
  ],
  'w16/2.1/p6/s2': [
    ['alantoidea gida bezala erabiliz', 'hozi-zelulak', 3, 0.66],
    ['ondoren atzeko hestea', 'hozi-zelulak', 3, 0.77],
    ['atzeko hestearen atzeko mesenteriotik pasatuko dira', 'hozi-zelulak', 3, 0.88],
    ['gonadetarantz (gandor urogenitaletan kokatuak)', 'hozi-zelulak', 3],
  ],
  'w16/2.1/p17/s1': [
    ['alde medialerantz ere abiatzen dira', 'muller-hodia', 4, 0.83],
    ['azkenean bertan batuko dira, fusionatu gabe', 'muller-hodia', 4],
  ],
  'w16/3.1/p12/s1': [
    ['Sertoli zelulen', 'barrabila', 4],
    ['hormona anti-Mülerianoaren eraginez, hodi paramesonefrikoa endekatu egingo da', 'hodi-genitalak-arrak', 1],
    ['bata prostataren barnean, prostataren utrikula (zakuondo txiki bat) eta bigarrena barrabil apendizea', 'semen-bidea', 2],
  ],
  'w16/3.2.1/p2/s6': [
    ['Barrabil kordoiak/hodiak → barrabil sarea', 'barrabila', 3],
    ['hodixka eferenteak', 'hodi-genitalak-arrak', 2],
    ['epididimoa (bertan metatu kanporatu arte)', 'hodi-genitalak-arrak', 4],
    ['hodi deferentea → uretra', 'semen-bidea', 1],
  ],
  'w16/3.2.1/p7/s4': [
    ['hodi deferentea + semen xixkuak elkarten diren zatia', 'hodi-genitalak-arrak', 6],
    ['elkarrekin aterako dira uretra prostatikora', 'semen-bidea', 4],
  ],
  'w16/3.3/p4/s3': [
    ['Hasierako sexu-kordoiak muinean sartu eta endekatzen dira', 'obarioa', 2],
    ['bigarren kordoi belaunaldi bat eratzen da: kortex kordoia', 'obarioa', 3],
  ],
  'w16/3.4/p5/s4': [
    ['Hodi paramesonefrikoetatik aterako dira gehien bat uteroa (gorputza eta lepoa)', 'hodi-genitalak-emeak', 4],
    ['falopioren tronpak, horregatik daude irekita goikaldetik', 'muller-hodia', 3],
  ],
  'w16/3.4/p15/s1': [
    ['Bi aldeetatik datozen hodi paramesonefrikoak kontaktuan jarriko dira', 'hodi-genitalak-emeak', 3],
    ['sinu urogenitalaren atzekaldean, erraboilan/bulboan/sinu baginalan', 'bagina', 1],
  ],
  'w16/3.4/p18/s1': [
    ['goiko / hurbileko herena mesodermikoa, hodi paramesonefrikoetatik datorrelako', 'bagina', 3],
    ['beheko edo urruneko bi herenak endodermikoa, erraboi sinubaginaletik datorrelako', 'baginaren-jatorria', 1],
  ],
  'w16/3.4/p23/s1': [
    ['Hodi paramesonefrikoen ibilbidea alde zefaliko lateraletik alde kaudalaren erdialdera izango da', 'lotailu-zabala', 1],
    ['beraiekin lotuta daukaten mesenterioa beraiekin eramaten dute', 'lotailu-zabala', 2],
  ],
  'w16/4/p5/s1': [
    ['Gubernaculum-ak gonadak finko mantentzen ditu', 'jaisketa', 2],
    ['gorputza handitu egiten da', 'jaisketa', 3, 0.61],
    ['Gonadak pasiboki jaisten ditu', 'jaisketa', 3],
  ],
  'w16/4/p6/s2': [
    ['Larruazalean, ainguratzen da', 'jaisketa', 2],
    ['gonada gero eta beherago kokatzea egiten du', 'jaisketa', 3],
  ],
  'w16/4.1/p4/s3': [
    ['Luzapena barrunbetik hasten denez', 'jaisketa-arrak', 2],
    ['berarekin darama barrunbe abdominalaren atal bat, hormaren zati bat', 'jaisketa-arrak', 3],
  ],
  'w16/4.1/p6/s1': [
    ['barrabilak eskroto poltsetan egon behar dira', 'semen-bidea', 3],
    ['luzapen baginalaren bi hormak estutuko dira, iztai hodia / hodi inginala osatuz', 'jaisketa-arrak', 5],
  ],
  'w16/6.1/p4/s1': [
    ['Tolespen urogenitaletatik', 'kanpo-genitalak', 4],
    ['emakumeetan ezpain txikiak aterako dira eta erdiko ildo genitala bagina bestibulua bihurtuko da', 'kanpo-genitalak-emeak', 2],
  ],
  'w16/6.2/p3/s2': [
    ['Ildoa mantendu egiten da', 'kanpo-genitalak', 4],
    ['ildoa ixten hasten da, atzekaldetik aurrerantz', 'kanpo-genitalak-arrak', 2],
  ],
  'w16/6.2/p4/s1': [
    ['tolespen ezpaineskrotalak', 'kanpo-genitalak', 4],
    ['eskroto goragunea eta gero eskroto poltsa eratuko dute', 'kanpo-genitalak-arrak', 3],
  ],
};
