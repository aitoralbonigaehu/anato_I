// Iturria: 5. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027).
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat5", numero: 5, titulo: "Enbrioi aroa eta fetu aroa: kanpoko itxura", fuente: "5. gaia (apunteak)",
  img: n => `media/ganat5-image${n}.jpg`,
  familias: [
    {
      id: "ganat5-enbrioi", nombre: "Enbrioi aroa: kanpoko itxura", color: "blue",
      agente: "28. eguna (28 somita, faringe-arkuak) → 5. astea (hasikinak) → 42. eguna (1. ertzadura) → 48. eguna (2. ertzadura)",
      logica: "Enbrioi aroa = [[a:organogenesia]]: [[g:sortzetiko malformazio gehienak]] hemen gertatzen dira. [[d:28. egunean]] [[n:28 somita bikote]] inguru eta [[a:faringe-arkuak]]. [[d:5. astean]] gorputz-adarren [[a:hasikinak]] (goikoak lehenago). [[d:42. egunean]] lehen ertzadura (hurbileko/urruneko segmentuak; esku eta oin plakak); [[d:48. egunean]] bigarrena (3 segmentu). Buruak luzeraren [[n:ia erdia]] hartzen du.",
      fichas: [
        { id: "ganat5-28", nombre: "28. eguneko enbrioia", sinZerDa: true, que: "[[n:28 somita bikote]] inguru (26-29), [[a:faringe-arkuak]] eta faringe arraildurak; neuroporoak itxita.", clave: "Somitak zenbatzea zaila denez, [[a:luzera zefalokaudala]] (vertex–ipurdia, mm-tan) erabiltzen da, baina tolesduragatik ez da oso fidagarria." },
        { id: "ganat5-hasikinak", nombre: "Gorputz-adarren hasikinak", que: "Goiko eta beheko gorputz-adarren [[a:hastapenak]].", cuando: "[[d:5. astean]]; behekoak [[d:2-3 egun beranduago]].", donde: "Goikoak perikardio barrunbearen alde dortsalean, [[a:C4-C8]] eta goiko bizkar somiten mailan; behekoak finkapen pedikuluaren alde kaudalean, gerri eta goiko sakro somiten mailan." },
        { id: "ganat5-ertz1", nombre: "Lehen ertzadura", que: "Hasikinetako lehen [[a:konstrikzioa]]: segmentu hurbila eta urruna.", cuando: "[[d:42. egunean]].", clave: "Urruneko zatian [[a:esku eta oin plakak]] eta [[a:hatzetako izpiak]]; atzamarrak behatzak baino lehenago." },
        { id: "ganat5-ertz2", nombre: "Bigarren ertzadura", que: "Bigarren konstrikzioa: [[a:3 segmentu]] (besoa–besaurrea–eskua; izterra–berna–oina).", cuando: "[[d:48. egunean]].", clave: "Ertzaduretatik [[a:ukondoa eta eskumuturra]], [[a:belauna eta orkatila]]. Behekoak 1-2 egun atzeratuta." },
        { id: "ganat5-plakak", nombre: "Sudur eta kristalino plakak", que: "Buruko ektodermoaren [[a:loditasunak]] (kristalinoarena, entzumenarena, sudurrarena).", cuando: "Sudur plaka [[d:32. egunean]]; egun berean kristalino plaka inbaginatu eta hodi kristalinoa." }
      ],
      iguales: {},
      datos: [
        ["Zenbat somita bikote ditu enbrioiak 28. egunean?", "[[n:28]] inguru (26-29).", ["42-44.", "12.", "4."]],
        ["Noiz agertzen da gorputz-adarretako lehen ertzadura?", "[[d:42. egunean]].", ["28. egunean.", "48. egunean.", "32. egunean."]],
        ["Zein agertzen dira lehenago, goiko ala beheko gorputz-adarren hasikinak?", "[[a:Goikoak]]; behekoak 2-3 egun beranduago.", ["Behekoak.", "Aldi berean.", "Behekoak, 2 aste lehenago."]],
        ["Zergatik da garrantzitsua enbrioi aroa malformazioetan?", "[[g:Organogenesia]] delako: organo guztiak eratzen dira.", ["Organoak heltzen direlako.", "Pisu gehiena irabazten delako.", "Karena eratzen delako."]]
      ]
    },
    {
      id: "ganat5-fetu", nombre: "Fetu aroa hilabetez hilabete", color: "teal",
      agente: "3. hil. (aurpegia, hernia fisiologikoa, sexua) → 4.-5. (luzera, lanugoa, mugimenduak) → 6.-9. (pisua, gantza, vernix)",
      logica: "[[d:9. astetik jaiotzara]]: organoak [[g:heltzen]] dira, ez dira berriak sortzen. [[d:3.-5. hilabeteetan]] luzetarako hazkuntza; [[d:6.-9. hilabeteetan]] pisua eta gantza. Buruaren tamaina erlatiboa txikitzen doa: [[n:erdia]] (hasieran) → [[n:herena]] (5. hil.) → [[n:laurdena]] (jaioberria).",
      fichas: [
        { id: "ganat5-hil3", nombre: "3. hilabetea (9-12 asteak)", sinZerDa: true, que: "Aurpegiak [[a:giza itxura]] hartzen du; [[a:hezurtzapen zentro primarioak]] (izterrezurra, garezurra); kanpoko genitalak agerian.", clave: "[[a:Hernia fisiologikoa]]: heste lakioak zilbor-hestera irteten dira eta [[d:12. asterako]] abdomenera itzultzen dira." },
        { id: "ganat5-hil45", nombre: "4. eta 5. hilabeteak", sinZerDa: true, que: "Batez ere [[a:luzetarako hazkuntza]]; [[a:lanugoa]] (ile fina), bekainak eta buruko ilea.", cifras: "5. hilabetearen amaieran luzera zefalokaudala [[n:15 cm]] inguru, pisua [[n:500 g]] inguru.", clave: "Amak [[a:mugimenduak]] antzematen ditu." },
        { id: "ganat5-hil69", nombre: "6.-9. hilabeteak", sinZerDa: true, que: "Batez ere [[a:pisua]] irabazten du ([[d:7.-8. hilabeteetan]] gehiena); hipodermisean gantza.", clave: "6. hilabetean jaiotzea: [[g:zaila bizirik irautea]] (arnas aparatuaren eta ENSaren koordinazioa falta). 7. hilabetean [[n:% 90]]." },
        { id: "ganat5-vernix", nombre: "Vernix caseosa", que: "Larruazaleko guruinek jariatzen duten [[a:gai zuri eta koipetsua]]; larruazala likido amniotikotik babesten du.", cuando: "[[d:8. eta 9. hilabeteetan]]." },
        { id: "ganat5-lanugo", nombre: "Lanugoa", que: "Fetua estaltzen duen [[a:ile fina]].", cuando: "[[d:4.-5. hilabeteetan]]." }
      ],
      iguales: {},
      datos: [
        ["Noiz itzultzen dira heste lakioak zilbor-hestetik abdomenera?", "[[d:12. asterako]].", ["6. astean.", "5. hilabetean.", "Jaiotzean."]],
        ["Zein da buruaren tamaina erlatiboa jaioberrian?", "Luzeraren [[n:laurdena]].", ["Erdia.", "Herena.", "Bostena."]],
        ["Zein da buruaren tamaina erlatiboa 5. hilabetean?", "Luzeraren [[n:herena]].", ["Erdia.", "Laurdena.", "Seiren bat."]],
        ["Zenbat pisatzen du fetuak 5. hilabetearen amaieran?", "[[n:500 g]] inguru.", ["100 g.", "1.500 g.", "3 kg."]],
        ["Noiz jariatzen da vernix caseosa?", "[[d:8. eta 9. hilabeteetan]].", ["3. hilabetean.", "4.-5. hilabeteetan.", "Jaio ondoren."]],
        ["Noiz antzematen ditu amak fetuaren mugimenduak?", "[[d:4.-5. hilabeteetan]].", ["3. hilabetean.", "7. hilabetean.", "2. hilabetean."]],
        ["Zein da 7. hilabetean jaiotako fetuaren biziraupen probabilitatea, apunteen arabera?", "[[n:% 90]].", ["% 50.", "% 10.", "% 100."]]
      ]
    },
    {
      id: "ganat5-iraupena", nombre: "Haurdunaldiaren iraupena eta jaiotza", color: "amber",
      agente: "280 egun (40 aste) azken hilekotik · 266 egun (38 aste) ernalkuntzatik",
      logica: "Haurdunaldia: [[n:280 egun (40 aste)]] [[a:azken hilekoaren hasieratik]] (zehatzagoa) edo [[n:266 egun (38 aste)]] [[a:ernalkuntzatik]]. [[g:Ez nahastu hilekoa 13. eguneko odol jarioarekin]]. Jaioberria: [[n:3-3,5 kg]], luzera zefalokaudala [[n:36 cm]], erpinetik orpora [[n:40-50 cm]].",
      fichas: [
        { id: "ganat5-280", nombre: "Iraupena azken hilekotik", sinZerDa: true, cifras: "[[n:280 egun]] ([[n:40 aste]]).", clave: "Metodo [[a:zehatzagoa]]." },
        { id: "ganat5-266", nombre: "Iraupena ernalkuntzatik", sinZerDa: true, cifras: "[[n:266 egun]] ([[n:38 aste]]).", clave: "Zaila: ernalkuntzaren data ez da ezagutzen (obulazioa aldakorra)." },
        { id: "ganat5-jaioberria", nombre: "Jaioberria", sinZerDa: true, cifras: "[[n:3-3,5 kg]]; luzera zefalokaudala [[n:36 cm]]; erpinetik orpora [[n:40-50 cm]].", otros: "Lehenago jaiotakoak [[a:goiztiarrak]], beranduago jaiotakoak [[a:berantiarrak]]." }
      ],
      iguales: {},
      datos: [
        ["Zenbat irauten du haurdunaldiak azken hilekoaren hasieratik?", "[[n:280 egun]] (40 aste).", ["266 egun (38 aste).", "300 egun (43 aste).", "252 egun (36 aste)."]],
        ["Zenbat irauten du haurdunaldiak ernalkuntzatik?", "[[n:266 egun]] (38 aste).", ["280 egun (40 aste).", "252 egun (36 aste).", "294 egun (42 aste)."]],
        ["Zein da jaioberriaren luzera zefalokaudala?", "[[n:36 cm]] inguru.", ["50 cm.", "15 cm.", "25 cm."]]
      ]
    }
  ]
});
