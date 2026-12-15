// Iturria: 4. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027).
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat4", numero: 4, titulo: "Garapenaren laugarren astea: ernetze-orrien eratorriak", fuente: "4. gaia (apunteak)",
  img: n => `media/ganat4-image${n}.jpg`,
  familias: [
    {
      id: "ganat4-tolespenak", nombre: "Diskoaren tolespenak", color: "blue",
      agente: "Zeharkakoa (somitak) · zefalokaudala (nerbio-sistema) → gorputza eta aurreko pareta",
      logica: "[[d:3. astetik 8. astera]]: [[a:organogenesia]]. Diskoa bi eratara tolesten da aldi berean: [[a:zeharkakoa]] (alboko ertzak aurrerantz; [[g:somiten hazkuntzagatik]]) eta [[a:zefalokaudala]] (burua eta isatsa aurrealdetik hurbildu; [[g:erdiko nerbio-sistemaren luzetarako hazkuntzagatik]]). Ondorioz gorputza, aurreko pareta eta hestea eratzen dira, eta enbrioia amnios barrunbearen barruan geratzen da.",
      fichas: [
        { id: "ganat4-zeharka", nombre: "Zeharkako tolespena", sinZerDa: true, como: "Diskoaren [[a:alboko ertzak]] aurrerantz eta erdialdera doaz eta fusionatzen dira.", clave: "Kausa: [[g:somiten hazkuntza]]. Gorputzaren alboko eta aurreko paretak eratzen dira." },
        { id: "ganat4-zefalokaudala", nombre: "Tolespen zefalokaudala", sinZerDa: true, como: "Diskoaren [[a:alde zefalikoa eta kaudala]] aurrealdetik hurbiltzen dira (C itxura).", clave: "Kausa: [[g:erdiko nerbio-sistemaren luzetarako hazkuntza]]. Hestea eratzen da." }
      ],
      iguales: {},
      datos: [
        ["Zerk eragiten du diskoaren zeharkako tolespena?", "[[g:Somiten hazkuntzak]].", ["Erdiko nerbio-sistemaren luzetarako hazkuntzak.", "Bihotzaren hazkuntzak.", "Amnios likidoaren presioak."]],
        ["Zerk eragiten du tolespen zefalokaudala?", "[[g:Erdiko nerbio-sistemaren luzetarako hazkuntzak]].", ["Somiten hazkuntzak.", "Gibelaren hazkuntzak.", "Bitelo zakuaren txikitzeak."]],
        ["Zein da organogenesi garaia?", "[[d:3. astetik 8. astera]].", ["1. astetik 3. astera.", "9. astetik jaiotzara.", "4. astetik 12. astera."]]
      ]
    },
    {
      id: "ganat4-neurulazioa", nombre: "Ektodermoa: neurulazioa", color: "teal",
      agente: "Plaka neurala → tolesdura neuralak / ildo neurala → hodi neurala; neuroporoak",
      logica: "[[a:Notokordaren eta lamina prekordalaren]] indukzioz ektodermoa loditu eta [[a:plaka neurala]] sortzen da. Tolestu ([[a:tolesdura neuralak]], [[a:ildo neurala]]) eta fusionatzen da ([[g:lepoko eskualdetik hasita]], kraneal eta kaudalera): [[a:hodi neurala]]. Kanpoan geratzen den ektodermoa [[c:epidermisa]] da. [[a:Neuroporoak]]: aurrekoa [[d:25. egunean]] ixten da, atzekoa [[d:28. egunean]].",
      fichas: [
        { id: "ganat4-plaka", nombre: "Plaka neurala", que: "Ektodermoaren [[a:loditasuna]] (zelula neuroektodermikoak); alde zefalikoan zabalagoa.", origen: "[[c:Ektodermoa]], notokordaren eta lamina prekordalaren indukzioz." },
        { id: "ganat4-hodi", nombre: "Hodi neurala", que: "Tolesdura neuralak fusionatzean sortzen den [[a:hodia]].", como: "Fusioa [[g:lepoko eskualdean hasten]] da eta kraneal eta kaudalera hedatzen da.", deriva: "Alde zefalikoan 3 [[c:garun-xixku]] (prosentzefaloa, mesentzefaloa, erronbentzefaloa); kaudalean [[c:ornomuina]]." },
        { id: "ganat4-neuroporo-aur", nombre: "Aurreko neuroporoa (kraneala)", que: "Hodi neuralaren [[a:alde zefalikoko zuloa]], amnios barrunbearekin komunikatzen duena.", cuando: "[[d:25. egunean]] ixten da." },
        { id: "ganat4-neuroporo-atz", nombre: "Atzeko neuroporoa (kaudala)", que: "Hodi neuralaren [[a:alde kaudaleko zuloa]], amnios barrunbearekin komunikatzen duena.", cuando: "[[d:28. egunean]] ixten da." }
      ],
      iguales: {},
      datos: [
        ["Noiz ixten da aurreko neuroporoa?", "[[d:25. egunean]].", ["28. egunean.", "20. egunean.", "35. egunean."]],
        ["Noiz ixten da atzeko neuroporoa?", "[[d:28. egunean]].", ["25. egunean.", "21. egunean.", "5. astearen amaieran."]],
        ["Non hasten da tolesdura neuralen fusioa?", "[[a:Lepoko eskualdean]].", ["Alde zefalikoan.", "Alde kaudalean.", "Aurreko neuroporoan."]],
        ["Zein dira hodi neuralaren hiru garun-xixkuak?", "[[c:Prosentzefaloa, mesentzefaloa eta erronbentzefaloa]].", ["Telentzefaloa, dientzefaloa eta mielentzefaloa.", "Prosentzefaloa, metentzefaloa eta ornomuina.", "Mesentzefaloa, zerebeloa eta bulboa."]],
        ["Zer sortzen da hodi neuraletik askatu ondoren kanpoan geratzen den ektodermotik?", "[[c:Epidermisa]].", ["Dermisa.", "Gandor neurala.", "Meningeak."]]
      ]
    },
    {
      id: "ganat4-gandorra", nombre: "Ektodermoa: gandor neurala eta beste eratorriak", color: "violet",
      agente: "Gandor neurala: plaka neuralaren alboko ertzak → migrazio dortsala eta bentrala",
      logica: "Plaka neuralaren [[a:alboko ertzetako]] zelulek [[a:gandor neurala]] osatzen dute, hodi neuraletik askatu eta migratzen dute. Atzera doazenek epidermisean [[c:melanozitoak, ile-folikuluak eta azazkalak]]; aurrera doazenek [[c:gongoilak]] (errakideoak, sinpatikoak, enterikoak) eta nerbio-sistemarik gabeko egiturak ([[c:buru-hezurrak]], [[c:trenkada tronkokonala]], [[c:guruin adrenalaren muina]]…).",
      fichas: [
        { id: "ganat4-gandor-ns", nombre: "Gandor neurala: nerbio-sistemako eratorriak", sinZerDa: true, deriva: "[[c:Gongoil errakideoak]] (nerbio espinalen atzeko sustraietakoak), [[c:gongoil sinpatikoak]] (aorta aurrekoak eta katekoak), [[c:digestio-aparatuaren gongoil parasinpatikoak]] (enterikoak), [[c:bikote kranialaren gongoilak]], [[c:Schwann zelulak]], [[c:glia zelulak]] eta [[c:meningeak]] (prosentzefaloa)." },
        { id: "ganat4-gandor-beste", nombre: "Gandor neurala: bestelako eratorriak", sinZerDa: true, deriva: "[[c:Buru-hezur eta aurpegiko hezurrak]] eta konjuntiboa, [[c:tiroidearen C zelulak]], [[c:bihotzaren trenkada tronkokonala]], [[c:odontoblastoak]], [[c:buru eta lepoko dermisa]], [[c:giltzurrun gaineko guruinaren muina]], [[c:melanozitoak]] eta aurpegi eta prosentzefaloko hodien muskulu leuna." },
        { id: "ganat4-ekto-beste", nombre: "Ektodermoaren beste eratorriak", sinZerDa: true, deriva: "[[c:Erdiko eta periferiko nerbio-sistema]], usaimen/ikusmen/entzumen [[c:epitelio sentikorrak]], [[c:epidermisa]] (ileak, azazkalak), [[c:hipofisia]], [[c:izerdi-, gantz- eta titi-guruinak]] eta [[c:hortz-esmaltea]]." }
      ],
      iguales: {},
      datos: [
        ["Zein EZ da gandor neuralaren eratorria?", "[[g:Bizkarreko dermisa]] (dermatomatik dator).", ["Tiroidearen C zelulak.", "Giltzurrun gaineko guruinaren muina.", "Bihotzaren trenkada tronkokonala."]],
        ["Nondik datoz giltzurrun gaineko guruinaren muineko zelulak?", "[[c:Gandor neuraletik]].", ["Bitarteko mesodermotik.", "Endodermotik.", "Alboko mesodermoaren errai orritik."]],
        ["Nondik datoz nerbio espinalen gongoil errakideoak (sentsorialak)?", "[[c:Gandor neuraletik]].", ["Hodi neuralaren alarretatik.", "Somitetatik.", "Plaka neuralaren erdigunetik."]],
        ["Nondik datoz epidermiseko melanozitoak?", "[[c:Gandor neuraletik]] (atzerako migrazioa).", ["Ektodermo arruntetik.", "Dermatomatik.", "Alboko mesodermotik."]],
        ["Nondik dator hortz-esmaltea?", "[[c:Ektodermotik]].", ["Gandor neuraletik (odontoblastoak).", "Mesodermo paraxialetik.", "Endodermotik."]]
      ]
    },
    {
      id: "ganat4-paraxiala", nombre: "Mesodermo paraxiala: somitak", color: "amber",
      agente: "Somitomeroak (kraneala) · somitak → esklerotoma · dermatoma · miotoma",
      logica: "[[d:17. egunean]] notokordaren alboetako mesodermoa ugaltzen da: [[a:mesodermo paraxiala]]. Kranealean zatiketa ez-osoa ([[a:somitomeroak]]); garondotik behera [[a:somitak]]. Lehen bikotea [[d:20. egunean]], [[n:3 bikote egunero]], [[d:5. astearen amaierarako]] [[n:42-44 bikote]]. Somiten adinak enbrioiaren adina ematen du.",
      fichas: [
        { id: "ganat4-somitak", nombre: "Somitak", que: "Mesodermo paraxialaren [[a:segmentu osoak]], hodi neuralaren bi aldeetan (bikoteak).", cuando: "Lehena [[d:20. egunean]]; [[d:5. astearen amaierara]] arte.", cifras: "[[n:3 bikote egunero]]; guztira [[n:42-44 bikote]]: 4 okzipital, 8 zerbikal, 12 toraziko, 5 lunbar, 5 sakro, 8-10 kokzigeo.", clave: "Lehen bikote okzipitala eta azken [[n:5-7 kokzigeoak]] desagertzen dira. Somita kopuruak [[g:enbrioiaren adina]] ematen du." },
        { id: "ganat4-somitomeroak", nombre: "Somitomeroak", que: "Mesodermo paraxialaren [[a:alde kranealeko zati ez-osoak]].", deriva: "Alde zefalikoko egiturak." },
        { id: "ganat4-esklerotoma", nombre: "Esklerotoma", que: "Somitaren zelula multzoa, hodi neurala eta notokorda inguratzera migratzen duena.", origen: "Somitaren [[c:erdiko eta aurreko paretak]].", deriva: "[[c:Ornoak]] eta [[c:saihets-hezurrak]]; batzuek alboko mesodermora joan eta [[c:saihets-kartilagoak]]." },
        { id: "ganat4-dermatoma", nombre: "Dermatoma", que: "Somitaren atzeko paretako zelula multzoa, bi ertzen artekoa.", origen: "Somitaren [[c:atzeko pareta]] (ertz dortsomedialaren eta aurre-albokoaren artean).", deriva: "[[c:Bizkarreko dermisa]] eta hipodermisa (epidermisa ez: hori ektodermotik)." },
        { id: "ganat4-miotoma", nombre: "Miotoma", que: "Dermatomaren azpian kokatzen diren zelula muskular aitzindariak.", origen: "Somitaren atzeko paretako [[c:ertzak]] (atze-mediala eta aurre-albokoa).", deriva: "[[c:Bizkarreko muskulu autoktono guztiak]]; gorputz paretako eta gorputz-adarretako muskulu batzuk." }
      ],
      iguales: {},
      datos: [
        ["Noiz agertzen da lehen somita bikotea?", "[[d:20. egunean]] inguru.", ["17. egunean.", "25. egunean.", "15. egunean."]],
        ["Zenbat somita bikote sortzen dira egunero?", "[[n:3]].", ["1.", "5.", "10."]],
        ["Zenbat somita bikote daude 5. astearen amaieran?", "[[n:42-44]].", ["31.", "33.", "50-52."]],
        ["Zenbat somita bikote toraziko daude?", "[[n:12]].", ["8.", "5.", "4."]],
        ["Zer sortzen du esklerotomak?", "[[c:Ornoak eta saihets-hezurrak]].", ["Bizkarreko dermisa.", "Bizkarreko muskuluak.", "Gorputz-adarretako hezurrak."]],
        ["Nondik datoz bizkarreko muskulu autoktonoak?", "[[c:Miotomatik]].", ["Alboko mesodermoaren pareta orritik.", "Esklerotomatik.", "Bitarteko mesodermotik."]],
        ["Zer sortzen du dermatomak?", "[[c:Bizkarreko dermisa]].", ["Bizkarreko epidermisa.", "Gorputzaren aurreko paretako dermisa.", "Ornoak."]]
      ]
    },
    {
      id: "ganat4-bitartekoa-albokoa", nombre: "Bitarteko eta alboko mesodermoa", color: "green",
      agente: "Bitarteko mesodermoa (nefrotomoak, kordoi nefrogenoa) · alboko mesodermoa (pareta orria, errai orria, zeloma)",
      logica: "[[a:Bitarteko mesodermoa]] paraxialaren eta albokoaren artean dago: lepoan eta goiko bizkarrean [[a:nefrotomoak]], behean [[a:kordoi nefrogenoa]] → [[c:sistema urogenitala]]. [[a:Alboko mesodermoan]] [[a:enbrioi barruko zeloma]] agertzen da eta bi orri bereizten ditu: [[a:pareta orria]] (somatikoa) eta [[a:errai orria]] (esplanikoa). Aurreko pareta itxi arte zeloma enbrioi kanpokoarekin komunikatuta dago.",
      fichas: [
        { id: "ganat4-bitartekoa", nombre: "Bitarteko mesodermoa", que: "Mesodermo [[a:paraxialaren eta alboko mesodermoaren artean]] dagoen zelula multzoa.", partes: "[[a:Nefrotomoak]] (lepoan eta goiko bizkarrean, segmentatuta) eta [[a:kordoi nefrogenoa]] (beherago, zatitu gabe).", deriva: "[[c:Nefronak]] eta [[c:gonadak]] (sistema urogenitala)." },
        { id: "ganat4-pareta-orria", nombre: "Alboko mesodermoaren pareta orria (somatikoa)", que: "Alboko mesodermoaren [[a:kanpoko orria]], ektodermoaren azpian.", deriva: "Gorputzaren alboko eta aurreko paretako [[c:dermisa]], [[c:gorputz-adarretako hezurrak]], [[c:esternoia]] eta zelomaren paretak." },
        { id: "ganat4-errai-orria", nombre: "Alboko mesodermoaren errai orria (esplanikoa)", que: "Alboko mesodermoaren orria, [[a:bitelo zakuaren eta endodermoaren]] inguruan.", deriva: "[[c:Digestio-aparatuaren pareta]] (mukosa izan ezik); [[c:hemangioblastoak]] → odol hodiak eta odol zelulak." },
        { id: "ganat4-zeloma", nombre: "Enbrioi barruko zeloma", que: "Alboko mesodermoan agertzen den [[a:barrunbe handia]], pareta eta errai orriak bereizten dituena.", deriva: "[[c:Bi pleura barrunbeak]], [[c:perikardio barrunbea]] eta [[c:peritoneo barrunbea]].", clave: "Aurreko pareta itxi arte [[g:enbrioi kanpoko zelomarekin komunikatuta]]." },
        { id: "ganat4-baskulogenesia", nombre: "Baskulogenesia", que: "Odol hodien eta odol zelulen sorrera [[a:hemangioblastoetatik]] (odol-uharteak).", origen: "Batez ere [[c:errai mesodermoko]] zelulak.", clave: "Kanpoko hemangioblastoak → [[c:zelula endotelialak]]; erdikoak → [[c:odol zelulak]]." }
      ],
      iguales: {},
      datos: [
        ["Zer sortzen da bitarteko mesodermotik?", "[[c:Nefronak eta gonadak]] (sistema urogenitala).", ["Ornoak.", "Gorputz-adarretako hezurrak.", "Digestio-aparatuaren pareta."]],
        ["Nondik dator esternoia?", "[[c:Alboko mesodermoaren pareta orritik]].", ["Esklerotomatik.", "Gandor neuraletik.", "Errai orritik."]],
        ["Nondik datoz gorputz-adarretako hezurrak?", "[[c:Alboko mesodermoaren pareta orritik]].", ["Esklerotomatik.", "Somitomeroetatik.", "Bitarteko mesodermotik."]],
        ["Zer sortzen da enbrioi barruko zelomatik?", "[[c:Pleura, perikardio eta peritoneo barrunbeak]].", ["Amnios barrunbea.", "Korion barrunbea.", "Hodi neuralaren barrunbea."]],
        ["Zein da bitarteko mesodermoaren zati segmentatua?", "[[a:Nefrotomoak]] (lepoan eta goiko bizkarrean).", ["Kordoi nefrogenoa.", "Somitomeroak.", "Dermatomiotoma."]]
      ]
    },
    {
      id: "ganat4-endodermoa", nombre: "Endodermoa: hestea eta eratorriak", color: "pink",
      agente: "Aurreko hestea · erdiko hestea (hodi bitelinoa) · atzeko hestea (kloaka)",
      logica: "Tolespenekin endodermoa eta bitelo zakua barneratu eta [[a:hestea]] osatzen dute, [[a:mintz orofaringeotik kloaka mintzeraino]]: aurrekoa, erdikoa eta atzekoa. [[a:Erdiko hestea]] kanpoko bitelo zakuarekin komunikatuta dago [[a:hodi bitelinoaren]] (onfalomesenterikoa) bidez. Alantoidearen hurbileko atala [[a:kloakan]] sartzen da. [[g:Kontuz]]: «endodermikoa» = [[g:mukosa]]; gainerako geruzak errai orritik.",
      fichas: [
        { id: "ganat4-aurreko-hestea", nombre: "Aurreko hestea", que: "Hestearen alde zefalikoa, [[a:mintz orofaringeoan]] hasten dena.", deriva: "[[c:Arnas aparatua]] (arnas hastapena), [[c:faringe hestea]] (hodi tiroglosoa → tiroidea; faringe poltsak), [[c:gibela]] eta [[c:area]] (atzeko eta aurreko hastapenak)." },
        { id: "ganat4-erdiko-hestea", nombre: "Erdiko hestea", que: "Hestearen erdiko zatia, [[g:ez guztiz barneratua]].", clave: "Bitelo zakuarekin komunikatuta [[a:hodi bitelinoaren]] (onfalomesenterikoaren) bidez." },
        { id: "ganat4-atzeko-hestea", nombre: "Atzeko hestea (kloaka)", que: "Hestearen alde kaudala, [[a:kloaka mintzean]] amaitzen dena.", deriva: "Hesteko zati batzuk, eta [[c:alantoidetik]]: [[c:gernu maskuria]] eta [[c:uretraren epitelioa]]." },
        { id: "ganat4-estomodeoa", nombre: "Estomodeoa", que: "Aurpegiko [[a:ektodermoaren sakongunea]]: hasierako aho barrunbea.", origen: "[[c:Ektodermoa]] (azaleko inbaginazioa).", donde: "Mintz orofaringeoaren aurrean (faringe heste endodermikoaren eta haren artean dago mintza)." },
        { id: "ganat4-proktodeoa", nombre: "Proktodeoa", que: "Uzki hodiaren [[a:bukaerako zatia]] sortzen duen sakongunea.", origen: "[[c:Ektodermoa]] (azaleko inbaginazioa).", donde: "Kloaka mintzaren kanpoan; uzki hodiaren urrutiko atala." },
        { id: "ganat4-alantoidea", nombre: "Alantoidea", que: "Bitelo zakuaren atzeko paretako dibertikulua (16. eguna).", deriva: "Hurbileko atala barneratu → [[c:kloaka]] → [[c:gernu maskuria eta uretra]]. Urrutiko atala zilbor-hestean geratzen da." }
      ],
      iguales: {},
      datos: [
        ["Nola komunikatzen da erdiko hestea bitelo zakuarekin?", "[[a:Hodi bitelinoaren]] (onfalomesenterikoaren) bidez.", ["Alantoidearen bidez.", "Hodi neuroenterikoaren bidez.", "Kloakaren bidez."]],
        ["Urdailaren paretako zein geruza da endodermikoa?", "[[g:Mukosa]] (endodermoa); gainerakoak errai orritik.", ["Pareta osoa.", "Muskulu geruza.", "Serosa."]],
        ["Nondik dator area (pankreasa)?", "[[c:Aurreko hestetik]] (atzeko eta aurreko hastapenak fusionatuta).", ["Erdiko hestetik.", "Atzeko hestetik.", "Alboko mesodermotik."]],
        ["Nondik dator tiroide guruina?", "[[c:Hodi tiroglosotik]] (faringe hestea).", ["Laugarren faringe poltsatik.", "Gandor neuraletik.", "Estomodeotik."]],
        ["Zein da estomodeoaren jatorria?", "[[c:Ektodermoa]].", ["Endodermoa.", "Mesodermoa.", "Gandor neurala."]],
        ["Zer sortzen da alantoidearen hurbileko atal barneratutik?", "[[c:Gernu maskuria eta uretra]] (kloakaren bidez).", ["Zilbor-arteriak.", "Giltzurrunak.", "Ondestea."]]
      ]
    }
  ]
});
