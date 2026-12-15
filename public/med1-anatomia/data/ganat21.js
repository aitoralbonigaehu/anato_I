// Iturria: 21. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027).
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat21", numero: 21, titulo: "Belarria", fuente: "21. gaia (apunteak)",
  img: n => `media/ganat21-image${n}.jpg`,
  familias: [
    {
      id: "ganat21-xixkua", nombre: "Entzumen xixkua eta barneko belarriaren hasiera", color: "blue",
      agente: "22. eguna entzumen plakoda → hobitxoa → xixkua · 28. eguna endolinfa luzakina · utrikulu atala (dortsala) + sakulu atala (bentrala) · mintzezko vs hezurrezko labirintoa",
      logica: "Belarriak [[n:3]] atal ditu: kanpokoa, tartekoa (tinpano kutxa, hezurtxoak) eta barnekoa ([[a:loki hezurraren harkaitzean]]). [[d:22. egunean]] ektodermoan [[a:entzumen plakoda]]; inbaginatu → [[a:entzumen hobitxoa]] → askatu → [[a:entzumen xixkua]]. [[d:28. egunean]] [[a:endolinfa luzakina]] (mutur kranealean): [[c:endolinfa hodia]] eta [[c:endolinfa zakua]]. Xixkuan [[a:utrikulu atala]] (dortsala) eta [[a:sakulu atala]] (bentrala); [[d:30.-31. egunean]] utrikulua eta sakulua, [[a:hodi utrikulusakularrez]] lotuta. [[a:Mintzezko labirintoan]] [[a:endolinfa]]; hezurrezkoaren eta mintzezkoaren artean [[a:perilinfa]].",
      fichas: [
        { id: "ganat21-plakoda", nombre: "Entzumen plakoda", que: "Azaleko [[a:ektodermoaren]] lodigunea.", cuando: "[[d:22. egunean]] (4. astearen hasiera).", deriva: "Inbaginatu → [[a:hobitxoa]] → askatu → [[c:entzumen xixkua]]." },
        { id: "ganat21-endolinfa-luzakina", nombre: "Endolinfa luzakina", que: "Entzumen xixkuaren [[a:mutur kranealeko]] luzapena.", cuando: "[[d:28. egunean]].", deriva: "[[c:Endolinfa hodia]] eta muturrean [[c:endolinfa zakua]]." },
        { id: "ganat21-utrikulua", nombre: "Utrikulua", que: "Goiko zakua.", origen: "[[c:Utrikulu atala]] (xixkuaren alde [[a:dortsala]]).", deriva: "[[c:Hodi erdizirkularrak]].", cuando: "[[d:30.-31. egunean]]." },
        { id: "ganat21-sakulua", nombre: "Sakulua", que: "Beheko zakua.", origen: "[[c:Sakulu atala]] (xixkuaren alde [[a:bentrala]]).", deriva: "[[c:Koklea-hodia]].", cuando: "[[d:30.-31. egunean]]." },
        { id: "ganat21-endolinfa", nombre: "Endolinfa", que: "[[a:Mintzezko labirintoaren]] barneko likidoa; haren mugimenduak zelulen zilioak mugitzen ditu.", clave: "Koklean ekoiztu (bestibuluan ere, teoria baten arabera); [[a:endolinfa zakuan]] berxurgatu." },
        { id: "ganat21-perilinfa", nombre: "Perilinfa", que: "[[a:Hezurrezko eta mintzezko labirintoen]] arteko likidoa.", donde: "Bestibulu eta tinpano arrapaletan." }
      ],
      iguales: {},
      datos: [
        ["Noiz agertzen da entzumen plakoda?", "[[d:22. egunean]] (4. astearen hasiera).", ["28. egunean.", "6. astean.", "8. hilabetean."]],
        ["Zein da entzumen xixkuaren eraketaren ordena?", "[[a:Plakoda]] → hobitxoa → xixkua.", ["Hobitxoa → plakoda → xixkua.", "Xixkua → hobitxoa → plakoda.", "Plakoda → xixkua → hobitxoa."]],
        ["Noiz agertzen da endolinfa luzakina?", "[[d:28. egunean]].", ["22. egunean.", "30.-31. egunean.", "6. astean."]],
        ["Zer sortzen da endolinfa luzakinetik?", "[[c:Endolinfa hodia]] eta [[c:endolinfa zakua]].", ["Utrikulua eta sakulua.", "Koklea-hodia.", "Hodi erdizirkularrak."]],
        ["Xixkuaren zein aldetan dago utrikulu atala?", "Alde [[a:dortsalean]].", ["Alde bentralean.", "Mutur kranealean.", "Alde medialean."]],
        ["Zer lotzen ditu hodi utrikulusakularrak?", "[[a:Utrikulua]] eta [[a:sakulua]].", ["Koklea eta sakulua.", "Utrikulua eta hodi erdizirkularrak.", "Endolinfa hodia eta zakua."]],
        ["Zer likido dago mintzezko labirintoaren barruan?", "[[a:Endolinfa]].", ["Perilinfa.", "Likido zefalorrakideoa.", "Linfa."]],
        ["Non berxurgatzen da endolinfa?", "[[a:Endolinfa zakuan]].", ["Koklean.", "Tinpano kutxan.", "Anpuluetan."]]
      ]
    },
    {
      id: "ganat21-koklea", nombre: "Koklea eta entzumena", color: "teal",
      agente: "6. astea sakulutik · 8. astea 2,5 bira · 10. astea kartilagoa bakuolizatu → bestibulu + tinpano arrapalak · modioloa · bestibulu mintza eta oinaldeko mintza · Corti",
      logica: "[[d:6. astean]] [[a:sakuluaren]] beheko muturretik [[c:koklea-hodia]]; kiribildu eta [[d:8. asterako]] [[n:2,5 bira]] (barraskiloa). Inguruko mesenkima kartilago → hezur ([[a:hezurrezko labirintoa]]); [[d:10. astean]] kartilagoa bakuolizatu: [[a:bestibulu arrapala]] (goian) eta [[a:tinpano arrapala]] (behean), [[a:perilinfaz]]. Erdian [[a:modioloa]] (nerbioak bertatik). Koklea-hodian ([[a:endolinfa]]) bi mintz: [[a:bestibulu mintza]] (sabaia) eta [[a:oinaldeko mintza]] (zorua, [[a:Corti erraia]]). [[g:Mintzezkoak direlako]] mugitzen dira: tinpanoa → hezurtxoak → leiho obala → perilinfa → mintzak → endolinfa → zilioak.",
      fichas: [
        { id: "ganat21-koklea-hodia", nombre: "Koklea-hodia", que: "Entzumenaren atala; barnean [[a:endolinfa]].", origen: "[[c:Sakuluaren beheko muturra]].", cuando: "[[d:6. astean]] hasi; [[d:8. asterako]] [[n:2,5 bira]].", partes: "Hiruki forma: sabaia [[a:bestibulu mintza]], zorua [[a:oinaldeko mintza]]." },
        { id: "ganat21-arrapalak", nombre: "Bestibulu eta tinpano arrapalak", que: "Koklea-hodiaren [[a:goian]] (bestibulukoa) eta [[a:behean]] (tinpanokoa) dauden hodiak; [[a:perilinfaz]] beteak.", origen: "Inguruko kartilagoa [[c:bakuolizatzean]].", cuando: "[[d:10. astean]]." },
        { id: "ganat21-modioloa", nombre: "Modioloa (kolumela)", que: "Koklearen erdiko [[a:hezurrezko ardatza]].", clave: "Barnetik [[a:nerbioak]] pasatzen dira Corti erraiera." },
        { id: "ganat21-bestibulu-mintza", nombre: "Bestibulu mintza", que: "Koklea-hodiaren [[a:sabaia]].", donde: "[[a:Bestibulu arrapalaren eta koklea-hodiaren]] artean." },
        { id: "ganat21-oinaldeko-mintza", nombre: "Oinaldeko mintza", que: "Koklea-hodiaren [[a:zorua]].", donde: "[[a:Koklea-hodiaren eta tinpano arrapalaren]] artean.", clave: "Bertan [[a:Corti erraia]]." },
        { id: "ganat21-corti", nombre: "Corti erraia", que: "Benetako [[a:entzumen erraia]]: zelula ziliatuak.", donde: "[[a:Oinaldeko mintzean]].", como: "Endolinfa mugitu → zilioak → gongoil kiribileko neuronak." }
      ],
      iguales: {},
      datos: [
        ["Nondik sortzen da koklea-hodia?", "[[c:Sakuluaren]] beheko muturretik.", ["Utrikulutik.", "Endolinfa luzakinetik.", "1. faringe poltsatik."]],
        ["Noiz hasten da koklea-hodia sortzen?", "[[d:6. astean]].", ["22. egunean.", "10. astean.", "8. hilabetean."]],
        ["Zenbat bira ditu kokleak 8. asterako?", "[[n:2,5 bira]].", ["1 bira.", "4 bira.", "1,5 bira."]],
        ["Noiz bakuolizatzen da koklearen inguruko kartilagoa, arrapalak sortuz?", "[[d:10. astean]].", ["6. astean.", "8. astean.", "8. hilabetean."]],
        ["Zer likido dago bestibulu eta tinpano arrapaletan?", "[[a:Perilinfa]].", ["Endolinfa.", "Likido zefalorrakideoa.", "Odola."]],
        ["Non dago Corti erraia?", "[[a:Oinaldeko mintzean]].", ["Bestibulu mintzean.", "Modioloan.", "Utrikuluan."]],
        ["Zein da koklea-hodiaren sabaia?", "[[a:Bestibulu mintza]].", ["Oinaldeko mintza.", "Modioloa.", "Tinpano mintza."]],
        ["Zergatik da garrantzitsua koklearen sabaia eta zorua mintzezkoak izatea?", "[[g:Mugitu]] egiten direlako eta endolinfa mugiarazten dutelako; hezurrezkoak balira ez genuke entzungo.", ["Endolinfa ekoizten dutelako.", "Perilinfa xurgatzen dutelako.", "Hezurtxoak bertan txertatzen direlako."]],
        ["Zer pasatzen da modioloaren barnetik?", "[[a:Nerbioak]] (gongoileko neuronen axoiak), Corti erraiera.", ["Endolinfa hodia.", "Hodi erdizirkularrak.", "Tronpa faringotinpanikoa."]]
      ]
    },
    {
      id: "ganat21-oreka", nombre: "Hodi erdizirkularrak eta oreka", color: "violet",
      agente: "6. astea utrikulutik ebaginazio lauak · 3 hodi, 90º · anpuluak (biraketa) · makulak (tolespena/hedapena, otolitoak)",
      logica: "[[d:6. astean]] [[a:utrikulutik]] ebaginazio [[a:lauak]]; hormak erdian fusionatu eta endekatzen dira, muturretan hodiak geratuz: [[n:3]] [[c:hodi erdizirkular]] (aurrekoa/goikoa, atzekoa, albokoa), elkarren artean [[n:90º]]. Aurrekoak eta atzekoak [[a:hodi komun]] bat dute. Hodi bakoitzaren mutur batean [[a:anpulua]]: zilioak [[a:kupulan]] → buruaren [[a:biraketa]]. Utrikuluan eta sakuluan [[a:makulak]] (orbanak): zilioak [[a:otolito mintzan]], gainean [[a:otolitoak]] (karbonato kaltzikoa) → buruaren [[a:tolespena eta hedapena]]. Otolito desegokiak → [[g:bertigoa]].",
      fichas: [
        { id: "ganat21-hodi-erdizirkularrak", nombre: "Hodi erdizirkularrak", origen: "[[c:Utrikuluko]] ebaginazio lauak ([[d:6. astean]]); hormak erdian fusionatu eta endekatu.", partes: "[[n:3]]: aurrekoa/goikoa, atzekoa eta albokoa; elkarren artean [[n:90º]].", clave: "Aurrekoak eta atzekoak [[a:hodi komun]] bat." },
        { id: "ganat21-anpuluak", nombre: "Anpuluak", que: "Hodi erdizirkular bakoitzaren [[a:mutur bateko]] zabalgunea.", partes: "Zelula ziliatuak, zilioak [[a:kupulan]] (gai gelatinosoa).", clave: "Buruaren [[a:biraketa]] (errotazioa) detektatzen dute." },
        { id: "ganat21-makulak", nombre: "Makulak (orbanak)", donde: "[[a:Utrikuluan]] eta [[a:sakuluan]].", partes: "Zelula ziliatuak; zilioak [[a:otolito mintzan]], gainean [[a:otolitoak]].", clave: "Buruaren [[a:tolespena eta hedapena]] detektatzen dute (grabitatea)." },
        { id: "ganat21-otolitoak", nombre: "Otolitoak", que: "[[a:Karbonato kaltzikozko]] harri txikiak, otolito mintzaren gainean.", fallo: "Kokapen desegokiak → informazio nahasia → [[g:bertigoa]]." }
      ],
      iguales: {},
      datos: [
        ["Nondik sortzen dira hodi erdizirkularrak?", "[[c:Utrikulutik]].", ["Sakulutik.", "Kokleatik.", "Endolinfa luzakinetik."]],
        ["Zenbat hodi erdizirkular daude eta zer angelu osatzen dute?", "[[n:3]], elkarren artean [[n:90º]].", ["2, 180º.", "3, 45º.", "4, 90º."]],
        ["Zein bi hodi erdizirkularrek dute hodi komun bat?", "[[a:Aurrekoak]] eta [[a:atzekoak]].", ["Aurrekoak eta albokoak.", "Atzekoak eta albokoak.", "Hirurek."]],
        ["Buruaren zein mugimendu detektatzen dute anpuluek?", "[[a:Biraketa]] (errotazioa).", ["Tolespena eta hedapena.", "Soinua.", "Presio aldaketak."]],
        ["Buruaren zein mugimendu detektatzen dute makulek?", "[[a:Tolespena eta hedapena]].", ["Biraketa.", "Soinuaren maiztasuna.", "Bibrazioa."]],
        ["Non daude makulak?", "[[a:Utrikuluan]] eta [[a:sakuluan]].", ["Hodi erdizirkularretan.", "Koklean.", "Tinpano kutxan."]],
        ["Zerez osatuta daude otolitoak?", "[[a:Karbonato kaltzikoz]].", ["Gai gelatinosoz.", "Kartilagoz.", "Endolinfaz."]],
        ["Zein gai gelatinosotan sartuta daude anpuluetako zilioak?", "[[a:Kupulan]].", ["Otolito mintzan.", "Oinaldeko mintzean.", "Bestibulu mintzean."]],
        ["Zerk eragin dezake bertigoa?", "[[g:Otolitoen kokapen desegokiak]].", ["Endolinfa zakuaren handitzeak.", "Modioloaren hezurtzeak.", "Tronpa horizontal egoteak."]]
      ]
    },
    {
      id: "ganat21-gongoila", nombre: "Gongoil estatoakustikoa eta VIII. bikotea", color: "amber",
      agente: "Gandor neurala + xixkuko zelula ektodermikoak · oreka (bestibularra) + entzumena (koklearra) → VIII sentsitiboa",
      logica: "[[a:Gongoil estatoakustikoa]] entzumen xixkuaren [[a:alde medialean]] garatzen da, bi zelula motaz: [[c:gandor neuralekoak]] eta xixkutik bereizitako [[c:zelula ektodermikoak]]. Bi atal: [[a:estato]] (oreka) eta [[a:akustiko]] (entzumena; gongoil kiribila). Kokleatik [[a:nerbio koklearra]]; oreka egituretatik [[a:nerbio bestibularra]]; batuta [[c:VIII. bikotea]] (bestibulu-koklearra), [[a:sentsitiboa]].",
      fichas: [
        { id: "ganat21-gongoil-estato", nombre: "Gongoil estatoakustikoa", donde: "Entzumen xixkuaren [[a:alde medialean]].", origen: "[[c:Gandor neurala]] + xixkutik bereizitako [[c:zelula ektodermikoak]].", partes: "Oreka atala eta entzumen atala ([[a:gongoil kiribila]])." },
        { id: "ganat21-viii", nombre: "Nerbio bestibulu-koklearra (VIII)", que: "Bikote kraneal [[a:sentsitiboa]].", partes: "[[a:Osagai koklearra]] (entzumena, kokleatik) + [[a:osagai bestibularra]] (oreka: hodi erdizirkularrak, utrikulua, sakulua).", clave: "Gongoileko neuronen luzapen [[a:zentripetoek]] osatzen dute." }
      ],
      iguales: {},
      datos: [
        ["Zein zelulek osatzen dute gongoil estatoakustikoa?", "[[c:Gandor neuraleko]] zelulek eta xixkuko [[c:zelula ektodermikoek]].", ["Mesodermo paraxialeko zelulek bakarrik.", "Endodermoko zelulek.", "1. faringe poltsako zelulek."]],
        ["Non garatzen da gongoil estatoakustikoa?", "Entzumen xixkuaren [[a:alde medialean]].", ["Alde lateralean.", "Tinpano kutxan.", "Endolinfa zakuan."]],
        ["Zein informazio darama osagai bestibularrak?", "[[a:Oreka]].", ["Entzumena.", "Dastamena.", "Ikusmena."]],
        ["Nolakoa da VIII. bikote kraneala?", "[[a:Sentsitiboa]].", ["Motorra.", "Mistoa.", "Parasinpatikoa."]]
      ]
    },
    {
      id: "ganat21-tartekoa", nombre: "Tarteko eta kanpoko belarria", color: "rose",
      agente: "Hezurtxoak: 1. arkua (mailua, ingudea) + 2.a (ointokia) · tinpano kutxa 1. poltsatik (8. hilabetea) · tronpa · kanpoko entzumen hodia 1. arrailduratik (meato tapoia) · pabiloia 6 goragune",
      logica: "[[a:Hezurtxoak]] gandor neuraleko mesenkimatik: [[c:mailua eta ingudea]] [[a:1. arkutik]], [[c:ointokia]] [[a:2.etik]]. [[a:1. faringe poltsa]] luzatu eta muturra zabaldu → [[c:tinpano kutxa]]; [[d:8. hilabetean]] hezurtxoen inguruko mesenkima hil eta kutxa eratzen da. Poltsatik [[c:tronpa faringotinpanikoa]] ere. [[a:1. arrailduratik]] [[c:kanpoko entzumen hodia]]: [[a:meato tapoia]], gero [[a:apoptosiz]] irekia. [[a:Tinpano mintzak]] [[n:3]] jatorri. [[a:Pabiloia]] [[c:1. eta 2. arkuetako]] [[n:6]] goraguneetatik (ektodermoa).",
      fichas: [
        { id: "ganat21-hezurtxoak", nombre: "Hezurtxoak", partes: "[[a:Mailua]], [[a:ingudea]], [[a:ointokia]] (katea).", origen: "Mailua eta ingudea [[c:1. arkutik]]; ointokia [[c:2. arkutik]].", como: "Tinpanoa → mailua → ingudea → ointokia → [[a:leiho obaleko mintza]] → perilinfa." },
        { id: "ganat21-tinpano-kutxa", nombre: "Tinpano kutxa", origen: "[[c:1. faringe poltsaren]] muturreko zabalgunea.", cuando: "[[d:8. hilabetean]] hezurtxoen inguruko mesenkima hil eta kutxa eratzen da." },
        { id: "ganat21-tronpa", nombre: "Tronpa faringotinpanikoa", que: "[[a:Tinpano kutxa eta faringea]] lotzen dituen hodia.", origen: "[[c:1. faringe poltsa]].", fallo: "Jaioberrietan [[g:horizontala]] (helduan laprana): infekzioak errazago → otitisak umeetan." },
        { id: "ganat21-entzumen-hodia", nombre: "Kanpoko entzumen hodia", origen: "[[c:1. faringe arraildura]].", como: "Hasieran [[a:meato tapoia]]; zelulak [[a:apoptosiz]] hil eta hodia irekitzen da.", clave: "Barnetik [[a:tinpano mintzean]] amaitzen da." },
        { id: "ganat21-pabiloia", nombre: "Belarriaren pabiloia", origen: "[[c:1. eta 2. arkuetako]] [[n:6]] goragune (ektodermoa), tolestuta." }
      ],
      iguales: {},
      datos: [
        ["Zein arkutatik sortzen dira mailua eta ingudea?", "[[c:1. arkutik]].", ["2. arkutik.", "3. arkutik.", "1. faringe poltsatik."]],
        ["Zein arkutatik sortzen da ointokia?", "[[c:2. arkutik]].", ["1. arkutik.", "3. arkutik.", "4. arkutik."]],
        ["Nondik sortzen da tinpano kutxa?", "[[c:1. faringe poltsatik]].", ["1. faringe arrailduratik.", "Entzumen xixkutik.", "2. faringe poltsatik."]],
        ["Noiz eratzen da tinpano kutxa behin betiko (mesenkima hilda)?", "[[d:8. hilabetean]].", ["6. astean.", "10. astean.", "Jaio ondoren."]],
        ["Zer da meato tapoia?", "Kanpoko entzumen hodia hasieran [[a:ixten]] duen tapoia, gero apoptosiz desagertzen dena.", ["Tinpano mintzaren erdiko geruza.", "Tronparen mukosa itsatsia.", "Endolinfa zakuaren hondarra."]],
        ["Zergatik dira otitisak ohikoagoak umeetan?", "Tronpa faringotinpanikoa [[g:horizontala]] delako.", ["Tinpano mintza lodiagoa delako.", "Ez dutelako tronparik.", "Hezurtxoak oraindik ez daudelako eratuta."]],
        ["Nondik sortzen da belarriaren pabiloia?", "[[c:1. eta 2. arkuetako 6 goraguneetatik]].", ["1. faringe arrailduratik.", "3. arkutik.", "Entzumen plakodatik."]],
        ["Zein hezurtxok mugitzen du leiho obaleko mintza?", "[[a:Ointokiak]].", ["Mailuak.", "Ingudeak.", "Tinpano mintzak zuzenean."]]
      ]
    }
  ]
});
