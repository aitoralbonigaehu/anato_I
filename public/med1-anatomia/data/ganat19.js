// Iturria: 19. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027). Apunteen arabera Monro, Luschka, Magendie eta Silvio izenak ez dira galdetzen.
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat19", numero: 19, titulo: "Nerbio-sistema", fuente: "19. gaia (apunteak)",
  img: n => `media/ganat19-image${n}.jpg`,
  familias: [
    {
      id: "ganat19-orokorra", nombre: "Nerbio-sistemaren sailkapena eta ornomuinaren antolaketa", color: "blue",
      agente: "NSZ (entzefaloa + ornomuina) vs periferikoa · somatikoa vs autonomoa (sinpatikoa T1-L2, parasinpatikoa garuna + S2-S4) · atzeko sustraia sentsitiboa, aurrekoa motorra",
      logica: "Bi sailkapen, [[g:ezin dira nahastu]]: [[a:kokapenaren]] arabera ([[a:zentrala]]: entzefaloa + ornomuina, hezurrez babestua; [[a:periferikoa]]: bikote kranealak eta nerbio espinalak) eta [[a:funtzioaren]] arabera ([[a:somatikoa]], borondatezkoa; [[a:autonomoa]], erraiak). Autonomoan [[a:sinpatikoa]] (estresa, [[n:T1-L2]]) eta [[a:parasinpatikoa]] (erlaxazioa, [[a:garuna]] eta [[n:S2-S4]]). Ornomuinean [[a:gai grisa]] barnean (H forma, somak), [[a:gai zuria]] kanpoan (axoiak). [[a:Atzeko sustraia sentsitiboa]] (gongoilarekin); [[a:aurrekoa motorra]]. Nerbio espinala [[a:mistoa]].",
      fichas: [
        { id: "ganat19-nsz", nombre: "Nerbio-sistema zentrala", partes: "[[a:Entzefaloa]] (garezurrean) eta [[a:ornomuina]] (bizkarrezurrean), jarraiak.", clave: "[[a:Hezurrez]] babestua: zelulak ez dira erregeneratzen." },
        { id: "ganat19-periferikoa", nombre: "Nerbio-sistema periferikoa", que: "Hezurrez babestu gabeko [[a:nerbioak]].", partes: "[[a:Bikote kranealak]] (kraneotik) eta [[a:nerbio espinalak]] (ornomuinetik).", clave: "Adarrak nahastu (fusionatu gabe) [[a:sareak]] osatzen dituzte: zerbikala, brakiala, lunbosakroa…" },
        { id: "ganat19-sinpatikoa", nombre: "Sistema sinpatikoa", que: "[[a:Estresaren]] (emergentziaren) sistema.", donde: "Ornomuinaren [[n:T1-L2]] mailan, gai grisaren [[a:alboko adarretan]].", clave: "Takikardia, bronkodilatazioa, ninia zabaldu, esfinterrak itxi, peristaltismoa jaitsi." },
        { id: "ganat19-parasinpatikoa", nombre: "Sistema parasinpatikoa", que: "[[a:Erlaxazioaren]] sistema: egoera basalera itzuli.", donde: "[[a:Garunean]] (bikote kranealak, adib. bagoa) eta ornomuinaren [[n:S2-S4]] mailan.", clave: "Bihotz erritmoa jaitsi, bronkokonstrikzioa, esfinterrak zabaldu, peristaltismoa." },
        { id: "ganat19-gai-grisa", nombre: "Gai grisa (ornomuina)", que: "Barneko [[a:H formako]] eremua: neuronen [[a:somak]].", partes: "[[a:Atzeko adarrak]] sentsitiboak; [[a:aurreko adarrak]] motorrak; [[n:T1-L2]] [[a:alboko adarrak]] sinpatikoak.", origen: "[[c:Manto geruza]]." },
        { id: "ganat19-gai-zuria", nombre: "Gai zuria (ornomuina)", que: "Kanpoko eremua: [[a:axoi mielinizatuak]].", partes: "[[a:Goranzko]] (sentsitiboak) eta [[a:beheranzko]] (motorrak) bideak.", origen: "[[c:Geruza marginala]]." },
        { id: "ganat19-atzeko-sustraia", nombre: "Atzeko sustraia", que: "Ornomuinaren sustrai [[a:sentsitiboa]].", partes: "[[a:Gongoila]] du: neurona sentsitiboen somak (luzapen zentripetoa eta zentrifugoa).", fallo: "[[g:Aurreko sustraiak ez du]] gongoilik." },
        { id: "ganat19-aurreko-sustraia", nombre: "Aurreko sustraia", que: "Ornomuinaren sustrai [[a:motorra]].", clave: "Neurona motorren somak [[a:gai grisaren aurreko adarretan]]; axoiak sustrai honetatik ateratzen dira." },
        { id: "ganat19-nerbio-espinala", nombre: "Nerbio espinala", que: "Atzeko eta aurreko sustraien axoiak batuta (fusionatu gabe): [[a:mistoa]].", clave: "Sustraiak ez dira mistoak; [[a:nerbioa]] bai." }
      ],
      iguales: {},
      datos: [
        ["Zein dira nerbio-sistema zentralaren osagaiak?", "[[a:Entzefaloa]] eta [[a:ornomuina]].", ["Entzefaloa eta bikote kranealak.", "Ornomuina eta nerbio espinalak.", "Gongoilak eta sareak."]],
        ["Ornomuinaren zein mailatan daude neurona sinpatikoak?", "[[n:T1-L2]] (gai grisaren alboko adarretan).", ["C1-C8.", "S2-S4.", "L3-S5."]],
        ["Non daude neurona parasinpatikoak?", "[[a:Garunean]] (bikote kranealak) eta ornomuinaren [[n:S2-S4]] mailan.", ["T1-L2 mailan bakarrik.", "Gongoil espinaletan bakarrik.", "Ornomuin osoan."]],
        ["Zein sistemak eragiten du bronkodilatazioa eta takikardia?", "[[a:Sinpatikoak]].", ["Parasinpatikoak.", "Somatikoak.", "Sentsitiboak."]],
        ["Zer dago ornomuinaren gai grisean?", "Neuronen [[a:somak]] (H forma).", ["Axoi mielinizatuak.", "Goranzko eta beheranzko bideak.", "Likido zefalorrakideoa."]],
        ["Zein ornomuin-sustraik du gongoila?", "[[a:Atzeko sustraiak]] (sentsitiboa).", ["Aurreko sustraiak (motorra).", "Biek.", "Bat ere ez."]],
        ["Non daude neurona motorren somak ornomuinean?", "[[a:Gai grisaren aurreko adarretan]].", ["Atzeko sustraiaren gongoilean.", "Gai grisaren atzeko adarretan.", "Gai zurian."]],
        ["Zergatik da nerbio espinala mistoa?", "Axoi [[a:sentsitiboak eta motorrak]] batzen dituelako.", ["Somatikoa eta autonomoa delako.", "Bi gongoil dituelako.", "Gai grisa eta zuria dituelako."]],
        ["Zer dago ornomuinaren gai zurian?", "[[a:Axoi mielinizatuak]]: goranzko eta beheranzko bideak.", ["Neuronen somak.", "Ependimoa.", "Interneuronak bakarrik."]]
      ]
    },
    {
      id: "ganat19-erreflexua", nombre: "Borondatezko mugimenduak eta aktu erreflexua", color: "teal",
      agente: "Erreflexua: ornomuinean prozesatu, ez da kortexera iristen, ez da ikasten · borondatezkoa: talamoa → kortex somatosentsitiboa → motorra",
      logica: "[[a:Aktu erreflexuan]] erantzuna [[a:ornomuinean]] bertan ematen da: neurona sentsitiboa (soma [[a:atzeko sustraiko gongoilean]]) → interneurona → [[a:neurona motorra]] → muskulua. Ez da kortexera iristen, [[a:azkarragoa]] da eta [[g:ez da ikasten]] (adib. erreflexu errotulianoa). [[a:Borondatezko]] mugimenduetan informazioa goranzko bideetatik garunera doa, [[a:talamoan]] sinapsia egin eta [[a:kortex somatosentsitibora]] iristen da; hortik [[a:kortex motorrera]] eta beheranzko bideetatik muskulura. Erretzean eskua kentzea [[g:ikasitako]] mugimendu azkarra da, ez erreflexua.",
      fichas: [
        { id: "ganat19-aktu-erreflexua", nombre: "Aktu erreflexua", que: "Ornomuinean bertan prozesatzen den [[a:mugimendu inkontzientea]].", como: "Neurona sentsitiboa → [[a:interneurona]] → neurona motorra → muskulua; [[g:ez da kortexera iristen]].", clave: "[[g:Ez da ikasten]] (adib. [[a:erreflexu errotulianoa]])." },
        { id: "ganat19-borondatezkoa", nombre: "Borondatezko mugimendua", que: "[[a:Kortexean]] prozesatzen den mugimendua.", como: "Goranzko bideak → [[a:talamoa]] → [[a:kortex somatosentsitiboa]] → [[a:kortex motorra]] → beheranzko bideak → neurona motorra.", clave: "Ikasitako mugimendu azkarrak (sutik eskua kendu) [[g:somatikoak]] dira, ez erreflexuak." },
        { id: "ganat19-interneurona", nombre: "Interneuronak", que: "Gai grisean neurona [[a:sentsitiboak eta motorrak]] konektatzen dituzten neuronak." },
        { id: "ganat19-gongoileko-neurona", nombre: "Gongoileko neurona sentsitiboa", que: "Soma [[a:atzeko sustraiko gongoilean]]; bi luzapen.", partes: "Luzapen [[a:zentripetoa]] (ornomuinera) eta [[a:zentrifugoa]] (periferiara).", origen: "Gongoil espinala [[c:gandor neuraletik]]." },
        { id: "ganat19-talamoa", nombre: "Talamoa", que: "Entzefaloko egitura [[a:sentsitibo nagusia]] (dientzefaloan).", clave: "Sentsazioek bertan sinapsia egiten ez badute [[g:ez gara kontziente]].", fallo: "[[g:Usaimena]] da salbuespena: zuzenean kortexera." },
        { id: "ganat19-propiozepzioa", nombre: "Propiozepzioa", que: "Muskulu eta hezurretatik datorren [[a:barneko sentsazioa]]: begiak itxita ere gorputzaren kokapena jakitea." }
      ],
      iguales: {},
      datos: [
        ["Non prozesatzen da aktu erreflexua?", "[[a:Ornomuinean]] bertan.", ["Kortex motorrean.", "Talamoan.", "Garuntxoan."]],
        ["Ikasten al dira erreflexuak?", "[[g:Ez]].", ["Bai, txikitatik.", "Bai, errepikapenez.", "Batzuk bai, bestea ez."]],
        ["Zein da erreflexu baten adibidea?", "[[a:Erreflexu errotulianoa]].", ["Sutik eskua kentzea.", "Bizikletan ibiltzea.", "Idaztea."]],
        ["Zer da sutik eskua azkar kentzea?", "[[g:Ikasitako]] mugimendu azkarra (somatikoa).", ["Aktu erreflexua.", "Mugimendu autonomoa.", "Mugimendu parasinpatikoa."]],
        ["Zein da sentsazio batek kortexera iritsi aurretik egiten duen sinapsi garrantzitsuena?", "[[a:Talamoan]] egiten dena.", ["Ornomuinean egiten dena.", "Garuntxoan egiten dena.", "Erraboilan egiten dena."]],
        ["Zein sentsaziok ez du talamoan sinapsirik egiten?", "[[g:Usaimenak]].", ["Ikusmenak.", "Minak.", "Entzumenak."]],
        ["Zer konektatzen dute interneuronek?", "Gai griseko neurona [[a:sentsitiboak eta motorrak]].", ["Bi hemisferioak.", "Ornomuina eta talamoa.", "Gongoilak eta muskuluak."]],
        ["Zer da propiozepzioa?", "Muskulu eta hezurretatik datorren [[a:barneko sentsazioa]].", ["Larruazaleko mina.", "Dastamena.", "Erraien mugimendu autonomoa."]]
      ]
    },
    {
      id: "ganat19-gandorra", nombre: "Meningeak eta gandor neuraleko eratorriak", color: "violet",
      agente: "Dura materra mesodermikoa · araknoidea eta pia gandorretik · gongoilak, Schwann, kromafinak, melanozitoak, 1.-3. arkuetako hezurrak",
      logica: "NSZ hiru [[a:meningez]] babestua (kanpotik barnera): [[a:dura materra]] (gogorrena, [[c:mesodermikoa]]; kraneoari itsatsia, [[g:ornomuinean ez]] → eremu epidurala), [[a:araknoidea]] eta [[a:pia materra]] (ehunari lotua), biak [[c:gandor neuraletik]]. Araknoidearen eta piaren artean [[a:eremu azpiaraknoideoa]]. Gandor neuraletik: [[c:gongoil espinalak, sinpatikoak eta parasinpatikoak]], bikote kranealen gongoilak, [[c:Schwann zelulak]], bi meninge, [[c:1.-3. arkuetako hezurrak]], [[c:zelula kromafinak]] eta [[c:melanozitoak]]. Malformazio kongenitoen [[n:%30]] gandor neuralaren anomaliak.",
      fichas: [
        { id: "ganat19-dura", nombre: "Dura materra", que: "Kanpoko meningea, [[a:gogorrena]].", origen: "[[c:Mesodermoa]].", donde: "Garunean [[a:kraneoari itsatsia]]; ornomuinean ez (tartean [[a:eremu epidurala]]).", fallo: "[[g:Garunean ez dago eremu epiduralik]]." },
        { id: "ganat19-araknoidea", nombre: "Araknoidea", que: "Tarteko meningea (armiarma sare itxura), fina.", origen: "[[c:Gandor neurala]].", clave: "Piarekiko tartean [[a:eremu azpiaraknoideoa]] (LZF)." },
        { id: "ganat19-pia", nombre: "Pia materra", que: "Barneko meningea; beti [[a:ehunari lotua]].", origen: "[[c:Gandor neurala]].", donde: "Hodi neuralaren kanpoko mintz mugatzailearen tokian." },
        { id: "ganat19-schwann", nombre: "Schwann zelulak", que: "[[a:Mielina]] ekoizten dute, nerbio-sistema [[a:periferikoan]] soilik.", origen: "[[c:Gandor neurala]].", fallo: "NSZn mielina [[g:oligodendrozitoek]] ekoizten dute." },
        { id: "ganat19-kromafinak", nombre: "Zelula kromafinak", donde: "[[a:Giltzurrun gaineko guruinen muinean]].", origen: "[[c:Gandor neurala]]." },
        { id: "ganat19-melanozitoak", nombre: "Melanozitoak", que: "Larruazalari eta ileari [[a:kolorea]] ematen dioten zelulak.", origen: "[[c:Gandor neurala]]." },
        { id: "ganat19-gongoilak", nombre: "Gongoil espinalak, sinpatikoak eta parasinpatikoak", que: "Neuronen [[a:somak]] dituzten metaketak (kate sinpatikoa, erraien sareak, bikote kranealenak…).", origen: "[[c:Gandor neurala]]." }
      ],
      iguales: {},
      datos: [
        ["Zein meninge da mesodermikoa?", "[[c:Dura materra]].", ["Araknoidea.", "Pia materra.", "Hirurak."]],
        ["Zein meninge sortzen dira gandor neuraletik?", "[[c:Araknoidea]] eta [[c:pia materra]].", ["Dura materra eta araknoidea.", "Dura materra bakarrik.", "Hirurak."]],
        ["Zein meninge dago beti nerbio-ehunari lotuta?", "[[a:Pia materra]].", ["Dura materra.", "Araknoidea.", "Bat ere ez."]],
        ["Non dago eremu azpiaraknoideoa?", "[[a:Araknoidearen eta pia materraren]] artean.", ["Dura materraren eta hezurraren artean.", "Dura materraren eta araknoidearen artean.", "Ependimoaren barruan."]],
        ["Non dago eremu epidurala?", "Ornomuinean, [[a:dura materraren eta bizkarrezurraren]] artean.", ["Garunean, dura materraren eta kraneoaren artean.", "Araknoidearen eta piaren artean.", "Bentrikuluetan."]],
        ["Zein zelulek ekoizten dute mielina nerbio-sistema periferikoan?", "[[c:Schwann zelulek]] (gandor neuraletik).", ["Oligodendrozitoek.", "Melanozitoek.", "Zelula ependimarioek."]],
        ["Zein da gandor neuralaren eratorria?", "[[c:Giltzurrun gaineko muineko zelula kromafinak]].", ["Dura materra.", "Ependimoa.", "Neurona motorrak."]],
        ["Malformazio kongenitoen zer ehuneko dira gandor neuralaren anomaliak?", "[[n:%30]].", ["%5.", "%60.", "%90."]],
        ["Zein faringe-arkutako hezurrak eta kartilagoak sortzen dira gandor neuraletik?", "[[c:1., 2. eta 3. arkuetakoak]].", ["4. eta 6. arkuetakoak.", "Guztienak.", "5. arkuarenak."]]
      ]
    },
    {
      id: "ganat19-ornomuina", nombre: "Ornomuinaren garapena", color: "amber",
      agente: "5. astetik 3. hilabetera · neuroepitelioa → neuroblastoak · manto (gai grisa) + marginala (gai zuria) · hegal plaka sentsitiboa, oinalde plaka motorra · konoa eta zaldi buztana",
      logica: "Ornomuina [[d:5. astetik 3. hilabetera]] garatzen da ([[g:4. astean hodi neurala]] da oraindik). [[a:Neuroepitelioko]] zelulek [[c:neuroblastoak]] sortzen dituzte → neuronak. Geruzak: [[a:ependimoa]] (barnean), [[a:manto geruza]] (somak → [[c:gai grisa]]) eta [[a:geruza marginala]] (axoiak → [[c:gai zuria]]). Plakak: dortsalean [[a:hegal plaka]] (sentsitiboa), bentralean [[a:oinalde plaka]] (motorra), tartean [[a:ildo mugatzailea]]; [[a:sabai eta zoru plakek]] axoiak bakarrik (manto geruzarik ez). [[d:3. hilabetean]] plakarik ez. Bizkarrezurra gehiago hazten da: ornomuina [[n:L1-L2]] ingururaino ([[a:konoa]]); behean [[a:zaldi buztana]].",
      fichas: [
        { id: "ganat19-neuroblastoak", nombre: "Neuroblastoak", que: "Neuronak sortzen dituzten zelulak.", origen: "[[c:Neuroepitelioko zelulak]] (hodi neuralaren barneko geruza)." },
        { id: "ganat19-manto", nombre: "Manto geruza", que: "Neuroblastoen [[a:somen]] geruza.", deriva: "[[c:Gai grisa]]." },
        { id: "ganat19-marginala", nombre: "Geruza marginala", que: "Neuroblastoen [[a:axoien]] kanpoko geruza.", deriva: "[[c:Gai zuria]]." },
        { id: "ganat19-hegal-plaka", nombre: "Hegal plaka", que: "Ornomuin garatzen ari denaren alde [[a:dortsaleko]] plaka: [[a:sentsitiboa]].", deriva: "[[c:Ornomuinaren eremu sentsitiboa]] (atzeko adarrak)." },
        { id: "ganat19-oinalde-plaka", nombre: "Oinalde plaka", que: "Alde [[a:bentraleko]] plaka: [[a:motorra]].", deriva: "[[c:Ornomuinaren eremu motorra]] (aurreko adarrak)." },
        { id: "ganat19-sabai-zoru", nombre: "Sabai eta zoru plakak", que: "Hodiaren muturretako plakak (dortsala eta bentrala).", clave: "[[g:Ez dute manto geruzarik]]: axoiak bakarrik, ezker-eskuin komunikatzeko." },
        { id: "ganat19-ildo-mugatzailea", nombre: "Ildo mugatzailea", que: "[[a:Hegal eta oinalde plaken]] arteko muga fisiologikoa (ez anatomikoa)." },
        { id: "ganat19-zaldi-buztana", nombre: "Konoa eta zaldi buztana", que: "Ornomuinaren amaiera [[a:konikoa]] eta azpiko [[a:nerbio solteak]].", como: "Bizkarrezurra ornomuina baino [[a:gehiago hazten]] da ([[d:4. hilabetetik]] aurrera).", cifras: "Ornomuina [[n:L1-L2]] ingururaino.", clave: "Puntzio lunbarra [[a:zaldi buztanaren eremuan]]: ornomuin trinkorik ez, nerbioak LZFn flotatzen." }
      ],
      iguales: {},
      datos: [
        ["Noiz garatzen da ornomuina?", "[[d:5. astetik 3. hilabetera]].", ["3. astetik 5.era.", "4. astean bakarrik.", "3. hilabetetik jaiotzera."]],
        ["Zer bihurtzen da manto geruza?", "[[c:Gai grisa]].", ["Gai zuria.", "Ependimoa.", "Pia materra."]],
        ["Zer bihurtzen da geruza marginala?", "[[c:Gai zuria]].", ["Gai grisa.", "Ependimoa.", "Dura materra."]],
        ["Zein da hegal plakaren funtzioa?", "[[a:Sentsitiboa]] (alde dortsala).", ["Motorra (alde bentrala).", "Sinpatikoa.", "Axoiak gurutzatzea."]],
        ["Zein da oinalde plakaren funtzioa?", "[[a:Motorra]] (alde bentrala).", ["Sentsitiboa (alde dortsala).", "Parasinpatikoa.", "LZF ekoiztea."]],
        ["Zergatik ez dute neuronarik sabai eta zoru plakek?", "[[g:Ez dutelako manto geruzarik]]: axoiak bakarrik.", ["Ependimoak estaltzen dituelako.", "Neuroblastoak hiltzen direlako.", "Gandor neuralak hartzen dituelako."]],
        ["Zer bereizten du ildo mugatzaileak?", "[[a:Hegal plaka eta oinalde plaka]].", ["Sabai plaka eta zoru plaka.", "Gai grisa eta zuria.", "Ornomuina eta entzefaloa."]],
        ["Zein mailaraino iristen da ornomuina helduan?", "[[n:L1-L2]] ingururaino.", ["Sakroraino.", "T6raino.", "Koxisera arte."]],
        ["Zergatik egiten da puntzio lunbarra zaldi buztanaren eremuan?", "[[a:Ornomuin trinkorik]] ez dagoelako: nerbioak LZFn flotatzen dute.", ["Dura materrik ez dagoelako.", "LZF gutxiago dagoelako.", "Eremu epidurala hor ez dagoelako."]]
      ]
    },
    {
      id: "ganat19-xixkuak", nombre: "Entzefaloaren xixkuak eta tolespenak", color: "rose",
      agente: "3 xixku: prosentzefaloa, mesentzefaloa, erronbentzefaloa → 5 (5. astea) · tolespen zefalikoa, zerbikala, zubikoa · istmoa",
      logica: "Plaka neurala tolestu eta erdian fusionatzen da; [[a:neuroporoak]] muturretan ([[g:atzekoa lehenago]] ixten da). Alde zefalikoan [[n:3]] xixku: [[a:prosentzefaloa]], [[a:mesentzefaloa]], [[a:erronbentzefaloa]]. [[d:5. astean]] prosentzefalotik [[c:telentzefaloa]] (hemisferioak) eta [[c:dientzefaloa]] (talamoa, hipotalamoa…); erronbentzefalotik [[c:metentzefaloa]] (zubia, garuntxoa) eta [[c:mielentzefaloa]] (erraboila). Mesentzefaloa [[g:ez da banatzen]]. Tolespenak: [[a:zefalikoa]] (mesentzefaloa), [[a:zerbikala]] (erronbentzefalo-ornomuina), [[a:zubikoa]] (metentzefaloa). [[a:Istmoa]]: mesentzefalo-metentzefalo estugunea.",
      fichas: [
        { id: "ganat19-prosentzefaloa", nombre: "Prosentzefaloa", que: "Lehen xixkua, [[a:zefalikoena]].", deriva: "[[c:Telentzefaloa]] eta [[c:dientzefaloa]] ([[d:5. astean]])." },
        { id: "ganat19-telentzefaloa", nombre: "Telentzefaloa", que: "Gehien hazten den atala; dientzefaloa inguratzen du.", origen: "[[c:Prosentzefaloa]].", deriva: "[[c:Garun hemisferioak]] (kortexa)." },
        { id: "ganat19-dientzefaloa", nombre: "Dientzefaloa", origen: "[[c:Prosentzefaloa]].", partes: "[[a:Epitalamoa]], [[a:talamoa]], [[a:hipotalamoa]] (hormonak, gosea, loa) eta [[a:azpitalamoa]]." },
        { id: "ganat19-mesentzefaloa", nombre: "Mesentzefaloa", que: "Tarteko xixkua.", deriva: "[[g:Ez da banatzen]]: helduan ere mesentzefaloa." },
        { id: "ganat19-metentzefaloa", nombre: "Metentzefaloa", origen: "[[c:Erronbentzefaloa]].", deriva: "[[c:Zubia]] (bentralean) eta [[c:garuntxoa]] (dortsalean)." },
        { id: "ganat19-mielentzefaloa", nombre: "Mielentzefaloa", que: "Xixkurik [[a:kaudalena]], ornomuinarekin kontaktuan.", origen: "[[c:Erronbentzefaloa]].", deriva: "[[c:Erraboila]]: garuna eta ornomuina lotzen ditu." },
        { id: "ganat19-istmoa", nombre: "Istmoa", que: "[[a:Mesentzefaloaren eta metentzefaloaren]] arteko estugunea.", clave: "Genetikoki garrantzitsua: garuna antolatzeko gene asko bertatik." },
        { id: "ganat19-tolespenak", nombre: "Entzefaloaren tolespenak", partes: "[[a:Zefalikoa]] (mesentzefaloan), [[a:zerbikala]] (erronbentzefaloaren eta ornomuinaren artean), [[a:zubikoa]] (metentzefaloan, bentralean).", cuando: "Lehen biak [[d:28. egunerako]]; zubikoa geroago." }
      ],
      iguales: {},
      datos: [
        ["Zein dira hasierako hiru xixku entzefalikoak?", "[[a:Prosentzefaloa]], [[a:mesentzefaloa]] eta [[a:erronbentzefaloa]].", ["Telentzefaloa, dientzefaloa eta mesentzefaloa.", "Metentzefaloa, mielentzefaloa eta mesentzefaloa.", "Prosentzefaloa, metentzefaloa eta mielentzefaloa."]],
        ["Noiz banatzen da prosentzefaloa telentzefalo eta dientzefalotan?", "[[d:5. astean]].", ["3. astean.", "3. hilabetean.", "8. astean."]],
        ["Zein xixku ez da banatzen?", "[[g:Mesentzefaloa]].", ["Prosentzefaloa.", "Erronbentzefaloa.", "Telentzefaloa."]],
        ["Zer sortzen da metentzefalotik?", "[[c:Zubia]] eta [[c:garuntxoa]].", ["Erraboila.", "Talamoa eta hipotalamoa.", "Garun hemisferioak."]],
        ["Zer sortzen da mielentzefalotik?", "[[c:Erraboila]].", ["Zubia.", "Garuntxoa.", "Talamoa."]],
        ["Zein da hormonen arduradun nagusia dientzefaloan?", "[[a:Hipotalamoa]].", ["Talamoa.", "Epitalamoa.", "Azpitalamoa."]],
        ["Zer da istmoa?", "[[a:Mesentzefaloaren eta metentzefaloaren]] arteko estugunea.", ["Telentzefaloaren eta dientzefaloaren arteko muga.", "Erraboilaren eta ornomuinaren arteko muga.", "Bi hemisferioen arteko lotura."]],
        ["Non gertatzen da tolespen zerbikala?", "[[a:Erronbentzefaloaren eta ornomuinaren]] artean.", ["Mesentzefaloan.", "Metentzefaloan.", "Telentzefaloan."]],
        ["Zein neuroporo ixten da lehenago?", "[[g:Atzekoa]].", ["Aurrekoa.", "Biak batera.", "Ez dira ixten."]]
      ]
    },
    {
      id: "ganat19-bentrikuluak", nombre: "Bentrikulu sistema eta likido zefalorrakideoa", color: "green",
      agente: "Alboko bentrikuluak (telentzefaloa) → III.a (dientzefaloa) → akueduktoa (mesentzefaloa) → IV.a (erronbentzefaloa) → 3 zulo + hodi ependimarioa · sare koroideak · granulazio araknoideoak",
      logica: "Entzefaloan hodi neuralaren barrunbea zabaltzen da: [[a:bentrikuluak]]; ornomuinean [[a:hodi ependimarioa]]. Telentzefaloan [[n:2]] [[a:alboko bentrikulu]]; dientzefaloan [[a:III. bentrikulua]] (bentrikulu arteko zuloen bidez lotuta); mesentzefaloan [[a:akueduktoa]] (hodi forma estua); erronbentzefaloan [[a:IV. bentrikulua]], [[n:3 zulo]] (2 alboko + erdikoa). LZF [[d:5. astean]] hasten da; [[a:sare koroideek]] (bentrikuluen sabaian) ekoizten dute; [[a:eremu azpiaraknoideotik]] dabil eta [[a:granulazio araknoideoek]] zain-sistemara xurgatzen dute. Funtzioa: [[a:amortiguatzea]].",
      fichas: [
        { id: "ganat19-alboko-bentrikuluak", nombre: "Alboko bentrikuluak", que: "[[n:Bi]], hemisferio bakoitzean bana.", donde: "[[a:Telentzefaloan]].", fallo: "[[g:Ez dira I. eta II. bentrikuluak]]: bata bestearen parean daude." },
        { id: "ganat19-iii", nombre: "III. bentrikulua", donde: "[[a:Dientzefaloan]] (talamoaren mailan).", clave: "Alboko bentrikuluekin [[a:bentrikulu arteko zuloen]] bidez." },
        { id: "ganat19-akueduktoa", nombre: "Akueduktoa", que: "Hodi forma galdu gabe [[a:estutzen]] den barrunbea.", donde: "[[a:Mesentzefaloan]].", clave: "III. eta IV. bentrikuluak lotzen ditu." },
        { id: "ganat19-iv", nombre: "IV. bentrikulua", que: "[[a:Erronbo formako]] bentrikulua; sabaian garuntxoa.", donde: "[[a:Erronbentzefaloan]] (metentzefalo eta mielentzefalo).", partes: "[[n:3 zulo]]: 2 alboko eta 1 erdiko → LZF kanpora; gainera [[a:hodi ependimarioarekin]] jarraia." },
        { id: "ganat19-sare-koroideak", nombre: "Sare koroideak", que: "[[a:Arteriola eta benulaz]] osatutako sareak.", donde: "Alboko, III. eta IV. bentrikuluen [[a:sabaian]].", clave: "[[a:LZF ekoizten]] dute." },
        { id: "ganat19-lzf", nombre: "Likido zefalorrakideoa (LZF)", que: "NSZ barrutik eta kanpotik inguratzen duen likidoa; [[a:amortiguatzailea]].", cuando: "[[d:5. astean]] ekoizten hasten da; ekoizpen [[a:jarraia]].", como: "Alboko bentrikuluak → III.a → akueduktoa → IV.a → 3 zuloak → [[a:eremu azpiaraknoideoa]].", clave: "[[a:Granulazio araknoideoek]] zain-sistemara xurgatzen dute." }
      ],
      iguales: {},
      datos: [
        ["Zein bentrikulu dago telentzefaloan?", "[[a:Bi alboko bentrikuluak]].", ["III. bentrikulua.", "IV. bentrikulua.", "Akueduktoa."]],
        ["Zein bentrikulu dago dientzefaloan?", "[[a:III. bentrikulua]].", ["IV. bentrikulua.", "Alboko bentrikuluak.", "Akueduktoa."]],
        ["Zer barrunbe dago mesentzefaloan?", "[[a:Akueduktoa]].", ["III. bentrikulua.", "IV. bentrikulua.", "Hodi ependimarioa."]],
        ["Zein bentrikulu dago erronbentzefaloan?", "[[a:IV. bentrikulua]].", ["III. bentrikulua.", "Alboko bentrikuluak.", "Akueduktoa."]],
        ["Zenbat zulo ditu IV. bentrikuluak LZF kanporatzeko?", "[[n:3]] (2 alboko + 1 erdiko).", ["1.", "2.", "4."]],
        ["Zerk ekoizten du likido zefalorrakideoa?", "[[a:Sare koroideek]], bentrikuluen sabaian.", ["Granulazio araknoideoek.", "Ependimoak bakarrik.", "Dura materrak."]],
        ["Zerk xurgatzen du LZF zain-sistemara?", "[[a:Granulazio araknoideoek]].", ["Sare koroideek.", "Akueduktoak.", "Hodi ependimarioak."]],
        ["Noiz hasten da LZF ekoizten?", "[[d:5. astean]].", ["3. astean.", "3. hilabetean.", "Jaio ondoren."]],
        ["Zein eremutatik dabil LZF NSZ kanpoaldean?", "[[a:Eremu azpiaraknoideotik]].", ["Eremu epiduraletik.", "Dura materraren eta kraneoaren artetik.", "Gai zuritik."]],
        ["Zein da LZFren ibilbidea?", "Alboko bentrikuluak → [[a:III.a]] → akueduktoa → IV.a → zuloak.", ["III.a → alboko bentrikuluak → IV.a → akueduktoa.", "IV.a → akueduktoa → III.a → alboko bentrikuluak.", "Alboko bentrikuluak → IV.a → akueduktoa → III.a."]]
      ]
    }
  ]
});
