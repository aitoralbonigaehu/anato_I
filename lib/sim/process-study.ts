import { doneAt, viewOfBeat } from './beat-completion';
import { actions, guidedQuestions, sharedQuestions } from './course-movements';
import type { StageDef } from './types';

// Internal IDs 23 and 24 correspond to course topics 21 (ear) and 22 (eye).
export const supportsMotionStudy = (week: number) => week >= 1 && week <= 24;

// Each question asks about something visible in this particular movement.
// The integer is the step number shown in the player (one-based).
export const observations: Record<string, [string, string]> = {
  'enbrioia-28-32/3': ['Zein bi puntu lotzen ditu neurketak?', 'Kraneoaren erpina eta koxixa. Enbrioia oso tolestuta badago, zailagoa da luzera zehaztea.'],
  'enbrioia-28-32/2': ['Zer zenbatzen da adina kalkulatzeko?', 'Somita bikoteak. 28. egunean 28 bikote inguru daude, baina denak bereiztea zaila izan daiteke.'],
  'enbrioia-28-32/5': ['Zein goragune hartuko zenuke erreferentziatzat lehen adarra aurkitzeko?', 'Bihotzaren goragunea. Goiko gorputz-adarraren hasikina haren alde dortsalean agertzen da.'],
  'enbrioia-28-32/6': ['Zein hasikin agertzen da geroago?', 'Beheko gorputz-adarrarena. Goikoa agertu eta 2–3 egunera ikus daiteke, isats aldera.'],
  'enbrioia-28-32/7': ['Zer aldaketa ikusten da begiaren parean?', 'Kristalinoaren plaka barrurantz sartzen da. Sudur plaka ere bereizten hasten da.'],
  'enbrioia-42-56/5': ['Non hasten dira hatzak elkarrengandik bereizten?', 'Izpien artean ildoak agertzen dira. Jarraitu eskuaren ertza eta bilatu koska horiek.'],
  'enbrioia-42-56/7': ['Zer proportzio du buruak enbrioi aroaren amaieran?', 'Enbrioiaren luzeraren ia erdia hartzen du. Alderatu burua gainerako gorputzarekin.'],
  'hirugarren-hilabetea/2': ['Nora begira geratzen dira begiak?', 'Aurrealdera. Bi begien artean eta beherago sudurra bereizten da.'],
  'hirugarren-hilabetea/4': ['Zer ikusten da ehunak garden bihurtzean?', 'Hezurtzapen zentro primarioak, besteak beste izterrezurrean eta garezurrean.'],
  'hirugarren-hilabetea/7': ['Zer erakusten du gorputz-adarren mugimenduak?', 'Muskulu ildaskatuak uzkurtzen hasi dira. Amak geroago sumatuko ditu mugimenduak.'],
  'laugarren-bosgarren/1': ['Zein barra dago 38. asteko baliotik hurbilago?', 'Luzerarena. Hilabete hauetan fetua batez ere luzatu egiten da.'],
  'laugarren-bosgarren/2': ['Zein bi punturen arteko distantzia da 15 cm ingurukoa?', 'Buruaren erpinetik koxixera neurtzen da luzera zefalokaudala. Hankak neurketatik kanpo geratzen dira.'],
  'laugarren-bosgarren/4': ['Zer aldaketa suma dezake amak orain?', 'Fetuaren mugimenduak, muskuluen jarduera handitu delako. Begiratu besoen eta hanken flexioari.'],
  'azken-hilabeteak/1': ['Zer alde dago bi barren artean?', 'Fetuak azken luzeraren zati handi bat lortu du dagoeneko. Pisuaren zatirik handiena irabazteko du oraindik.'],
  'azken-hilabeteak/2': ['Zergatik ikusten da larruazala hain zimurtuta?', 'Oraindik gantz gutxi dago azalaren azpian. Konparatu azken hilabeteetako gorputz biribilduarekin.'],
  'azken-hilabeteak/5': ['Zein barra luzatzen da gehiago orain?', 'Pisuaren barra. Azal azpiko gantza pilatu ahala gorputza biribildu egiten da.'],
  'azken-hilabeteak/6': ['Zer da azalean agertzen den estaldura zurixka?', 'Vernix caseosa. Larruazaleko guruinek jariatzen dute azken hilabeteetan.'],
  'azken-hilabeteak/7': ['Zergatik da luzera zefalokaudala jaioberriaren luzera osoa baino txikiagoa?', 'Neurria koxixean amaitzen da. Luzera osoa neurtzeko orporaino jarraitu behar da.'],
  'biloxka-askeak/1': ['Nondik ateratzen dira adar berriak?', 'Biloxka tertziarioen enborretatik. Adarkatzean trukerako azalera handitzen da.'],
  'biloxka-askeak/2': ['Zein espaziotan hedatzen dira adarrak?', 'Biloxka arteko espazioan. Amaren odolak kanpotik inguratzen ditu biloxka askeak.'],
  'biloxka-askeak/3': ['Zer gertatzen da odolen arteko distantziarekin?', 'Txikitu egiten da. Fetuaren kapilarra sinzitiora hurbiltzen da. Bi odolak bereizita daude oraindik.'],
  'korion-hostotsua/2': ['Zein muturretan ugaritzen dira biloxkak?', 'Mutur enbrionarioan. Biloxka ugariko eremu horrek korion hostotsua osatzen du.'],
  'korion-hostotsua/3': ['Zergatik geratzen da leun aurkako muturra?', 'Mutur anenbrionarioan biloxkak endekatu eta desagertu egiten dira. Hori da korion leuna.'],
  'korion-hostotsua/6': ['Zein bi gainazal hurbiltzen dira elkarrengana?', 'Korion leuna eta paretako dezidua. Dezidua kapsularra endekatu egiten da.'],
  'korion-hostotsua/7': ['Zein barrunbe handitzen da eta zein desagertzen da?', 'Amnios barrunbea handitu ahala korion barrunbea desagertzen da eta amniosa korionari lotzen zaio.'],
  'karena-aterminoa/1': ['Nondik askatzen da karena?', 'Umetokiaren paretatik. Begiratu zein aurpegi zegoen paretaren kontra.'],
  'zeloma/2': ['Non irekitzen da lehen hutsunea?', 'Alboko mesodermoaren bi orrien artean. Hutsune hori da enbrioi barruko zeloma.'],
  'zeloma/3': ['Zein barrunberekin komunikatzen da oraindik zeloma?', 'Korion barrunbearekin, enbrioiaren bi alboetako ertzetan.'],
  'zeloma/4': ['Nora mugitzen dira alboko bi ertzak?', 'Alde bentralera eta erdiko lerrorantz. Zeloma enbrioiaren barrura eramaten dute.'],
  'zeloma/5': ['Zein lotura galtzen da tolespena osatzean?', 'Enbrioi barruko zelomaren eta korion barrunbearen arteko komunikazioa.'],
  'septum-transversum/3': ['Zer geratzen da septumaren alde bakoitzean?', 'Goian hasierako perikardio barrunbea eta behean peritoneo barrunbea.'],
  'septum-transversum/5': ['Nondik igaro liteke oraindik goitik behera?', 'Septumaren atzeko bi erreten perikardioperitonealetatik.'],
  'peritoneo-barrunbea/2': ['Zerk lotzen du hestea atzeko paretarekin?', 'Mesenterio dortsalak. Jarraitu bi orriak paretatik hesteraino.'],
  'peritoneo-barrunbea/3': ['Non aldatzen du izena peritoneoak?', 'Pareta estaltzen duenean paretako peritoneoa da. Hestea inguratzen duenean errai peritoneoa da.'],
  'peritoneo-barrunbea/6': ['Zer gertatzen zaio mesenterioari?', 'Atzeko paretarekin fusionatzen da. Organoa bigarren mailako erretroperitoneala bihurtzen da.'],
  'pleura-perikardioa/1': ['Zenbat hastapen bereizten dira arnas hastapenaren muturrean?', 'Bi birika hastapen, bat alde bakoitzean. Jarraitu bien jatorri komuna aurreko hesteraino.'],
  'pleura-perikardioa/3': ['Non zabaltzen dira birikak?', 'Atzean eta alboetan. Alde bakoitzean pleura barrunbe bat bereizten hasten da.'],
  'pleura-perikardioa/4': ['Zein nerbio ikus daiteke mintzaren barruan?', 'Nerbio frenikoa. Jarraitu haren ibilbideari mintza erdialdera hazten den bitartean.'],
  'pleura-perikardioa/5': ['Zenbat barrunbe geratzen dira mintzak elkartzean?', 'Hiru. Erdian perikardio barrunbea eta alboetan bi pleura barrunbe.'],
  'pleura-perikardioa/6': ['Nora eramaten dituzte birikek mintzak haztean?', 'Aurrerantz eta alboetara. Erabili bihotza erreferentzia gisa.'],
  'diafragma-eraketa/5': ['Non daude oraindik irekita dauden bi bideak?', 'Septum transversumaren atzean, hestegorriaren bi alboetan.'],
  'diafragma-eraketa/6': ['Zein bi barrunbe mota bereizten dira geziek aurrera egin ahala?', 'Mintz pleuroperitonealek atzeko erretenak ixten dituzte. Pleura barrunbeak peritoneo barrunbetik bereizten dira.'],
  'diafragma-eraketa/7': ['Zein lau osagai elkartzen dira?', 'Septum transversuma, mintz pleuroperitonealak, hestegorri inguruko mesenkima eta gorputz paretako mesodermoa.'],
  'diafragma-eraketa/8': ['Zer bihurtzen da septum transversuma?', 'Zentro tendinosoa. Erdialdean geratzen da, muskulu-zuntzez inguratuta.'],
  'entzumen-plakoda/1': ['Zein geruza loditzen da buruaren alboan?', 'Azaleko ektodermoa loditzen da, erronbentzefaloaren parean. Lodigunea entzumen plakoda da.'],
  'entzumen-plakoda/2': ['Nora mugitzen da plakodaren erdialdea?', 'Mesenkimarantz hondoratzen da. Hobitxoa oraindik kanpora irekita dago.'],
  'entzumen-plakoda/3': ['Zerk bereizten ditu hobitxoa eta xixkua?', 'Hobitxoaren ertzak elkartzen dira. Xixkua itxita geratzen da, azaleko ektodermotik askatuta.'],
  'entzumen-plakoda/4': ['Zein bi lekutatik datoz gongoileko zelulak?', 'Entzumen xixkuaren hormatik eta gandor neuraletik. Bi taldeak xixkuaren alde medialean elkartzen dira.'],
  'xixkuaren-atalak/2': ['Zein muturretik hazten da endolinfa luzakina?', 'Entzumen xixkuaren mutur kranealetik hazten da.'],
  'xixkuaren-atalak/4': ['Zein atal geratzen da goian eta zein behean?', 'Utrikulua alde dortsalean geratzen da, eta sakulua alde bentralean.'],
  'labirintoak/1': ['Non dago endolinfa?', 'Mintzezko labirintoaren barruan. Jarraitu hodiaren barruko koloreari.'],
  'labirintoak/3': ['Zein espazio betetzen du perilinfak?', 'Hezurrezko eta mintzezko labirintoen artekoa. Endolinfa mintzezkoaren barruan geratzen da.'],
  'koklea-hodia/1': ['Sakulutik ala utrikulutik hazten da koklea-hodia?', 'Sakuluaren beheko muturretik hazten da. Utrikulutik hodi erdizirkularrak sortuko dira.'],
  'koklea-hodia/2': ['Zenbat bira ematen ditu muturrak? Zer gertatzen da erradioarekin?', 'Bi bira eta erdi egiten ditu 8. asterako. Bira bakoitzaren erradioa txikiagoa da.'],
  'hodi-erdizirkularrak/1': ['Zer forma dute utrikulutik ateratzen diren egiturek?', 'Ebaginazio zapalak dira. Erdiko hormak oraindik bananduta daude.'],
  'hodi-erdizirkularrak/2': ['Non elkartzen dira aurrez aurreko hormak?', 'Erdian fusionatzen dira. Ertzetan, ordea, barrunbea zabalik geratzen da.'],
  'hodi-erdizirkularrak/3': ['Zein zati desagertzen da eta zein geratzen da?', 'Erdiko horma fusionatuak desagertzen dira. Ertzek hodi erdizirkularra osatzen dute.'],
  'hodi-erdizirkularrak/4': ['Zein bi hodik partekatzen dute utrikuluarekiko lotura bat?', 'Aurrekoak eta atzekoak hodi komun bat dute. Alboko hodia bereiz doa. Begiratu hiru planoen arteko angeluari.'],
  'hodi-erdizirkularrak/5': ['Hodi bakoitzaren bi muturrak zabaltzen al dira?', 'Mutur bakarra zabaltzen da. Zabalgune horri anpulua esaten zaio.'],
  'koklea-ebakia/2': ['Zein bi barrunbe agertzen dira hodiaren inguruan?', 'Goian bestibulu-arrapala eta behean tinpano-arrapala eratzen dira.'],
  'koklea-ebakia/6': ['Zein mintzen gainean eratzen da Corti erraia?', 'Oinaldeko mintzaren gainean, koklea-hodiaren zoruan.'],
  'entzumena/1': ['Zein egiturara iristen dira lehenik airearen bibrazioak?', 'Kanpoko entzumen hodian zehar tinpano mintzera iristen dira.'],
  'entzumena/2': ['Zein hezurtxok jarraitzen dio tinpanoaren mugimenduari?', 'Mailuak. Kirtena tinpano mintzari lotuta dago.'],
  'entzumena/3': ['Zein ordenatan transmititzen da bibrazioa?', 'Tinpano mintza → mailua → ingudea → ointokia → leiho obala.'],
  'entzumena/4': ['Geziak eta puntuek mugimendu bera egiten al dute?', 'Geziak presio-uhinaren hedapena erakusten du. Perilinfako puntuek joan-etorriko mugimendua egiten dute.'],
  'entzumena/5': ['Zer mugitzen da oinaldeko mintzarekin batera?', 'Gainean duen Corti erraia, zelula ziliatuekin batera.'],
  'entzumena/6': ['Zer okertzen da zelula ziliatuaren goialdean?', 'Estereozilioak. Haiek okertzean zelularen seinale elektrikoa aldatzen da.'],
  'entzumena/7': ['Zein bidetatik ateratzen da informazioa kokleatik?', 'Zelula ziliatuetatik gongoil kiribileko neuronetara pasatzen da. Haien axoiek nerbio koklearra osatzen dute.'],
  'anpulua-makula/2': ['Zerk okertzen ditu anpuluko zilioak?', 'Burua biratzen hastean, endolinfaren mugimendu erlatiboak kupula desbideratzen du eta zilioak okertzen dira.'],
  'anpulua-makula/3': ['Zer gertatzen da biraren noranzkoa aldatzean?', 'Kupula beste aldera desbideratzen da, eta harekin batera zilioak.'],
  'anpulua-makula/5': ['Zein egiturak desplazatzen ditu grabitateak?', 'Otolitoak eta haien azpiko mintza desplazatzen dira. Makulako zilioak okertzen dira.'],
  'hezurtxoak/2': ['Zein hezurtxo dator bigarren arkutik?', 'Ointokia. Mailua eta ingudea lehen arkutik datoz.'],
  'tinpano-kutxa/1': ['Zein egitura zabaltzen da faringetik kanporantz?', 'Lehen poltsa faringeoa. Haren mutur zabaletik tinpano kutxa eratzen da.'],
  'tinpano-kutxa/3': ['Zer desagertzen da entzumen hodia irekitzeko?', 'Meato tapoiko zelulak apoptosiz desagertzen dira.'],
  'tinpano-kutxa/4': ['Zein hiru geruza geratzen dira tinpano mintzean?', 'Kanpotik barrura, ektodermoa, mesodermoa eta endodermoa.'],
  'kanpoko-belarria/2': ['Zenbat goragune agertzen dira lehen arrailduraren inguruan?', 'Sei. Hiru lehen arkuan eta beste hiru bigarrenean.'],
  'kanpoko-belarria/3': ['Zer osatzen dute sei goraguneek elkartu eta tolestean?', 'Belarriaren pabiloia osatzen dute, kanpoko entzumen hodiaren inguruan.'],
  'ikusmen-ildoak/2': ['Nondik ateratzen dira ikusmen xixkuak?', 'Dientzefaloaren alboetatik. Azaleko ektodermorantz hazten dira.'],
  'ikusmen-ildoak/3': ['Zein ehun loditzen da xixkuaren parean?', 'Azaleko ektodermoa. Lodigune hori kristalinoaren plakoda da.'],
  'ikusmen-ildoak/4': ['Zein bi egitura inbaginatzen dira elkarren parean?', 'Plakodak kristalinoaren hobitxoa eratzen du. Ikusmen xixkuak bi geruzako kopa eratzen du.'],
  'ikusmen-ildoak/5': ['Zerk lotzen du kopa dientzefaloarekin?', 'Ikusmen pedikuluak. Gero erretinako axoiak bertatik igaroko dira.'],
  'ikusmen-kopa/4': ['Nondik sartzen da arteria hialoidea?', 'Koparen eta pedikuluaren behealdeko ildo koroidetik sartzen da, kristalinorantz.'],
  'ikusmen-kopa/6': ['Zer gertatzen da ildoaren ertzekin 7. astean?', 'Elkartu egiten dira. Odol-hodia itxitako ildoaren barruan geratzen da.'],
  'kristalinoa/1': ['Zein noranzkotan sartzen da kristalinoaren plakoda?', 'Azaleko ektodermotik ikusmen koparantz hondoratzen da.'],
  'kristalinoa/2': ['Zer lotura galtzen du kristalinoaren xixkuak?', 'Azaleko ektodermotik askatzen da. Barruan barrunbe bat du oraindik.'],
  'kristalinoa/3': ['Zein hormatako zelulak luzatzen dira lehenik?', 'Atzeko hormako zelulak luzatzen dira, aurreko hormarantz.'],
  'kristalinoa/4': ['Zer gertatzen da xixkuaren barrunbearekin?', 'Zuntz primarioek aurreko horma ukitzean, barrunbea beteta geratzen da.'],
  'kristalinoa/5': ['Non gehitzen dira zuntz berriak?', 'Zuntz sekundarioak zaharrenen inguruan pilatzen dira, geruzaz geruza.'],
  'kristalinoa/6': ['Zein egiturak galtzen du gardentasuna?', 'Kristalinoaren zuntzak opako bihurtzen dira. Hori da katarata.'],
  'erretina/3': ['Zein tarte estutzen da bi geruzak hurbiltzean?', 'Erretinaren barneko barrunbea, pigmentu geruzaren eta ikusmen erretinaren artean.'],
  'erretina/6': ['Nora biltzen dira zelula ganglionarren axoiak?', 'Erretinaren barneko gainazaletik ikusmen pedikulurantz doaz. Ikusmen nerbioa eratuko dute.'],
  'konoak-bastoiak/1': ['Zein geruzaren ondoan agertzen dira konoak eta bastoiak?', 'Pigmentu epitelioaren ondoan, erretinaren kanpoaldean.'],
  'konoak-bastoiak/2': ['Zein zelulek bereizten dituzte koloreak?', 'Konoek. Bastoiek argi gutxirekin ikusten laguntzen dute.'],
  'konoak-bastoiak/3': ['Nondik sartzen da argia eta noraino doa?', 'Gorputz beirakararen aldetik sartzen da. Erretina zeharkatu eta kono eta bastoietara iristen da.'],
  'konoak-bastoiak/4': ['Argiak eta nerbio-seinaleak noranzko bera al dute?', 'Aurkako noranzkoak dituzte. Konoek eta bastoiek zelula bipolarrei pasatzen diete seinalea, eta haiek zelula ganglionarrei.'],
  'ikusmen-nerbioa/2': ['Nondik datoz pedikulua zeharkatzen duten axoiak?', 'Erretinako zelula ganglionarretatik. Sorta batean elkartu eta burmuinerantz doaz, ikusmen nerbioa osatuz.'],
  'ikusmen-nerbioa/3': ['Zerk betetzen du ikusmen pedikulua?', 'Zelula ganglionarren axoiek betetzen dute. Ikusmen nerbioa eratzen da.'],
  'irisa/4': ['Zein zati zabaltzen da irisean?', 'Erdiko irekidura, begi ninia. Begian argi gehiago sartzea ahalbidetzen du.'],
  'irisa/5': ['Argia handitzean, zer gertatzen da begi niniaren diametroarekin?', 'Txikitu egiten da. Begian argi gutxiago sartzen da.'],
  'gorputz-ziliarra/3': ['Lotailuak tenkatzean, zer forma hartzen du kristalinoak?', 'Lautu egiten da, urrunera begiratzeko. Lotailuak lasaitzean biribildu egiten da.'],
  'gorputz-ziliarra/4': ['Non sortzen da humore urtsua?', 'Gorputz ziliarrean. Atzeko ganbaratik begi ninira doa eta hortik aurreko ganbarara.'],
  'arteria-hialoidea/2': ['Zer geratzen da arteria hialoidearen ibilbidean?', 'Hodi hialoidea geratzen da gorputz beirakara zeharkatuz.'],
  'ganbarak/2': ['Zein zulotatik igarotzen da humore urtsua aurreko ganbarara?', 'Begi ninitik. Atzeko ganbara irisaren eta kristalinoaren artean dago.'],
  'ganbarak/3': ['Nora iristen da humore urtsua aurreko ganbaratik?', 'Kornearen eta irisaren arteko angelura. Schlemm hoditik zain sistemara igarotzen da.'],
  'betazalak/2': ['Zer gertatzen da bi tolespenen ertzekin?', '10. astean elkartu egiten dira. Kornearen aurrean itxita geratzen dira.'],
  'betazalak/3': ['Zein aldaketa gertatzen da 26. astean?', 'Betazalen ertzak bereizi eta begia berriro irekitzen da.'],
  'ernalkuntza/2': ['Zein zelularen artetik igarotzen da espermatozoidea?', 'Koroa erradiatuko zelulen artetik igarotzen da mintz peluzidora iristeko.'],
  'ernalkuntza/3': ['Zein geruza zeharkatzen du akrosoma-erreakzioari esker?', 'Akrosomatik askatutako entzimek mintz peluzidoa zeharkatzen laguntzen diote.'],
  'ernalkuntza/5': ['Zergatik zeharkatzen du espermatozoide bakar batek mintz peluzidoa?', 'Gune erreakzioagatik. Obozitoaren inguruko pikorrak askatzean mintz peluzidoa iragazgaitza bihurtzen da gainerakoentzat.'],
  'ernalkuntza/7': ['Zer gertatzen da bi pronukleoekin?', 'Amaren eta aitaren pronukleoak erdialdera hurbiltzen dira.'],
  'segmentazioa/2': ['Nondik hasten da zelula bitan banatzen?', 'Ildoa kanpotik barrurantz estutzen da. Bi blastomeroak mintz peluzido beraren barruan geratzen dira.'],
  'segmentazioa/3': ['Zelula kopurua handitzean, zer gertatzen da tamainarekin?', 'Blastomeroak txikitu egiten dira. Multzo osoaren diametroa ia ez da aldatzen.'],
  'segmentazioa/4': ['Zer gertatzen da blastomeroen arteko tarteekin?', 'Zelulak elkarrengana estutzen dira eta morula trinkotu egiten da.'],
  'blastozistoa/4': ['Likidoa pilatzean, non geratzen da enbrioblastoa?', 'Barrunbea handitu ahala, enbrioblastoa mutur batean geratzen da.'],
  'habiratzea/3': ['Zein mutur hurbiltzen da epiteliora?', 'Mutur enbrionarioa. Enbrioblastoaren ondoko trofoblastoak ukitzen du endometrioa.'],
  'eguna-8/2': ['Non galtzen dira zelulen arteko mugak?', 'Zitotrofoblastoko zelulak kanporantz mugitu eta sinzitiotrofoblastoan fusionatzen dira.'],
  'eguna-8/3': ['Zein geruza dago amniosaren aldean?', 'Epiblastoa amniosaren aldean dago eta hipoblastoa blastozistoaren barrunbearen aldean.'],
  'eguna-9/4': ['Nola sortzen dira lakuak?', 'Sinzitiotrofoblastoko bakuolak handitu eta elkarrekin batzen dira.'],
  'eguna-11-12/3': ['Zer irekitzen da amaren odola sartu aurretik?', 'Sinzitiotrofoblastoak amaren sinusoideen pareta higatzen du.'],
  'eguna-11-12/4': ['Nondik dator lakuen barruko odola?', 'Amaren sinusoideetatik sartzen da sinzitiotrofoblastoko laku sarera.'],
  'eguna-13/2': ['Zein zelulak sartzen dira bilo primarioaren barruan?', 'Zitotrofoblastoko zelulek zutabea osatzen dute. Sinzitiotrofoblastoak estaltzen du.'],
  'gastrulazioa/5': ['Zer forma hartzen dute erdiko zelulek?', 'Alde apikala estutu eta botila itxura hartzen dute ildo primitiboan sartzean.'],
  'gastrulazioa/7': ['Noraino jaisten da lehen zelula taldea?', 'Hipoblastoaren mailaraino. Hipoblastoa alboetara bultzatu eta endodermoa eratzen du.'],
  'gastrulazioa/8': ['Zein bi geruzaren artean zabaltzen dira zelula gorriak?', 'Epiblastoaren eta endodermoaren artean. Enbrioi barruko mesodermoa osatzen dute.'],
  'tolespenak/1': ['Zein bi norabidetan tolesten da diskoa?', 'Burua eta buztana alde bentralera biratzen dira. Aldi berean, bi alboak erdiko lerrorantz hurbiltzen dira.'],
  'tolespenak/2': ['Non geratzen da bihotz-hodia burua tolestean?', 'Mintz bukofaringeoaren aurretik aurreko hestearen alde bentralera igarotzen da.'],
  'tolespenak/3': ['Jarraitu eraztun horiari. Nora mugitzen da kloaka-mintza?', 'Alde bentralera. Buztana tolestu ahala, alantoidea eta finkapen-pedikulua ere biratzen dira.'],
  'tolespenak/4': ['Zer gertatzen da alboko bi ertzen arteko tartearekin?', 'Txikitu egiten da. Bi ertzak beherantz eta erdiko lerrorantz mugitzen dira.'],
  'tolespenak/5': ['Zein zati geratzen da bitelo zakuarekin lotuta?', 'Tarteko hestea. Endodermoaren zati bat barruan geratu eta heste-hodia eratzen du.'],
  'tolespenak/6': ['Zein hodiren ondoan geratzen da finkapen-pedikulua?', 'Hodi onfalomesenterikoaren ondoan. Biak alde bentralean elkartzen dira, etorkizuneko zilborrean.'],
  'tolespenak/8': ['Zerk inguratzen du enbrioia tolespenen ondoren?', 'Amnios barrunbeak. Ektodermoa enbrioiaren kanpoko gainazalean geratzen da.'],
  'tolespenak/9': ['Non agertzen dira bi sakonguneak?', 'Alde zefalikoan eta kaudalean. Azaleko ektodermoa barrurantz sartzen da ahoaren eta uzkiaren eremuetan.'],
  'neurulazioa/1': ['Zer dago loditzen ari den ektodermoaren azpian?', 'Notokorda. Haren seinaleek gaineko ektodermoan plaka neuralaren sorrera eragiten dute.'],
  'neurulazioa/2': ['Non hasten da plaka sakontzen?', 'Erdiko lerroan. Horrela agertzen da ildo neurala, bi ertzen artean.'],
  'neurulazioa/5': ['Non daude gandor neuraleko zelulak?', 'Tolesdura neuralen ertzetan. Hodia itxi ahala alde dortsalean geratzen dira.'],
  'neurulazioa/6': ['Zein geruza geratzen da hodi neuralaren gainetik?', 'Azaleko ektodermoa. Ebakian ikusten da hodi neurala geruza horretatik bereizi dela.'],
  'neurulazioa/8': ['Zein mutur gelditzen da irekita bestea itxi ondoren?', 'Kaudala. Kraneala 25. egunaren inguruan ixten da eta kaudala 28.aren inguruan. Biak ixtean, amnios barrunbearekiko komunikazioa amaitzen da.'],
  'burmuin-bexikulak/1': ['Hodi neuralaren zein mutur zabaltzen da?', 'Mutur zefalikoa. Muina eratuko duen tarte kaudala estuagoa da.'],
  'burmuin-bexikulak/2': ['Zein da aurreko zabalgunea?', 'Prosentzefaloa. Haren atzean mesentzefaloa eta erronbentzefaloa daude.'],
  'tolespenak/7': ['Non elkartzen dira alboko ertzak?', 'Erdiko lerroan elkartzen dira, zilborretik kanpo. Gorputzaren pareta bentrala ixten da.'],
  'neurulazioa/3': ['Nola sortzen da ildo neurala?', 'Plakaren alboko ertzak altxatzen dira. Erdian sakonune bat geratzen da.'],
  'neurulazioa/4': ['Non hasten da fusioa eta norantz hedatzen da?', 'Lepo inguruan hasten da eta bi noranzkoetan hedatzen da. Bi muturretan neuroporoak geratzen dira.'],
  'neurulazioa/7': ['Nondik ateratzen dira gandor neuraleko zelulak?', 'Hodi neuralaren alde dortsaletik askatu eta alboetara migratzen dute.'],
  'urdail-biraketak/2': ['Nora doa hasierako atzeko pareta?', 'Luzetarako ardatzaren inguruko 90°-ko birak enbrioiaren ezkerrera eramaten du.'],
  'urdail-biraketak/4': ['Kardiasa jaisten denean, nora doa piloroa?', 'Piloroa gora eta enbrioiaren eskuinera doa. Kardiasa behera eta ezkerrera.'],
  'area/2': ['Zein hastapen dago koledokoaren ondoan?', 'Aurreko hastapena, urdina. Atzeko hastapena duodenoaren beste aldean hazten da.'],
  'area/3': ['Nola iristen da hastapen urdina gorrira?', 'Duodenoarekin batera atzerantz biratzen da eta atzeko hastapenarekin bat egiten du.'],
  'heste-lakioa/6': ['Zer noranzkotan biratzen da lakioa aurretik ikusita?', 'Erlojuaren orratzen kontra, 90°. Goiko arteria mesenterikoa da ardatza.'],
  'hernia-fisiologikoa/2': ['Zein adar hasten da itzultzen?', 'Adar zefalikoa. Itzuleran beste 180° biratuko ditu lakioak, guztira 270°.'],
  'hernia-fisiologikoa/3': ['Zein atal itzultzen da lehenik?', 'Jejunoaren hasierako zatia. Abdomenaren goiko ezkerraldean geratzen da.'],
  'hernia-fisiologikoa/4': ['Zer geratzen da gibelaren azpian?', 'Kolon itsuaren hastapena, abdomen barrura itzultzen azkena.'],
  'hernia-fisiologikoa/5': ['Nora jaisten da kolon itsua?', 'Gibelaren azpitik eskuineko hobi iliakora. Goranzko kolona eskuinean geratzen da.'],
};

