// Iturria: 3. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027).
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat3", numero: 3, titulo: "Garapenaren hirugarren astea", fuente: "3. gaia (apunteak)",
  img: n => `media/ganat3-image${n}.jpg`,
  familias: [
    {
      id: "ganat3-gastrulazioa", nombre: "Gastrulazioa: hiru orriko ernetze diskoa", color: "blue",
      agente: "Ildo primitiboa · nodo primitiboa (Hensen) · inbaginazioa → ektodermoa, mesodermoa, endodermoa",
      logica: "[[d:15-16. egunetan]] epiblastoaren alde kaudalean [[a:ildo primitiboa]] agertzen da, eta haren alde zefalikoan [[a:nodo primitiboa]] (Hensen). Zelula epiblastikoak [[a:inbaginatzen]] dira: batzuek hipoblastoa ordezkatu eta [[c:endodermoa]] sortzen dute; beste batzuek bien artean [[c:enbrioi barruko mesodermoa]]; geratzen direnak [[c:ektodermoa]] dira. [[g:Hiru geruzak epiblastotik]] datoz.",
      fichas: [
        { id: "ganat3-ildo", nombre: "Ildo (lerro) primitiboa", que: "Epiblastoaren [[a:alde kaudaleko erdigunean]] agertzen den marra, gero ildo bihurtzen dena.", cuando: "[[d:15-16. egunetan]] (3. astearen hasiera).", clave: "Bertatik [[a:inbaginatzen]] dira zelula epiblastikoak." },
        { id: "ganat3-nodo", nombre: "Nodo primitiboa (Hensen-en nodoa)", que: "Ildo primitiboaren [[a:alde zefalikoko goragune txikia]], hobi primitiboarekin.", clave: "Enbrioiaren ardatzak markatzen ditu: zefalikoa/kaudala eta dortsala/bentrala. Bertatik inbaginatzen dira [[c:lamina prekordala]] eta [[c:notokorda]] sortuko dituzten zelulak." },
        { id: "ganat3-endodermoa", nombre: "Endodermoa", que: "Behean geratzen den geruza berria.", origen: "[[c:Zelula epiblastiko migratorioak]], [[g:hipoblastoko zelulak ordezkatuz]]." },
        { id: "ganat3-mesodermoa", nombre: "Enbrioi barruko mesodermoa", que: "[[a:Epiblastoaren eta endodermoaren artean]] kokatzen den geruza.", origen: "[[c:Zelula epiblastiko migratorioak]], ildo primitibotik inbaginatuak.", fallo: "[[g:Ez nahastu enbrioi kanpoko mesodermoarekin]] (2. astekoa, bitelo zakutik); diskoaren alboko ertzetan jarraiak dira." },
        { id: "ganat3-ektodermoa", nombre: "Ektodermoa", que: "Goiko geruza.", origen: "[[c:Epiblastoan geratzen diren zelulak]] (inbaginatzen ez direnak)." }
      ],
      iguales: {},
      datos: [
        ["Noiz hasten da gastrulazioa?", "[[d:15-16. egunetan]] (3. astearen hasieran).", ["8. egunean.", "13. egunean.", "4. astearen bukaeran."]],
        ["Nondik datoz hiru orriko diskoaren hiru geruzak?", "[[c:Epiblastotik]].", ["Hipoblastotik.", "Trofoblastotik.", "Epiblastotik (ektodermoa) eta hipoblastotik (endodermoa)."]],
        ["Zer gertatzen zaie hipoblastoko zelulei gastrulazioan?", "[[g:Zelula epiblastikoek ordezkatzen]] dituzte (endodermoa).", ["Endodermo bihurtzen dira.", "Mesodermo bihurtzen dira.", "Amnioblasto bihurtzen dira."]],
        ["Non agertzen da ildo primitiboa?", "Epiblastoaren [[a:alde kaudaleko erdigunean]].", ["Epiblastoaren alde zefalikoan.", "Hipoblastoan.", "Mintz bukofaringeoan."]],
        ["Zer markatzen du nodo primitiboak?", "Enbrioiaren [[a:ardatzak]]: zefalikoa/kaudala eta dortsala/bentrala.", ["Karenaren kokapena.", "Bihotzaren posizioa bakarrik.", "Sexua."]]
      ]
    },
    {
      id: "ganat3-mintzak", nombre: "Mesodermorik gabeko mintzak eta alantoidea", color: "teal",
      agente: "Mintz bukofaringeoa (zefalikoa) · kloaka mintza (kaudala) · alantoidea",
      logica: "Bi lekutan ektodermoa eta endodermoa [[g:itsatsita]] daude, mesodermorik gabe: [[a:mintz bukofaringeoa]] (zefalikoa) eta [[a:kloaka mintza]] (kaudala). Mesodermorik ez dagoenez, ez dago odol hodirik; zelulak endekatu eta [[c:digestio-aparatuaren sarrera eta irteera zuloak]] sortzen dira.",
      fichas: [
        { id: "ganat3-bukofaringeoa", nombre: "Mintz bukofaringeoa (oro-faringeoa)", que: "Ektodermoa eta endodermoa itsatsita, [[g:mesodermorik gabe]].", donde: "Diskoaren [[a:alde zefalikoan]].", deriva: "[[c:Digestio-aparatuaren sarrera zuloa]] (ahoa)." },
        { id: "ganat3-kloaka", nombre: "Kloaka mintza", que: "Ektodermoa eta endodermoa itsatsita, [[g:mesodermorik gabe]].", donde: "Diskoaren [[a:alde kaudalean]].", cuando: "[[d:16. egunean]].", deriva: "[[c:Digestio-aparatuaren irteera zuloa]]." },
        { id: "ganat3-alantoidea", nombre: "Alantoidea", que: "[[a:Bitelo zakuaren atzeko paretako]] dibertikulua.", cuando: "[[d:16. egunean]] (kloaka mintzarekin batera).", donde: "[[a:Finkapen pedikuluaren]] enbrioi kanpoko mesodermoan." }
      ],
      iguales: {},
      datos: [
        ["Zergatik bihurtzen dira zulo mintz bukofaringeoa eta kloaka mintza?", "[[g:Mesodermorik ez]] dagoenez ez dago odol hodirik eta zelulak endekatzen dira.", ["Notokordak induzitzen dituelako.", "Endodermoak digeritzen dituelako.", "Amnios likidoaren presioagatik."]],
        ["Nondik ateratzen da alantoidea?", "[[a:Bitelo zakuaren atzeko paretatik]].", ["Amnios barrunbetik.", "Korion plakatik.", "Ildo primitibotik."]]
      ]
    },
    {
      id: "ganat3-notokorda", nombre: "Lamina prekordala eta notokorda", color: "violet",
      agente: "Nodo primitiboa → lamina prekordala → zelula prenotokordalak → notokorda-plaka → notokorda",
      logica: "Nodo primitibotik inbaginatzen diren lehen zelulek [[a:lamina prekordala]] eratzen dute (mintz bukofaringeoaren alde kaudalean). Gero [[a:zelula prenotokordalak]]: endodermoan tartekatu ([[a:notokorda-plaka]]), askatu eta [[a:notokorda]] osatzen dute, nodo primitibotik lamina prekordaleraino. [[g:Nodotik behera ez dago notokordarik]]. Biak [[g:nerbio-sistemaren induktoreak]] dira.",
      fichas: [
        { id: "ganat3-prekordala", nombre: "Lamina (plaka) prekordala", que: "Mesodermoz osatutako zelula multzoa.", origen: "[[c:Nodo primitibotik]] inbaginatzen diren lehen zelula epiblastikoak.", donde: "[[a:Mintz bukofaringeoaren alde kaudalean]].", clave: "[[g:Nerbio-sistemaren induktorea]]." },
        { id: "ganat3-notokorda", nombre: "Notokorda", que: "Erdiko marran, ektodermoaren eta endodermoaren artean dagoen zelula-zutabea.", origen: "[[c:Zelula prenotokordalak]] (nodo primitibotik), notokorda-plakatik askatuta.", donde: "[[a:Nodo primitibotik lamina prekordaleraino]]; nodotik behera ez dago.", clave: "[[g:Nerbio-sistemaren induktorea]]: gabe ez da nerbio-sistema garatzen." },
        { id: "ganat3-notoplaka", nombre: "Notokorda-plaka", que: "[[a:Endodermoko zelulen artean tartekatutako]] zelula prenotokordalak.", deriva: "Askatu eta [[c:notokorda]] osatzen dute." },
        { id: "ganat3-neuroenterikoa", nombre: "Hodi neuroenterikoa", que: "[[a:Amnios barrunbea eta bitelo zakua]] komunikatzen dituen behin-behineko hodia.", donde: "[[a:Hobitxo primitiboan]] hasten da.", clave: "Notokorda osatzean [[g:ixten]] da." }
      ],
      iguales: {},
      datos: [
        ["Zein egiturak dira nerbio-sistemaren induktoreak?", "[[a:Notokorda eta lamina prekordala]].", ["Ildo primitiboa eta alantoidea.", "Kloaka mintza eta mintz bukofaringeoa.", "Somitoak."]],
        ["Nondik nora hedatzen da notokorda?", "[[a:Nodo primitibotik lamina prekordaleraino]].", ["Mintz bukofaringeotik kloaka mintzeraino.", "Nodo primitibotik kloaka mintzeraino.", "Lamina prekordaletik mintz bukofaringeoraino."]],
        ["Zer komunikatzen du hodi neuroenterikoak?", "[[a:Amnios barrunbea eta bitelo zakua]].", ["Korion barrunbea eta amnios barrunbea.", "Bitelo zakua eta alantoidea.", "Lakuak eta sinusoideak."]],
        ["Nondik datoz zelula prenotokordalak?", "[[c:Hobitxo (nodo) primitibotik]].", ["Ildo primitiboaren alde kaudaletik.", "Hipoblastotik.", "Enbrioi kanpoko mesodermotik."]]
      ]
    },
    {
      id: "ganat3-hazkuntza", nombre: "Diskoaren hazkuntza eta ardatzak", color: "amber",
      agente: "Garapen zefalokaudala · tolespenak · polaritatea",
      logica: "Gastrulazioa [[g:ez da disko osoan aldi berean]]: alde kranealean 3. astearen erdirako hiru geruzak daude eta bereizte-prozesua hasten da; alde kaudalean [[d:4. astearen bukaerara arte]] jarraitzen du. Horregatik diskoa [[a:kranealean zabalagoa]] da eta garapena [[a:zefalokaudala]] da. Ardatzak (kraneo-kaudala, dortso-bentrala, lateralitatea) ezarrita daude.",
      fichas: [
        { id: "ganat3-zefalokaudala", nombre: "Garapen zefalokaudala", sinZerDa: true, que: "Organoak [[a:alde zefalikotik]] hasten dira eratzen eta beranduago kaudaletik; diskoa kranealean zabalagoa da.", cuando: "Alde kaudalean gastrulazioak [[d:4. astearen bukaerara arte]] jarraitzen du." },
        { id: "ganat3-tolespenak", nombre: "Diskoaren tolespenak", sinZerDa: true, como: "[[a:Tolespen zefalokaudala]] (kraneala eta kaudala aurrealdetik hurbiltzen dira) eta [[a:alboko tolespena]] (ertzak aurrerantz).", clave: "Alboko tolesturarekin enbrioiaren [[a:aurreko pareta]] eratzen da." },
        { id: "ganat3-enbrioi-aroa", nombre: "Enbrioi aroaren hasiera", sinZerDa: true, cuando: "Klasikoki [[d:3. astetik 8. astera]]; gaur egun [[g:ernalkuntzatik]] hasten dela kontsideratzen da.", clave: "Morula eta blastozisto garaietan zelulek jada geneen araberako funtzio eta posizioak dituzte: lehen astean sortzetiko malformazioak egon daitezke." }
      ],
      iguales: {},
      datos: [
        ["Noiz arte jarraitzen du gastrulazioak alde kaudalean?", "[[d:4. astearen bukaerara]] arte.", ["3. astearen erdira arte.", "16. egunera arte.", "8. astera arte."]],
        ["Zergatik da diskoa alde kranealean zabalagoa?", "Gastrulazioa eta organoen eraketa [[a:alde kranealean hasten]] direlako.", ["Notokorda alde kaudalean bakarrik dagoelako.", "Alantoidea han dagoelako.", "Bitelo zakua alde kranealean dagoelako."]]
      ]
    },
    {
      id: "ganat3-biloxkak", nombre: "Biloxkak eta karena muga", color: "pink",
      agente: "Primarioa (13. eguna) → sekundarioa (3. astearen erdia) → tertziarioa (3. astearen amaiera)",
      logica: "[[a:Biloxka primarioa]]: zitotrofoblastoa + sinzitioa. [[a:Sekundarioa]]: korion plakako [[c:enbrioi kanpoko mesodermoa]] sartzen da erdira. [[a:Tertziarioa]]: mesodermo horretan [[c:odol hodiak]] garatzen dira. Amaren odola biloxka arteko espazioan (lakuetan) dago eta enbrioiarena biloxken hodietan: [[g:ez dira inoiz nahasten]] ([[a:karena muga]]).",
      fichas: [
        { id: "ganat3-biloxka-sek", nombre: "Biloxka sekundarioa", que: "Erdian [[a:enbrioi kanpoko mesodermoa]], inguruan zitotrofoblastoa eta kanpoan sinzitiotrofoblastoa.", cuando: "[[d:3. astearen erdian]]." },
        { id: "ganat3-biloxka-ter", nombre: "Biloxka tertziarioa (behin betikoa)", que: "Erdian [[a:odol hodiak]] (enbrioi kanpoko mesodermotik), inguruan zitotrofoblastoa eta sinzitiotrofoblastoa.", cuando: "[[d:3. astearen amaieran]].", otros: "Enborrezko edo aingurazko biloxkak: korion plakatik endometrioraino; haien adarrak biloxka askeak dira." },
        { id: "ganat3-karena-muga", nombre: "Karena muga", que: "Biloxka tertziarioen paretako [[a:zelula geruzak]], amaren eta enbrioiaren odolaren artean.", clave: "Bi odolak [[g:ez dira inoiz nahasten]]; trukeak (gasak, elikagaiak, metabolitoak) muga honetan." },
        { id: "ganat3-zorroa", nombre: "Zitotrofoblastoaren kanpoko zorroa", que: "Zitotrofoblastoak sinzitioa zeharkatu eta [[a:kanpotik inguratzen]] duenean osatzen duen zorroa.", cuando: "[[d:3. astearen amaieran]].", clave: "Trofoblastoa sendo lotzen du [[a:dezidua basalari]]." }
      ],
      iguales: {},
      datos: [
        ["Zer du biloxka sekundarioak erdigunean?", "[[a:Enbrioi kanpoko mesodermoa]] (korion plakatik).", ["Zitotrofoblastoa.", "Odol hodiak.", "Sinzitiotrofoblastoa."]],
        ["Noiz agertzen dira biloxka tertziarioak?", "[[d:3. astearen amaieran]].", ["13. egunean.", "3. astearen erdian.", "4. astean, bihotza taupaka hastean."]],
        ["Nondik datoz biloxka tertziarioetako odol hodiak?", "[[c:Enbrioi kanpoko mesodermotik]].", ["Zitotrofoblastotik.", "Amaren sinusoideetatik.", "Enbrioi barruko mesodermotik."]],
        ["Nahasten al dira amaren eta enbrioiaren odolak?", "[[g:Ez]]: karena muga beti dago tartean.", ["Bai, biloxka arteko espazioan.", "Bai, 4. astetik aurrera.", "Bakarrik zilbor-hestean."]],
        ["Zein geruza dago amaren endometrioarekin kontaktuan 3. astearen amaieran?", "[[a:Zitotrofoblastoaren kanpoko zorroa]].", ["Sinzitiotrofoblastoa.", "Korion plaka.", "Enbrioi kanpoko mesodermoa."]]
      ]
    }
  ]
});
