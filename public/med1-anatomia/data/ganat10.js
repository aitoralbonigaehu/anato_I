// Iturria: 10. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027).
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat10", numero: 10, titulo: "Zirkulazio-aparatua I: bihotz lakioa", fuente: "10. gaia (apunteak)",
  img: n => `media/ganat10-image${n}.jpg`,
  familias: [
    {
      id: "ganat10-hodia", nombre: "Eskualde kardiogenikoa eta bihotz hodia", color: "blue",
      agente: "Eremu kardiogenikoa (ferra) → endokardio hodiak → bihotz hodi bakarra → 3 geruza",
      logica: "[[d:3. astean]] zelula epiblastikoak ildo primitibotik inbaginatu eta [[c:alboko mesodermoaren errai orrira]] iristen dira: [[a:eremu kardiogeniko primarioa]] (ferra forma, odol irlatxoak). Erdian [[a:plaka kardiogenikoa]], alboetan [[a:endokardio hodiak]]. Tolespen zefalokaudalak bihotza toraxera jaisten du; zeharkakoak endokardio hodiak [[a:fusionatzen]] ditu. Inguruko errai orritik [[a:orri epimiokardikoa]] → miokardioa eta epikardioa.",
      fichas: [
        { id: "ganat10-eremua", nombre: "Eremu kardiogeniko primarioa", que: "[[a:Ferra formako]] zelula metaketa (odol irlatxoak) plaka neuralaren alde zefalikoan eta alboetan.", origen: "Ildo primitibotik inbaginatutako zelula epiblastikoak, [[c:alboko mesodermoaren errai orrian]].", cuando: "[[d:3. astean]]." },
        { id: "ganat10-endokardioa", nombre: "Endokardioa", que: "Bihotzaren [[a:barruko geruza]].", origen: "[[c:Hodi endokardikotik]] bihotz gelatinara migratutako zelulak." },
        { id: "ganat10-miokardioa", nombre: "Miokardioa", que: "Bihotzaren [[a:tarteko geruza muskularra]]; [[a:bihotz gai gelatinakara]] (azido hialuronikoa) jariatzen du.", origen: "[[c:Orri epimiokardikoa]] (errai orria)." },
        { id: "ganat10-epikardioa", nombre: "Epikardioa (errai perikardioa)", que: "Bihotzaren [[a:kanpoko geruza]], miokardioaren inguruan.", origen: "[[c:Orri epimiokardikoa]] (errai orria)." },
        { id: "ganat10-mesokardioa", nombre: "Mesokardio dortsala", que: "Bihotz hodia perikardio barrunbearen [[a:atzeko paretari]] lotzen dion behin-behineko lotura.", deriva: "Desagertzean: [[c:perikardioaren zeharkako sinua]]." },
        { id: "ganat10-aortak", nombre: "Aorta dortsalak eta lehen arku aortikoak", que: "Notokordaren alboetan sortzen diren bi luzetarako arteria; [[a:arku aortikoen]] bidez bihotz hodiaren alde zefalikoarekin lotzen dira.", origen: "[[c:Alboko mesodermoaren errai orria]] (metaketa angiogenoak)." }
      ],
      iguales: {},
      datos: [
        ["Nondik sortzen dira bihotzaren miokardioa eta epikardioa?", "[[c:Orri epimiokardikotik]] (alboko mesodermoaren errai orria).", ["Hodi endokardikotik.", "Gandor neuraletik.", "Somita zerbikaletatik."]],
        ["Zer sortzen da mesokardio dortsala desagertzean?", "[[c:Perikardioaren zeharkako sinua]].", ["Sinu koronarioa.", "Perikardioaren sinu zeiharra.", "Zulo obala."]],
        ["Zerk fusionatzen ditu bi endokardio hodiak?", "[[a:Zeharkako tolespenak]].", ["Tolespen zefalokaudalak.", "Mesokardio dortsalak.", "Septum transversumak."]],
        ["Zer jariatzen du miokardioak hodi endokardikoaren eta haren artean?", "[[a:Bihotz gai gelatinakara]] (azido hialuronikoz aberatsa).", ["Wharton-en gelatina.", "Likido perikardikoa.", "Kolageno fibrosoa."]]
      ]
    },
    {
      id: "ganat10-atalak", nombre: "Bihotz hodiaren atalak eta zainak", color: "teal",
      agente: "Goitik behera: atal bulbarra (arteria zakua) → atal bentrikularra → atal aurikularra → zain-sinua",
      logica: "[[d:21. egunean]] estuguneak eta zabalkuntzak: [[a:atal bulbarra]] (muturrean [[a:arteria zakua]]), [[a:atal bentrikularra]], [[a:atal aurikularra]] (bikoitza) eta [[a:zain-sinua]] (bi luzapen). Bulbarra eta bentrikularra perikardio barruan; aurikularra eta zain-sinua hasieran [[g:septum transversumean]]. Odolaren bidea: [[a:zainak → zain-sinua → aurikula → bentrikulua → bulboa]]. Zain-sinura hiru zain bikote: [[a:zilborrekoak]] (oxigenatua), [[a:bitelinoak]] eta [[a:kardinal komunak]] (oxigeno gutxikoa).",
      fichas: [
        { id: "ganat10-bulbarra", nombre: "Atal bulbarra (arteria bulboa)", donde: "Bihotz hodiaren [[a:goiko (arteria) muturra]], perikardio barruan.", deriva: "Urruneko atala: [[c:arteria zakua]] (arku aortikoekin konektatua)." },
        { id: "ganat10-zainsinua", nombre: "Zain-sinua", donde: "Bihotz hodiaren [[a:beheko (zain) muturra]]; hasieran septum transversumean.", partes: "[[a:Zeharkako atala]] eta [[a:ezkerreko eta eskuineko luzapenak]]." },
        { id: "ganat10-zilbor-zainak", nombre: "Zilborreko zainak", que: "Karenatik datozen zainak: [[a:odol oxigenatua]].", clave: "[[d:4. asterako]] [[g:eskuinekoa desagertzen]] da." },
        { id: "ganat10-bitelinoak", nombre: "Zain bitelinoak (onfalomesenterikoak)", que: "Bitelo zakutik datozen zainak: [[a:oxigeno gutxiko odola]].", clave: "[[d:4. asterako]] [[g:ezkerrekoa desagertzen]] da." },
        { id: "ganat10-kardinalak", nombre: "Zain kardinal komunak", que: "[[a:Aurreko eta atzeko kardinalak]] fusionatzean sortzen diren zainak: gorputzeko oxigeno gutxiko odola.", clave: "[[g:Ezkerrekoa]] [[d:10. astean]] inguru desagertzen da." }
      ],
      iguales: {},
      datos: [
        ["Noiz agertzen dira bihotz hodian estuguneak eta atalak?", "[[d:21. egunean]].", ["23. egunean.", "28. egunean.", "15. egunean."]],
        ["Zein da odolaren bidea bihotz hodian?", "[[a:Zain-sinua → aurikula → bentrikulua → bulboa]].", ["Bulboa → bentrikulua → aurikula → zain-sinua.", "Aurikula → zain-sinua → bentrikulua → bulboa.", "Zain-sinua → bentrikulua → aurikula → bulboa."]],
        ["Zein zainek daramate odol oxigenatua bihotz hodira?", "[[a:Zilborreko zainek]].", ["Zain bitelinoek.", "Zain kardinal komunek.", "Aurreko kardinalek."]],
        ["Non daude hasieran atal aurikularra eta zain-sinua?", "Perikardioz kanpo, [[g:septum transversumean]].", ["Perikardio barruan.", "Peritoneo barrunbean.", "Korion plakan."]],
        ["Zein zilbor-zain desagertzen da 4. asterako?", "[[g:Eskuinekoa]].", ["Ezkerrekoa.", "Biak.", "Bat ere ez."]]
      ]
    },
    {
      id: "ganat10-lakioa", nombre: "Bihotz lakioaren tolespena", color: "violet",
      agente: "23. egunetik: bulboa aurrera-behera-eskuinera · aurikula eta zain-sinua atzera-ezkerrera-gora → 28. egunean amaituta",
      logica: "[[d:23. egunetik]] bihotz hodi zuzena tolestu eta [[a:bihotz lakioa]] sortzen da: alde zefalikoa ([[a:atal bulbarra]]) [[a:aurrera, behera eta eskuinera]]; alde kaudala ([[a:aurikula eta zain-sinua]]) [[a:atzera, ezkerrera eta gora]]. [[d:28. egunerako]] amaituta: bulboa aurre-eskuinean, bentrikulua ezkerrean, aurikula goi-atzean, [[a:erreten aurikulubentrikularraren]] bidez komunikatuta.",
      fichas: [
        { id: "ganat10-lakio-has", nombre: "Bihotz lakioaren tolespenaren hasiera", sinZerDa: true, cuando: "[[d:23. egunean]].", como: "Bulboa [[a:aurrera, behera eta eskuinera]]; aurikula eta zain-sinua [[a:atzera, ezkerrera eta gora]]." },
        { id: "ganat10-lakio-amaiera", nombre: "Bihotz lakioaren amaiera", sinZerDa: true, cuando: "[[d:28. egunean]].", donde: "Bulboa [[a:aurre-eskuinean]], atal bentrikularra [[a:ezkerrean]], atal aurikularra [[a:goi-atzean]]." },
        { id: "ganat10-ab-erretena", nombre: "Erreten aurikulubentrikularra", que: "Atal bentrikularra eta goi-atzean geratutako [[a:atal aurikularra]] komunikatzen dituen zuloa." }
      ],
      iguales: {},
      datos: [
        ["Noiz hasten da bihotz hodia tolesten?", "[[d:23. egunean]].", ["21. egunean.", "28. egunean.", "5. astean."]],
        ["Nora mugitzen da atal bulbarra bihotz lakioa eratzean?", "[[a:Aurrera, behera eta eskuinera]].", ["Atzera, ezkerrera eta gora.", "Aurrera, gora eta ezkerrera.", "Atzera eta behera."]],
        ["Noiz amaitzen da bihotz lakioaren eraketa?", "[[d:28. egunean]].", ["23. egunean.", "21. egunean.", "8. astean."]]
      ]
    },
    {
      id: "ganat10-eratorriak", nombre: "Bihotz lakioaren atalen eratorriak", color: "amber",
      agente: "Bulbarra (hurbila · konoa · enbor arteriosoa) · bentrikularra · aurikularra · zain-sinua",
      logica: "[[a:Atal bulbarraren hurbileko atala]] → [[c:eskuineko bentrikuluaren atal trabekulatua]]; [[a:arteria konoa]] → [[c:bi bentrikuluen atal lisoak (infundibuluak)]]; [[a:enbor arteriosoa]] → [[c:aortaren eta birika arteriaren hasierako zatiak]]. [[a:Atal bentrikularra]] → [[c:ezkerreko bentrikuluaren atal trabekulatua]]; bi bentrikuluak [[a:bentrikulu arteko zulo primarioaren]] bidez komunikatuta.",
      fichas: [
        { id: "ganat10-bulbo-hurbil", nombre: "Atal bulbarraren hurbileko atala", deriva: "[[c:Eskuineko bentrikuluaren atal trabekulatua]] (hasierako eskuineko bentrikulua)." },
        { id: "ganat10-konoa", nombre: "Arteria konoa (bulbarraren erdiko atala)", deriva: "[[c:Bi bentrikuluen atal lisoak]] (infundibuluak): eskuinekotik birika arteria, ezkerrekotik aorta." },
        { id: "ganat10-enbor-art", nombre: "Enbor arteriosoa (bulbarraren urruneko atala)", deriva: "[[c:Birika enborraren eta aortaren]] hasierako zatiak eta sustraiak (trenkadatuta)." },
        { id: "ganat10-bentrikularra", nombre: "Atal bentrikularra", deriva: "[[c:Ezkerreko bentrikuluaren atal trabekulatua]] (hasierako ezkerreko bentrikulua)." },
        { id: "ganat10-zulo-prim", nombre: "Bentrikulu arteko zulo primarioa", que: "Bi hasierako bentrikuluak (bulbarraren hurbileko atala eta atal bentrikularra) [[a:komunikatzen]] dituen zuloa." }
      ],
      iguales: {},
      datos: [
        ["Zer sortzen da atal bentrikularretik?", "[[c:Ezkerreko bentrikuluaren atal trabekulatua]].", ["Eskuineko bentrikuluaren atal trabekulatua.", "Bi bentrikuluen infundibuluak.", "Aortaren sustraia."]],
        ["Zer sortzen da atal bulbarraren hurbileko ataletik?", "[[c:Eskuineko bentrikuluaren atal trabekulatua]].", ["Ezkerreko bentrikuluaren atal trabekulatua.", "Enbor arteriosoa.", "Eskuineko aurikula."]],
        ["Zer sortzen da arteria konotik?", "[[c:Bentrikuluen atal lisoak]] (infundibuluak).", ["Bentrikuluen atal trabekulatuak.", "Aorta arkua.", "Aurikulen belarritxoak."]],
        ["Zer sortzen da enbor arteriosotik?", "[[c:Aortaren eta birika enborraren hasierako zatiak]].", ["Bentrikuluen infundibuluak.", "Zain kabak.", "Aorta dortsalak."]]
      ]
    },
    {
      id: "ganat10-aurikula", nombre: "Zain-sinua eta eskuineko aurikula", color: "pink",
      agente: "Ezkerreko luzapena (sinu koronarioa) · eskuineko luzapena (atal lisoa) · zain balbulak · gandor terminala",
      logica: "Ezkerreko zainak ixten dira eta odola [[a:eskuineko luzapenera]] desbideratzen da. [[a:Ezkerreko luzapenetik]]: [[c:sinu koronarioa]] eta [[c:ezkerreko aurikularen zain laprana]]. Eskuineko luzapena eskuineko aurikularen atzeko paretan inkorporatzen da: [[c:atal lisoa]] (bena kabak eta sinu koronarioa bertan). Hasierako eskuineko aurikulatik: [[c:atal trabekulatua]] (belarritxoa, muskulu pektineoak). Tartean [[a:gandor terminala]], goian [[a:nodulu sinusala]].",
      fichas: [
        { id: "ganat10-ezk-luzapena", nombre: "Zain-sinuaren ezkerreko luzapena", deriva: "[[c:Sinu koronarioa]] eta [[c:ezkerreko aurikularen zain laprana]]." },
        { id: "ganat10-esk-luzapena", nombre: "Zain-sinuaren eskuineko luzapena", deriva: "Behin betiko eskuineko aurikularen [[c:atzeko atal lisoa]] (bena kabak eta sinu koronarioa bertan bukatzen dira)." },
        { id: "ganat10-esk-aurikula-has", nombre: "Hasierako eskuineko aurikula", deriva: "Eskuineko aurikularen [[c:atal trabekulatua]]: [[c:belarritxoa]] eta muskulu pektineoak." },
        { id: "ganat10-gandor-term", nombre: "Gandor terminala", que: "Eskuineko aurikularen [[a:atal lisoaren eta trabekulatuaren]] arteko gandor muskularra.", clave: "Haren goiko aldean [[a:nodulu sinusala]] (markapausoa)." },
        { id: "ganat10-spurium", nombre: "Septum spurium", que: "Bi zain balbulak zulo sinoaurikularraren [[a:goi-atzean]] fusionatzean sortzen den trenkada sagitala." },
        { id: "ganat10-esk-balbula", nombre: "Eskuineko zain balbula", deriva: "Goian desagertzen da; behean [[c:beheko bena kabaren balbula]] eta [[c:sinu koronarioaren balbula]]." },
        { id: "ganat10-ezk-balbula", nombre: "Ezkerreko zain balbula", deriva: "[[c:Aurikula arteko trenkadarekin]] (septum secundum) fusionatzen da." }
      ],
      iguales: {},
      datos: [
        ["Nondik sortzen da sinu koronarioa?", "[[c:Zain-sinuaren ezkerreko luzapenetik]].", ["Zain-sinuaren eskuineko luzapenetik.", "Ezkerreko kardinal komunetik zuzenean.", "Hasierako ezkerreko aurikulatik."]],
        ["Nondik sortzen da eskuineko aurikularen atal lisoa?", "[[c:Zain-sinuaren eskuineko luzapenetik]].", ["Hasierako eskuineko aurikulatik.", "Atal bulbarretik.", "Birika zainetatik."]],
        ["Nondik sortzen da eskuineko aurikularen belarritxoa?", "[[c:Hasierako eskuineko aurikulatik]] (atal trabekulatua).", ["Zain-sinuaren eskuineko luzapenetik.", "Zain-sinuaren ezkerreko luzapenetik.", "Septum spuriumetik."]],
        ["Zer dago gandor terminalaren goiko aldean?", "[[a:Nodulu sinusala]].", ["Nodulu aurikobentrikularra.", "Sinu koronarioaren zuloa.", "Zulo obala."]],
        ["Zer sortzen da eskuineko zain balbularen beheko zatitik?", "[[c:Beheko bena kabaren eta sinu koronarioaren balbulak]].", ["Septum secundum.", "Balbula mitrala.", "Septum primum."]]
      ]
    }
  ]
});
