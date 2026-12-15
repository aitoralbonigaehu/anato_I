// Iturria: 6. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027). «HAU EZ DA SARTZEN» atala (diagnostiko prenatala) kanpoan.
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat6", numero: 6, titulo: "Fetua eta karena", fuente: "6. gaia (apunteak)",
  img: n => `media/ganat6-image${n}.jpg`,
  familias: [
    {
      id: "ganat6-muga", nombre: "Karena muga eta biloxkak", color: "blue",
      agente: "4 geruza (1.-3. hilabeteak) → 2 geruza (4. hilabetetik, biloxka askeetan)",
      logica: "Karena mugak, barrutik kanpora, [[n:4 geruza]] ditu: [[a:endotelioa]], [[a:ehun konektiboa]] (enbrioi kanpoko mesodermotik), [[a:zitotrofoblastoa]] eta [[a:sinzitiotrofoblastoa]]. [[d:4. hilabetetik]] aurrera, [[a:biloxka askeetan]], zitotrofoblastoa eta konektiboa desagertzen dira: [[n:2 geruza]] (endotelioa + sinzitioa). [[g:Enborrezko biloxketara ez da iristen]]: ez dute trukean parte hartzen.",
      fichas: [
        { id: "ganat6-muga4", nombre: "Karena muga (lehen 3 hilabeteak)", sinZerDa: true, partes: "Barrutik kanpora: [[a:odol hodien endotelioa]], [[a:ehun konektiboa]], [[a:zitotrofoblastoa]], [[a:sinzitiotrofoblastoa]].", cuando: "[[d:Lehen 3 hilabeteetan]]." },
        { id: "ganat6-muga2", nombre: "Karena muga (4. hilabetetik)", sinZerDa: true, partes: "[[a:Endotelioa]] eta [[a:sinzitiotrofoblastoa]] bakarrik (zitotrofoblastoa eta konektiboa desagertuta).", cuando: "[[d:4. hilabetetik]] aurrera.", clave: "[[g:Biloxka askeetan]] bakarrik; enborrezko (aingurazko) biloxketan ez." },
        { id: "ganat6-askeak", nombre: "Biloxka askeak", que: "Biloxka tertziarioen enborretatik ateratzen diren [[a:adarkadura gero eta txikiagoak]], biloxka arteko espazioa betetzen dutenak.", cuando: "[[d:2.-3. hilabeteetan]].", clave: "[[g:Trukean parte hartzen duten bakarrak]]." }
      ],
      iguales: {},
      datos: [
        ["Zenbat geruza ditu karena mugak lehen hiru hilabeteetan?", "[[n:4]]: endotelioa, ehun konektiboa, zitotrofoblastoa eta sinzitiotrofoblastoa.", ["2: endotelioa eta sinzitiotrofoblastoa.", "3: endotelioa, zitotrofoblastoa eta sinzitioa.", "5: lau horiek eta dezidua basala."]],
        ["Zein geruza desagertzen dira karena mugatik 4. hilabetetik aurrera?", "[[a:Zitotrofoblastoa eta ehun konektiboa]].", ["Sinzitiotrofoblastoa eta endotelioa.", "Endotelioa eta zitotrofoblastoa.", "Sinzitiotrofoblastoa bakarrik."]],
        ["Zein biloxkatan ez da karena muga mehetzen?", "[[g:Enborrezko (aingurazko) biloxketan]].", ["Biloxka askeetan.", "Biloxka txikienetan.", "Korion hostotsuko biloxketan."]],
        ["Nora iristen da amaren odola karenan?", "[[a:Biloxka arteko espaziora]] (sinzitioko lakuetara).", ["Biloxka tertziarioen odol hodietara.", "Korion plakako hodietara.", "Zilbor-zainera."]]
      ]
    },
    {
      id: "ganat6-korion", nombre: "Korion hostotsua, korion leuna eta deziduak", color: "teal",
      agente: "Korion hostotsua + dezidua basala = karena · korion leuna · dezidua kapsularra · paretako dezidua",
      logica: "Biloxkak batez ere [[a:mutur enbrionarioan]] garatzen dira: [[a:korion hostotsua]]. Mutur abenbrionarioan biloxkak endekatzen dira: [[a:korion leuna]]. Endometrioaren geruza funtzionala = [[a:dezidua]]: [[a:basala]] (korion hostotsuarekin), [[a:kapsularra]] (korion leunarekin) eta [[a:paretakoa]] (gainerakoa). [[g:Karena = korion hostotsua (fetua) + dezidua basala (ama)]].",
      fichas: [
        { id: "ganat6-hostotsua", nombre: "Korion hostotsua", que: "[[a:Mutur enbrionarioko]] trofoblastoa, biloxka ugarikoa.", clave: "[[g:Karenaren fetu-atala]] (dezidua basalarekin batera, karena)." },
        { id: "ganat6-leuna", nombre: "Korion leuna", que: "[[a:Mutur abenbrionarioko]] koriona, biloxkak endekatu eta desagertuta.", clave: "Dezidua kapsularra endekatu ondoren [[a:paretako deziduarekin]] fusionatzen da: umetoki barrunbea ixten da." },
        { id: "ganat6-basala", nombre: "Dezidua basala", que: "[[a:Korion hostotsuarekin]] kontaktuan dagoen endometrioaren geruza funtzionala; oso trinkoa, lipido eta glukogenoz aberatsa.", clave: "[[g:Karenaren ama-atala]]." },
        { id: "ganat6-kapsularra", nombre: "Dezidua kapsularra", que: "[[a:Korion leunarekin]] kontaktuan dagoen endometrioaren geruza.", clave: "Fetua hazten denean [[g:endekatzen]] da." },
        { id: "ganat6-paretakoa", nombre: "Paretako dezidua", que: "[[a:Gainerako umetoki paretarekin]] kontaktuan dagoen geruza funtzionala." },
        { id: "ganat6-amniokorionikoa", nombre: "Mintz amniokorionikoa", que: "[[a:Amnios paretaren eta korion plakaren]] fusioa (amnios barrunbea handitzean).", clave: "[[g:Erditzean apurtzen]] dena (likido amniotikoa kanporatuz)." },
        { id: "ganat6-kotiledoiak", nombre: "Kotiledoiak", que: "Karenaren [[a:konpartimenduak]], dezidua plakako trenkadek (tabikeek) banatuta.", cuando: "Trenkadak [[d:4.-5. hilabeteetan]].", cifras: "[[n:15-20 trenkada]].", clave: "Trenkadak [[g:ez dira korion plakara iristen]]: odola kotiledoi batetik bestera pasa daiteke." }
      ],
      iguales: {},
      datos: [
        ["Zerk osatzen du karena?", "[[a:Korion hostotsuak]] (fetua) eta [[a:dezidua basalak]] (ama).", ["Korion leunak eta dezidua kapsularrak.", "Korion hostotsuak eta dezidua kapsularrak.", "Amniosak eta paretako deziduak."]],
        ["Zer da korion leuna?", "[[a:Mutur abenbrionarioko]] koriona, biloxkarik gabe.", ["Mutur enbrionarioko koriona, biloxka ugarirekin.", "Dezidua basalarekin kontaktuan dagoen koriona.", "Amniosarekin fusionatutako dezidua."]],
        ["Zein mintz apurtzen da erditzean?", "[[a:Mintz amniokorionikoa]].", ["Dezidua basala.", "Korion leuna bakarrik.", "Mintz bukofaringeoa."]],
        ["Zenbat trenkada sortzen dira dezidua plakan?", "[[n:15-20]].", ["4-5.", "40-50.", "100 inguru."]],
        ["Zergatik pasa daiteke odola kotiledoi batetik bestera?", "Trenkadak [[g:ez direlako korion plakara iristen]].", ["Trenkadek zuloak dituztelako.", "Kotiledoiak arteria espiral bakarrekoak direlako.", "Ez da pasatzen: kotiledoiak itxiak dira."]],
        ["Zein deziduak egiten du bat korion leunarekin hasieran?", "[[a:Dezidua kapsularrak]].", ["Dezidua basalak.", "Paretako deziduak.", "Deziduaren laminak."]]
      ]
    },
    {
      id: "ganat6-aterminoa", nombre: "Karena aterminoa eta zirkulazioa", color: "violet",
      agente: "Disko itxura · 15-20 cm · 3 cm · 500-600 g · ~100 arteria espiral",
      logica: "Erditzean karena askatu eta [[n:20-30 minutu]] beranduago kanporatzen da: [[a:disko]] itxura, [[n:15-20 cm]] diametroa, [[n:3 cm]] lodiera, [[n:500-600 g]]. [[a:Amaren aurpegian]] kotiledoiak eta trenkadak; [[a:fetuaren aurpegian]] orri korionikoa, hodi korionikoak, amniosa eta zilbor-hestea. Amaren odola [[n:~100 arteria espiralen]] bidez iristen da, presio handiz.",
      fichas: [
        { id: "ganat6-ama-aurpegia", nombre: "Karenaren amaren aurpegia", que: "[[a:Kotiledoiak eta trenkadak]], dezidua basalez inguratuta." },
        { id: "ganat6-fetu-aurpegia", nombre: "Karenaren fetuaren aurpegia", que: "[[a:Orri korionikoa]] eta haren odol hodiak, amnios pareta eta [[a:zilbor-hestea]]." },
        { id: "ganat6-espiralak", nombre: "Arteria espiralak (kiribilduak)", que: "Amaren odola [[a:biloxka arteko espaziora]] eramaten duten endometrioko arteriak.", cifras: "[[n:100]] inguru; trukean [[n:~150 ml]] odol, [[n:3-4 aldiz minuturo]] berritua.", clave: "Presio altuagatik iristen da odola biloxka aske guztietara; gero zainen bidez itzultzen da." }
      ],
      iguales: {},
      datos: [
        ["Zenbat pisatzen du karena aterminoak?", "[[n:500-600 g]].", ["200-300 g.", "1-1,5 kg.", "3 kg."]],
        ["Zein da karena aterminoaren diametroa?", "[[n:15-20 cm]].", ["5-8 cm.", "30-35 cm.", "3 cm."]],
        ["Zer ikusten da karenaren amaren aurpegian?", "[[a:Kotiledoiak eta trenkadak]].", ["Orri korionikoa eta odol hodi korionikoak.", "Zilbor-hestea.", "Amnios pareta."]],
        ["Zenbat arteria espiral daude karenan, gutxi gorabehera?", "[[n:100]].", ["10.", "1.000.", "2 (zilbor-arteriak)."]]
      ]
    },
    {
      id: "ganat6-funtzioak", nombre: "Karenaren funtzioak", color: "amber",
      agente: "Gasak · elikagaiak · hormonak · IgG · Rh · birusak eta drogak",
      logica: "Gasak [[a:difusioz]]; elikagaiak eta elektrolitoak. Organo [[a:endokrinoa]]: estrogenoak, progesterona, [[a:giza gonadotropina]] (gorputz luteoa mantendu), [[a:somatomamotropina]]. [[d:14. astetik]] amaren [[a:IgG]]-ak pasatzen dira. Kalteak: [[a:eritroblastosi fetala]] (Rh), birusak, drogak eta alkohola.",
      fichas: [
        { id: "ganat6-progesterona", nombre: "Progesterona (karenakoa)", que: "Haurdunaldia [[a:mantentzen]] du gorputz luteoa ondo ez dabilenean." },
        { id: "ganat6-hcg", nombre: "Giza gonadotropina", que: "[[a:Gorputz luteoa mantentzeko]] balio duen hormona." },
        { id: "ganat6-somato", nombre: "Somatomamotropina", que: "Fetuari [[a:amaren glukosa]] erabiltzeko lehentasuna ematen dio; titi-guruinen garapenean eta esnearen ekoizpenean ere parte hartzen du." },
        { id: "ganat6-estrogenoak", nombre: "Estrogenoak (karenakoak)", que: "[[a:Umetokiaren eta titi-guruinen]] hazkuntzan parte hartzen dute (batez ere estradiola)." },
        { id: "ganat6-igg", nombre: "IgG antigorputzak", que: "Amak fetuari karenaren bidez ematen dizkion antigorputzak (difteria, baztanga, mingorria…).", cuando: "[[d:14. astetik]] aurrera." },
        { id: "ganat6-eritroblastosi", nombre: "Eritroblastosi fetala", que: "Amak fetuaren [[a:Rh antigenoaren aurkako]] antigorputzak ekoizten ditu (fetuaren odola amaren zirkulaziora sartuta).", clave: "[[g:Bigarren haurdunaldian]]: antigorputzek bigarren fetuaren globulu gorriak suntsitzen dituzte." }
      ],
      iguales: {},
      datos: [
        ["Noiztik pasatzen dira amaren IgG antigorputzak fetura?", "[[d:14. astetik]] aurrera.", ["4. astetik.", "Jaiotzetik.", "30. astetik."]],
        ["Zein hormonak ematen dio fetuari amaren glukosa erabiltzeko lehentasuna?", "[[a:Somatomamotropinak]].", ["Giza gonadotropinak.", "Progesteronak.", "Estradiolak."]],
        ["Zein da giza gonadotropinaren funtzioa?", "[[a:Gorputz luteoa mantentzea]].", ["Umetokiaren hazkuntza.", "Esnearen ekoizpena.", "Haurdunaldia mantentzea gorputz luteorik gabe."]],
        ["Nola igarotzen dira gasak karenan?", "[[a:Difusioz]].", ["Garraio aktiboz.", "Pinozitosiz.", "Odolak zuzenean nahastuz."]],
        ["Noiz kaltetzen du eritroblastosi fetalak fetua?", "[[g:Bigarren haurdunaldian]] (Rh-aren aurkako antigorputzak lehenengoan sortuta).", ["Lehen haurdunaldian beti.", "Fetuaren lehen hilabetean, organogenesian.", "Bakarrik bikiengan."]]
      ]
    },
    {
      id: "ganat6-zilborra", nombre: "Zilbor-hestea eta likido amniotikoa", color: "pink",
      agente: "Hasierako zilbor eraztuna → behin-behineko zilbor-hestea → behin betikoa (3. hilabetetik)",
      logica: "Hasierako [[a:zilbor eraztunean]]: [[a:finkapen pedikulua]] (2 arteria + zain 1 + alantoidea) eta [[a:hodi onfalomesenterikoa]]. Amniosa hazi eta inguratzen ditu: behin-behineko zilbor-hestea. [[d:3. hilabetetik]] amniosa korion plakarekin fusionatu, korion barrunbea desagertu eta [[a:behin betiko zilbor-hestea]]: [[n:2 arteria eta zain 1]] [[a:Wharton-en gai gelatinakaran]].",
      fichas: [
        { id: "ganat6-zilbor-behinbetiko", nombre: "Behin betiko zilbor-hestea", partes: "[[n:Bi arteria eta zain bat]], [[a:Wharton-en gai gelatinakaraz]] inguratuta.", cuando: "[[d:3. hilabetetik]] aurrera (korion barrunbea desagertzean).", clave: "Hodi onfalomesenterikoa eta bitelo zakua [[g:desagertzen]] dira; heste lakioak [[d:12. astetik]] abdomenera itzultzen dira." },
        { id: "ganat6-wharton", nombre: "Wharton-en gai gelatinakara", que: "Zilbor-hesteko odol hodien inguruko [[a:gai gelatinakara]], babes funtzioduna.", origen: "[[c:Finkapen pedikuluaren enbrioi kanpoko mesodermoa]]." },
        { id: "ganat6-onfalo", nombre: "Hodi onfalomesenterikoa (bitelinoa)", que: "[[a:Erdiko hestea]] eta kanpoan geratutako [[a:bitelo zakua]] komunikatzen dituen hodia; odol hodi bitelinoak ditu.", clave: "Behin betiko zilbor-hestea eratzean [[g:itxi eta desagertzen]] da." },
        { id: "ganat6-likidoa", nombre: "Likido amniotikoa", que: "[[a:Amnios barrunbeko likidoa]], gardena eta urtsua.", cifras: "[[n:30 ml]] (10. astea), [[n:200-500 ml]] (30. astea), [[n:800-1000 ml]] (37-38. astea).", clave: "Funtzioak: hazkuntza eta mugimenduak ahalbidetu, kolpeak moteldu eta fetua paretara itsastea galarazi. [[d:5. hilabetetik]] fetuak irensten du ([[n:~400 ml]])." }
      ],
      iguales: {},
      datos: [
        ["Zer odol hodi ditu behin betiko zilbor-hesteak?", "[[n:Bi arteria eta zain bat]].", ["Arteria bat eta bi zain.", "Bi arteria eta bi zain.", "Arteria bat eta zain bat."]],
        ["Nondik dator Wharton-en gai gelatinakara?", "[[c:Finkapen pedikuluaren enbrioi kanpoko mesodermotik]].", ["Amniosaren epiteliotik.", "Bitelo zakutik.", "Enbrioi barruko mesodermotik."]],
        ["Noiz desagertzen da korion barrunbea?", "[[d:3. hilabetetik]] aurrera (amniosa korion plakarekin fusionatzean).", ["2. astean.", "6. hilabetean.", "Erditzean."]],
        ["Zenbat likido amniotiko dago 37-38. astean?", "[[n:800-1000 ml]] (1 L inguru).", ["30 ml.", "200-500 ml.", "2-3 L."]]
      ]
    }
  ]
});
