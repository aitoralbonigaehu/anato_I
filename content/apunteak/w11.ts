import type { Deck } from './types';

/**
 * Topic 11 (circulatory system II: septation of the heart) as study slides.
 * Source: content/notes-text/w11.ts. Every citable sentence cited; zero invented figures or dates.
 * All 16 figures from public/apunteak/11/ are used beside their matching slides.
 */
export const DECK_11: Deck = {
  week: 11,
  title: 'Zirkulazio-sistema (II): bihotzaren trenkaden sorrera',
  sections: [
    { number: '1', title: 'Sarrera' },
    { number: '2', title: 'Aurikula komunaren trenkadak' },
    { number: '2.1', title: 'Septum primumaren sorrera' },
    { number: '2.2', title: 'Septum secundumaren sorrera' },
    { number: '3', title: 'Erreten aurikulubentrikularraren trenkadatzea' },
    { number: '4', title: 'Bentrikuluen arteko trenkadak' },
    { number: '5', title: 'Atal bulbarraren trenkadatze prozesua' },
    { number: '5.1', title: 'Arteria konoaren trenkadak' },
    { number: '5.2', title: 'Enbor arteriosoaren trenkadak' },
  ],
  items: [
    // ——————————————————————————————— 1 ———————————————————————————————
    {
      kind: 'slide',
      id: 'trenkadatze-mekanismoak',
      section: '1',
      title: 'Trenkadak sortzeko bi mekanismoak',
      stage: 'trenkadatze-mekanismoak',
      lead: 'Bihotz lakioaren barrunbeetan [[k:trenkadak]] garatzen dira [[n:27.–37. egunen]] artean ([[n:4.–5. asteak]]), behin betiko aurikula eta bentrikuluak eratzeko. Bi mekanismo daude: [[kuxin:endokardio kuxinak]] eta [[bent:pareta muskularren]] hazkuntza.',
      steps: [
        {
          head: 'Bihotz lakiotik behin betiko barrunbeetara',
          text: 'Hasieran zuzena zen bihotz hodia tolesten hasten da bihotz lakioa eratuz: [[bulb:atal bulbarra]] jarraia da [[bent:atal bentrikularrarekin]], hau goi-atzekaldeko [[auri:atal aurikularrarekin]], eta azken hau atzetik [[sinu:zain sinuarekin]]. Atal horietatik atal lisoak eta trabekulatuak eratuko dira, eta trenkaden bidez behin betiko aurikulak eta bentrikuluak (haien atal lisoetatik [[art:birika enborra/arteria]] eta [[art:aorta]]).',
          beat: 0,
          notes: ['w11/1/p3/s1-s4'],
        },
        {
          head: 'Noiz eta nola',
          text: 'Bihotzaren trenkadatze prozesua garapenaren [[n:27–37. egunen]] artean ematen da, hau da, [[n:4.–5. asteetan]] gutxi gorabehera. Trenkadak sortzeko [[k:bi mekanismo]] ezberdin bereizten dira.',
          beat: 1,
          notes: ['w11/1/p4/s1-s2'],
        },
        {
          head: '1. mekanismoa: endokardio kuxinak',
          text: 'Barrunbe pareta batean goraguneak agertzen dira: [[kuxin:endokardio kuxinak]] (edo almoadilatxoak). Goragune hauen erdigunean [[k:zelula kanpoko matrizea]] dago, eta hau estaliz [[k:endokardioa]].',
          beat: 2,
          notes: ['w11/1/p5/s1-s2'],
        },
        {
          head: 'Bi kuxin fusionatzen',
          text: 'Barrunbeen paretetako zelula endokardikoak ugaldu eta endokardio masa sortzen da; barrunbearen aurkako paretan prozesu bera gertatzen bada, bi [[kuxin:endokardio kuxin]] horiek hazi eta elkarrengana hurbiltzen dira [[k:fusionatu arte]], trenkada bat sortuz.',
          beat: 3,
          notes: ['w11/1/p5/s3'],
        },
        {
          head: 'Kuxin bakarra luzatzen',
          text: 'Beste batzuetan, bi endokardio kuxin agertu beharrean, barrunbeetako [[k:pareta bakarrean]] sortzen da (endokardio almohadillatxoa), eta [[k:kontrako paretara]] iritsi arte luzatzen da trenkada osatzeko.',
          beat: 4,
          notes: ['w11/1/p5/s4-s5'],
        },
        {
          head: '2. mekanismoa: bi hasierako bentrikulu',
          text: 'Beste mekanismoan, bentrikuluetan adibidez, hasieran [[bent:bi hasierako bentrikulu]] ditugu (eskuin eta ezkerrean).',
          beat: 5,
          notes: ['w11/1/p6/s1'],
        },
        {
          head: 'Trenkada muskularra (ez osoa)',
          text: 'Zelulen hazkuntzaren ondorioz, aldamenetan kokatutako [[bent:bi barneko pareta muskularrak]] hazi, kontaktuan jarri eta fusionatzen dira: [[k:trenkada muskular]] bat sortzen da, baina [[k:ez da osoa]] izango eta ez du guztiz banatzen barrunbea.',
          beat: 6,
          notes: ['w11/1/p6/s2'],
        },
      ],
      exam: [
        'Bihotzaren trenkadatzea 27.–37. egunen artean (4.–5. asteak) gertatzen da.',
        '1. mekanismoa: endokardio kuxinak (erdian zelula kanpoko matrizea, estaliz endokardioa): bi aurkako paretetatik fusionatzen dira, edo bakarra kontrako paretara luzatzen da.',
        '2. mekanismoa: aldameneko bi barneko pareta muskularrak hazi eta fusionatu → trenkada muskularra, ez osoa.',
      ],
      ask: [
        ['Noiz gertatzen da bihotzaren trenkadatze prozesua?', 'Garapenaren 27.–37. egunen artean (4.–5. asteetan gutxi gorabehera).'],
        ['Zerez osatuta daude endokardio kuxinak eta nola sortzen dute trenkada?', 'Erdian zelula kanpoko matrizea eta estaliz endokardioa; bi kuxin aurkako paretetatik fusionatu daitezke, edo kuxin bakarra kontrako paretara luzatu.'],
        ['Zergatik ez du bigarren mekanismoak barrunbea guztiz banatzen?', 'Bi pareta muskularren hazkuntzaz eta fusioaz sortutako trenkada muskularra ez delako osoa.'],
      ],
      figures: [
        { file: 'irudia-1.jpg', caption: 'Bihotz lakioa ebaketa frontalean: aorta zakua, enbor arteriosoa, kono arteriala, hasierako eskuineko eta ezkerreko aurikulak eta bentrikuluak, ertz bulbobentrikularra, erreten aurikulubentrikularra eta bentrikuluarteko trenkada eta zuloa.' },
      ],
    },

    // ——————————————————————————————— 2.1 ———————————————————————————————
    {
      kind: 'slide',
      id: 'septum-primum',
      section: '2.1',
      title: 'Septum primuma eta bi ostiumak',
      stage: 'septum-primum',
      lead: '[[n:4. astearen amaieran]], [[auri:aurikula komunaren]] sabaitik ilargi erdiko [[auri:septum primuma]] hazten da beherantz. [[kuxin:Erreteneko kuxinen]] gainean [[k:ostium primuma]] geratzen da; hau itxi aurretik, goian [[k:ostium secunduma]] irekitzen da.',
      steps: [
        {
          head: 'Aurikula komuna banatu beharra',
          text: '[[auri:Aurikula komunak]] (goi-atzealdeko barrunbea) hasieratik bi alboko zabalkuntza ditu, baina hasierako ezkerreko eta eskuineko aurikulak sortzeko [[k:trenkada sagitala]] (aurikulu arteko trenkada) sortu behar da ([[n:27–37. egunetan]]).',
          beat: 0,
          notes: ['w11/2.1/p3/s1-s3'],
        },
        {
          head: 'Septum primuma sabaian',
          text: '[[n:4. astearen amaieran]], aurikula komunaren sabaian hasierako trenkada (endokardio goragune bat) eratzen da: [[auri:septum primum]].',
          beat: 1,
          notes: ['w11/2.1/p3/s4'],
        },
        {
          head: 'Ilargi erdia beherantz',
          text: 'Gandor hau behera luzatzen da [[bent:erreten aurikulubentrikularreruntz]] (aurikula komuna eta hasierako ezker bentrikulua edo atal bentrikularra komunikatzen dituena) heldu arte. Septum primuma [[k:ilargi erdiko]] itxurakoa da.',
          beat: 2,
          notes: ['w11/2.1/p3/s5-s6'],
        },
        {
          head: 'Erreteneko kuxinak',
          text: 'Horrez gain, erreten aurikulubentrikularraren inguruan bi endokardio goragune agertzen dira: [[kuxin:endokardio kuxinak]] (almoadilatxoak edo burukotxoak), bat [[k:goikoa]] eta bestea [[k:behekoa]].',
          beat: 3,
          notes: ['w11/2.1/p4/s1'],
        },
        {
          head: 'Ostium primuma',
          text: 'Septum primumaren beheko zonaldean, trenkadaren eta endokardio kuxinen artean, zulo bat eratzen da: [[k:ostium primum]]. Septum primuma ez da trenkada oso bat: bertatik eskuineko aurikulako odola [[k:ezkerreko aurikulara]] igaro daiteke.',
          beat: 4,
          notes: ['w11/2.1/p4/s2'],
        },
        {
          head: 'Ostium secunduma agertzen',
          text: 'Ostium primumaren itxiera gertatu [[k:aurretik]], septum primumaren [[k:goiko aldean]] beste zulo bat agertzen da: [[k:ostium secundum]]. Zulo honen bitartez eskuineko aurikulako odola ezkerreko aurikulara pasa daiteke.',
          beat: 5,
          notes: ['w11/2.1/p4/s4-s5'],
        },
        {
          head: 'Ostium primuma ixten da',
          text: 'Garapenean, erreteneko endokardio kuxinetatik irteten diren luzapen batzuek [[x:ostium primuma]] itxiko dute.',
          beat: 6,
          notes: ['w11/2.1/p4/s3'],
        },
      ],
      exam: [
        '4. astearen amaieran aurikula komunaren sabaitik septum primuma (ilargi erdia) behera luzatzen da, erreten AB-rantz.',
        'Septum primumaren eta erreteneko kuxinen (goikoa eta behekoa) artean ostium primuma geratzen da; kuxinen luzapenek ixten dute.',
        'Ostium primuma itxi aurretik, septum primumaren goiko aldean ostium secunduma irekitzen da: odola eskuineko aurikulatik ezkerrekora.',
      ],
      ask: [
        ['Non eta zer itxurarekin sortzen da septum primuma?', '4. astearen amaieran, aurikula komunaren sabaian, ilargi erdi itxurako endokardio goragune gisa.'],
        ['Nork ixten du ostium primuma, eta zer gertatzen da itxi aurretik?', 'Erreteneko endokardio kuxinen luzapenek ixten dute; itxi aurretik, septum primumaren goiko aldean ostium secunduma agertzen da.'],
      ],
      figures: [
        { file: 'irudia-2.jpg', caption: 'Septum primuma (urdina) ilargi erdi itxuran, ostium primuma eta endokardio buruko (kuxin) goikoa, behekoa eta albokoak; eskuinean erreten AB-ren zeharkako ebaketa.' },
        { file: 'irudia-3.jpg', caption: 'Ostium primuma itxita (septum intermedium), ostium secunduma septum primumaren goian eta septum secunduma (horia) eskuinaldean sortzen.' },
      ],
    },

    // ——————————————————————————————— 2.2 · zulo-obala ———————————————————————————————
    {
      kind: 'slide',
      id: 'zulo-obala',
      section: '2.2',
      title: 'Septum secunduma eta zulo obala',
      stage: 'zulo-obala',
      lead: '[[sinu:Zain sinua]] eskuineko aurikularen atzeko paretan inkorporatzean, septum primumaren eskuinaldean [[auri:septum secunduma]] hazten da, behean [[k:zulo obala]] utziz. Jaio arte odolak [[k:ibilbide laprana]] egiten du: zulo obala → ostium secunduma.',
      steps: [
        {
          head: 'Zain sinua inkorporatzen',
          text: 'Hasiera batean aurikula komunaren atzekaldean kokatzen den [[sinu:zain sinua]] eskuineko aurikularen atzeko paretara inkorporatzen doa, eskuineko aurikula handituz.',
          beat: 0,
          notes: ['w11/2.2/p3/s1'],
        },
        {
          head: 'Septum secunduma eskuinaldean',
          text: 'Hori gertatzean, septum primumaren [[k:eskuineko aldean]] eta aurikularen sabaitik hasita, bigarren trenkada bat eratzen da: [[auri:septum secundum]]. Honek ere [[k:ilargi erdi]] itxura du.',
          beat: 1,
          notes: ['w11/2.2/p3/s2-s3'],
        },
        {
          head: 'Zulo obala behean',
          text: 'Hau ere beherantz hedatzen da, erreten aurikulubentrikularrerantz, baina honek ere ez ditu guztiz banatzen bi aurikulak: haren [[k:beheko aldean]] zulo bat uzten du, [[k:zulo obala]] (edo arrautza itxurako zuloa).',
          beat: 2,
          notes: ['w11/2.2/p3/s4'],
        },
        {
          head: 'Septum spurium eta ezkerreko balbula',
          text: 'Septum secunduma eskuineko aurikulako bi egiturekin fusionatzen da: [[sinu:septum spuriuma]] eta [[sinu:ezkerreko zain balbula]]. [[u:Egitura guztiak batera hazi eta erreten aurikulobentrikularrerantz abiatzen dira.]]',
          beat: 3,
          notes: ['w11/2.2/p3/s5-s6'],
        },
        {
          head: 'Aurikula arteko trenkada',
          text: 'Beraz, bi aurikulen artean bi trenkada daude: [[auri:septum primuma]] (goiko partean [[k:ostium secundum]] zuloarekin) eta haren eskuinaldean [[auri:septum secunduma]] (beheko aldean [[k:zulo obalarekin]]). Hauek osatzen dute [[k:aurikula arteko trenkada]].',
          beat: 4,
          notes: ['w11/2.2/p4/s1-s2'],
        },
        {
          head: 'Odolaren ibilbide laprana',
          text: 'Jaio arte, eskuineko aurikulako odolak ezkerrekora igarotzeko [[k:ibilbide laprana]] (oblikuoa) jarraitzen du: hasieran septum secundumaren beheko [[k:zulo obaletik]], eta gero septum primumaren goiko [[k:ostium secundumetik]].',
          beat: 5,
          notes: ['w11/2.2/p5/s1'],
        },
        {
          head: 'Zulo obalaren balbula',
          text: 'Hainbat liburutan (ez guztietan), [[x:septum primumaren goiko ataltxoa]] desagertzen da, eta geratzen den [[auri:beheko atala]] (zulo obalaren parean) [[k:zulo obalaren balbula]] bihurtzen da (balbula efektua egiten du, baina odolak igarotzen jarraitzen du).',
          beat: 6,
          notes: ['w11/2.2/p6/s1'],
        },
      ],
      exam: [
        'Septum secunduma septum primumaren eskuinaldean hazten da (ilargi erdia), septum spuriumarekin eta ezkerreko zain balbularekin fusionatuz; behean zulo obala uzten du.',
        'Aurikula arteko trenkada = septum primuma (goian ostium secunduma) + septum secunduma (behean zulo obala).',
        'Jaio arte odolak ibilbide laprana: eskuineko aurikula → zulo obala → ostium secunduma → ezkerreko aurikula.',
        'Septum primumaren beheko atalak zulo obalaren balbula efektua egiten du.',
      ],
      ask: [
        ['Zein aldetan kokatzen da septum secunduma, eta zer zulo uzten du?', 'Septum primumaren eskuinaldean; beheko aldean zulo obala (arrautza itxurako zuloa) uzten du.'],
        ['Zein da odolaren bidea eskuineko aurikulatik ezkerrekora jaio aurretik?', 'Ibilbide laprana: lehenengo zulo obaletik (septum secundumaren behean) eta gero ostium secundumetik (septum primumaren goian).'],
        ['Zer bihurtzen da septum primumaren beheko atala?', 'Zulo obalaren balbula.'],
      ],
      figures: [
        { file: 'irudia-4.jpg', caption: 'Septum secunduma (horia) zulo obalarekin, septum primuma (urdina) ostium secundumarekin eta eskuineko aurikulatik ezkerrekorako odolaren ibilbide laprana (gezia); behean septum intermedium eta bentrikuluarteko muskulu trenkada.' },
      ],
    },

    // ——————————————————————————————— 2.2 · jaiotza ———————————————————————————————
    {
      kind: 'slide',
      id: 'jaiotza',
      section: '2.2',
      title: 'Jaiotza: zulo obala ixten da',
      stage: 'jaiotza',
      lead: 'Jaiotzean [[k:birika zirkulazioa]] hasten da: birika zainetatik odol oxigenatu gehiago heltzen da ezkerreko aurikulara, presioa handitzen da eta [[auri:septum primuma]] [[auri:septum secundumaren]] aurka bultzatuta fusionatzen dira.',
      steps: [
        {
          head: 'Birika zirkulazioa eratzen',
          text: 'Jaiotzaren momentuan [[k:birika zirkulazioa]] eratzen da: odola biriketara abiatzen da oxigenatzeko asmoarekin, eta gero ezkerreko aurikulara.',
          beat: 0,
          notes: ['w11/2.2/p7/s1'],
        },
        {
          head: 'Birika zainetatik ezkerreko aurikulara',
          text: 'Odol oxigenatua biriketatik irteten da [[sinu:birika zainen]] bitartez, [[auri:ezkerreko aurikularen]] atzeko paretara iritsiz.',
          beat: 1,
          notes: ['w11/2.2/p7/s2'],
        },
        {
          head: 'Presioa handitzen da',
          text: 'Odol kopurua gero eta handiagoa denez, ezkerreko aurikulako [[k:presioa handituz]] doa.',
          beat: 2,
          notes: ['w11/2.2/p7/s3'],
        },
        {
          head: 'Primuma secundumaren aurka',
          text: 'Presio horregatik, [[auri:septum primuma]] [[auri:septum secundumaren]] aurka presionatzen da.',
          beat: 3,
          notes: ['w11/2.2/p7/s4'],
        },
        {
          head: 'Fusioa lehenengo urtean',
          text: 'Zulo obalaren balbula zulo obalaren aurka bultzatzen da eta bi trenkadak [[k:fusionatzen]] hasten dira, bi aurikulen arteko komunikazioa itxiz: prozesu luzea da, jaiotzetik [[n:lehenengo urtean]] zehar jarraitzen duena.',
          beat: 4,
          notes: ['w11/2.2/p7/s5'],
        },
        {
          head: 'Kasuen %20an fusioa ez osoa',
          text: 'Bi trenkada hauen fusioa askotan ez da osoa izaten ([[n:%20]] kasuetan jaio ostean), eta eskuineko aurikulatik ezkerrekora pasua ([[k:arraildura txiki bat]]) mantentzen da.',
          beat: 5,
          notes: ['w11/2.2/p7/s6'],
        },
        {
          head: 'Odol nahasketa eta zianosia',
          text: '[[u:Horregatik ezkerreko aurikulan biriketatik datorren odol oxigenatua eskuineko aurikulako zain odolarekin nahasten da; odol-nahasketa honen ondorioz, jaioberriaren kolorea urdinxka izaten da (zianosia, jaioberria zianotikoa).]]',
          beat: 6,
          notes: ['w11/2.2/p7/s7-s8'],
        },
      ],
      exam: [
        'Jaiotzean birika zirkulazioa → birika zainetatik odol oxigenatua ezkerreko aurikularen atzeko paretara → presioa handitu.',
        'Presioak septum primuma (zulo obalaren balbula) septum secundumaren aurka bultzatzen du → fusioa jaiotzetik lehenengo urtean zehar.',
        'Kasuen %20an fusioa ez da osoa (arraildura txikia). [[u:Zain odola eta oxigenatua nahasten badira: zianosia (jaioberria urdinxka).]]',
      ],
      ask: [
        ['Zerk ixten du zulo obala jaiotzean?', 'Birika zirkulazioarekin ezkerreko aurikulara odol oxigenatu gehiago iristen da; presioa handitzean, septum primuma septum secundumaren aurka bultzatu eta fusionatzen dira (1. urtean zehar).'],
        ['Kasuen zein ehunekotan ez da osoa izaten fusioa?', 'Kasuen %20an: arraildura txiki bat geratzen da eskuineko aurikulatik ezkerrekora.'],
      ],
      figures: [
        { file: 'irudia-4.jpg', caption: 'Zulo obala eta septum primuma: jaiotzean ezkerreko aurikulako presioak septum primuma septum secundumaren aurka bultzatzen du.' },
      ],
    },

    // ——————————————————————————————— 2.2 · aurikulen-paretak ———————————————————————————————
    {
      kind: 'slide',
      id: 'aurikulen-paretak',
      section: '2.2',
      title: 'Aurikulen paretak: bi jatorri',
      stage: 'aurikulen-paretak',
      lead: 'Bi aurikulek [[k:bi jatorri]] dituzte: [[sinu:atzeko pareta lisoa]] (eskuinean zain sinutik; ezkerrean 4 birika zainetatik) eta [[auri:aurreko pareta muskular trabekulatua]] (atal aurikularretik, belarritxoa eta muskulu pektinioekin).',
      steps: [
        {
          head: 'Zain sinua eskuineko aurikulan',
          text: '[[auri:Aurikula komuna]] (nondik sortzen diren eskuineko eta ezkerreko hasierako aurikulak) atzeko [[sinu:zain sinuarekin]] komunikatuta jarraitzen du zulo sinoaurikularraren bidez. Zain sinua poliki-poliki hasierako eskuineko aurikularen atzeko paretara inkorporatzen da, haren tamaina handituz.',
          beat: 0,
          notes: ['w11/2.2/p8/s1-s2'],
        },
        {
          head: 'Eskuineko atzeko pareta lisoa',
          text: 'Inkorporazioaren ondoren eskuineko aurikulan bi atal bereizten dira. [[sinu:Atzeko pareta lisoa]] (jatorria [[k:zain sinuan]]): bertan bukatzen dira [[k:goiko bena kaba]] (goitik), [[k:beheko bena kaba]] (abdomenean hasi, diafragma zeharkatuz) eta [[k:sinu koronarioa]] (zain sinuaren ezkerraldeko luzapenetik, behetik).',
          beat: 1,
          notes: ['w11/2.2/p9/s1', 'w11/2.2/p10/s1'],
        },
        {
          head: 'Eskuineko atal trabekulatua',
          text: 'Bihotz lakioaren [[auri:atal aurikularretik]] garatzen da gainerako aurreko pareta muskularra ([[k:atal trabekulatua]]), behin betiko eskuineko aurikularen [[k:belarritxoa]] osatzen duena. Pareta fina da eta barrutik [[k:muskulu pektinioak]] (peptinatuak) ditu.',
          beat: 2,
          notes: ['w11/2.2/p11/s1-s2'],
        },
        {
          head: 'Gandor terminala',
          text: 'Bi atalen (lisoaren eta trabekulatuaren) artean gandor muskular bat dago: [[k:gandor terminala]] (edo bukaera gangarra). [[u:Haren goiko aldean egongo da bihotz sistemako nodulu sinusala (bihotzak uzkurtzeko behar dituen nerbio kinadak sortzeko).]]',
          beat: 3,
          notes: ['w11/2.2/p11/s1', 'w11/2.2/p12/s1'],
        },
        {
          head: 'Ezkerreko aurikula: birika zain primitiboa',
          text: '[[auri:Ezkerreko aurikulan]] antzeko prozesua: atzeko pareta lisoa eta aurreko pareta muskularra (muskulu pektinioekin). Hasierako ezkerreko aurikularen atzeko paretatik ebaginazio bat irteten da: [[sinu:enbrioiko birika zaina]] (hasierako edo birika zain primitiboa).',
          beat: 4,
          notes: ['w11/2.2/p13/s1', 'w11/2.2/p14/s1'],
        },
        {
          head: 'Lau birika zain',
          text: 'Hasieran ebaginazio bakarra izan arren, adarkatu eta [[n:lau]] adar sortzen dira: [[sinu:birika zainak]] ([[n:bi]] ezkerreko birikarako eta [[n:bi]] eskuinekorako).',
          beat: 5,
          notes: ['w11/2.2/p14/s2'],
        },
        {
          head: 'Ezkerreko atal lisoa eta trabekulatua',
          text: 'Garapenarekin, [[sinu:birika zainak]] hasierako ezkerreko aurikularen atzeko paretara inkorporatzen dira, [[k:atzeko pareta lisoa]] osatzeko. Gainerako ezkerreko aurreko pareta ([[auri:atal trabekulatua]]) hasierako ezkerreko paretatik sortzen da, muskulu pektinioak dituen [[k:belarritxoa]] osatzeko.',
          beat: 6,
          notes: ['w11/2.2/p14/s3', 'w11/2.2/p15/s1'],
        },
      ],
      exam: [
        'Eskuineko aurikula: atzeko pareta lisoa zain sinutik (goiko eta beheko bena kabak + sinu koronarioa); aurreko atal trabekulatua atal aurikularretik (belarritxoa, muskulu pektinioak); bien artean gandor terminala (goian nodulu sinusala).',
        'Ezkerreko aurikula: atzeko paretatik birika zain primitiboa (ebaginazio bakarra) → 4 birika zain (2 ezkerreko birikarako, 2 eskuinekorako) → inkorporatzean atzeko pareta lisoa; aurreko atal trabekulatua hasierako ezkerreko paretatik (belarritxoa, muskulu pektinioak).',
      ],
      ask: [
        ['Nondik dator ezkerreko aurikularen atzeko pareta lisoa?', 'Hasierako ezkerreko aurikularen atzeko paretatik irten eta 4 adarretan banatzen den birika zain primitiboa (4 birika zainak) atzeko paretara inkorporatzetik.'],
        ['Zein dira bi aurikulen atal lisoen jatorri ezberdinak?', 'Eskuinekoan zain sinua; ezkerrekoan birika zainak (4).'],
      ],
      figures: [
        { file: 'irudia-5.jpg', caption: 'Eskuineko aurikularen atzeko paretan sinu benosoa (urdina) inkorporatzen: goiko kaba, beheko kaba benaren balbula, sinu koronarioaren balbula, septum spurium, septum secundum eta septum primum.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-1', recap: 'r-1' },

    // ——————————————————————————————— 3 · erreten-ab ———————————————————————————————
    {
      kind: 'slide',
      id: 'erreten-ab',
      section: '3',
      title: 'Erreten aurikulubentrikularraren trenkadatzea',
      stage: 'erreten-ab',
      lead: '[[bent:Erreten aurikulubentrikularra]] [[k:plano frontalean]] dago eta eskuinera mugitzen da bi bentrikuluak aurikularekin komunikatzeko. Ertzetako [[kuxin:goiko eta beheko kuxinak]] fusionatzean ([[k:septum intermedium]]) bi zulo AB sortzen dira.',
      steps: [
        {
          head: 'Hasierako kokapena eta lau kuxinak',
          text: 'Hasieran, [[bent:erreten aurikulubentrikularrak]] bihotz-lakioaren atal bentrikularra eta atal aurikularra komunikatzen ditu (batez ere ezkerreko aldearekin, hasierako ezkerreko aurikula). Erretenaren inguruan endokardiotik sortutako [[n:lau]] goragune agertzen dira: [[kuxin:goikoa (dortsala), behekoa (bentrala), eskuinekoa eta ezkerrekoa]].',
          beat: 0,
          notes: ['w11/3/p3/s1-s2'],
        },
        {
          head: 'Bihotz lakioaren atalak (gogorarazpena)',
          text: '[[u:Atal bulbarrean enbor arteriosoa, arteria konoa eta hurbileko atala (eskuineko bentrikuluaren atal trabekulatua) bereizten dira; atal bentrikularra (hasierako ezkerreko bentrikulua, atal trabekulatua) goi-atzean geratzen den aurikula komunarekin komunikatuta mantentzen da erreten aurikulubentrikularraren bidez.]]',
          beat: 0,
          notes: ['w11/3/p4/s1', 'w11/3/p5/s1-s3'],
        },
        {
          head: 'Ertz bulbobentrikularra lautzen',
          text: 'Atal bulbarraren eta atal bentrikularraren arteko kanpoko [[bent:ertz bulbobentrikularra]] [[k:lauagoa]] (txikiagoa) bihurtzen da.',
          beat: 1,
          notes: ['w11/3/p7/s2'],
        },
        {
          head: 'Erretena eskuinerantz mugitzen, plano frontalean',
          text: 'Garapenean, erretena [[k:eskuinerantz mugitzen]] da, arrazoi ezberdinengatik. [[u:Mugimendu horren ondoren ez du bakarrik atal bentrikularra atal aurikularrarekin komunikatzen, baizik eta bi hasierako bentrikuluak (ezkerrekoa eta eskuinekoa) goiko atal aurikularrarekin.]] Erretena [[k:plano frontalean]] (koronalean) kokatzen da, [[k:ez horizontalean]], atal aurikularra atal bentrikularraren goi-atzealdean kokatuta dagoelako. Migrazioaren ondorioz, eskuineko zulo AB-a eskuineko aurikula eta bentrikuluaren artean dago, eta ezkerrekoa ezkerrekoen artean (goi-atzealdeko aurikulak eta behe-aurrealdeko bentrikuluak komunikatuz).',
          beat: 2,
          notes: ['w11/3/p7/s1', 'w11/3/p6/s1-s2', 'w11/3/p8/s2-s3'],
        },
        {
          head: 'Gogoratu: bi hasierako bentrikuluen jatorria',
          text: '[[u:Gogoratu: hasierako eskuineko bentrikulua (atal trabekulatua) arteria enborraren hurbileko ataletik sortzen da, eta hasierako ezkerreko bentrikulua bihotz lakioaren atal bentrikularretik.]]',
          beat: 2,
          notes: ['w11/3/p8/s1'],
        },
        {
          head: 'Lau endokardio kuxinak',
          text: 'Erretenaren ertzetan [[n:lau]] goragune sortzen dira, [[kuxin:endokardio kuxinak]] (almoadilatxoak): [[k:goiko/dortsaleko]] bat, [[k:beheko]] beste bat eta alboetan [[n:bi]] (ezkerrekoa eta eskuinekoa).',
          beat: 4,
          notes: ['w11/3/p9/s1-s2'],
        },
        {
          head: 'Septum intermedium eta bi zuloak',
          text: 'Goiko eta beheko endokardio goraguneak hurbildu eta [[k:fusionatzen]] dira: sortzen den trenkada [[kuxin:septum intermedium]] deitzen da. Fusioaren ondorioz erretena [[n:bi]] zulotan banatzen da: [[k:eskuineko eta ezkerreko zulo aurikulubentrikularrak]].',
          beat: 5,
          notes: ['w11/3/p7/s3-s5', 'w11/3/p9/s3'],
        },
        {
          head: 'Zergatik goiko eta beheko kuxinak',
          text: '[[u:Aurikulak eta bentrikuluak plano lapranean (ia plano frontalean) daudenez, bi zuloak plano frontalean kokatuta daude, ez horizontalean; horregatik kuxinak goikoa eta behekoa dira.]]',
          beat: 6,
          notes: ['w11/3/p8/s4'],
        },
        {
          head: 'Lakioa albotik ikusita',
          text: '[[u:Bulboa aurrera, behera eta eskuinera doa (aurrealdean); atal bentrikularra bulboaren ezkerraldean dago; atal aurikularra eta zain sinua gora, atzera eta ezkerrera abiatzen dira (atzekaldean jarraiak): bihotz hodia bihotz lakio bihurtzen da. Bi hasierako bentrikuluen artean bentrikuluen arteko zulo primarioa dago, eta hasierako ezkerreko bentrikulua erretenaren bidez dago aurikularekin kontaktuan.]]',
          beat: 7,
          notes: ['w11/3/p10/s1-s4', 'w11/3/p11/s1', 'w11/3/p12/s1', 'w11/3/p13/s1', 'w11/3/p14/s1', 'w11/3/p15/s1-s2'],
        },
      ],
      exam: [
        'Erreten aurikulubentrikularra plano frontalean (koronalean) dago, ez horizontalean (aurikulak goi-atzean, bentrikuluak behe-aurrean).',
        'Ertz bulbobentrikularra lautu eta erretena eskuinerantz mugitzen da, bi bentrikuluak aurikularekin komunikatzeko.',
        'Erretenaren ertzetan 4 endokardio kuxin (goikoa/dortsala, behekoa/bentrala, eskuinekoa, ezkerrekoa): goikoa eta behekoa fusionatu → septum intermedium → eskuineko eta ezkerreko zulo AB-ak.',
      ],
      warn: [
        { text: 'Erreten aurikulubentrikularra plano frontalean dago, EZ horizontalean; horregatik fusionatzen diren kuxinak goikoa eta behekoa dira.', notes: ['w11/3/p6/s1', 'w11/3/p8/s2'] },
      ],
      ask: [
        ['Zein planotan kokatzen da erreten aurikulubentrikularra, eta zergatik?', 'Plano frontalean (koronalean), ez horizontalean, aurikulak bentrikuluen goi-atzealdean daudelako.'],
        ['Nola banatzen da erreten AB-a bi zulotan?', 'Goiko (dortsaleko) eta beheko (bentraleko) endokardio kuxinak hurbildu eta fusionatzen dira, septum intermedium eratuz.'],
      ],
      figures: [
        { file: 'irudia-6.jpg', caption: 'A: ertz bulbobentrikularra, enbor arteriosoa, erreten AB-a goiko eta beheko endokardio burukoekin, eskuinera mugitzen (gezia).' },
        { file: 'irudia-7.jpg', caption: 'B: ertz bulbobentrikularra lauagoa eta erreten AB-a eskuinerago, eskuineko eta ezkerreko bentrikuluen artean.' },
        { file: 'irudia-9.jpg', caption: 'C: septum intermediumak erreten AB-a eskuineko eta ezkerreko erreten AB-etan banatuta; behean bentrikuluarteko muskulu trenkada.' },
      ],
    },

    // ——————————————————————————————— 3 · balbula-ab ———————————————————————————————
    {
      kind: 'slide',
      id: 'balbula-ab',
      section: '3',
      title: 'Balbula aurikulubentrikularrak',
      stage: 'balbula-ab',
      lead: 'Bi zulo AB-en inguruko [[kuxin:mesenkima goraguneetatik]] (eta bentrikuluetako miokardiotik) [[kuxin:balbula AB-ak]] sortzen dira: eskuinean [[k:trikuspidea]] ([[n:3]] balba) eta ezkerrean [[k:bikuspidea/mitrala]] ([[n:2]] balba), [[bent:soka tendinosoen]] bidez [[bent:muskulu papilarrei]] lotuak.',
      steps: [
        {
          head: 'Mesenkima goraguneak eta balbulak',
          text: 'Bi zulo aurikulubentrikularren inguruan [[kuxin:mesenkima goraguneak]] sortzen dira (endokardio almoadilatxoetatik sortuak), eta hauetatik [[kuxin:balbula aurikulubentrikularrak]] eta haien balbak sortzen dira (miokardiotik ere bai).',
          beat: 0,
          notes: ['w11/3/p17/s1-s3'],
        },
        {
          head: 'Trikuspidea (3) eta mitrala (2)',
          text: 'Eskuineko eta ezkerreko zulo AB-etan daude balba AB-ak: bentrikuluetako miokardiora sartzen den odol fluxuak miokardioa meheago egiten du eta balbetako erpinak sortzen dira. Eskuineko zuloan [[kuxin:balbula trikuspidea]] ([[n:hiru]] erpin, mintz antzeko egiturak); ezkerreko zuloan [[kuxin:balbula bikuspidea edo mitrala]] ([[n:bi]] erpin).',
          beat: 1,
          notes: ['w11/3/p16/s1-s3', 'w11/3/p18/s1', 'w11/3/p19/s1'],
        },
        {
          head: 'Odolak balbak mehetzen ditu',
          text: 'Zulo aurikulubentrikularretatik pasatzen den odolak mesenkima goraguneetako [[k:azalera bentrikularra zulatzen]] hasten du, eta balbak gero eta [[k:meheagoak]] egiten dira.',
          beat: 2,
          notes: ['w11/3/p23/s1'],
        },
        {
          head: 'Soka tendinosoak eta muskulu papilarrak',
          text: 'Balben erpinak bentrikuluetako paretan garatzen diren [[bent:muskulu papilarrekin]] lotuta mantentzen dira [[bent:soka tendinosoen]] bidez (hasieran [[k:muskularrak]] eta gero [[k:tendinosoak]]). Muskuluak uzkurtzean soketatik tiratzen dute, eta sokek erpinetatik, zuloak zabalduz edo itxiz.',
          beat: 3,
          notes: ['w11/3/p20/s1-s2'],
        },
        {
          head: 'Soken finkapena eta funtzioa',
          text: '[[u:Soka horiek balbuletako balben azalera bentrikularrean eta bentrikuluetako paretetako muskulu papilarretan insertatzen dira; muskulu papilarrak uzkurtzean soka tendinosoetatik tiratzen dute balbak mugitzeko, zulo AB-a zabalduz edo itxiz.]]',
          beat: 4,
          notes: ['w11/3/p21/s1-s2'],
        },
        {
          head: 'Hiru soka mota',
          text: '[[u:Hiru motako sokak daude: lehen mailakoak, bigarren mailakoak eta hirugarren mailakoak, balbuletan non insertatzen edo finkatzen diren arabera (ez da esaten bakoitza non insertatzen den, 3 mota daudela bakarrik).]]',
          beat: 5,
          notes: ['w11/3/p22/s1-s3'],
        },
      ],
      exam: [
        'Eskuineko zulo AB-an balbula trikuspidea (3 balba/erpin); ezkerrekoan bikuspidea edo mitrala (2 erpin).',
        'Zuloen inguruko mesenkima goraguneak (kuxinetatik) eta miokardioa: odol fluxuak azalera bentrikularra zulatu eta mehetzen du.',
        'Soka tendinosoak (hasieran muskularrak, gero tendinosoak) balbak muskulu papilarrekin lotzen dituzte. [[u:3 mota: 1., 2. eta 3. mailakoak.]]',
      ],
      ask: [
        ['Zein balbula dago zulo AB bakoitzean, eta zenbat erpin ditu?', 'Eskuinekoan balbula trikuspidea (3 erpin); ezkerrekoan balbula bikuspidea edo mitrala (2 erpin).'],
        ['Nola aldatzen dira soka tendinosoak garapenean?', 'Hasieran muskularrak dira, eta gero tendinosoak (fibrotsuak) bihurtzen dira.'],
      ],
      figures: [
        { file: 'irudia-8.jpg', caption: 'Ebaketa frontala: septum intermedium, balbula AB-ak, soka tendinosoak, muskulu papilarrak, bentrikuluarteko trenkada, septum primum, septum secundum eta zulo obala.' },
        { file: 'irudia-10.jpg', caption: 'Bihotzaren balbulak goitik ikusita: balbula trikuspidea (3 balba), mitrala (2 balba), aortikoa eta pulmonarra.' },
      ],
    },

    // ——————————————————————————————— 4 · bentrikulu-arteko-trenkada ———————————————————————————————
    {
      kind: 'slide',
      id: 'bentrikulu-arteko-trenkada',
      section: '4',
      title: 'Bentrikuluen arteko trenkada',
      stage: 'bentrikulu-arteko-trenkada',
      lead: 'Bi bentrikuluen arteko trenkadak [[k:bi atal]] ditu: [[bent:zati muskularra]] (bi bentrikuluetako barruko paretak hurbiltzean sortua, [[k:ez osoa]]) eta haren gainean [[kuxin:mintzezko zatia]] (arteria konoaren trenkadaren beheko aldea), bi bentrikuluak guztiz banatzen dituena.',
      steps: [
        {
          head: 'Bi hasierako bentrikuluak',
          text: 'Bi hasierako bentrikulu daude: [[bulb:hasierako eskuineko bentrikulua]] (atal trabekulatua), atal bulbarreko hurbileko ataletik sortua, eta [[bent:hasierako ezkerreko bentrikulua]], atal bentrikularretik sortua.',
          beat: 0,
          notes: ['w11/4/p3/s1'],
        },
        {
          head: 'Ezkerrekoaren paretan ere trenkadak',
          text: '[[u:Hasierako ezkerreko bentrikuluaren paretan ere muskulu trenkadak sortzen dira (gero ezkerreko bentrikuluaren atal trabekulatua izango da).]]',
          beat: 0,
          notes: ['w11/4/p3/s2'],
        },
        {
          head: 'Bentrikuluak eta aurikulak plano ezberdinetan',
          text: '[[u:Bentrikuluak eta aurikulak ez daude plano berean (zuloak lapranak dira; aurikulak atzean). Bi bentrikuluak ere ez daude plano berean: eskuineko bentrikulua ezkerrekoa baino pixka bat aurrerago kokatzen da.]]',
          beat: 1,
          notes: ['w11/4/p4/s1-s2'],
        },
        {
          head: 'Muskulu trenkadak: paretak hazten',
          text: '[[u:4. astearen bukaeran,]] bi hasierako bentrikuluetan [[k:muskulu trenkadak]] agertzen dira [[u:(batez ere miokardiotik), baita bentrikuluetako paretetan muskulu papilarrak ere, soka tendinosoak insertatzeko]]. Muskuluen hazkuntzagatik bi bentrikuluetako paretak [[k:handitu]] egiten dira.',
          beat: 2,
          notes: ['w11/4/p5/s1-s2'],
        },
        {
          head: 'Zati muskularra: ez osoa',
          text: 'Paretak [[k:hurbildu]] egiten dira, eta [[bent:bentrikulu arteko trenkadaren zati muskularra]] eratzen da (paretak hurbiltzean sortzen den barrunbea trenkadan sartzen da). Trenkada muskular hori [[k:ez da osoa]]: goiko aldetik eskuineko bentrikuluko odola ezkerrekora pasa daiteke.',
          beat: 3,
          notes: ['w11/4/p5/s3-s4', 'w11/4/p6/s1'],
        },
        {
          head: 'Mintzezko atala: itxiera osoa',
          text: 'Bentrikulu arteko trenkadak bigarren osagai bat du: [[kuxin:mintzezko atala]] (arteria konoaren trenkadaren beheko aldea). [[u:Mintzezko trenkada trenkada muskularrean finkatu ondoren, guztiz banatuta geratzen dira eskuineko eta ezkerreko bentrikuluak.]] Beraz, trenkadak bi atal ditu: [[k:muskularra]] eta [[k:mintzezkoa]].',
          beat: 4,
          notes: ['w11/4/p6/s2-s3', 'w11/4/p7/s1'],
        },
      ],
      exam: [
        'Hasierako eskuineko bentrikulua bulboaren hurbileko ataletik; hasierako ezkerrekoa atal bentrikularretik (biak atal trabekulatuak).',
        'Bi bentrikuluetako paretak hazi eta hurbildu → bentrikulu arteko trenkadaren zati muskularra (ez osoa: goitik odola pasatzen da).',
        'Bigarren atala: mintzezko atala (arteria konoaren trenkadaren beheko aldea) → trenkada muskularrean finkatzean, bentrikuluak guztiz banatuta.',
      ],
      ask: [
        ['Zeintzuk dira bentrikulu arteko trenkadaren bi atalak eta nondik dator bakoitza?', 'Zati muskularra (bi bentrikuluetako pareta muskularrak hurbiltzetik, ez osoa) eta mintzezko atala (arteria konoaren trenkadaren beheko aldea).'],
      ],
      figures: [
        { file: 'irudia-9.jpg', caption: 'Bentrikuluarteko muskulu trenkada bi bentrikuluen artean igotzen (ez osoa).' },
        { file: 'irudia-16.jpg', caption: 'Bentrikuluarteko trenkadaren zati muskularra eta haren gainean konoaren trenkada (mintzezko atala osatuko duena).' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-2', recap: 'r-2' },

    // ——————————————————————————————— 5.1 · arteria-konoa ———————————————————————————————
    {
      kind: 'slide',
      id: 'arteria-konoa',
      section: '5.1',
      title: 'Arteria konoaren trenkadak',
      stage: 'arteria-konoa',
      lead: '[[bulb:Arteria konotik]] bi bentrikuluen [[k:infundibuluak]] (atal lisoak) sortzen dira. Alboko paretetako [[kuxin:bi gandor]] (atze-eskuinean eta aurre-ezkerrean) fusionatuz [[kuxin:trenkada laprana]] eratzen dute; haren beheko luzapenak [[kuxin:mintzezko zatia]] osatzen du.',
      steps: [
        {
          head: 'Atal bulbarraren hiru zatiak',
          text: 'Bentrikuluetan bi atal guztiz desberdin daude: atal trabekulatua (muskuluekin) eta atal lisoa/infundibulua (arteriak irteten direna). [[bulb:Atal bulbarrean]]: hurbileko ataletik eskuineko bentrikuluaren atal trabekulatua, urrutikotik [[bulb:enbor arteriosoa]], eta arteria konoa bi goragune eratuz trenkadatzen da.',
          beat: 0,
          notes: ['w11/5.1/p3/s1-s2'],
        },
        {
          head: 'Bi gandor arteria konoan',
          text: '[[bulb:Arteria konotik]] bi bentrikuluen atal lisoak (infundibuluak) sortzen dira. Konoaren alboko paretetan [[n:bi]] goragune ([[kuxin:endokardio kuxin]]) agertzen dira: [[k:atze-eskuineko]] aldean eta [[k:aurre-ezkerreko]] aldean.',
          beat: 1,
          notes: ['w11/5.1/p4/s1-s2'],
        },
        {
          head: 'Trenkada laprana',
          text: 'Bi endokardio kuxin horiek hazi, hurbildu eta fusionatzen dira, arteria konoa trenkadatuz. [[kuxin:Trenkada laprana]] da, gandorrak alde aurkakoetan (aurrean/atzean eta eskuinean/ezkerrean) agertu direlako (ikus oharra).',
          beat: 2,
          notes: ['w11/5.1/p4/s3-s4'],
        },
        {
          head: 'Bi infundibuluak plano ezberdinetan',
          text: 'Trenkadaren [[k:aurre-eskuinaldean]] geratzen da [[bulb:eskuineko bentrikuluaren infundibulua]] (bertatik [[art:birika arteria]]); [[k:atze-ezkerreko]] aldean [[bulb:ezkerreko bentrikuluaren infundibulua]] (bertatik [[art:aorta]]). Ez daude plano berean: eskuinekoa askoz aurrerago eta eskuinerago dago. Bi bentrikuluetan sarrera ganbarak (atal muskularrak) eta irteera ganbarak (infundibuluak edo atal lisoak) plano desberdinetan daude.',
          beat: 3,
          notes: ['w11/5.1/p4/s5-s8', 'w11/5.1/p4/s15-s16'],
        },
        {
          head: 'Beheko luzapena → mintzezko zatia',
          text: '[[kuxin:Arteria konoaren trenkadaren]] beheko aldetik luzapen bat agertzen da eta [[bent:bentrikulu arteko trenkada muskularraren]] goiko aldearekin eta erreten AB-ko [[kuxin:beheko/aurreko kuxinarekin]] fusionatzen da. Beheko ataltxo hau da bentrikulu arteko trenkadaren [[kuxin:mintzezko zatia]]: [[u:arteria kono honi esker bi bentrikuluen arteko zulotxoa ixten da]], eta bi bentrikuluak guztiz banatuta geratzen dira (muskularra + gainean mintzezkoa).',
          beat: 4,
          notes: ['w11/5.1/p4/s9-s14'],
        },
      ],
      exam: [
        'Arteria konoaren alboko paretetan 2 endokardio kuxin (atze-eskuinean eta aurre-ezkerrean) → fusionatuz trenkada laprana.',
        'Aurre-eskuinean eskuineko bentrikuluaren infundibulua (birika arteria); atze-ezkerrean ezkerrekoaren infundibulua (aorta). Ez daude plano berean.',
        'Konoaren trenkadaren beheko luzapena trenkada muskularrarekin eta beheko kuxin AB-arekin fusionatu → bentrikulu arteko trenkadaren mintzezko zatia.',
      ],
      warn: [
        { text: 'Apunteetan «sarrera ganbarak atal muskularrak (lisoak)» agertzen da parentesi artean, baina sarrera ganbarak atal muskular trabekulatuak dira; atal lisoak irteera ganbarak (infundibuluak) dira.', notes: ['w11/5.1/p4/s16'] },
        {
          text: 'Apunteek bi gandorren kokapena bi modutara ematen dute: lehenik «atze-eskuineko aldean eta aurre-ezkerreko aldean», eta jarraian «gandor bat aurre-eskuinaldean eta bestea atze-ezkerrean». Lehenengoa da sortzen diren espazioekin bat datorrena: trenkada laprana gandorren artean doa, eta haren aurre-eskuinean eskuineko infundibulua (birika arteria) eta atze-ezkerrean ezkerrekoa (aorta) geratzen dira.',
          notes: ['w11/5.1/p4/s2', 'w11/5.1/p4/s4-s6'],
        },
      ],
      ask: [
        ['Non geratzen da infundibulu bakoitza konoaren trenkadarekiko?', 'Eskuineko bentrikuluaren infundibulua (birika arteria) aurre-eskuinaldean; ezkerrekoarena (aorta) atze-ezkerrean.'],
        ['Zerekin fusionatzen da arteria konoaren trenkadaren beheko luzapena, eta zer osatzen du?', 'Bentrikulu arteko trenkada muskularraren goiko aldearekin eta beheko kuxin AB-arekin; bentrikulu arteko trenkadaren mintzezko zatia osatzen du.'],
      ],
      figures: [
        { file: 'irudia-16.jpg', caption: 'Konoaren trenkada, eskuineko eta ezkerreko bentrikuluen infundibuluak eta bentrikuluarteko trenkadaren zati muskularra.' },
        { file: 'irudia-11.jpg', caption: 'Arteria konoaren eta enbor arteriosoaren trenkadak elkarrekin jarraituz: birika enborra eta aorta.' },
      ],
    },

    // ——————————————————————————————— 5.2 · enbor-arteriosoa ———————————————————————————————
    {
      kind: 'slide',
      id: 'enbor-arteriosoa',
      section: '5.2',
      title: 'Enbor arteriosoaren trenkada kiribila',
      stage: 'enbor-arteriosoa',
      lead: '[[bulb:Enbor arteriosoan]] [[kuxin:trenkada aortiko-pulmonarra]] [[k:kiribil (espiral)]] formakoa da: enborra [[art:goranzko aortan]] eta [[art:birika arterian]] banatzen du, eta mailaz maila biratzen denez, bi hodien kokapena aldatu egiten da.',
      steps: [
        {
          head: 'Trenkada aortiko-pulmonarra',
          text: '[[bulb:Enbor arteriosoan]] eratzen den trenkada [[kuxin:trenkada aortiko-pulmonarra]] da, [[k:kiribil formakoa]]. Enborra bitan banatzen du: [[art:arteria aorta]] (ezkerreko infundibuluarekin komunikatuta) eta [[art:birika arteria]] (eskuineko infundibuluarekin komunikatuta).',
          beat: 0,
          notes: ['w11/5.2/p3/s1-s2'],
        },
        {
          head: 'Bi gandor toki desberdinetan',
          text: 'Bi gandor/endokardio kuxinetatik sortzen da: bat [[k:goi-eskuineko]] aldean (urrutiko aldean) eta bestea [[k:behe-ezkerreko]] aldean (hurbileko atalean). Hurbildu eta fusionatzen dira, toki desberdinetan finkatuz, eta horregatik trenkada [[k:espirala]] da.',
          beat: 1,
          notes: ['w11/5.2/p3/s3-s6'],
        },
        {
          head: 'Hurbileko atala (behean)',
          text: 'Kiribila denez, trenkadaren kokapena maila bakoitzean ezberdina da. [[k:Hurbileko atalean]] (beheko aldean) trenkada [[k:zeharkakoa]] da: [[art:birika arteria]] (birika enborra) [[k:aurrealdean]] eta [[art:aorta]] [[k:atzealdean]] (ezkerreko infundibulutik).',
          beat: 2,
          notes: ['w11/5.2/p3/s7-s8', 'w11/5.2/p4/s1-s2'],
        },
        {
          head: 'Tarteko atala (erdian)',
          text: 'Gorago, [[k:tarteko aldean]], trenkada kiribila [[k:aurretik atzera]] dago: bi erretenak bata bestearen parean, [[art:aorta eskuinaldean]] eta [[art:birika arteria ezkerraldean]].',
          beat: 3,
          notes: ['w11/5.2/p5/s1'],
        },
        {
          head: 'Urrutiko atala (goian)',
          text: '[[k:Urrutiko atalean]] (goikaldean), berriro [[k:zeharkakoa]] da, baina alderantziz: [[art:aorta aurrealdean]] eta [[art:birika arteria atzean]]. Mailaren arabera endokardio kuxinen eta bi hodien posizioak aldatu egiten dira.',
          beat: 4,
          notes: ['w11/5.2/p6/s1-s5'],
        },
        {
          head: 'Konoaren trenkadarekin jarraia',
          text: 'Enborreko trenkada kiribila beheko aldetik [[kuxin:arteria konoaren trenkadarekin]] fusionatzen da (jarraiak dira). Konoarena behetik [[bent:trenkada muskularrarekin]] eta [[kuxin:beheko kuxinarekin]] fusionatzean [[kuxin:mintzezko zatia]] sortzen da: aurretik birika arteria (eskuineko infundibulutik) eta atzetik aorta (ezkerreko infundibulutik).',
          beat: 5,
          notes: ['w11/5.2/p7/s1-s5'],
        },
        {
          head: 'Lagman liburuaren bertsioa',
          text: '[[u:Lagman liburuan beste bertsio bat: beheko endokardio kuxinetik luzapen bat sortzen da, zeina bentrikulu arteko trenkadarekin eta arteria konoaren trenkadaren beheko ertzarekin fusionatzen den; beraz, beheko kuxinaren luzapenak osatuko luke mintzezko zatia, eta konoaren trenkada zuzenean muskularrarekin fusionatuko litzateke.]]',
          beat: 5,
          notes: ['w11/5.2/p7/s12-s15'],
        },
        {
          head: 'Bihotzaren biraketa eta laburpena',
          text: 'Bihotza apur bat biratuta dago: eskuineko bentrikulua aurrerago. Hala, behean birika arteria aurrean, tartean parean, eta goian aorta aurrean. Laburbilduz: bentrikuluetan atal trabekulatuak hasierako bentrikuluetatik, atal lisoak [[bulb:arteria konotik]], eta [[art:aorta]] eta [[art:birika enborra]] [[bulb:enbor arteriosotik]].',
          beat: 6,
          notes: ['w11/5.2/p7/s6-s11'],
        },
      ],
      exam: [
        'Enbor arteriosoan bi gandor (goi-eskuinean eta behe-ezkerrean) → trenkada aortiko-pulmonar kiribila → goranzko aorta + birika arteria.',
        'Hurbilekoan (behean) zeharkakoa: birika aurrean, aorta atzean. Tartean (aurretik atzera): aorta eskuinean, birika ezkerrean. Urrutikoan (goian) zeharkakoa: aorta aurrean, birika atzean.',
        'Enborreko trenkada kiribila eta konoaren trenkada jarraiak dira; behean trenkada muskularrarekin eta beheko kuxinarekin fusionatuz mintzezko zatia.',
      ],
      ask: [
        ['Nola kokatzen dira aorta eta birika arteria enbor arteriosoaren hiru mailetan?', 'Behean (hurbilekoan) birika arteria aurrean eta aorta atzean; tartean aorta eskuinean eta birika ezkerrean; goian (urrutikoan) aorta aurrean eta birika atzean.'],
        ['Zertan bereizten da Lagman liburuaren bertsioa mintzezko zatiari buruz?', 'Lagmanen arabera, beheko endokardio kuxinaren luzapenak osatzen du mintzezko zatia, eta konoaren trenkada zuzenean trenkada muskularrarekin fusionatzen da.'],
      ],
      figures: [
        { file: 'irudia-12.jpg', caption: 'Trenkada aortiko-pulmonar kiribila enbor arteriosoan, eskuinean hiru mailatako zeharkako ebaketekin (behean zeharkakoa, tartean aurretik atzera, goian zeharkakoa) eta eskuineko/ezkerreko erreten AB-ak.' },
        { file: 'irudia-14.jpg', caption: 'Aorta eta birika enborra bata bestearen inguruan kiribilduta bihotzaren irteeran.' },
      ],
    },

    // ——————————————————————————————— 5.2 · balbula-semilunarrak ———————————————————————————————
    {
      kind: 'slide',
      id: 'balbula-semilunarrak',
      section: '5.2',
      title: 'Balbula semilunarrak eta arteria koronarioak',
      stage: 'balbula-semilunarrak',
      lead: '[[art:Aortaren]] eta [[art:birika arteriaren]] hasierako zatietan [[kuxin:balbula semilunarrak]] sortzen dira (endokardio kuxinetatik): trikuspideak ([[n:3]] balba ahur, enara kabiko formakoak). Aorta balbularen alboko sinuetatik [[art:arteria koronarioak]] irteten dira.',
      steps: [
        {
          head: 'Hiru gandor eta goraguneak',
          text: 'Birika arteriaren eta aortaren hasierako zatietan [[kuxin:balbula semilunarrak]] ([[k:aorta balbula]] eta [[k:birika balbula]]) agertzen dira, endokardio kuxinetatik: [[n:hiru]] gandor eta beren goiko aldean goraguneak ([[k:tuberkuluak]]).',
          beat: 0,
          notes: ['w11/5.2/p8/s1', 'w11/5.2/p9/s2'],
        },
        {
          head: 'Enara kabiko forma ahurra',
          text: 'Goragune horiek [[k:goiko aldetik zulatzen]] dira: balbak [[k:enara kabiko]] formakoak eta [[k:ahurrak]] (konkaboa) geratzen dira.',
          beat: 1,
          notes: ['w11/5.2/p8/s3'],
        },
        {
          head: 'Trikuspideak: 3 balba bakoitzean',
          text: 'Balbula semilunarrak [[k:trikuspideak]] dira ([[n:hiru]] balba bakoitzean): [[kuxin:aorta balbulan]] [[n:bi]] alboko eta [[k:atzeko bat]]; [[kuxin:birika balbulan]] [[n:bi]] alboko eta [[k:aurreko bat]].',
          beat: 2,
          notes: ['w11/5.2/p8/s2'],
        },
        {
          head: 'Arteria koronarioak',
          text: 'Aorta balbularen [[k:eskuineko eta ezkerreko balben sinuetatik]] (goranzko aortan, alboko balben paretatik) irteten dira [[art:arteria koronarioak]] (eskuinekoa eta ezkerrekoa): aortak ematen dituen [[k:lehenengo adarrak]], bihotzaren [[k:miokardioa]] irrigatzen dutenak.',
          beat: 3,
          notes: ['w11/5.2/p8/s4', 'w11/5.2/p9/s1'],
        },
      ],
      exam: [
        'Aortaren eta birika arteriaren hasieran balbula semilunarrak (endokardio kuxinetatik: 3 gandor eta tuberkulu, goitik zulatuak → enara kabiko forma ahurra).',
        'Trikuspideak (3 balba): aorta balbulan 2 alboko + atzeko bat; birika balbulan 2 alboko + aurreko bat.',
        'Arteria koronarioak (eskuinekoa eta ezkerrekoa): aorta balbularen eskuineko eta ezkerreko balben sinuetatik; aortaren lehen adarrak, miokardioa irrigatzen dute.',
      ],
      ask: [
        ['Zein da aorta balbularen eta birika balbularen hiru balben kokapenaren aldea?', 'Aorta balbulan 2 alboko eta atzeko bat; birika balbulan 2 alboko eta aurreko bat.'],
        ['Nondik irteten dira arteria koronarioak eta zer irrigatzen dute?', 'Aorta balbularen eskuineko eta ezkerreko balben sinuetatik (aortaren lehen adarrak); bihotzaren miokardioa irrigatzen dute.'],
      ],
      figures: [
        { file: 'irudia-13.jpg', caption: 'Enbor arteriosoaren trenkadatzea eta balbula semilunarren eraketa aortan eta birika enborrean.' },
        { file: 'irudia-15.jpg', caption: 'Aorta balbula irekita: hiru balba semilunarrak (enara kabiko forma), sinu aortikoak eta eskuineko eta ezkerreko arteria koronarioen zuloak; behean bentrikuluarteko trenkadaren mintzezko eta muskulu zatiak.' },
      ],
    },

    // ——————————————————————————————— 5.2 · jatorriak ———————————————————————————————
    {
      kind: 'slide',
      id: 'jatorriak',
      section: '5.2',
      title: 'Bihotz hodiatik bihotzera: jatorrien mapa',
      stage: 'jatorriak',
      lead: 'Gaiaren amaierako mapa: bihotz hodiaren atal bakoitzak ([[bulb:enbor arteriosoa]], [[bulb:arteria konoa]], [[bulb:hurbileko atala]], [[bent:atal bentrikularra]], [[auri:atal aurikularra]] eta [[sinu:zain sinua]]) bihotz helduan zer ematen duen.',
      steps: [
        {
          head: 'Bihotz hodiaren sei atalak',
          text: 'Bihotz hodia goitik behera: [[bulb:enbor arteriosoa]], [[bulb:arteria konoa]], [[bulb:hurbileko atala]] (atal bulbarra), [[bent:atal bentrikularra]], [[auri:atal aurikularra]] eta [[sinu:zain sinua]].',
          beat: 0,
          notes: ['w11/1/p3/s1-s2'],
        },
        {
          head: 'Bihotz lakioaren tolespena',
          text: '[[u:Bulboa aurrera, behera eta eskuinera; atal aurikularra eta zain sinua gora, atzera eta ezkerrera: bihotz hodia lakio bihurtzen da.]]',
          beat: 1,
          notes: ['w11/3/p10/s1-s3'],
        },
        {
          head: 'Bentrikuluen atal trabekulatuak',
          text: '[[bulb:Bulboaren hurbileko ataletik]] eskuineko bentrikuluaren atal trabekulatua; [[bent:atal bentrikularretik]] ezkerreko bentrikuluaren atal trabekulatua.',
          beat: 2,
          notes: ['w11/4/p3/s1', 'w11/5.2/p7/s10'],
        },
        {
          head: 'Bentrikuluen atal lisoak (infundibuluak)',
          text: '[[bulb:Arteria konotik]] bi bentrikuluen atal lisoak edo infundibuluak (konoaren trenkadak bereizita).',
          beat: 3,
          notes: ['w11/5.1/p4/s1', 'w11/5.2/p7/s10'],
        },
        {
          head: 'Aorta eta birika enborra',
          text: '[[bulb:Enbor arteriosotik]], trenkada aortiko-pulmonar kiribilaz banatuta, [[art:aorta]] (ezkerreko infundibulutik) eta [[art:birika enborra]] (eskuineko infundibulutik).',
          beat: 4,
          notes: ['w11/5.2/p7/s11'],
        },
        {
          head: 'Bi aurikulen atal liso eta trabekulatuak',
          text: 'Eskuineko aurikularen atal lisoa [[sinu:zain sinutik]] (kaba zainak, sinu koronarioa) eta ezkerrekoarena [[sinu:4 birika zainetatik]]; bi aurikulen atal trabekulatuak [[auri:atal aurikularretik]].',
          beat: 5,
          notes: ['w11/2.2/p9/s1', 'w11/2.2/p10/s1', 'w11/2.2/p14/s2-s3', 'w11/2.2/p15/s1'],
        },
        {
          head: 'Laburpen osoa',
          text: 'Aurikuletan zein bentrikuluetan bi atal daude: [[k:atal lisoa]] eta [[k:atal trabekulatua]], jatorri desberdinekoak.',
          beat: 6,
          notes: ['w11/5.2/p7/s9'],
        },
      ],
      exam: [
        'Bentrikulu trabekulatuak: eskuinekoa bulboaren hurbileko ataletik, ezkerrekoa atal bentrikularretik.',
        'Bentrikulu lisoak (infundibuluak): arteria konotik. Aorta eta birika enborra: enbor arteriosotik.',
        'Aurikula lisoak: eskuinekoa zain sinutik, ezkerrekoa 4 birika zainetatik; aurikula trabekulatuak: atal aurikularretik.',
      ],
      ask: [
        ['Zein da bihotzaren lau barrunbeetako bakoitzaren atal lisoaren jatorria?', 'Eskuineko aurikula: zain sinua; ezkerreko aurikula: 4 birika zainak; bi bentrikuluak (infundibuluak): arteria konoa.'],
      ],
      figures: [
        { file: 'irudia-1.jpg', caption: 'Bihotz lakioaren atalak eta haien eratorriak behin betiko bihotzean.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-3', recap: 'r-3' },
  ],
};
