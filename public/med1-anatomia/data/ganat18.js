// Iturria: 18. gaia — Giza Anatomia I (komisioaren apunteak 2026-2027). Apunteen arabera 4. poltsa bakar gisa ikasten da (4.a eta 5.a batera).
// Markak: a = egitura · c = jatorria edo eratorria · d = garaia · n = zifra · g = kontuz
window.registerTema({
  id: "ganat18", numero: 18, titulo: "Burua eta lepoa II: poltsak, tiroidea, aurpegia eta ahoa", fuente: "18. gaia (apunteak)",
  img: n => `media/ganat18-image${n}.jpg`,
  familias: [
    {
      id: "ganat18-poltsak", nombre: "Faringe poltsak eta haien eratorriak", color: "blue",
      agente: "1. tronpa + tinpano kutxa · 2. aho sabaiko amigdala · 3. beheko paratiroideak + timoa · 4. goiko paratiroideak + gorputz ultimobrankiala",
      logica: "Poltsak [[a:barneko inbaginazio endodermikoak]] dira, arkuen artean ([[d:4. astetik 7.era]]). [[a:1. poltsa]] (sakonune tubotinpanikoa): hurbiletik [[c:tronpa faringotinpanikoa]], muturretik [[c:tinpano kutxa]]. [[a:2. poltsa]]: [[c:aho sabaiko amigdala]]. [[a:3. poltsa]]: dortsaletik [[c:beheko paratiroideak]], bentraletik [[c:timoa]]. [[a:4. poltsa]]: dortsaletik [[c:goiko paratiroideak]], bentraletik [[c:gorputz ultimobrankiala]] (C zelulak). [[g:Paratiroideen izena behin betiko kokapenarena da]]: 3. poltsakoak timoarekin jaisten dira → behekoak.",
      fichas: [
        { id: "ganat18-poltsa1", nombre: "1. faringe poltsa", que: "Asko sakontzen den poltsa: [[a:sakonune tubotinpanikoa]].", deriva: "Hurbileko atal hodi formakotik [[c:tronpa faringotinpanikoa]]; muturreko zabalgunetik [[c:tinpano kutxa]]." },
        { id: "ganat18-poltsa2", nombre: "2. faringe poltsa", deriva: "[[c:Aho sabaiko amigdala]].", cuando: "[[d:5. astean]] hasi; ehun linfatikoa [[d:3.-5. hilabetean]]; funtzionala [[d:5. hilabetean]]." },
        { id: "ganat18-poltsa3", nombre: "3. faringe poltsa", partes: "Alde [[a:dortsala]] eta [[a:bentrala]].", deriva: "Dortsaletik [[c:beheko paratiroideak]]; bentraletik [[c:timoa]].", clave: "Biak [[a:jaisten]] dira: timoa behera eta erdialdera, paratiroidea harekin." },
        { id: "ganat18-poltsa4", nombre: "4. faringe poltsa", partes: "Alde [[a:dortsala]] eta [[a:bentrala]].", deriva: "Dortsaletik [[c:goiko paratiroideak]]; bentraletik [[c:gorputz ultimobrankiala]]." },
        { id: "ganat18-timoa", nombre: "Timoa", que: "Immunitate sistemako organo [[a:bakarra]], bi aldeetan eratua.", origen: "[[c:3. poltsaren alde bentrala]].", cuando: "Pubertarora arte garatu; gero [[g:endekatzen]] da.", como: "Beherantz eta alde medialerantz jaisten da, beheko paratiroidea eramanez." },
        { id: "ganat18-ultimobrankiala", nombre: "Gorputz ultimobrankiala", origen: "[[c:4. poltsaren alde bentrala]].", como: "Jaitsi eta [[a:tiroidean barneratzen]] da.", deriva: "[[c:C zelulak]]: [[a:kaltzitonina]] (kaltzioaren erregulazioa)." },
        { id: "ganat18-paratiroideak", nombre: "Paratiroide guruinak", que: "[[n:4]] guruin (2 goiko, 2 beheko), tiroidearen [[a:atzealdean]]; paratohormona.", origen: "Behekoak [[c:3. poltsatik]]; goikoak [[c:4. poltsatik]].", fallo: "Izena [[g:behin betiko kokapenarena]] da, ez jatorriarena." }
      ],
      iguales: {},
      datos: [
        ["Zer sortzen da 1. faringe poltsatik?", "[[c:Tronpa faringotinpanikoa]] eta [[c:tinpano kutxa]].", ["Aho sabaiko amigdala.", "Kanpoko entzumen hodia.", "Timoa."]],
        ["Zer sortzen da 2. faringe poltsatik?", "[[c:Aho sabaiko amigdala]].", ["Timoa.", "Beheko paratiroideak.", "Tinpano kutxa."]],
        ["Noiz da funtzionala aho sabaiko amigdala?", "[[d:5. hilabetean]].", ["5. astean.", "Jaiotzean.", "2 urterekin."]],
        ["Nondik sortzen da timoa?", "[[c:3. poltsaren alde bentraletik]].", ["3. poltsaren alde dortsaletik.", "4. poltsaren alde bentraletik.", "2. poltsatik."]],
        ["Nondik sortzen dira beheko paratiroide guruinak?", "[[c:3. poltsatik]] (alde dortsala).", ["4. poltsatik.", "2. poltsatik.", "Gorputz ultimobrankialetik."]],
        ["Nondik sortzen dira goiko paratiroide guruinak?", "[[c:4. poltsatik]] (alde dortsala).", ["3. poltsatik.", "1. poltsatik.", "Hodi tiroglosotik."]],
        ["Zergatik daude 3. poltsako paratiroideak 4.ekoak baino beherago?", "[[a:Timoarekin batera]] jaisten direlako.", ["Tiroideak behera bultzatzen dituelako.", "4. poltsa 3.a baino beherago dagoelako.", "Gorputz ultimobrankialak eramaten dituelako."]],
        ["Zer zelula sortzen dira gorputz ultimobrankialetik?", "[[c:C zelulak]] (kaltzitonina).", ["Paratiroideko zelulak.", "Timoko linfozitoak.", "Tiroideko folikulu zelulak."]],
        ["Zer gertatzen zaio timoari pubertaroaren ondoren?", "[[g:Endekatzen]] da; helduan ia funtziorik gabe.", ["Hazten jarraitzen du.", "Tiroidean barneratzen da.", "Paratiroide bihurtzen da."]],
        ["Zer jariatzen dute C zelulek?", "[[a:Kaltzitonina]].", ["Paratohormona.", "Tiroxina.", "Glukagoia."]]
      ]
    },
    {
      id: "ganat18-arraildurak", nombre: "Faringe arraildurak: tinpano mintza eta sinu zerbikala", color: "teal",
      agente: "1. arraildura → kanpoko entzumen hodia · tinpano mintza: ekto + meso + endo · besteak 2. arkuak estali → sinu zerbikala",
      logica: "[[a:1. arraildura]] sakondu eta luzatzen da: [[c:kanpoko entzumen hodia]]. 1. poltsarekin batzen da ([[g:ez fusionatu]], muga ez da irekitzen) eta tartean [[c:tinpano mintza]] geratzen da, [[n:hiru]] jatorrikoa: kanpoan [[a:ektodermoa]], barnean [[a:endodermoa]], tartean [[a:mesodermo]] fina. Gainerako arraildurak [[g:desagertzen]] dira: [[a:2. arkuaren mesenkima]] behera hazi eta 3. eta 4.en gainetik pasatzen da; aztarna [[a:sinu zerbikala]], batzuetan mantentzen dena.",
      fichas: [
        { id: "ganat18-entzumen-hodia", nombre: "Kanpoko entzumen hodia", que: "Belarriaren kanpoko zuloa tinpano mintzarekin lotzen duen hodia.", origen: "[[c:1. faringe arraildura]] (sakondu eta luzatua)." },
        { id: "ganat18-tinpano-mintza", nombre: "Tinpano mintza", que: "1. arraildura eta 1. poltsa [[a:batzean]] geratzen den muga fina.", origen: "[[n:Hiru jatorri]]: kanpoan [[c:ektodermoa]], barnean [[c:endodermoa]], tartean [[c:mesodermoa]].", fallo: "Arraildura eta poltsa [[g:ez dira fusionatzen]]: muga ez da irekitzen." },
        { id: "ganat18-sinu-zerbikala", nombre: "Sinu zerbikala", que: "Gainerako arraildurak estaltzean geratzen den [[a:aztarna]].", como: "[[a:2. arkuaren mesenkima]] behera luzatu eta 3. eta 4. arraildurak estaltzen ditu (goragune epikardikoarekin fusionatuz).", fallo: "Batzuetan [[g:mantentzen]] da: lepoko barrunbea; infekzio batean likidoa meta daiteke." }
      ],
      iguales: {},
      datos: [
        ["Zer sortzen da 1. faringe arrailduratik?", "[[c:Kanpoko entzumen hodia]].", ["Tronpa faringotinpanikoa.", "Tinpano kutxa.", "Sinu zerbikala."]],
        ["Zenbat jatorri ditu tinpano mintzak?", "[[n:Hiru]]: ektodermoa, mesodermoa eta endodermoa.", ["Bat: ektodermoa.", "Bi: ektodermoa eta endodermoa.", "Bat: endodermoa."]],
        ["Zein geruza dago tinpano mintzaren kanpoaldean?", "[[c:Ektodermoa]].", ["Endodermoa.", "Mesodermoa.", "Gandor neurala."]],
        ["Zerk estaltzen ditu 2., 3. eta 4. faringe arraildurak?", "[[a:2. arkuaren mesenkimak]], behera hazten denean.", ["1. arkuaren mesenkimak.", "Timoak.", "Tiroideak."]],
        ["Zer da sinu zerbikala?", "Gainerako arraildurak estaltzean geratzen den [[a:aztarna]] (batzuetan barrunbea).", ["1. arrailduraren hondarra.", "Hodi tiroglosoaren hondarra.", "3. poltsaren hondarra."]]
      ]
    },
    {
      id: "ganat18-mihia", nombre: "Mihia: garapena eta inerbazioa", color: "violet",
      agente: "Gorputza 1. arkutik (alboko goraguneak + tuberkulu bakoitia) · sustraia 2.-4.etik (kupula) · ildo terminala, zulo itsua · muskuluak somita okzipitaletatik (XII)",
      logica: "Mihia [[d:4. astetik 8.era]] garatzen da, [[a:1.-4. arkuetatik]]. [[a:Gorputza]] (aurreko 2/3) [[c:1. arkutik]]: [[a:bi alboko goragune]] + [[a:tuberkulu bakoitia]]. [[a:Sustraia]] (atzeko 1/3) [[c:2., 3. eta 4. arkuetatik]], erdiko [[a:kupulatik]]; 4. arkuaren alde erdi-dortsaletik [[c:epiglotisa]]. Tartean [[a:ildo terminala]] (V), erpinean [[a:zulo itsua]]. Muskulu intrintsekoak [[g:ez dira arkuetatik]]: [[c:3 somita okzipitaletako mioblastoak]], [[a:XII]] (hipoglosoa).",
      fichas: [
        { id: "ganat18-mihi-gorputza", nombre: "Mihiaren gorputza", que: "Mihiaren [[a:aurreko 2/3]].", origen: "[[c:1. arkua]]: [[a:bi alboko goragune]] eta [[a:tuberkulu bakoitia]], fusionatuta.", clave: "Sentsibilitate orokorra [[a:V3]]; dastamena [[a:VII]]." },
        { id: "ganat18-mihi-sustraia", nombre: "Mihiaren sustraia", que: "Mihiaren [[a:atzeko 1/3]], leporaino.", origen: "[[c:2., 3. eta 4. arkuak]], erdiko [[a:kupulatik]].", clave: "Sentsibilitate osoa (dastamena + orokorra): aurrean [[a:IX]], atzean [[a:X]] (goiko laringe nerbioa)." },
        { id: "ganat18-ildo-terminala", nombre: "Ildo terminala eta zulo itsua", que: "Gorputza eta sustraia bereizten dituen [[a:V formako ildoa]]; erpinean [[a:zulo itsua]].", clave: "Zulo itsua [[a:tuberkulu bakoitiaren eta kupularen]] artean: hodi tiroglosoaren hasiera." },
        { id: "ganat18-epiglotisa", nombre: "Epiglotisa", que: "Laringe zuloa estaltzen duena (janaria arnasbidera ez joateko).", origen: "[[c:4. arkuaren alde erdi-dortsala]], kupularen azpian.", fallo: "Jaioberriek ez dute sistema hau garatuta: [[g:jan eta arnasa batera]] har dezakete." },
        { id: "ganat18-mihi-muskuluak", nombre: "Mihiaren muskulu intrintsekoak", origen: "[[c:3 somita okzipitaletako mioblastoak]], mihira migratuta.", clave: "Inerbazioa: [[a:XII, hipoglosoa]] (motor somatikoa).", fallo: "[[g:Ez dira faringe-arkuetatik]] sortzen." }
      ],
      iguales: {},
      datos: [
        ["Noiz garatzen da mihia?", "[[d:4. astetik 8.era]].", ["2. astetik 4.era.", "8. astetik 12.era.", "3. hilabetetik 5.era."]],
        ["Zein arkutatik sortzen da mihiaren gorputza?", "[[c:1. arkutik]].", ["2. arkutik.", "2., 3. eta 4. arkuetatik.", "3 somita okzipitaletatik."]],
        ["Zein goragunek osatzen dute mihiaren gorputza?", "[[a:Bi alboko goraguneek]] eta [[a:tuberkulu bakoitiak]].", ["Kupulak bakarrik.", "Kupulak eta tuberkulu bakoitiak.", "Aritenoide goraguneek."]],
        ["Zein arkutatik sortzen da mihiaren sustraia?", "[[c:2., 3. eta 4. arkuetatik]] (kupula).", ["1. arkutik.", "1. eta 2. arkuetatik.", "6. arkutik."]],
        ["Zein nerbiok eramaten du mihiaren gorputzeko dastamena?", "[[a:VII]], aurpegi-nerbioa.", ["V3.", "IX.", "XII."]],
        ["Zein nerbiok eramaten du mihiaren gorputzeko sentsibilitate orokorra?", "[[a:V3]] (barail-nerbioa).", ["VII.", "IX.", "X."]],
        ["Zein nerbiok inerbatzen ditu mihiaren muskuluak?", "[[a:XII]], hipoglosoa.", ["IX, glosofaringeoa.", "V3.", "VII."]],
        ["Nondik sortzen dira mihiaren muskulu intrintsekoak?", "[[c:3 somita okzipitaletako mioblastoetatik]].", ["1. arkuaren mesenkimatik.", "2. arkutik.", "4. eta 6. arkuetatik."]],
        ["Non dago zulo itsua?", "[[a:Ildo terminalaren erpinean]].", ["Epiglotisaren ondoan.", "Mihiaren puntan.", "Aho sabaiko amigdalan."]],
        ["Nondik sortzen da epiglotisa?", "[[c:4. arkuaren alde erdi-dortsaletik]].", ["1. arkutik.", "2. poltsatik.", "Tuberkulu bakoititik."]],
        ["Zein nerbiok hartzen du mihiaren sustraiaren atzeko aldeko sentsibilitate osoa?", "[[a:X]] (goiko laringe nerbioa).", ["IX.", "VII.", "V3."]]
      ]
    },
    {
      id: "ganat18-tiroidea", nombre: "Tiroide guruina", color: "amber",
      agente: "4. astea · faringe hestearen zorua, zulo itsuan · hodi tiroglosoa gida · 7. astean behin betiko tokian · 3. hilabetean funtzionala",
      logica: "Tiroidea [[d:4. astean]] hasten da, [[a:faringe hestearen zoruan]], mihiaren gorputzaren eta sustraiaren artean ([[a:zulo itsuaren]] mailan). Ebaginazio batek erdian [[a:hodi tiroglosoa]] du; muturrean tiroide hasikina, hodia [[a:gida]] gisa erabiliz jaisten dena. [[a:Hioidearen]] aurretik pasatu eta [[a:laringe kartilagoen]] (krikoidea) aurrean geratzen da [[d:7. astean]]. Hodia ixten eta [[g:endekatzen]] da; aztarna: [[c:zulo itsua]]. [[d:3. hilabetean]] funtzionala. [[a:U forma]]: laringea aurretik inguratzen du.",
      fichas: [
        { id: "ganat18-tiroidea", nombre: "Tiroide guruina", que: "[[a:U formako]] guruina; laringeko kartilagoak aurretik inguratzen ditu.", origen: "[[c:Faringe hestearen zoruko ebaginazioa]], zulo itsuaren mailan.", cuando: "[[d:4. astean]] hasi; [[d:7. astean]] behin betiko tokian; [[d:3. hilabetean]] funtzionala.", donde: "[[a:Krikoide kartilagoaren]] mailan, aurrean." },
        { id: "ganat18-tiroglosoa", nombre: "Hodi tiroglosoa", que: "Tiroide hasikina faringearen zoruari lotzen dion [[a:hodia]] (tiro = tiroidea, gloso = mihia).", como: "Jaitsieran [[a:gida]]; gero ixten eta [[g:endekatzen]] da.", deriva: "Aztarna: [[c:zulo itsua]]." }
      ],
      iguales: {},
      datos: [
        ["Noiz hasten da tiroidea eratzen?", "[[d:4. astean]].", ["7. astean.", "3. hilabetean.", "8. astean."]],
        ["Non sortzen da tiroidea?", "[[a:Faringe hestearen zoruan]], mihiaren gorputzaren eta sustraiaren artean.", ["3. faringe poltsan.", "4. faringe poltsan.", "Laringe zuloaren alboetan."]],
        ["Zer erabiltzen du tiroideak gida gisa jaisteko?", "[[a:Hodi tiroglosoa]].", ["Timoa.", "Gorputz ultimobrankiala.", "Hioide hezurra."]],
        ["Noiz hartzen du tiroideak behin betiko kokapena?", "[[d:7. astean]].", ["4. astean.", "3. hilabetean.", "Jaiotzean."]],
        ["Noiz da funtzionala tiroidea?", "[[d:3. hilabetean]].", ["7. astean.", "4. astean.", "Jaio ondoren."]],
        ["Zer geratzen da hodi tiroglosoaren aztarna gisa?", "[[c:Zulo itsua]].", ["Ildo terminala.", "Sinu zerbikala.", "Gorputz ultimobrankiala."]],
        ["Zein laringe kartilagoren mailan geratzen da tiroidea?", "[[a:Krikoide kartilagoaren]] mailan, aurrean.", ["Epiglotisaren mailan.", "Hioidearen gainean.", "Aritenoideen atzean."]]
      ]
    },
    {
      id: "ganat18-aurpegia", nombre: "Aurpegia, sudurra eta aho sabaia", color: "rose",
      agente: "4. astearen amaieratik 12.era · goragune frontonasala + sudur plakodak · maxilar arteko segmentua → filtruma, hasierako aho sabaia · aho sabaiko plakak 7.-9. astea · koanak",
      logica: "Aurpegia [[d:4. astearen amaieratik 12. astera]] eratzen da; egiturak lateraletik erdialdera eta aurrera. Hasieran: [[a:luzapen maxilarrak]] eta [[a:barail luzapenak]] (1. arkua), [[a:estomodeoa]] eta [[a:goragune frontonasala]] [[a:sudur plakodekin]] ([[d:5. astean]]). Sudur plakoden [[a:ertz medialak]] fusionatzen dira ([[d:10. astean]]): [[c:sudurraren erdia]], [[c:goiko ezpainaren erdia]] (filtruma) eta [[c:hasierako aho sabaia]]. Ertz lateralak → [[c:sudur hegalak]]. [[a:Aho sabaiko plakak]] (luzapen maxilarretatik) [[d:7. astean]] horizontaldu eta [[d:9. astean]] fusionatzen dira: [[a:aho sabai gogorra]]. Sudur trenkada [[d:10.-12. astean]] fusionatzen da.",
      fichas: [
        { id: "ganat18-frontonasala", nombre: "Goragune frontonasala", que: "Estomodeoaren [[a:goiko]] goragunea.", partes: "Bertan bi [[a:sudur plakoda]] (ektodermikoak), gero sudur hobiak." },
        { id: "ganat18-sudur-plakodak", nombre: "Sudur plakodak", que: "Sudur hastapenak; [[a:ertz laterala]], [[a:ertz mediala]] eta erdian [[a:sudur hobitxoa]].", cuando: "[[d:5. astean]] agertu; [[d:6.-7. astean]] erdira hurbildu.", deriva: "Ertz medialetatik [[c:sudurraren erdia, filtruma eta hasierako aho sabaia]]; lateraletatik [[c:sudur hegalak]]." },
        { id: "ganat18-maxilar-artekoa", nombre: "Maxilar arteko segmentua", que: "Ertz medialak eta luzapen maxilarrak fusionatzean sortzen dena.", deriva: "[[c:Filtruma]] eta [[c:4 ebakortzen hezur atala]]: [[c:hasierako aho sabaia]] (hirukia)." },
        { id: "ganat18-goiko-ezpaina", nombre: "Goiko ezpaina", origen: "[[g:Bi jatorri]]: [[c:luzapen maxilarrak]] (alboak) eta [[c:sudur plakoden ertz medialak]] (erdia)." },
        { id: "ganat18-nasolagrimala", nombre: "Ildo nasolagrimala", que: "Sudur plakodaren [[a:ertz lateralaren eta luzapen maxilarraren]] arteko ildoa.", deriva: "[[c:Hodi nasolagrimala]] eta goian [[c:malko zakua]]: begiaren erpin mediala eta sudur barrunbea lotzen ditu." },
        { id: "ganat18-hasierako-sabaia", nombre: "Hasierako aho sabaia", que: "Aho sabaiaren [[a:aurreko hiruki formako]] atala; 4 ebakortzak bertan.", origen: "[[c:Maxilar arteko segmentua]] (sudur plakoden ertz medialak).", clave: "Erpinean [[a:ebakortz zuloa]]." },
        { id: "ganat18-sabai-plakak", nombre: "Aho sabaiko plakak (gandorrak)", que: "Luzapen maxilarren barneko luzapenak.", origen: "[[c:Luzapen maxilarrak]].", cuando: "[[d:6. astean]] mihiaren azpian; [[d:7. astean]] horizontaldu; [[d:9. astean]] fusionatu.", deriva: "Erdian [[c:aho sabaiaren errafea]] (ebakortz zuloraino)." },
        { id: "ganat18-sabai-gogorra", nombre: "Aho sabai gogorra", partes: "[[n:Hiru]] atal: [[a:hasierako aho sabaia]] + [[a:bi aho sabaiko plakak]].", fallo: "[[g:Atzeko aldea biguna]] da: ez da inoiz hezurtzen. Fusio txarra → erbi-ezpaina edo aho sabai-arraila." },
        { id: "ganat18-korneteak", nombre: "Korneteak", que: "Sudur barrunbeen alboko hormetako [[a:hezur bihurriak]] (maskor forma), 3 bikote.", clave: "Goikoa eta tartekoa [[a:etmoidearen]] atalak; [[g:behekoa hezur propioa]]." },
        { id: "ganat18-koanak", nombre: "Koanak", que: "Sudur barrunbea eta ahoa ([[a:faringean]]) lotzen dituzten barneko zuloak.", cuando: "[[d:6. astean]] mintz bukonasala; [[d:7. astean]] apurtu → [[a:hasierako koana]].", clave: "Hasieran aurrean; gero [[a:atzera]] (faringera) mugitzen dira. Kanpoko zuloak: narinak." }
      ],
      iguales: {},
      datos: [
        ["Noiz eratzen da aurpegia?", "[[d:4. astearen amaieratik 12. astera]].", ["2. astetik 4.era.", "3. hilabetetik 6.era.", "8. astetik jaiotzera."]],
        ["Noiz agertzen dira sudur plakodak?", "[[d:5. astean]].", ["3. astean.", "8. astean.", "10. astean."]],
        ["Zein bi jatorri ditu goiko ezpainak?", "[[c:Luzapen maxilarrak]] eta [[c:sudur plakoden ertz medialak]].", ["Barail luzapenak eta luzapen maxilarrak.", "Ertz lateralak eta ertz medialak.", "Goragune frontonasala bakarrik."]],
        ["Zer sortzen da sudur plakoden ertz lateraletatik?", "[[c:Sudur hegalak]].", ["Filtruma.", "Hasierako aho sabaia.", "Sudurraren erdia."]],
        ["Zer sortzen da maxilar arteko segmentutik?", "[[c:Filtruma]] eta [[c:hasierako aho sabaia]] (4 ebakortzen atala).", ["Aho sabaiko plakak.", "Sudur hegalak.", "Korneteak."]],
        ["Zer bihurtzen da ildo nasolagrimala?", "[[c:Hodi nasolagrimala]] eta malko zakua.", ["Koanak.", "Sudur hobitxoak.", "Aho sabaiaren errafea."]],
        ["Noiz fusionatzen dira aho sabaiko plakak erdian?", "[[d:9. astean]].", ["6. astean.", "7. astean.", "12. astean."]],
        ["Zein hiru atalek osatzen dute aho sabai gogorra?", "[[a:Hasierako aho sabaiak]] eta [[a:bi aho sabaiko plakek]].", ["Bi aho sabaiko plakek eta sudur trenkadak.", "Bi luzapen maxilarrek eta barail luzapenak.", "Hasierako aho sabaiak, sudur trenkadak eta palatinoak."]],
        ["Aho sabaiaren zein atal ez da inoiz hezurtzen?", "[[g:Atzeko aldea]] (aho sabai biguna).", ["Aurreko hirukia.", "Erdiko errafea.", "Ebakortz zuloaren ingurua."]],
        ["Zein kornete da hezur propioa (ez etmoidearen atala)?", "[[g:Beheko kornetea]].", ["Goiko kornetea.", "Tarteko kornetea.", "Hirurak."]],
        ["Noiz apurtzen da mintz bukonasala, hasierako koana irekiz?", "[[d:7. astean]].", ["5. astean.", "9. astean.", "12. astean."]],
        ["Zerk eragiten du erbi-ezpaina edo aho sabai-arraila?", "[[g:Aho sabaiaren edo ezpainaren fusio txarrak]].", ["Hodi tiroglosoa ez ixteak.", "Sinu zerbikala mantentzeak.", "Koanak ez irekitzeak."]]
      ]
    },
    {
      id: "ganat18-hortzak", nombre: "Odontogenesia", color: "green",
      agente: "8. astea hortz-lamina · 10. astea txano aroa · 3. hil. kanpai aroa · ameloblastoak → esmaltea · odontoblastoak → dentina · papila → pulpa",
      logica: "[[d:8. astean]] barailaren eta maxilarraren gaineko [[c:epitelio ektodermikoa]] loditzen da: [[a:hortz-laminak]] (C forma), mesenkimara sartzen direnak. [[d:10. astean]] [[a:txano aroa]]: barnean [[c:hortz-papila]] (gandor neuraletik). [[d:3. hilabetean]] [[a:kanpai aroa]]. [[a:Ameloblastoak]] (epiteliotik) → [[c:esmaltea]] (koroan bakarrik, ehunik gogorrena). [[a:Odontoblastoak]] (papilatik) → [[c:dentina]]. Papilatik [[c:hortz-pulpa]]. Esne hortzak [[d:6. hilabetetik 2. urtera]]; behin betikoak [[d:3. hilabetean]] eratu eta [[d:6 urterekin]] atera.",
      fichas: [
        { id: "ganat18-hortz-lamina", nombre: "Hortz-lamina", que: "Ahoko epitelioaren [[a:loditasuna]] (C forma), mesenkimara sartzen dena.", origen: "[[c:Epitelio ektodermikoa]].", cuando: "[[d:8. astean]]." },
        { id: "ganat18-txano", nombre: "Txano aroa", que: "Hortz-laminak [[a:txano forma]] hartzen duen garaia.", cuando: "[[d:10. astean]].", deriva: "Barnean mesenkimatik [[c:hortz-papila]] (gandor neuraletik)." },
        { id: "ganat18-kanpai", nombre: "Kanpai aroa", que: "Txanoa laminatik askatu eta [[a:kanpai forma]] hartzen duen garaia (hortzaren behin betiko forma).", cuando: "[[d:3. hilabetean]]." },
        { id: "ganat18-esmaltea", nombre: "Esmaltea", que: "Gorputzeko [[a:ehunik gogorrena]]; dentina kanpotik babesten du, [[a:koroan]] bakarrik.", origen: "[[c:Ameloblastoak]] (epiteliotik)." },
        { id: "ganat18-dentina", nombre: "Dentina", que: "Hortzari [[a:sentsibilitatea]] ematen dion geruza.", origen: "[[c:Odontoblastoak]] (hortz-papilatik)." },
        { id: "ganat18-pulpa", nombre: "Hortz-pulpa", que: "Kanpaiaren erdiko ehuna; [[a:arteriak, zainak eta nerbioa]].", origen: "[[c:Hortz-papila]].", como: "Hasieran zabala; dentina loditzean [[a:estutzen]] da." },
        { id: "ganat18-esne-hortzak", nombre: "Behin-behineko hortzak (esnekoak)", cuando: "Jaio ondoren [[d:6. hilabetetik 2. urtera]] ateratzen dira.", fallo: "[[g:Ez dira berez erortzen]]: behin betikoek bultzatzen dituzte. Agenesian ez dira erortzen." },
        { id: "ganat18-behin-betikoak", nombre: "Behin betiko hortzak", cuando: "[[d:Jaio aurreko 3. hilabetean]] eratzen dira (hezurraren barruan, bigarren ilaran); [[d:6 urterekin]] ateratzen hasten dira." }
      ],
      iguales: {},
      datos: [
        ["Noiz hasten da hortzen eraketa?", "[[d:8. astean]].", ["4. astean.", "3. hilabetean.", "Jaio ondoren 6. hilabetean."]],
        ["Zein jatorri du hortz-laminak?", "[[c:Ektodermikoa]] (ahoko epitelioa).", ["Endodermikoa.", "Mesodermikoa.", "Gandor neurala."]],
        ["Noiz da txano aroa?", "[[d:10. astean]].", ["8. astean.", "3. hilabetean.", "5. hilabetean."]],
        ["Noiz da kanpai aroa?", "[[d:3. hilabetean]].", ["10. astean.", "8. astean.", "Jaiotzean."]],
        ["Zein zelulek sortzen dute esmaltea?", "[[c:Ameloblastoek]].", ["Odontoblastoek.", "Zementoblastoek.", "Hortz-papilako zelulek."]],
        ["Zein zelulek sortzen dute dentina?", "[[c:Odontoblastoek]] (hortz-papilatik).", ["Ameloblastoek.", "Hortz-laminako epiteliok.", "Osteoblastoek."]],
        ["Nondik sortzen da hortz-papila?", "[[c:Gandor neuraleko zeluletatik]] (mesenkima).", ["Ahoko epiteliotik.", "Endodermotik.", "Somitetatik."]],
        ["Noiz ateratzen dira esne hortzak?", "[[d:6. hilabetetik 2. urtera]].", ["Jaiotzean.", "2 urtetik 6ra.", "6 urtetik 12ra."]],
        ["Zergatik erortzen dira esne hortzak?", "[[a:Behin betikoek bultzatzen]] dituztelako.", ["Sustraia berez desegiten delako.", "Kariesagatik.", "Hezur alveolarra txikitzen delako."]],
        ["Noiz eratzen dira behin betiko hortzak?", "[[d:Jaio aurreko 3. hilabetean]], hezurraren barruan.", ["6 urterekin.", "2 urterekin.", "Jaio ondoren 6. hilabetean."]]
      ]
    }
  ]
});
