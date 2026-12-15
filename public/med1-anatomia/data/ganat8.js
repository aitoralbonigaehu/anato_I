// Iturria: 8. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027).
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat8", numero: 8, titulo: "Hezur-sistema", fuente: "8. gaia (apunteak)",
  img: n => `media/ganat8-image${n}.jpg`,
  familias: [
    {
      id: "ganat8-jatorria", nombre: "Hezurren jatorria eta hezurtzapena", color: "blue",
      agente: "Mesodermo paraxiala · alboko mesodermoaren pareta orria · gandor neurala — mintzezkoa / endokondrala",
      logica: "Hezurrak hiru jatorritatik: [[c:mesodermo paraxiala]] (somitomeroak eta somitak → esklerotoma: ornoak, saihetsak), [[c:alboko mesodermoaren pareta orria]] (gorputz-adarrak, esternoia) eta [[c:gandor neurala]] (aurpegia eta neurokraneoaren aurrealdea). Hezurtzapena: [[a:mintzezkoa]] (zuzenean, kartilagorik gabe) edo [[a:endokondrala]] (lehenik kartilagozko eredua).",
      fichas: [
        { id: "ganat8-mintzezkoa", nombre: "Mintzezko hezurtzapena", que: "Mesenkimatik [[a:osteoblastoak]] eta hezurtzapen zentroak, [[g:kartilago etaparik gabe]].", otros: "Adib.: buru-gangako hezur lauak." },
        { id: "ganat8-endokondrala", nombre: "Hezurtzapen endokondrala", que: "Mesenkimatik lehenik [[a:kartilagozko eredua]], gero hezurtua.", otros: "Adib.: kondrokraneoa, gorputz-adarretako hezurrak." }
      ],
      iguales: {},
      datos: [
        ["Nondik datoz aurpegiko hezurrak?", "[[c:Gandor neuraletik]] sortutako mesenkimatik.", ["Mesodermo paraxialetik.", "Alboko mesodermoaren pareta orritik.", "Endodermotik."]],
        ["Zein hezurtzapen motak ez du kartilago etaparik?", "[[a:Mintzezkoak]].", ["Endokondralak.", "Bien artekoak.", "Epifisarioak."]]
      ]
    },
    {
      id: "ganat8-neurokraneoa", nombre: "Neurokraneoa: buru-ganga eta fontanelak", color: "teal",
      agente: "Buru-ganga (mintzezkoa): frontalak, parietalak, okzipitalaren eta lokiaren ezkatak · joskurak · fontanelak",
      logica: "[[a:Buru-ganga]]: [[a:mintzezko hezurtzapena]], hezur lau eta zapalak: [[a:2 frontal]], [[a:2 parietal]], [[a:okzipitalaren ezkata]] eta [[a:loki hezurraren ezkata]]. Tartean [[a:joskurak]] (ildo estuak) eta [[a:fontanelak]] (zabalagoak, 2 hezur baino gehiago elkartzean). Entzefaloa hazteko eta erditzean hezurrak gainjartzeko. [[g:Fontanelak joskurak baino lehenago]] ixten dira.",
      fichas: [
        { id: "ganat8-bregma", nombre: "Aurreko fontanela (Bregma)", donde: "[[a:Bi frontal eta bi parietalen]] artean.", cuando: "[[d:18. hilabetean]] ixten da." },
        { id: "ganat8-lambda", nombre: "Atzeko fontanela (Lambda)", donde: "[[a:Bi parietalen eta okzipitalaren ezkataren]] artean.", cuando: "[[d:1.-2. hilabetean]] ixten da." },
        { id: "ganat8-esfenoidala", nombre: "Aurre-alboko fontanela (esfenoidala)", donde: "Aurre-albokoa, [[a:esfenoidearen]] ondoan." },
        { id: "ganat8-mastoidea", nombre: "Atze-alboko fontanela (mastoidea)", donde: "Atze-albokoa, [[a:mastoidearen]] ondoan." },
        { id: "ganat8-joskurak", nombre: "Joskurak", que: "Bi hezur lauren arteko [[a:ehun konektibozko ildo estuak]].", clave: "Batzuk [[g:helduarora arte]] zabalik; fontanelak lehenago ixten dira." },
        { id: "ganat8-fontanelak", nombre: "Fontanelak (fontikuluak)", que: "[[a:Ehun konektibozko eskualde zabalagoak]], bi hezur baino gehiago elkartzen diren lekuetan.", cifras: "[[n:4]]: aurrekoa, atzekoa, aurre-albokoa eta atze-albokoa." }
      ],
      iguales: {},
      datos: [
        ["Noiz ixten da aurreko fontanela (Bregma)?", "[[d:18. hilabetean]].", ["1.-2. hilabetean.", "Jaiotzean.", "6 urtetan."]],
        ["Noiz ixten da atzeko fontanela (Lambda)?", "[[d:1.-2. hilabetean]].", ["18. hilabetean.", "Jaiotzean.", "6. hilabetean."]],
        ["Zein hezurren artean dago Lambda?", "[[a:Bi parietalen eta okzipitalaren ezkataren]] artean.", ["Bi frontal eta bi parietalen artean.", "Parietal, frontal eta esfenoidearen artean.", "Lokiaren ezkataren eta okzipitalaren artean."]],
        ["Zein hezurtzapen dute buru-gangako hezurrek?", "[[a:Mintzezkoa]].", ["Endokondrala.", "Mistoa, kartilagotik hasita.", "Pertikondrala."]],
        ["Zein ixten dira lehenago, joskurak ala fontanelak?", "[[a:Fontanelak]].", ["Joskurak.", "Aldi berean.", "Jaiotzean biak."]]
      ]
    },
    {
      id: "ganat8-kondrokraneoa", nombre: "Kondrokraneoa (garezur-oinarria)", color: "violet",
      agente: "Erdiko plaka (parakordalak, hipofisi kartilagoak, trenkada kranealak) · alboko plaka (kapsula periotikoa, hego tenporala, begizulo hegoa)",
      logica: "Neurokraneoaren [[a:oinaldea]], [[a:endokondrala]]. Erdiko plaka: [[a:kartilago parakordalak]] → okzipitalaren [[c:atal basilarra]]; [[a:hipofisi kartilagoak]] → [[c:esfenoidearen gorputza]]; [[a:trenkada kranealak]] → [[c:etmoidearen gorputza]]. Alboko plaka: [[a:kapsula periotikoa]] → [[c:harkaitz zatia eta mastoidea]]; [[a:hego tenporala]] → [[c:esfenoidearen hego nagusia]]; [[a:begizulo hegoa]] → [[c:hego txikiak]]. [[g:Hipofisi hodiaren aurrean gandor neurala, atzean mesodermo paraxiala]].",
      fichas: [
        { id: "ganat8-parakordalak", nombre: "Kartilago parakordalak", origen: "[[c:3 somita okzipital]] eta [[c:lehen somita zerbikalaren]] esklerotoma.", deriva: "[[c:Okzipitalaren atal basilarra]]." },
        { id: "ganat8-hipofisi-kart", nombre: "Hipofisi kartilagoak", donde: "Parakordalen [[a:aurrean]].", deriva: "[[c:Esfenoide hezurraren gorputza]] (hipofisi hodiarekin)." },
        { id: "ganat8-trenkada-kran", nombre: "Trenkada kranealak", donde: "Hipofisi kartilagoen [[a:aurrean]].", deriva: "[[c:Etmoide hezurraren gorputza]]." },
        { id: "ganat8-periotikoa", nombre: "Kapsula periotikoa", donde: "Alboko plakaren [[a:atzealdean]].", deriva: "[[c:Loki hezurraren harkaitz zatia]] (barneko belarria) eta [[c:mastoide apofisia]]." },
        { id: "ganat8-hego-tenp", nombre: "Hego tenporala", donde: "Alboko plakaren [[a:erdian]] (kapsula periotikoaren aurrean).", deriva: "[[c:Esfenoidearen hego nagusia]]." },
        { id: "ganat8-begizulo", nombre: "Begizulo hegoa", donde: "Hego tenporalaren [[a:aurrean]].", deriva: "[[c:Esfenoidearen hego txikiak]]." },
        { id: "ganat8-okzipitala", nombre: "Okzipitala (garondo-hezurra)", sinZerDa: true, partes: "[[a:Ezkata]] (buru-ganga, [[g:mintzezkoa]]) eta [[a:atal basilarra]] (oinaldea, [[g:endokondrala]]); tartean zulo okzipitala." }
      ],
      iguales: {},
      datos: [
        ["Zer sortzen da hipofisi kartilagoetatik?", "[[c:Esfenoidearen gorputza]].", ["Etmoidearen gorputza.", "Okzipitalaren atal basilarra.", "Esfenoidearen hego nagusia."]],
        ["Zer sortzen da kapsula periotikotik?", "[[c:Loki hezurraren harkaitz zatia]] eta mastoidea.", ["Esfenoidearen hego nagusia.", "Lokiaren ezkata.", "Etmoidearen gorputza."]],
        ["Nondik datoz kartilago parakordalak?", "[[c:3 somita okzipitalen eta lehen zerbikalaren]] esklerotomatik.", ["Gandor neuraletik.", "Lehen faringe arkutik.", "Notokordatik."]],
        ["Zein da hipofisi hodiaren atzeko garezur-hezurren jatorria?", "[[c:Mesodermo paraxiala]] (somitomeroak eta somita okzipitalak).", ["Gandor neurala.", "Alboko mesodermoa.", "Endodermoa."]],
        ["Zer sortzen da trenkada kranealetatik?", "[[c:Etmoidearen gorputza]].", ["Esfenoidearen gorputza.", "Sudur hezurrak.", "Esfenoidearen hego txikiak."]]
      ]
    },
    {
      id: "ganat8-errai-kraneoa", nombre: "Errai kraneoa (aurpegia)", color: "amber",
      agente: "1. arkua: maxilar prozesua (barra pterigopalatino karratua) eta barail prozesua (Meckel) · 2. arkua: Reichert",
      logica: "Aurpegiko hezurrak [[g:lehen 2 faringe arkuetako]] [[c:gandor neuraletik]] sortutako mesenkimatik (arkuetako mesodermotik muskuluak). Jaiotzean aurpegia txikia da: [[a:sinu paranasalak]] eta [[a:apofisi albeolarrak]] ez daude garatuta.",
      fichas: [
        { id: "ganat8-maxilar-pr", nombre: "Maxilar prozesua (1. arkua, dortsala)", partes: "Kartilagoa: [[a:barra pterigopalatino karratua]].", deriva: "Kartilagotik [[c:ingudea]]; inguruko mesenkimatik [[c:goiko maxilarra]], [[c:malarra (zigomatikoa)]] eta [[c:lokiaren ezkata]]." },
        { id: "ganat8-barail-pr", nombre: "Barail prozesua (1. arkua, bentrala)", partes: "Kartilagoa: [[a:Meckel kartilagoa]].", deriva: "Kartilagotik [[c:mailua]]; inguruko mesenkimatik [[c:baraila]] (beheko maxilarra)." },
        { id: "ganat8-reichert", nombre: "Reichert kartilagoa (2. arkua)", origen: "[[c:2. faringe arkuko]] mesenkima (gandor neurala).", deriva: "[[c:Estriboa]] (ointokia)." },
        { id: "ganat8-aurpegi-txikia", nombre: "Jaioberriaren aurpegi txikia", sinZerDa: true, clave: "[[a:Sinu paranasalak]] eta [[a:apofisi albeolarrak]] (hortzak) oraindik garatu gabe." }
      ],
      iguales: {},
      datos: [
        ["Nondik sortzen da mailua?", "[[c:Meckel kartilagotik]] (1. arkuko barail prozesua).", ["Reichert kartilagotik.", "Barra pterigopalatino karratutik.", "Kapsula periotikotik."]],
        ["Nondik sortzen da ingudea?", "[[c:Barra pterigopalatino karratutik]] (1. arkuko maxilar prozesua).", ["Meckel kartilagotik.", "Reichert kartilagotik.", "2. arkuko mesodermotik."]],
        ["Nondik sortzen da estriboa?", "[[c:Reichert kartilagotik]] (2. arkua).", ["Meckel kartilagotik.", "Barra pterigopalatino karratutik.", "3. faringe arkutik."]],
        ["Nondik sortzen da baraila (beheko maxilarra)?", "[[c:Meckel kartilagoaren inguruko mesenkimatik]].", ["Meckel kartilagotik zuzenean.", "Maxilar prozesutik.", "2. faringe arkutik."]],
        ["Zergatik du jaioberriak aurpegi txikia?", "[[a:Sinu paranasalak eta apofisi albeolarrak]] garatu gabe daudelako.", ["Maxilarra oraindik kartilagoa delako.", "Fontanelak zabalik daudelako.", "Faringe arkuak fusionatu ez direlako."]]
      ]
    },
    {
      id: "ganat8-gorputzadarrak", nombre: "Gorputz-adarretako hezurrak", color: "green",
      agente: "Erpineko ektodermo ertza → kartilagoak (6. astea) → zentroak (8. astea) → biraketa (8. astea) → zentro primarioak diafisian (12. astea)",
      logica: "Hasikinak: [[c:pareta orriko mesodermoa]] ektodermoz estalia; erpinean [[a:erpineko ektodermo ertza]]. Hatzak [[a:apoptosiz]]. [[d:6. astean]] kartilagoak ([[a:endokondrala]]); [[d:8. astean]] hezurtzapen zentroak. [[d:8. astean]] biraketak: goikoak [[a:90° kanpora]] (aurrean flexoreak), behekoak [[a:90° barrura]] (aurrean extensoreak). [[d:12. asterako]] [[a:zentro primarioak diafisian]]; epifisiak kartilago jaiotza arte, gero [[a:zentro sekundarioak]]; tartean [[a:metafisia]] (hazkuntza plaka).",
      fichas: [
        { id: "ganat8-ertza", nombre: "Erpineko ektodermo ertza", que: "Gorputz-adarren hastapenen erpinean dagoen [[a:ektodermoaren loditasuna]]." },
        { id: "ganat8-biraketa-goi", nombre: "Goiko gorputz-adarren biraketa", sinZerDa: true, como: "[[a:90° kanpora]] (albora).", cuando: "[[d:8. astean]].", clave: "Aurrean [[a:flexoreak]]; atzean eta albo [[a:extensoreak]]." },
        { id: "ganat8-biraketa-behe", nombre: "Beheko gorputz-adarren biraketa", sinZerDa: true, como: "[[a:90° barrura]] (erdialdera).", cuando: "[[d:8. astean]].", clave: "Aurrean [[a:extensoreak]]; atzean [[a:flexoreak]]." },
        { id: "ganat8-primarioak", nombre: "Hezurtzapen zentro primarioak", que: "[[a:Diafisian]] agertzen diren hezurtzapen zentroak.", cuando: "[[d:12. asterako]] hezur luze guztietan." },
        { id: "ganat8-sekundarioak", nombre: "Hezurtzapen zentro sekundarioak", que: "[[a:Epifisietan]] agertzen diren hezurtzapen zentroak.", cuando: "[[d:Jaio ondoren]]." },
        { id: "ganat8-metafisia", nombre: "Metafisia (hazkuntza plaka)", que: "Diafisiaren eta epifisiaren artean [[a:hezurtu gabe]] geratzen den eskualdea.", clave: "[[a:Luzetarako hazkuntza]] ahalbidetzen du; hazkuntza amaitzean desagertu eta diafisia eta epifisia fusionatzen dira. Hezur luzeek normalean 2; falangeek 1." }
      ],
      iguales: {},
      datos: [
        ["Noiz agertzen dira gorputz-adarretako lehen kartilagoak?", "[[d:6. astean]].", ["4. astean.", "8. astean.", "12. astean."]],
        ["Nolako biraketa egiten dute goiko gorputz-adarrek?", "[[a:90° kanpora]] (albora).", ["90° barrura.", "180°.", "Ez dute biratzen."]],
        ["Zein muskulu geratzen dira beheko gorputz-adarren aurrean biraketaren ondoren?", "[[a:Extensoreak]].", ["Flexoreak.", "Abduktoreak.", "Errotatzaileak."]],
        ["Noiz daude zentro primarioak hezur luze guztien diafisian?", "[[d:12. asterako]].", ["6. asterako.", "8. asterako.", "Jaiotzean."]],
        ["Zer ahalbidetzen du metafisiak?", "[[a:Luzetarako hazkuntza]].", ["Zabalerako hazkuntza bakarrik.", "Hezur-muinaren eraketa.", "Giltzaduren mugimendua."]],
        ["Zenbat hazkuntza plaka ditu falange batek?", "[[n:Bat]] (mutur bakarretik hazten da).", ["Bi.", "Hiru.", "Bat ere ez."]]
      ]
    },
    {
      id: "ganat8-ornoak", nombre: "Ornoak, diskoak eta makurdurak", color: "pink",
      agente: "Esklerotoma zutabea → birsegmentazioa → orno gorputza (segmentu artean) · notokorda → nukleo pulposoa",
      logica: "[[d:4. astean]] esklerotoma hodi neurala eta notokorda inguratzera migratzen da: [[a:mesenkima zutabea]]. [[a:Birsegmentazioa]]: segmentu baten behe-erdia eta azpikoaren goi-erdia fusionatu → [[a:orno gorputza]] ([[g:bi segmentutatik]]). Tarteko zeluletatik [[a:orno arteko diskoa]]. Notokorda orno gorputzetan desagertzen da, baina diskoan [[c:nukleo pulposoa]] bihurtzen da; inguruan [[c:eraztun fibrosoa]]. Miotomak eta nerbio espinalak ornoen artean geratzen dira.",
      fichas: [
        { id: "ganat8-orno-gorputza", nombre: "Orno gorputza", que: "Ornoaren aurreko (bentrala) atala.", origen: "[[g:Bi esklerotoma segmentutatik]]: baten behe-erdia + azpikoaren goi-erdia (birsegmentazioa)." },
        { id: "ganat8-nukleo", nombre: "Nukleo pulposoa", que: "Orno arteko diskoaren erdigunea.", origen: "[[c:Notokorda]] (diskoaren mailan ez da desagertzen)." },
        { id: "ganat8-eraztun", nombre: "Eraztun fibrosoa", que: "Orno arteko diskoaren ehun fibrosozko eraztuna.", origen: "[[c:Nukleo pulposoaren inguruko mesenkima]] (esklerotoma)." },
        { id: "ganat8-zifosia", nombre: "Zifosia (makurdura primarioa)", que: "[[a:Atzerantz ganbila]] den makurdura: toraxekoa eta sakrokoa.", cuando: "[[d:Jaio aurretik]]." },
        { id: "ganat8-lordosia", nombre: "Lordosia (makurdura sekundarioa)", que: "Lepoko lordosia ([[a:burua altxatzean]]) eta gerrikoa ([[a:ibiltzean]]).", cuando: "[[d:Jaio ondoren]]." }
      ],
      iguales: {},
      datos: [
        ["Nondik dator orno arteko diskoaren nukleo pulposoa?", "[[c:Notokordatik]].", ["Esklerotomatik.", "Miotomatik.", "Hodi neuraletik."]],
        ["Zenbat esklerotoma segmentutatik sortzen da orno gorputz bakoitza?", "[[n:Bitik]] (birsegmentazioa).", ["Batetik.", "Hirutik.", "Lautik."]],
        ["Zein makurdura dago jaio aurretik?", "[[a:Zifosia]] (toraxekoa eta sakrokoa).", ["Lepoko lordosia.", "Gerriko lordosia.", "Eskoliosia."]],
        ["Noiz agertzen da gerriko lordosia?", "[[a:Ibiltzen hastean]].", ["Burua altxatzean.", "Jaio aurretik.", "Nerabezaroan."]],
        ["Zer gertatzen zaio notokordari orno gorputzen mailan?", "[[g:Endekatu eta desagertu]] egiten da.", ["Nukleo pulposoa bihurtzen da.", "Eraztun fibrosoa bihurtzen da.", "Hezurtu egiten da."]]
      ]
    }
  ]
});
