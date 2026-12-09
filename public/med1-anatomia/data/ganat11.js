// Iturria: 11. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027).
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat11", numero: 11, titulo: "Zirkulazio-sistema II: bihotzaren trenkadak", fuente: "11. gaia (apunteak)",
  img: n => `media/ganat11-image${n}.jpg`,
  familias: [
    {
      id: "ganat11-mekanismoak", nombre: "Trenkadatzearen mekanismoak", color: "blue",
      agente: "27-37. egunak (4.-5. asteak) · endokardio kuxinak · pareta muskularren hazkuntza",
      logica: "Bihotzaren trenkadatzea [[d:27-37. egunetan]] ([[d:4.-5. asteetan]]). Bi mekanismo: [[a:endokardio kuxinak]] (almoadilatxoak: matrizea endokardioz estalia; bi aurrez aurre hazi eta fusionatu, edo bat kontrako paretaraino luzatu) eta [[a:bi pareta muskular]] hazi eta elkartzea (bentrikuluetan; trenkada ez-osoa).",
      fichas: [
        { id: "ganat11-kuxinak", nombre: "Endokardio kuxinak (almoadilatxoak)", que: "Barrunbe paretako [[a:goraguneak]]: erdian zelula kanpoko matrizea, endokardioz estalia.", clave: "Bi aurrez aurrekoak fusionatu edo bat kontrako paretaraino luzatu: [[a:trenkada]]." },
        { id: "ganat11-noiz", nombre: "Bihotzaren trenkadatzea", sinZerDa: true, cuando: "[[d:27-37. egunetan]] (4.-5. asteak)." }
      ],
      iguales: {},
      datos: [
        ["Noiz gertatzen da bihotzaren trenkadatzea?", "[[d:27-37. egunetan]] (4.-5. asteak).", ["21-23. egunetan.", "8-10. asteetan.", "3. hilabetean."]]
      ]
    },
    {
      id: "ganat11-aurikulak", nombre: "Aurikula arteko trenkada", color: "teal",
      agente: "Septum primum (ostium primum → ostium secundum) · septum secundum (zulo obala)",
      logica: "[[d:4. astearen amaieran]] aurikula komunaren sabaian [[a:septum primum]] (ilargi erdia) jaisten da erreten AB-rantz; behean [[a:ostium primum]] (kuxinek ixten dute), eta itxi aurretik goian [[a:ostium secundum]]. Haren [[g:eskuinean]] [[a:septum secundum]], behean [[a:zulo obala]]. Odolak bide [[a:laprana]] egiten du: zulo obala → ostium secundum. Jaiotzean ezkerreko presioak septum primuma secundumaren aurka bultzatzen du; [[n:% 20an]] fusioa ez da osoa.",
      fichas: [
        { id: "ganat11-primum", nombre: "Septum primum", que: "Aurikula komunaren [[a:sabaitik]] jaisten den lehen trenkada (ilargi erdia).", cuando: "[[d:4. astearen amaieran]].", clave: "Haren beheko atala [[a:zulo obalaren balbula]] bihurtzen da." },
        { id: "ganat11-ostium1", nombre: "Ostium primum", que: "[[a:Septum primumaren eta endokardio kuxinen]] arteko zuloa (behean).", clave: "Erreteneko [[a:kuxinen luzapenek]] ixten dute." },
        { id: "ganat11-ostium2", nombre: "Ostium secundum", que: "[[a:Septum primumaren goiko aldean]] agertzen den zuloa.", cuando: "Ostium primum itxi [[g:aurretik]]." },
        { id: "ganat11-secundum", nombre: "Septum secundum", que: "Septum primumaren [[a:eskuinaldean]] sortzen den bigarren trenkada, sabaitik.", clave: "Septum spuriumarekin eta ezkerreko zain balbularekin fusionatzen da; behean [[a:zulo obala]] du." },
        { id: "ganat11-obala", nombre: "Zulo obala", que: "[[a:Septum secundumaren beheko aldeko]] zuloa.", clave: "Jaiotzean septum primuma haren aurka bultzatuta ixten da (1. urtean zehar); [[n:% 20an]] ez da guztiz ixten." }
      ],
      iguales: {},
      datos: [
        ["Zein zulo dago septum secundumean?", "[[a:Zulo obala]].", ["Ostium secundum.", "Ostium primum.", "Bentrikulu arteko zulo primarioa."]],
        ["Zein zulo dago septum primumaren goiko aldean?", "[[a:Ostium secundum]].", ["Ostium primum.", "Zulo obala.", "Zulo sinoaurikularra."]],
        ["Non sortzen da septum secundum?", "Septum primumaren [[g:eskuinaldean]].", ["Septum primumaren ezkerraldean.", "Erreten aurikulubentrikularrean.", "Ezkerreko aurikularen atzeko paretan."]],
        ["Zergatik ixten da zulo obala jaiotzean?", "[[a:Ezkerreko aurikulako presioa]] handitzen delako (birika zirkulazioa).", ["Eskuineko aurikulako presioa handitzen delako.", "Hodi arteriosoa ixten delako.", "Septum secundum desagertzen delako."]],
        ["Zein ehunekotan ez da aurikula arteko trenkada guztiz fusionatzen?", "[[n:% 20]].", ["% 2.", "% 50.", "% 80."]]
      ]
    },
    {
      id: "ganat11-ezk-aurikula", nombre: "Ezkerreko aurikula eta birika zainak", color: "violet",
      agente: "Birika zain primitiboa → 4 birika zain → atzeko pareta lisoa",
      logica: "Hasierako ezkerreko aurikularen atzeko paretatik [[a:birika zain primitiboa]] ateratzen da, [[n:4 adarretan]] banatzen da eta paretan inkorporatzen da: [[c:ezkerreko aurikularen atzeko pareta lisoa]]. Gainerakoa (atal trabekulatua, belarritxoa) hasierako ezkerreko aurikulatik.",
      fichas: [
        { id: "ganat11-birika-zain", nombre: "Birika zain primitiboa", que: "Hasierako ezkerreko aurikularen [[a:atzeko paretako]] ebaginazioa, 4 birika zaintan adarkatzen dena.", deriva: "Inkorporatuta: [[c:ezkerreko aurikularen atzeko pareta lisoa]]." },
        { id: "ganat11-ezk-has", nombre: "Hasierako ezkerreko aurikula", deriva: "Ezkerreko aurikularen [[c:atal trabekulatua]] eta [[c:belarritxoa]] (muskulu pektineoak)." }
      ],
      iguales: {},
      datos: [
        ["Nondik sortzen da ezkerreko aurikularen atzeko pareta lisoa?", "[[c:Birika zainak inkorporatuta]].", ["Zain-sinuaren ezkerreko luzapenetik.", "Hasierako ezkerreko aurikulatik.", "Septum primumetik."]],
        ["Zenbat birika zain sortzen dira birika zain primitibotik?", "[[n:4]] (bi birika bakoitzeko).", ["2.", "1.", "6."]]
      ]
    },
    {
      id: "ganat11-ab", nombre: "Erreten aurikulubentrikularra eta balbulak", color: "amber",
      agente: "4 kuxin → septum intermedium → bi zulo AB · trikuspidea / mitrala · soka tendinosoak",
      logica: "Erretena [[a:plano frontalean]] dago eta [[g:eskuinera]] mugitzen da. Inguruan [[n:4 endokardio kuxin]] (goikoa, behekoa, eskuinekoa, ezkerrekoa). Goikoa eta behekoa fusionatu: [[a:septum intermedium]] → bi [[a:zulo aurikulubentrikular]]. Balbulak bentrikuluen [[c:miokardiotik]] (odolak mehetuta): eskuinean [[a:trikuspidea]] (3 erpin), ezkerrean [[a:mitrala]] (2). Erpinak [[a:soka tendinosoen]] bidez [[a:muskulu papilarrei]] lotuak (3 maila).",
      fichas: [
        { id: "ganat11-intermedium", nombre: "Septum intermedium", que: "Erreten AB-ko [[a:goiko eta beheko endokardio kuxinak]] fusionatzean sortzen den trenkada.", deriva: "Erretena [[c:eskuineko eta ezkerreko zulo aurikulubentrikularretan]] banatzen du." },
        { id: "ganat11-trikuspidea", nombre: "Balbula trikuspidea", donde: "[[a:Eskuineko zulo aurikulubentrikularrean]].", partes: "[[n:3 erpin]].", origen: "[[c:Bentrikuluaren miokardioa]] (kuxinetatik sortutako mesenkima goraguneak)." },
        { id: "ganat11-mitrala", nombre: "Balbula mitrala (bikuspidea)", donde: "[[a:Ezkerreko zulo aurikulubentrikularrean]].", partes: "[[n:2 erpin]].", origen: "[[c:Bentrikuluaren miokardioa]]." },
        { id: "ganat11-sokak", nombre: "Soka tendinosoak", que: "Balbetako erpinak [[a:muskulu papilarrei]] lotzen dizkieten sokak (hasieran muskularrak, gero tendinosoak).", partes: "[[n:3 mota]]: lehen, bigarren eta hirugarren mailakoak." }
      ],
      iguales: {},
      datos: [
        ["Zerk banatzen du erreten aurikulubentrikularra bi zulotan?", "[[a:Septum intermedium-ek]] (goiko eta beheko kuxinak fusionatuta).", ["Septum primumak.", "Bentrikulu arteko trenkada muskularrak.", "Arteria konoaren trenkadak."]],
        ["Zenbat erpin ditu balbula mitralak?", "[[n:2]].", ["3.", "4.", "1."]],
        ["Nondik sortzen dira balbula aurikulubentrikularrak?", "[[c:Bentrikuluen miokardiotik]].", ["Endokardio kuxinetatik zuzenean.", "Enbor arteriosotik.", "Gandor neuraletik."]],
        ["Zenbat endokardio kuxin agertzen dira erreten aurikulubentrikularraren inguruan?", "[[n:4]]: goikoa, behekoa, eskuinekoa eta ezkerrekoa.", ["2: goikoa eta behekoa.", "3.", "6."]],
        ["Zein planotan dago erreten aurikulubentrikularra?", "[[a:Plano frontalean]] (koronalean).", ["Plano horizontalean.", "Plano sagitalean.", "Zeharkako planoan."]]
      ]
    },
    {
      id: "ganat11-bentrikuluak", nombre: "Bentrikulu arteko trenkada", color: "green",
      agente: "Trenkada muskularra (paretak hazita) + mintzezko atala (arteria konoaren trenkadaren beheko luzapena)",
      logica: "[[d:4. astearen bukaeran]] bentrikuluetan muskulu trenkadak eta muskulu papilarrak. Bi paretak hazi eta [[a:trenkada muskularra]] sortzen da, [[g:ez-osoa]]: goian komunikazioa. [[a:Mintzezko atala]] [[c:arteria konoaren trenkadaren beheko luzapenetik]] dator (trenkada muskularrarekin eta beheko kuxinarekin fusionatuta): bentrikuluak guztiz banatuta. Eskuineko bentrikulua ezkerrekoa baino [[a:aurrerago]].",
      fichas: [
        { id: "ganat11-muskularra", nombre: "Bentrikulu arteko trenkada muskularra", que: "Bi bentrikuluen pareta muskularrak hazi eta elkartzean sortzen den trenkada.", clave: "[[g:Ez da osoa]]: goiko aldetik bentrikuluak komunikatuta jarraitzen dute." },
        { id: "ganat11-mintzezkoa", nombre: "Bentrikulu arteko mintzezko atala", que: "Bentrikuluak [[a:guztiz banatzen]] dituen trenkadaren atala.", origen: "[[c:Arteria konoaren trenkadaren beheko luzapena]] (trenkada muskularrarekin eta beheko kuxinarekin fusionatuta)." }
      ],
      iguales: {},
      datos: [
        ["Nondik dator bentrikulu arteko trenkadaren mintzezko atala?", "[[c:Arteria konoaren trenkadaren beheko luzapenetik]].", ["Septum primumetik.", "Bentrikuluen pareta muskularretatik.", "Enbor arteriosoaren goiko aldetik."]],
        ["Zein bentrikulu dago aurrerago?", "[[a:Eskuinekoa]].", ["Ezkerrekoa.", "Biak plano berean.", "Ezkerrekoa, pixka bat gorago."]]
      ]
    },
    {
      id: "ganat11-bulbarra", nombre: "Arteria konoa, enbor arteriosoa eta balbula semilunarrak", color: "pink",
      agente: "Konoaren trenkada (laprana) → infundibuluak · trenkada aortiko-pulmonarra (kiribila) → aorta eta birika arteria",
      logica: "[[a:Arteria konoan]] bi kuxin (atze-eskuina eta aurre-ezkerra) fusionatu: trenkada [[a:laprana]]. Aurre-eskuineko espazioa = [[c:eskuineko infundibulua]] (birika arteria); atze-ezkerrekoa = [[c:ezkerreko infundibulua]] (aorta). [[a:Enbor arteriosoan]] [[a:trenkada aortiko-pulmonarra]], [[g:kiribila]]: behean birika aurrean, erdian parean (aorta eskuinean), goian aorta aurrean. [[a:Balbula semilunarrak]] (3 balba) kuxinetatik; aortako sinuetatik [[c:arteria koronarioak]].",
      fichas: [
        { id: "ganat11-kono-trenkada", nombre: "Arteria konoaren trenkada", que: "Konoaren [[a:atze-eskuineko eta aurre-ezkerreko]] kuxinak fusionatzean sortzen den trenkada laprana.", deriva: "[[c:Eskuineko infundibulua]] (aurre-eskuinean, birika arteria) eta [[c:ezkerreko infundibulua]] (atze-ezkerrean, aorta); beheko luzapena: bentrikulu arteko mintzezko atala." },
        { id: "ganat11-aortikopulm", nombre: "Trenkada aortiko-pulmonarra", que: "Enbor arteriosoan sortzen den [[a:kiribil formako]] trenkada.", deriva: "[[c:Aorta]] (ezkerreko infundibuluarekin) eta [[c:birika arteria]] (eskuinekoarekin).", clave: "Hurbilean [[a:birika aurrean]]; erdian parean (aorta eskuinean); urrunean [[a:aorta aurrean]]." },
        { id: "ganat11-semilunarrak", nombre: "Balbula semilunarrak", que: "Aortaren eta birika arteriaren hasierako zatietako balbulak, [[a:enara kabi]] formako balbekin.", origen: "[[c:Endokardio kuxinak]].", partes: "[[n:3 balba]]: aortan bi alboko eta atzeko bat; birikan bi alboko eta aurreko bat." },
        { id: "ganat11-koronarioak", nombre: "Arteria koronarioak", que: "Aortaren [[a:lehen adarrak]]: miokardioa irrigatzen dute.", donde: "Aorta balbularen [[a:eskuineko eta ezkerreko balben sinuetatik]]." }
      ],
      iguales: {},
      datos: [
        ["Zein formatakoa da enbor arteriosoko trenkada aortiko-pulmonarra?", "[[g:Kiribila]] (espirala).", ["Zuzena eta sagitala.", "Zeharkakoa maila guztietan.", "Ilargi erdikoa."]],
        ["Enbor arteriosoaren hurbileko atalean, zein dago aurrerago?", "[[a:Birika arteria]].", ["Aorta.", "Parean daude.", "Arteria koronarioak."]],
        ["Zein infundibulutatik irteten da aorta?", "[[a:Ezkerreko bentrikuluaren infundibulutik]].", ["Eskuineko bentrikuluaren infundibulutik.", "Ezkerreko bentrikuluaren atal trabekulatutik.", "Enbor arteriosoaren eskuineko aldetik."]],
        ["Zenbat balba ditu balbula semilunar bakoitzak?", "[[n:3]].", ["2.", "4.", "1."]],
        ["Nondik irteten dira arteria koronarioak?", "Aorta balbularen [[a:eskuineko eta ezkerreko balben sinuetatik]].", ["Aorta arkutik.", "Birika arteriatik.", "Aortaren atzeko balbatik."]],
        ["Nondik sortzen dira balbula semilunarrak?", "[[c:Endokardio kuxinetatik]].", ["Bentrikuluen miokardiotik.", "Gandor neuraletik zuzenean.", "Muskulu papilarretatik."]]
      ]
    }
  ]
});
