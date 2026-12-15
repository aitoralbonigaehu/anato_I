// Iturria: 12. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027). Gorputz-adarretako arteriak: «EZ DA JAKIN BEHARRA».
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat12", numero: 12, titulo: "Zirkulazio-sistema III: arteria-sistema", fuente: "12. gaia (apunteak)",
  img: n => `media/ganat12-image${n}.jpg`,
  familias: [
    {
      id: "ganat12-sistema", nombre: "Arku-sistemaren eraketa", color: "blue",
      agente: "Aorta zakua → 6 aorta arku bikote → aorta dortsalak (T4tik behera fusionatuta)",
      logica: "[[d:4.-5. astean]] [[n:6 faringe arku]] bikote; bakoitzak garezur-nerbio bat eta [[a:aorta arku]] bat. Aorta arkuek [[a:aorta zakua]] (enbor arteriosoaren urruneko atala) eta [[a:aorta dortsalak]] lotzen dituzte, zefalikotik kaudalera agertuta. Aorta dortsalak [[n:T4]]tik behera fusionatzen dira: [[a:aorta dortsal bakarra]].",
      fichas: [
        { id: "ganat12-zakua", nombre: "Aorta zakua", que: "[[a:Enbor arteriosoaren urruneko atala]].", deriva: "[[c:Goranzko aorta]]; ezkerreko luzapenetik [[c:aorta makoaren hasierako zatia]], eskuinekotik [[c:enbor brakiozefalikoa]]." },
        { id: "ganat12-dortsalak", nombre: "Aorta dortsalak", que: "Bi luzetarako arteria (eskuina eta ezkerra), aorta arkuen bidez aorta zakuarekin lotuak.", clave: "[[n:T4]]tik behera [[a:fusionatzen]] dira; zefalikoan banatuta jarraitzen dute." }
      ],
      iguales: {},
      datos: [
        ["Zein mailatatik behera fusionatzen dira aorta dortsalak?", "[[n:T4]].", ["C7.", "T12.", "L4."]],
        ["Zenbat aorta arku bikote garatzen dira?", "[[n:6]] (kronologikoki).", ["4.", "5.", "3."]],
        ["Zer sortzen da aorta zakuaren eskuineko luzapenetik?", "[[c:Enbor brakiozefalikoa]].", ["Aorta makoaren hasierako zatia.", "Eskuineko karotida komuna zuzenean.", "Eskuineko birika arteria."]]
      ]
    },
    {
      id: "ganat12-arkuak", nombre: "Aorta arkuen eratorriak", color: "teal",
      agente: "1. maxilarra · 2. hioidea eta estapedioa · 3. karotidak · 4. makoa / subklabioa · 5. ezer ez · 6. birikak eta hodi arteriosoa",
      logica: "[[a:1. eta 2. arkuak]] ([[d:27-28. eguna]]) ia osorik desagertzen dira. [[a:3.]] simetrikoa: karotidak. [[a:4.]] asimetrikoa: ezkerrean [[c:aorta makoaren urruneko atala]], eskuinean [[c:eskuineko subklabioaren hasierako atala]]. [[a:5.]] desagertu, [[g:ez du ezer sortzen]]. [[a:6.]]: ezkerrean [[c:ezkerreko birika arteria]] eta [[c:hodi arteriosoa]]; eskuinean [[c:eskuineko birika arteria]] (urruneko atala desagertu).",
      fichas: [
        { id: "ganat12-arku1", nombre: "1. aorta arkua", deriva: "[[c:Arteria maxilarrak]] (gainerakoa desagertzen da)." },
        { id: "ganat12-arku2", nombre: "2. aorta arkua", deriva: "[[c:Hioide azpiko arteriak]] eta [[c:ointoki hezurraren arteria]] (estapedioa)." },
        { id: "ganat12-arku3", nombre: "3. aorta arkua", deriva: "[[c:Karotida komunak]] eta [[c:barneko karotiden hurbileko zatia]]; barneko karotidaren urrunekoa aorta dortsaletik; kanpokoa karotida komunaren kimu." },
        { id: "ganat12-arku4-ezk", nombre: "Ezkerreko 4. aorta arkua", deriva: "[[c:Aorta makoaren urruneko atala]] (ezkerreko karotida komunaren eta ezkerreko subklabioaren artekoa)." },
        { id: "ganat12-arku4-esk", nombre: "Eskuineko 4. aorta arkua", deriva: "[[c:Eskuineko subklabioaren hasierako (hurbileko) atala]]; bitartekoa eskuineko aorta dortsaletik, urrunekoa eskuineko 7. segmentu arteko arteriatik." },
        { id: "ganat12-arku5", nombre: "5. aorta arkua", deriva: "[[g:Ezer ez]]: desagertzen da (askotan ez da agertzen)." },
        { id: "ganat12-arku6-ezk", nombre: "Ezkerreko 6. aorta arkua", deriva: "Hurbileko atala: [[c:ezkerreko birika arteria]]; urrunekoa: [[c:hodi arteriosoa]] (jaio ondoren lotailu arteriosoa)." },
        { id: "ganat12-arku6-esk", nombre: "Eskuineko 6. aorta arkua", deriva: "Hurbileko atala: [[c:eskuineko birika arteria]]; urrunekoa [[g:desagertzen]] da." }
      ],
      iguales: {},
      datos: [
        ["Zein aorta arkutatik sortzen dira karotida komunak?", "[[c:3. arkutik]].", ["4. arkutik.", "2. arkutik.", "6. arkutik."]],
        ["Zer sortzen da ezkerreko 6. arkuaren urruneko atalatik?", "[[c:Hodi arteriosoa]].", ["Ezkerreko birika arteria.", "Ezkerreko subklabioa.", "Aorta makoa."]],
        ["Zer sortzen da eskuineko 4. aorta arkutik?", "[[c:Eskuineko subklabioaren hasierako atala]].", ["Aorta makoaren urruneko atala.", "Eskuineko karotida komuna.", "Enbor brakiozefalikoa osoa."]],
        ["Zer sortzen da 5. aorta arkutik?", "[[g:Ezer ez]].", ["Hodi arteriosoa.", "Arteria maxilarrak.", "Birika arteriak."]],
        ["Nondik sortzen da arteria maxilarra?", "[[c:1. aorta arkutik]].", ["2. aorta arkutik.", "3. aorta arkutik.", "Kanpoko karotidatik bakarrik."]],
        ["Nondik sortzen da ezkerreko subklabioa?", "[[c:Ezkerreko 7. segmentu arteko arteriatik]] (gero gorago kokatzen da).", ["Ezkerreko 4. arkutik.", "Enbor brakiozefalikotik.", "Ezkerreko 6. arkutik."]]
      ]
    },
    {
      id: "ganat12-aldaketak", nombre: "Aorta makoa eta nerbio laringeo atzerakariak", color: "violet",
      agente: "Hodi karotideoak desagertu · beheranzko aorta ezkerreko aorta dortsaletik · nerbio atzerakariak",
      logica: "III. eta IV. arkuen arteko aorta dortsal zatiak ([[a:hodi karotideoak]]) desagertzen dira. Eskuineko aorta dortsalaren zati bat desagertzen da: [[c:beheranzko aorta ezkerreko aorta dortsaletik]]. Makotik: [[a:enbor brakiozefalikoa]] (bakarra) → ezkerreko karotida komuna → ezkerreko subklabioa. [[a:Nerbio laringeo atzerakariak]] (X): [[g:ezkerrekoak lotailu arteriosoa]] (6. arkua) inguratzen du; [[g:eskuinekoak eskuineko subklabioa]] (4. arkua).",
      fichas: [
        { id: "ganat12-makoa", nombre: "Aorta makoaren adarrak", sinZerDa: true, partes: "Ordenan: [[a:enbor brakiozefalikoa]] (eskuineko karotida komuna + eskuineko subklabioa), [[a:ezkerreko karotida komuna]] eta [[a:ezkerreko subklabioa]].", clave: "Enbor brakiozefalikoa [[g:bakarra]] da (ez dago «eskuineko/ezkerreko»)." },
        { id: "ganat12-beheranzkoa", nombre: "Beheranzko aorta", origen: "[[c:Ezkerreko aorta dortsala]] (eskuineko 7. segmentu arteko arteriaren eta aorta komunaren arteko zatia desagertuta)." },
        { id: "ganat12-atzerakari-ezk", nombre: "Ezkerreko nerbio laringeo atzerakaria", donde: "[[a:Lotailu arteriosoa]] (hodi arteriosoa, ezkerreko 6. arkua) inguratzen du." },
        { id: "ganat12-atzerakari-esk", nombre: "Eskuineko nerbio laringeo atzerakaria", donde: "[[a:Eskuineko subklabioaren hasierako atala]] (eskuineko 4. arkua) inguratzen du.", clave: "5. arkua ez da garatzen eta 6.aren urruneko atala desagertzen da: gora igotzen da." },
        { id: "ganat12-karotideoak", nombre: "Hodi karotideoak", que: "[[a:III. eta IV. arkuen arteko]] aorta dortsal zatiak, desagertzen direnak." }
      ],
      iguales: {},
      datos: [
        ["Zer inguratzen du ezkerreko nerbio laringeo atzerakariak?", "[[a:Lotailu arteriosoa]] (6. arkua).", ["Ezkerreko subklabioa.", "Aorta makoaren 4. arkuko zatia bakarrik.", "Ezkerreko karotida komuna."]],
        ["Zer inguratzen du eskuineko nerbio laringeo atzerakariak?", "[[a:Eskuineko subklabioa]] (4. arkua).", ["Eskuineko 6. arkua.", "Enbor brakiozefalikoa.", "Eskuineko karotida komuna."]],
        ["Zein da aorta makotik ateratzen den lehen adarra?", "[[a:Enbor brakiozefalikoa]].", ["Ezkerreko karotida komuna.", "Ezkerreko subklabioa.", "Eskuineko karotida komuna."]],
        ["Nondik sortzen da beheranzko aorta?", "[[c:Ezkerreko aorta dortsaletik]].", ["Eskuineko aorta dortsaletik.", "Bi aorta dortsalen fusiotik osorik.", "Ezkerreko 6. arkutik."]],
        ["Zein nerbio garezurrekoak ematen ditu nerbio laringeo atzerakariak?", "[[a:X. nerbioak]] (bagoa).", ["IX. nerbioak.", "XI. nerbioak.", "XII. nerbioak."]]
      ]
    },
    {
      id: "ganat12-adarrak", nombre: "Beheranzko aortaren adarrak", color: "amber",
      agente: "Aurreko errai adarrak · alboko errai arteriak · segmentu arteko arteriak · zilbor-arteriak",
      logica: "[[a:Aurreko errai adarrak]] (hasieran bitelinoak): toraxean [[n:5 bikote]] hestegorrirako; abdomenean [[a:enbor zeliakoa]] (aurreko hestea), [[a:goiko mesenterikoa]] (erdikoa) eta [[a:beheko mesenterikoa]] (atzekoa). [[a:Alboko errai arteriak]]: adrenalak, giltzurrunekoak, gonadalak (eta beheko diafragmakoak). [[a:Segmentu arteko arteriak]] (atze-albokoak, somiten artean): lepoan subklabioak, toraxean saihets artekoak, gerrian lunbarrak, sakroan alboko sakroak.",
      fichas: [
        { id: "ganat12-zeliakoa", nombre: "Enbor zeliakoa", que: "[[a:Aurreko hestearen]] eratorriak irrigatzen dituen aurreko errai adarra." },
        { id: "ganat12-goiko-mes", nombre: "Goiko arteria mesenterikoa", que: "[[a:Erdiko hestearen]] eratorriak irrigatzen dituen aurreko errai adarra." },
        { id: "ganat12-beheko-mes", nombre: "Beheko arteria mesenterikoa", que: "[[a:Atzeko hestearen]] eratorriak irrigatzen dituen aurreko errai adarra." },
        { id: "ganat12-alboko-errai", nombre: "Alboko errai arteriak", sinZerDa: true, partes: "[[a:Erdiko giltzurrun gaineko arteriak]] (adrenalak), [[a:giltzurrun arteriak]], [[a:arteria gonadalak]] (obulutegikoak / espermatikoak, luzeagoak) eta beheko diafragma arteriak." },
        { id: "ganat12-segmentu", nombre: "Segmentu arteko arteriak", que: "Aortaren [[a:atze-alboko]] adarrak, somiten artean: bizkarreko muskuluak, ornomuina eta larruazala irrigatzen dituzte.", partes: "Lepoan [[a:subklabioen eraketa]] (anastomosiak: orno arteriak…), toraxean [[a:saihets artekoak]], gerrian [[a:lunbarrak]], sakroan [[a:alboko sakroak]]." },
        { id: "ganat12-iliako", nombre: "Arteria iliako primitiboak", origen: "[[c:Gerriko V. segmentu arteko arteria]].", deriva: "[[c:Kanpoko iliakoa]] (→ femorala, beheko gorputz-adarra ipurmasaila izan ezik) eta [[c:barneko iliakoa]] (pelbiseko organoak eta ipurmasailak; zilbor-arteriekin konektatzen da)." },
        { id: "ganat12-zilbor-art", nombre: "Zilborreko arteriak", que: "Aortaren urruneko atalatik karenara oxigeno gutxiko odola daramaten arteriak.", clave: "Aortarekiko konexioa galdu eta [[a:barneko iliakoarekin]] konektatzen dira. Jaio ondoren: urruneko atala → [[c:erdiko zilbor-lotailuak]]; hurbilekoa → [[c:goiko gernu maskuriaren arteria]]." }
      ],
      iguales: {},
      datos: [
        ["Zein arteriak irrigatzen ditu erdiko hestearen eratorriak?", "[[a:Goiko arteria mesenterikoak]].", ["Enbor zeliakoak.", "Beheko arteria mesenterikoak.", "Giltzurrun arteriek."]],
        ["Zer dira saihets arteko arteriak?", "Toraxeko [[a:segmentu arteko arteriak]].", ["Aurreko errai adarrak.", "Alboko errai arteriak.", "Aorta arkuen eratorriak."]],
        ["Nondik sortzen dira arteria iliako primitiboak?", "[[c:Gerriko V. segmentu arteko arteriatik]].", ["Zilborreko arterietatik.", "Beheko mesenterikotik.", "Alboko sakro arterietatik."]],
        ["Zer bihurtzen dira zilbor-arterien urruneko atalak jaio ondoren?", "[[c:Erdiko zilbor-lotailuak]].", ["Lotailu biribila.", "Lotailu arteriosoa.", "Goiko gernu maskuriaren arteria."]],
        ["Zein arteriarekin konektatzen dira zilborreko arteriak garapenean?", "[[a:Barneko arteria iliakoarekin]].", ["Kanpoko arteria iliakoarekin.", "Arteria femoralarekin.", "Beheko mesenterikoarekin."]],
        ["Zenbat aurreko errai arteria bikote daude toraxean hestegorrirako?", "[[n:5]].", ["3.", "12.", "1."]]
      ]
    }
  ]
});
