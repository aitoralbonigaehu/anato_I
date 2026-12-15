// Iturria: 15. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027). Apunteen oharra: azterketan ez dira izen propioak galdetuko (Wolff, Müller, Bowman, Henle…), eta irudi osagarriak ez dira sartzen.
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat15", numero: 15, titulo: "Gernu-sistema", fuente: "15. gaia (apunteak)",
  img: n => `media/ganat15-image${n}.jpg`,
  familias: [
    {
      id: "ganat15-hiru", nombre: "Hiru gernu-sistemak: pronefrosa, mesonefrosa, metanefrosa", color: "blue",
      agente: "Bitarteko mesodermoa · zefalikotik kaudalera, bata sortu eta aurrekoa endekatu · metanefrosa bakarrik funtzionala",
      logica: "Gernu-sistema [[c:bitarteko mesodermoaren]] eratorria da ([[d:4. astea]]). Hiru azpisistema sortzen dira atzeko paretan, [[a:zefalikotik kaudalera]], bata bestearen atzetik: berria garatzean aurrekoa endekatzen da. [[a:Pronefrosa]] (lepoa) eta [[a:mesonefrosa]] (toraxetik sakrora) [[g:ez dira funtzionalak]]. [[a:Metanefrosa]] (sakroa, [[d:4. astearen amaiera / 5.aren hasiera]]) da funtzionala bakarra: behin betiko giltzurruna.",
      fichas: [
        { id: "ganat15-pronefrosa", nombre: "Pronefrosa", que: "Hiru sistemetatik [[a:primitiboena]]; [[g:ez da funtzionala]].", donde: "[[a:Lepo mailan]] (alde zerbikala, lepo somiten mailan).", cuando: "[[d:4. astean]] sortu eta endekatu.", partes: "[[a:Nefrotomak]] ([[n:7-10 bikote]]), hodixka pronefrikoak eta luzetarako [[a:hodi pronefrikoa]].", clave: "Hodixkak [[a:zuzenak]]; glomeruluak kanpokoak (zelomara) eta barnekoak (nefrotometara)." },
        { id: "ganat15-mesonefrosa", nombre: "Mesonefrosa", que: "Pronefrosa baino garatuagoa, baina [[g:ez da funtzionala]] (ez du gernurik sortzen).", donde: "[[a:Alde torazikotik alde sakrora]], atzeko pareta abdominalean.", cuando: "[[d:4. astean]] sortu; [[d:4. astearen amaierarako]] ia endekatuta (ez guztiz).", partes: "[[a:Kordoi nefrogenoak]] (gero gandor urogenitalak), luzetarako [[a:hodi mesonefrikoa]] eta hodixka mesonefrikoak.", clave: "Hodixkak [[a:bihurrituak]] (tokia mugatua); glomerulua + kapsula = [[a:korpuskulua]]." },
        { id: "ganat15-metanefrosa", nombre: "Metanefrosa", que: "Hiruretatik [[a:garatuena eta funtzionala bakarra]]: odola iragazi eta gernua sortzen du.", donde: "Atzeko paretan, [[a:alde sakroan]] (oso kaudala).", cuando: "[[d:4. astearen amaieran edo 5.aren hasieran]] ([[n:28-29. eguna]]), mesonefrosa endekatzen ari den bitartean.", deriva: "[[c:Behin betiko giltzurruna]].", partes: "Bi jatorri: [[c:ureter kimua]] (sistema biltzailea) eta [[c:blastema metanefrikoa]] (sistema iraizlea)." },
        { id: "ganat15-nefrotoma", nombre: "Nefrotoma", que: "Pronefrosaren [[a:unitatea]]: bitarteko mesodermoko zelula metaketa bikoitza.", origen: "[[c:Bitarteko mesodermoa]].", como: "Metaketa bakuolizatu → [[a:xixkua]] → luzatu → hodixka pronefrikoa (alde batetik zelomara, bestetik alboko hodira).", cifras: "[[n:7-10 bikote]]." },
        { id: "ganat15-gandor-urogenitala", nombre: "Gandor urogenitala", que: "Mesonefrosaren [[a:kordoi nefrogenoa]], gernu eta genital osagaiak garatzen dituenean.", partes: "Bitan banatzen da: alboan [[a:gernu gandorra]] eta erdialdean [[a:gonada gandorra]].", clave: "Barruan goitik behera bi hodi: [[a:mesonefrikoa]] eta [[a:paramesonefrikoa]] (hurrengo gaia)." },
        { id: "ganat15-korpuskulua", nombre: "Korpuskulua", que: "[[a:Glomerulua + kapsula]] multzoa.", como: "Hodixkaren mutur medialak glomerulua inguratzen du [[a:txano formako kapsula]] eratuz; [[g:ez dira fusionatzen]], kontaktuan jartzen dira.", origen: "Glomeruluak [[c:aorta dortsaleko adarretatik]] (kapilar \"ovillo\" formakoak)." }
      ],
      iguales: {},
      datos: [
        ["Zein hosto enbrionariotik sortzen da gernu-sistema?", "[[c:Bitarteko mesodermotik]].", ["Paraxial mesodermotik.", "Endodermotik.", "Alboko mesodermoaren errai orritik."]],
        ["Zein ordenatan garatzen dira hiru gernu-sistemak?", "[[a:Zefalikotik kaudalera]], bata bestearen atzetik, aurrekoa endekatuz.", ["Kaudaletik zefalikora.", "Hirurak batera.", "Metanefrosa lehenik, pronefrosa azkenik."]],
        ["Zein da funtzionala den gernu-sistema bakarra?", "[[a:Metanefrosa]].", ["Mesonefrosa.", "Pronefrosa.", "Mesonefrosa eta metanefrosa."]],
        ["Non garatzen da pronefrosa?", "[[a:Lepo mailan]] (alde zerbikalean).", ["Alde sakroan.", "Alde torazikotik sakrora.", "Alde lunbarrean."]],
        ["Zenbat nefrotoma bikote sortzen dira pronefrosan?", "[[n:7-10 bikote]].", ["2-3 bikote.", "20-25 bikote.", "Bikote bakarra."]],
        ["Noiz hasten da metanefrosa garatzen?", "[[d:4. astearen amaieran edo 5.aren hasieran]] (28-29. eguna).", ["3. astean.", "8. astean.", "3. hilabetean."]],
        ["Non garatzen da metanefrosa?", "[[a:Alde sakroan]], atzeko paretan.", ["Lepo mailan.", "Alde torazikoan.", "Septum transversumean."]],
        ["Zertan bereizten dira mesonefrosaren eta pronefrosaren hodixkak?", "Mesonefrikoak [[a:bihurrituak]] dira; pronefrikoak [[a:zuzenak]].", ["Mesonefrikoak zuzenak dira; pronefrikoak bihurrituak.", "Pronefrikoek bakarrik dute glomerulua.", "Mesonefrikoak ez dira hodi batera irekitzen."]],
        ["Bitan banatzen denean, zer geratzen da gandor urogenitalaren erdialdean?", "[[a:Gonada gandorra]] (osagai genitalak).", ["Gernu gandorra.", "Blastema metanefrikoa.", "Ureter kimua."]],
        ["Zer da korpuskulua?", "[[a:Glomerulua + kapsula]].", ["Glomerulua + hodi biltzailea.", "Kaliza + pelbisa.", "Nefrotoma + hodixka."]]
      ]
    },
    {
      id: "ganat15-giltzurruna", nombre: "Behin betiko giltzurruna: sistema biltzailea eta iraizlea", color: "teal",
      agente: "Ureter kimua → ureterra, pelbisa, kalizak, hodi biltzaileak · blastema → nefrona",
      logica: "[[a:Hodi mesonefrikoaren]] mutur kaudaletik [[c:ureter kimua]] ateratzen da eta mesenkiman sartzen da; inguruan [[c:blastema metanefrikoa]] metatzen da. Kimuaren muturra zabaldu → [[a:giltzurrun-pelbisa]] → [[a:kaliza nagusiak]] ([[n:2-3]]) → [[a:kaliza txikiak]] ([[d:7. asterako]]) → [[a:hodi biltzaileak]] ([[d:9-10. asterako]]). Hodi biltzaileen muturretan blastemak kapsula bat eratzen du → xixkua → hodia → [[c:nefrona]]. Biak mesodermikoak, [[g:jatorri ezberdinekoak]].",
      fichas: [
        { id: "ganat15-ureter-kimua", nombre: "Ureter kimua", que: "Hodi mesonefrikoaren [[a:mutur kaudaleko]] adarra.", origen: "[[c:Hodi mesonefrikoa]] (kloakatik hurbil).", deriva: "[[c:Sistema biltzailea]]: ureterra, pelbisa, kaliza nagusiak eta txikiak, hodi biltzaileak.", clave: "Hasieran [[g:ez da zuzenean kloakan irekitzen]], hodi mesonefrikoaren bidez baizik." },
        { id: "ganat15-blastema", nombre: "Blastema metanefrikoa", que: "Atzeko paretako mesenkimako [[a:metaketa trinkoa]], ureter kimuaren mailan.", origen: "[[c:Bitarteko mesodermoa]].", deriva: "[[c:Sistema iraizlea]]: nefronak (kapsula, hodi bihurgunetsuak, lakioa)." },
        { id: "ganat15-pelbisa", nombre: "Giltzurrun-pelbisa", que: "Ureter kimuaren muturreko [[a:zabalgunea]], inbutu formakoa.", origen: "[[c:Ureter kimua]].", deriva: "Adarkatu → [[c:kaliza nagusiak]].", fallo: "Sistema biltzailean, [[g:pelbisa ez beste guztia]] blastemaren barruan geratzen da." },
        { id: "ganat15-kaliza-nagusiak", nombre: "Kaliza nagusiak", que: "Pelbisaren [[a:adar nagusiak]], kopa formakoak.", origen: "[[c:Ureter kimua]] (pelbisaren adarkadura).", cifras: "[[n:2 edo 3]]." },
        { id: "ganat15-kaliza-txikiak", nombre: "Kaliza txikiak", que: "Kaliza nagusien adarkadura.", origen: "[[c:Ureter kimua]].", cuando: "[[d:7. asterako]]." },
        { id: "ganat15-hodi-biltzaileak", nombre: "Hodi biltzaileak", que: "Kaliza txikien adar [[a:luze eta finak]]; nefronen gernua biltzen dute.", origen: "[[c:Ureter kimua]].", cuando: "[[d:9-10. asterako]] garatuta." },
        { id: "ganat15-nefrona", nombre: "Nefrona", que: "Metanefrosaren [[a:unitate iraizle eta funtzionala]]: odola iragazi eta gernua sortu.", origen: "[[c:Blastema metanefrikoa]].", como: "Hodi biltzailearen muturreko kapsula → xixkua → hodia: mutur bat [[a:hodi biltzailearekin fusionatu]], bestea [[a:glomerulua]] inguratu.", partes: "[[a:Hurbileko hodi bihurgunetsua]], [[a:lakio zuzena]] (U forma), [[a:urruneko hodi bihurgunetsua]].", cuando: "Gernua sortzen [[d:12.-14. astean]] hasten da; nefrogenesia [[d:35. astean]] amaitzen." }
      ],
      iguales: {},
      datos: [
        ["Nondik sortzen da ureter kimua?", "[[c:Hodi mesonefrikoaren]] mutur kaudaletik.", ["Hodi paramesonefrikotik.", "Kloakaren aurreko paretatik.", "Blastema metanefrikotik."]],
        ["Zer sortzen da ureter kimutik?", "[[c:Sistema biltzailea]] (ureterra, pelbisa, kalizak, hodi biltzaileak).", ["Nefronak.", "Glomeruluak.", "Gernu maskuriaren trigonoa."]],
        ["Zer sortzen da blastema metanefrikotik?", "[[c:Sistema iraizlea]]: nefronak.", ["Hodi biltzaileak.", "Kaliza txikiak.", "Ureterra."]],
        ["Zer jatorri dute sistema biltzaileak eta iraizleak?", "Biak [[c:mesodermikoak]], baina [[g:jatorri ezberdinekoak]] (kimua eta blastema).", ["Biak endodermikoak.", "Biltzailea endodermikoa, iraizlea mesodermikoa.", "Biak blastema metanefrikotik."]],
        ["Zenbat kaliza nagusi sortzen dira?", "[[n:2 edo 3]].", ["1.", "7-10.", "12-14."]],
        ["Noiz eratzen dira kaliza txikiak?", "[[d:7. asterako]].", ["4. asterako.", "12. asterako.", "35. asterako."]],
        ["Noizko daude garatuta hodi biltzaileak?", "[[d:9-10. asterako]].", ["5. asterako.", "7. asterako.", "Jaiotzaren inguruan."]],
        ["Noiz amaitzen da nefrogenesia?", "[[d:35. astean]].", ["12. astean.", "5. hilabetean.", "Jaio ondoren urtebetera."]],
        ["Zein ordenatan doa gernua giltzurrunetik maskurira?", "Nefrona → [[a:hodi biltzailea]] → kaliza txikia → kaliza nagusia → pelbisa → ureterra.", ["Nefrona → kaliza nagusia → kaliza txikia → hodi biltzailea → ureterra.", "Hodi biltzailea → nefrona → pelbisa → kalizak → ureterra.", "Nefrona → pelbisa → kalizak → hodi biltzailea → ureterra."]],
        ["Zein da nefronaren tarteko atal zuzena (U forma)?", "[[a:Lakioa]], bi hodi bihurgunetsuen artean.", ["Hurbileko hodi bihurgunetsua.", "Hodi biltzailea.", "Kapsula."]],
        ["Nefronaren zein muturrek egiten du bat hodi biltzailearekin?", "[[a:Urruneko hodi bihurgunetsuaren]] aldekoak.", ["Hurbileko hodi bihurgunetsuaren aldekoak.", "Kapsulak.", "Lakioak."]]
      ]
    },
    {
      id: "ganat15-igoera", nombre: "Giltzurrunen igoera eta gonaden jaitsiera", color: "violet",
      agente: "Mugimendu pasiboa · enbrioia zuzendu + atal lunbarra hazi · giltzurrunak gora, gonadak behera",
      logica: "Giltzurrunak [[a:alde sakroan]] sortzen dira (kloakatik gertu) baina helduan [[a:alde lunbarrean]] daude. [[g:Ez dira berez mugitzen]] (mugimendu pasiboa): enbrioia [[a:zuzentzen]] da eta [[a:atal lunbarra hazten]] da. Igotzean [[a:ureterrak luzatzen]] dira. Gonadak, aldiz, [[a:jaisten]] dira (gizonetan gorputzetik kanpora); hodi mesonefrikoa txikitzen doa.",
      fichas: [
        { id: "ganat15-giltz-igoera", nombre: "Giltzurrunen igoera", que: "Giltzurrunak [[a:alde sakrotik alde lunbarrera]] mugitzea.", como: "[[g:Mugimendu pasiboa]]: enbrioia zuzendu eta [[a:atal lunbarra hazten]] da.", deriva: "[[a:Ureterrak luzatzen]] dira." },
        { id: "ganat15-gonaden-jaitsiera", nombre: "Gonaden jaitsiera", que: "Gandor genitaleko gonadak [[a:behera]] mugitzea.", como: "Kausa berak: [[a:hormaren hazkuntza]] eta enbrioiaren formaren aldaketa.", clave: "Gizonetan [[a:gorputzetik kanpora]] (barrabiletara)." }
      ],
      iguales: {},
      datos: [
        ["Non sortzen dira giltzurrunak eta non daude helduan?", "[[a:Alde sakroan]] sortu; helduan [[a:alde lunbarrean]].", ["Alde lunbarrean sortu; helduan alde sakroan.", "Lepo mailan sortu; helduan alde lunbarrean.", "Alde torazikoan sortu eta bertan geratu."]],
        ["Zergatik igotzen dira giltzurrunak?", "[[g:Mugimendu pasiboa]]: enbrioia zuzentzen da eta atal lunbarra hazten da.", ["Ureterrek tiratzen dutelako.", "Muskulu propioen uzkurdurarengatik.", "Gibelaren hazkuntzak bultzatzen dituelako."]],
        ["Zer gertatzen zaie ureterrei giltzurrunak igotzean?", "[[a:Luzatu]] egiten dira.", ["Laburtu egiten dira.", "Desagertu egiten dira.", "Hodi mesonefrikoarekin fusionatzen dira."]],
        ["Nora mugitzen dira gonadak garapenean?", "[[a:Behera]] (gizonetan gorputzetik kanpora).", ["Gora, giltzurrunekin batera.", "Ez dira mugitzen.", "Erdialdera, gernu maskurira."]]
      ]
    },
    {
      id: "ganat15-kloaka", nombre: "Kloaka, sinu urogenitala eta gernu maskuria", color: "amber",
      agente: "Kloaka trenkadatu 4.-7. astean · gernu maskuria + atal pelbianoa + falo atala · urakoa · trigonoa mesodermikoa",
      logica: "[[d:4.-7. astean]] kloaka trenkadatzen da: atzean [[a:ondestea eta uzki-hodia]], aurrean [[c:behin-behineko sinu urogenitala]] (endodermikoa). Sinu horretan hiru atal: [[a:gernu maskuria]] (zabalena, alantoidearekin jarraian), [[a:atal pelbianoa]] (estua → uretra) eta [[a:falo atala]]. Alantoidearen barrunbea ixten da → [[c:urakoa]]. Gernu maskuriaren epitelioa [[c:endodermikoa]] da, [[g:trigonoa izan ezik]] (mesodermikoa, hodi mesonefrikoetatik); gero endodermoak estaltzen du.",
      fichas: [
        { id: "ganat15-kloaka-mintza", nombre: "Kloaka mintza", que: "Digestio hodiaren [[a:barrunbe bakarraren]] (kloaka) mintza.", origen: "[[c:Endodermikoa]].", cuando: "[[d:4.-7. astean]] kloaka trenkadatzen da." },
        { id: "ganat15-sinu", nombre: "Behin-behineko sinu urogenitala", que: "Trenkadatutako kloakaren [[a:aurreko atala]].", origen: "[[c:Endodermikoa]] (atzeko hestearen eratorria).", partes: "Hiru atal: [[a:gernu maskuria]], [[a:atal pelbianoa]] eta [[a:falo atala]].", deriva: "Behin betiko sinu urogenitala; emakumeetan [[c:baginaren bestibulua]]." },
        { id: "ganat15-atal-pelbianoa", nombre: "Atal pelbianoa", que: "Gernu maskuriaren ondoren [[a:estutzen]] den hodia.", origen: "[[c:Sinu urogenitala]].", deriva: "[[c:Uretra]] (emeetan mintzezkoa; arretan prostatikoa eta mintzezkoa)." },
        { id: "ganat15-urakoa", nombre: "Urakoa", que: "[[a:Kordoi fibrotikoa]], maskuriaren erpina zilborrarekin lotzen duena.", origen: "Alantoidearen enbrioi barruko zatiaren barrunbea [[c:ixtean]].", deriva: "Helduan: [[c:erdiko zilbor-lotailua]].", fallo: "Ez bada guztiz ixten, [[g:fistulak]] jaioberrietan." },
        { id: "ganat15-maskuria", nombre: "Gernu maskuria", que: "Sinu urogenitalaren [[a:hurbileko eta zabalena]] den atala.", origen: "Epitelioa [[c:endodermikoa]] (sinu urogenitala), [[g:trigonoa izan ezik]].", clave: "Atzeko horman [[a:ureterrak]] (gorago) eta [[a:hodi mesonefrikoak]] (beherago) askatzen dira." },
        { id: "ganat15-trigonoa", nombre: "Trigonoa", que: "Gernu maskuriaren atzeko paretako [[a:hiruki formako]] egitura.", origen: "[[c:Mesodermikoa]]: hodi mesonefrikoen eta ureterren askapenetik (bata gora, bestea behera).", como: "Zelula mesodermikoak endekatu eta [[a:endodermoak estaltzen]] du; helduan epitelio osoa endodermikoa, baina hirukiaren aztarna geratzen da.", clave: "Goiko bi muturretan [[a:ureter zuloak]]: erreferentzia kirurgian eta sondetan. [[a:Inerbazio autonomo]] berezia (esfinterrak)." },
        { id: "ganat15-ureterra", nombre: "Ureterra", que: "Giltzurrunetik maskurira doan hodia.", origen: "[[c:Ureter kimua]].", como: "Hodi mesonefrikotik [[a:askatu]] eta maskuriaren atzeko hormarekin zuzenean fusionatzen da, [[a:gorago]].", clave: "Giltzurrunak igotzean [[a:luzatzen]] da." }
      ],
      iguales: {},
      datos: [
        ["Noiz trenkadatzen da kloaka?", "[[d:4.-7. astean]].", ["2.-3. astean.", "9.-12. astean.", "3. hilabetearen amaieran."]],
        ["Zein jatorri du sinu urogenitalak?", "[[c:Endodermikoa]] (atzeko hestearen eratorria).", ["Mesodermikoa.", "Ektodermikoa.", "Bitarteko mesodermoa."]],
        ["Zein dira behin-behineko sinu urogenitalaren hiru atalak?", "[[a:Gernu maskuria]], [[a:atal pelbianoa]] eta [[a:falo atala]].", ["Gernu maskuria, ureterra eta uretra.", "Alantoidea, urakoa eta gernu maskuria.", "Ondestea, uzki-hodia eta perineoa."]],
        ["Zer sortzen da atal pelbianotik?", "[[c:Uretra]].", ["Gernu maskuria.", "Baginaren bestibulua.", "Trigonoa."]],
        ["Zer da urakoa?", "Alantoidearen barrunbea ixtean sortzen den [[a:kordoi fibrotikoa]].", ["Ureter kimuaren hondarra.", "Hodi mesonefrikoaren hondarra.", "Kloaka mintzaren hondarra."]],
        ["Zer bihurtzen da urakoa helduan?", "[[c:Erdiko zilbor-lotailua]].", ["Gibelaren lotailu borobila.", "Lotailu arteriosoa.", "Trigonoa."]],
        ["Zein jatorri du gernu maskuriaren epitelioak?", "[[c:Endodermikoa]], [[g:trigonoa izan ezik]] (mesodermikoa).", ["Mesodermikoa osorik.", "Ektodermikoa.", "Endodermikoa osorik, salbuespenik gabe."]],
        ["Zergatik da mesodermikoa trigonoa?", "[[a:Hodi mesonefrikoetatik]] eta ureterren askapenetik sortzen delako.", ["Alantoidetik sortzen delako.", "Kloaka mintzetik sortzen delako.", "Ureter kimuaren blastematik sortzen delako."]],
        ["Zergatik du trigonoak garrantzi klinikoa?", "Bere goiko muturretan [[a:ureter zuloak]] daudelako: erreferentzia kirurgian eta sondetan.", ["Prostata bertan dagoelako.", "Uretraren kanpoko zuloa bertan dagoelako.", "Urakoa bertan lotzen delako."]],
        ["Gernu maskuriaren atzeko horman, zein geratzen da gorago, ureterra ala hodi mesonefrikoa?", "[[a:Ureterra]] gorago; hodi mesonefrikoa beherago.", ["Hodi mesonefrikoa gorago; ureterra beherago.", "Biak maila berean.", "Biak erpinean, urakoaren ondoan."]],
        ["Zer gertatzen da urakoa guztiz ixten ez bada?", "[[g:Fistulak]] sortzen dira (jaioberrietan arazoak).", ["Trigonoa ez da eratzen.", "Giltzurrunak ez dira igotzen.", "Uretra ez da luzatzen."]]
      ]
    },
    {
      id: "ganat15-uretra", nombre: "Uretra", color: "rose",
      agente: "Emakumeetan ~4 cm, bestibuluan bukatu · gizonetan prostatikoa, mintzezkoa, zakil-uretra · kordoi ektodermikoa → hobi nabikularra",
      logica: "Uretra [[a:atal pelbianotik]] sortzen da. Emakumeetan [[a:laburra]] ([[n:~4 cm]]) eta [[a:baginaren bestibuluan]] irekitzen da. Gizonetan hiru atal: [[a:prostatikoa]], [[a:mintzezkoa]] eta [[a:zakil-uretra]] (luzeena). Zakil-uretra [[g:ildo koronarioraino]] bakarrik iristen da: glandearen [[c:kordoi ektodermiko]] bat barneratu, hustu eta uretrarekin bat egiten du → [[c:hobi nabikularra]] eta kanpoko zuloa. [[d:3. hilabetearen amaieran]] uretra inguruko ebaginazioetatik [[c:prostata]] (gizonak) eta [[c:guruin parauretralak]] (emakumeak).",
      fichas: [
        { id: "ganat15-uretra-eme", nombre: "Emakumeen uretra", que: "Uretra [[a:laburra]].", cifras: "[[n:~4 cm]].", donde: "Kanpoko zuloa [[a:baginaren bestibuluan]] (behin betiko sinu urogenitala).", deriva: "[[d:3. hilabetearen amaieran]]: [[c:guruin uretralak eta parauretralak]]." },
        { id: "ganat15-uretra-ar", nombre: "Gizonen uretra", que: "Zakilaren barruan luzatzen den uretra.", partes: "[[a:Prostatikoa]], [[a:mintzezkoa]] eta [[a:zakil-uretra]] (luzeena).", deriva: "[[d:3. hilabetearen amaieran]]: [[c:prostata]] (sistema genitaleko guruinik handiena)." },
        { id: "ganat15-nabikularra", nombre: "Hobi nabikularra", que: "Gizonen uretraren [[a:kanpoko zuloa]] dagoen zabalgunea.", origen: "Glandeko [[c:kordoi ektodermikoa]]: barneratu, hustu eta zakil-uretrarekin fusionatu.", clave: "Zakil-uretra [[g:ildo koronarioraino]] bakarrik iristen delako behar da." },
        { id: "ganat15-prepuzioa", nombre: "Prepuzioa", que: "Glandea babesten duen [[a:larruazala]].", origen: "Glandea inguratzen duen larruazal [[c:ektodermikoko]] alboko trenkadak, xixku bihurtu eta ireki." }
      ],
      iguales: {},
      datos: [
        ["Zenbat neurtzen du emakumeen uretrak gutxi gorabehera?", "[[n:~4 cm]].", ["~1 cm.", "~10 cm.", "~20 cm."]],
        ["Non irekitzen da emakumeen uretraren kanpoko zuloa?", "[[a:Baginaren bestibuluan]].", ["Gernu maskuriaren trigonoan.", "Hobi nabikularrean.", "Perineoan, uzkiaren atzean."]],
        ["Zein dira gizonen uretraren hiru atalak?", "[[a:Prostatikoa]], [[a:mintzezkoa]] eta [[a:zakil-uretra]].", ["Pelbianoa, falikoa eta nabikularra.", "Prostatikoa, pelbianoa eta glandularra.", "Mintzezkoa, koronarioa eta prepuziala."]],
        ["Noiz agertzen dira prostata eta guruin parauretralak sortzen dituzten ebaginazioak?", "[[d:3. hilabetearen amaieran]].", ["4. astean.", "7. astean.", "Jaiotzaren inguruan."]],
        ["Nondik sortzen da gizonen uretraren kanpoko atala (hobi nabikularra)?", "Glandeko [[c:kordoi ektodermikotik]].", ["Atal pelbianotik.", "Hodi mesonefrikotik.", "Urakotik."]],
        ["Noraino iristen da zakil-uretra kordoi ektodermikoa sortu aurretik?", "[[g:Ildo koronarioraino]].", ["Glandearen muturreraino.", "Prostataraino bakarrik.", "Prepuzioraino."]],
        ["Zergatik da ektodermikoa hodi endodermikoen kanpoko epitelioa (adib. uretra, ahoa)?", "Epitelio ektodermikoa [[a:errazago erregeneratzen]] delako (kanpoan arrisku gehiago).", ["Endodermoak ezin duelako hodirik eratu.", "Mesodermoak hala eskatzen duelako.", "Hormonak hobeto jariatzen dituelako."]]
      ]
    }
  ]
});
