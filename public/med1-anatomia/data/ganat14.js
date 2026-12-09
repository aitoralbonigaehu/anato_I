// Iturria: 14. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027).
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat14", numero: 14, titulo: "Digestio-aparatua", fuente: "14. gaia (apunteak)",
  img: n => `media/ganat14-image${n}.jpg`,
  familias: [
    {
      id: "ganat14-atalak", nombre: "Hasierako hestea: atalak eta irrigazioa", color: "blue",
      agente: "Tolespen zefalokaudala → hestea · faringe / aurreko / bitarteko / atzeko hestea · zeliakoa / goiko / beheko mesenterikoa",
      logica: "Enbrioiaren bi tolespenen ondorioz [[c:endodermoa eta bitelo zakuaren zatirik handiena]] gorputz barruan geratzen dira: hestea [[a:mintz orofaringeotik kloaka mintzera]]. [[d:4. astean]] aurreko hestearen aurreko paretatik [[a:arnas hastapena]] agertzen da, eta lau atal bereizten dira: [[a:faringe hestea]], [[a:aurreko hestea]] (arnas hastapenetik gibel hastapenera), [[a:bitarteko hestea]] (gibel hastapenetik zeharkako kolonaren [[n:2/3]] eta [[n:1/3]]-ren arteko mugara) eta [[a:atzeko hestea]] (hortik kloaka mintzera). Atal bakoitzak bere arteria du: [[c:enbor zeliakoa]], [[c:goiko mesenterikoa]], [[c:beheko mesenterikoa]].",
      fichas: [
        { id: "ganat14-faringe-hestea", nombre: "Faringe hestea", que: "Hestearen [[a:lehen ataltxoa]].", donde: "[[a:Mintz orofaringeotik]] [[a:arnas hastapeneraino]].", deriva: "Alboko paretetatik [[c:faringe-poltsak]] (ebaginazio bilateralak)." },
        { id: "ganat14-aurreko-hestea", nombre: "Aurreko hestea", que: "Hestearen atal zefalikoa (faringe hestearen ondoren).", donde: "[[a:Arnas hastapenetik]] [[a:gibel hastapeneraino]].", deriva: "[[c:Hestegorria, urdaila, duodenoaren hasiera, gibela, behazun-xixkua eta area]].", clave: "Irrigazioa: [[c:enbor zeliakoa]]." },
        { id: "ganat14-bitarteko-hestea", nombre: "Bitarteko hestea", que: "Hestearen erdiko atala, [[a:hodi onfalomesenterikoaren]] (bitelinoa) bidez bitelo zakuarekin komunikatuta.", donde: "[[a:Gibel hastapenetik]] (koledokoaren alde distaletik) [[a:zeharkako kolonaren 2/3 eta 1/3-ren mugaraino]].", deriva: "[[c:Duodenoaren gainerakoa, jejunoa, ileona, kolon itsua, goranzko kolona eta zeharkako kolonaren 2/3]].", clave: "Irrigazioa: [[c:goiko arteria mesenterikoa]]." },
        { id: "ganat14-atzeko-hestea", nombre: "Atzeko hestea", que: "Hestearen atal kaudala; [[a:alantoidesa]] barneratzen du.", donde: "[[a:Zeharkako kolonaren urrutiko herenetik]] [[a:kloaka mintzeraino]].", deriva: "[[c:Zeharkako kolonaren 1/3, beheranzko kolona, sigma, ondestea eta uzki-hodiaren hurbileko atala]].", clave: "Irrigazioa: [[c:beheko arteria mesenterikoa]]." },
        { id: "ganat14-arnas-hastapena", nombre: "Arnas aparatuaren hastapena", que: "Aurreko hestearen [[a:aurreko paretako]] ebaginazio endodermikoa.", cuando: "[[d:4. astean]].", deriva: "Hurbileko atala ([[a:hodi laringotrakeala]]) → [[c:laringea eta zintzurrestea]]; urrutikotik [[c:bi birika hastapen]] → birikak." },
        { id: "ganat14-zeliakoa", nombre: "Enbor zeliakoa", que: "[[a:Aurreko hestearen]] arteria (abdomenaren mailan).", clave: "Aurreko hestetik sortutako eratorri guztiak irrigatzen ditu, [[a:duodenoaren hasiera]] barne." },
        { id: "ganat14-goiko-mes", nombre: "Goiko arteria mesenterikoa", que: "[[a:Bitarteko hestearen]] arteria (abdomeneko aortatik).", clave: "Heste lakioaren [[a:ardatza]] da: lakioak haren inguruan biratzen dira." },
        { id: "ganat14-beheko-mes", nombre: "Beheko arteria mesenterikoa", que: "[[a:Atzeko hestearen]] arteria.", clave: "Zeharkako kolonaren urrutiko herenetik uzki-hodiaren hurbileko ataleraino." }
      ],
      iguales: {},
      datos: [
        ["Noiz agertzen da arnas aparatuaren hastapena aurreko hestean?", "[[d:4. astean]].", ["3. astean.", "6. astean.", "12. astean."]],
        ["Zein paretatik sortzen da arnas hastapena?", "Aurreko hestearen [[a:aurreko paretatik]].", ["Aurreko hestearen atzeko paretatik.", "Faringe hestearen alboko paretetatik.", "Bitarteko hestearen aurreko paretatik."]],
        ["Zer garatzen da hodi laringotrakealetik?", "[[c:Laringea eta zintzurrestea]].", ["Birika hastapenak bakarrik.", "Hestegorria.", "Faringe-poltsak."]],
        ["Non hasten eta bukatzen da hasierako hestea?", "[[a:Mintz orofaringeoan]] hasi eta [[a:kloaka mintzean]] bukatu.", ["Mintz orofaringeoan hasi eta alantoidesean bukatu.", "Arnas hastapenean hasi eta kloaka mintzean bukatu.", "Faringe-poltsetan hasi eta uzki mintzean bukatu."]],
        ["Zein mailaraino hedatzen da aurreko hestea?", "[[a:Gibel hastapenaren]] mailaraino.", ["Zeharkako kolonaren 2/3-raino.", "Diafragmaraino.", "Hodi onfalomesenterikoraino."]],
        ["Non bukatzen da bitarteko hestea?", "[[a:Zeharkako kolonaren 2/3 eta urrutiko 1/3-ren]] arteko mugan.", ["Kolon itsuan.", "Ileonaren amaieran.", "Beheranzko kolonaren hasieran."]],
        ["Zein arteriak irrigatzen ditu bitarteko hestearen eratorriak?", "[[c:Goiko arteria mesenterikoak]].", ["Enbor zeliakoak.", "Beheko arteria mesenterikoak.", "Zilbor-arteriek."]],
        ["Zein arteriak irrigatzen du beheranzko kolona?", "[[c:Beheko arteria mesenterikoak]].", ["Goiko arteria mesenterikoak.", "Enbor zeliakoak.", "Arteria iliako komunak."]],
        ["Zein egituraren bidez komunikatzen da bitarteko hestea bitelo zakuarekin?", "[[a:Hodi onfalomesenterikoaren]] (bitelinoaren) bidez.", ["Alantoidesaren bidez.", "Hodi laringotrakealaren bidez.", "Uraku bidez."]]
      ]
    },
    {
      id: "ganat14-urdaila", nombre: "Urdaila eta mesogastrioak", color: "teal",
      agente: "90º eskuinera (luzetarako ardatza) + aurretik atzerako ardatza · atzeko mesogastrioa → barea, epiploi handia · aurreko mesogastrioa → epiploi txikia, lotailu faltziformea",
      logica: "Urdaila aurreko hestearen [[a:zabalkuntza]] da eta bi biraketa egiten ditu. [[n:90º]] eskuinera [[a:luzetarako ardatzaren]] inguruan: ezkerreko pareta aurrera (gehiago hazi → [[c:makurdura handia]]), eskuinekoa atzera ([[c:makurdura txikia]]). [[a:Aurretik atzerako ardatzaren]] inguruan: [[a:kardias]] behera eta ezkerrera, [[a:piloroa]] gora eta eskuinera, ardatza [[a:laprana]] geratuz. [[a:Atzeko mesogastrioa]] ezkerrera doa: [[c:poltsa omentala]], [[c:barea]] eta [[c:epiploi handia]]. [[a:Aurreko mesogastrioa]] [[c:septum transversumetik]] sortzen da: [[c:epiploi txikia]] eta [[c:lotailu faltziformea]].",
      fichas: [
        { id: "ganat14-biraketa-luze", nombre: "Urdailaren luzetarako biraketa", que: "[[n:90º]] eskuinera, [[a:luzetarako ardatzaren]] inguruan.", como: "Hasierako [[a:ezkerreko pareta aurrera]] eta [[a:eskuinekoa atzera]]; ezkerrekoa askoz gehiago hazten da.", deriva: "Ezkerreko paretatik [[c:makurdura handia]]; eskuinekotik [[c:makurdura txikia]]." },
        { id: "ganat14-biraketa-at", nombre: "Urdailaren aurretik atzerako biraketa", que: "[[a:Aurretik atzera]] doan ardatzaren inguruko biraketa.", como: "[[a:Kardias]] behera eta ezkerrera; [[a:piloroa]] gora eta eskuinera.", deriva: "Urdailaren ardatz nagusia [[c:laprana (oblikuoa)]] geratzen da." },
        { id: "ganat14-poltsa-omentala", nombre: "Poltsa omentala (epiploiaren trans-kabitatea)", que: "Peritoneo barrunbearen [[a:zakuondoa]] urdailaren atzean.", origen: "[[c:Atzeko mesogastrioa ezkerrera]] mugitzetik (urdailaren luzetarako biraketa).", donde: "[[a:Urdailaren, epiploi txikiaren eta mesogastrioaren atzean]].", clave: "Sarrera: [[a:Winslow hiatoa]] (zulo epiploikoa), lotailu duodenohepatikoaren atzean.", fallo: "Beheranzko luzapena (epiploi handiaren orrien artean) [[g:desagertzen da]] orriak fusionatzean." },
        { id: "ganat14-epiploi-handia", nombre: "Epiploi handia (epiploiaren amantala)", que: "[[a:Bi orriko poltsa]], makurdura handitik behera jaisten dena; normalean gantzez infiltratuta.", origen: "[[c:Atzeko mesogastrioa]] (urdailaren aurretik atzerako biraketa).", donde: "[[a:Zeharkako kolonaren eta heste meharraren aurrean]].", clave: "Aurreko eta atzeko orriak fusionatzen dira, eta poltsa [[a:zeharkako mesokolonarekin]] fusionatzen da." },
        { id: "ganat14-barea", nombre: "Barea (bazoa)", que: "Peritoneo barruko organoa, errai peritoneoz inguratua.", origen: "[[c:Atzeko mesogastrioaren bi orrien artean]] agertzen den hastapena.", deriva: "Bi lotailu: [[c:gastroesplenikoa]] eta [[c:esplenoerrenala]]." },
        { id: "ganat14-gastroesplenikoa", nombre: "Lotailu gastroesplenikoa (gastrolienala)", que: "[[a:Urdailaren eta barearen]] arteko atzeko mesogastrio atala.", origen: "[[c:Atzeko mesogastrioa]]." },
        { id: "ganat14-esplenoerrenala", nombre: "Lotailu esplenoerrenala", que: "[[a:Barearen eta atzeko paretako peritoneoaren]] arteko lotura laburra (barea eta arearen artean).", origen: "[[c:Atzeko mesogastrioa]].", clave: "Batzuetan [[a:arearen buztana]] haren bi orrien artean sartzen da." },
        { id: "ganat14-epiploi-txikia", nombre: "Epiploi txikia", que: "[[a:Urdail eta gibel]] inguruko errai peritoneoak lotzen dituena.", origen: "[[c:Aurreko mesogastrioa]] (septum transversumeko mesodermoa).", partes: "[[a:Lotailu gastrohepatikoa]] (ezkerrean, makurdura txikitik gibelera) eta [[a:duodenohepatikoa]] (eskuinean, duodenoaren 1. ataletik gibelera).", clave: "Eskuineko [[a:ertz librean]]: gibel arteria, porta zaina eta koledokoa (gibelaren pedikulua)." },
        { id: "ganat14-faltziformea", nombre: "Lotailu faltziformea (igitai formakoa)", que: "[[a:Gibel inguruko errai peritoneoa eta abdomenaren aurreko pareta]] lotzen dituena.", origen: "[[c:Aurreko mesogastrioa]] (septum transversumeko mesodermoa).", clave: "Beheko ertz librean [[a:gibelaren lotailu borobila]] (zilbor-zainetik)." }
      ],
      iguales: {},
      datos: [
        ["Zenbat biratzen da urdaila luzetarako ardatzaren inguruan, eta nora?", "[[n:90º]] eskuinera.", ["90º ezkerrera.", "180º eskuinera.", "270º ezkerrera."]],
        ["Urdailaren zein paretatik sortzen da makurdura handia?", "Hasierako [[a:ezkerreko paretatik]] (gehiago hazten delako).", ["Hasierako eskuineko paretatik.", "Aurreko paretatik.", "Atzeko mesogastriotik."]],
        ["Nora mugitzen da kardias aurretik atzerako biraketan?", "[[a:Behera eta ezkerrera]].", ["Gora eta eskuinera.", "Behera eta eskuinera.", "Gora eta ezkerrera."]],
        ["Zein mesogastrioren bi orrien artean agertzen da barearen hastapena?", "[[c:Atzeko mesogastrioan]].", ["Aurreko mesogastrioan.", "Mesoduodeno dortsalean.", "Septum transversumean."]],
        ["Nondik sortzen da aurreko mesogastrioa?", "[[c:Septum transversumeko]] zelula mesodermikoetatik.", ["Alboko mesodermoaren errai orritik, atzeko paretan.", "Endodermotik.", "Atzeko mesogastriotik."]],
        ["Zein bi lotailuk osatzen dute epiploi txikia?", "[[a:Gastrohepatikoak]] eta [[a:duodenohepatikoak]].", ["Gastroesplenikoak eta esplenoerrenalak.", "Faltziformeak eta koronarioak.", "Gastroesplenikoak eta duodenohepatikoak."]],
        ["Zein hiru egitura daude lotailu duodenohepatikoaren ertz librean?", "[[a:Gibel arteria, porta zaina eta koledokoa]].", ["Gibel arteria, beheko kaba eta koledokoa.", "Porta zaina, zain esplenikoa eta hodi zistikoa.", "Enbor zeliakoa, porta zaina eta Wirsung hodia."]],
        ["Zein da poltsa omentalaren sarrera zuloa?", "[[a:Winslow hiatoa]] (zulo epiploikoa).", ["Hiato esofagikoa.", "Zilbor-eraztuna.", "Area biluzia."]],
        ["Zer dago lotailu faltziformearen beheko ertz librean?", "[[a:Gibelaren lotailu borobila]].", ["Gibelaren lotailu benosoa.", "Koledokoa.", "Porta zaina."]],
        ["Nondik sortzen da epiploi handia?", "[[c:Atzeko mesogastriotik]].", ["Aurreko mesogastriotik.", "Zeharkako mesokolonetik.", "Septum transversumetik."]]
      ]
    },
    {
      id: "ganat14-eratorriak", nombre: "Aurreko hestearen eratorriak: hestegorria, duodenoa, gibela eta area", color: "violet",
      agente: "Hestegorria: 2/3 ildaskatua + 1/3 lisoa · duodenoa jatorri bikoitza · gibela septum transversumean · area bi hastapen",
      logica: "[[a:Hestegorria]] arnas hastapenaren atzeko aldea da; bihotzaren jaitsiera eta biriken hazkuntzagatik luzatzen da. Muskulua: [[n:goiko 2/3]] [[a:ildaskatua]] (bagoa) eta [[n:beheko 1/3]] [[a:lisoa]] (autonomoa). [[a:Duodenoak]] [[g:jatorri bikoitza]] du, eta 1. atala bakarrik geratzen da peritoneo barruan. [[a:Gibela]] ebaginazio endodermiko bat da, [[c:septum transversumean]] sartzen dena. [[a:Area]] aurreko hestearen [[a:azken eratorria]] da: [[c:aurreko eta atzeko hastapenak]] fusionatzen dira.",
      fichas: [
        { id: "ganat14-hestegorria", nombre: "Hestegorria", origen: "[[c:Aurreko hestearen hasierako atala]], arnas hastapenaren atzean (barneko geruza endodermikoa).", como: "Laburra hasieran; [[a:bihotzaren jaitsiera]] eta [[a:biriken hazkuntzagatik]] luzatzen da.", partes: "[[n:Goiko 2/3]]: muskulu [[a:ildaskatua]], [[a:bagoak]] (X. bikotea) inerbatua. [[n:Beheko 1/3]]: muskulu [[a:lisoa]] (errai orritik), [[a:nerbio autonomoak]] inerbatua.", donde: "Atzeko mediastinoa; diafragma zeharkatu eta abdomenean urdailarekin jarraitzen du." },
        { id: "ganat14-duodenoa", nombre: "Duodenoa", origen: "[[g:Jatorri bikoitza]]: 1. atala eta 2.aren hurbileko zatia [[c:aurreko hestetik]]; 2.aren urrutikoa, 3. eta 4. [[c:bitarteko hestetik]].", partes: "[[a:Bulboa]] (horizontala, eskuinera), 2. [[a:beheranzkoa]] (gibel hastapena), 3. [[a:horizontala ezkerrera]], 4. [[a:goranzkoa]] ([[n:L3]]-ren ezkerraldera, jejunoarekin jarraitu).", clave: "Irrigazio bikoitza: [[c:enbor zeliakoa]] eta [[c:goiko mesenterikoa]].", fallo: "[[g:Bulboa bakarrik]] da peritoneo barrukoa; besteak peritoneo atzeko bihurtzen dira mesoduodenoa fusionatzean." },
        { id: "ganat14-gibela", nombre: "Gibela", origen: "Aurreko hestearen urrutiko ataleko [[c:ebaginazio endodermikoa]] (gibel hastapena).", como: "Hastapena hazi, adarkatu eta [[a:septum transversumeko mesodermoan]] sartzen da.", deriva: "Endodermotik: [[c:hepatozitoak]]. Septum transversumetik: [[c:zelula hematopoietikoak, kapsula, sistema erretikulo-endoteliala, Kupffer zelulak]] eta errai peritoneoa.", donde: "Goi-eskuineko koadrantea, [[a:eskuineko hipokondrioa]]; peritoneo barrukoa.", clave: "[[a:Area biluzia]]: goi-atzeko aurpegia, peritoneorik gabe, bi [[a:lotailu koronarioen]] artean." },
        { id: "ganat14-behazun", nombre: "Behazun-xixkua", origen: "[[c:Gibel hastapenaren hurbileko ataletik]] (koledokotik) sortzen den ebaginazioa.", partes: "[[a:Hodi zistikoa]] + gibeleko [[a:behazun hodia]] → [[c:hodi koledokoa]].", clave: "Koledokoak [[a:gibela eta duodenoa]] konektatzen ditu." },
        { id: "ganat14-area", nombre: "Area (pankrea)", que: "Aurreko hestearen [[a:azken eratorria]]; peritoneo atzeko bihurtzen da.", origen: "[[c:Bi hastapen]]: aurrekoa (koledokoaren hasieratik) eta atzekoa (aurreko hestearen atzeko paretatik, mesoduodenoan).", como: "Duodenoaren biraketarekin aurreko hastapena [[a:atzera]] doa eta atzekoarekin fusionatzen da.", partes: "Eskuinetik ezkerrera: [[a:burua]], [[a:gorputza]], [[a:buztana]].", clave: "Exokrinoa (urin pankreatikoa) eta endokrinoa ([[a:Langerhans irlatxoak]])." },
        { id: "ganat14-area-aurrekoa", nombre: "Arearen aurreko hastapena", origen: "[[c:Gibel hastapenaren hurbileko ataletik]] (koledokoaren hasieratik).", deriva: "[[c:Buruaren beheko aldea]] eta [[c:apofisi untziformea]] (gakoa)." },
        { id: "ganat14-area-atzekoa", nombre: "Arearen atzeko hastapena", origen: "[[c:Aurreko hestearen atzeko paretatik]] (atzeko mesoduodenoan).", deriva: "[[c:Buruaren goiko aldea, gorputza eta buztana]]." },
        { id: "ganat14-wirsung", nombre: "Wirsung hodia (iraizpen nagusia)", origen: "[[c:Atzeko hastapenaren hodiaren urrutiko atala]] + [[c:aurreko hastapenaren hodia]].", clave: "Koledokoarekin batera [[a:duodenoaren 2. zatira]]; [[a:karunkula handian]] bukatzen da." },
        { id: "ganat14-santorini", nombre: "Santorini hodia (iraizpen laguntzailea)", origen: "[[c:Atzeko hastapenaren hodiaren hurbileko atala]].", clave: "Askoz laburragoa; [[g:ez da beti agertzen]]." },
        { id: "ganat14-langerhans", nombre: "Langerhans irlatxoak", que: "Arearen [[a:ehun endokrinoa]]: hormonak zuzenean odolera.", partes: "[[a:Alfa]] (glukagoia), [[a:beta]] (intsulina) eta [[a:somatostatina]] jariatzen dutenak.", clave: "Gluzemia erregulatzen dute." }
      ],
      iguales: {},
      datos: [
        ["Zer muskulu mota du hestegorriaren goiko 2/3-k?", "Muskulu [[a:ildaskatua]], [[a:bagoak]] inerbatua.", ["Muskulu lisoa, nerbio autonomoak inerbatua.", "Muskulu ildaskatua, nerbio frenikoak inerbatua.", "Muskulu lisoa, bagoak inerbatua."]],
        ["Zer muskulu mota du hestegorriaren beheko herenak?", "Muskulu [[a:lisoa]], [[a:nerbio autonomoak]] (sinpatikoa eta parasinpatikoa) inerbatua.", ["Muskulu ildaskatua, bagoak inerbatua.", "Muskulu ildaskatua, nerbio autonomoak inerbatua.", "Muskulu kardiakoa."]],
        ["Zergatik luzatzen da hestegorria garapenean?", "[[a:Bihotzaren jaitsiera]] eta [[a:biriken hazkuntzagatik]].", ["Urdailaren biraketagatik.", "Heste lakioen hernia fisiologikoagatik.", "Diafragmaren igoeragatik."]],
        ["Duodenoaren zein atal da peritoneo barrukoa?", "[[a:Lehen atala]] (bulboa) bakarrik.", ["Lehen bi atalak.", "Laugarrena bakarrik.", "Guztiak."]],
        ["Zergatik du duodenoak irrigazio bikoitza?", "[[g:Jatorri bikoitza]] duelako: aurreko eta bitarteko hestetik.", ["Peritoneo barrukoa delako.", "Areari lotuta dagoelako.", "Bi mesoduodeno dituelako."]],
        ["Zein ornoren mailaraino iristen da duodenoaren 4. atala?", "[[n:3. orno lunbarraren]] ezkerraldera.", ["1. orno lunbarraren eskuinaldera.", "12. orno torazikora.", "5. orno lunbarrera."]],
        ["Gibeleko zein zelula sortzen dira hastapen endodermikotik?", "[[c:Hepatozitoak]].", ["Kupffer zelulak.", "Zelula hematopoietikoak.", "Kapsulako zelulak."]],
        ["Nondik sortzen dira gibeleko Kupffer zelulak?", "[[c:Septum transversumeko mesodermotik]].", ["Gibel hastapen endodermikotik.", "Bitelo zakutik.", "Atzeko mesogastriotik."]],
        ["Non dago gibelaren area biluzia?", "[[a:Goi-atzeko aurpegian]], bi lotailu koronarioen artean.", ["Beheko aurpegian, behazun-xixkuaren ondoan.", "Lotailu faltziformearen ertz librean.", "Epiploi txikiaren atzean."]],
        ["Zer bi hodik osatzen dute koledokoa?", "[[a:Hodi zistikoak]] eta gibeleko [[a:behazun hodiak]].", ["Wirsung eta Santorini hodiek.", "Hodi zistikoak eta Wirsung hodiak.", "Gibel hodiak eta hodi onfalomesenterikoak."]],
        ["Arearen zein atal sortzen da aurreko hastapenetik?", "[[c:Buruaren beheko aldea]] eta [[c:apofisi untziformea]].", ["Gorputza eta buztana.", "Buruaren goiko aldea.", "Buztana bakarrik."]],
        ["Nondik sortzen da Santorini hodia?", "[[c:Atzeko hastapenaren hodiaren hurbileko ataletik]].", ["Aurreko hastapenaren hodiaren urrutiko ataletik.", "Koledokotik.", "Hodi zistikotik."]],
        ["Non bukatzen da Wirsung hodia?", "[[a:Karunkula handian]], duodenoaren 2. zatian.", ["Karunkula txikian, duodenoaren 1. zatian.", "Urdailaren piloroan.", "Jejunoaren hasieran."]],
        ["Zer jariatzen dute Langerhans irlatxoetako beta zelulek?", "[[a:Intsulina]].", ["Glukagoia.", "Somatostatina.", "Urin pankreatikoa."]]
      ]
    },
    {
      id: "ganat14-bitartekoa", nombre: "Bitarteko hestea: heste lakioa eta hernia fisiologikoa", color: "amber",
      agente: "Lakioa: adar zefalikoa + kaudala · 6. astean zilbor-hestera · 90º + 180º = 270º antihorarioa · 12. astean itzuli",
      logica: "Bitarteko hestea asko luzatzen da eta [[a:heste lakioa]] sortzen du: [[a:adar zefalikoa]] eta [[a:adar kaudala]], tartean [[a:hodi onfalomesenterikoa]]. Ardatza [[a:goiko arteria mesenterikoa]] da. Abdomena txikia eta gibela handia direnez, [[d:6. astean]] lakioak [[a:zilbor-hestera]] irteten dira ([[c:hernia fisiologikoa]]) eta [[d:12. astean]] inguruan itzultzen dira. Biraketa [[a:antihorarioa]] da (aurretik ikusita): [[n:90º]] irtetean + [[n:180º]] itzultzean = [[n:270º]]. Lehena itzultzen [[a:jejunoaren hasiera]] da; azkena [[a:kolon itsua]].",
      fichas: [
        { id: "ganat14-lakioa", nombre: "Hasierako heste lakioa", que: "Bitarteko hestearen luzapenak sortzen duen lakioa.", partes: "[[a:Adar zefalikoa]] eta [[a:adar kaudala]]; tartean [[a:hodi onfalomesenterikoa]].", clave: "Ardatza: [[a:goiko arteria mesenterikoa]]." },
        { id: "ganat14-adar-zefalikoa", nombre: "Lakioaren adar zefalikoa", deriva: "[[c:Duodenoaren 2. atalaren urrutiko zatia, 3. eta 4. atalak, jejuno osoa eta ileonaren hasierako lakioak]]." },
        { id: "ganat14-adar-kaudala", nombre: "Lakioaren adar kaudala", deriva: "[[c:Ileonaren urrutiko lakioak, kolon itsua, goranzko kolona eta zeharkako kolonaren 2/3]]." },
        { id: "ganat14-hernia", nombre: "Heste lakioen hernia fisiologikoa", que: "Heste lakioak [[a:zilbor-hestera]] irtetea (enbrioi kanpoko zelomaren atalera).", cuando: "[[d:6. astean]] irten; [[d:3. hilabetean (~12. astean)]] itzuli.", como: "Abdomena txikia eta [[a:gibela hazten]] ari da: ez dago tokirik. Itzultzeko, [[a:mesonefrosa endekatzen]] da eta gibelaren hazkuntza moteltzen.", cifras: "[[n:90º]] irtetean + [[n:180º]] itzultzean = [[n:270º]], [[a:antihorarioa]] (aurretik ikusita)." },
        { id: "ganat14-jejunoa", nombre: "Jejunoaren hasierako atala", que: "[[a:Lehen]] itzultzen den atala.", donde: "Abdomenaren [[a:goi ezkerrean]], [[n:L2]]-ren ezkerraldean (ezkerreko hipokondrioa)." },
        { id: "ganat14-kolon-itsua", nombre: "Kolon itsua", que: "[[a:Azkena]] itzultzen den atala; itxura konikoa.", como: "Lehenik [[a:goi eskuinean]] (gibelaren azpian), gero [[a:eskuineko hobi iliakora]] jaisten da.", deriva: "Jaistean urrutiko muturretik [[c:apendize bermiformea]].", clave: "Peritoneo barrukoa." },
        { id: "ganat14-meckel", nombre: "Meckel-en dibertikulua", que: "[[a:Hodi bitelinoa]] (onfalomesenterikoa) jaiotza ondoren mantentzea.", donde: "[[a:Ileonaren]] mailan, hurbileko eta urruneko lakioen artean.", fallo: "[[g:Kasu gutxi batzuetan]] bakarrik." }
      ],
      iguales: {},
      datos: [
        ["Noiz irteten dira heste lakioak zilbor-hestera?", "[[d:6. astean]].", ["4. astean.", "12. astean.", "8. hilabetean."]],
        ["Noiz itzultzen dira heste lakioak abdomenera?", "[[d:3. hilabetean]] (~12. astean).", ["6. astean.", "5. hilabetean.", "Jaio ondoren."]],
        ["Zergatik irteten dira heste lakioak zilbor-hestera?", "Abdomena txikia delako eta [[a:gibela hazten]] ari delako: ez dago tokirik.", ["Mesonefrosa endekatzen delako.", "Urdailak biratzen duelako.", "Bitelo zakua desagertzen delako."]],
        ["Zenbat biratzen dira heste lakioak guztira?", "[[n:270º]] (90º + 180º), antihorarioan.", ["180º, horarioan.", "90º, antihorarioan.", "360º, horarioan."]],
        ["Zenbat biratzen dira lakioak itzultzen diren bitartean?", "[[n:180º]].", ["90º.", "270º.", "45º."]],
        ["Zein da heste lakioaren biraketaren ardatza?", "[[a:Goiko arteria mesenterikoa]].", ["Enbor zeliakoa.", "Hodi onfalomesenterikoa.", "Beheko arteria mesenterikoa."]],
        ["Zein da abdomenera itzultzen den lehen atala?", "[[a:Jejunoaren hasierako atala]].", ["Kolon itsua.", "Ileonaren urrutiko atala.", "Goranzko kolona."]],
        ["Zein da abdomenera itzultzen den azken atala?", "[[a:Kolon itsua]].", ["Jejunoaren hasierako atala.", "Zeharkako kolona.", "Duodenoaren 4. atala."]],
        ["Nondik sortzen da apendize bermiformea?", "[[c:Kolon itsuaren urrutiko muturretik]], jaisten ari den bitartean.", ["Ileonaren urrutiko lakiotik.", "Goranzko kolonetik.", "Hodi onfalomesenterikotik."]],
        ["Zer da Meckel-en dibertikulua?", "[[a:Hodi bitelinoa]] jaiotza ondoren mantentzea.", ["Apendize bermiformearen hondarra.", "Hernia fisiologikoa ez itzultzea.", "Uraku irekita geratzea."]],
        ["Non kokatzen da hodi onfalomesenterikoa heste lakioan?", "[[a:Adar zefalikoaren eta kaudalaren]] artean (ileonaren mailan).", ["Jejunoaren hasieran.", "Kolon itsuaren muturrean.", "Duodenoaren 4. atalean."]]
      ]
    },
    {
      id: "ganat14-atzekoa", nombre: "Atzeko hestea eta kloaka", color: "rose",
      agente: "Alantoidea · trenkada uroerrektala → sinu urogenitala + hodi anoerrektala · uzki-hodia: endodermoa + proktodeoa",
      logica: "Atzeko hestearen eratorri guztiak [[a:heste lodikoak]] dira. Amaieratik [[a:alantoidea]] irteten da (endodermikoa). Alantoidearen eta hestearen artean [[c:trenkada uroerrektala]] (mesodermoa) sortzen da, eta [[a:kloaka]] bitan banatzen du: aurrean [[c:sinu urogenitala]] (gernu maskuria eta uretra), atzean [[c:hodi anoerrektala]]. Uzki-hodiaren [[a:hurbileko atala endodermikoa]] da; [[g:urrutikoa ektodermikoa]], [[c:proktodeotik]]. Tartean uzki mintza, gero uzki zuloa. Bi atalen arteko eremua: [[a:perineoa]].",
      fichas: [
        { id: "ganat14-alantoidea", nombre: "Alantoidea", que: "Atzeko hestearen bukaerako [[a:ebaginazioa]], jatorri [[c:endodermikoa]].", clave: "Tolespenengatik [[a:enbrioi barruan]] geratzen da." },
        { id: "ganat14-uroerrektala", nombre: "Trenkada uroerrektala", que: "[[a:Mesodermoz]] osatutako trenkada.", donde: "[[a:Alantoidearen hurbileko atalaren eta atzeko hestearen]] artean.", como: "Kloaka mintzeraino hedatu eta [[a:kloaka bitan]] banatzen du.", deriva: "Sinu urogenitalaren eta hodi anoerrektalaren arteko eremua: [[c:perineoa]]." },
        { id: "ganat14-sinu-urogenitala", nombre: "Hasierako sinu urogenitala", que: "Kloakaren [[a:aurreko atala]], [[a:mintz urogenitalaz]] inguratua.", origen: "[[c:Alantoidea]] (kloakaren aurreko zatia).", deriva: "[[c:Gernu maskuria eta uretra]]." },
        { id: "ganat14-anoerrektala", nombre: "Hodi anoerrektala (uzki-hodia)", que: "Kloakaren [[a:atzeko atala]], [[a:uzki mintzaz]] inguratua.", partes: "[[a:Hurbileko atala]]: endodermikoa (atzeko hestea). [[g:Urrutiko atala]]: ektodermikoa ([[c:proktodeoa]], uzki hobitxoa).", clave: "Bi atalen artean uzki mintza; desagertu eta [[a:uzki zuloa]]." },
        { id: "ganat14-proktodeoa", nombre: "Proktodeoa (uzki hobitxoa)", que: "Azaleko ektodermoaren [[a:inbaginazioa]].", deriva: "[[c:Uzki-hodiaren urrutiko atala]] (ektodermikoa)." },
        { id: "ganat14-sigma", nombre: "Kolon sigmoideoa", que: "Beheranzko kolonaren jarraipena; ondestearekin jarraitzen du.", origen: "[[c:Atzeko hestea]].", clave: "[[a:Peritoneo barrukoa]], atzeko meso batekin." }
      ],
      iguales: {},
      datos: [
        ["Zerk banatzen du kloaka bitan?", "[[c:Trenkada uroerrektalak]].", ["Septum transversumak.", "Alantoideak.", "Uzki mintzak."]],
        ["Zer garatzen da hasierako sinu urogenitaletik?", "[[c:Gernu maskuria eta uretra]].", ["Ondestea.", "Uzki-hodiaren urrutiko atala.", "Giltzurrunak."]],
        ["Zein jatorri du uzki-hodiaren urrutiko atalak?", "[[g:Ektodermikoa]], proktodeotik.", ["Endodermikoa, atzeko hestetik.", "Mesodermikoa, trenkada uroerrektaletik.", "Endodermikoa, alantoidetik."]],
        ["Zein jatorri du uzki-hodiaren hurbileko atalak?", "[[c:Endodermikoa]] (atzeko hestearen bukaera).", ["Ektodermikoa, proktodeotik.", "Mesodermikoa.", "Ektodermikoa, mintz urogenitaletik."]],
        ["Zer deitzen da sinu urogenitalaren eta hodi anoerrektalaren arteko eremuari?", "[[a:Perineoa]].", ["Kloaka.", "Proktodeoa.", "Uzki mintza."]],
        ["Zer jatorri du alantoideak?", "[[c:Endodermikoa]].", ["Ektodermikoa.", "Mesodermikoa.", "Enbrioi kanpoko mesodermoa bakarrik."]],
        ["Zer bihurtzen da uzki mintza?", "Desagertu eta [[a:uzki zuloa]].", ["Perineoa.", "Mintz urogenitala.", "Uzki-hodiaren hurbileko atala."]]
      ]
    },
    {
      id: "ganat14-peritoneoa", nombre: "Peritoneo barruko eta atzeko egiturak", color: "green",
      agente: "Barrukoa = errai peritoneoa + atzeko mesoa · atzekoa = mesorik ez · mesenterioa 5. astetik",
      logica: "Hasieran egitura guztiak [[a:peritoneo barrukoak]] dira, [[a:mesenterio]] batekin (bi orri) atzeko paretari lotuak. [[d:5. astetik]] aurrera toraxeko mesenterioa desagertzen da; abdomenekoa mantentzen da. Mesoa fusionatzen denean egitura [[a:peritoneo atzeko]] bihurtzen da. Barrukoak: [[a:urdaila, bulboa, jejunoa, ileona, kolon itsua, zeharkako kolona, sigma, barea]] (eta gibela). Atzekoak: [[a:duodenoaren gainerakoa, area, goranzko eta beheranzko kolonak, giltzurrunak]]. Peritoneo kanpokoak: [[a:hestegorria, ondestea, uzki-hodia]]. Mesoak arteriak, nerbioak eta linfa hodiak eramaten ditu.",
      fichas: [
        { id: "ganat14-mesenterioa", nombre: "Mesenterioa", que: "[[a:Bi orriko]] atzeko lotura, errai peritoneoa eta atzeko paretako peritoneoa lotzen dituena.", cuando: "[[d:5. astetik]] aurrera toraxekoa desagertzen da; abdomenekoa mantentzen da.", clave: "[[a:Jejuno eta ileonaren]] meso laprana; arteriak, nerbioak eta linfa hodiak eramaten ditu.", fallo: "[[g:Ondesteak ez du]] atzeko mesenteriorik." },
        { id: "ganat14-mesoduodenoa", nombre: "Mesoduodeno dortsala", que: "Duodenoa atzeko paretari lotzen dion [[a:atzeko mesoa]].", como: "Duodenoaren [[a:eskuineranzko biraketarekin]] atzeko paretako peritoneoarekin [[a:fusionatzen]] da.", deriva: "Duodenoaren 2., 3. eta 4. atalak eta area [[c:peritoneo atzeko]] bihurtzen dira." },
        { id: "ganat14-zeharkako-kolona", nombre: "Zeharkako kolona", origen: "[[n:2/3]] [[c:bitarteko hestetik]] eta [[n:1/3]] [[c:atzeko hestetik]].", clave: "[[a:Peritoneo barrukoa]], meso horizontal batekin (zeharkako mesokolona)." },
        { id: "ganat14-goranzko-kolona", nombre: "Goranzko kolona", origen: "[[c:Bitarteko hestea]].", donde: "Eskuinaldean; eskuineko hipokondrioan [[a:gibel angelua]] egiten du.", clave: "[[a:Peritoneo atzekoa]]: ez du atzeko mesorik." },
        { id: "ganat14-beheranzko-kolona", nombre: "Beheranzko kolona", origen: "[[c:Atzeko hestea]].", donde: "Ezkerraldean; zeharkako kolonarekin [[a:tolesdura esplenikoaren]] bidez.", clave: "[[a:Peritoneo kanpokoa]] (peritoneo barrunbearen atzean)." },
        { id: "ganat14-ondestea", nombre: "Ondestea", origen: "[[c:Atzeko hestea]].", clave: "[[a:Peritoneo kanpokoa]]; [[g:ez du atzeko mesenteriorik]]." }
      ],
      iguales: {},
      datos: [
        ["Noiztik aurrera desagertzen da toraxeko mesenterioa?", "[[d:5. astetik]] aurrera.", ["3. astetik aurrera.", "12. astetik aurrera.", "Jaio ondoren."]],
        ["Zergatik bihurtzen dira duodenoaren 2., 3. eta 4. atalak peritoneo atzeko?", "[[a:Mesoduodenoa]] atzeko paretako peritoneoarekin fusionatzen delako.", ["Areak estaltzen dituelako.", "Hernia fisiologikoan ez direlako itzultzen.", "Septum transversumean sartzen direlako."]],
        ["Zein da peritoneo barruko egitura?", "[[a:Kolon sigmoideoa]].", ["Goranzko kolona.", "Area.", "Ondestea."]],
        ["Zein da peritoneo atzeko egitura?", "[[a:Goranzko kolona]].", ["Zeharkako kolona.", "Jejunoa.", "Kolon itsua."]],
        ["Zein egiturak ez du atzeko mesenteriorik?", "[[g:Ondesteak]].", ["Jejunoak.", "Kolon sigmoideoak.", "Zeharkako kolonak."]],
        ["Zertarako balio dute atzeko mesoek?", "[[a:Arteriak, nerbioak eta linfa hodiak]] peritoneo barruko egituretara iristeko.", ["Organoak peritoneo atzean finkatzeko.", "Poltsa omentala ixteko.", "Odol-zelulak sortzeko."]],
        ["Zein da arearen kokapen nagusia garapenaren amaieran?", "[[a:Peritoneo atzean]], ia guztiz.", ["Peritoneo barruan, meso luze batekin.", "Epiploi txikiaren barruan.", "Atzeko mesogastrioaren bi orrien artean, osorik."]]
      ]
    }
  ]
});
