// Iturria: 22. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027).
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat22", numero: 22, titulo: "Begia", fuente: "22. gaia (apunteak)",
  img: n => `media/ganat22-image${n}.jpg`,
  familias: [
    {
      id: "ganat22-kopa", nombre: "Ikusmen kopa eta kristalinoa", color: "blue",
      agente: "22. eguna ikusmen ildoak (prosentzefaloa) → xixkuak → kopak · kristalinoaren plakoda (ektodermoa) → xixkua (5. astea) · ildo koroidea eta arteria hialoidea (7. astean itxi)",
      logica: "Begia [[d:22. egunean]] hasten da: [[c:prosentzefalotik]] (neuroektodermoa) [[a:ikusmen ildoak]] → [[a:ikusmen xixkuak]] → [[a:ikusmen kopak]] (bi geruza); dientzefaloarekiko lotura: [[a:ikusmen pedikulua]]. Aurrean, azaleko ektodermoan [[a:kristalinoaren plakoda]] ([[g:ez da \"begi plakoda\"]]); barneratu eta [[d:5. astean]] askatu → [[c:kristalino xixkua]]. Atzeko hormako zelulak aurrera → [[a:kristalino zuntzak]]; [[d:7. astean]] trinkoa. Zuntz [[a:sekundarioak]] bizitza osoan; opako → [[g:kataratak]]. Kopak behean [[a:ildo koroidea]], [[a:arteria hialoidea]] daramana; [[d:7. astean]] ixten da.",
      fichas: [
        { id: "ganat22-ikusmen-kopa", nombre: "Ikusmen kopa", origen: "[[c:Prosentzefaloa]] (dientzefaloko neuroektodermoa): ildoa → xixkua → kopa.", cuando: "[[d:22. egunean]] hasi.", partes: "[[a:Barneko eta kanpoko geruzak]], tartean erretinaren barrunbea; oina: [[a:ikusmen pedikulua]]." },
        { id: "ganat22-plakoda", nombre: "Kristalinoaren plakoda", que: "Ikusmen xixkuaren parean [[a:azaleko ektodermoaren]] lodigunea.", deriva: "[[c:Kristalino xixkua]] ([[d:5. astean]] askatua).", fallo: "[[g:Ez da begi plakoda]] deitzen." },
        { id: "ganat22-kristalinoa", nombre: "Kristalinoa", que: "Begiaren [[a:lentea]].", origen: "[[c:Azaleko ektodermoa]] (kristalinoaren plakoda).", como: "Atzeko hormako zelulak aurrera → [[a:zuntz primarioak]]; [[d:7. astean]] egitura trinkoa.", clave: "Zuntz [[a:sekundarioak]] bizitza osoan (batez ere erdian)." },
        { id: "ganat22-kataratak", nombre: "Kataratak", que: "Kristalinoak [[a:gardentasuna galtzea]] (lauso ikusi).", como: "Zuntz [[a:sekundarioak]] gaizki garatu edo opako bihurtu.", clave: "Batez ere nagusietan; kirurgiaz erraz konpontzen." },
        { id: "ganat22-ildo-koroidea", nombre: "Ildo koroidea", que: "Kopa eta pedikuluaren [[a:beheko]] irekidura.", clave: "Bertatik [[a:arteria hialoidea]] (kristalinoa eta erretina odoleztatzeko).", cuando: "[[d:7. astean]] ixten da." },
        { id: "ganat22-hialoidea", nombre: "Arteria hialoidea", que: "Ildo koroidetik sartu eta begia zeharkatzen duen arteria.", fallo: "[[g:Desagertzen]] da; aztarna: humore beirakaran [[c:hodi hialoidea]]." }
      ],
      iguales: {},
      datos: [
        ["Noiz hasten da begia garatzen?", "[[d:22. egunean]].", ["5. astean.", "7. astean.", "3. hilabetean."]],
        ["Nondik sortzen dira ikusmen ildoak?", "[[c:Prosentzefalotik]] (neuroektodermoa).", ["Azaleko ektodermotik.", "Mesentzefalotik.", "Gandor neuraletik."]],
        ["Nondik sortzen da kristalinoa?", "[[c:Azaleko ektodermotik]] (kristalinoaren plakoda).", ["Neuroektodermotik.", "Gandor neuraletik.", "Mesodermo paraxialetik."]],
        ["Noiz askatzen da kristalino xixkua ektodermotik?", "[[d:5. astean]].", ["22. egunean.", "7. astean.", "9. astean."]],
        ["Noiz bihurtzen da kristalinoa egitura trinkoa?", "[[d:7. astean]] (atzeko zuntzak aurreko hormara iristean).", ["5. astean.", "3. hilabetean.", "Jaio ondoren."]],
        ["Zer dira kataratak?", "Kristalinoak [[a:gardentasuna galtzea]] (zuntz sekundario opakoak).", ["Begi barneko presioaren igoera.", "Erretina koroidetik askatzea.", "Kono familia bat galtzea."]],
        ["Zer arteria pasatzen da ildo koroidetik?", "[[a:Arteria hialoidea]].", ["Erretinaren erdiko arteria.", "Arteria oftalmikoa.", "Karotida barnekoa."]],
        ["Noiz ixten da ildo koroidea?", "[[d:7. astean]].", ["5. astean.", "10. astean.", "26. astean."]],
        ["Zer geratzen da arteria hialoidearen aztarna gisa?", "[[c:Hodi hialoidea]], humore beirakaran.", ["Erretinaren erdiko arteria.", "Ildo koroidea.", "Ikusmen pedikulua."]]
      ]
    },
    {
      id: "ganat22-erretina", nombre: "Erretina", color: "teal",
      agente: "Kopa: kanpoko geruza → pigmentu epitelioa · barnekoa → neuroblastoak (5. astea) · 9. astean fusionatu · fotohartzaileak 6. hil. · ganglionarrak → II",
      logica: "[[a:Erretina]] osorik [[c:dientzefaloko neuroektodermotik]]. Kopa: [[a:kanpoko geruza]] → [[c:pigmentu epitelioa]]; [[a:barneko geruza]] → [[d:5. astean]] [[a:neuroblastoak]]. [[d:9. astean]] bi geruzak fusionatu, barrunbea desagertu. [[a:Kanpoko neuroblasto geruzatik]] [[c:fotohartzaileak]] ([[d:6. hilabetean]]): [[a:bastoiak]] (zuri-beltza, gaua) eta [[a:konoak]] (koloreak, egunez; urdina, gorria, berdea). [[a:Barneko geruzatik]] [[c:zelula ganglionarrak]]; tartean [[a:zelula bipolarrak]]. Ganglionarren axoiek [[c:ikusmen nerbioa (II)]]. [[g:Ganglionarrak ez dira erregeneratzen]]. Aurreko [[n:1/5]] erretina itsua; atzeko [[n:4/5]] ikusmen erretina.",
      fichas: [
        { id: "ganat22-pigmentu", nombre: "Pigmentu epitelioa", origen: "Ikusmen koparen [[c:kanpoko geruza]].", clave: "Gehiegizko argia hartzen du; albinoek ezin dute erregulatu." },
        { id: "ganat22-neuroblastoak", nombre: "Erretinaren neuroblastoak", origen: "Ikusmen koparen [[c:barneko geruza]].", cuando: "[[d:5. astean]]; [[d:3. hilabetean]] zelulak bereiztuta.", partes: "[[a:Kanpoko]] eta [[a:barneko]] neuroblasto geruzak." },
        { id: "ganat22-bastoiak", nombre: "Bastoiak", que: "Fotohartzaileak: [[a:zuri-beltzez]] eta [[a:gauez]] (argi gutxirekin).", origen: "[[c:Kanpoko neuroblasto geruza]].", cuando: "[[d:6. hilabetean]]." },
        { id: "ganat22-konoak", nombre: "Konoak", que: "Fotohartzaileak: [[a:koloreak]], egunez; [[n:3]] familia (urdina, gorria, berdea).", origen: "[[c:Kanpoko neuroblasto geruza]].", cuando: "[[d:6. hilabetean]].", fallo: "Familia bat galtzean [[g:daltonismoa]] (gorri-berde ohikoena; Ishihara laminak)." },
        { id: "ganat22-ganglionarrak", nombre: "Zelula ganglionarrak", que: "Ikusmen informazioa [[a:axoien]] bidez garunera eramaten duten neuronak.", origen: "[[c:Barneko neuroblasto geruza]].", deriva: "Axoiek [[c:ikusmen nerbioa (II)]].", fallo: "[[g:Ez dira erregeneratzen]] (glaukoma)." },
        { id: "ganat22-bipolarrak", nombre: "Zelula bipolarrak", que: "Fotohartzaileen eta ganglionarren arteko zelulak: axoi bat [[a:konoetara]], bestea [[a:ganglionarretara]]." },
        { id: "ganat22-erretina-itsua", nombre: "Erretina itsua", que: "Erretinaren [[n:aurreko 1/5]]: ez da funtzionala.", fallo: "[[g:Ez du zelula ganglionarrik]]." }
      ],
      iguales: {},
      datos: [
        ["Zein jatorri du erretinak?", "[[c:Dientzefaloko neuroektodermoa]] osorik.", ["Azaleko ektodermoa.", "Gandor neurala eta mesodermoa.", "Mesodermo paraxiala."]],
        ["Zer sortzen da ikusmen koparen kanpoko geruzatik?", "[[c:Pigmentu epitelioa]].", ["Zelula ganglionarrak.", "Konoak eta bastoiak.", "Koroidea."]],
        ["Noiz fusionatzen dira pigmentu geruza eta erretinaren barneko geruza?", "[[d:9. astean]].", ["5. astean.", "6. hilabetean.", "Jaiotzean."]],
        ["Noiz sortzen dira fotohartzaileak?", "[[d:6. hilabetean]].", ["5. astean.", "9. astean.", "3. hilabetean."]],
        ["Zein neuroblasto geruzatik sortzen dira konoak eta bastoiak?", "[[c:Kanpoko neuroblasto geruzatik]].", ["Barneko neuroblasto geruzatik.", "Pigmentu epiteliotik.", "Ikusmen pedikulutik."]],
        ["Zein neuroblasto geruzatik sortzen dira zelula ganglionarrak?", "[[c:Barneko neuroblasto geruzatik]].", ["Kanpoko neuroblasto geruzatik.", "Pigmentu epiteliotik.", "Gandor neuraletik."]],
        ["Zein fotohartzailek ikusten dute koloreak?", "[[a:Konoek]].", ["Bastoiek.", "Zelula ganglionarrek.", "Zelula bipolarrek."]],
        ["Zer eragiten du kono familia bat galtzeak?", "[[g:Daltonismoa]].", ["Kataratak.", "Glaukoma.", "Erretinaren desprendimendua."]],
        ["Zein zelulen axoiek osatzen dute ikusmen nerbioa?", "[[a:Zelula ganglionarrenek]].", ["Konoenek.", "Zelula bipolarrenek.", "Bastoienek."]],
        ["Zergatik da erretinaren aurreko 1/5 itsua?", "[[g:Zelula ganglionarrik]] ez duelako.", ["Pigmenturik ez duelako.", "Irisak estaltzen duelako.", "Fotohartzaile gehiegi dituelako."]]
      ]
    },
    {
      id: "ganat22-ubea", nombre: "Ubea: koroidea, irisa eta gorputz ziliarra", color: "violet",
      agente: "Koroidea (ubearen atzeko 7/8, baskularra) · irisa (kopa muturretan; ninia) · gorputz ziliarra (humore urtsua) + muskulu ziliarra (kristalinoa) · barneko muskuluak autonomoak",
      logica: "[[a:Ubea]] tarteko geruza [[a:baskularra]] da. [[a:Koroidea]] ubearen [[n:atzeko 7/8]] da: erretina odoleztatzen du. [[a:Irisa]] ikusmen koparen [[a:muturretan]] garatzen da, pigmentuduna; erdian [[a:begi ninia]]. Haren muskuluak (zabaltzailea eta esfinterra, [[c:neuroektodermoa]]) [[a:autonomoak]] dira: argi gutxirekin ninia zabaldu, argi askorekin estutu. Irisaren eta koroidearen mugan [[a:gorputz ziliarra]] ([[a:humore urtsua]]) eta [[a:muskulu ziliarra]]: [[a:euspen lotailuaren]] bidez kristalinoaren makurdura aldatzen du (enfokatzea). Begiaren kanpoko muskuluak (esklerotikan) [[g:borondatezkoak]] dira.",
      fichas: [
        { id: "ganat22-koroidea", nombre: "Koroidea", que: "Ubearen [[n:atzeko 7/8]]; geruza [[a:baskularra]].", origen: "[[c:Gandor neurala eta mesodermoa]].", clave: "[[a:Erretina odoleztatzen]] du." },
        { id: "ganat22-irisa", nombre: "Irisa", que: "Begiaren [[a:koloredun]] atala; erdian [[a:begi ninia]].", donde: "Ikusmen koparen [[a:muturretan]], kristalinoaren aurrean.", clave: "Muskuluak [[a:autonomoak]]: argi gutxi → ninia zabaldu; argi asko → estutu." },
        { id: "ganat22-nini-muskuluak", nombre: "Begi niniaren muskulu zabaltzailea eta esfinterra", que: "Begiaren [[a:barneko muskuluak]]: autonomoak (ez borondatezkoak).", origen: "[[c:Neuroektodermoa]].", fallo: "[[g:Ez dira]] begia mugitzeko kanpoko muskuluak (borondatezkoak, esklerotikan txertatuak)." },
        { id: "ganat22-gorputz-ziliarra", nombre: "Gorputz ziliarra", donde: "[[a:Irisaren eta koroidearen]] mugan.", clave: "[[a:Humore urtsua]] ekoizten du." },
        { id: "ganat22-muskulu-ziliarra", nombre: "Muskulu ziliarra", donde: "Gorputz ziliarrean.", como: "[[a:Kristalinoaren euspen lotailuaren]] bidez tiratu → kristalinoa argaldu; gutxiago tiratu → makurdura handitu.", clave: "[[a:Enfokatzea]]." }
      ],
      iguales: {},
      datos: [
        ["Zer da koroidea?", "Ubearen [[n:atzeko 7/8]], geruza baskularra.", ["Esklerotikaren atal gardena.", "Erretinaren kanpoko geruza.", "Irisaren muskulua."]],
        ["Zein da koroidearen funtzio nagusia?", "[[a:Erretina odoleztatzea]].", ["Humore urtsua ekoiztea.", "Kristalinoa mugitzea.", "Argia iragaztea."]],
        ["Non garatzen da irisa?", "Ikusmen koparen [[a:muturretan]].", ["Ikusmen pedikuluan.", "Esklerotikaren atzean.", "Kristalinoaren atzean."]],
        ["Zer gertatzen zaio begi niniari argi gutxirekin?", "[[a:Zabaldu]] egiten da.", ["Estutu egiten da.", "Ez da aldatzen.", "Itxi egiten da."]],
        ["Zer ekoizten du gorputz ziliarrak?", "[[a:Humore urtsua]].", ["Humore beirakara.", "Endolinfa.", "Malkoak."]],
        ["Zein da muskulu ziliarraren funtzioa?", "[[a:Kristalinoaren makurdura]] aldatzea (enfokatzea).", ["Begi ninia zabaltzea.", "Begia borondatez mugitzea.", "Humore urtsua xurgatzea."]],
        ["Nolakoak dira begi niniaren muskuluak?", "[[a:Autonomoak]] eta neuroektodermikoak.", ["Borondatezkoak eta mesodermikoak.", "Borondatezkoak, III. bikoteak mugituta.", "Esklerotikan txertatutako muskulu somatikoak."]]
      ]
    },
    {
      id: "ganat22-kanpokoa", nombre: "Esklerotika, kornea, ganbarak eta glaukoma", color: "amber",
      agente: "Esklerotika gogorra eta opakoa · kornea gardena, odolik gabe · aurreko/atzeko ganbarak humore urtsua · beirakara · glaukoma",
      logica: "[[a:Esklerotika]] kanpoko geruza [[a:gogorrena]] eta zuria da ([[c:gandor neurala + mesodermo paraxiala]]); aurrean [[a:kornea]], gardena eta [[g:odolik gabea]] (transplanteetan errefusik ez), [[c:gandor neural + azaleko ektodermotik]]. Ganbarak: [[a:aurrekoa]] (kornea-irisa-kristalinoa) eta [[a:atzekoa]] (irisaren azpian, kristalinoaren inguruan), [[a:humore urtsuz]]; atzean [[a:gorputz beirakara]]. Humore urtsua gorputz ziliarretik atzeko ganbarara → ninitik aurrekora → kornearen oinaldetik zainetara. Oreka hautsita → [[g:glaukoma]]: presioak [[a:zelula ganglionarrak]] hiltzen ditu.",
      fichas: [
        { id: "ganat22-esklerotika", nombre: "Esklerotika", que: "Begiaren kanpoko geruza [[a:gogorrena]], fibrosoa eta [[a:opakoa]]: babesa.", origen: "[[c:Gandor neurala]] eta [[c:mesodermo paraxiala]]." },
        { id: "ganat22-kornea", nombre: "Kornea", que: "Esklerotikaren aurreko atal [[a:gardena]].", origen: "[[c:Gandor neurala]] eta [[c:azaleko ektodermoa]].", clave: "[[g:Ez dago odoleztatuta]]: transplanteetan errefusik ez." },
        { id: "ganat22-aurreko-ganbara", nombre: "Aurreko ganbara", donde: "[[a:Kornea, irisa eta kristalinoaren]] artean.", clave: "[[a:Humore urtsuz]] betea." },
        { id: "ganat22-atzeko-ganbara", nombre: "Atzeko ganbara", donde: "[[a:Irisaren azpian]], kristalinoaren inguruan.", clave: "[[a:Humore urtsuz]] betea; bertara iristen da lehenik gorputz ziliarretik." },
        { id: "ganat22-beirakara", nombre: "Gorputz (humore) beirakara", que: "Begiaren atzeko aldea betetzen duen [[a:gai gelatinosoa]].", clave: "[[a:Erretina koroidearen kontra]] mantentzen du.", fallo: "Erretina askatzean [[g:desprendimendua]]: zati hori odoleztatu gabe hil daiteke." },
        { id: "ganat22-glaukoma", nombre: "Glaukoma", que: "[[a:Begi barneko presioaren]] igoera (hereditarioa).", como: "Humore urtsuaren ekoizpen-xurgapen oreka hautsi (normalean [[a:xurgapena]]).", fallo: "[[g:Zelula ganglionarrak]] hil → itsumen eremu errekuperaezina." }
      ],
      iguales: {},
      datos: [
        ["Zein da begiaren geruzen ordena barnetik kanpora?", "[[a:Erretina]] → koroidea → esklerotika.", ["Esklerotika → koroidea → erretina.", "Koroidea → erretina → esklerotika.", "Erretina → esklerotika → koroidea."]],
        ["Zergatik ez dago errefusik korneako transplanteetan?", "Kornea [[g:ez dagoelako odoleztatuta]].", ["Gandor neuraletik sortzen delako.", "Gardena delako.", "Esklerotikaren atala delako."]],
        ["Nondik sortzen da kornea?", "[[c:Gandor neuraletik]] eta [[c:azaleko ektodermotik]].", ["Mesodermotik bakarrik.", "Neuroektodermotik.", "Kristalinoaren plakodatik."]],
        ["Non dago aurreko ganbara?", "[[a:Kornea, irisa eta kristalinoaren]] artean.", ["Irisaren azpian, kristalinoaren inguruan.", "Kristalinoaren atzean.", "Erretinaren eta koroidearen artean."]],
        ["Zein ganbaratara iristen da lehenik humore urtsua?", "[[a:Atzeko ganbarara]].", ["Aurreko ganbarara.", "Gorputz beirakararen ganbarara.", "Zuzenean zainetara."]],
        ["Zein da humore beirakararen funtzioa?", "[[a:Erretina koroidearen kontra]] mantentzea.", ["Humore urtsua ekoiztea.", "Kristalinoa elikatzea.", "Begi ninia zabaltzea."]],
        ["Zein zelula hiltzen dira glaukoman?", "[[g:Zelula ganglionarrak]].", ["Konoak.", "Kristalinoaren zuntzak.", "Pigmentu epitelioa."]],
        ["Zerk eragiten du glaukoma normalean?", "Humore urtsuaren [[a:xurgapen]] txarrak (presioa igo).", ["Kristalinoaren zuntz opakoek.", "Erretinaren desprendimenduak.", "Kono familia bat galtzeak."]]
      ]
    },
    {
      id: "ganat22-betazalak", nombre: "Betazalak eta ikusmen nerbioa", color: "rose",
      agente: "Betazalak ektodermotik · 10. astean itxi · 26. astean ireki · ikusmen nerbioa pedikuluan · erretinaren erdiko arteria",
      logica: "[[a:Betazalak]] [[c:azaleko ektodermoko]] bi tolespenetatik (goikoa eta behekoa) sortzen dira kornearen aurrean; [[d:10. astean]] batuta, begia itxita; [[d:26. astean]] berriz irekitzen dira. [[a:Ikusmen nerbioa (II)]] zelula ganglionarren axoiak batzean eratzen da, [[a:ikusmen pedikuluan]]: axoiak gehitu ahala pedikuluaren barneko eta kanpoko geruzak fusionatzen dira. Arteria hialoidea desagertu eta haren lekutik [[a:erretinaren erdiko arteria]] (eta zaina) pasatzen da, [[g:begia zeharkatu gabe]], erretinaren gainean adarkatuz.",
      fichas: [
        { id: "ganat22-betazalak", nombre: "Betazalak", origen: "[[c:Azaleko ektodermoko]] bi tolespen (goikoa eta behekoa).", cuando: "[[d:10. astean]] batuta (itxita); [[d:26. astean]] berriz ireki." },
        { id: "ganat22-ikusmen-nerbioa", nombre: "Ikusmen nerbioa (II)", que: "[[a:Zelula ganglionarren axoien]] multzoa.", donde: "[[a:Ikusmen pedikuluan]] eratzen da.", como: "Axoiak gehitzean pedikuluaren [[a:barneko eta kanpoko geruzak]] fusionatzen dira." },
        { id: "ganat22-erdiko-arteria", nombre: "Erretinaren erdiko arteria", que: "Ikusmen nerbioaren barnetik doan arteria (zainarekin).", origen: "[[c:Arteria hialoidearen lekua]] hartzen du.", fallo: "[[g:Ez du begia zeharkatzen]]: erretinaren gainean adarkatzen da." }
      ],
      iguales: {},
      datos: [
        ["Nondik sortzen dira betazalak?", "[[c:Azaleko ektodermotik]].", ["Neuroektodermotik.", "Gandor neuraletik.", "Mesodermo paraxialetik."]],
        ["Noiz daude betazalak batuta (begia itxita)?", "[[d:10. astetik]] 26. astera arte.", ["5. astetik 7.era.", "26. astetik jaiotzera.", "Jaio ondoren lehen hilabetean."]],
        ["Noiz irekitzen dira berriz betazalak?", "[[d:26. astean]].", ["10. astean.", "Jaiotzean.", "9. astean."]],
        ["Non eratzen da ikusmen nerbioa?", "[[a:Ikusmen pedikuluan]].", ["Ildo koroidean.", "Kristalinoan.", "Irisean."]],
        ["Zein arteriak hartzen du arteria hialoidearen lekua ikusmen nerbioan?", "[[a:Erretinaren erdiko arteriak]].", ["Arteria oftalmikoak.", "Koroideako arteriek.", "Arteria ziliarrek."]],
        ["Zertan bereizten da erretinaren erdiko arteria arteria hialoidetik?", "[[g:Ez du begia zeharkatzen]]: erretinaren gainean adarkatzen da.", ["Kristalinoa odoleztatzen du.", "Ildo koroidetik sartzen da.", "Gorputz ziliarrean bukatzen da."]]
      ]
    }
  ]
});
