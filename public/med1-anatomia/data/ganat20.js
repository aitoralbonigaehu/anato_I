// Iturria: 20. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027).
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat20", numero: 20, titulo: "Entzefaloaren garapena", fuente: "20. gaia (apunteak)",
  img: n => `media/ganat20-image${n}.jpg`,
  familias: [
    {
      id: "ganat20-enborra", nombre: "Entzefalo-enborra: erraboila, zubia, mesentzefaloa", color: "blue",
      agente: "Garunean gai grisa kanpoan · erraboila: piramideak bentralean · zubia: hegal plaka alboetara → IV. bentrikuluaren zorua · mesentzefaloa: pedunkuluak, gai beltza, kolikuluak",
      logica: "[[g:Ornomuinean gai grisa barnean]] dago; [[g:garunean kanpoan]]. [[a:Entzefalo-enborra]] = [[a:erraboila + zubia + mesentzefaloa]]: txikia baina funtsezkoa (bihotz, zirkulazio eta arnasketa nukleoak; serotonina, dopamina, azetilkolina; bikote kranealak). [[a:Erraboilak]] ornomuinaren egitura mantentzen du: dortsalean goranzko bideak, bentralean beheranzko bideak ([[a:piramideak]]). [[a:Zubian]] sabai plaka zabaldu eta [[a:hegal plakak alboetara]] irekitzen dira: sentsitiboak alboetan, motorrak erdian → [[c:IV. bentrikuluaren zorua]] (V forma). [[a:Mesentzefaloan]] hodia estutzen da ([[a:akueduktoa]]): bentralean [[a:garun pedunkuluak]] eta [[a:gai beltza]]; dortsalean [[a:kolikuluak]].",
      fichas: [
        { id: "ganat20-enbor-osoa", nombre: "Entzefalo-enborra", partes: "[[a:Erraboila]], [[a:zubia]] eta [[a:mesentzefaloa]]: fisiologikoki unitate bakarra.", clave: "Bihotz, zirkulazio eta [[a:arnasketaren]] kontrol nukleoak; bertatik ateratzen dira bikote kraneal gehienak." },
        { id: "ganat20-erraboila", nombre: "Erraboila", que: "Entzefalo-ornomuin [[a:lotura]]; ornomuina baino lodiagoa.", partes: "Erdian hodi ependimarioa; dortsalean [[a:goranzko bideak]]; bentralean beheranzko bideak: [[a:piramideak]]." },
        { id: "ganat20-zubia", nombre: "Zubia", que: "Gai zuriz osatutako egitura trinkoa: goranzko eta beheranzko axoi guztiak.", como: "Sabai plaka zabaldu; [[a:hegal plakak alboetara]] ireki → sentsitiboak alboetan, motorrak erdi-bentralean.", deriva: "[[c:IV. bentrikuluaren zorua]] (V forma); sabaian garuntxoa." },
        { id: "ganat20-pedunkuluak", nombre: "Garun pedunkuluak", que: "Mesentzefaloaren alde [[a:bentraleko]] egitura zuriak (hanka itxura).", clave: "Goranzko eta beheranzko bide guztiak; axoi [[a:mielinizatuak]] → zuriak." },
        { id: "ganat20-gai-beltza", nombre: "Gai beltza", que: "Pedunkuluen eta mesentzefaloaren oinarriaren arteko [[a:pigmentudun]] neuronak.", clave: "Neurona [[a:dopaminergikoak]]: axoiak oinaldeko nukleoetara." },
        { id: "ganat20-goiko-kolikuluak", nombre: "Goiko kolikuluak", que: "Mesentzefaloaren alde [[a:dortsaleko]] egitura sentsitiboak.", clave: "[[a:Ikusmen]] erdi-erreflexuak (txori bat pasatzean burua biratu)." },
        { id: "ganat20-beheko-kolikuluak", nombre: "Beheko kolikuluak", que: "Mesentzefaloaren alde [[a:dortsaleko]] egitura sentsitiboak.", clave: "[[a:Entzumen]] erdi-erreflexuak (soinu bat entzutean biratu)." }
      ],
      iguales: {},
      datos: [
        ["Non dago gai grisa garunean, ornomuinarekin alderatuta?", "[[g:Kanpoan]] (ornomuinean barnean).", ["Barnean, ornomuinean bezala.", "Erdian, H forman.", "Ez dago gai grisik garunean."]],
        ["Zein egiturak osatzen dute entzefalo-enborra?", "[[a:Erraboilak, zubiak eta mesentzefaloak]].", ["Talamoak, hipotalamoak eta epitalamoak.", "Zubiak, garuntxoak eta erraboilak.", "Mesentzefaloak, dientzefaloak eta telentzefaloak."]],
        ["Zer dira piramideak?", "Erraboilaren alde [[a:bentraleko]] beheranzko bide motorrak.", ["Erraboilaren alde dortsaleko bide sentsitiboak.", "Mesentzefaloko kolikuluak.", "Zubiaren alboko nukleoak."]],
        ["Zer eratzen da zubian hegal plakak alboetara irekitzean?", "[[c:IV. bentrikuluaren zorua]].", ["Akueduktoa.", "III. bentrikulua.", "Garun pedunkuluak."]],
        ["Zer barrunbe dago mesentzefaloan?", "[[a:Garun akueduktoa]].", ["Hodi ependimarioa.", "IV. bentrikulua.", "III. bentrikulua."]],
        ["Zein funtzio dute goiko kolikuluek?", "[[a:Ikusmen]] erdi-erreflexuak.", ["Entzumen erdi-erreflexuak.", "Mugimendu borondatezkoen hasiera.", "Arnasketaren kontrola."]],
        ["Zein funtzio dute beheko kolikuluek?", "[[a:Entzumen]] erdi-erreflexuak.", ["Ikusmen erdi-erreflexuak.", "Oreka.", "Hormonen erregulazioa."]],
        ["Zer neurona daude gai beltzean?", "Neurona [[a:dopaminergikoak]] (pigmentudunak).", ["Neurona serotoninergikoak.", "Neurona sentsitiboak.", "Neurona parasinpatikoak."]],
        ["Zer dira axoi aferenteak?", "Axoi [[a:sentsitiboak]] (garunera doazenak).", ["Axoi motorrak (garunetik ateratzen direnak).", "Axoi parasinpatikoak.", "Komisuretako axoiak."]]
      ]
    },
    {
      id: "ganat20-kranealak", nombre: "Bikote kranealak", color: "teal",
      agente: "Gehienak entzefalo-enborretik · salbuespenak I, II eta XI-aren zati bat · III eta IV mesentzefaloan · IV dortsaletik · XI C1-C5",
      logica: "Bikote kranealak nerbio [[a:periferikoak]] dira (erregenera daitezke) eta gehienak [[a:entzefalo-enborretik]] ateratzen dira. Salbuespenak: [[a:I (usaimena)]] eta [[a:II (ikusmena)]] zuzenean garunetik, eta [[a:XI]]-aren zati bat. [[g:II ezin da erregeneratu]] (NSZren ezaugarria). [[a:III eta IV]] mesentzefaloan; [[a:IV]] da [[g:alde dortsaletik]] irteten den bakarra. [[a:XI]] ornomuinetik ([[n:C1-C5]]) sartu eta bagoarekin ateratzen da: EKOM eta trapezioa. [[a:XII]] mihiaren nerbio motorra.",
      fichas: [
        { id: "ganat20-i-ii", nombre: "Usaimen nerbioa (I) eta ikusmen nerbioa (II)", que: "Usaimen eta ikusmen informazioa.", origen: "[[g:Zuzenean garunetik]], ez entzefalo-enborretik.", fallo: "[[g:Ikusmen nerbioa ezin da erregeneratu]]." },
        { id: "ganat20-iii", nombre: "Begi eragilea (III)", que: "Begiak borondatez mugitzeko.", donde: "[[a:Mesentzefaloan]]." },
        { id: "ganat20-iv", nombre: "Troklearra (IV)", que: "Begiak borondatez mugitzeko.", donde: "[[a:Mesentzefaloan]].", clave: "[[g:Alde dortsaletik]] irteten den bakarra: burmuina eta istmoa inguratu." },
        { id: "ganat20-v", nombre: "Trigeminoa (V)", partes: "[[a:V1]] oftalmikoa (begi ingurua), [[a:V2]] maxilarra (aurpegiko larruazala), [[a:V3]] baraila (sentsitiboa + [[g:motorra]], bakarra)." },
        { id: "ganat20-viii", nombre: "Bestibulu-koklearra (VIII)", que: "[[a:Entzumen eta oreka]] informazioa." },
        { id: "ganat20-xi", nombre: "Nerbio osagarria (XI)", origen: "[[a:Ornomuinetik]] ([[n:C1-C5]]); kraneoan sartu eta [[a:bagoarekin]] ateratzen da.", clave: "Batez ere motorra: [[a:esternokleidomastoideoa]] eta [[a:trapezioa]] (lepoa)." },
        { id: "ganat20-xii", nombre: "Hipoglosoa (XII)", que: "[[a:Mihia mugitzeko]] nerbio motorra." }
      ],
      iguales: {},
      datos: [
        ["Zein bikote kraneal ez dira entzefalo-enborretik ateratzen?", "[[a:I eta II]] (eta XI-aren zati bat).", ["III eta IV.", "IX eta X.", "V eta VII."]],
        ["Zein bikote kraneal ezin da erregeneratu?", "[[g:Ikusmen nerbioa (II)]].", ["Usaimen nerbioa (I).", "Aurpegi-nerbioa (VII).", "Hipoglosoa (XII)."]],
        ["Zein bikote kraneal irteten da alde dortsaletik?", "[[a:Troklearra (IV)]].", ["Begi eragilea (III).", "Aldentzailea (VI).", "Trigeminoa (V)."]],
        ["Zein mailatan daude III eta IV bikoteak?", "[[a:Mesentzefaloan]].", ["Erraboilan.", "Zubian.", "Dientzefaloan."]],
        ["Zein ornomuin-mailatatik ateratzen da nerbio osagarria (XI)?", "[[n:C1-C5]].", ["T1-L2.", "S2-S4.", "C5-T1."]],
        ["Zein muskulu inerbatzen ditu nerbio osagarriak?", "[[a:Esternokleidomastoideoa]] eta [[a:trapezioa]].", ["Maseteroa eta tenporala.", "Mihiaren muskuluak.", "Laringe barneko muskuluak."]],
        ["Zein informazio darama VIII. bikoteak?", "[[a:Entzumena eta oreka]].", ["Ikusmena.", "Dastamena.", "Aurpegiko sentsibilitatea."]],
        ["Trigeminoaren zein adarrek jasotzen ditu begiaren inguruko sentsazioak?", "[[a:V1]], oftalmikoak.", ["V2, maxilarrak.", "V3, barailak.", "Hirurek."]]
      ]
    },
    {
      id: "ganat20-dientzefaloa", nombre: "Garuntxoa, dientzefaloa eta hipofisia", color: "violet",
      agente: "Ezpain erronbikoak → zerebelo plaka · epitalamoa (epifisia, melatonina) · talamoa (erreleboa) · hipotalamoa · hipofisia: infundibulua + Rathke poltsa",
      logica: "[[a:Garuntxoa]] IV. bentrikuluaren sabaian: alboetatik [[a:ezpain erronbikoak]] hazi, erdian batu → [[a:zerebelo plaka]]. [[a:Dientzefaloa]] [[d:10. asterako]] eratuta (ez heldua): [[a:epitalamoa]] ([[c:epifisia]], melatonina, erloju biologikoa), [[a:talamoa]] (errelebo zentro nagusia; tartean III. bentrikulua), [[a:hipotalamoa]] (hormonak, tenperatura, gosea, egarria). [[a:Hipofisia]]: [[d:3. astean]] hipotalamotik [[c:infundibulua]] behera; estomodeoaren sabaitik [[c:Rathke poltsa]] gora (ektodermoa); [[d:2. hilabetean]] batzen dira [[g:fusionatu gabe]]: [[c:neurohipofisia]] eta [[c:adenohipofisia]].",
      fichas: [
        { id: "ganat20-garuntxoa", nombre: "Garuntxoa (zerebeloa)", donde: "[[a:IV. bentrikuluaren sabaian]].", como: "[[a:Ezpain erronbikoak]] erdian batu → [[a:zerebelo plaka]], kaudalerantz hazi eta IV. bentrikulua estali." },
        { id: "ganat20-epifisia", nombre: "Epifisia (guruin pineala)", que: "Egitura [[a:bakoitia]]; [[a:melatonina]] ekoizten du.", origen: "[[c:Epitalamoa]] (alde dortsala).", clave: "[[a:Erloju biologikoa]]: loaldi-esnaldi zikloak, argiak estimulatuta." },
        { id: "ganat20-talamoa", nombre: "Talamoa", que: "[[a:Errelebo zentro]] garrantzitsuena.", donde: "Dientzefaloaren erdian; bi aldeen artean [[a:III. bentrikulua]].", fallo: "[[g:Usaimena]] ez da talamotik pasatzen." },
        { id: "ganat20-hipotalamoa", nombre: "Hipotalamoa", que: "Hormonak ekoitzi eta erregulatu: [[a:tenperatura, gosea, egarria]].", donde: "Dientzefaloaren alde [[a:bentralean]].", clave: "Ondoan [[a:ikusmen kiasma]] (dientzefalotik)." },
        { id: "ganat20-neurohipofisia", nombre: "Neurohipofisia", origen: "[[c:Infundibulua]] (hipotalamotik behera, [[d:3. astean]]).", clave: "[[g:Ez du hormonarik ekoizten]]: hipotalamoarenak axoien bidez iristen dira ([[a:oxitozina]], [[a:basopresina]])." },
        { id: "ganat20-adenohipofisia", nombre: "Adenohipofisia", origen: "[[c:Rathke poltsa]]: estomodeoaren sabaiko ebaginazio [[c:ektodermikoa]].", clave: "Hormonak [[a:bertan ekoizten]] ditu: somatotropina, prolaktina." },
        { id: "ganat20-hipofisia", nombre: "Hipofisia", partes: "[[a:Neurohipofisia]] + [[a:adenohipofisia]].", cuando: "[[d:2. hilabetean]] batzen dira, [[g:fusionatu gabe]].", clave: "Hipotalamotik [[a:eskegita]] infundibuluaren bidez." }
      ],
      iguales: {},
      datos: [
        ["Non eratzen da garuntxoa?", "[[a:IV. bentrikuluaren sabaian]].", ["III. bentrikuluaren zoruan.", "Mesentzefaloaren alde bentralean.", "Telentzefaloaren alde frontalean."]],
        ["Zerk eratzen du zerebelo plaka?", "[[a:Ezpain erronbikoek]], erdian batuta.", ["Sabai plakak.", "Oinalde plakek.", "Kolikuluek."]],
        ["Zer ekoizten du epifisiak?", "[[a:Melatonina]].", ["Oxitozina.", "Prolaktina.", "Dopamina."]],
        ["Dientzefaloaren zein ataletatik sortzen da epifisia?", "[[c:Epitalamotik]].", ["Talamotik.", "Hipotalamotik.", "Azpitalamotik."]],
        ["Zer bentrikulu dago bi talamoen artean?", "[[a:III. bentrikulua]].", ["IV. bentrikulua.", "Alboko bentrikuluak.", "Akueduktoa."]],
        ["Nondik sortzen da neurohipofisia?", "[[c:Infundibulutik]] (hipotalamotik).", ["Rathke poltsatik.", "Estomodeoaren sabaitik.", "Epitalamotik."]],
        ["Nondik sortzen da adenohipofisia?", "[[c:Rathke poltsatik]] (estomodeoaren sabaiko ektodermoa).", ["Infundibulutik.", "Hipotalamotik.", "1. faringe poltsatik."]],
        ["Noiz batzen dira infundibulua eta Rathke poltsa?", "[[d:2. hilabetean]] (fusionatu gabe).", ["3. astean.", "10. astean.", "Jaiotzean."]],
        ["Zein hormona iristen dira neurohipofisira hipotalamotik?", "[[a:Oxitozina]] eta [[a:basopresina]].", ["Somatotropina eta prolaktina.", "Melatonina eta dopamina.", "Intsulina eta glukagoia."]],
        ["Zer hormona ekoizten ditu adenohipofisiak?", "[[a:Somatotropina]] eta [[a:prolaktina]] (besteak beste).", ["Oxitozina eta basopresina.", "Melatonina.", "Kaltzitonina."]],
        ["Noiz dago dientzefaloa eratuta (heldu gabe)?", "[[d:10. asterako]].", ["4. asterako.", "3. hilabeterako.", "Jaiotzean."]]
      ]
    },
    {
      id: "ganat20-telentzefaloa", nombre: "Telentzefaloa: kortexa, oinaldeko nukleoak eta komisurak", color: "amber",
      agente: "5.-6. asteak · bihurguneak · barneko kapsula · nukleo kaudatua + lentikularra · gai beltzeko dopamina · gorputz kailukarra 10. astean",
      logica: "[[a:Telentzefaloa]] [[d:5.-6. asteetan]] bi xixkutatik: hemisferioak, dientzefaloa estaltzen dute. Paretak loditu eta bentrikuluak txikitzen dira; lekurik ez → [[a:bihurguneak]]. Eratorria: [[c:kortexa]] ([[a:Brodmann eremuak]]). Axoiak [[a:barneko kapsulatik]] doaz, [[a:oinaldeko nukleoen]] erditik ([[a:kaudatua]] + [[a:lentikularra]]): borondatezko mugimenduen hasiera eta gorputz jarrera, [[a:gai beltzeko dopaminarekin]]. Hutsegiteak: [[a:Parkinson]] eta [[a:Huntington]]. Hemisferioak [[a:komisurek]] lotzen dituzte: [[a:aurrekoa]], [[a:gorputz kailukarra]] ([[d:10. astean]], garrantzitsuena) eta [[a:atzekoa]].",
      fichas: [
        { id: "ganat20-kortexa", nombre: "Garun kortexa", origen: "[[c:Telentzefaloa]] ([[d:5.-6. asteak]]).", como: "Kraneoan lekurik ez → [[a:bihurguneak]].", clave: "Fisiologikoki [[a:Brodmann eremuak]]." },
        { id: "ganat20-barneko-kapsula", nombre: "Barneko kapsula", que: "Telentzefalora doazen eta handik datozen [[a:axoi guztien]] bidea.", donde: "[[a:Oinaldeko nukleoen]] erditik." },
        { id: "ganat20-oinaldeko-nukleoak", nombre: "Oinaldeko nukleoak", partes: "[[a:Nukleo kaudatua]] (itxura ildaskatua) eta [[a:nukleo lentikularra]].", clave: "Garuntxoarekin: [[a:borondatezko mugimenduen hasiera]] (automatikoak: gidatu, bizikletan) eta gorputz jarrera; [[a:gai beltzeko dopamina]] behar dute.", fallo: "Hutsegiteak: [[g:Parkinson]] (dardara, zurruntasuna) eta [[g:Huntington]] (korea)." },
        { id: "ganat20-kailukarra", nombre: "Gorputz kailukarra", que: "Komisura [[a:garrantzitsuena]]: hemisferioak luzetara lotzen ditu.", cuando: "[[d:10. astean]] alde frontalean agertu eta atzerantz luzatu." },
        { id: "ganat20-aurreko-komisura", nombre: "Aurreko komisura", que: "Komisura [[a:txikia]].", donde: "[[a:Hipotalamoaren]] goikaldean, aurrean." },
        { id: "ganat20-atzeko-komisura", nombre: "Atzeko komisura", que: "Komisura [[a:txikia]].", donde: "[[a:Epitalamoaren]] parean." }
      ],
      iguales: {},
      datos: [
        ["Noiz agertzen da telentzefaloa?", "[[d:5.-6. asteetan]].", ["3. astean.", "10. astean.", "3. hilabetean."]],
        ["Zergatik egiten ditu bihurguneak telentzefaloak?", "Kraneoan [[a:lekurik]] ez duelako hazten jarraitzeko.", ["Bentrikuluak handitzen direlako.", "Komisurek tiratzen dutelako.", "Gai zuria desagertzen delako."]],
        ["Zein bi osagai dituzte oinaldeko nukleoek?", "[[a:Nukleo kaudatua]] eta [[a:nukleo lentikularra]].", ["Talamoa eta hipotalamoa.", "Goiko eta beheko kolikuluak.", "Gai beltza eta pedunkuluak."]],
        ["Zein da oinaldeko nukleoen funtzioa?", "[[a:Borondatezko mugimenduen hasiera]] eta gorputz jarreraren doikuntza.", ["Hormonak ekoiztea.", "Sentsazioen erreleboa.", "Lo-esna zikloa."]],
        ["Nondik iristen da dopamina oinaldeko nukleoetara?", "[[a:Gai beltzetik]].", ["Hipotalamotik.", "Epifisitik.", "Garuntxotik."]],
        ["Zein gaixotasunekin lotzen dira oinaldeko nukleoak?", "[[g:Parkinson]] eta [[g:Huntington]].", ["Meningitisa eta hidrozefalia.", "Alzheimer eta esklerosi anizkoitza.", "Epilepsia eta migraina."]],
        ["Zein da komisura garrantzitsuena?", "[[a:Gorputz kailukarra]].", ["Aurreko komisura.", "Atzeko komisura.", "Barneko kapsula."]],
        ["Noiz agertzen da gorputz kailukarra?", "[[d:10. astean]].", ["5. astean.", "3. hilabetean.", "Jaio ondoren."]],
        ["Non dago atzeko komisura?", "[[a:Epitalamoaren]] parean.", ["Hipotalamoaren goikaldean.", "Telentzefaloaren alde frontalean.", "Zubian."]],
        ["Zerk lotzen ditu bi hemisferioak?", "[[a:Komisurek]] (gai zuria).", ["Barneko kapsulak.", "Oinaldeko nukleoek.", "Hemisferioen fusioak."]]
      ]
    },
    {
      id: "ganat20-autonomoa", nombre: "Nerbio-sistema autonomoa: sinpatikoa eta parasinpatikoa", color: "rose",
      agente: "Sinpatikoa T1-L2 · kate sinpatikoa: gongoil parabertebralak + prebertebralak · adar komunikante zuria/grisa · parasinpatikoa: III, VII, IX, X + S2-S4 · sinapsi intramurala",
      logica: "[[a:Sinpatikoa]]: somak [[n:T1-L2]] alboko adarretan. Bizkarrezurraren bi aldeetan [[a:kate sinpatikoak]] ([[a:gongoil parabertebralak]]); aortaren inguruan [[a:prebertebralak]]. Gongoil aurreko axoia (mielinizatua) [[a:adar komunikante zuritik]] katera; han sinapsia edo, sinapsirik gabe, prebertebraletara. Gongoil osteko axoia (mielinarik gabe) [[a:adar komunikante grisetik]]. [[a:Parasinpatikoa]]: [[a:kraneala]] ([[a:III, VII, IX, X]]) eta [[a:sakroa]] ([[n:S2-S4]]). [[a:Bagoak]] aurreko eta bitarteko hestea (zeharkako kolonaren [[n:2/3]]-raino); sakroak atzeko hestea. Gongoil aurreko axoia luzea, erraiaren paretan [[a:sinapsi intramurala]], osteko axoia motza.",
      fichas: [
        { id: "ganat20-kate-sinpatikoa", nombre: "Kate sinpatikoa", que: "Bizkarrezurraren bi aldeetan goitik behera doazen [[a:gongoil-kateak]].", partes: "[[a:Gongoil parabertebralak]]." },
        { id: "ganat20-prebertebralak", nombre: "Gongoil prebertebralak", que: "Gongoil sinpatikoak bizkarrezurraren [[a:aurrean]]: aorta eta haren adarren inguruan." },
        { id: "ganat20-komunikante-zuria", nombre: "Adar komunikante zuria", que: "Gongoil [[a:aurreko]] axoi [[a:mielinizatua]] nerbiotik katera pasatzen den bidea." },
        { id: "ganat20-komunikante-grisa", nombre: "Adar komunikante grisa", que: "Gongoil [[a:osteko]] axoi [[a:mielinarik gabea]] gongoiletik nerbiora itzultzen den bidea." },
        { id: "ganat20-parasinp-kraneala", nombre: "Parasinpatiko kraneala", que: "Bikote kranealek eratua: [[a:III, VII, IX eta X]].", clave: "[[a:Bagoak]] aurreko eta bitarteko hesteko errai guztiak (zeharkako kolonaren [[n:2/3]]-raino)." },
        { id: "ganat20-parasinp-sakroa", nombre: "Parasinpatiko sakroa", que: "Alde sakroko nerbioek eratua: [[n:S2-S4]].", clave: "[[a:Atzeko hestearen]] eratorriak bakarrik." },
        { id: "ganat20-intramurala", nombre: "Sinapsi intramurala", que: "Erraiaren [[a:paretan]] egiten den sinapsia (parasinpatikoa).", como: "Gongoil aurreko axoia [[a:luzea]], sareak sinapsirik gabe zeharkatu; osteko axoia [[a:motza]]." }
      ],
      iguales: {},
      datos: [
        ["Zer dira gongoil parabertebralak?", "[[a:Kate sinpatikoko]] gongoilak, bizkarrezurrarekiko paraleloak.", ["Aortaren inguruko gongoilak.", "Erraien paretako gongoil parasinpatikoak.", "Atzeko sustraiko gongoil sentsitiboak."]],
        ["Non daude gongoil prebertebralak?", "Bizkarrezurraren [[a:aurrean]], aortaren eta haren adarren inguruan.", ["Bizkarrezurraren alboetan, katean.", "Erraien paretan.", "Atzeko sustraian."]],
        ["Zein adarretatik pasatzen da gongoil aurreko axoi mielinizatua katera?", "[[a:Adar komunikante zuritik]].", ["Adar komunikante grisetik.", "Atzeko sustraitik.", "Nerbio bagotik."]],
        ["Zergatik da grisa gongoil osteko axoien adar komunikantea?", "Axoiak [[a:mielinarik gabeak]] direlako.", ["Somak dituelako.", "Gai beltzetik datorrelako.", "Parasinpatikoa delako."]],
        ["Zein bikote kranealek osatzen dute parasinpatiko kraneala?", "[[a:III, VII, IX eta X]].", ["I, II eta VIII.", "V, VII eta IX.", "IV, VI eta XII."]],
        ["Zein ornomuin-mailatan dago parasinpatiko sakroa?", "[[n:S2-S4]].", ["T1-L2.", "C1-C5.", "L3-L5."]],
        ["Zein hestearen eratorriak inerbatzen ditu parasinpatiko sakroak?", "[[a:Atzeko hestearenak]].", ["Aurreko hestearenak.", "Bitarteko hestearenak.", "Guztienak."]],
        ["Noraino iristen da bagoaren inerbazio parasinpatikoa hestean?", "Zeharkako kolonaren [[n:lehen 2/3]]-raino.", ["Duodenoraino.", "Ondesteraino.", "Urdaileraino."]],
        ["Zer da sinapsi intramurala?", "Erraiaren [[a:paretan]] egiten den sinapsia.", ["Kate sinpatikoan egiten den sinapsia.", "Ornomuinaren alboko adarrean egiten dena.", "Talamoan egiten dena."]]
      ]
    }
  ]
});
