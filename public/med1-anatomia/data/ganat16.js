// Iturria: 16. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027). Apunteen oharra (15. gaia): azterketan ez dira izen propioak galdetuko; galderak egituraren funtzio edo jatorriaz egiten dira.
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat16", numero: 16, titulo: "Sistema genitala: gonadak eta hodiak", fuente: "16. gaia (apunteak)",
  img: n => `media/ganat16-image${n}.jpg`,
  familias: [
    {
      id: "ganat16-hozi", nombre: "Hozi zelulak eta desberdindu gabeko aroa", color: "blue",
      agente: "Bitelo zakuko endodermoa (3. astea) → alantoidea → atzeko hestearen mesoa → gandor genitala (6. astea) · 6.-7. astea desberdindu gabe",
      logica: "Gonadak [[a:mesonefrosaren aurreko aldean]] garatzen dira. [[d:3. astean]] [[c:bitelo zakuaren endodermoko]] zelulak (alantoidesetik hurbil) bereizten dira: [[a:hasierako hozi zelulak]]. Alantoidea, atzeko hestea eta haren [[a:atzeko mesenterioa]] jarraituz, [[d:6. asterako]] gandor genitalera iristen dira. Gonadaren epitelioa loditu eta [[a:hasierako sexu kordoiak]] sartzen dira. [[d:6.-7. astea]]: [[a:desberdindu gabeko aroa]] (morfologikoki berdinak, genetikoki ez). [[d:7. astetik]] aurrera desberdintzen dira, nahiz eta [[g:sexua fekundazioan determinatzen]] den.",
      fichas: [
        { id: "ganat16-hozi-zelulak", nombre: "Hasierako hozi zelulak", que: "Gero [[a:zelula genitalak]] izango diren zelulak.", origen: "[[c:Bitelo zakuaren endodermoa]], alantoidesetik hurbil.", cuando: "[[d:3. astean]] bereizi; [[d:6. asterako]] gandor genitalera iritsi.", como: "Bidea: [[a:alantoidea]] → [[a:atzeko hestea]] → atzeko hestearen [[a:atzeko mesenterioa]] → gonadak." },
        { id: "ganat16-sexu-kordoiak", nombre: "Hasierako sexu kordoiak", que: "Gonadaren epitelio lodituko zelulak, [[a:muinerantz]] sartzen direnak.", cuando: "Hozi zelulak iristean, [[d:desberdindu gabeko aroan]].", clave: "[[a:Berdinak]] bi sexuetan." },
        { id: "ganat16-desberdindu-gabe", nombre: "Desberdindu gabeko aroa", que: "Gonadak [[a:morfologikoki berdinak]] diren tartea (genetikoki XX edo XY).", cuando: "[[d:6.-7. astea]].", fallo: "Sexua [[g:fekundazioan]] determinatzen da; aro honetan ezaugarriak ez dira oraindik bereizi." },
        { id: "ganat16-paramesonefrikoa", nombre: "Hodi paramesonefrikoa", que: "Hodi [[a:bilaterala]], sistema genitalekoa (ez gernu-sistemakoa).", donde: "Mesonefrosan, [[a:hodi mesonefrikoaren aurre-lateralean]]; goian [[a:zelomara irekita]].", como: "Behera eta erdialdera doa; bi hodiak [[g:fusionatu gabe]] elkartu eta [[a:sinu urogenitalaren atzeko horman]] bukatzen dira (tuberkulu paramesonefrikoa).", deriva: "Emeetan: [[c:tronpak, uteroa eta baginaren goiko herena]]." }
      ],
      iguales: {},
      datos: [
        ["Nondik sortzen dira hasierako hozi zelulak?", "[[c:Bitelo zakuaren endodermotik]], alantoidesetik hurbil.", ["Gonadaren epitelio lodituatik.", "Bitarteko mesodermotik.", "Hodi mesonefrikotik."]],
        ["Noiz iristen dira hozi zelulak gandor genitalera?", "[[d:6. asterako]].", ["3. asterako.", "4. hilabetean.", "12. astean."]],
        ["Zein bide egiten dute hozi zelulek gonadetara?", "[[a:Alantoidea]] → [[a:atzeko hestea]] → haren [[a:atzeko mesenterioa]] → gonadak.", ["Bitelo zakua → zilbor-hestea → gibela → gonadak.", "Alantoidea → urakoa → gernu maskuria → gonadak.", "Aorta dortsala → glomeruluak → gonadak."]],
        ["Zein da desberdindu gabeko aroa?", "[[d:6.-7. astea]].", ["3.-4. astea.", "8.-12. astea.", "4.-5. hilabetea."]],
        ["Noiz determinatzen da sexua?", "[[g:Fekundazioan]].", ["7. astean.", "Hozi zelulak gonadetara iristean.", "4. hilabetean."]],
        ["Non kokatzen da hodi paramesonefrikoa?", "[[a:Hodi mesonefrikoaren aurre-lateralean]], mesonefrosan.", ["Hodi mesonefrikoaren barruan.", "Giltzurrunaren pelbisean.", "Kloakaren aurreko horman."]],
        ["Fusionatzen al dira bi hodi paramesonefrikoak erdialdean elkartzean, hasieran?", "[[g:Ez]]: trenkada batek bereizten ditu, eta bi hodi independente dira.", ["Bai, berehala hodi bakarra eratzen dute.", "Ez dira inoiz elkartzen.", "Bai, baina goiko muturrean bakarrik."]]
      ]
    },
    {
      id: "ganat16-barrabila", nombre: "Arren gonada: barrabila", color: "teal",
      agente: "7. astea · muin kordoiak → barrabil sarea · tunika albuginea · Sertoli (4. hil.) · Leydig (8. astea) → testosterona",
      logica: "[[d:7. astetik]] kordoiak epiteliotik askatu eta [[a:muinera]] sartzen dira ([[a:muin kordoiak]]); epitelioa loditu → [[a:tunika albuginea]]. Hiloan kordoiak findu → [[c:barrabil sarea]], hodixka mesonefrikoekin komunikatzen dena. [[d:4. hilabetean]] [[a:ferra formako]] barrabil kordoiak; trinkoak [[g:pubertarora arte]], gero [[c:hodixka seminiferoak]]. [[a:Sertoli zelulak]] ([[d:4. hilabeterako]]): euspena eta espermatogenesia erregulatu; hormona anti-paramesonefrikoa. [[a:Leydig zelulak]] ([[d:8. astean]]): [[a:testosterona]].",
      fichas: [
        { id: "ganat16-albuginea", nombre: "Tunika albuginea", que: "Barrabilaren [[a:epitelio lodituak]] eratzen duen geruza.", cuando: "[[d:7. astetik]] aurrera." },
        { id: "ganat16-rete", nombre: "Barrabil sarea", que: "Muin kordoiak [[a:hiloan findu]] eta eratzen duten sarea.", clave: "Muin kordoiak eta [[a:hodixka mesonefrikoak]] komunikatzen ditu." },
        { id: "ganat16-seminiferoak", nombre: "Hodixka seminiferoak", que: "Espermatozoideak ekoizten dituzten hodiak.", origen: "[[c:Barrabil kordoiak]] (ferra formakoak, [[d:4. hilabetean]]).", cuando: "[[g:Pubertaroan]] bakuolizatu eta hodi bihurtzen dira; ordura arte trinkoak." },
        { id: "ganat16-sertoli", nombre: "Sertoli zelulak", que: "Barrabil kordoietako [[a:euspen zelulak]].", cuando: "[[d:4. hilabeterako]].", clave: "Espermatozoideen ekoizpena erregulatu; [[a:hormona anti-paramesonefrikoa]] (hodi paramesonefrikoa endekatzeko)." },
        { id: "ganat16-leydig", nombre: "Leydig zelula interstizialak", que: "Barrabil kordoien arteko zelulak.", cuando: "[[d:8. astean]].", clave: "[[a:Testosterona]] ekoizten dute." }
      ],
      iguales: {},
      datos: [
        ["Zer eratzen du barrabilaren epitelio lodituak?", "[[a:Tunika albuginea]].", ["Barrabil sarea.", "Hodixka seminiferoak.", "Epididimoa."]],
        ["Zer bi egitura komunikatzen ditu barrabil sareak?", "[[a:Muin kordoiak]] eta [[a:hodixka mesonefrikoak]].", ["Hodi deferentea eta uretra.", "Epididimoa eta semen xixkua.", "Hodi paramesonefrikoa eta sinu urogenitala."]],
        ["Noiz bihurtzen dira barrabil kordoiak hodixka seminiferoak (barrunbedun)?", "[[g:Pubertaroan]].", ["4. hilabetean.", "8. astean.", "Jaiotzean."]],
        ["Noiz hartzen dute barrabil kordoiek ferra forma?", "[[d:4. hilabetean]].", ["7. astean.", "3. astean.", "Pubertaroan."]],
        ["Zer ekoizten dute Leydig zelulek?", "[[a:Testosterona]].", ["Hormona anti-paramesonefrikoa.", "Estrogenoak.", "Espermatozoideak."]],
        ["Noiz agertzen dira Leydig zelulak?", "[[d:8. astean]].", ["4. hilabetean.", "6. astean.", "Pubertaroan."]],
        ["Zein zelulek ekoizten dute hodi paramesonefrikoa endekarazten duen hormona?", "[[a:Sertoli zelulek]].", ["Leydig zelulek.", "Folikulu zelulek.", "Hozi zelulek."]]
      ]
    },
    {
      id: "ganat16-semen-bidea", nombre: "Arren hodiak: semen bidea eta aztarnak", color: "violet",
      agente: "Hodi mesonefrikoa mantendu → epididimoa, hodi deferentea, semen xixkua · paramesonefrikoa endekatu → barrabil apendizea, prostataren utrikulua",
      logica: "Arretan [[a:hodi mesonefrikoa mantentzen]] da eta [[g:paramesonefrikoa endekatzen]] (hormona anti-paramesonefrikoa + testosterona). Goiko hodixka mesonefrikoak ([[a:epigenitalak]]) → [[c:hodixka eferenteak]]; behekoak ([[a:paragenitalak]]) endekatu → [[c:paradidimoa]]. Hodi mesonefrikotik [[c:epididimoa]] eta [[c:hodi deferentea]]; deferentearen muturreko kimutik [[c:semen xixkua]]; biak elkartuta [[a:hodi isurlea]] → [[a:uretra prostatikoa]]. Paramesonefrikoaren aztarnak: [[c:barrabil apendizea]] eta [[c:prostataren utrikulua]].",
      fichas: [
        { id: "ganat16-eferenteak", nombre: "Hodixka eferenteak", origen: "[[c:Hodixka epigenitalak]] (goiko hodixka mesonefrikoak).", que: "[[a:Barrabil sarea eta epididimoa]] lotzen dituzten hodixkak." },
        { id: "ganat16-paradidimoa", nombre: "Paradidimoa", que: "Funtzio argirik gabeko [[a:aztarna]], epididimoaren eta barrabilaren artean.", origen: "[[c:Hodixka paragenitalak]] (behekoak; ez dute barrabil sarearekin kontakturik)." },
        { id: "ganat16-epididimoa", nombre: "Epididimoa", que: "Hodi [[a:oso bihurritua]]; espermatozoideak heltzen eta metatzen dira.", origen: "[[c:Hodi mesonefrikoa]].", donde: "Barrabilaren alde kaudaletik ateratzen da; helduan barrabilaren gainean." },
        { id: "ganat16-deferentea", nombre: "Hodi deferentea", que: "Hodi [[a:luze, leun eta zuzena]].", origen: "[[c:Hodi mesonefrikoa]].", donde: "Iztai hoditik barrunbe pelbikora; [[a:uretra prostatikoan]] bukatzen da." },
        { id: "ganat16-semen-xixkua", nombre: "Semen xixkua", que: "Likido seminala aberasten duen [[a:guruina]] (bikoitza, simetrikoa).", origen: "[[c:Hodi deferentearen muturreko kimua]], prostatatik hurbil.", donde: "Gernu maskuriaren [[a:atzeko horman]].", clave: "Deferentearekin elkartzean [[a:hodi isurlea]]." },
        { id: "ganat16-apendizea", nombre: "Barrabil apendizea", que: "Funtziorik gabeko [[a:aztarna]], barrabilaren goiko aldean.", origen: "[[c:Hodi paramesonefrikoa]].", fallo: "Batzuetan [[g:bihurritu]] eta mina ematen du (ez da barrabilaren bihurketa)." },
        { id: "ganat16-utrikulua", nombre: "Prostataren utrikulua", que: "Prostata barruko [[a:zaku itsua]], bi semen bideen artean.", origen: "[[c:Hodi paramesonefrikoa]]." }
      ],
      iguales: {},
      datos: [
        ["Zein da semen bidearen ordena?", "Barrabil kordoiak → [[a:barrabil sarea]] → hodixka eferenteak → epididimoa → hodi deferentea → uretra.", ["Barrabil kordoiak → hodixka eferenteak → barrabil sarea → hodi deferentea → epididimoa → uretra.", "Barrabil sarea → epididimoa → hodixka eferenteak → hodi deferentea → uretra.", "Barrabil kordoiak → epididimoa → barrabil sarea → hodi deferentea → uretra."]],
        ["Nondik sortzen da hodi deferentea?", "[[c:Hodi mesonefrikotik]].", ["Hodi paramesonefrikotik.", "Sinu urogenitaletik.", "Hodixka paragenitaletatik."]],
        ["Nondik sortzen dira hodixka eferenteak?", "[[c:Hodixka epigenitaletatik]] (goiko hodixka mesonefrikoak).", ["Hodixka paragenitaletatik.", "Hodi paramesonefrikotik.", "Barrabil kordoietatik."]],
        ["Zer geratzen da hodixka paragenitalen aztarna gisa?", "[[c:Paradidimoa]].", ["Barrabil apendizea.", "Prostataren utrikulua.", "Epididimoa."]],
        ["Nondik sortzen da semen xixkua?", "[[c:Hodi deferentearen muturreko kimutik]].", ["Uretra prostatikoaren ebaginaziotik.", "Hodi paramesonefrikotik.", "Sinu urogenitaletik."]],
        ["Zein bi egituraren batasunak eratzen du hodi isurlea?", "[[a:Hodi deferenteak]] eta [[a:semen xixkuak]].", ["Epididimoak eta hodi deferenteak.", "Prostatak eta semen xixkuak.", "Uretrak eta prostataren utrikuluak."]],
        ["Zein dira hodi paramesonefrikoaren aztarnak arretan?", "[[c:Barrabil apendizea]] eta [[c:prostataren utrikulua]].", ["Paradidimoa eta epididimoa.", "Epooforoa eta paraooforoa.", "Semen xixkua eta hodi isurlea."]],
        ["Zergatik endekatzen da hodi paramesonefrikoa arretan?", "[[a:Hormona anti-paramesonefrikoagatik]] (Sertoli) eta testosteronagatik.", ["Estrogenorik ez dagoelako bakarrik.", "Giltzurrunak igotzean tiratzen delako.", "Gubernakuluak estutzen duelako."]],
        ["Non bukatzen da hodi deferentea?", "[[a:Uretra prostatikoan]].", ["Zakil-uretran.", "Gernu maskurian.", "Mintzezko uretran."]]
      ]
    },
    {
      id: "ganat16-obarioa", nombre: "Emeen gonada eta hodiak: obarioa, tronpak, uteroa", color: "amber",
      agente: "Kortex kordoiak (2. belaunaldia) → folikulu zelulak · obozito primarioak · paramesonefrikoa mantendu → tronpak, uteroa · mesonefrikoa endekatu → epooforoa, paraooforoa",
      logica: "[[d:7. astetik]] lehen kordoiak muinean [[g:endekatzen]] dira; epitelio lodituatik [[a:bigarren belaunaldia]]: [[a:kortex kordoiak]]. Haien zelulak askatu → [[c:folikulu zelulak]], [[a:oogoniak]] inguratu → [[c:obozito primarioak]] ([[d:4.-5. hilabetean]]). Emeetan ez dago testosteronarik (ez Leydig); karenak estrogenoak: [[g:mesonefrikoa endekatu]], [[a:paramesonefrikoa mantendu]]. Paramesonefrikoetatik [[c:tronpak]] (goian irekita), elkartuta [[c:utero hodia]] → uteroaren gorputza eta lepoa (endometrioa). Miometrioa eta perimetrioa [[c:inguruko mesenkimatik]].",
      fichas: [
        { id: "ganat16-kortex-kordoiak", nombre: "Kortex kordoiak", que: "Kordoien [[a:bigarren belaunaldia]], kortexeko epitelio lodituatik.", como: "Zelulak epiteliotik askatu eta muinean sakabanatzen dira.", deriva: "[[c:Folikulu zelulak]].", fallo: "Lehen belaunaldia [[g:muinean endekatzen]] da." },
        { id: "ganat16-obozitoak", nombre: "Obozito primarioak", que: "[[a:Oogoniak]] folikulu zelulez inguratuta, obarioaren barruan.", cuando: "[[d:4.-5. hilabetean]].", origen: "Oogoniak bitelo zakutik etorritako [[c:hozi zeluletatik]]." },
        { id: "ganat16-tronpak", nombre: "Tronpak", que: "Obarioetatik hurbil [[a:irekita]] dauden hodiak, obozitoa hartzeko.", origen: "[[c:Hodi paramesonefrikoaren goiko atala]]." },
        { id: "ganat16-uteroa", nombre: "Uteroa", que: "Gorputza eta lepoa, [[a:utero hodiaz]] eratuak.", origen: "Endometrioa [[c:hodi paramesonefrikoetatik]] (elkartuta); miometrioa eta perimetrioa [[c:inguruko mesenkimatik]].", como: "Bi hodien arteko trenkada galtzen da → hodi bakarra." },
        { id: "ganat16-epooforoa", nombre: "Epooforoa eta paraooforoa", que: "Funtziorik gabeko [[a:aztarnak]], mesoobarioan.", origen: "[[c:Hodi mesonefrikoa]] (endekatzean)." },
        { id: "ganat16-mesoak", nombre: "Emeen mesoak", partes: "[[a:Mesoobarioa]] (obarioa eta tronpak), [[a:mesosalpinx]] (tronparena), [[a:mesometrioa]] (uteroarena = lotailu zabala).", clave: "Bertatik iristen zaizkie odol hodiak eta nerbioak." }
      ],
      iguales: {},
      datos: [
        ["Zergatik endekatzen da hodi mesonefrikoa emeetan?", "[[a:Testosteronarik]] ez dagoelako (ez dago Leydig zelularik).", ["Hormona anti-paramesonefrikoagatik.", "Estrogenoek zuzenean suntsitzen dutelako.", "Giltzurrunak igotzean tiratzen delako."]],
        ["Zer gertatzen zaie lehen sexu kordoiei emeetan?", "Muinean [[g:endekatzen]] dira; bigarren belaunaldia (kortex kordoiak) sortzen da.", ["Barrabil sarea eratzen dute.", "Folikulu zelulak bihurtzen dira zuzenean.", "Tunika albuginea eratzen dute."]],
        ["Zer bihurtzen dira kortex kordoietako zelulak?", "[[c:Folikulu zelulak]].", ["Oogoniak.", "Leydig zelulak.", "Sertoli zelulak."]],
        ["Noiz ikusten dira obozito primarioak?", "[[d:4.-5. hilabetean]].", ["7. astean.", "3. astean.", "Pubertaroan."]],
        ["Uteroaren zein geruza sortzen da hodi paramesonefrikoetatik?", "[[c:Endometrioa]].", ["Miometrioa.", "Perimetrioa.", "Miometrioa eta perimetrioa."]],
        ["Zer dira epooforoa eta paraooforoa?", "[[c:Hodi mesonefrikoaren]] aztarnak emeetan.", ["Hodi paramesonefrikoaren aztarnak.", "Gubernakuluaren aztarnak.", "Kortex kordoien aztarnak."]],
        ["Zergatik daude tronpak goiko muturrean irekita?", "Hodi paramesonefrikoa [[a:zelomara irekita]] zegoelako: obozitoa obariotik hartzeko.", ["Bagina sortu ondoren apurtzen direlako.", "Mesoobarioak irekitzen dituelako.", "Hodi mesonefrikoarekin komunikatzen direlako."]],
        ["Zer da mesometrioa?", "Uteroaren mesoa, [[a:lotailu zabala]].", ["Tronparen mesoa.", "Obarioaren eta tronpen arteko mesoa.", "Gubernakuluaren aztarna."]]
      ]
    },
    {
      id: "ganat16-bagina", nombre: "Bagina eta pelbiko zaku-hondoak", color: "rose",
      agente: "Erraboil sinubaginalak → plaka baginala · 9. astean bakuolizatu · 5. hilabetean lumena · goiko 1/3 mesodermikoa, beheko 2/3 endodermikoa",
      logica: "Utero hodia [[a:sinu urogenitalaren atzeko horman]] jartzen da kontaktuan eta [[a:erraboil sinubaginalak]] eragiten ditu → [[a:plaka baginala]]. [[d:9. astean]] erraboila bakuolizatzen hasten da; [[d:5. hilabetean (~20. astea)]] lumena guztiz eratuta. [[n:Goiko 1/3]] (fornixa) [[c:mesodermikoa]] (paramesonefrikoa); [[n:beheko 2/3]] [[c:endodermikoa]] (sinu urogenitala). Kanpoko zuloan [[a:himena]], aro perinatalean zulatzen dena. Paramesonefrikoek mesoa eramaten dute → [[a:lotailu zabala]], pelbisa bi zaku-hondotan banatuz.",
      fichas: [
        { id: "ganat16-erraboila", nombre: "Erraboil sinubaginala", que: "Sinu urogenitalaren atzeko horman agertzen den [[a:goragunea]].", origen: "[[c:Sinu urogenitala]] (utero hodiaren kontaktua).", cuando: "[[d:9. astean]] bakuolizatzen hasten da.", deriva: "[[c:Plaka baginala]] → baginaren [[n:beheko 2/3]]." },
        { id: "ganat16-bagina-goiko", nombre: "Baginaren goiko herena (fornixa)", que: "Uteroaren barrunbearekin kontaktuan dagoen atala.", origen: "[[c:Hodi paramesonefrikoak]] (mesodermikoa)." },
        { id: "ganat16-bagina-beheko", nombre: "Baginaren beheko bi herenak", origen: "[[c:Sinu urogenitala]] (erraboil sinubaginala): endodermikoa.", cuando: "Lumena [[d:5. hilabetean]] guztiz eratuta." },
        { id: "ganat16-himena", nombre: "Himena", que: "Baginaren kanpoko zuloko [[a:mintza]] (sinu urogenitaleko eta baginako zelulak).", cuando: "[[d:Aro perinatalean]] zulatzen da.", fallo: "Zulatu gabe geratzea anomalia da; [[g:zulatzea eta apurtzea ez dira gauza bera]]." },
        { id: "ganat16-besikouterinoa", nombre: "Zaku-hondo besikouterinoa", que: "Lotailu zabalak mugatzen duen [[a:aurreko]] zaku-hondoa.", donde: "[[a:Gernu maskuriaren eta uteroaren]] artean." },
        { id: "ganat16-errektouterinoa", nombre: "Zaku-hondo errektouterinoa", que: "Lotailu zabalak mugatzen duen [[a:atzeko]] zaku-hondoa.", donde: "[[a:Uteroaren eta ondestearen]] artean.", clave: "Zutik, [[a:likidoak]] bertan pilatzen dira; haurdunaldi ektopikoa ere bertan gerta daiteke." },
        { id: "ganat16-lotailu-zabala", nombre: "Lotailu zabala", que: "Hodi paramesonefrikoek erdialdera doazenean [[a:arrastatzen duten mesoa]].", clave: "Uterotik alboko paretetara; pelbisa [[a:bi zaku-hondotan]] banatzen du." }
      ],
      iguales: {},
      datos: [
        ["Zein jatorri du baginaren goiko herenak?", "[[c:Mesodermikoa]], hodi paramesonefrikoetatik.", ["Endodermikoa, sinu urogenitaletik.", "Ektodermikoa.", "Endodermikoa, alantoidetik."]],
        ["Zein jatorri dute baginaren beheko bi herenek?", "[[c:Endodermikoa]], sinu urogenitaletik (erraboil sinubaginala).", ["Mesodermikoa, hodi paramesonefrikoetatik.", "Mesodermikoa, hodi mesonefrikoetatik.", "Ektodermikoa, proktodeotik."]],
        ["Noiz hasten da erraboil sinubaginala bakuolizatzen?", "[[d:9. astean]].", ["5. astean.", "5. hilabetean.", "Jaiotzean."]],
        ["Noiz dago baginaren lumena guztiz eratuta?", "[[d:5. hilabetean]].", ["9. astean.", "3. hilabetean.", "Aro perinatalean."]],
        ["Noiz zulatzen da himena?", "[[d:Aro perinatalean]].", ["Pubertaroan.", "5. hilabetean.", "Lehen hilerokoan."]],
        ["Zein bi egituraren artean dago zaku-hondo errektouterinoa?", "[[a:Uteroaren eta ondestearen]] artean.", ["Gernu maskuriaren eta uteroaren artean.", "Obarioaren eta tronparen artean.", "Baginaren eta uretraren artean."]],
        ["Zerk mugatzen ditu pelbiko bi zaku-hondoak?", "[[a:Lotailu zabalak]] (mesometrioa).", ["Mesoobarioak.", "Uteroaren lotailu biribilak.", "Gubernakuluak."]],
        ["Zergatik dute garrantzi klinikoa zaku-hondoek?", "Zutik, infekzioen [[a:likidoak]] bertan pilatzen direlako.", ["Ureterrak bertan sartzen direlako.", "Hodi deferenteak bertatik igarotzen direlako.", "Obozitoak bertan heltzen direlako."]]
      ]
    },
    {
      id: "ganat16-jaisketa", nombre: "Gonaden jaisketa eta kanpo genitalak", color: "green",
      agente: "Gubernakulua (pasiboa) · 3. hil. barrabila pelbis zoruan · luzapen baginala → iztai hodia · tuberkulua, tolespen uretralak, ezpain-eskrotalak",
      logica: "Gonadak [[a:giltzurrunen aurkako]] bidea egiten dute. [[a:Gubernakuluak]] (gonadatik larruazalera) gonada finko mantentzen du gorputza hazten den bitartean: [[g:jaitsiera pasiboa]]. Arretan [[d:3. hilabetean]] barrabila pelbis zoruan; [[a:luzapen baginalak]] horma eramaten du eta [[c:iztai hodia]] sortzen da (ez da guztiz ixten → [[g:iztai herniak gizonetan]]). Emeetan gubernakulutik [[c:lotailu utero-obarikoa]] eta [[c:uteroaren lotailu biribila]]. Kanpo genitalak berdinak [[d:6.-7. astera]] arte: [[a:tuberkulu genitala]], [[a:tolespen uretralak]], [[a:tolespen ezpain-eskrotalak]].",
      fichas: [
        { id: "ganat16-gubernakulua", nombre: "Gubernakulua", que: "Gonadatik [[a:larruazaleraino]] doan lotailu gidaria.", como: "Gonada finko mantendu eta gorputza hazten da: [[g:jaitsiera pasiboa]].", deriva: "Emeetan: [[c:lotailu utero-obarikoa]] eta [[c:uteroaren lotailu biribila]]." },
        { id: "ganat16-luzapen-baginala", nombre: "Luzapen baginala", que: "Pelbi barrunbetik eskrotora doan [[a:ebaginazioa]] (gubernakuluaren atzean).", cuando: "[[d:3. hilabetean]].", deriva: "Hormak estutu → [[c:iztai hodia]].", clave: "[[a:Abdomeneko hormaren geruzak]] eramaten ditu barrabilaren inguruko geruza bihurtzeko." },
        { id: "ganat16-iztai-hodia", nombre: "Iztai hodia", que: "Pelbi barrunbea eta eskrotoa lotzen dituen hodia.", origen: "[[c:Luzapen baginala]].", clave: "Arretan ez da guztiz ixten (nerbioak, hodiak, deferentea) → [[g:iztai herniak gizonetan]]. Emeetan txikiagoa eta itxia: lotailu biribila bakarrik." },
        { id: "ganat16-tuberkulua", nombre: "Tuberkulu genitala", que: "Kloaka mintzaren [[a:aurreko]] goragunea.", cuando: "[[d:4. astean]].", deriva: "Emeetan [[c:klitoriaren glandea]]; arretan [[c:faloa]] (zakila)." },
        { id: "ganat16-tolespen-uretralak", nombre: "Tolespen uretralak (urogenitalak)", que: "Kloaka tolespenak, trenkadatu ondoren sinuaren ertzetan.", deriva: "Emeetan [[c:ezpain txikiak]]; arretan ildoa ixten da → [[c:zakil-uretra]] eta [[c:zakil errafea]]." },
        { id: "ganat16-ezpain-eskrotalak", nombre: "Tolespen ezpain-eskrotalak", que: "Goragune genitalak, kloaka tolespenen alboan.", deriva: "Emeetan [[c:ezpain nagusiak]]; arretan [[c:eskroto poltsak]] eta [[c:eskroto errafea]]." },
        { id: "ganat16-ildo-urogenitala", nombre: "Ildo urogenitala", que: "Mintz urogenitala apurtzean agertzen den erdiko ildoa.", cuando: "[[d:7. astearen bukaeran]].", deriva: "Emeetan [[c:baginaren bestibulua]] (uretra aurrean, bagina atzean); arretan ixten da ([[d:4. hilabetean]] osorik)." }
      ],
      iguales: {},
      datos: [
        ["Zerk gidatzen du gonaden jaitsiera?", "[[a:Gubernakuluak]], gonadatik larruazaleraino.", ["Hodi deferenteak.", "Lotailu zabalak.", "Hodi paramesonefrikoak."]],
        ["Nolakoa da gonaden jaitsiera?", "[[g:Pasiboa]]: gubernakuluak finko mantentzen ditu eta gorputza hazten da.", ["Aktiboa, gonaden muskulu propioengatik.", "Testosteronak eragindako uzkurdurarengatik.", "Giltzurrunek bultzatuta."]],
        ["Noiz dago barrabila pelbis barrunbearen zoruan?", "[[d:3. hilabetean]].", ["7. astean.", "5. hilabetean.", "Jaiotzean."]],
        ["Nondik sortzen da iztai hodia?", "[[c:Luzapen baginaletik]].", ["Gubernakulutik.", "Hodi mesonefrikotik.", "Tolespen uretraletatik."]],
        ["Zergatik dira iztai herniak gizonetan bakarrik?", "Gizonetan iztai hodia [[g:ez delako guztiz ixten]].", ["Emeek ez dutelako gubernakulurik.", "Gizonetan ez dagoelako luzapen baginalik.", "Emeetan iztai hodia zabalagoa delako."]],
        ["Zer bi lotailu sortzen dira gubernakulutik emeetan?", "[[c:Lotailu utero-obarikoa]] eta [[c:uteroaren lotailu biribila]].", ["Lotailu zabala eta mesoobarioa.", "Mesosalpinxa eta mesometrioa.", "Obarioaren euspen lotailua eta lotailu zabala."]],
        ["Noiz arte dira berdinak kanpo genitalak bi sexuetan?", "[[d:6.-7. astera]] arte.", ["4. astera arte.", "3. hilabetera arte.", "Jaiotzera arte."]],
        ["Zer sortzen da tuberkulu genitaletik emeetan?", "[[c:Klitoriaren glandea]].", ["Ezpain txikiak.", "Ezpain nagusiak.", "Baginaren bestibulua."]],
        ["Zer sortzen da tolespen uretraletatik emeetan?", "[[c:Ezpain txikiak]].", ["Ezpain nagusiak.", "Klitoriaren glandea.", "Himena."]],
        ["Zer sortzen da tolespen ezpain-eskrotaletatik arretan?", "[[c:Eskroto poltsak]] (eta eskroto errafea).", ["Zakil-uretra.", "Glandea.", "Prepuzioa."]],
        ["Zer bihurtzen da ildo urogenitala emeetan?", "[[c:Baginaren bestibulua]].", ["Ezpain nagusiak.", "Uteroaren lepoa.", "Himena."]],
        ["Zer da zakil errafea?", "Uretra ildoa [[a:ixtean]] zakilaren azpian geratzen den marka.", ["Bi eskroto poltsen arteko marka.", "Glandearen inguruko ildo zirkularra.", "Prepuzioaren ertza."]]
      ]
    }
  ]
});
