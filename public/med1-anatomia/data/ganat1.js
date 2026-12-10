// Iturria: 1. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027).
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
// Gametogenesia ez da azterketan sartzen: bi datu bakarrik (espermatozoidea haploidea; obulazioan obozito sekundarioa).
window.registerTema({
  id: "ganat1", numero: 1, titulo: "Anatomiako terminoak eta garapenaren lehen astea", fuente: "1. gaia (apunteak)",
  img: n => `media/ganat1-image${n}.jpg`,
  familias: [
    {
      id: "ganat1-planoak", nombre: "Planoak eta ardatzak", color: "blue",
      agente: "Sagitala · koronala · zeharkakoa — luzetarakoa · zeharkakoa · dortsobentrala",
      logica: "Hiru plano: [[a:sagitala]] (ezkerra/eskuina), [[a:koronala edo frontala]] (aurrea/atzea) eta [[a:zeharkakoa]] (goia/behea). Hiru ardatz: [[a:luzetarakoa]] (goitik behera), [[a:zeharkakoa]] (alde batetik bestera) eta [[a:dortsobentrala]] (aurretik atzera).",
      fichas: [
        { id: "ganat1-sagitala", nombre: "Plano sagitala", que: "Plano bertikala: egitura [[a:ezkerreko eta eskuineko]] zatitan banatzen du.", otros: "Haren paraleloak: [[a:plano parasagitalak]]." },
        { id: "ganat1-koronala", nombre: "Plano koronala (frontala)", que: "Plano bertikala: egitura [[a:aurreko eta atzeko]] zatitan banatzen du." },
        { id: "ganat1-zeharkakoa", nombre: "Zeharkako planoa", que: "Plano horizontala: egitura [[a:goiko eta beheko]] zatitan banatzen du." },
        { id: "ganat1-ardatz-luze", nombre: "Luzetarako ardatza", que: "[[a:Goitik behera]] doan ardatza (longitudinala)." },
        { id: "ganat1-ardatz-zeharka", nombre: "Zeharkako ardatza", que: "[[a:Alde batetik bestera]] doan ardatza." },
        { id: "ganat1-ardatz-dortso", nombre: "Ardatz dortsobentrala", que: "[[a:Aurreko aldetik atzera]] doan ardatza." }
      ],
      iguales: {},
      datos: [
        ["Zein planok banatzen du egitura aurreko eta atzeko zatitan?", "[[a:Plano koronalak]] (frontalak).", ["Plano sagitalak.", "Zeharkako planoak.", "Plano parasagitalak."]],
        ["Zer dira plano parasagitalak?", "[[a:Plano sagitalaren paraleloak]].", ["Plano koronalaren paraleloak.", "Zeharkako planoaren paraleloak.", "Ardatz dortsobentralaren paraleloak."]],
        ["Zein ardatz doa aurreko aldetik atzera?", "[[a:Ardatz dortsobentrala]].", ["Luzetarako ardatza.", "Zeharkako ardatza.", "Ardatz longitudinala."]]
      ]
    },
    {
      id: "ganat1-kokapena", nombre: "Kokapen terminoak", color: "teal",
      agente: "Kraneala · kaudala · bentrala · dortsala",
      logica: "Enbrioia edozein posiziotan egon daiteke ([[g:kontuz buruz behera dagoenean]]), baina beti ditu egitura [[a:kranealak]] (burezurretik gertu), [[a:kaudalak]] (behean, isatsean), [[a:bentralak]] (aurrean) eta [[a:dortsalak]] (atzean, bizkarrean).",
      fichas: [
        { id: "ganat1-kraneala", nombre: "Egitura kraneala (zefalikoa)", que: "[[a:Burezurretik gertu]] dagoen egitura." },
        { id: "ganat1-kaudala", nombre: "Egitura kaudala", que: "Gorputzaren [[a:beheko aldean]] (isatsean) dagoen egitura." },
        { id: "ganat1-bentrala", nombre: "Egitura bentrala", que: "Gorputzaren [[a:aurreko aldean]] dagoen egitura." },
        { id: "ganat1-dortsala", nombre: "Egitura dortsala", que: "Gorputzaren [[a:atzeko aldean]] (bizkarraldean) dagoen egitura." }
      ],
      iguales: {},
      datos: [
        ["Enbrioia buruz behera badago, nola deitzen zaio buruaren aldeko egiturari?", "[[a:Kraneala]] (posizioa edozein dela ere).", ["Kaudala.", "Bentrala.", "Dortsala."]]
      ]
    },
    {
      id: "ganat1-garaiak", nombre: "Garapenaren aldiak eta gametoak", color: "violet",
      agente: "Lehen bi asteak → enbrioi aroa (3.–8. astea) → fetu aroa (9. astetik jaiotzara)",
      logica: "Prozesu garrantzitsuenak [[d:lehenengo 6-8 asteetan]] gertatzen dira. Lehen astea [[a:ernalkuntzarekin]] hasten da: bi gameto haploide (n) batu eta [[a:zigotoa]] sortzen da (diploidea, [[n:46 kromosoma]]).",
      fichas: [
        { id: "ganat1-lehen-asteak", nombre: "Lehenengo bi asteak", sinZerDa: true, cuando: "[[d:Ernalkuntzatik]] 2. astearen amaierara.", clave: "Lehen astea [[a:ernalkuntzarekin]] hasten da." },
        { id: "ganat1-enbrioi-aroa", nombre: "Enbrioi aroa", sinZerDa: true, cuando: "[[d:3. astetik 8. astera]]." },
        { id: "ganat1-fetu-aroa", nombre: "Fetu (umeki) aroa", sinZerDa: true, cuando: "[[d:9. astetik jaiotzara]] arte." },
        { id: "ganat1-zigotoa", nombre: "Zigotoa", que: "Espermatozoidea eta obozito sekundarioa (biak [[a:haploideak]]) batzean sortzen den zelula [[a:diploidea]] ([[n:46 kromosoma]]).", donde: "[[a:Tronparen anpuluan]], mintz peluzidoz inguratuta." },
        { id: "ganat1-espermatozoidea", nombre: "Espermatozoidea", que: "Gameto arra: zelula [[a:haploidea]] ([[n:22+X]] edo [[n:22+Y]]).", partes: "Burua (akrosoma eta nukleoa), lepoa, tarteko atala eta buztana." },
        { id: "ganat1-obozito-sek", nombre: "Obozito sekundarioa", que: "Obulazioan obulutegitik ateratzen den zelula: [[g:ez da obulua]], [[a:II. meiosiaren metafasean]] geldituta dagoen obozito sekundarioa baizik.", cuando: "Hilekoaren [[d:14. egunean]] (obulazioa).", clave: "II. meiosia [[g:ernalkuntza gertatzen bada bakarrik]] amaitzen da; orduan bihurtzen da obulu." }
      ],
      iguales: {},
      datos: [
        ["Noiz arte iristen da enbrioi aroa?", "[[d:8. astera]] arte (3. astetik hasita).", ["6. astera arte.", "12. astera arte.", "Jaiotzara arte."]],
        ["Noiz hasten da fetu aroa?", "[[d:9. astean]].", ["3. astean.", "12. astean.", "20. astean."]],
        ["Zer zelula ateratzen da obulutegitik obulazioan?", "[[a:Obozito sekundarioa]], II. zatiketa meiotikoaren metafasean geldituta.", ["Obulu heldua, haploidea eta kromosoma bakunekin.", "Obozito primarioa, I. meiosiaren profasean.", "Obogonioa."]],
        ["Zenbat kromosoma ditu zigotoak?", "[[n:46]] (diploidea).", ["23 (haploidea).", "44.", "92."]]
      ]
    },
    {
      id: "ganat1-ugal", nombre: "Emakumearen ugal aparatua: tronpa", color: "pink",
      agente: "Atal interstiziala → istmoa → anpulua → infundibulua → finbriak",
      logica: "Tronpa umetokiaren goi-alboetatik ateratzen da: [[a:atal interstiziala]] (umetokiaren paretan), [[a:istmoa]] (estuena), [[a:anpulua]] (zabalena, kanpoko bi herenak), [[a:infundibulua]] (inbutua) eta [[a:finbriak]] (obulutegia estaltzen dute obulazioan). Umetokiaren paretak: [[a:endometrioa]], miometrioa eta perimetrioa.",
      fichas: [
        { id: "ganat1-istmoa", nombre: "Tronparen istmoa", que: "Tronparen [[a:erdiko eta atal estuena]].", otros: "Espermatozoideak bertan geratzen dira obulazioa gertatu arte." },
        { id: "ganat1-anpulua", nombre: "Tronparen anpulua", que: "Tronparen [[a:atal zabala]] (kanpoko bi herenak).", clave: "Ernalkuntza [[g:normalean anpuluan]] gertatzen da." },
        { id: "ganat1-infundibulua", nombre: "Infundibulua", que: "Anpuluaren jarraian dagoen [[a:inbutu formako muturra]]; abdomeneko zuloa du." },
        { id: "ganat1-finbriak", nombre: "Finbriak (zintak)", que: "Infundibuluaren ertzeko [[a:mihi itxurako luzapenak]]; obulazioan obulutegia estaltzen dute." }
      ],
      iguales: {},
      datos: [
        ["Non gertatzen da normalean ernalkuntza?", "[[a:Tronparen anpuluan]].", ["Tronparen istmoan.", "Umetokiaren gorputzean.", "Obulutegiaren azaleran."]],
        ["Zein da umetoki-paretako barruko geruza?", "[[a:Endometrioa]].", ["Miometrioa.", "Perimetrioa.", "Mesometrioa."]]
      ]
    },
    {
      id: "ganat1-ernalkuntza", nombre: "Ernalkuntza", color: "amber",
      agente: "Koroa erradiatua → mintz peluzidoa → mintz plasmatikoen fusioa",
      logica: "Hiru fase: [[a:koroa erradiatua zeharkatzea]] (kapazitazioa), [[a:mintz peluzidoa zeharkatzea]] (akrosoma erreakzioa) eta [[a:mintz plasmatikoen fusioa]]. [[a:Erreakzio kortikalak]] mintz peluzidoa iragazgaitza bihurtzen du: espermatozoide bakarra sartzen da. Orduan amaitzen du obozitoak II. meiosia.",
      fichas: [
        { id: "ganat1-kapazitazioa", nombre: "Kapazitazioa (gaitzea)", sinZerDa: true, como: "Espermatozoideak akrosoma inguruko mintzaren [[a:glukoproteina batzuk galtzen]] ditu eta [[a:koroa erradiatuko]] zelulen artetik pasatzen da.", clave: "1. fasea: koroa erradiatua zeharkatzea." },
        { id: "ganat1-akrosoma", nombre: "Akrosoma erreakzioa", sinZerDa: true, como: "Akrosoma apurtu eta [[a:entzima litikoak]] (tripsina, akrosina…) askatzen dira [[a:mintz peluzidoa]] zeharkatzeko.", clave: "2. fasea: mintz peluzidoa zeharkatzea." },
        { id: "ganat1-kortikala", nombre: "Erreakzio kortikala (gune erreakzioa)", sinZerDa: true, como: "Obozitoaren inguruko pikorrak askatzen dira eta [[a:mintz peluzidoa iragazgaitza]] bihurtzen da.", clave: "Horregatik [[g:espermatozoide bakarra]] sartzen da." }
      ],
      iguales: {},
      datos: [
        ["Zerk egiten du mintz peluzidoa iragazgaitz beste espermatozoideentzat?", "[[a:Erreakzio kortikalak]] (gune erreakzioa).", ["Akrosoma erreakzioak.", "Kapazitazioak.", "Koroa erradiatuaren zelulek."]],
        ["Zein da ernalkuntzaren lehen fasea?", "[[a:Koroa erradiatua zeharkatzea]] (kapazitazioa).", ["Mintz peluzidoa zeharkatzea.", "Mintz plasmatikoen fusioa.", "Pronukleoen fusioa."]],
        ["Zenbat espermatozoide iristen dira anpulura, gutxi gorabehera?", "[[n:500-600]] (baginako 200-300 milioietatik %1 inguru pasatzen da).", ["200-300 milioi.", "50.000.", "1-2."]],
        ["Zenbat denbora bizi da espermatozoidea emakumearen ugal aparatuan?", "[[n:4-5 egun]] inguru.", ["Egun bat.", "12 ordu.", "2 aste."]],
        ["Zenbat denbora bizi da obozitoa obulazioaren ondoren?", "[[n:Egun bakarra]].", ["4-5 egun.", "2 aste.", "Hilabete."]]
      ]
    },
    {
      id: "ganat1-segmentazioa", nombre: "Segmentazioa, blastozistoa eta habiratzea", color: "green",
      agente: "Zigotoa → morula (3. eguna) → blastozistoa (4-5. eguna) → habiratzea (6. eguna)",
      logica: "Zigotoa tronpan zehar doan bitartean zatitzen da ([[a:blastomeroak]], gero eta txikiagoak). [[d:3. egunean]] [[a:morula]] (12-16 zelula). [[d:4-5. egunean]] umetokira sartu, [[g:mintz peluzidoa galdu]] eta [[a:blastozistoa]] eratzen da: [[a:trofoblastoa]] (kanpoan) eta [[a:enbrioblastoa]] (barruan). [[d:6. egunean]] endometrioan habiratzen hasten da.",
      fichas: [
        { id: "ganat1-morula", nombre: "Morula", que: "Masusta itxurako [[a:zelula pelotoia]], mintz peluzidoz inguratua.", cuando: "[[d:3. egunean]].", cifras: "[[n:12-16 blastomero]] (3. eguna); [[n:32]] inguru (4. eguna)." },
        { id: "ganat1-blastozistoa", nombre: "Blastozistoa", que: "Barruan barrunbe handi bat ([[a:blastozelea]]) duen egitura; mutur enbrionarioa eta anenbrionarioa ditu.", cuando: "[[d:4.-5. egunean]], umetoki barrunbean.", clave: "Eratzeko, morulak [[g:mintz peluzidoa galtzen]] du." },
        { id: "ganat1-trofoblastoa", nombre: "Trofoblastoa", que: "Blastozistoaren [[a:kanpoko masa zelularra]].", deriva: "[[c:Karena]]." },
        { id: "ganat1-enbrioblastoa", nombre: "Enbrioblastoa", que: "Blastozistoaren [[a:barruko masa zelularra]], mutur batean.", deriva: "[[c:Enbrioiaren ehun guztiak]]." },
        { id: "ganat1-habiratzea", nombre: "Habiratzea", sinZerDa: true, cuando: "Lehen astearen amaieran ([[d:6. egunean]]).", donde: "[[a:Endometrioan]], normalean umetokiaren [[a:atzeko paretan]].", como: "Enbrioblastoaren ondoko [[a:trofoblasto zelulak]] endometrioaren epitelioan sartzen dira." },
        { id: "ganat1-ezohikoa", nombre: "Ezohiko habiratzea", que: "Blastozistoa [[a:umetokitik kanpo]] habiratzea (haurdunaldi ezohikoa).", donde: "[[a:Umetoki-tuban]], [[a:obulutegian]] edo [[a:peritoneo-barrunbean]] (adib. Douglasen zokogunean)." }
      ],
      iguales: {},
      datos: [
        ["Zer sortzen da trofoblastotik?", "[[c:Karena]].", ["Enbrioiaren ehun guztiak.", "Amnios barrunbea.", "Gorringo-zakua."]],
        ["Noiz hasten da blastozistoaren habiratzea?", "[[d:6. egunean]] (lehen astearen amaieran).", ["3. egunean.", "14. egunean.", "2. astearen amaieran."]],
        ["Zer galtzen du morulak blastozistoa eratzeko?", "[[a:Mintz peluzidoa]].", ["Koroa erradiatua.", "Trofoblastoa.", "Blastozelea."]],
        ["Zein egunetan da morula?", "[[d:3. egunean]] (12-16 blastomero).", ["1. egunean.", "6. egunean.", "10. egunean."]],
        ["Non habiratzen da normalean blastozistoa?", "Umetokiaren [[a:atzeko paretako endometrioan]].", ["Tronparen anpuluan.", "Miometrioan.", "Umetokiaren lepoan."]]
      ]
    }
  ]
});
