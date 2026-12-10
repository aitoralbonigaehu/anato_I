// Iturria: 2. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027).
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat2", numero: 2, titulo: "Garapenaren bigarren astea", fuente: "2. gaia (apunteak)",
  img: n => `media/ganat2-image${n}.jpg`,
  familias: [
    {
      id: "ganat2-trofoblastoa", nombre: "Trofoblastoa: zito eta sinzitio", color: "blue",
      agente: "Zitotrofoblastoa (barruan) · sinzitiotrofoblastoa (kanpoan) · lakuak · biloxka primarioak",
      logica: "[[d:8. egunean]] trofoblastoa bi geruzatan banatzen da: [[a:zitotrofoblastoa]] (nukleo bakarreko zelulak, ugaltzen direnak) eta [[a:sinzitiotrofoblastoa]] (nukleo ugariko magma, mintzik gabe, endometrioan sartuago). [[d:9. egunean]] sinzitioan [[a:lakuak]] agertzen dira (garai lakunarra); [[d:11-12. egunetan]] sinusoideak urratu eta [[a:hasierako zirkulazio utero-plazentarioa]] hasten da; [[d:13. egunean]] [[a:biloxka primarioak]].",
      fichas: [
        { id: "ganat2-zito", nombre: "Zitotrofoblastoa", que: "Trofoblastoaren [[a:nukleo bakarreko zelulen]] geruza, barrukoa.", cuando: "[[d:8. egunean]] agertzen da.", clave: "Zelulak ugaldu (mitosia) eta sinziziora migratzen dira." },
        { id: "ganat2-sinzitio", nombre: "Sinzitiotrofoblastoa", que: "Kanpoko geruza: [[a:nukleo ugariko zelula magma]], mintz zelularrik gabe; endometrioan sartuago.", cuando: "[[d:8. egunean]] agertzen da.", clave: "Hemen agertzen dira [[a:lakuak]] eta hark urratzen ditu amaren [[a:sinusoideak]]." },
        { id: "ganat2-lakuak", nombre: "Lakuak (garai lakunarra)", que: "Sinzitiotrofoblastoaren [[a:bakuolak]], handitu eta laku bihurtzen direnak, batez ere mutur enbrionarioan.", cuando: "[[d:9. egunean]]; [[d:11-12. egunetan]] laku sare bat osatzen dute." },
        { id: "ganat2-zirkulazioa", nombre: "Hasierako zirkulazio utero-plazentarioa", que: "Amaren odola [[a:sinzitioaren laku sarean]] zirkulatzen hastea.", cuando: "[[d:11-12. egunetan]].", como: "Sinzitioak endometrioko [[a:sinusoideen]] pareta urratzen du." },
        { id: "ganat2-biloxka", nombre: "Biloxka primarioak", que: "Ile itxurako egiturak: erdian [[a:zitotrofoblastoa]], kanpoan [[a:sinzitiotrofoblastoa]].", cuando: "[[d:13. egunean]].", como: "Zitotrofoblastoa ugaldu eta sinzitioaren barrura sartzen da." }
      ],
      iguales: {},
      datos: [
        ["Zein geruza da nukleo ugariko zelula magma, mintz zelularrik gabekoa?", "[[a:Sinzitiotrofoblastoa]].", ["Zitotrofoblastoa.", "Hipoblastoa.", "Amnioblastoa."]],
        ["Noiz hasten da hasierako zirkulazio utero-plazentarioa?", "[[d:11-12. egunetan]].", ["8. egunean.", "13. egunean.", "3. astean."]],
        ["Zer dute biloxka primarioek erdigunean?", "[[a:Zelula zitotrofoblastikoak]].", ["Enbrioi kanpoko mesodermoa.", "Odol hodiak.", "Sinzitiotrofoblastoa."]],
        ["Zergatik du «garai lakunarra» izena 9. egunak?", "Sinzitiotrofoblastoan [[a:lakuak]] agertzen direlako.", ["Endometrioa edematosoa delako.", "Amnios barrunbea agertzen delako.", "Biloxkak agertzen direlako."]]
      ]
    },
    {
      id: "ganat2-enbrioblastoa", nombre: "Bi orriko ernetze diskoa", color: "teal",
      agente: "Epiblastoa · hipoblastoa · amnios barrunbea · amnioblastoak",
      logica: "2. asteko gertaerarik garrantzitsuena: [[a:bi orriko ernetze diskoa]] (laua). Enbrioblastoa [[a:hipoblastoan]] (zelula kubiko txikiak, blastozelearen aldamenean) eta [[a:epiblastoan]] (zelula zilindriko handiak) banatzen da. Epiblastoan [[a:amnios barrunbea]] agertzen da; zitotrofoblastoaren ondoko zelula epiblastikoak [[a:amnioblastoak]] dira.",
      fichas: [
        { id: "ganat2-epiblastoa", nombre: "Epiblastoa", que: "Disko germinatiboaren [[a:zelula zilindriko handien]] geruza.", clave: "Bertan agertzen da [[a:amnios barrunbea]]." },
        { id: "ganat2-hipoblastoa", nombre: "Hipoblastoa", que: "Disko germinatiboaren [[a:zelula kubiko txikien]] geruza, [[a:blastozelearen]] aldamenean.", deriva: "Haren zelulek [[c:Heuser-en mintza]] (9. eguna) eta [[c:bitelo zaku sekundarioa]] (13. eguna) eratzen dituzte." },
        { id: "ganat2-amnios", nombre: "Amnios barrunbea", que: "[[a:Zelula epiblastikoen artean]] agertzen den barrunbe txikia.", cuando: "[[d:8. egunean]]." },
        { id: "ganat2-amnioblastoak", nombre: "Amnioblastoak", que: "[[a:Zitotrofoblastoaren aldamenean]] dauden zelula epiblastikoak, amnios barrunbea agertzean." }
      ],
      iguales: {},
      datos: [
        ["Zein da garapenaren 2. asteko prozesurik garrantzitsuena?", "[[a:Bi orriko ernetze diskoaren]] eraketa.", ["Hiru orriko diskoaren eraketa (gastrulazioa).", "Notokordaren eraketa.", "Bihotzaren lehen taupada."]],
        ["Zein dira bi orriko ernetze diskoaren bi geruzak?", "[[a:Epiblastoa eta hipoblastoa]].", ["Zitotrofoblastoa eta sinzitiotrofoblastoa.", "Ektodermoa eta endodermoa.", "Somatopleura eta esplaknopleura."]],
        ["Nolakoak dira zelula hipoblastikoak?", "[[a:Kubiko eta txikiak]], blastozelearen ondoan.", ["Zilindriko eta handiak.", "Nukleo ugarikoak.", "Lauak eta keratinizatuak."]]
      ]
    },
    {
      id: "ganat2-mesodermoa", nombre: "Bitelo zakua, enbrioi kanpoko mesodermoa eta korion barrunbea", color: "violet",
      agente: "Heuser-en mintza (9. eguna) → enbrioi kanpoko mesodermoa (11-12) → korion barrunbea (13)",
      logica: "[[d:9. egunean]] hipoblastoaren zelulek [[a:Heuser-en mintza]] (mintz exozelomikoa) eratzen dute: blastozelea [[a:hasierako bitelo zakua]] bihurtzen da. [[d:11-12. egunetan]] [[a:enbrioi kanpoko mesodermoa]] agertzen da eta haren barrunbeak batuz [[a:enbrioi kanpoko zeloma]] (korion barrunbea). Leku bat ez du inguratzen: [[a:finkapen pedikulua]], zilbor-hestearen jatorria.",
      fichas: [
        { id: "ganat2-heuser", nombre: "Heuser-en mintza (mintz exozelomikoa)", que: "[[a:Hipoblastoko zelulek]] eratutako mintza, zitotrofoblastoaren barruko aurpegia estaltzen duena (mutur abenbrionarioa).", cuando: "[[d:9. egunean]].", deriva: "Blastozelea [[c:hasierako bitelo zakua]] (barrunbe exozelomikoa) bihurtzen da." },
        { id: "ganat2-mesoderm-kanpo", nombre: "Enbrioi kanpoko mesodermoa", que: "Zitotrofoblastoaren barruko azalaren eta amnios barrunbearen eta bitelo zakuaren artean dagoen [[a:ehun berria]].", origen: "[[c:Hasierako bitelo zakuaren paretako zelulak]].", cuando: "[[d:11-12. egunetan]]." },
        { id: "ganat2-somatopleura", nombre: "Somatopleura (orri somatikoa)", que: "Enbrioi kanpoko mesodermoaren [[a:paretako orria]].", donde: "[[a:Zitotrofoblastoaren barruko azalean]] eta [[a:amnios barrunbearen]] inguruan." },
        { id: "ganat2-esplakno", nombre: "Esplaknopleura (errai orria)", que: "Enbrioi kanpoko mesodermoaren [[a:errai orria]].", donde: "[[a:Hasierako bitelo zakuaren]] inguruan." },
        { id: "ganat2-korion", nombre: "Korion barrunbea (enbrioi kanpoko zeloma)", que: "Enbrioi kanpoko mesodermoan agertutako [[a:barrunbeak fusionatzean]] sortzen den barrunbe handia.", cuando: "[[d:11-12. egunetan]] agertu; [[d:13. egunean]] askoz handiagoa.", clave: "Amnios barrunbea eta bitelo zakua inguratzen ditu, [[g:finkapen pedikulua izan ezik]]." },
        { id: "ganat2-korion-plaka", nombre: "Korion plaka", que: "Zitotrofoblastoaren barruko aurpegia estaltzen duen [[a:enbrioi kanpoko mesodermoa]], korion barrunbea agertzean.", cuando: "[[d:13. egunean]]." },
        { id: "ganat2-pedikulua", nombre: "Finkapen pedikulua", que: "Enbrioi kanpoko mesodermoak inguratzen [[g:ez]] duen lekua: bi mesodermoak elkartzen ditu eta egiturak bertatik eskegita daude.", deriva: "[[c:Zilbor-hestea]]." },
        { id: "ganat2-bitelo-sek", nombre: "Bitelo zaku sekundarioa (behin betikoa)", que: "Hipoblastoko zelula berriek Heuser-en mintzaren barruko aurpegia estaltzean sortzen den zakua; gero eta txikiagoa.", origen: "[[c:Hipoblastoa]].", cuando: "[[d:13. egunean]]." }
      ],
      iguales: {},
      datos: [
        ["Zer sortzen da finkapen pedikulutik?", "[[c:Zilbor-hestea]].", ["Karena.", "Bitelo zakua.", "Amnios barrunbea."]],
        ["Nondik sortzen da Heuser-en mintza?", "[[c:Hipoblastoko zeluletatik]].", ["Epiblastotik.", "Zitotrofoblastotik.", "Enbrioi kanpoko mesodermotik."]],
        ["Zein da enbrioi kanpoko zelomaren beste izena?", "[[a:Korion barrunbea]].", ["Amnios barrunbea.", "Hasierako bitelo zakua.", "Blastozelea."]],
        ["Zein orrik inguratzen du hasierako bitelo zakua?", "[[a:Esplaknopleurak]] (errai orria).", ["Somatopleurak.", "Korion plakak.", "Amnioblastoek."]],
        ["Noiz bihurtzen da hasierako bitelo zakua bitelo zaku sekundarioa?", "[[d:13. egunean]].", ["8. egunean.", "9. egunean.", "3. astean."]]
      ]
    },
    {
      id: "ganat2-endometrioa", nombre: "Endometrioa 2. astean", color: "amber",
      agente: "Fibrinazko koaguloa · desidua erreakzioa · 13. eguneko odol jarioa",
      logica: "Blastozistoa sartu den lekuan [[a:fibrinazko koagulo]] bat dago; [[d:13. egunean]] epitelioa berreskuratuta. Endometrioak [[a:desidua erreakzioa]] du. [[d:13. egunean]] [[g:odol jario normal]] bat gerta daiteke, hilekoarekin nahas daitekeena: [[g:erditze-data kalkulatzeko]] garrantzitsua.",
      fichas: [
        { id: "ganat2-desidua", nombre: "Desidua erreakzioa", que: "Endometrioaren aldaketak: sinusoideak handitu, [[a:endometrio edematosoa]], zelula [[a:poliedrikoak]] glukogeno eta lipidoz beteak.", cuando: "[[d:11-12. egunetan]].", donde: "Hasieran habiratze eskualdean, gero [[a:endometrio osoan]]." },
        { id: "ganat2-odoljarioa", nombre: "13. eguneko odol jarioa", que: "Umetokiko [[a:odol jario normala]]: endometriotik sinzitiotrofoblastora odol fluxu handiagoa iristen delako.", cuando: "[[d:13. egunean]].", fallo: "[[g:Ez nahastu hilekoarekin]] (28. eguna): erditze-data gaizki kalkulatuko litzateke." },
        { id: "ganat2-koaguloa", nombre: "Fibrinazko koaguloa", que: "Habiratze-lekuan, [[a:epitelioa egon beharko lukeen tokian]] agertzen den koaguloa.", cuando: "[[d:9. egunean]] agertu; [[d:13. egunean]] desagertuta (epitelioa berreskuratuta)." }
      ],
      iguales: {},
      datos: [
        ["Zergatik da garrantzitsua 13. eguneko odol jarioa?", "Hilekoarekin nahas daitekeelako eta [[g:erditze-data]] gaizki kalkula daitekeelako.", ["Abortuaren seinalea delako.", "Ezohiko habiratzea adierazten duelako.", "Karenaren askatzea delako."]],
        ["Nolakoak dira desidua erreakzioko endometrio zelulak?", "[[a:Poliedrikoak]], glukogeno eta lipidoz beteak.", ["Zilindrikoak eta zilioduna.", "Nukleo ugarikoak.", "Lauak eta keratinizatuak."]],
        ["Noiz berreskuratzen du endometrioaren epitelioak osotasuna?", "[[d:13. egunean]].", ["8. egunean.", "9. egunean.", "4. astean."]]
      ]
    }
  ]
});
