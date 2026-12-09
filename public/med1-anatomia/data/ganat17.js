// Iturria: 17. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027). Faringearen goiko muskulu ertzatzaileen arkua apunteetan bi eratara dago; galderak bi aldeetan bat datorrenaz bakarrik.
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat17", numero: 17, titulo: "Burua eta lepoa I: kraneoa eta faringe-arkuak", fuente: "17. gaia (apunteak)",
  img: n => `media/ganat17-image${n}.jpg`,
  familias: [
    {
      id: "ganat17-kraneoa", nombre: "Kraneoaren garapena", color: "blue",
      agente: "Neurokraneoa (garuna babestu) + errai kraneoa (aurpegia) · mintzezko vs endokondrala · fontanelak",
      logica: "[[a:Neurokraneoak]] garuna babesten du; bi atal: [[a:buru ganga]] (mintzezko neurokraneoa) eta [[a:oinaldea]] (kartilagozko neurokraneoa, kondrokraneoa). [[a:Mintzezko hezurtzapena]]: mesenkimatik zuzenean hezurra, [[a:azkarragoa]], hezur lauak. [[a:Endokondrala]]: lehenik kartilagoa, gero hezurtu, [[a:geldoagoa]]. [[a:Errai kraneoa]] (aurpegia) ia osorik [[c:gandor neuraletik]]. Bi hezur baino gehiago elkartzean [[a:fontanelak]]; bien artean [[a:josturak]].",
      fichas: [
        { id: "ganat17-ganga", nombre: "Buru ganga (mintzezko neurokraneoa)", que: "Neurokraneoaren [[a:goiko atala]], hezur lauak.", como: "[[a:Mintzezko hezurtzapena]]: mesenkimatik zuzenean, azkarra.", origen: "[[c:Frontala]] gandor neuraletik; [[c:parietalak eta okzipitalaren ezkata]] mesodermo paraxialetik." },
        { id: "ganat17-kondrokraneoa", nombre: "Burezurraren oinaldea (kondrokraneoa)", que: "Neurokraneoaren [[a:oinaldea]].", como: "[[a:Hezurtze endokondrala]]: kartilagozko lamina bat, gero hezurtu." },
        { id: "ganat17-errai-kraneoa", nombre: "Errai kraneoa", que: "[[a:Aurpegiko]] hezurrak.", origen: "Ia osorik [[c:gandor neuraleko zeluletatik]].", fallo: "Zelotoki hezurra, loki hezurra ia osoa eta esfenoidea [[g:ez dira errai kraneoa]]." },
        { id: "ganat17-aurreko-fontanela", nombre: "Aurreko fontanela", que: "Fontanela [[a:handiena]].", cuando: "Jaio ondoren [[d:18. hilabetean]] ixten da.", clave: "Fontanelek erditzean [[a:buruaren neurria]] txikitzen laguntzen dute." },
        { id: "ganat17-atzeko-fontanela", nombre: "Atzeko fontanela", que: "Fontanela [[a:txikiagoa]], lehenago hezurtzen dena.", cuando: "Jaio ondoren [[d:lehen hilabetean]] ixten da." },
        { id: "ganat17-meningeak", nombre: "Meningeak", origen: "[[c:Dura materra]] mesodermo paraxialetik; [[c:araknoidea eta pia materra]] gandor neuraletik." },
        { id: "ganat17-plakodak", nombre: "Ektodermo plakodak", que: "Buruko ektodermoko [[a:zelula metaketak]] (goraguneak): sudur plakoda, plakoda optikoa…", deriva: "[[c:V, VII, IX eta X]] nerbioen gongoiletako zelulak (gandor neuralarekin batera)." }
      ],
      iguales: {},
      datos: [
        ["Zer da mintzezko hezurtzapena?", "Mesenkimatik [[a:zuzenean]] hezurra sortzea (kartilagorik gabe).", ["Kartilagoa lehenik eratu eta gero hezurtzea.", "Hezurrak mintz sinobialean sortzea.", "Meningeak hezurtzea."]],
        ["Zein hezurtzapen da azkarragoa?", "[[a:Mintzezkoa]].", ["Endokondrala.", "Biak abiadura berean.", "Kondrokraneoarena."]],
        ["Nola hezurtzen da burezurraren oinaldea?", "[[a:Hezurtze endokondralaz]].", ["Mintzezko hezurtzapenaz.", "Plakodetatik zuzenean.", "Ez da hezurtzen."]],
        ["Nondik sortzen da hezur frontala?", "[[c:Gandor neuraletik]], mintzezko hezurtzapenaz.", ["Mesodermo paraxialetik, endokondralki.", "Alboko mesodermotik.", "Somita okzipitaletatik, endokondralki."]],
        ["Nondik sortzen dira parietalak eta okzipitalaren ezkata?", "[[c:Mesodermo paraxialetik]] (mintzezko hezurtzapena).", ["Gandor neuraletik.", "Alboko mesodermotik.", "Ektodermo plakodetatik."]],
        ["Nondik sortzen da errai kraneoa ia osorik?", "[[c:Gandor neuraleko zeluletatik]].", ["Mesodermo paraxialetik.", "Alboko mesodermotik.", "Endodermotik."]],
        ["Noiz ixten da aurreko fontanela?", "Jaio ondoren [[d:18. hilabetean]].", ["Jaio ondoren lehen hilabetean.", "Jaiotzean.", "6 urterekin."]],
        ["Noiz ixten da atzeko fontanela?", "Jaio ondoren [[d:lehen hilabetean]].", ["18. hilabetean.", "Jaio aurretik.", "2 urterekin."]],
        ["Zein meninge sortzen da mesodermo paraxialetik?", "[[c:Dura materra]].", ["Araknoidea.", "Pia materra.", "Araknoidea eta pia materra."]],
        ["Zein nerbioen gongoiletako zelulak sortzen dira ektodermo plakodetatik?", "[[c:V, VII, IX eta X]] nerbioenak.", ["I, II eta VIII nerbioenak.", "III, IV eta VI nerbioenak.", "XI eta XII nerbioenak."]]
      ]
    },
    {
      id: "ganat17-arkuak", nombre: "Faringe-arkuak: egitura orokorra", color: "teal",
      agente: "4.-5. asteak · kanpoan ektodermoa + arraildurak · barnean endodermoa + poltsak · mesenkima · bakoitzak nerbio, arteria, kartilagoa",
      logica: "[[a:Faringe-arkuak]] (brankialak) [[d:4.-5. asteetan]] agertzen dira: lepo mailan, estomodeoaren atzean, [[a:mesenkima lodiguneak]]. Kanpoan [[a:ektodermoa]], barnean [[a:endodermoa]], tartean [[a:mesenkima]] (mesodermo paraxiala, gandor neurala, alboko mesodermoa). Arku bakoitzak [[a:nerbio kraneal]] bat, arteria, zaina eta kartilagoa ditu. Kanpoan arkuen artean [[a:faringe arraildurak]]; barnean [[a:faringe poltsak]] (endodermikoak). [[g:5. arkua endekatzen]] da, eratorririk gabe; 4.a eta 6.a elkarrekin.",
      fichas: [
        { id: "ganat17-arkua", nombre: "Faringe-arkua", que: "Faringearen alboetako [[a:mesenkima lodigunea]] (bikoteka).", cuando: "[[d:4.-5. asteak]].", partes: "Kanpoan [[a:ektodermoa]], barnean [[a:endodermoa]], tartean mesenkima; [[a:nerbioa, arteria, zaina eta kartilagoa]]." },
        { id: "ganat17-arraildurak", nombre: "Faringe arraildurak", que: "Arkuen arteko [[a:kanpoko ildoak]].", origen: "[[c:Ektodermoa]] (kanpoko estalkia)." },
        { id: "ganat17-poltsak", nombre: "Faringe poltsak", que: "Arkuen arteko [[a:barneko ebaginazioak]], faringe mailan.", origen: "[[c:Endodermoa]] (barneko epitelioa).", fallo: "[[g:Ez dira poltsa brankialak]]: barnealdean daude." },
        { id: "ganat17-bosgarren", nombre: "5. faringe-arkua", que: "Agertu eta jarraian [[g:endekatzen]] den arkua.", deriva: "[[g:Ez du eratorririk]] uzten." },
        { id: "ganat17-bikote-kranealak", nombre: "Bikote kranealak", que: "Entzefalotik ateratzen diren [[n:12]] nerbio bikote, aurretik atzera zenbaki erromatarrez.", clave: "Arkuekin lotuak: [[a:V, VII, IX eta X]]. III, IV eta VI: begiaren mugimendua.", partes: "Motorrak, sentsitiboak eta [[a:mistoak]]." }
      ],
      iguales: {},
      datos: [
        ["Noiz agertzen dira faringe-arkuak?", "[[d:4.-5. asteetan]].", ["2.-3. asteetan.", "7.-8. asteetan.", "3. hilabetean."]],
        ["Zein estalki dute faringe-arkuek kanpoan eta barnean?", "Kanpoan [[a:ektodermoa]], barnean [[a:endodermoa]].", ["Kanpoan endodermoa, barnean ektodermoa.", "Biak ektodermoa.", "Kanpoan mesodermoa, barnean endodermoa."]],
        ["Zer dira faringe poltsak?", "Arkuen arteko [[a:barneko ebaginazio endodermikoak]].", ["Arkuen arteko kanpoko ildo ektodermikoak.", "Arkuen barruko kartilagoak.", "Arkuen barruko arteriak."]],
        ["Zer dira faringe arraildurak?", "Arkuen arteko [[a:kanpoko ildoak]] (ektodermoa).", ["Barneko ebaginazio endodermikoak.", "Arkuen barneko mesenkima.", "Arku bakoitzaren nerbioa."]],
        ["Zer gertatzen zaio 5. faringe-arkuari?", "[[g:Endekatu]] egiten da, eratorririk utzi gabe.", ["Laringeko kartilagoak sortzen ditu.", "4. arkuarekin fusionatzen da eta tiroidea sortzen du.", "Hioidearen gorputza sortzen du."]],
        ["Zein nerbio kraneal dago lotuta faringe-arkuekin?", "[[a:V, VII, IX eta X]].", ["I, II, III eta IV.", "III, IV, VI eta XII.", "VIII, XI eta XII."]],
        ["Zein bikote kranealek hartzen dute parte begiaren mugimenduan?", "[[a:III, IV eta VI]].", ["II, III eta V.", "V, VII eta IX.", "IV, VI eta VIII."]]
      ]
    },
    {
      id: "ganat17-lehena", nombre: "1. faringe-arkua", color: "violet",
      agente: "V3 (barail-nerbioa) · Meckel kartilagoa → mailua, ingudea · baraila inguruko mesenkimatik · murtxikatzaileak",
      logica: "1. arkuak bi luzapen ditu estomodeoaren inguruan: [[a:luzapen maxilarra]] (goian) eta [[a:barail luzapena]] (behean). Nerbioa: [[a:V3, barail-nerbioa]], trigeminoaren adar [[g:motor bakarra]] (mistoa). Kartilagoa ([[a:Meckel]]) endekatzen da: goiko muturretik [[c:mailua eta ingudea]]; [[g:baraila ez da kartilagotik]] sortzen, haren inguruko mesenkimatik baizik. Gainera [[c:maxilarra, zigomatikoa]] eta loki hezurraren atal bat. Muskuluak: [[c:murtxikatzaileak]] (maseteroa, tenporala), [[c:milohioideoa]] eta [[c:digastrikoaren aurreko sabela]].",
      fichas: [
        { id: "ganat17-v3", nombre: "Barail-nerbioa (V3)", que: "Trigeminoaren [[a:hirugarren adarra]]; 1. arkuaren nerbioa.", clave: "Trigeminoan [[g:osagai motorra duen adar bakarra]] (mistoa); V1 eta V2 ez dira 1. arkukoak.", deriva: "Inerbatzen ditu: [[c:maseteroa, tenporala, milohioideoa, digastrikoaren aurreko sabela]]." },
        { id: "ganat17-meckel", nombre: "1. arkuko kartilagoa (Meckel)", que: "1. arkuaren kartilagoa; garapenean [[g:endekatzen]] da.", deriva: "Goiko muturretik [[c:mailua eta ingudea]].", clave: "Gida funtzioa: haren inguruko mesenkimatik [[c:baraila]]." },
        { id: "ganat17-baraila", nombre: "Baraila", origen: "Meckel kartilagoaren [[c:inguruko mesenkima]] (1. arkua).", fallo: "[[g:Ez da kartilagotik]] sortzen." },
        { id: "ganat17-maxilarra", nombre: "Hezur maxilarra", origen: "1. arkuaren [[c:luzapen maxilarra]] (alde dortsala).", clave: "1. arkutik baita [[c:zigomatikoa]] eta loki hezurraren atal bat (kutxa tinpanikoa)." },
        { id: "ganat17-murtxikatzaileak", nombre: "Muskulu murtxikatzaileak (maseteroa, tenporala)", que: "[[a:Baraila igotzen]] duten muskulu indartsuak.", origen: "[[c:1. arkua]].", clave: "Inerbazioa: [[a:V3]]." },
        { id: "ganat17-digastrikoa", nombre: "Muskulu digastrikoa", que: "[[a:Bi sabeleko]] muskulua (V forma); baraila jaisten du.", origen: "[[g:Bi jatorri]]: aurreko sabela [[c:1. arkutik]] (V3), atzeko sabela [[c:2. arkutik]] (VII)." },
        { id: "ganat17-milohioideoa", nombre: "Milohioideoa", que: "[[a:Ahoaren zorua]] eratzen duen muskulu nagusia.", origen: "[[c:1. arkua]] (V3)." }
      ],
      iguales: {},
      datos: [
        ["Zein da 1. faringe-arkuaren nerbioa?", "[[a:V3]], barail-nerbioa (trigeminoaren 3. adarra).", ["V1, oftalmikoa.", "VII, aurpegi-nerbioa.", "IX, glosofaringeoa."]],
        ["Trigeminoaren zein adarrek du osagai motorra?", "[[a:V3]] (barail-nerbioa) bakarrik.", ["V1 bakarrik.", "V2 bakarrik.", "Hirurek."]],
        ["Zer sortzen da 1. arkuko kartilagoaren goiko muturretik?", "[[c:Mailua eta ingudea]].", ["Ointokia.", "Apofisi estiloidea.", "Hioidearen adar txikiak."]],
        ["Nondik sortzen da baraila?", "1. arkuko kartilagoaren [[c:inguruko mesenkimatik]].", ["1. arkuko kartilagotik zuzenean.", "2. arkuko kartilagotik.", "Kondrokraneotik."]],
        ["Zein muskulu sortzen dira 1. arkutik?", "[[c:Maseteroa, tenporala, milohioideoa]] eta digastrikoaren aurreko sabela.", ["Muskulu mimikoak eta platisma.", "Estilofaringeoa.", "Laringe barneko muskuluak."]],
        ["Zein bi jatorri ditu muskulu digastrikoak?", "Aurreko sabela [[c:1. arkutik]], atzeko sabela [[c:2. arkutik]].", ["Aurreko sabela 2. arkutik, atzekoa 3.etik.", "Biak 1. arkutik.", "Aurreko sabela 1. arkutik, atzekoa 4.etik."]],
        ["Zein bi luzapen ditu 1. arkuak estomodeoaren inguruan?", "[[a:Luzapen maxilarra]] (goian) eta [[a:barail luzapena]] (behean).", ["Luzapen frontonasala eta maxilarra.", "Barail luzapena eta hioide luzapena.", "Luzapen estiloidea eta maxilarra."]],
        ["Zein hezur sortzen dira 1. arkutik, barailaz gain?", "[[c:Maxilarra, zigomatikoa]] eta loki hezurraren atal bat.", ["Frontala eta parietalak.", "Hioidearen gorputza.", "Apofisi estiloidea eta ointokia."]]
      ]
    },
    {
      id: "ganat17-bigarrena", nombre: "2. eta 3. faringe-arkuak", color: "amber",
      agente: "2.a: VII · Reichert → ointokia, estiloidea, hioidearen adar txikiak + gorputzaren goiko erdia · mimikoak · 3.a: IX · hioidearen adar nagusiak + gorputzaren beheko erdia · estilofaringeoa",
      logica: "2. arkuaren nerbioa [[a:VII, aurpegi-nerbioa]] (mistoa, batez ere motorra). Kartilagoa ([[a:Reichert]]) endekatzen da; muturretan: [[c:ointokia]], [[c:apofisi estiloidea]], [[c:lotailu estilohioideoa]], [[c:hioidearen adar txikiak eta gorputzaren goiko erdia]]. Muskuluak: [[c:mimikoak]], platisma, aurikularrak, okzipitala, [[c:digastrikoaren atzeko sabela]], estilohioideoa. 3. arkuak [[g:ez du]] aurrekoen gisako kartilagorik: [[c:hioidearen adar nagusiak eta gorputzaren beheko erdia]]. Nerbioa [[a:IX, glosofaringeoa]] (mistoa); muskulua [[c:estilofaringeoa]]. I.-II. arkuetako muskuluak azalekoak; III.-VI.ekoak sakonak.",
      fichas: [
        { id: "ganat17-vii", nombre: "Aurpegi-nerbioa (VII)", que: "2. arkuaren nerbioa; [[a:mistoa]], batez ere motorra.", deriva: "Inerbatzen ditu: [[c:muskulu mimikoak]] eta [[c:digastrikoaren atzeko sabela]]." },
        { id: "ganat17-reichert", nombre: "2. arkuko kartilagoa (Reichert)", que: "Endekatzen den kartilagoa; [[a:muturretan]] bakarrik hezurrak.", deriva: "[[c:Ointokia]], [[c:apofisi estiloidea]], [[c:lotailu estilohioideoa]], [[c:hioidearen adar txikiak eta gorputzaren goiko erdia]]." },
        { id: "ganat17-mimikoak", nombre: "Muskulu mimikoak", que: "Aurpegiko borondatezko muskulu [[a:azalekoak]], larruazalean txertatuak.", origen: "[[c:2. arkua]] (VII).", clave: "Taldean: [[a:platisma]], aurikularrak, okzipitala." },
        { id: "ganat17-estiloidea", nombre: "Apofisi estiloidea", que: "Loki hezurraren luzapena; [[a:muskulu eta lotailu askoren]] txertaleku.", origen: "[[c:2. arkuko kartilagoa]]." },
        { id: "ganat17-hioidea", nombre: "Hioide hezurra", que: "[[a:U formako]] hezurra, lepoan.", origen: "[[g:Bi arkutatik]]: adar txikiak eta gorputzaren goiko erdia [[c:2. arkutik]]; adar nagusiak eta gorputzaren beheko erdia [[c:3. arkutik]]." },
        { id: "ganat17-ix", nombre: "Glosofaringeoa (IX)", que: "3. arkuaren nerbioa; [[a:mistoa]] (gloso = mihia).", deriva: "Inerbatzen du: [[c:estilofaringeoa]] eta mihiarekin lotutakoak." }
      ],
      iguales: {},
      datos: [
        ["Zein da 2. faringe-arkuaren nerbioa?", "[[a:VII]], aurpegi-nerbioa.", ["V3, barail-nerbioa.", "IX, glosofaringeoa.", "X, bagoa."]],
        ["Zer sortzen da 2. arkuko kartilagoaren goiko muturretik?", "[[c:Ointokia]].", ["Mailua eta ingudea.", "Hioidearen adar nagusiak.", "Tiroide kartilagoa."]],
        ["Zein muskulu sortzen dira 2. arkutik?", "[[c:Muskulu mimikoak]] (platisma barne) eta digastrikoaren atzeko sabela.", ["Maseteroa eta tenporala.", "Estilofaringeoa.", "Faringearen tarteko ertzatzaileak."]],
        ["Hioidearen zein atal sortzen dira 2. arkutik?", "[[c:Adar txikiak]] eta [[c:gorputzaren goiko erdia]].", ["Adar nagusiak eta gorputzaren beheko erdia.", "Gorputz osoa.", "Adar nagusiak bakarrik."]],
        ["Hioidearen zein atal sortzen dira 3. arkutik?", "[[c:Adar nagusiak]] eta [[c:gorputzaren beheko erdia]].", ["Adar txikiak eta gorputzaren goiko erdia.", "Adar txikiak bakarrik.", "Ezer ere ez."]],
        ["Zein da 3. faringe-arkuaren nerbioa?", "[[a:IX]], glosofaringeoa.", ["VII, aurpegi-nerbioa.", "X, goiko laringe nerbioa.", "XII, hipoglosoa."]],
        ["Zein muskulu inerbatzen du glosofaringeoak?", "[[c:Estilofaringeoa]].", ["Platisma.", "Milohioideoa.", "Laringe barneko muskuluak."]],
        ["Nolakoak dira III.-VI. arkuetatik sortzen diren muskuluak, I.-II.ekoekin alderatuta?", "[[a:Sakonagoak]].", ["Azalekoagoak.", "Larruazalean txertatuak.", "Murtxikatzaileak."]],
        ["Nondik sortzen da apofisi estiloidea?", "[[c:2. arkuko kartilagotik]].", ["1. arkuko kartilagotik.", "3. arkutik.", "Kondrokraneotik."]]
      ]
    },
    {
      id: "ganat17-laugarrena", nombre: "4. eta 6. faringe-arkuak", color: "rose",
      agente: "X (bagoa): IV → goiko laringe nerbioa · VI → laringe nerbio atzerakaria · laringeko kartilagoak · ertzatzaileak eta laringe barneko muskuluak",
      logica: "4. eta 6. arkuen nerbioa [[a:X, bagoa]] (mistoa; [[a:parasinpatiko nagusia]]); adar bana: [[a:IV → goiko laringe nerbioa]], [[a:VI → laringe nerbio atzerakaria]]. Arku hauetan [[g:ez dago hezurrik ez lotailurik]], [[c:kartilagoak]] bakarrik: [[c:laringeko kartilago guztiak]] (tiroidea, krikoidea, epiglotisa, aritenoideak, kornikulatuak, kuneiformeak). Tiroidearen [[a:goiko aldea 4. arkutik]]; beheko atala eta besteak [[a:6.etik]]. Muskuluak: IV → [[c:faringearen tarteko eta beheko ertzatzaileak]]; VI → [[c:laringe barneko muskuluak]].",
      fichas: [
        { id: "ganat17-bagoa", nombre: "Nerbio bagoa (X)", que: "4. eta 6. arkuen nerbioa; [[a:mistoa]] eta [[a:parasinpatiko nagusia]].", clave: "Parasinpatikoki: [[a:toraxeko errai guztiak]], bihotza eta aurreko eta bitarteko hestearen eratorriak." },
        { id: "ganat17-goiko-laringea", nombre: "Goiko laringe nerbioa", que: "Bagoaren adarra, [[a:4. arkukoa]].", deriva: "Inerbatzen ditu: [[c:faringearen muskulu ertzatzaileak]]." },
        { id: "ganat17-atzerakaria", nombre: "Laringe nerbio atzerakaria", que: "Bagoaren adarra, [[a:6. arkukoa]].", deriva: "Inerbatzen ditu: [[c:laringe barneko muskuluak]]." },
        { id: "ganat17-laringe-kartilagoak", nombre: "Laringeko kartilagoak", que: "Tiroidea, krikoidea, epiglotisa; bikoitzak: [[a:aritenoideak, kornikulatuak, kuneiformeak]].", origen: "[[c:4. eta 6. arkuak]].", clave: "4. eta 6. arkuetan [[g:kartilagoak bakarrik]]: ez hezurrik, ez lotailurik." },
        { id: "ganat17-tiroide-kartilagoa", nombre: "Tiroide kartilagoa", origen: "[[g:Bi arkutatik]]: [[c:goiko aldea 4. arkutik]], [[c:beheko atala 6. arkutik]]." },
        { id: "ganat17-ertzatzaileak", nombre: "Faringearen tarteko eta beheko ertzatzaileak", que: "Faringea [[a:estutzen]] duten muskulu sakonak.", origen: "[[c:4. arkua]] (goiko laringe nerbioa)." },
        { id: "ganat17-laringe-muskuluak", nombre: "Laringe barneko muskuluak", origen: "[[c:6. arkua]].", clave: "Inerbazioa: [[a:laringe nerbio atzerakaria]]." }
      ],
      iguales: {},
      datos: [
        ["Zein nerbiok inerbatzen ditu 4. eta 6. faringe-arkuak?", "[[a:X, bagoa]] (adar bana).", ["IX, glosofaringeoa.", "XI, laguntzailea.", "XII, hipoglosoa."]],
        ["Bagoaren zein adar dagokio 4. arkuari?", "[[a:Goiko laringe nerbioa]].", ["Laringe nerbio atzerakaria.", "Barail-nerbioa.", "Nerbio frenikoa."]],
        ["Bagoaren zein adar dagokio 6. arkuari?", "[[a:Laringe nerbio atzerakaria]].", ["Goiko laringe nerbioa.", "Glosofaringeoa.", "Hipoglosoa."]],
        ["Zer sortzen da 4. eta 6. arkuetatik?", "[[c:Laringeko kartilagoak]] (ez hezurrik, ez lotailurik).", ["Hioidearen adar nagusiak.", "Ointokia eta apofisi estiloidea.", "Baraila eta maxilarra."]],
        ["Tiroide kartilagoaren zein atal sortzen da 4. arkutik?", "[[c:Goiko aldea]].", ["Beheko atala.", "Osorik.", "Ezer ere ez: 6. arkutik osorik."]],
        ["Zein muskulu sortzen dira 6. arkutik?", "[[c:Laringe barneko muskuluak]].", ["Faringearen tarteko eta beheko ertzatzaileak.", "Estilofaringeoa.", "Muskulu mimikoak."]],
        ["Zein arkutatik sortzen dira faringearen tarteko eta beheko muskulu ertzatzaileak?", "[[c:4. arkutik]].", ["3. arkutik.", "6. arkutik.", "2. arkutik."]],
        ["Zein da nerbio parasinpatiko nagusia?", "[[a:Nerbio bagoa]] (X).", ["Glosofaringeoa (IX).", "Aurpegi-nerbioa (VII).", "Trigeminoa (V)."]]
      ]
    }
  ]
});
