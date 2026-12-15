// Iturria: 9. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027). Muskuluen izenak ez dira ikasi behar (apunteak).
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat9", numero: 9, titulo: "Muskulu-sistema", fuente: "9. gaia (apunteak)",
  img: n => `media/ganat9-image${n}.jpg`,
  familias: [
    {
      id: "ganat9-motak", nombre: "Muskulu motak eta jatorria", color: "blue",
      agente: "Ildaskatua (mesodermo paraxiala) · leuna (errai orria) · miokardioa (bihotz hodien inguruko errai orria)",
      logica: "Muskulu gehienak [[c:mesodermotik]]. [[a:Ildaskatuak]]: [[c:mesodermo paraxiala]] (somitomeroak eta somitak). [[a:Leunak]]: [[c:alboko mesodermoaren errai orria]]; [[a:aortaren]] eta haren adarren muskulu leuna, berriz, pareta orritik eta gandor neuraletik. [[a:Miokardioa]]: bihotz hodien inguruko errai orria; mioblastoak [[g:ez dira fusionatzen]] (disko interkalarrak). [[g:Salbuespen ektodermikoak]]: begi-niniaren muskulu estutzailea eta zabaltzailea, hodi galaktoforoetako zelula mioepitelialak, izerdi-guruinetako muskulu leunak.",
      fichas: [
        { id: "ganat9-ildaskatua", nombre: "Muskulu ildaskatua", que: "[[a:Borondatezko]] muskulua, mugimenduarekin lotua; mioblastoak fusionatu eta nukleo ugariko zuntzak.", origen: "[[c:Mesodermo paraxiala]] (somitomeroak eta somitak)." },
        { id: "ganat9-leuna", nombre: "Muskulu leuna (lisoa)", que: "[[a:Erraietako]] eta odol hodietako muskulua (bihotza izan ezik); inerbazio [[a:begetatiboa]].", origen: "[[c:Alboko mesodermoaren errai orria]] (hestearen eta eratorrien inguruan).", fallo: "Aortaren eta haren adarren muskulu leuna: [[g:pareta orritik eta gandor neuraletik]]." },
        { id: "ganat9-miokardioa", nombre: "Miokardioa", que: "Bihotzaren paretako muskulu ildaskatu berezia: mioblastoak [[g:ez dira fusionatzen]], [[a:disko interkalarren]] bidez lotzen dira.", origen: "[[c:Bi bihotz hodien inguruko errai orria]]." },
        { id: "ganat9-ektodermikoak", nombre: "Jatorri ektodermikoko muskuluak", sinZerDa: true, origen: "[[c:Ektodermoa]].", otros: "Begi-niniaren muskulu [[a:estutzailea eta zabaltzailea]], [[a:hodi galaktoforoetako]] zelula mioepitelialak eta [[a:izerdi-guruinetako]] muskulu leunak." }
      ],
      iguales: {},
      datos: [
        ["Zein muskuluk du jatorri ektodermikoa?", "[[a:Begi-niniaren muskulu estutzaileak]].", ["Begiaren goiko muskulu zuzenak.", "Hestearen muskulu leunak.", "Miokardioak."]],
        ["Nondik sortzen da miokardioa?", "[[c:Bihotz hodien inguruko errai orritik]].", ["Somitetatik.", "Gandor neuraletik.", "Pareta orritik."]],
        ["Zerk bereizten du miokardioa beste muskulu ildaskatuetatik?", "Mioblastoak [[g:ez dira fusionatzen]]: disko interkalarrak.", ["Ez du miofibrilarik.", "Borondatezkoa da.", "Ektodermotik dator."]],
        ["Nondik dator aortaren paretako muskulu leuna?", "[[c:Alboko mesodermoaren pareta orritik eta gandor neuraletik]].", ["Errai orritik.", "Somitetatik.", "Endodermotik."]]
      ]
    },
    {
      id: "ganat9-burua", nombre: "Buruko muskuluak: somitomeroak eta nerbioak", color: "teal",
      agente: "7 somitomero + somita okzipitalak → begiko, faringe arkuetako eta mihiko muskuluak",
      logica: "Buruko muskulu ildaskatuak [[c:somitomeroetatik]] eta [[c:somita okzipitaletatik]]; garezur-nerbioek inerbatzen dituzte. Begiko muskuluak: somitomero [[n:1, 2, 3 eta 5]] (III, IV, VI). Faringe arkuak: somitomero [[n:4]] (1. arkua, V), [[n:6]] (2. arkua, VII), [[n:7]] (3. arkua, IX). Somita okzipital [[n:1-2]] (4. eta 6. arkuak, X); [[n:2-5]] mihia (XII).",
      fichas: [
        { id: "ganat9-som12", nombre: "1. eta 2. somitomeroak", deriva: "Begiaren [[c:goiko, beheko eta erdiko muskulu zuzenak]] eta [[c:beheko muskulu laprana]].", partes: "Inerbazioa: [[a:III. nerbioa]] (begi-eragilea)." },
        { id: "ganat9-som3", nombre: "3. somitomeroa", deriva: "Begiaren [[c:goiko muskulu laprana]].", partes: "Inerbazioa: [[a:IV. nerbioa]] (troklearra)." },
        { id: "ganat9-som4", nombre: "4. somitomeroa (1. faringe arkua)", deriva: "[[c:Muskulu murtxikatzaileak]] (barailaren jasotzaileak: lokikoa, maseterra, pterigoideoak).", partes: "Inerbazioa: [[a:V. nerbioa]] (trigeminoa)." },
        { id: "ganat9-som5", nombre: "5. somitomeroa", deriva: "Begiaren [[c:alboko muskulu zuzena]].", partes: "Inerbazioa: [[a:VI. nerbioa]] (abdutzailea)." },
        { id: "ganat9-som6", nombre: "6. somitomeroa (2. faringe arkua)", deriva: "Aurpegiko [[c:muskulu mimikoak]] eta barailaren muskulu jaisleak.", partes: "Inerbazioa: [[a:VII. nerbioa]] (aurpegi-nerbioa)." },
        { id: "ganat9-som7", nombre: "7. somitomeroa (3. faringe arkua)", deriva: "[[c:Muskulu estilofaringeoa]].", partes: "Inerbazioa: [[a:IX. nerbioa]] (glosofaringeoa)." },
        { id: "ganat9-okz12", nombre: "1. eta 2. somita okzipitalak (4. eta 6. arkuak)", deriva: "[[c:Laringeko muskulu ildaskatuak]].", partes: "Inerbazioa: [[a:X. nerbioa]] (bagoa)." },
        { id: "ganat9-okz25", nombre: "2.-5. somita okzipitalak", deriva: "[[c:Mihiaren muskulu guztiak]] (ildaskatuak).", partes: "Inerbazioa: [[a:XII. nerbioa]] (hipoglosoa, motorea soilik)." }
      ],
      iguales: {},
      datos: [
        ["Zein nerbiok inerbatzen ditu muskulu murtxikatzaileak?", "[[a:V. nerbioak]] (trigeminoa).", ["VII. nerbioak.", "IX. nerbioak.", "XII. nerbioak."]],
        ["Zein somitomerotik sortzen dira aurpegiko muskulu mimikoak?", "[[c:6. somitomerotik]] (2. faringe arkua).", ["4. somitomerotik.", "7. somitomerotik.", "5. somitomerotik."]],
        ["Nondik sortzen da begiaren alboko muskulu zuzena?", "[[c:5. somitomerotik]] (VI. nerbioa).", ["3. somitomerotik.", "1. eta 2. somitomeroetatik.", "4. somitomerotik."]],
        ["Zein nerbiok inerbatzen du begiaren goiko muskulu laprana?", "[[a:IV. nerbioak]] (troklearra).", ["III. nerbioak.", "VI. nerbioak.", "V. nerbioak."]],
        ["Nondik sortzen dira mihiaren muskuluak?", "[[c:2.-5. somita okzipitaletatik]] (XII. nerbioa).", ["1. faringe arkutik.", "7. somitomerotik.", "Gandor neuraletik."]],
        ["Zein faringe arkutatik sortzen dira laringeko muskuluak?", "[[c:4. eta 6. arkuetatik]] (X. nerbioa).", ["1. arkutik.", "2. arkutik.", "3. arkutik."]],
        ["Zein muskulu sortzen da 3. faringe arkutik?", "[[c:Estilofaringeoa]] (IX. nerbioa).", ["Maseterra.", "Muskulu mimikoak.", "Laringeko muskuluak."]]
      ]
    },
    {
      id: "ganat9-domeinuak", nombre: "Domeinu primaxiala eta abaxiala", color: "violet",
      agente: "Somitaren alboko muga → primaxiala (somitak) / abaxiala (pareta orria + migratutako zelulak)",
      logica: "[[a:Somitaren alboko mugak]] bi domeinu bereizten ditu: [[a:primaxiala]] (hodi neuralaren ondoan, somitak) eta [[a:abaxiala]] (alboko mesodermoaren pareta orria eta bertara migratutako somita-zelulak). Konektibozko patroiak: buruan [[c:gandor neurala]]; gorputz paretan eta gorputz-adarretan [[c:pareta orria]].",
      fichas: [
        { id: "ganat9-primaxiala", nombre: "Domeinu primaxiala", que: "[[a:Hodi neuralaren ondoko]] mesodermoa (somitak).", deriva: "[[c:Bizkarrezurraren muskulu zutitzaileak]], [[c:saihets arteko muskuluak]], eskalenoak, ornoaurrekoak; goiko gorputz-adarretako hurbileko muskulu batzuk (erronboideak, bizkarraldeko zabala)." },
        { id: "ganat9-abaxiala", nombre: "Domeinu abaxiala", que: "[[a:Alboko mesodermoaren pareta orria]] eta bertara migratutako somita-zelulak.", deriva: "[[c:Hioide azpiko muskuluak]], [[c:pektoralak]], abdomeneko muskulu gehienak, goiko gorputz-adarretako urrutikoak eta [[c:beheko gorputz-adarretako guztiak]]." }
      ],
      iguales: {},
      datos: [
        ["Zein domeinutatik sortzen dira saihets arteko muskuluak?", "[[a:Primaxialetik]].", ["Abaxialetik.", "Bietatik.", "Gandor neuraletik."]],
        ["Zein domeinutatik sortzen dira pektoralak?", "[[a:Abaxialetik]].", ["Primaxialetik.", "Somitomeroetatik.", "Errai orritik."]],
        ["Zerk osatzen ditu buruko muskuluen konektibozko patroiak?", "[[c:Gandor neuraleko zelulek]].", ["Somiten zelulek.", "Pareta orriko zelulek.", "Endodermoak."]]
      ]
    },
    {
      id: "ganat9-inerbazioa", nombre: "Inerbazioa: epaxialak eta hipaxialak", color: "amber",
      agente: "Nerbio espinala → atzeko adar primarioa (epaxialak) · aurreko adar primarioa (hipaxialak)",
      logica: "Nerbio espinalaren [[a:atzeko adar primarioak]] [[a:bizkarreko muskulu sakonak]] (autoktonoak, epaxialak) inerbatzen ditu; [[a:aurreko adar primarioak]] gainerako ia guztiak (hipaxialak). [[g:Inerbazioak ez du zerikusirik jatorriarekin]]. [[g:Ez nahastu]] adar primarioak ornomuinaren aurreko eta atzeko sustraiekin. Atzeko sustraian [[a:gongoil errakideoa]].",
      fichas: [
        { id: "ganat9-epaxialak", nombre: "Muskulu epaxialak", que: "[[a:Bizkarreko muskulu sakonak]] (bizkarrezurraren hedatzaileak, autoktonoak).", partes: "Inerbazioa: nerbio espinalaren [[a:atzeko adar primarioa]]." },
        { id: "ganat9-hipaxialak", nombre: "Muskulu hipaxialak", que: "Gainerako muskulu ildaskatuak: gorputz paretakoak, gorputz-adarretakoak eta autoktonoen azaleko bizkar-muskuluak.", partes: "Inerbazioa: nerbio espinalaren [[a:aurreko adar primarioa]]." },
        { id: "ganat9-gai-grisa", nombre: "Ornomuinaren gai grisa", que: "Ornomuinaren [[a:tximeleta (H) itxurako]] erdigunea: neuronen somak.", partes: "[[a:Aurreko adarrak]] (neurona motoreak), [[a:atzeko adarrak]] (sentsorialak) eta batzuetan albokoak (begetatiboak); erdian [[a:ependimo hodia]]." },
        { id: "ganat9-errakideoa", nombre: "Gongoil errakideoa (espinala)", que: "Nerbio espinalaren [[a:atzeko sustraiko]] gongoila: neurona sentsorialak.", clave: "Luzapen [[a:zentripetoa]] (ornomuinera) eta [[a:zentrifugoa]] (periferiara)." }
      ],
      iguales: {},
      datos: [
        ["Zerk inerbatzen ditu bizkarreko muskulu sakonak (autoktonoak)?", "Nerbio espinalaren [[a:atzeko adar primarioak]].", ["Nerbio espinalaren aurreko adar primarioak.", "Garezur-nerbioek.", "Nerbio-sistema begetatiboak."]],
        ["Zerk inerbatzen ditu gorputz-adarretako muskuluak?", "Nerbio espinalaren [[a:aurreko adar primarioak]].", ["Atzeko adar primarioak.", "Atzeko sustraiek.", "Gongoil errakideoek."]],
        ["Non daude ornomuineko neurona motoreak?", "Gai grisaren [[a:aurreko adarretan]].", ["Atzeko adarretan.", "Alboko adarretan.", "Gongoil errakideoan."]],
        ["Zer harreman dago muskulu baten jatorriaren eta inerbazioaren artean?", "[[g:Ez dute zerikusirik]]: bi adarrek primaxial zein abaxial muskuluak inerbatzen dituzte.", ["Primaxialak beti atzeko adarrak inerbatzen ditu.", "Abaxialak beti garezur-nerbioek.", "Jatorriak zehazten du nerbioa."]]
      ]
    },
    {
      id: "ganat9-eroapena", nombre: "Bihotzaren eroapen sistema", color: "pink",
      agente: "Nodulu sinusala → nodo arteko traktuak → nodulu AB → His faszikulua → Purkinje sarea",
      logica: "Eroapen sistema [[g:ez da nerbio-sistemaren parte]]: [[a:zuntz muskular espezializatuak]] dira (barneko inerbazioa). [[a:Nodulu sinusala]] (markapausoa, eskuineko aurikulan) → [[a:nodulu aurikobentrikularra]] → [[a:His faszikulua]] (2 adar) → [[a:Purkinje sarea]] (endokardio azpian). Kanpotik nerbio-sistema begetatiboak erregulatzen du.",
      fichas: [
        { id: "ganat9-sinusala", nombre: "Nodulu sinusala", que: "[[a:Markapausoa]].", donde: "[[a:Eskuineko aurikulan]]." },
        { id: "ganat9-ab", nombre: "Nodulu aurikobentrikularra", que: "Kinada aurikuletatik bentrikuluetara pasatzen duen nodulua; bertatik His faszikulua.", donde: "Aurikularen [[a:beheko aldean]]." },
        { id: "ganat9-his", nombre: "His faszikulua", que: "Nodulu AB-tik ateratzen den [[a:faszikulu aurikobentrikularra]], eskuineko eta ezkerreko adarrekin." },
        { id: "ganat9-purkinje", nombre: "Purkinje sarea", que: "His faszikuluaren adarren [[a:adarkadura]] zuntzak.", donde: "[[a:Endokardio azpian]]." }
      ],
      iguales: {},
      datos: [
        ["Zer dira bihotzaren eroapen sistemako noduluak?", "[[a:Zuntz muskular espezializatuak]].", ["Neurona sinpatikoak.", "Gongoil parasinpatikoak.", "Ehun konektibo fibrosoa."]],
        ["Non dago nodulu sinusala?", "[[a:Eskuineko aurikulan]].", ["Ezkerreko aurikulan.", "Bentrikulu arteko trenkadan.", "Ezkerreko bentrikuluan."]]
      ]
    }
  ]
});