// SVG scenes use their own clocks. Select only the interval where the
// illustrated process changes, and only in the view that actually shows it.
type Clip = [view: string, from: number, to: number, question: string, explanation: string];
export const sectionClips: Record<string, Clip> = {
  'gandor-neurala/1': ['zeharkakoa', 0.02, 0.13, 'Zein zelula askatzen dira hodia ixtean?', 'Gandor neuraleko zelulak. Jarraitu bi taldeei hodiaren alde dortsaletik.'],
  'gandor-neurala/2': ['zeharkakoa', 0.192, 0.266, 'Nora heltzen dira azalaren azpitik doazen zelulak?', 'Epidermisera. Bide dortsolateraletik doazen zelula horiek melanozito bihurtzen dira.'],
  'gandor-neurala/3': ['zeharkakoa', 0.306, 0.452, 'Zein bi egituraren artetik igarotzen da beste taldea?', 'Hodi neuralaren eta somitaren artetik. Bide bentraleko zelula batzuek gongoilak osatzen dituzte.'],
  'mesodermoa-banatzen/2': ['zeharkakoa', 0.1, 0.2, 'Non loditzen da mesodermoa lehenik?', 'Notokordaren bi alboetan. Mesodermo paraxiala da.'],
  'mesodermoa-banatzen/3': ['zeharkakoa', 0.24, 0.32, 'Non geratzen da xafla meheagoa?', 'Kanpoalderantz, mesodermo paraxialetik urrun. Alboko mesodermoa da.'],
  'mesodermoa-banatzen/4': ['zeharkakoa', 0.38, 0.47, 'Zein xaflatan irekitzen dira hutsuneak?', 'Alboko mesodermoan. Hasieran bananduta daude.'],
  'mesodermoa-banatzen/5': ['zeharkakoa', 0.5, 0.59, 'Zer sortzen da hutsuneak batzean?', 'Enbrioi barruko zeloma. Alboko mesodermoaren bi orriak bereizten ditu.'],
  'mesodermoa-banatzen/6': ['zeharkakoa', 0.62, 0.68, 'Zein orri dago ektodermoaren ondoan?', 'Paretako orria. Ektodermoarekin batera somatopleura osatzen du.'],
  'mesodermoa-banatzen/7': ['zeharkakoa', 0.74, 0.8, 'Eta endodermoaren ondoan?', 'Errai orria. Endodermoarekin batera esplaknopleura osatzen du.'],
  'mesodermoa-banatzen/8': ['zeharkakoa', 0.86, 0.93, 'Zein bi eremuren artean dago bitarteko mesodermoa?', 'Mesodermo paraxialaren eta alboko mesodermoaren artean.'],
  'somitak/2': ['dortsala', 0.12, 0.26, 'Non hasten da lehen bikotea bereizten?', 'Eskualde okzipitalean, ardatzaren bi aldeetan.'],
  'somitak/3': ['dortsala', 0.3, 0.515, 'Egun bat igarotzean, zenbat bikote berri ikusten dira?', 'Hiru inguru. Begiratu egunaren eta bikote kopuruaren adierazleei batera.'],
  'somitak/4': ['dortsala', 0.55, 0.665, 'Zein norabidetan agertzen dira bikote berriak?', 'Alde zefalikotik kaudalera, ardatzaren bi aldeetan batera.'],
  'somitak/5': ['dortsala', 0.7, 0.84, 'Zenbat bikote eratzen dira guztira?', '42–44 bikote inguru. Konparatu lehenengo eta azkeneko eskualdeak.'],
  'somitak/6': ['dortsala', 0.88, 0.932, 'Zein muturretan galtzen dira somitak?', 'Lehen bikote okzipitala eta azken bikote kaudaletako batzuk desagertzen dira.'],
  'somitaren-bereizketa/2': ['hurbilketa', 0.12, 0.2, 'Zeintzuk bereizten dira lehenik?', 'Alde bentromedialeko zelulak. Esklerotoma osatzen dute.'],
  'somitaren-bereizketa/3': ['hurbilketa', 0.26, 0.365, 'Nora migratzen dute esklerotomako zelulek?', 'Erdiko lerrorantz, notokordaren eta hodi neuralaren ingurura.'],
  'somitaren-bereizketa/4': ['hurbilketa', 0.4, 0.48, 'Zein plaka geratzen da alde dortsalean?', 'Dermatomiotoma. Bertatik bereiziko dira dermatoma eta miotoma.'],
  'somitaren-bereizketa/5': ['hurbilketa', 0.56, 0.62, 'Zein geruza dago azaletik hurbilen?', 'Dermatoma, dermatomiotomaren kanpoko geruza.'],
  'somitaren-bereizketa/6': ['hurbilketa', 0.72, 0.84, 'Zer dago dermatomaren azpian?', 'Miotoma. Jarraitu muskuluak eratuko dituzten zelulei.'],
  'bitarteko-eta-alboko-mesodermoa/1': ['luzetarakoa', 0.008, 0.1, 'Non bereizten dira segmentuak?', 'Lepoaren eta toraxaren goiko aldean. Alderatu beherago dagoen zatiarekin.'],
  'bitarteko-eta-alboko-mesodermoa/2': ['luzetarakoa', 0.14, 0.22, 'Zer alde dago beheko zatian?', 'Bitarteko mesodermoa jarraitua da han, segmentatu gabea.'],
  'bitarteko-eta-alboko-mesodermoa/3': ['zeharkakoa', 0.28, 0.385, 'Zein hutsune dago bi orrien artean?', 'Enbrioi barruko zeloma. Jarraitu bi orriei ertzak tolestu ahala.'],
  'bitarteko-eta-alboko-mesodermoa/4': ['zeharkakoa', 0.42, 0.51, 'Zein eremu loditzen da?', 'Bitarteko mesodermoa, eremu paraxialaren eta alboko orrien artean.'],
  'bitarteko-eta-alboko-mesodermoa/5': ['zeharkakoa', 0.54, 0.63, 'Zein orri doa ektodermoarekin batera?', 'Paretako orria. Biek gorputzaren pareta osatzen laguntzen dute.'],
  'bitarteko-eta-alboko-mesodermoa/6': ['zeharkakoa', 0.66, 0.73, 'Non elkartzen dira alboko ertzak?', 'Alde bentraleko erdiko lerroan, aurreko pareta osatuz.'],
  'bitarteko-eta-alboko-mesodermoa/8': ['zeharkakoa', 0.90, 0.96, 'Zerk mantentzen du heste hodia gorputzaren atzeko paretari lotuta?', 'Mesenterio dortsalak. Jarraitu hatzarekin paretako orritik errai orrirainoko bidea.'],
  'endodermoa/2': ['sagitala', 0.12, 0.19, 'Zein bi mintzek mugatzen dute heste-hodia?', 'Mintz orofaringeoak alde zefalikoan eta kloaka-mintzak alde kaudalean.'],
  'endodermoa/4': ['faringea', 0.34, 0.405, 'Nora zabaltzen dira faringe-poltsak?', 'Faringe hestearen alboetarantz, arkuen artean.'],
  'endodermoa/5': ['sagitala', 0.44, 0.5, 'Zein aldetatik ateratzen da arnas hastapena?', 'Aurreko hestearen alde bentraletik.'],
  'endodermoa/6': ['sagitala', 0.52, 0.58, 'Zer ateratzen da faringe hestearen zorutik?', 'Tiroidearen hastapena. Alderatu arnas hastapenaren kokapenarekin.'],
  'endodermoa/7': ['sagitala', 0.62, 0.7, 'Zein loturak jarraitzen du irekita?', 'Erdiko hestearen eta bitelo zakuaren artekoak, hodi onfalomesenterikoaren bidez.'],
  'endodermoa/8': ['sagitala', 0.76, 0.84, 'Non ikusten da alantoidearekiko lotura?', 'Alde kaudalean, atzeko hestea kloakan amaitzen den lekuan.'],
  'gorputz-adarrak/1': ['bi-adarrak', 0, 0.145, 'Hasikinen zein mutur zabaltzen da?', 'Mutur distala, enborretik urrunen dagoena. Konparatu besoa eta hanka.'],
  'gorputz-adarrak/2': ['bi-adarrak', 0.18, 0.305, 'Zer bereizten du lehen ertzadurak?', 'Zati distal zabalagoa eta gorputzetik hurbilago dagoen zatia.'],
  'gorputz-adarrak/3': ['bi-adarrak', 0.34, 0.465, 'Zer forma hartzen dute mutur distalek?', 'Lautu egiten dira, esku plaka eta oin plaka eratuz.'],
  'gorputz-adarrak/4': ['bi-adarrak', 0.5, 0.625, 'Non irekitzen dira ildoak?', 'Hatzetako izpien artean. Jarraitu plakaren kanpoko ertzari.'],
  'gorputz-adarrak/5': ['bi-adarrak', 0.66, 0.805, 'Zenbat segmentu daude bigarren ertzaduraren ondoren?', 'Hiru. Goiko adarrean besoa, besaurrea eta eskua bereizten dira.'],
  'gorputz-adarrak/6': ['bi-adarrak', 0.84, 1, 'Zein giltzadura pare dago segmentuen artean?', 'Goian ukondoa eta eskumuturra. Behean belauna eta orkatila.'],
};

