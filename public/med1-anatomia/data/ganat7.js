// Iturria: 7. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027).
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat7", numero: 7, titulo: "Gorputzaren barrunbeak", fuente: "7. gaia (apunteak)",
  img: n => `media/ganat7-image${n}.jpg`,
  familias: [
    {
      id: "ganat7-septum", nombre: "Septum transversum eta zelomaren banaketa", color: "blue",
      agente: "Enbrioi barruko zeloma → septum transversum → hasierako perikardio barrunbea (goian) + peritoneo barrunbea (behean)",
      logica: "[[d:4. astean]], lepo mailan ([[n:C3-C5]]), bihotz hodiaren inguruko errai orritik [[a:septum transversum]] agertzen da. Zeloma [[g:partzialki]] banatzen du: goian [[a:hasierako perikardio barrunbea]], behean [[a:peritoneo barrunbea]]. Bi atalak [[a:erreten perikardioperitonealen]] bidez komunikatuta geratzen dira (septumaren atze-alboetan).",
      fichas: [
        { id: "ganat7-septum", nombre: "Septum transversum", que: "Lepo mailan agertzen den [[a:trenkada horizontala]] (mesenkima).", origen: "[[c:Bihotz hodiaren inguruko errai orria]] (alboko mesodermoa).", cuando: "[[d:4. astean]].", donde: "[[n:C3, C4 eta C5]] mailan.", deriva: "Diafragmaren [[c:zentro tendinosoa]] (frenikoa)." },
        { id: "ganat7-erretenak", nombre: "Erreten perikardioperitonealak", que: "Septumaren [[a:atze-alboetako]] kanalak: hasierako perikardio barrunbea eta peritoneo barrunbea komunikatzen dituzte.", cuando: "[[d:7. astean]] ixten dira, mintz pleuroperitonealekin.", clave: "[[g:Ezkerrekoa handiagoa]]: diafragmaren hernia gehienak handik." },
        { id: "ganat7-perikardio-has", nombre: "Hasierako perikardio barrunbea", que: "Septum transversumaren [[a:gaineko]] zeloma atala.", deriva: "[[c:Bi pleura barrunbe]] eta [[c:behin betiko perikardio barrunbea]]." },
        { id: "ganat7-peritoneo", nombre: "Peritoneo barrunbea", que: "Septum transversumaren [[a:azpiko]] zeloma atala; [[g:ez du abdomen osoa betetzen]].", partes: "[[a:Paretako peritoneoa]], [[a:errai peritoneoa]] eta bien arteko lotura: [[a:mesenterio dortsala]]." }
      ],
      iguales: {},
      datos: [
        ["Nondik sortzen da septum transversum?", "[[c:Bihotz hodiaren inguruko errai orritik]].", ["Somita zerbikaletatik.", "Bitarteko mesodermotik.", "Aurreko hestearen endodermotik."]],
        ["Zein mailatan agertzen da septum transversum?", "[[n:C3-C5]] mailan (lepoan).", ["T7 mailan.", "T12 mailan.", "L1-L3 mailan."]],
        ["Noiz agertzen da septum transversum?", "[[d:4. astean]].", ["2. astean.", "7. astean.", "3. hilabetean."]],
        ["Zein erreten perikardioperitoneal da handiagoa?", "[[g:Ezkerrekoa]] (hernia diafragmatiko gehienak handik).", ["Eskuinekoa.", "Biak berdinak.", "Aurrekoa."]]
      ]
    },
    {
      id: "ganat7-peritoneoa", nombre: "Peritoneo barruko, kanpoko eta atzeko egiturak", color: "teal",
      agente: "Peritoneo barrukoak (hestea) · kanpokoak (giltzurrunak, aorta, kaba) · atzekoak (duodenoa, goranzko eta beheranzko kolona)",
      logica: "Hestetik sortutako organoak hasieran [[a:errai peritoneoz]] inguratuta daude: [[a:peritoneo barrukoak]]. Peritoneoz kanpo daude [[a:giltzurrunak]] (bitarteko mesodermotik), [[a:aorta abdominala]] eta [[a:beheko kaba]]. Batzuk posizioz aldatu, mesenterioa paretako peritoneoarekin fusionatu (biak desagertuz) eta [[a:peritoneo atzeko]] bihurtzen dira: [[a:duodenoa]], [[a:goranzko eta beheranzko kolona]].",
      fichas: [
        { id: "ganat7-barrukoak", nombre: "Peritoneo barruko egiturak", sinZerDa: true, que: "Peritoneo barrunbean dauden organoak, [[a:hestetik sortuak]] eta errai peritoneoz inguratuak.", otros: "Aurreko hestearen urrutiko atala, erdiko hestea eta atzeko hestea ([[g:ondestea izan ezik]])." },
        { id: "ganat7-kanpokoak", nombre: "Peritoneo kanpoko egiturak", sinZerDa: true, que: "Peritoneo barrunbean [[g:ez]] dauden organoak, haren atzean.", otros: "Adib.: [[a:giltzurrunak]] (bitarteko mesodermotik), [[a:aorta abdominala]], [[a:beheko kaba]]." },
        { id: "ganat7-atzekoak", nombre: "Peritoneo atzeko (bihurtutako) egiturak", sinZerDa: true, que: "Hasieran peritoneo barrukoak; posizioz aldatu eta mesenterioa [[a:paretako peritoneoarekin fusionatzean]] atzeko bihurtzen direnak.", otros: "Adib.: [[a:duodenoa]], [[a:goranzko eta beheranzko kolona]]." }
      ],
      iguales: {},
      datos: [
        ["Zein da peritoneo kanpoko egitura bat?", "[[a:Giltzurruna]].", ["Urdaila.", "Zeharkako kolona.", "Jejunoa."]],
        ["Zein bihurtzen da peritoneo atzeko garapenean?", "[[a:Duodenoa]].", ["Urdaila.", "Jejunoa.", "Kolon sigmoideoa."]],
        ["Zer gertatzen da organo bat peritoneo atzeko bihurtzean?", "Haren mesenterioa [[a:paretako peritoneoarekin fusionatu]] eta biak desagertzen dira.", ["Peritoneo barrunbetik irten eta toraxera igotzen da.", "Mesenterio dortsal berri bat sortzen du.", "Errai peritoneoa lodiago bihurtzen da."]]
      ]
    },
    {
      id: "ganat7-pleurak", nombre: "Pleura eta perikardio barrunbeak", color: "violet",
      agente: "Birika hastapenak + mintz pleuroperikardikoak (4.-5. astea) → 2 pleura barrunbe + perikardioa; mediastinoa",
      logica: "Aurreko hestetik [[a:arnas hastapena]] (hodi laringotrakeala) eta haren erpinetik bi [[a:birika hastapen]]: hasierako perikardio barrunbearen atze-alboak betetzen dituzte. [[d:4. astean]] [[a:mintz pleuroperikardikoak]] agertzen dira (erdian mesenkima, nerbio frenikoak bertatik); [[d:5. astean]] erdian fusionatu eta barrunbea banatzen dute. Pleura eta perikardio barrunbeak [[g:espazio birtualak]] dira.",
      fichas: [
        { id: "ganat7-pleuroperikardikoak", nombre: "Mintz pleuroperikardikoak", que: "Gorputzaren alboetatik ateratzen diren tolesdurak: erdian mesenkima eta inguruan pareta orriko bi geruza.", cuando: "[[d:4. astean]] agertu; [[d:5. astean]] erdian fusionatu.", clave: "Bertatik jaisten dira [[a:nerbio frenikoak]]. Hasierako perikardio barrunbea banatzen dute." },
        { id: "ganat7-mediastinoa", nombre: "Mediastinoa", que: "[[a:Bi pleura barrunbeen arteko]] gunea.", partes: "[[a:Aurrekoa]] (oso estua), [[a:bitartekoa]] (perikardio barrunbea) eta [[a:atzekoa]] (aorta torazikoa, hestegorria, 10. garezur-nerbioak, linfa enborrak).", clave: "Egiturak [[g:ez daude zelomaren barnean]]." },
        { id: "ganat7-birtualak", nombre: "Pleura eta perikardio barrunbeak", que: "[[g:Espazio birtualak]]: paretako eta errai orriak elkarren ondoan.", clave: "Egoera patologikoetan bakarrik bihurtzen dira erreal (airea, odola)." }
      ],
      iguales: {},
      datos: [
        ["Noiz fusionatzen dira mintz pleuroperikardikoak erdian?", "[[d:5. astean]].", ["4. astean.", "7. astean.", "3. hilabetean."]],
        ["Zein mediastino atalean dago perikardio barrunbea?", "[[a:Bitarteko mediastinoan]].", ["Aurreko mediastinoan.", "Atzeko mediastinoan.", "Goiko mediastinoan."]],
        ["Zein mintzetatik jaisten dira nerbio frenikoak?", "[[a:Mintz pleuroperikardikoetatik]].", ["Mintz pleuroperitonealetatik.", "Septum transversumetik zuzenean.", "Mesenterio dortsaletik."]],
        ["Zer dira pleura barrunbeak egoera normalean?", "[[g:Espazio birtualak]].", ["Airez betetako espazioak.", "Likidoz betetako barrunbe handiak.", "Peritoneoarekin komunikatutako barrunbeak."]]
      ]
    },
    {
      id: "ganat7-diafragma", nombre: "Diafragmaren eraketa", color: "amber",
      agente: "Septum transversum · mintz pleuroperitonealak · hestegorri inguruko mesenkima · gorputz paretako somitak",
      logica: "Diafragma [[a:muskulu-aponeurotikoa]] da, kupula itxurakoa. Lau osagai: [[a:septum transversum]] ([[c:zentro tendinosoa]]), [[a:mintz pleuroperitonealak]] (erretenak itxi, [[d:7. astean]]), [[a:aurreko hestearen inguruko mesenkima]] ([[c:atal lunbarra]]) eta [[a:gorputz paretako mesodermo paraxiala]] ([[c:atal muskular periferikoa]], beheko 6 somita torazikoetatik). Inerbazioa [[a:C3-C5]]: [[a:nerbio frenikoak]]. Septuma jaitsi egiten da: [[d:5. astearen amaieran]] aurrean [[n:T7]], atzean [[n:T12]].",
      fichas: [
        { id: "ganat7-dia-septum", nombre: "Septum transversum (diafragman)", sinZerDa: true, deriva: "[[c:Zentro tendinosoa]] (frenikoa): eskuineko, erdiko eta ezkerreko hostoak; miozitoak mintz pleuroperitonealetara migratzen dute." },
        { id: "ganat7-pleuroperitonealak", nombre: "Mintz pleuroperitonealak", que: "Gorputzaren [[a:atze-alboko paretetatik]] ateratzen diren mintzak.", cuando: "[[d:5. astean]] agertu; [[d:7. astean]] fusionatu.", clave: "Septumaren atzeko ertzarekin eta hestegorriaren mesenkimarekin fusionatu eta [[a:erreten perikardioperitonealak ixten]] dituzte." },
        { id: "ganat7-dia-lunbarra", nombre: "Diafragmaren atal lunbarra", sinZerDa: true, origen: "[[c:Aurreko hestearen inguruko mesenkima]].", partes: "Bi zutabe: [[a:eskuinekoa]] (lehen [[n:3]] orno lunbarretan, luzeagoa) eta [[a:ezkerrekoa]] (lehen [[n:2]] orno lunbarretan); tartean erdiko lotailu arkutua." },
        { id: "ganat7-dia-periferikoa", nombre: "Diafragmaren atal muskular periferikoa", sinZerDa: true, origen: "[[c:Mesodermo paraxiala]]: toraxeko [[n:beheko 6 somitak]].", que: "Eraztun formako atal muskularra." },
        { id: "ganat7-frenikoa", nombre: "Nerbio frenikoa", que: "Diafragmaren zelula muskularrak inerbatzen dituen nerbioa (motorea eta sentsoriala).", origen: "[[c:C3, C4 eta C5]] nerbio espinalen aurreko adarrak.", clave: "Septuma jaistean zuntzak [[g:luzatu]] egiten dira: horregatik datoz lepotik." }
      ],
      iguales: {},
      datos: [
        ["Zer sortzen da septum transversumetik diafragman?", "[[c:Zentro tendinosoa]] (frenikoa).", ["Atal lunbarra.", "Atal muskular periferikoa.", "Zutabeak."]],
        ["Nondik sortzen da diafragmaren atal lunbarra?", "[[c:Aurreko hestearen inguruko mesenkimatik]].", ["Septum transversumetik.", "Beheko 6 somita torazikoetatik.", "Mintz pleuroperitonealetatik."]],
        ["Noiz ixten dira erreten perikardioperitonealak?", "[[d:7. astean]].", ["4. astean.", "5. astean.", "12. astean."]],
        ["Zein mailetako nerbioek osatzen dute nerbio frenikoa?", "[[n:C3, C4 eta C5]].", ["C5-C8.", "T7-T12.", "C1-C3."]],
        ["Nondik dator diafragmaren atal muskular periferikoa?", "Toraxeko [[c:beheko 6 somitetatik]] (mesodermo paraxiala).", ["Septum transversumetik.", "Aurreko hestearen mesenkimatik.", "Alboko mesodermoaren errai orritik."]],
        ["Zein zutabe da luzeagoa?", "[[a:Eskuinekoa]] (3 orno lunbar).", ["Ezkerrekoa (3 orno lunbar).", "Biak berdinak.", "Ezkerrekoa (2 orno lunbar)."]],
        ["Zein mailatan dago septum transversumaren aurreko aldea 5. astearen amaieran?", "[[n:T7]] (atzekoa T12).", ["C3-C5.", "T12.", "L1."]]
      ]
    },
    {
      id: "ganat7-hiatoak", nombre: "Diafragma zeharkatzen duten egiturak", color: "pink",
      agente: "Aorta (T12, erdiko lotailu arkutua) · beheko kaba (erdiko eta eskuineko hostoen artean) · hestegorria",
      logica: "[[a:Aorta torazikoa]] [[a:aortaren hiatotik]] pasatzen da, erdiko lotailu arkutuaren azpitik, [[n:T12]] mailan; abdomenean amaitzen da arteria iliako primitiboetan. [[a:Beheko kaba]] erdiko eta eskuineko hostoen artetik igotzen da eskuineko aurikulara. [[a:Hestegorria]] toraxetik jaitsi eta urdailarekin jarraitzen du.",
      fichas: [
        { id: "ganat7-aorta", nombre: "Aorta (diafragman)", sinZerDa: true, donde: "[[a:Aortaren hiatoa]], erdiko lotailu arkutuaren azpian, [[n:T12]] mailan." },
        { id: "ganat7-kaba", nombre: "Beheko kaba (diafragman)", sinZerDa: true, donde: "Zentro tendinosoaren [[a:erdiko eta eskuineko hostoen]] artean; zuzenean eskuineko aurikulara." },
        { id: "ganat7-hestegorria", nombre: "Hestegorria (diafragman)", sinZerDa: true, donde: "Toraxetik jaitsi eta diafragma zeharkatzen du; abdomenean ibilbide laburra, gero [[a:urdaila]]." }
      ],
      iguales: {},
      datos: [
        ["Zein mailatan zeharkatzen du aortak diafragma?", "[[n:T12]] mailan.", ["T8 mailan.", "T10 mailan.", "L3 mailan."]],
        ["Non zeharkatzen du beheko kabak diafragma?", "Zentro tendinosoaren [[a:erdiko eta eskuineko hostoen]] artean.", ["Erdiko lotailu arkutuaren azpitik.", "Ezkerreko zutabean.", "Erdiko eta ezkerreko hostoen artean."]]
      ]
    }
  ]
});
