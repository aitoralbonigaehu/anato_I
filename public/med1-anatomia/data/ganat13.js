// Iturria: 13. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027). Linfa sistema: apunteetan ez dago garatuta.
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat13", numero: 13, titulo: "Zirkulazio-sistema IV: zain-sistema eta fetuaren zirkulazioa", fuente: "13. gaia (apunteak)",
  img: n => `media/ganat13-image${n}.jpg`,
  familias: [
    {
      id: "ganat13-bitelinoak", nombre: "Zain bitelinoak: porta eta hodi hepatokardiakoak", color: "blue",
      agente: "Duodeno inguruko plexua → porta zaina · gibeleko sinusoideak · hodi hepatokardiakoak",
      logica: "Zain bitelinoek [[a:duodenoaren inguruan]] plexu bat osatzen dute; gero septum transversumeko gibelean sartu eta [[a:gibeleko sinusoideak]]. Gibeletik [[a:hodi hepatokardiakoen]] bidez zain-sinura. Desagertzen dira ezkerreko bitelinoaren urruneko eta hurbileko atalak ([[g:ezkerreko hodi hepatokardiakoa]]) eta eskuinekoaren urrunekoa. Eskuineko bitelinoaren duodeno inguruko zatitik [[c:porta zaina]]; [[a:eskuineko hodi hepatokardiakotik]] [[c:beheko kabaren gibel segmentua]].",
      fichas: [
        { id: "ganat13-porta", nombre: "Porta zaina", origen: "[[c:Eskuineko zain bitelinoa]] (duodeno inguruko plexua).", clave: "Bertan bukatzen dira [[a:goiko mesenterikoa]] (eskuineko bitelinotik) eta [[a:zain esplenikoa]] (bi bitelinoen anastomositik)." },
        { id: "ganat13-esplenikoa", nombre: "Zain esplenikoa", origen: "[[c:Bi zain bitelinoen arteko anastomosia]].", clave: "Bertara [[a:beheko zain mesenterikoa]] (ezkerreko bitelinoaren urruneko atalatik)." },
        { id: "ganat13-goiko-mes", nombre: "Goiko zain mesenterikoa", origen: "[[c:Eskuineko zain bitelinoa]]." },
        { id: "ganat13-hepato-esk", nombre: "Eskuineko hodi hepatokardiakoa", que: "Eskuineko zain bitelinoaren [[a:azken atala]], gibeletik zain-sinura.", deriva: "[[c:Beheko bena kabaren gibel segmentua]]." },
        { id: "ganat13-hepato-ezk", nombre: "Ezkerreko hodi hepatokardiakoa", que: "Ezkerreko zain bitelinoaren azken atala.", deriva: "[[g:Desagertzen da]]." }
      ],
      iguales: {},
      datos: [
        ["Nondik sortzen da porta zaina?", "[[c:Eskuineko zain bitelinotik]] (duodeno inguruko plexua).", ["Ezkerreko zilbor-zainetik.", "Kardinal azpiko zainetatik.", "Ezkerreko zain bitelinotik."]],
        ["Zer bihurtzen da eskuineko hodi hepatokardiakoa?", "[[c:Beheko bena kabaren gibel segmentua]].", ["Porta zaina.", "Hodi benosoa.", "Goiko bena kaba."]],
        ["Nondik sortzen da zain esplenikoa?", "[[c:Bi zain bitelinoen arteko anastomositik]].", ["Eskuineko bitelinotik bakarrik.", "Ezkerreko kardinal azpikotik.", "Ezkerreko zilbor-zainetik."]],
        ["Non garatzen da gibela?", "[[a:Septum transversumaren]] mesodermoan (aurreko hestearen ebaginazioa).", ["Mesenterio dortsalean.", "Zilbor-hestean.", "Bitelo zakuan."]]
      ]
    },
    {
      id: "ganat13-zilbor", nombre: "Zilborreko zainak eta hodi benosoa", color: "teal",
      agente: "Eskuineko zilbor-zaina desagertu · ezkerrekoaren urruneko atala → hodi benosoa",
      logica: "[[g:Eskuineko zilbor-zaina osorik desagertzen]] da. [[a:Ezkerrekoaren]] hurbileko atala desagertzen da; urrunekoak [[a:hodi benosoa]] sortzen du: [[a:eskuineko hodi hepatokardiakoarekiko]] zuzeneko anastomosia. Odol oxigenatuak gibel barneko plexua saihesten du. [[g:Hodi benosoa gibelaren azalean]] dago, ez barruan.",
      fichas: [
        { id: "ganat13-benosoa", nombre: "Hodi benosoa", que: "[[a:Ezkerreko zilbor-zainaren]] eta [[a:eskuineko hodi hepatokardiakoaren]] arteko zuzeneko anastomosia.", donde: "[[g:Gibelaren azalean]] (ez barruan).", deriva: "Jaio ondoren: [[c:gibelaren lotailu benosoa]]." },
        { id: "ganat13-ezk-zilbor", nombre: "Ezkerreko zilbor-zaina", que: "Karenatik [[a:odol oxigenatua]] dakarren zaina (hurbileko atala desagertuta).", deriva: "Jaio ondoren: [[c:gibelaren lotailu borobila]]." },
        { id: "ganat13-esk-zilbor", nombre: "Eskuineko zilbor-zaina", deriva: "[[g:Osorik desagertzen]] da." }
      ],
      iguales: {},
      datos: [
        ["Zer lotzen du hodi benosoak?", "[[a:Ezkerreko zilbor-zaina]] eta [[a:eskuineko hodi hepatokardiakoa]].", ["Porta zaina eta beheko kaba.", "Eskuineko zilbor-zaina eta porta.", "Birika arteria eta aorta."]],
        ["Zer bihurtzen da ezkerreko zilbor-zaina jaio ondoren?", "[[c:Gibelaren lotailu borobila]].", ["Gibelaren lotailu benosoa.", "Erdiko zilbor-lotailua.", "Lotailu arteriosoa."]],
        ["Non dago hodi benosoa?", "[[g:Gibelaren azalean]].", ["Gibelaren barruan, sinusoideen artean.", "Zilbor-hestean.", "Diafragman."]],
        ["Zer bihurtzen da hodi benosoa jaio ondoren?", "[[c:Gibelaren lotailu benosoa]].", ["Gibelaren lotailu borobila.", "Lotailu arteriosoa.", "Lotailu faltziformea."]]
      ]
    },
    {
      id: "ganat13-kardinalak", nombre: "Kardinal zainak eta azigos sistema", color: "violet",
      agente: "Aurreko/atzeko kardinalak → 5.-7. astean: kardinal azpikoak, sakrokardinalak, kardinal gainekoak",
      logica: "[[d:5. astera]] arte aurreko eta atzeko kardinalak (→ kardinal komunak). [[d:5.-7. asteetan]] hiru sistema bilateral: [[a:kardinal azpikoak]] (giltzurrunak, gonadak), [[a:sakrokardinalak]] (beheko gorputz-adarrak) eta [[a:kardinal gainekoak]] (gorputz paretak, saihets artekoak). [[a:Azigos]]: eskuineko kardinal gainekotik + eskuineko atzeko kardinalaren hurbileko atalatik, goiko kabara. Ezkerreko kardinal gainekotik [[a:hemiazigosa]] (9-11) eta [[a:hemiazigos laguntzailea]] (4-8).",
      fichas: [
        { id: "ganat13-azpikoak", nombre: "Kardinal azpiko zainak (subkardinalak)", que: "[[a:Giltzurrunetatik eta gonadetatik]] odola hartzen duten zainak.", cuando: "[[d:5.-7. asteetan]]." },
        { id: "ganat13-sakro", nombre: "Zain sakrokardinalak", que: "[[a:Beheko gorputz-adarretatik]] odola hartzen duten zainak.", cuando: "[[d:5.-7. asteetan]]." },
        { id: "ganat13-gainekoak", nombre: "Kardinal gaineko zainak (suprakardinalak)", que: "[[a:Gorputz paretetatik]] (saihets arteko eta gerriko zainak) odola hartzen duten zainak; atzeko kardinalen lana hartzen dute.", cuando: "[[d:5.-7. asteetan]]." },
        { id: "ganat13-azigos", nombre: "Azigos zaina", origen: "[[c:Eskuineko kardinal gaineko zaina]] eta [[c:eskuineko atzeko kardinalaren hurbileko atala]].", clave: "Eskuineko saihets arteko zain gehienak jasotzen ditu; [[a:goiko bena kabara]] mako bat eginez." },
        { id: "ganat13-hemiazigos", nombre: "Hemiazigos zaina", origen: "[[c:Ezkerreko kardinal gaineko zaina]].", clave: "Ezkerreko [[n:9., 10. eta 11.]] saihets arteko espazioetako zainak; azigosera anastomosiz." },
        { id: "ganat13-hemi-lag", nombre: "Hemiazigos laguntzailea", origen: "[[c:Ezkerreko kardinal gaineko zaina]].", clave: "Ezkerreko [[n:4.-8.]] saihets arteko espazioetako zainak. (1.-3.ak goi ezkerreko saihets arteko zainera → ezkerreko brakiozefalikoa.)" }
      ],
      iguales: {},
      datos: [
        ["Nondik sortzen da azigos zaina?", "[[c:Eskuineko kardinal gaineko zainetik]] (eta eskuineko atzeko kardinalaren hurbileko atalatik).", ["Ezkerreko kardinal gaineko zainetik.", "Eskuineko kardinal azpiko zainetik.", "Eskuineko sakrokardinaletik."]],
        ["Zein saihets arteko espazioetako zainak iristen dira hemiazigos zainera?", "Ezkerreko [[n:9., 10. eta 11.]]ak.", ["Ezkerreko 4.-8.ak.", "Ezkerreko 1.-3.ak.", "Eskuineko guztiak."]],
        ["Zein zainek hartzen dute giltzurrunetako odola?", "[[a:Kardinal azpiko zainek]].", ["Kardinal gaineko zainek.", "Sakrokardinalek.", "Aurreko kardinalek."]],
        ["Noiz agertzen dira kardinal azpiko, sakro eta gaineko zainak?", "[[d:5.-7. asteetan]].", ["3. astean.", "4. astean.", "10. astean."]]
      ]
    },
    {
      id: "ganat13-kabak", nombre: "Beheko eta goiko bena kabak", color: "amber",
      agente: "Beheko kaba: gibel segmentua · giltzurrun segmentua · segmentu sakrokardinala — Goiko kaba: eskuineko kardinal komuna + eskuineko aurreko kardinala",
      logica: "[[a:Beheko kaba]] hiru segmentu: [[a:gibelekoa]] ([[c:eskuineko hodi hepatokardiakoa]]), [[a:giltzurrunekoa]] ([[c:eskuineko kardinal azpikoa]]) eta [[a:sakrokardinala]] ([[c:eskuineko sakrokardinalaren hurbileko atala]]). [[a:Goiko kaba]]: [[c:eskuineko kardinal komuna]] + [[c:eskuineko aurreko kardinalaren hurbileko atala]]. Aurreko kardinalen anastomositik [[c:ezkerreko brakiozefalikoa]]. [[g:Ezkerreko odola eskuinera]] anastomosiz.",
      fichas: [
        { id: "ganat13-kaba-gibel", nombre: "Beheko kabaren gibel segmentua", origen: "[[c:Eskuineko hodi hepatokardiakoa]]." },
        { id: "ganat13-kaba-giltz", nombre: "Beheko kabaren giltzurrun segmentua", origen: "[[c:Eskuineko kardinal azpiko zaina]]." },
        { id: "ganat13-kaba-sakro", nombre: "Beheko kabaren segmentu sakrokardinala", origen: "[[c:Eskuineko sakrokardinalaren hurbileko atala]]." },
        { id: "ganat13-giltz-ezk", nombre: "Ezkerreko giltzurrun zaina", origen: "[[c:Kardinal azpiko zainen arteko anastomosia]]." },
        { id: "ganat13-gonadal-ezk", nombre: "Ezkerreko zain gonadala", origen: "[[c:Ezkerreko kardinal azpikoaren urruneko atala]]." },
        { id: "ganat13-iliako-ezk", nombre: "Ezkerreko zain iliako primitiboa", origen: "[[c:Sakrokardinalen arteko anastomosia]]." },
        { id: "ganat13-iliako-esk", nombre: "Eskuineko zain iliako primitiboa", origen: "[[c:Eskuineko sakrokardinalaren urruneko atala]]." },
        { id: "ganat13-goiko-kaba", nombre: "Goiko bena kaba", origen: "[[c:Eskuineko kardinal komuna]] (bukaerako atala) eta [[c:eskuineko aurreko kardinalaren hurbileko atala]] (hasierakoa).", clave: "Bertara: [[a:bi zain brakiozefalikoak]] eta [[a:azigosa]]." },
        { id: "ganat13-brakio-ezk", nombre: "Ezkerreko zain brakiozefalikoa", origen: "[[c:Aurreko kardinalen arteko anastomosia]].", clave: "Bertara [[a:ezkerreko barneko jugularra]] (ezkerreko aurreko kardinalaren urruneko atala) eta [[a:ezkerreko subklabioa]]." }
      ],
      iguales: {},
      datos: [
        ["Nondik sortzen da beheko bena kabaren giltzurrun segmentua?", "[[c:Eskuineko kardinal azpiko zainetik]].", ["Eskuineko hodi hepatokardiakotik.", "Eskuineko kardinal gaineko zainetik.", "Eskuineko sakrokardinaletik."]],
        ["Nondik sortzen da ezkerreko giltzurrun zaina?", "[[c:Kardinal azpiko zainen arteko anastomositik]].", ["Ezkerreko kardinal azpikoaren urruneko atalatik.", "Ezkerreko sakrokardinaletik.", "Ezkerreko kardinal gainekotik."]],
        ["Nondik sortzen da ezkerreko zain iliako primitiboa?", "[[c:Sakrokardinalen arteko anastomositik]].", ["Ezkerreko sakrokardinaletik.", "Kardinal azpikoen anastomositik.", "Ezkerreko atzeko kardinaletik."]],
        ["Nondik sortzen da goiko bena kaba?", "[[c:Eskuineko kardinal komunetik]] eta [[c:eskuineko aurreko kardinalaren hurbileko atalatik]].", ["Ezkerreko kardinal komunetik.", "Aurreko kardinalen anastomositik.", "Eskuineko kardinal gainekotik."]],
        ["Nondik sortzen da ezkerreko zain brakiozefalikoa?", "[[c:Aurreko kardinalen arteko anastomositik]].", ["Ezkerreko kardinal komunetik.", "Ezkerreko kardinal gainekotik.", "Ezkerreko aurreko kardinalaren hurbileko atalatik."]],
        ["Nondik sortzen da ezkerreko zain gonadala?", "[[c:Ezkerreko kardinal azpikoaren urruneko atalatik]].", ["Kardinal azpikoen anastomositik.", "Ezkerreko sakrokardinaletik.", "Ezkerreko kardinal gainekotik."]]
      ]
    },
    {
      id: "ganat13-fetua", nombre: "Fetuaren zirkulazioa eta jaiotzako aldaketak", color: "pink",
      agente: "Zilbor-zaina (% 80) → hodi benosoa → beheko kaba → zulo obala → aorta · hodi arteriosoa · zilbor-arteriak (% 58)",
      logica: "Karenako odola ([[n:% 80]] saturazioa) ezkerreko zilbor-zainetik → [[a:hodi benosoa]] → beheko kaba → eskuineko aurikula → gehiena [[a:zulo obaletik]] ezkerrera → ezkerreko bentrikulua → aorta (lehen adarrak: miokardioa eta entzefaloa ondo oxigenatuak). Eskuinean geratzen dena → eskuineko bentrikulua → birika enborra → biriken erresistentzia handia dela eta [[a:hodi arteriosotik]] aortara. Zilbor-arterietan [[n:~% 58]]. Jaiotzean lau itxiera.",
      fichas: [
        { id: "ganat13-art-itxiera", nombre: "Zilbor-arterien itxiera", cuando: "[[d:Jaio eta 2-3 minutura]] (funtzionala; fisikoa 3 hilabete inguru).", deriva: "Urrunekoa: [[c:erdiko zilbor-lotailuak]]; hurbilekoa: [[c:goiko gernu maskuriaren arteriak]]." },
        { id: "ganat13-zain-itxiera", nombre: "Zilbor-zainaren eta hodi benosoaren itxiera", cuando: "Arterien [[d:ondoren]] (jaiotzako hurrengo minutuetan).", deriva: "Zilbor-zaina: [[c:lotailu borobila]]; hodi benosoa: [[c:lotailu benosoa]]." },
        { id: "ganat13-arteriosoa", nombre: "Hodi arteriosoa", que: "[[a:Birika arteria eta aorta]] komunikatzen dituen hodia (ezkerreko 6. arkua).", cuando: "[[d:3. hilabeterako]] ixten da.", deriva: "[[c:Lotailu arteriosoa]] (ezkerreko nerbio laringeo atzerakaria inguruan)." },
        { id: "ganat13-obala-itxiera", nombre: "Zulo obalaren itxiera", cuando: "Jaiotzean hasi, [[d:urtebete inguru]].", como: "Ezkerreko aurikulako presioak septum primuma secundumaren aurka bultzatzen du.", clave: "[[n:% 20an]] iragazkor geratzen da." }
      ],
      iguales: {},
      datos: [
        ["Zein da karenatik datorren odolaren oxigeno saturazioa?", "[[n:% 80]] inguru.", ["% 58.", "% 98.", "% 40."]],
        ["Zein da zilbor-arterietako odolaren oxigeno saturazioa, gutxi gorabehera?", "[[n:% 58]] (pixka bat gutxiago).", ["% 80.", "% 95.", "% 20."]],
        ["Zergatik pasatzen da birika enborreko odola aortara fetuan?", "Biriketan [[a:erresistentzia handia]] dagoelako (hodi arteriosoa).", ["Birika arteria itxita dagoelako.", "Zulo obala itxita dagoelako.", "Ezkerreko bentrikulua ahula delako."]],
        ["Noiz ixten da hodi arteriosoa?", "[[d:3. hilabeterako]].", ["Jaio eta 2-3 minutura.", "Urtebetera.", "5 urtetan."]],
        ["Zein ixten da lehenengo jaiotzean?", "[[a:Zilbor-arteriak]] (2-3 minutura).", ["Hodi arteriosoa.", "Zulo obala.", "Hodi benosoa."]],
        ["Zein organok jasotzen dute fetuan odol oxigenatuena?", "[[a:Miokardioak eta entzefaloak]] (aortaren lehen adarrak).", ["Gibelak eta giltzurrunek.", "Beheko gorputz-adarrek.", "Biriketak."]]
      ]
    }
  ]
});