interface MotionSpec {
  pose: object;
  opts: object;
  S: readonly number[];
  steps: readonly { steady?: boolean; run?: readonly number[]; study?: readonly [number, number]; to?: object; opts?: object }[];
}

/** Restrict direct manipulation to the moving part of the current caption.
 * A caption may include more than one key, e.g. the cut and lateral fold. */
function computeRange(stage: StageDef, k: number, week?: number) {
  const id = viewOfBeat(stage, k);
  const view = stage.views.find(v => v.id === id);
  const spec = (view?.scene as { spec?: MotionSpec } | undefined)?.spec;
  const start = stage.beats[k].at, next = stage.beats[k + 1]?.at ?? 1;
  const key = stage.id + '/' + (k + 1);
  const action = actions[week + '/' + key];
  if (action) {
    const [from, to, question, explanation] = action;
    return { from, to, end: to, prompt: [question, explanation] as [string, string] };
  }
  const clip = sectionClips[key];
  if (clip && clip[0] === id) {
    const [, from, stop, question, explanation] = clip;
    const end = doneAt(stage, k);
    return { from, to: Math.min(stop, end), end, prompt: [question, explanation] as [string, string] };
  }
  if (!spec?.steps?.[0]?.steady) return null;
  let from = 1, to = 0;
  const pose: Record<string, unknown> = { ...spec.pose }, opts: Record<string, unknown> = { ...spec.opts };
  spec.steps.forEach((s, j) => {
    const a = spec.S[j];
    if (a >= next) return;
    const changed = Object.entries(s.to ?? {}).some(([key, value]) => pose[key] !== value)
      || Object.entries(s.opts ?? {}).some(([key, value]) => opts[key] !== value);
    Object.assign(pose, s.to);
    Object.assign(opts, s.opts);
    if (a < start) return;
    if (s.study) {
      from = Math.min(from, s.study[0]);
      to = Math.max(to, s.study[1]);
      return;
    }
    if (!s.run || !changed) return;
    const span = (spec.S[j + 1] ?? 1) - a;
    from = Math.min(from, a + s.run[0] * span);
    to = Math.max(to, a + s.run[1] * span);
  });
  if (to <= from) return null;
  const prompt = guidedQuestions[week + '/' + key] ?? sharedQuestions[key] ?? observations[key];
  return { from, to, end: doneAt(stage, k), prompt };
}

export type StudyRange = NonNullable<ReturnType<typeof computeRange>>;

// Immutable stage data. Avoid walking all prior pose keys on every animation frame.
const rangeCache = new WeakMap<StageDef, Map<string, StudyRange | null>>();
export function studyRange(stage: StageDef, k: number, week?: number) {
  let ranges = rangeCache.get(stage);
  if (!ranges) rangeCache.set(stage, ranges = new Map());
  const key = week + '/' + k;
  if (!ranges.has(key)) ranges.set(key, computeRange(stage, k, week));
  return ranges.get(key) ?? null;
}
