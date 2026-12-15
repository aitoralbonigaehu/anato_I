import type { Deck } from './types';

/**
 * Topic 7 (body cavities) as study slides.
 * Source: content/notes-text/w7.ts. Every citable sentence cited; zero invented numbers or dates.
 * Figures from public/apunteak/7/ (extracted from the topic's notes PDF) beside their matching slides.
 */
export const DECK_7: Deck = {
  week: 7,
  title: 'Gorputzaren barrunbeak',
  sections: [
    { number: '1', title: 'Garapenaren 3. astea' },
    { number: '2', title: 'Septum transversumaren eraketa' },
    { number: '2.1', title: 'Peritoneo barrunbea' },
    { number: '2.2', title: 'Hasierako perikardio barrunbea' },
    { number: '3', title: 'Diafragmaren eraketa' },
    { number: '3.1', title: 'Diafragmaren eraketan parte hartzen duten atalak' },
    { number: '4', title: 'Gogoratu beharrekoa' },
  ],
  items: [
    // ——————————————————————————————— 1 · zeloma ———————————————————————————————
    {
      kind: 'slide',
      id: 'zeloma',
      section: '1',
      title: 'Enbrioi barruko zeloma',
      stage: 'zeloma',
      lead: 'Alboko mesodermoa bi orritan banatzen da, eta haien arteko hutsunea [[zel:enbrioi barruko zeloma]] da. Diskoa tolestean zeloma gorputz barruan geratzen da, korion barrunbetik isolatuta: hortik sortuko dira gorputzaren barrunbe guztiak.',
      steps: [
        {
          head: 'Disko laua tolestu',
          text: 'Garapenaren [[n:3.]] astearen bukaeran (normalean [[n:4.]] astean), enbrioiaren tolespenengatik disko laua tolestu egiten da enbrioiaren [[k:atzeko, aurreko eta alboko paretak]] eratzeko. [[n:2]] tolespen mota: plano horizontaleko [[k:zeharkako tolespena]] eta [[k:tolespen zefalokaudala]].',
          beat: 0,
          notes: ['w7/1/p3/s1-s2'],
        },
        {
          head: 'Mesodermoaren hiru atal eta bi orri',
          text: 'Enbrioi barruko mesodermoak [[n:3]] atal nagusi ditu: [[k:mesodermo paraxiala]], [[k:bitarteko mesodermoa]] eta [[orri:alboko mesodermoa]]. Alboko mesodermotik [[n:2]] orri bereizten dira: [[orri:paretako orria]] eta [[orri:errai orria]].',
          beat: 1,
          notes: ['w7/1/p4/s1-s2'],
        },
        {
          head: 'Bi orrien artean: zeloma',
          text: 'Bi orri horien arteko espazioa [[zel:enbrioi barruko zeloma]] da (irudia: [[n:3]] orriko ernetze diskoaren zeharkako mozketa).',
          beat: 1,
          notes: ['w7/1/p4/s3', 'w7/1/p6/s1'],
        },
        {
          head: 'Hasieran korion barrunbearekin jarraia',
          text: 'Hasieran barrunbe hau [[k:jarraia]] da enbrioi kanpoko zelomarekin ([[k:korion barrunbea]]).',
          beat: 2,
          notes: ['w7/1/p4/s4'],
        },
        {
          head: 'Bi tolespenak',
          text: 'Diskoak [[n:bi]] tolespen mota egiten ditu: [[k:zeharkakoa]] (alboko ertzak aurrerantz eta erdikalderantz mugitzen dira) eta [[k:zefalokaudala]] (alde zefalikoa eta kaudala aurrerantz abiatzen dira).',
          beat: 3,
          notes: ['w7/1/p4/s5'],
        },
        {
          head: 'Gorputz barruan, isolatuta',
          text: 'Tolespen hauen ondorioz, pareta-orriaren eta errai-orriaren arteko espazioa ([[zel:enbrioi barruko zeloma]]) enbrioi gorputzaren barnealdean geratzen da, enbrioi kanpoko zelomatik [[k:guztiz isolatuta]].',
          beat: 4,
          notes: ['w7/1/p5/s1'],
        },
        {
          head: 'Toraxetik abdomenera',
          text: 'Sortutako [[zel:enbrioi barruko zeloma]] gorputzaren barnean hedatzen da, geroago izango den [[k:toraxetik abdomenera]].',
          beat: 6,
          notes: ['w7/1/p5/s2'],
        },
      ],
      exam: [
        'Alboko mesodermoa → paretako orria + errai orria; bien artean enbrioi barruko zeloma, hasieran korion barrunbearekin jarraia.',
        'Zeharkako tolespenak (alboko ertzak aurrera eta erdira) eta zefalokaudalak (muturrak aurrera) zeloma gorputz barruan isolatzen dute: barrunbe bakarra, toraxetik abdomenera.',
      ],
      ask: [
        ['Zein orriren artean dago enbrioi barruko zeloma?', 'Alboko mesodermoaren paretako orriaren eta errai orriaren artean.'],
        ['Zerekin da jarraia zeloma hasieran, eta noiz isolatzen da?', 'Enbrioi kanpoko zelomarekin (korion barrunbea); tolespenen ondoren gorputz barruan geratzen da, guztiz isolatuta.'],
      ],
      figures: [
        { file: 'irudia-1.jpg', caption: 'Ernetze diskoaren zeharkako mozketak (A–D): notokorda, ektodermoa eta endodermoa; mesodermo paraxiala, bitartekoa eta albokoa; pareta-orria, errai-orria eta enbrioi barruko zeloma.' },
      ],
    },

    // ——————————————————————————————— 2 · septum-transversum ———————————————————————————————
    {
      kind: 'slide',
      id: 'septum-transversum',
      section: '2',
      title: 'Septum transversuma: zeloma bitan',
      stage: 'septum-transversum',
      lead: 'Garapenaren [[n:4.]] astean lepo mailan trenkada horizontal bat agertzen da, [[sept:septum transversuma]]: zeloma [[zel:hasierako perikardio barrunbean]] (goian) eta [[zel:peritoneo barrunbean]] (behean) banatzen du, baina ez guztiz.',
      steps: [
        {
          head: '4. astea, lepo mailan',
          text: 'Garapenaren [[n:4.]] astean, lepo mailan, trenkada horizontal bat garatzen da: [[sept:septum transversuma]], bihotz hodiaren inguruko [[orri:errai orritik]]. [[n:3.]], [[n:4.]] eta [[n:5.]] somita zerbikalen mailan agertzen da.',
          beat: 1,
          notes: ['w7/2/p3/s1-s2', 'w7/2/p4/s1'],
        },
        {
          head: 'Mioblastoak eta lepoko nerbioak',
          text: 'Septumetik askatzen diren zuntzetatik sortzen dira [[k:mioblastoak]] (somitetatik migratutakoak), eta lepoko nerbioetatik ere bai.',
          beat: 1,
          notes: ['w7/2/p5/s1'],
        },
        {
          head: 'Zeloma bitan',
          text: 'Septumaren agerpenarekin, goitik behera hedatzen den zeloma bitan banatuta geratzen da: goian [[zel:hasierako perikardio barrunbea]] (ez du torax barrunbe osoa okupatzen); septumaren azpian [[zel:peritoneo barrunbea]] (ez du abdomen barrunbea guztiz okupatzen).',
          beat: 2,
          notes: ['w7/2/p7/s1', 'w7/2/p8/s1', 'w7/2/p9/s1-s2'],
        },
        {
          head: 'Non finkatzen den',
          text: '[[k:Mesenkima]] (ehun enbrionario primitiboa, nagusiki mesodermotik eratorria) da trenkada hau. Gorputzaren [[k:aurreko eta alboko paretetan]] finkatzen da, eta atzealdetik [[diaf:aurreko hestearen]] (gero hestegorria) inguruko mesenkiman.',
          beat: 3,
          notes: ['w7/2/p6/s1', 'w7/2/p12/s1'],
        },
        {
          head: 'Erreten perikardioperitonealak',
          text: 'Banaketa [[k:partziala]] da: septumaren alde dortsolateraletan [[n:2]] kanal daude goiko eta beheko atalak komunikatzeko, [[zel:erreten perikardioperitonealak]] (behin-behineko egiturak).',
          beat: 4,
          notes: ['w7/2/p10/s1', 'w7/2/p11/s1'],
        },
      ],
      exam: [
        'Septum transversuma: 4. astea, lepo mailan (3.–5. somita zerbikalak), bihotz hodiaren inguruko errai orritik; aurrean eta albotan paretan, atzean hestegorri inguruko mesenkiman finkatuta.',
        'Zeloma bitan: hasierako perikardio barrunbea (goian) eta peritoneo barrunbea (behean); atze-alboan erreten perikardioperitonealek komunikatzen dituzte.',
      ],
      ask: [
        ['Zein mailatan agertzen da septum transversuma, eta zertatik?', 'Lepo mailan, 3., 4. eta 5. somita zerbikalen mailan, bihotz hodiaren inguruko errai orritik (4. astean).'],
        ['Zergatik da partziala septumaren banaketa?', 'Alde dortsolateraletan bi erreten perikardioperitoneal geratzen direlako, goiko eta beheko barrunbeak komunikatuz.'],
      ],
      figures: [
        { file: 'irudia-2.jpg', caption: 'Septum transversuma: gainean hasierako perikardio barrunbea, azpian peritoneo barrunbea; atzean erreten perikardioperitonealak; birika hastapena eta hestea.' },
        { file: 'irudia-3.jpg', caption: 'Ebaketa sagitala: aurreko hestea, sinu benosoa, septum transversuma, gibel kordoiak, erreten perikardioperitonealak, hodi bitelinoa, alantoidesa eta kloaka.' },
      ],
    },

    // ——————————————————————————————— 2.1 · peritoneo-barrunbea ———————————————————————————————
    {
      kind: 'slide',
      id: 'peritoneo-barrunbea',
      section: '2.1',
      title: 'Peritoneo barrunbea eta organo motak',
      stage: 'peritoneo-barrunbea',
      lead: 'Peritoneo barrunbean hestea [[orri:mesenterio dortsalari]] zintzilik dago. [[orri:Paretako peritoneoa]] barrunbearen pareta da eta [[orri:errai peritoneoa]] hestearen estalkia; barrunbeak ez du abdomen osoa betetzen.',
      steps: [
        {
          head: 'Hestea eta errai orria',
          text: '[[heste:Hestea]] alde zefalikotik kaudalera hedatzen da, eta alboko mesodermoaren [[orri:errai orriak]] inguratzen du (hasieran ez guztiz). Hestea gorputzaren atzeko aldeari lotuta mantentzen da, mesenkimaz osatutako lotura nahiko zabal baten bidez.',
          beat: 0,
          notes: ['w7/2.1/p3/s1-s2'],
        },
        {
          head: 'Mesenterio dortsala',
          text: 'Egoera hau ezberdina da zelomaren beheko aldean, [[zel:peritoneo barrunbean]]: hor paretako eta errai orriaren artean bi orriko atzeko lotura agertzen da, [[orri:mesenterio dortsala]] / atzeko mesenterioa (irudia).',
          beat: 1,
          notes: ['w7/2.1/p3/s3', 'w7/2.1/p4/s1', 'w7/2.1/p5/s1'],
        },
        {
          head: 'Paretako eta errai peritoneoa',
          text: 'Peritoneo barrunbearen pareta [[orri:paretako peritoneoa]] da, eta hestearen inguruko orria [[orri:errai peritoneoa]]. Bien arteko lotura [[orri:mesenterio dortsala]] da.',
          beat: 2,
          notes: ['w7/2.1/p6/s1-s2'],
        },
        {
          head: 'Peritoneo barruko egiturak',
          text: 'Peritoneo barrunbean kokatzen dira aurreko hestearen urrutiko atala, bitarteko hestea eta atzeko hestearen zatirik handiena (ondestea izan ezik). [[u:Hortik sortzen dira hestegorriaren urrutiko atala, urdaila, duodenoaren eta heste lodiaren atal guztiak…]] Hasieran errai peritoneoz inguratuta daude: [[heste:peritoneo barruko egiturak]] dira (hestetik sortutako organoak, peritoneo barrunbean).',
          beat: 3,
          notes: ['w7/2.1/p7/s1-s2', 'w7/2.1/p8/s1-s2', 'w7/2.1/p10/s1'],
        },
        {
          head: 'Peritoneo kanpoko egiturak',
          text: 'Abdomenean [[n:2]] organo mota bereizten dira: barrukoak eta [[hodi:peritoneo kanpokoak]], peritoneo barrunbean ez daudenak. Adibidez, bitarteko mesodermotik sortutako [[hodi:giltzurrunak]] (barrunbearen atzean); abdomeneko [[hodi:aorta]], toraxetik jaitsi eta diafragma zeharkatu arren barrunbearen atzean bukatzen dena; eta [[hodi:beheko bena kaba]].',
          beat: 4,
          notes: ['w7/2.1/p9/s2', 'w7/2.1/p11/s1-s4'],
        },
        {
          head: 'Barrukoak → atzekoak',
          text: 'Organo batzuk sortzean peritoneo barrukoak dira, baina garapenean posizioz aldatzen dira: [[orri:atzeko mesenterioa]] atzeko paretako peritoneoarekin [[x:fusionatzen]] da (biak desagertuz) eta [[heste:peritoneo atzeko egiturak]] bihurtzen dira.',
          beat: 5,
          notes: ['w7/2.1/p9/s3', 'w7/2.1/p12/s1-s2'],
        },
        {
          head: 'Ez du abdomen osoa betetzen',
          text: '[[zel:Peritoneo barrunbeak]] ez du barrunbe abdominal osoa okupatzen: organo batzuk peritoneo kanpokoak dira, eta beste batzuk peritoneo atzekoak, adibidez [[k:duodenoa eta goranzko eta beheranzko kolona]] (irudia: peritoneo barrunbea).',
          beat: 6,
          notes: ['w7/2.1/p9/s1', 'w7/2.1/p13/s1', 'w7/2.1/p14/s1'],
        },
      ],
      exam: [
        'Peritoneo barrunbean mesenterio dortsala (bi orri) paretako peritoneoaren eta errai peritoneoaren arteko lotura da; hestea zintzilik.',
        'Barrukoak = hestetik sortuak, errai peritoneoz inguratuak; kanpokoak = giltzurrunak, aorta, beheko kaba; atzekoak = mesenterioa paretarekin fusionatuta (duodenoa, goranzko eta beheranzko kolona).',
      ],
      warn: [
        { text: 'Peritoneo barrunbeak ez du abdomen osoa betetzen: «abdomenean» ≠ «peritoneo barrunbean».', notes: ['w7/2.1/p13/s1'] },
      ],
      ask: [
        ['Zer da peritoneo atzeko egitura bat, eta nola bihurtzen da?', 'Hasieran peritoneo barrukoa zen organoa; posizioz aldatzean bere mesenterioa atzeko paretako peritoneoarekin fusionatzen da (biak desagertuz). Adib.: duodenoa, goranzko eta beheranzko kolona.'],
        ['Aipatu peritoneo kanpoko hiru egitura.', 'Giltzurrunak, abdomeneko aorta eta beheko bena kaba.'],
      ],
      figures: [
        { file: 'irudia-4.jpg', caption: 'Zeharkako tolespena (A–C): amnios barrunbea, errai mesodermoa, bitelo zakua, hodi onfalomesenterikoa, enbrioi barruko barrunbea, hestea eta atzeko mesenterioa.' },
        { file: 'irudia-5.jpg', caption: 'Peritoneo barrunbea: aorta, bitarteko mesodermoa, errai eta paretako orriak, hestea eta atzeko mesenterioa; peritoneo barruko, kanpoko eta atzeko egiturak.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-1', recap: 'r-1' },

    // ——————————————————————————————— 2.2 · pleura-perikardioa (1) ———————————————————————————————
    {
      kind: 'slide',
      id: 'pleura-perikardioa',
      section: '2.2',
      title: 'Hasierako perikardio barrunbetik hiru barrunbe',
      stage: 'pleura-perikardioa',
      lead: 'Birikak hazi ahala [[zel:hasierako perikardio barrunbearen]] atze-alboak betetzen dituzte, eta alboetatik datozen [[mintz:mintz pleuroperikardikoak]] erdian fusionatzean [[zel:bi pleura barrunbe]] eta [[zel:perikardio barrunbea]] bereizten dira.',
      steps: [
        {
          head: 'Aurreko hestea eta birika hastapenak',
          text: '[[u:Hasierako perikardio barrunbearen atzealdean]] aurreko hestea dago. Haren aurreko paretatik [[heste:arnas aparatuaren hastapena]] agertzen da (ebaginazio endodermikoa); luzatu egiten da, bere hurbileko atala [[u:hodi laringotrakeala]] da, eta erpinetik bi [[heste:birika hastapen]] sortzen dira (eskuinekoa eta ezkerrekoa).',
          beat: 0,
          notes: ['w7/2.2/p6/s1-s3'],
        },
        {
          head: 'Hiru barrunbe sortuko dira',
          text: '[[zel:Hasierako perikardio barrunbeak]] ez du torax osoa okupatzen, eta hortik [[n:hiru]] barrunbe sortzen dira: [[zel:bi pleura barrunbe]] (toraxaren alboetan, birikak) eta [[zel:behin-betiko perikardio barrunbea]] (aurre-erdian, bihotza).',
          beat: 1,
          notes: ['w7/2.2/p3/s1', 'w7/2.2/p4/s1', 'w7/2.2/p5/s1'],
        },
        {
          head: 'Birikak hazi → pleura barrunbeak',
          text: 'Birika hastapenak behera, eskuinera eta aurrera hazten dira; atzetik zelomaren errai orria bultzatzen dute eta hasierako perikardio barrunbearen [[k:atze-alboko aldeak]] okupatzen hasten dira (erreten perikardioperitonealen espazioa ere, oraindik zabalik). Honela [[zel:pleura barrunbeak]] eratzen hasten dira.',
          beat: 2,
          notes: ['w7/2.2/p7/s1-s4'],
        },
        {
          head: 'Mintz pleuroperikardikoak',
          text: '[[n:4.]] asterako gorputzaren alboetatik [[n:2]] tolesdura agertzen dira: [[mintz:mintz pleuroperikardikoak]]. [[n:Hiru]] zelula geruza: erdian gorputz paretatik sortutako mesenkima, eta inguruan zelomaren paretako orritik sortutako bi geruza. Haien mesenkimatik jaisten dira [[k:nerbio frenikoak]], [[u:baita birikak ere]] (irudia: tolestura eta mintz pleuroperikardikoak eta haien fusioa).',
          beat: 3,
          notes: ['w7/2.2/p8/s1-s2', 'w7/2.2/p9/s4', 'w7/2.2/p18/s1'],
        },
        {
          head: 'Fusioa (5. astea)',
          text: '[[n:5.]] astean mintzak erdirantz abiatzen dira, erpinak fusionatu arte, eta hestegorriaren inguruko mesenkimarekin ere [[k:fusionatzen]] dira: hasierako perikardio barrunbea bitan banatzen dute ([[zel:2 pleura barrunbeak]] eta [[zel:perikardio barrunbea]] eratzen hasten dira).',
          beat: 4,
          notes: ['w7/2.2/p9/s1-s3'],
        },
      ],
      exam: [
        'Aurreko hestearen aurreko paretatik arnas hastapena → bi birika hastapen; atze-alboetara hazten dira (pleura barrunbeak).',
        'Mintz pleuroperikardikoak (4. astea, alboko paretatik; nerbio frenikoa barruan) 5. astean erdian eta hestegorriaren mesenkimarekin fusionatzen dira: 2 pleura + perikardio barrunbea.',
      ],
      ask: [
        ['Zein hiru barrunbe sortzen dira hasierako perikardio barrunbetik?', 'Bi pleura barrunbe (alboetan, birikak) eta behin-betiko perikardio barrunbea (aurre-erdian, bihotza).'],
        ['Zer daramate mintz pleuroperikardikoek beren mesenkiman?', 'Nerbio frenikoak (eta bena kardinal komuna).'],
      ],
      figures: [
        { file: 'irudia-8.jpg', caption: 'Zeharkako ebaketa: birika hastapena, tolestura pleuroperikardikoa, nerbio frenikoa, bena kardinal komuna eta bihotza.' },
        { file: 'irudia-13.jpg', caption: 'Albotik: birika hastapena, tolestura pleuroperikardikoa, aurreko hestea, nerbio frenikoa eta bihotza.' },
        { file: 'irudia-6.jpg', caption: 'Tolestura pleuroperikardikoak eta haien fusioa: aurreko hestea, birika hastapena, nerbio frenikoa, bihotza; pleura barrunbea, paretako pleura, perikardio fibrosoa eta serosoa, behin betiko perikardio barrunbea.' },
      ],
    },

    // ——————————————————————————————— 2.2 · pleura-perikardioa (2) ———————————————————————————————
    {
      kind: 'slide',
      id: 'pleura-orriak',
      section: '2.2',
      title: 'Pleura eta perikardioaren orriak, mediastinoa',
      stage: 'pleura-perikardioa',
      lead: 'Barrunbe bakoitzak [[orri:paretako orria]] eta [[orri:errai orria]] ditu, elkarren ondoan: espazio birtualak dira. Bi pleura barrunbeen artean [[zel:mediastinoa]] geratzen da.',
      steps: [
        {
          head: 'Birikek hazten jarraitu',
          text: 'Birika hastapenek hazten jarraitzen dute eta hasierako perikardio barrunbearen alboko espazio guztia okupatzen dute (baita erreten perikardioperitonealen espazioa ere). Horregatik mintz pleuroperikardikoen oinaldeak [[k:aurrerantz]] [[u:eta alborantz]] abiatzen dira, eta birikak hazten bukatzean oinaldeak gorputz paretako [[k:aurre-erdialdetik]] irteten dira.',
          beat: 5,
          notes: ['w7/2.2/p10/s1-s2', 'w7/2.2/p11/s1'],
        },
        {
          head: 'Paretako orria eta errai orria',
          text: 'Hasierako perikardio barrunbean bi barrunbe mota agertzen dira, eta guztietan bereizten dira [[orri:paretako orria]] eta [[orri:errai orria]]. Atze-alboko [[zel:2 pleura barrunbeetan]], [[orri:errai pleura]] birikarekin kontaktuan dago, erreflejatu eta [[orri:paretako pleurarekin]] jarraitzen du.',
          beat: 6,
          notes: ['w7/2.2/p12/s1', 'w7/2.2/p13/s1-s2'],
        },
        {
          head: 'Perikardio barrunbea',
          text: 'Erdialdean [[zel:perikardio barrunbea]] geratzen da: [[orri:errai perikardioa]] bihotzarekin kontaktuan dago, erreflejatu eta [[orri:paretako perikardioarekin]] jarraitzen du.',
          beat: 7,
          notes: ['w7/2.2/p16/s1-s2'],
        },
        {
          head: 'Espazio birtualak',
          text: 'Bi barrunbe hauek [[k:espazio birtualak]] dira: paretako eta errai orria bata bestearen ondoan daude, tartean espaziorik gabe. Egoera patologikoetan soilik bihurtzen dira espazio erreal (adibidez, pleura barrunbean airea edo odola sartzen denean).',
          beat: 8,
          notes: ['w7/2.2/p17/s1-s2'],
        },
        {
          head: 'Mediastinoa: hiru atal',
          text: 'Bi pleura barrunbeen artean [[zel:mediastinoa]] dago, [[n:3]] atalekin: [[k:aurrekoa]] (oso estua); [[k:bitartekoa]] (perikardio barrunbea); [[k:atzekoa]] (toraxeko aorta, aurreko hestetik eratutako hestegorria, [[n:10.]] gara nerbioak, toraxeko linfa enborrak… jaisten dira). Egitura hauek ez daude enbrioi barruko zelomaren barnean (argazkia ez da klasekoa, mediastinoa zer den ikusteko baizik).',
          beat: 9,
          notes: ['w7/2.2/p13/s2', 'w7/2.2/p14/s1', 'w7/2.2/p15/s1'],
        },
      ],
      exam: [
        'Pleura eta perikardio barrunbeetan paretako orria eta errai orria (errai pleura birikan, errai perikardioa bihotzean) jarraian: espazio birtualak, errealak patologian bakarrik (airea, odola).',
        'Mediastinoa bi pleura barrunbeen artean: aurrekoa (estua), bitartekoa (perikardioa), atzekoa (aorta, hestegorria, X. nerbioak, linfa enborrak).',
      ],
      ask: [
        ['Zergatik esaten da pleura barrunbea espazio birtuala dela?', 'Paretako eta errai pleura bata bestearen ondoan daudelako, tartean espaziorik gabe; erreala patologian bakarrik (airea edo odola).'],
        ['Zer dago mediastinoaren hiru ataletan?', 'Aurrekoa oso estua; bitartekoan perikardio barrunbea; atzekoan toraxeko aorta, hestegorria, 10. gara nerbioak eta linfa enborrak.'],
      ],
      figures: [
        { file: 'irudia-7.jpg', caption: 'Mediastinoa bi pleura barrunbeen artean: aurrekoa, erdikoa (perikardioa) eta atzekoa (argazkia ez da klasekoa).' },
      ],
    },
    // ——————————————————————————————— 3 · diafragma-eraketa (1) ———————————————————————————————
    {
      kind: 'slide',
      id: 'diafragma-jaitsiera',
      section: '3',
      title: 'Diafragma: septuma lepotik jaisten da',
      stage: 'diafragma-eraketa',
      lead: '[[sept:Septum transversuma]] lepoan sortzen da ([[n:C3]]–[[n:C5]]); hango mioblastoei [[nerb:nerbio frenikoa]] iristen zaie. Enbrioia atzetik gehiago hazten denez septuma jaisten da, eta nerbioa luzatu egiten da.',
      steps: [
        {
          head: 'Kupula muskulu-aponeurotikoa',
          text: '[[k:Diafragma]] torax eta abdomenaren arteko trenkada muskulu-aponeurotikoa da (atal muskularra eta tendinosoa), [[k:kupula]] itxurakoa. Bere osagaietako bat [[sept:septum transversuma]] da.',
          beat: 0,
          notes: ['w7/3/p3/s1-s3'],
        },
        {
          head: 'Mioblastoak → miozitoak',
          text: 'Septuma [[n:C-3]], [[n:C-4]] eta [[n:C-5]] mailetan agertzen da (oso altu), eta bere mesodermotik mesenkima sortzen da. Hor [[sept:mioblastoak]] (zelula muskularren aitzindariak) desberdintzen dira, eta gero [[sept:miozitoak]] (zelula muskularrak) bihurtzen dira.',
          beat: 1,
          notes: ['w7/3/p3/s4', 'w7/3/p4/s1-s2'],
        },
        {
          head: 'Nerbio frenikoa: 3., 4. eta 5. lepokoak',
          text: 'Lepo mailan dagoela, zelula muskular horietara nerbio zuntzak iristen dira, [[k:nerbio errakideoetatik]] (motoreak eta sentsorialak): [[nerb:3., 4. eta 5. lepoko nerbio espinalen]] aurreko adarretatik. Zuntz horiek elkartzean [[nerb:nerbio frenikoak]] osatzen dituzte.',
          beat: 2,
          notes: ['w7/3/p4/s3-s6'],
        },
        {
          head: 'Septuma jaisten da',
          text: 'Enbrioia atzetik aurretik baino gehiago hazten denez (bizkarrezurraren garapena), [[sept:septuma]] lepo mailatik [[k:jaisten]] hasten da. [[n:5.]] astearen bukaerarako aurreko aldea [[n:7.]] torax mailan dago, eta atzeko aldea [[n:12.]] torax mailan. Aldi berean [[nerb:nerbio frenikoen]] zuntzak luzatu egiten dira.',
          beat: 3,
          notes: ['w7/3/p5/s1-s3'],
        },
        {
          head: 'Oraindik komunikatuta',
          text: '[[n:4.]] astean goian dagoen hasierako perikardio barrunbea (gero pleura barrunbeak) [[zel:erreten perikardioperitonealen]] bidez (alde dortsalean) behekaldeko peritoneo barrunbearekin komunikatuta mantentzen da.',
          beat: 4,
          notes: ['w7/3/p6/s1'],
        },
      ],
      exam: [
        'Septum transversuma C3–C5 mailan sortzen da: mioblastoak → miozitoak; 3., 4., 5. lepoko nerbio espinalen aurreko adarrak → nerbio frenikoa (motorea eta sentsoriala).',
        'Atzetik gehiago hazteagatik septuma jaitsi: 5. astearen bukaeran aurrea T7, atzea T12; nerbio frenikoa luzatzen da.',
      ],
      ask: [
        ['Zergatik inerbatzen du lepoko nerbio batek (frenikoa) diafragma?', 'Diafragmaren muskulua septum transversumean sortzen delako lepo mailan (C3–C5); septuma jaistean nerbioa luzatu egiten da.'],
        ['Non dago septuma 5. astearen bukaeran?', 'Aurreko aldea 7. torax mailan eta atzeko aldea 12. torax mailan.'],
      ],
      figures: [],
    },

    // ——————————————————————————————— 3–3.1 · diafragma-eraketa (2) ———————————————————————————————
    {
      kind: 'slide',
      id: 'diafragma-osagaiak',
      section: '3.1',
      title: 'Erretenak itxi eta diafragmaren lau osagaiak',
      stage: 'diafragma-eraketa',
      lead: '[[mintz:Mintz pleuroperitonealek]] erretenak ixten dituzte ([[n:7.]] astea). Diafragmak [[n:lau]] osagai ditu: [[sept:septum transversuma]], [[mintz:mintz pleuroperitonealak]], [[diaf:hestegorri inguruko mesenkima]] eta [[diaf:mesodermo paraxiala]].',
      steps: [
        {
          head: 'Mintz pleuroperitonealak',
          text: '[[n:5.]] astean gorputzaren atze-alboko paretetatik [[mintz:mintz pleuroperitonealak]] agertzen dira. Hazi eta hestegorri inguruko mesenkimarekin eta septumaren atzeko ertzarekin fusionatzen dira ([[n:7.]] astean): [[zel:erreten perikardioperitonealak]] [[x:itxita]] geratzen dira, pleura eta peritoneo barrunbeen arteko komunikazioa galduz.',
          beat: 5,
          notes: ['w7/3/p7/s1-s2'],
        },
        {
          head: 'Ezkerreko erretena handiagoa',
          text: '[[k:Ezkerreko]] erreten perikardioperitoneala eskuinekoa baino [[k:handiagoa]] da: diafragmaren [[k:erniak]] gertatzen direnean, ezkerreko erreten honetatik gertatzen dira.',
          beat: 5,
          notes: ['w7/3/p8/s1-s2'],
        },
        {
          head: 'Lau osagai',
          text: '[[sept:Septum transversuma]]: lepo mailan zegoela bertako miozitoek mintz pleuroperitonealetara migratzen dute. [[mintz:Mintz pleuroperitonealak]]: pleura eta peritoneo barrunbeen komunikazioa ixten dute; septumaren atzeko ertzekin eta aurretik eta albotik aurreko hestearen mesenkimarekin fusionatzen dira ([[n:7.]] astea), eta erretena [[x:desagertzen]] da. [[diaf:Aurreko hestearen inguruko mesenkima]]: zuntz muskularrak sortzen ditu. [[diaf:Mesodermo paraxiala]] ([[n:sei]] somita toraxiko baxuenetatik): atal muskular periferikoa (irudia: diafragmaren garapen prozesua).',
          beat: 6,
          notes: ['w7/3.1/p3/s1', 'w7/3.1/p4/s1-s3', 'w7/3.1/p5/s1', 'w7/3.1/p6/s1', 'w7/3.1/p7/s1'],
        },
        {
          head: 'Osagai bakoitza bere tokian',
          text: 'Septumetik [[sept:zentro tendinosoa]] (zentro frenikoa) garatzen da, erdian; inguruan zuntz muskularrak (septumetik eta beste osagaietatik). Hestegorri inguruko mesenkimatik [[diaf:atal muskular lunbarra]]; mesodermo paraxialetik [[diaf:eraztun formako atal periferikoa]].',
          beat: 7,
          notes: ['w7/3.1/p8/s1-s2', 'w7/3.1/p5/s2', 'w7/3.1/p6/s2'],
        },
      ],
      exam: [
        'Mintz pleuroperitonealak: 5. astean atze-alboko paretatik; 7. astean septumaren atzeko ertzarekin eta hestegorriaren mesenkimarekin fusionatu → erretenak itxi. Ezkerrekoa handiagoa: erniak hor.',
        'Lau osagai: septum transversuma (zentro tendinosoa), mintz pleuroperitonealak, hestegorri inguruko mesenkima (atal lunbarra), mesodermo paraxiala (eraztun periferikoa).',
      ],
      warn: [
        { text: 'Diafragmaren erniak ezkerreko erreten perikardioperitonealetik gertatzen dira, handiagoa delako.', notes: ['w7/3/p8/s1-s2'] },
      ],
      ask: [
        ['Zeintzuk dira diafragmaren lau osagaiak?', 'Septum transversuma, mintz pleuroperitonealak, aurreko hestearen (hestegorriaren) inguruko mesenkima eta mesodermo paraxiala (toraxeko beheko sei somitak).'],
        ['Noiz ixten dira erreten perikardioperitonealak, eta zerk ixten ditu?', '7. astean, mintz pleuroperitonealak septumaren atzeko ertzarekin eta hestegorri inguruko mesenkimarekin fusionatzean.'],
      ],
      figures: [
        { file: 'irudia-9.jpg', caption: 'Erreten perikardioperitonealak, aorta, mintz pleuroperitonealak, aurreko hestea, beheko kaba eta septum transversuma.' },
        { file: 'irudia-10.jpg', caption: 'Diafragmaren garapena: tolestura pleuroperitoneala, erretena, hestegorriaren mesenterioa, mintz pleuroperitoneala, gorputz paretako muskulu inbaginazioa eta septum transversuma.' },
        { file: 'irudia-14.jpg', caption: 'Diafragmaren osagaiak: mintz pleuroperitoneala, hestegorriaren mesodermoa, septum transversuma eta gorputz pareta; helduan gune tendinosoa, zutabeak eta zuloak.' },
      ],
    },

    // ——————————————————————————————— 3.1–4 · diafragma-heldua ———————————————————————————————
    {
      kind: 'slide',
      id: 'diafragma-heldua',
      section: '3.1',
      title: 'Diafragmaren atalak eta zuloak',
      stage: 'diafragma-heldua',
      lead: 'Erdian [[sept:zentro tendinosoa]] ([[n:3]] hosto) eta inguruan atal muskularrak: [[diaf:bularrezur atala]], [[diaf:saihets-hezur atala]] eta [[diaf:gerriko atala]] (bi zutabe). [[hodi:Aorta]], [[hodi:beheko kaba]] eta [[heste:hestegorria]] zeharkatzen dute.',
      steps: [
        {
          head: 'Zentro tendinosoa: 3 hosto',
          text: 'Septum transversumetik garatzen da diafragmaren erdiko atal tendinosoa: [[sept:zentro tendinosoa]] / zentro frenikoa. Bertan [[n:3]] hosto bereizten dira: [[k:eskuinekoa, erdikoa eta ezkerrekoa]].',
          beat: 0,
          notes: ['w7/3.1/p8/s1', 'w7/3.1/p8/s3'],
        },
        {
          head: 'Bularrezur eta saihets-hezur atalak',
          text: 'Atal muskularrak zentro tendinosoa inguratzen du, [[n:hiru]] azpiatalekin. [[diaf:Bularrezur atala]]: goi-aurrean, bularrezurraren atzeko aurpegian insertatuta. [[diaf:Saihets-hezur atala]]: saihets-hezurretan insertatuta ([[n:7–12]] saihets-hezurrak).',
          beat: 1,
          notes: ['w7/3.1/p8/s4', 'w7/3.1/p9/s1-s2', 'w7/3.1/p10/s1-s2'],
        },
        {
          head: 'Gerriko atala: bi zutabe',
          text: '[[diaf:Gerriko atala]] / atal lunbarra aurreko hestearen inguruko mesenkimatik sortzen da, eta [[n:bi]] zutabe ditu: [[k:eskuinekoa]], luzeagoa, hasierako [[n:3]] orno lunbarren aurre-alboko aurpegian insertatzen da; [[k:ezkerrekoa]], hasierako [[n:2]] orno lunbarren aurre-alboko paretetan. Bien artean [[diaf:erdiko lotailu arkutua]] dago (irudia: abdomenaren sabaia eta diafragmaren atzeko pareta; mozketa frontala aurretik, abdomeneko aurreko pareta eta organoak kenduta).',
          beat: 2,
          notes: ['w7/3.1/p11/s1-s2', 'w7/3.1/p12/s1-s3', 'w7/3.1/p13/s1-s2', 'w7/3.1/p14/s1'],
        },
        {
          head: 'Diafragma zeharkatzen dutenak',
          text: 'Egitura asko pasatzen dira diafragmatik. [[hodi:Toraxeko aorta]]: [[k:aortaren hiatotik]], erdiko lotailu arkua zeharkatuz, abdomenera sartu ([[n:12]] orno toraxiko mailan) eta bukaerako adarrak ematen ditu, arteria iliako primitiboak. [[hodi:Beheko kaba zaina]] (abdomeneko zain garrantzitsuena): peritoneo atzeko espaziotik igo, diafragma [[k:erdiko eta eskuineko hostoen artean]] zeharkatu eta zuzenean eskuineko aurikulara. [[heste:Hestegorria]]: aurreko hestetik; toraxetik jaitsi, diafragma zeharkatu eta abdomenean ibilbide labur bat egin ondoren urdailarekin jarraitzen du.',
          beat: 3,
          notes: ['w7/3.1/p18/s1', 'w7/3.1/p19/s1-s2', 'w7/3.1/p20/s1-s2', 'w7/3.1/p21/s1-s2'],
        },
        {
          head: 'Aurrean gorago, atzean beherago',
          text: 'Laburpena: diafragmaren zuntz muskularrak [[k:aurretik askoz gorago]] insertatzen dira atzetik baino; atzetik askoz beherago.',
          beat: 4,
          notes: ['w7/3.1/p15/s1'],
        },
        {
          head: 'Gainean eta azpian',
          text: 'Diafragmaren gainean [[k:barrunbe torazikoa]]: zelomatik [[zel:2 pleura barrunbe]] eta [[zel:perikardio barrunbe]] bat. Azpian [[k:abdomeneko barrunbea]]: [[zel:peritoneo barrunbea]], abdomen osoa okupatzen ez duena.',
          beat: 5,
          notes: ['w7/3.1/p16/s1', 'w7/3.1/p17/s1'],
        },
        {
          head: 'Gogoratu beharrekoa',
          text: 'Septumarekin zeloma bitan: goian [[zel:hasierako perikardio barrunbea]], behean [[zel:peritoneo barrunbea]]. Hestetik sortutakoak [[heste:peritoneo barrukoak]] (errai peritoneoz inguratuak), batzuk gero atzekoak. Goian [[n:2]] pleura barrunbe eta perikardio barrunbe bat, paretako eta errai orriekin: [[k:espazio birtualak]], errealak patologian bakarrik.',
          beat: 6,
          notes: ['w7/4/p3/s1', 'w7/4/p4/s1', 'w7/4/p5/s1-s2'],
        },
      ],
      exam: [
        'Zentro tendinosoa (septumetik, 3 hosto) + atal muskularrak: bularrezurra (atzeko aurpegia), saihetsak (7–12), gerrikoa (esk. zutabea L1–L3 luzeagoa, ezk. L1–L2; erdian lotailu arkutua).',
        'Zuloak: aorta (hiatoa, lotailu arkuaren atzean, T12), beheko kaba (zentro tendinosoan, erdiko eta eskuineko hostoen artean → eskuineko aurikula), hestegorria (→ urdaila).',
      ],
      ask: [
        ['Non zeharkatzen du beheko kaba zainak diafragma?', 'Zentro tendinosoan, erdiko eta eskuineko hostoen artean; gero zuzenean eskuineko aurikulara.'],
        ['Zein zutabe da luzeagoa eta non insertatzen da?', 'Eskuinekoa: hasierako 3 orno lunbarren aurre-alboko aurpegian (ezkerrekoa hasierako 2etan).'],
      ],
      figures: [
        { file: 'irudia-12.jpg', caption: 'Diafragma aurretik: zentro tendinosoa, beheko kaba zainaren zuloa, aorta zuloa, gerriko atalaren eskuin eta ezker zutabeak.' },
        { file: 'irudia-11.jpg', caption: 'Diafragmaren atzeko pareta: zentro tendinosoa, kaba b. hiatoa, hestegorriaren eta aortaren hiatoak, gerriko m. karratua, psoas handia eta txikia, m. iliakoa.' },
        { file: 'irudia-15.jpg', caption: 'Diafragma eta erniak: gune tendinosoa, goiko kaba benaren zuloa, hestegorriaren eta aortaren zuloak, mintz pleuroperitonealaren eza; ezkerreko birika, kolona eta urdaila.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-2', recap: 'r-2' },
  ],
};
