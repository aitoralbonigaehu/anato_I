import type { StageDef, WeekDef } from '@/lib/sim/types';
import { AdrenalWall15, Ascent15, Intro15, Meso15, Meta15, Pro15, S1, S10, S2, S5, S7 } from '@/components/scenes/week15/Wall3D';
import { Glom15, MesoUnit15, Neph15, S3, S4, S6 } from '@/components/scenes/week15/Unit3D';
import { structures15 } from './week15-structures';
import { quiz15 } from './week15-quiz';
import { stages15b } from './week15b';

const FILE = '15._GAIA_SISTEMA_UROGENITALA_Zuzenduta.pdf';
export const src15 = (section: string) => ({ file: FILE, section });
export const ORIENT15 = { top: 'Kraneala', bottom: 'Kaudala' };

/**
 * Axes of topic 15's models (components/scenes/week15): x = the embryo's LEFT, y cranial, z ventral; the section
 * block's own frame has y dorsal and z cranial. Each view's description says which side is which.
 */
export const WALL =
  'Atzeko pareta 3D, aurretik ikusita (apunteetako irudiak bezala): burua goian, enbrioiaren ezkerra zure eskuinean. Erdian aorta (gorria) eta bizkarrean somitak; alde bietan bitarteko mesodermoa (koral kolorea). Pronefrosa arrosa, mesonefrosa laranja, hodi mesonefrikoa more iluna, ureter kimua eta bere eratorriak lila, blastema metanefrikoa eta giltzurruna magenta, endodermoa (kloaka, gernu maskuria) horia. Arrastatu biratzeko.';
export const BLOCK15 =
  'Zeharkako mozketa 3D bloke batean (hiru segmentu lodi): ebaketa-aurpegia apunteetako irudia da. Bizkarra goian (hodi neurala, somitak), sabela behean (hestea); burutik begira, enbrioiaren ezkerra zure eskuinean. Bitarteko mesodermoa koral, pronefrosa arrosa, mesonefrosa laranja, hodi mesonefrikoa more iluna, aorta eta glomeruluak gorriak, zeloma urdin gardena. Arrastatu biratzeko.';

const wallView = (scene: StageDef['views'][number]['scene'], label = 'Atzeko pareta 3D') => [{ id: '3d', label, plane: 'eskema' as const, description: WALL, orientation: ORIENT15, scene, travel: false as const }];
const blockView = (scene: StageDef['views'][number]['scene'], label = 'Mozketa 3D') => [{ id: '3d', label, plane: 'eskema' as const, description: BLOCK15, orientation: { top: 'Dortsala', bottom: 'Bentrala' }, scene, travel: false as const }];

const stagesA: StageDef[] = [
  // ———————————————————————————— 1. Gernu sistema ————————————————————————————
  {
    id: 'sarrera',
    day: '4. astea',
    dayRange: [22, 28],
    title: 'Gernu sistema: hiru azpisistema',
    subtitle: 'Pronefrosa, mesonefrosa eta metanefrosa, kranealetik kaudalera',
    intro: 'Gernu sistemak gernua ekoitzi, gorde eta kanporatzen du. Bitarteko mesodermotik dator, eta enbrioian hiru azpisistemak eratzen dira atzeko paretan, bata bestearen atzetik: pronefrosa (lepoa), mesonefrosa (alde torazikotik lunbarrera) eta metanefrosa (sakroa, 5. astean). Azkenak bakarrik ematen du behin betiko giltzurruna.',
    duration: 52,
    source: src15('1. Gernu sistema'),
    views: wallView(Intro15),
    beats: [
      {
        at: S1[0],
        notes: ['w15/1/p3/s1-s3'],
        recall: ['bitarteko-mesodermoa', 'aorta-dortsalak', 'somitak'],
        idea: 'Gernu sistema bitarteko mesodermoaren eratorria da, 4. astean sortzen da.',
        key: 'Gernu sistema mesodermikoa da: bitarteko mesodermotik dator.',
        text: 'Hau da enbrioiaren atzeko pareta, aurretik ikusita: erdian aorta, bizkarrean somitak. Haien alde bietan bitarteko mesodermoa dago. Gernu sistema (gernua ekoitzi, gorde eta kanporatzen duena) hortik sortzen da, garapenaren 4. astean.',
        focus: ['bitarteko-mesodermoa'],
        exam: 'Gernu sistema: bitarteko mesodermoaren eratorria (mesodermikoa); 4. astean sortzen da.',
        view: '3d',
      },
      {
        at: S1[1],
        notes: ['w15/1/p3/s4-s5', 'w15/1/p4/s1', 'w15/1/p5/s1', 'w15/1/p6/s1-s2'],
        idea: 'Hiru azpisistema atzeko paretan, hirurak bitarteko mesodermotik: pronefrosa (zefalikoa), mesonefrosa (torazikotik lunbarrera), metanefrosa (behin betiko giltzurruna).',
        key: 'Kokapena eta ordena bat datoz: goitik behera eta lehenetik azkenera.',
        text: 'Enbrioi garapenean gernu sistemak hiru azpisistema ditu, guztiak atzeko paretan eta hirurak bitarteko mesodermoaren eratorriak. Pronefrosa alde zefalikoan dago (lepo mailan) eta ez da funtzionala izango. Mesonefrosa alde torazikotik alde lunbarrera doa. Metanefrosa behean, alde sakroan, 5. astean sortzen da: hortik garatuko da behin betiko giltzurruna, bi jatorrirekin. Hodi mesonefrikoa (more iluna) kloakaraino jaisten da.',
        focus: ['pronefrosa', 'mesonefrosa', 'metanefrosa'],
        tour: ['pronefrosa', 'mesonefrosa', 'metanefrosa'],
        tourAt: S1[1] + 0.18,
        exam: 'Hiru azpisistema, hirurak bitarteko mesodermotik: pronefrosa (zefalikoa, lepoa; ez funtzionala), mesonefrosa (torazikotik lunbarrera), metanefrosa (5. astea → behin betiko giltzurruna; bi jatorri).',
        ask: {
          q: 'Zein ordenatan agertzen dira hiru azpisistemak?',
          options: ['Pronefrosa → mesonefrosa → metanefrosa', 'Metanefrosa → mesonefrosa → pronefrosa', 'Hirurak batera', 'Mesonefrosa → pronefrosa → metanefrosa'],
          answer: 0,
          why: ['Hori da: kranealetik kaudalera, bata bestearen atzetik.', 'Ez: alderantziz; metanefrosa da azkena.', 'Ez: modu kronologikoan garatzen dira.', 'Ez: pronefrosa da lehena eta primitiboena.'],
        },
        view: '3d',
      },
      {
        at: S1[2],
        notes: ['w15/1/p7/s1-s2'],
        idea: 'Prozesu jarraia: sistema bat garatzen den heinean, aurrekoa endekatzen da.',
        key: 'Ez dira hiru organo bereizi: kranealetik kaudalera doan uhin bakarra, aurrean garatu eta atzean endekatu.',
        text: 'Hiru egiturak kranealetik kaudalera garatu eta endekatzen dira, prozesu jarrai batean. Modu kronologikoan agertzen dira, bata bestearen atzetik: pronefrosa desagertzen ari da mesonefrosa hazten den bitartean, eta mesonefrosa endekatzen da metanefrosa garatzen denean.',
        focus: ['pronefrosa', 'mesonefrosa', 'metanefrosa'],
        view: '3d',
      },
      {
        at: S1[3],
        notes: ['w15/1/p7/s3-s6'],
        idea: 'Pronefrosa eta mesonefrosa ez dira funtzionalak; metanefrosa → behin betiko giltzurruna, funtzionala den bakarra.',
        text: 'Lehenengo biak, pronefrosa eta mesonefrosa, ez dira funtzionalak: 4. astean hazi eta endekatzen dira. Prozesua metanefrosan bukatzen da, eta hortik behin betiko giltzurruna garatzen da. Metanefrosa da funtzionala den egitura bakarra.',
        focus: ['giltzurruna', 'metanefrosa'],
        exam: 'Metanefrosa → behin betiko giltzurruna: funtzionala den bakarra. Pronefrosa eta mesonefrosa ez dira funtzionalak.',
        caution: 'Apunteek esaldi honetan «4. astean garatzen da» diote; sarrerako zerrendak «5. astean sortutakoa» dio, eta 1.3 atalak zehazten du metanefrosa 28–29. egunean hasten dela (4. astearen amaiera edo 5.aren hasiera).',
        view: '3d',
      },
    ],
    structures: ['bitarteko-mesodermoa', 'aorta-dortsalak', 'somitak', 'kloaka', 'pronefrosa', 'mesonefrosa', 'hodi-mesonefrikoa', 'metanefrosa', 'giltzurruna'],
    keyPoints: [
      'Gernu sistema: gernua ekoitzi, gorde eta kanporatu. Bitarteko mesodermotik (mesodermikoa), 4. astean.',
      'Hiru azpisistema atzeko paretan, hirurak bitarteko mesodermotik: pronefrosa (zefalikoa), mesonefrosa (torazikotik lunbarrera), metanefrosa (5. astea).',
      'Prozesu jarraia, kranealetik kaudalera: garatzen den heinean aurrekoa endekatzen da.',
      'Pronefrosa eta mesonefrosa ez dira funtzionalak; metanefrosa → behin betiko giltzurruna, funtzionala den bakarra.',
    ],
  },

  // ———————————————————————————— 1.1 Pronefrosa ————————————————————————————
  {
    id: 'pronefrosa',
    day: '4. astea',
    dayRange: [22, 28],
    title: 'Pronefrosa',
    subtitle: 'Lepo mailan, 7–10 nefrotoma bikote: primitiboena eta ez funtzionala',
    intro: 'Pronefrosa hiru sistemetan primitiboena da. Lepo mailan eratzen da 4. astean, eta endekatu egiten da: ez da funtzionala. Nefrotoma izeneko unitateez osatuta dago, 7–10 bikote.',
    duration: 38,
    source: src15('1.1. Pronefrosa'),
    views: wallView(Pro15, 'Lepoa 3D'),
    beats: [
      {
        at: S2[0],
        notes: ['w15/1.1/p3/s1-s3'],
        recall: ['somitak'],
        idea: 'Pronefrosa: primitiboena; lepo mailan, 4. astean sortu eta endekatu; ez funtzionala.',
        text: 'Kamera lepora hurbiltzen da. Pronefrosa hiru sistemetan primitiboena da: lepo mailan (alde zerbikalean, lepo-somiten parean) garatzen da, 4. astean sortu eta endekatu egiten da. Ez da funtzionala: eratzen da, baina fisiologikoki ez du funtzio handirik.',
        focus: ['pronefrosa', 'somitak'],
        exam: 'Pronefrosa: lepo mailan, 4. astean; ez funtzionala (oso primitiboa).',
        view: '3d',
      },
      {
        at: S2[1],
        notes: ['w15/1.1/p4/s1-s2', 'w15/1.1/p4/s4'],
        idea: 'Nefrotomak: zelula metaketa bikoitzak, 7–10 bikote.',
        text: 'Pronefrosa nefrotoma izeneko unitatez osatuta dago, bitarteko mesodermotik: zelula metaketa batzuk, alde bakoitzean bat (egitura bikoitzak). 7–10 bikote sortzen dira, lepo mailan bata bestearen azpian.',
        focus: ['nefrotomak'],
        exam: 'Nefrotomak: egitura bikoitzak, 7–10 bikote.',
        caution: 'Apunteek nefrotomak bitarteko mesodermotik datozela diote, eta hurrengo esaldiak «somitetatik askatu» dio. Jatorria bitarteko mesodermoa da (lepo-somiten mailan).',
        view: '3d',
      },
      {
        at: S2[2],
        notes: ['w15/1.1/p4/s3'],
        idea: 'Beheko nefrotomak garatu ahala, goikoak endekatzen dira.',
        text: 'Beheko nefrotomak garatu ahala, goikoak endekatzen joaten dira: gaiaren hasierako prozesu jarraia, oraingoan nefrotomen artean. Bitartean, hodixka pronefrikoak eta hodi pronefrikoa agertzen dira (hurrengo etapan, hurbiletik).',
        focus: ['nefrotomak', 'hodixka-pronefrikoak', 'hodi-pronefrikoa'],
        view: '3d',
      },
    ],
    structures: ['pronefrosa', 'somitak', 'bitarteko-mesodermoa', 'nefrotomak', 'hodixka-pronefrikoak', 'hodi-pronefrikoa'],
    keyPoints: [
      'Pronefrosa: primitiboena; lepo mailan (lepo-somiten parean), 4. astean sortu eta endekatu.',
      'Ez da funtzionala.',
      'Nefrotomak: zelula metaketa bikoitzak, 7–10 bikote; behekoak garatu ahala goikoak endekatzen dira.',
    ],
    cautions: ['Nefrotomen jatorria: apunteetako esaldi batek lepo-somitak dio, hurrengoak bitarteko mesodermoa.'],
  },

  // ———————————————————————————— 1.1 Nefrotomak → hodixkak eta hodia ————————————————————————————
  {
    id: 'nefrotomak',
    day: '4. astea',
    dayRange: [22, 28],
    title: 'Nefrotomatik hodi pronefrikora',
    subtitle: 'Zelula metaketa → xixkua → hodixka pronefrikoa; alboko muturrak batuta, hodi pronefrikoa',
    intro: 'Zeharkako mozketa batean ikusten dugu nefrotoma bakoitza nola eratzen den: bitarteko mesodermoko zelula metaketa bat hustu eta xixku bihurtzen da, xixkua luzatu eta hodixka pronefrikoa ematen du, eta hodixken alboko muturrak elkartuz luzetarako hodi pronefrikoa sortzen da.',
    duration: 42,
    source: src15('1.1. Pronefrosa'),
    views: blockView(Neph15),
    beats: [
      {
        at: S3[0],
        notes: ['w15/1.1/p4/s5'],
        recall: ['bitarteko-mesodermoa', 'hodi-neurala'],
        idea: 'Bitarteko mesodermoko zelula metaketa bat hustu eta xixku bihurtzen da.',
        key: 'Metaketa trinkoa → barrunbea duen xixkua: zelulak aldendu (bakuolizatu) egiten dira.',
        text: 'Lepo mailako zeharkako mozketa, bizkarra goian: hodi neurala, somitak, bi aorta dortsalak, eta alde bietan bitarteko mesodermoa. Nefrotomak hortik garatzen dira: hasieran zelula metaketa bat da; zelulak aldentzen dira eta barrunbe bat agertzen da. Metaketa xixku bihurtzen da.',
        focus: ['bitarteko-mesodermoa', 'nefrotomak'],
        tour: ['hodi-neurala', 'somitak', 'aorta-dortsalak', 'bitarteko-mesodermoa'],
        tourAt: S3[0] + 0.2,
        view: '3d',
      },
      {
        at: S3[1],
        notes: ['w15/1.1/p4/s6', 'w15/1.1/p5/s1'],
        idea: 'Xixkua luzatu eta hodixka pronefrikoa ematen du.',
        text: 'Xixkua luzatuz joaten da eta hodi bat ematen du: hodixka pronefrikoa. Lepo mailan, goitik behera, nefrotoma bakoitzak berea du.',
        focus: ['hodixka-pronefrikoak'],
        view: '3d',
      },
      {
        at: S3[2],
        notes: ['w15/1.1/p5/s2-s3'],
        idea: 'Bi mutur: alboa zabaldu eta biribildu; erdikoa zelomara irekita.',
        key: 'Pronefrosean hodixka zelomara irekitzen da: hortik ez dago irteera-biderik gernuarentzat (ez da funtzionala).',
        text: 'Hodixkak bi mutur ditu. Alboko muturra zabaldu eta biribildu egiten da. Erdiko muturra alde medialerantz luzatzen da eta barrunbe zelomikora (enbrioi barruko zelomara) irekitzen da.',
        focus: ['hodixka-pronefrikoak', 'enbrioi-barruko-zeloma'],
        exam: 'Hodixka pronefrikoa: alboko muturra zabaldu eta biribildu; erdikoa enbrioi barruko zelomara irekita.',
        view: '3d',
      },
      {
        at: S3[3],
        notes: ['w15/1.1/p6/s1'],
        idea: 'Alboko zabalguneak batuta: luzetarako hodi pronefrikoa.',
        text: 'Hodixka pronefrikoen alde lateraleko zabalguneak euren artean batzen dira, zefalikotik kaudalera. Horrela luzetarako hodi bat eratzen da, maila desberdinetako nefrotomak alde lateraletik lotzen dituena: hodi pronefrikoa.',
        plain: {
          text: 'Hodixka pronefrikoen alde lateraleko zabalguneak euren artean batzen dira, zefalikotik kaudalera. Horrela luzetarako hodi bat eratzen da: hodi pronefrikoa.',
        },
        focus: ['hodi-pronefrikoa', 'hodixka-pronefrikoak'],
        exam: 'Hodi pronefrikoa: hodixken alboko zabalguneak batuta (luzetarakoa).',
        ask: {
          q: 'Nola sortzen da hodi pronefrikoa?',
          options: ['Hodixka pronefrikoen alboko zabalguneak elkarren artean batuta', 'Hodixken erdiko muturrak zelomarantz batuta', 'Aortaren adar batetik', 'Somitetatik zuzenean'],
          answer: 0,
          why: ['Hori da: zefalikotik kaudalera batzen dira.', 'Ez: erdiko muturrak zelomara irekitzen dira, ez dira batzen.', 'Ez: aortaren adarrak glomeruluak dira.', 'Ez: hodixketatik sortzen da.'],
        },
        view: '3d',
      },
    ],
    structures: ['hodi-neurala', 'somitak', 'aorta-dortsalak', 'bitarteko-mesodermoa', 'nefrotomak', 'hodixka-pronefrikoak', 'enbrioi-barruko-zeloma', 'hodi-pronefrikoa'],
    keyPoints: [
      'Bitarteko mesodermoko zelula metaketa → zelulak aldendu → xixkua.',
      'Xixkua luzatu → hodixka pronefrikoa: alboko muturra zabaldu eta biribildu; erdikoa enbrioi barruko zelomara irekita.',
      'Alboko zabalguneak elkartuz (zefalikotik kaudalera) → luzetarako hodi pronefrikoa.',
    ],
  },

  // ———————————————————————————— 1.1 Glomeruluak eta korpuskulua ————————————————————————————
  {
    id: 'glomeruluak',
    day: '4. astea',
    dayRange: [22, 28],
    title: 'Glomeruluak eta korpuskulua',
    subtitle: 'Aorta dortsalaren adarrak: kanpoko eta barneko glomeruluak; txanoa, fusiorik gabe',
    intro: 'Aorta dortsaletik adarrak ateratzen dira nefrotometarantz, eta muturretan kapilar «ovilloak» eratzen dira: glomeruluak. Bi mota daude: kanpokoak, zelomara, eta barnekoak, hodixkarantz. Hodixkak barneko glomerulua txano batekin estaltzen du: korpuskulua.',
    duration: 42,
    source: src15('1.1. Pronefrosa'),
    views: blockView(Glom15),
    beats: [
      {
        at: S4[0],
        notes: ['w15/1.1/p7/s1-s2'],
        recall: ['aorta-dortsalak'],
        idea: 'Aorta dortsalaren adarren muturrean, kapilar «ovilloak»: glomeruluak.',
        text: 'Horrekin batera, aorta dortsaletik adar batzuk ateratzen dira nefrotometarantz. Adar horien urrutiko muturretan hari edo «ovillo» formako egiturak eratzen dira, arteriolaz (kapilarrez) osatuak: glomeruluak.',
        plain: {
          idea: 'Aorta dortsalaren adarren muturrean, kapilarrez osatutako egiturak: glomeruluak.',
          text: 'Horrekin batera, aorta dortsaletik adar batzuk ateratzen dira nefrotometarantz. Adar horien urrutiko muturretan hari formako egiturak eratzen dira, arteriolaz (kapilarrez) osatuak: glomeruluak.',
          exam: 'Glomeruluak: aorta dortsalaren adarren muturretan, arteriolaz (kapilarrez) osatuak.',
        },
        focus: ['aorta-dortsalak', 'glomeruluak'],
        exam: 'Glomeruluak: aorta dortsalaren adarren muturretan, arteriolaz (kapilarrez) osatutako «ovilloak».',
        view: '3d',
      },
      {
        at: S4[1],
        notes: ['w15/1.1/p7/s3', 'w15/1.1/p8/s1', 'w15/1.1/p9/s1'],
        idea: 'Bi glomerulu mota, biak aortatik: kanpokoak (zelomara) eta barnekoak (hodixkarantz).',
        text: 'Liburuan glomerulu bakarra irudikatzen da, baina bi mota garatzen dira, biak aortatik. Kanpoko glomeruluak enbrioi barruko zelomara zuzenean zabaltzen dira. Barneko glomeruluak nefrotometarantz edo hodixka pronefrikoetarantz luzatzen dira.',
        // "nefrotometarantz" is grey in the notes (w15): not taught this year.
        plain: {
          text: 'Liburuan glomerulu bakarra irudikatzen da, baina bi mota garatzen dira, biak aortatik. Kanpoko glomeruluak enbrioi barruko zelomara zuzenean zabaltzen dira. Barneko glomeruluak hodixka pronefrikoetarantz luzatzen dira.',
        },
        focus: ['kanpoko-glomeruluak', 'barneko-glomeruluak'],
        exam: 'Kanpoko glomeruluak → zelomara; barneko glomeruluak → hodixka pronefrikoetara. Biak aortatik.',
        view: '3d',
      },
      {
        at: S4[2],
        notes: ['w15/1.1/p9/s2-s3'],
        idea: 'Hodixka eta barneko glomerulua elkarrengana: txano formako egitura, fusiorik gabe.',
        text: 'Hodixka barneko glomerulurantz doa, eta glomerulua hodixkarantz. Azkenean biak batu egiten dira: hodixkak txano formako egitura osatzen du glomeruluaren gainean.',
        focus: ['kapsula-glomerularra', 'barneko-glomeruluak'],
        caution: 'Apunteen «kontuz!»: «batu» esan arren, hodixka eta glomerulua ez dira fusionatzen ez lotzen; kontaktuan jartzen dira (txanoa gainean).',
        view: '3d',
      },
      {
        at: S4[3],
        notes: ['w15/1.1/p9/s4-s5'],
        idea: 'Glomerulua + txanoa = korpuskulua: hasierako iraitz unitatea, ia ez funtzionala.',
        text: 'Egitura horri korpuskulua deritzo: glomerulua eta haren gaineko txanoa. Hasierako iraitz unitateak dira, ia funtzionalak ez direnak, eta hasierako gernu sistemaren osagaiak.',
        focus: ['korpuskulua'],
        exam: 'Korpuskulua = glomerulua + hodixkaren txanoa: hasierako iraitz unitatea (ia ez funtzionala).',
        ask: {
          q: 'Zer gertatzen da hodixkaren eta barneko glomeruluaren artean?',
          options: ['Kontaktuan jartzen dira: txanoa glomeruluaren gainean, fusiorik gabe', 'Fusionatu egiten dira hodi bakarra osatzeko', 'Glomerulua hodixkaren barnera sartzen da eta desagertzen da', 'Ez dira inoiz elkartzen'],
          answer: 0,
          why: ['Hori da: korpuskulua horrela osatzen da.', 'Ez: apunteek nabarmentzen dute ez direla fusionatzen.', 'Ez: glomerulua txanoaren azpian geratzen da.', 'Ez: elkarrengana doaz eta kontaktuan jartzen dira.'],
        },
        view: '3d',
      },
    ],
    structures: ['aorta-dortsalak', 'glomeruluak', 'kanpoko-glomeruluak', 'barneko-glomeruluak', 'enbrioi-barruko-zeloma', 'hodixka-pronefrikoak', 'kapsula-glomerularra', 'korpuskulua'],
    keyPoints: [
      'Aorta dortsalaren adarren muturretan kapilar «ovilloak»: glomeruluak.',
      'Bi mota, biak aortatik: kanpokoak (zelomara) eta barnekoak (hodixkarantz).',
      'Hodixkak txano formako egitura osatzen du glomeruluaren gainean: ez dira fusionatzen.',
      'Glomerulua + txanoa = korpuskulua: hasierako iraitz unitatea, ia ez funtzionala.',
    ],
  },

  // ———————————————————————————— 1.2 Mesonefrosa ————————————————————————————
  {
    id: 'mesonefrosa',
    day: '4. astea',
    dayRange: [24, 30],
    title: 'Mesonefrosa eta gandor urogenitala',
    subtitle: 'Kordoi nefrogenoak, hodi mesonefrikoa eta gandor bakarretik bi: gernu gandorra eta gonada gandorra',
    intro: 'Mesonefrosa pronefrosa baino kaudalerago eta garatuago dago. Atzeko paretan bi gandor trinko eratzen dira, toraxetik sakrora (kordoi nefrogenoak), bakoitza bere hodi mesonefrikoarekin. Gernu osagaia eta osagai genitala agertzean gandor urogenitalak dira, eta bitan banatzen dira. Gandorrean bi hodi daude: hodi mesonefrikoa eta hodi paramesonefrikoa.',
    duration: 46,
    source: src15('1.2. Mesonefrosa'),
    views: wallView(Meso15),
    beats: [
      {
        at: S5[0],
        notes: ['w15/1.2/p3/s1-s3'],
        recall: ['pronefrosa'],
        idea: 'Mesonefrosa: kaudalerago eta garatuago; pronefrosa endekatzen den bitartean hasten da.',
        text: 'Mesonefrosa pronefrosa baino alde kaudalerago dago, eta garatuago (fisiologikoki aktiboagoa). 4. astean sortzen da, pronefrosa endekatzen den bitartean, eta 4. astearen amaierarako ia endekatzen da (ez guztiz), pronefrosaren antzera: ez da funtzionala.',
        plain: {
          text: 'Mesonefrosa pronefrosa baino alde kaudalerago dago, eta garatuago (fisiologikoki aktiboagoa). 4. astean sortzen da, pronefrosa endekatzen den bitartean, eta 4. astearen amaierarako ia endekatzen da, pronefrosaren antzera: ez da funtzionala.',
          exam: 'Mesonefrosa: 4. astean sortu, 4. astearen amaierarako ia endekatu; ez funtzionala.',
        },
        focus: ['mesonefrosa', 'pronefrosa'],
        exam: 'Mesonefrosa: 4. astean sortu, 4. astearen amaierarako ia endekatu (ez guztiz); ez funtzionala.',
        view: '3d',
      },
      {
        at: S5[1],
        notes: ['w15/1.2/p4/s1-s2'],
        recall: ['kordoi-nefrogenoa'],
        idea: 'Bi gandor trinko (kordoi nefrogenoak), toraxetik sakrora, bakoitza bere hodi mesonefrikoarekin.',
        text: 'Kamera biratzen da gandorrak ikusteko. Mesonefrosa atzeko pareta abdominalean dago, alde torazikotik sakrora, goitik behera eratzen diren bi gandor trinkotan (eskuinean eta ezkerrean): kordoi nefrogenoak. Bakoitzaren barruan luzetarako hodi bat dago: hodi mesonefrikoa, hodi biltzailea.',
        focus: ['kordoi-nefrogenoa', 'hodi-mesonefrikoa'],
        exam: 'Kordoi nefrogenoak: bi gandor trinko, toraxetik sakrora; barruan hodi mesonefrikoa.',
        view: '3d',
      },
      {
        at: S5[2],
        notes: ['w15/1.2/p5/s1-s2', 'w15/1.2/p6/s3'],
        idea: 'Barruan gernu osagaia eta osagai genitala: gandor urogenitala.',
        key: 'Izenak edukia esaten du: bi sistemen osagaiak daramatzalako, «urogenitala».',
        text: 'Gero kordoi nefrogenoak eraldatu eta garatu egiten dira, eta barruan bi egitura mota agertzen dira: gernu osagaia eta osagai genitala. Bi sistemen egiturak daramatzatenez, gandor urogenitala deitzen zaie.',
        plain: {
          text: 'Gero barruan bi egitura mota agertzen dira: gernu osagaia eta osagai genitala. Bi sistemen egiturak daramatzatenez, gandor urogenitala deitzen zaie.',
        },
        focus: ['gandor-urogenitala', 'hodixka-mesonefrikoak'],
        view: '3d',
      },
      {
        at: S5[3],
        notes: ['w15/1.2/p6/s1-s2', 'w15/1.2/p6/s4', 'w15/1.2/p7/s1', 'w15/1.2/p8/s1'],
        idea: 'Gandor urogenitala bitan: alboan gernu gandorra, erdialdean gonada gandorra.',
        text: 'Hasieran gandor bakarra zena bitan banatzen da. Alboko aldean gernu sistemaren osagaiak geratzen dira: gernu gandorra (hor eratzen da mesonefrosa). Erdialdean sistema genitalaren osagaiak: gonada gandorra (16. gaian ikusiko dugu).',
        focus: ['gernu-gandorra', 'gonada-gandorra'],
        exam: 'Gandor urogenitala → gernu gandorra (alboan) + gonada gandorra (erdialdean).',
        ask: {
          q: 'Gandor urogenitala bitan banatzean, non geratzen da gonada gandorra?',
          options: ['Erdialdean (medialki)', 'Alboan (lateralki)', 'Gandorraren gainean, kranealki', 'Kloakaren ondoan'],
          answer: 0,
          why: ['Hori da: erdialdeko atala osagai genitalena da.', 'Ez: alboan gernu gandorra dago.', 'Ez: bi gandorrak elkarren ondoan daude, luzetara.', 'Ez: mesonefrosaren mailan dago.'],
        },
        view: '3d',
      },
      {
        at: S5[4],
        notes: ['w15/1.2/p13/s1', 'w15/1.2/p14/s1', 'w15/1.2/p15/s1'],
        idea: 'Gandor urogenitalean, goitik behera, bi hodi: hodi mesonefrikoa eta hodi paramesonefrikoa.',
        text: 'Gandor urogenitalean, hasieratik, goitik behera bi hodi daude: hodi mesonefrikoa (more iluna), eta haren ondoan hodi paramesonefrikoa, sistema genitalarena. Hodi paramesonefrikoaren patua 16. gaian ikusiko dugu.',
        focus: ['hodi-mesonefrikoa', 'hodi-paramesonefrikoa'],
        exam: 'Gandor urogenitalean bi hodi, goitik behera: hodi mesonefrikoa eta hodi paramesonefrikoa.',
        view: '3d',
      },
    ],
    structures: ['mesonefrosa', 'pronefrosa', 'kordoi-nefrogenoa', 'hodi-mesonefrikoa', 'gandor-urogenitala', 'hodixka-mesonefrikoak', 'gernu-gandorra', 'gonada-gandorra', 'hodi-paramesonefrikoa'],
    keyPoints: [
      'Mesonefrosa: pronefrosa baino kaudalerago eta garatuago; 4. astean sortu, amaierarako ia endekatu; ez funtzionala.',
      'Bi gandor trinko, toraxetik sakrora: kordoi nefrogenoak; barruan hodi mesonefrikoa.',
      'Gernu osagaia + osagai genitala → gandor urogenitala.',
      'Gandor urogenitala bitan: gernu gandorra (alboan) eta gonada gandorra (erdialdean).',
      'Gandor urogenitalean bi hodi: hodi mesonefrikoa eta hodi paramesonefrikoa.',
    ],
  },

  // ———————————————————————————— 1.2 Hodixka mesonefrikoak ————————————————————————————
  {
    id: 'mesonefros-hodixkak',
    day: '4. astea',
    dayRange: [24, 30],
    title: 'Hodixka mesonefrikoak',
    subtitle: 'Xixkutik hodixkara: alboa hodi mesonefrikoan, erdikoa Bowman kapsula; bihurriak',
    intro: 'Torax mailako mozketan ikusten dugu unitate mesonefriko bat: gernu gandorrean zelula metaketa bat hustu eta xixku bihurtzen da, luzatu eta hodixka mesonefrikoa ematen du. Alboko muturra hodi mesonefrikoan irekitzen da; erdikoak glomerulua inguratzen du (Bowman kapsula). Hodixka bihurritu egiten da.',
    duration: 52,
    source: src15('1.2. Mesonefrosa'),
    views: blockView(MesoUnit15),
    beats: [
      {
        at: S6[0],
        notes: ['w15/1.2/p9/s1', 'w15/1.2/p10/s1', 'w15/1.2/p11/s1'],
        recall: ['gernu-gandorra', 'gonada-gandorra'],
        idea: 'Gandorraren gernu osagaian zelula metaketa bat → xixku mesonefrikoa.',
        text: 'Mozketa torax mailan dago orain: alde bietan gandor urogenitala zelomara irtenda, eta haren erdialdean gonada gandorra. Gandorraren gernu osagaian zelulak bereizi eta metatzen dira; metaketa hustu (bakuolizatu) egiten da eta xixku mesonefrikoa sortzen da.',
        focus: ['mesonefrosa', 'xixku-mesonefrikoa'],
        view: '3d',
      },
      {
        at: S6[1],
        notes: ['w15/1.2/p12/s1', 'w15/1.2/p20/s2-s3'],
        idea: 'Xixkua luzatu → hodixka mesonefrikoa; luzetarako hodia: hodi mesonefrikoa (more iluna).',
        text: 'Xixkua alborantz eta alde medialerantz luzatzen da, «S» forma hartuz, eta hodixka mesonefrikoa bihurtzen da. Gandorraren alboan luzetarako hodi mesonefrikoa dago (more iluna); hodixka mesonefrikoak hari lotuta daude.',
        focus: ['hodixka-mesonefrikoak', 'hodi-mesonefrikoa'],
        view: '3d',
      },
      {
        at: S6[2],
        notes: ['w15/1.2/p17/s1-s4', 'w15/1.2/p20/s1', 'w15/1.2/p20/s4'],
        idea: 'Alboko muturra hodi mesonefrikoan irekita; erdikoak glomerulua inguratzen du: Bowman kapsula.',
        key: 'Pronefrosean hodixka zelomara irekitzen zen; mesonefrosan hodi mesonefrikoan: biltzeko bide bat dago.',
        text: 'Hodixka mesonefrikoek bi mutur dituzte. Alboko muturra hodi mesonefrikoan irekitzen da. Erdikoa glomerulurantz luzatzen da (aorta dortsalaren adartxoak, ovillo formakoak) eta, kontaktuan jartzean, glomerulua inguratzen duen txano formako egitura eratzen du: Bowman kapsula. Ez dira fusionatzen.',
        plain: {
          text: 'Hodixka mesonefrikoek bi mutur dituzte. Alboko muturra hodi mesonefrikoan irekitzen da. Erdikoa glomerulurantz luzatzen da (aorta dortsalaren adartxoak) eta, kontaktuan jartzean, glomerulua inguratzen duen txano formako egitura eratzen du: Bowman kapsula.',
          exam: 'Hodixka mesonefrikoa: alboa → hodi mesonefrikoan irekita; erdikoa → glomerulua inguratu (Bowman kapsula).',
        },
        focus: ['hodixka-mesonefrikoak', 'kapsula-glomerularra', 'glomeruluak'],
        exam: 'Hodixka mesonefrikoa: alboa → hodi mesonefrikoan irekita; erdikoa → glomerulua inguratu (Bowman kapsula), fusiorik gabe.',
        view: '3d',
      },
      {
        at: S6[3],
        notes: ['w15/1.2/p17/s5', 'w15/1.2/p20/s5-s7'],
        idea: 'Tokia mugatua: hodixka mesonefrikoa bihurritu egiten da (pronefrikoa zuzena zen).',
        text: 'Tokia mugatua denez, hodixka mesonefrikoa bihurritu (tolestu) egiten da luzatzen ari den bitartean: ez da zuzena, hodixka pronefrikoak ziren bezala. Glomerulu eta kapsulen multzoari mesonefrosaren korpuskulua deritzo.',
        // The tubule bending as it lengthens (and the pronephric ones straight) is grey in the notes: not taught this year.
        plain: {
          idea: 'Glomerulua + kapsula = mesonefrosaren korpuskulua.',
          text: 'Glomerulu eta kapsulen multzoari mesonefrosaren korpuskulua deritzo.',
          exam: 'Glomerulua + kapsula = korpuskulua.',
          ask: null,
        },
        focus: ['hodixka-mesonefrikoak', 'korpuskulua'],
        exam: 'Hodixka pronefrikoak zuzenak; mesonefrikoak bihurriak. Glomerulua + kapsula = korpuskulua.',
        ask: {
          q: 'Zergatik da bihurria hodixka mesonefrikoa?',
          options: ['Tokia mugatua delako luzatzen den bitartean', 'Glomeruluarekin fusionatzen delako', 'Zelomara irekitzen delako', 'Endekatzen ari delako'],
          answer: 0,
          why: ['Hori da: apunteek hori diote.', 'Ez: ez dira fusionatzen.', 'Ez: hori pronefrosean; hemen hodi mesonefrikoan irekitzen da.', 'Ez: tolestura luzatzean sortzen da.'],
        },
        view: '3d',
      },
      {
        at: S6[4],
        notes: ['w15/1.2/p18/s1-s3', 'w15/1.2/p19/s1-s3', 'w15/1.2/p21/s1', 'w15/1.2/p22/s1-s4'],
        idea: 'Mesonefrosa ez da funtzionala: gernua behin betiko sisteman eratzen da.',
        text: 'Mesonefrosa ere primitiboa da: ez pronefrosean ez mesonefrosan ez da gernurik eratzen; gernua behin betiko sisteman eratzen da. Haren atal funtzionala glomeruluek eta kapsulek osatzen dute: odola aortatik arteriola aferenteen bidez iristen da glomerulura eta arteriola eferenteen bidez itzultzen da. Pronefrosarekiko desberdintasun nagusia: mesonefrosean hodia gandorrean eratuta dago; pronefrosean hodi pronefrikoa hodixken atzean.',
        plain: {
          text: 'Mesonefrosa ere primitiboa da: ez pronefrosean ez mesonefrosan ez da gernurik eratzen; gernua behin betiko sisteman eratzen da.',
          caution: null,
        },
        focus: ['arteriola-aferentea', 'arteriola-eferentea', 'korpuskulua'],
        exam: 'Ez pronefrosak ez mesonefrosak ez dute gernurik egiten: gernua behin betiko sisteman (metanefrosan).',
        caution: 'Apunteetako paragrafo batek («Berdina da baina modu desberdinean azalduta») kontrakoa dio: korpuskuluetan iraizpena dagoela eta mesonefrosa funtzionala dela. Atal bereko gainerako esaldiek (eta sarrerak) ez funtzionala diote: pronefrosa baino funtzionalagoa, baina ez guztiz.',
        view: '3d',
      },
    ],
    structures: ['mesonefrosa', 'gonada-gandorra', 'gernu-gandorra', 'xixku-mesonefrikoa', 'hodixka-mesonefrikoak', 'hodi-mesonefrikoa', 'kapsula-glomerularra', 'glomeruluak', 'korpuskulua', 'arteriola-aferentea', 'arteriola-eferentea', 'atzeko-bena-kardinalak'],
    keyPoints: [
      'Gernu osagaian zelula metaketa → hustu → xixku mesonefrikoa → luzatu → hodixka mesonefrikoa.',
      'Alboko muturra hodi mesonefrikoan irekita; erdikoak glomerulua inguratzen du: Bowman kapsula (kontaktuan, ez fusionatuta).',
      'Hodixka bihurritu egiten da (tokia mugatua); pronefrikoak zuzenak ziren.',
      'Glomeruluak + kapsulak = korpuskuluak. Mesonefrosa ez da funtzionala: gernua behin betiko sisteman.',
    ],
    cautions: ['Funtzionala ala ez? Apunteek «ez» diote; «aurten esan gabeko» bi paragrafok «bai».'],
  },

  // ———————————————————————————— 1.3 Metanefrosa ————————————————————————————
  {
    id: 'metanefrosa',
    day: '28.–29. egunak',
    dayRange: [28, 35],
    title: 'Metanefrosa: ureter kimua eta blastema',
    subtitle: 'Bi sistema, bi jatorri: biltzailea ureter kimutik, iraizlea blastema metanefrikotik',
    intro: 'Metanefrosa hiruretan garatuena eta konplexuena da: behin betiko giltzurruna. Alde sakroan hasten da 28–29. egunean. Hodi mesonefrikoaren muturrean ureter kimua sortzen da, eta haren inguruan blastema metanefrikoa: lehenak sistema biltzailea ematen du, bigarrenak sistema iraizlea.',
    duration: 46,
    source: src15('1.3. Metanefrosa (behin betiko giltzurruna)'),
    views: wallView(Meta15),
    beats: [
      {
        at: S7[0],
        notes: ['w15/1.3/p3/s1-s6'],
        recall: ['mesonefrosa', 'hodi-mesonefrikoa', 'kloaka'],
        idea: 'Metanefrosa: atzeko paretan, alde sakroan, 28–29. egunean; behin betiko giltzurruna, guztiz funtzionala.',
        text: 'Metanefrosa hiru azpisistemetan garatuena eta konplexuena da. Enbrioiaren atzeko paretan eratzen da, alde oso kaudalean: alde sakroan hasten da 4. astearen amaieran edo 5.aren hasieran (28–29. egunean), mesonefrosa endekatzen ari den bitartean. Behin betiko giltzurruna sortzen du: odola filtratu eta gernua egiten du, guztiz funtzionala.',
        // "the most functional and developed of the three" is grey in the notes: not taught this year.
        plain: {
          text: 'Metanefrosa enbrioiaren atzeko paretan eratzen da, alde oso kaudalean: alde sakroan hasten da 4. astearen amaieran edo 5.aren hasieran (28–29. egunean), mesonefrosa endekatzen ari den bitartean. Behin betiko giltzurruna sortzen du: odola filtratu eta gernua egiten du, guztiz funtzionala.',
        },
        focus: ['mesonefrosa', 'hodi-mesonefrikoa', 'kloaka'],
        exam: 'Metanefrosa: alde sakroan, 28–29. egunean; behin betiko giltzurruna, guztiz funtzionala.',
        view: '3d',
      },
      {
        at: S7[1],
        notes: ['w15/1.3/p7/s1-s3', 'w15/1.3/p8/s1'],
        idea: 'Hodi mesonefrikoaren mutur kaudalean ureter kimua; atzeko hormako mesenkimara luzatzen da.',
        key: 'Ureter kimua hodi mesonefrikoaren adar bat da: horregatik da gerora haren eratorriak gernu maskuriaren atzeko hormarekin lotuta.',
        text: 'Hodi mesonefrikoaren alde kaudalean (hasieran kloakan amaitzen da; kloaka gero gernu sistema bihurtzen da) kimu txiki bat ateratzen zaio: ureter kimua. Kimua inguruko mesenkimara luzatzen da, eskuin eta ezkerrera, enbrioiaren atzeko horman sartuz.',
        plain: {
          idea: 'Sistema biltzailea ureter kimutik sortzen da.',
          text: 'Sistema biltzailea, hodiz osatutako sistema, ureter kimutik sortzen da.',
          key: null,
          exam: 'Sistema biltzailea: ureter kimutik.',
        },
        focus: ['ureter-kimua', 'hodi-mesonefrikoa'],
        exam: 'Ureter kimua: hodi mesonefrikoaren mutur kaudaletik (kloakatik hurbil).',
        view: '3d',
      },
      {
        at: S7[2],
        notes: ['w15/1.3/p7/s4'],
        idea: 'Maila berean, mesenkimako zelulak multzokatuta: blastema metanefrikoa.',
        text: 'Aldi berean, mesenkima horretan, ureter kimuaren maila berean, zelula batzuk desberdindu eta multzokatu egiten dira: blastema metanefrikoa, metaketa trinkoa.',
        focus: ['blastema-metanefrikoa', 'ureter-kimua'],
        view: '3d',
      },
      {
        at: S7[3],
        notes: ['w15/1.3/p3/s7', 'w15/1.3/p4/s1-s3', 'w15/1.3/p5/s1', 'w15/1.3/p6/s1'],
        idea: 'Bi sistema: biltzailea (ureter kimutik) eta iraizlea (blastema metanefrikotik); jatorri desberdinak, biak bitarteko mesodermotik.',
        key: 'Giltzurruna bi zatitan pentsatu: hodiak (biltzeko) eta nefronak (filtratzeko), bakoitza bere jatorritik.',
        text: 'Behin betiko giltzurrunak bi sistema ditu. Sistema biltzailea ureter kimutik dator: hodiz osatua, gernua giltzurrunetik atera eta gernu maskurira eramateko. Sistema iraizlea blastema metanefrikotik: unitate funtzionalak, odola filtratu eta gernua ekoizten dutenak. Jatorria desberdina da, nahiz eta biak bitarteko mesodermotik etorri.',
        focus: ['ureter-kimua', 'blastema-metanefrikoa'],
        exam: 'Sistema biltzailea ← ureter kimua; sistema iraizlea ← blastema metanefrikoa. Biak bitarteko mesodermotik, jatorri desberdinekoak.',
        ask: {
          q: 'Nondik dator giltzurrunaren sistema biltzailea?',
          options: ['Ureter kimutik (hodi mesonefrikoaren adarra)', 'Blastema metanefrikotik', 'Kloakatik (endodermoa)', 'Pronefrosatik'],
          answer: 0,
          why: [
            'Hodi mesonefrikotik ureter kimua ateratzen da. Kimua adarkatzean hodi biltzaileak sortzen dira.',
            'Blastema metanefrikotik nefronak sortzen dira, sistema iraizlearen unitateak.',
            'Sistema biltzailearen kimua bitarteko mesodermotik dator. Kloakak jatorri endodermikoa du.',
            'Pronefrosa endekatu egiten da. Behin betiko hodi biltzaileak metanefrosan eratzen dira.',
          ],
        },
        view: '3d',
      },
    ],
    structures: ['mesonefrosa', 'hodi-mesonefrikoa', 'kloaka', 'ureter-kimua', 'blastema-metanefrikoa', 'metanefrosa'],
    keyPoints: [
      'Metanefrosa: garatuena; alde sakroan, 28–29. egunean, mesonefrosa endekatzen den bitartean → behin betiko giltzurruna.',
      'Ureter kimua: hodi mesonefrikoaren mutur kaudaletik, atzeko hormako mesenkimara.',
      'Blastema metanefrikoa: maila bereko mesenkimako zelula metaketa trinkoa.',
      'Sistema biltzailea ← ureter kimua; sistema iraizlea ← blastema. Biak bitarteko mesodermotik.',
    ],
  },
];

const stagesC: StageDef[] = [
  // ———————————————————————————— 2. Giltzurrunak: igoera ————————————————————————————
  {
    id: 'giltzurrun-igoera',
    day: '5.–9. asteak',
    dayRange: [35, 245],
    title: 'Giltzurrunen igoera',
    subtitle: 'Sakrotik lunbarrera, abdomena luzatzean; gonadak, aldiz, behera',
    intro: 'Giltzurrunak alde sakroan eratzen dira, kloakatik gertu, baina helduetan alde lunbarrean daude: abdomena luzatzean gorantz mugitzen dira. Bidean mesonefrosa endekatzen da, ureterrak luzatu egiten dira eta gonadak, mesonefrosaren parean eratuak, behera doaz.',
    duration: 48,
    source: src15('2. Giltzurrunak'),
    views: wallView(Ascent15),
    beats: [
      {
        at: S10[0],
        notes: ['w15/2/p3/s1-s4', 'w15/2/p5/s1'],
        recall: ['giltzurruna', 'ureter-kimua'],
        idea: 'Giltzurruna: piramideetan hodi biltzaileak eta nefronak; kalizak eta pelbisa enbutuak; ureterra gernu maskurira.',
        text: 'Hau da metanefrosatik sortutako giltzurruna, oraindik pelbisean. Haren egitura piramideetan antolatzen da: hodi biltzaileak eta nefronak. Kalizak enbutuak dira, eta pelbisa enbuturik nagusia; ureterrak gernua gernu maskurira darama.',
        plain: {
          text: 'Hau da metanefrosatik sortutako giltzurruna. Haren egitura piramideetan antolatzen da: hodi biltzaileak eta nefronak. Kalizak enbutuak dira, eta pelbisa enbuturik nagusia; ureterrak gernua gernu maskurira darama.',
        },
        focus: ['giltzurruna', 'ureterra'],
        view: '3d',
      },
      {
        at: S10[1],
        notes: ['w15/2/p3/s6-s7'],
        idea: 'Gernua 12. astean hasten da; nefrogenesia 35. astean amaitzen da.',
        text: 'Gernuaren ekoizpena 12. astean hasten da, eta nefrogenesia (nefronen eraketa) 35. astean amaitzen da.',
        plain: {
          idea: 'Gernuaren ekoizpena 12. astean hasten da.',
          text: 'Gernuaren ekoizpena 12. astean hasten da.',
          exam: 'Gernua: 12. astetik (1.3 atalean, 14. astea).',
        },
        caution: 'Apunteek bi aste ematen dituzte: 2. atalak gernuaren ekoizpena 12. astean hasten dela dio; 1.3 atalak, nefronak 14. astean gutxi gorabehera hasten direla gernua eratzen (eta haren denbora-lerroak, 3. hilabetean).',
        focus: ['giltzurruna', 'gernu-maskuria'],
        exam: 'Gernua: 12. astetik (1.3 atalean, 14. astea). Nefrogenesia: 35. astean amaitzen da.',
        view: '3d',
      },
      {
        at: S10[2],
        notes: ['w15/2/p4/s1-s4'],
        recall: ['arteria-iliako-primitiboak'],
        idea: 'Giltzurrunak sakrotik lunbarrera igotzen dira abdomena luzatzean; mesonefrosa txikiagotu eta endekatzen da.',
        key: 'Igoera pasiboa da: giltzurrunak ez dira mugitzen, haien azpiko gorputza luzatzen da (2.3 atalean berriro).',
        text: 'Giltzurrunak alde sakroan eratzen dira, kloakatik gertu, baina helduetan alde lunbarrean daude. Abdomena luzatzean gorantz mugitzen dira: arteria iliako primitiboen bifurkazioaren azpitik gainera. Bidean giltzurrun arteria berriak hartzen dituzte. Giltzurrunak gorantz doazen heinean, mesonefrosa gero eta txikiagoa da, endekatzen ari delako.',
        focus: ['giltzurruna', 'mesonefrosa'],
        exam: 'Giltzurrunak: sakroan eratu → lunbarrera igo (abdomena luzatzean). Mesonefrosa endekatzen da.',
        view: '3d',
      },
      {
        at: S10[3],
        notes: ['w15/2/p4/s5-s8', 'w15/2/p5/s1'],
        idea: 'Gonadak mesonefrosaren parean eratu eta behera; ureterrak luzatu; hodi mesonefrikoa txikiagotu → trigonoa.',
        text: 'Mesonefrosaren parean gonadak eratzen dira, eta hauek behera doaz. Giltzurrunak gorantz joatean, ureterrak gero eta luzeagoak dira; gonadak beherantz joatean, hodi mesonefrikoa gero eta txikiagoa (endekatzen ari da). Horren ondorioz gernu maskurian egitura berezi bat sortzen da (trigonoa, 2.3 atalean). Barrunbe abdominala luzatzen den heinean mugitzen dira errai hauek.',
        focus: ['gonadak', 'ureterra', 'hodi-mesonefrikoa'],
        exam: 'Giltzurrunak gora (ureterrak luzatu), gonadak behera (hodi mesonefrikoa txikiagotu).',
        ask: {
          q: 'Giltzurrunak gora eta gonadak behera: zer gertatzen da ureterrekin?',
          options: ['Luzatu egiten dira', 'Laburtu egiten dira', 'Desagertu egiten dira', 'Gonadetara lotzen dira'],
          answer: 0,
          why: ['Hori da: giltzurruna gero eta urrunago dago gernu maskuritik.', 'Ez: laburtzen dena hodi mesonefrikoa da.', 'Ez: helduetan ere badira.', 'Ez: ureterra giltzurrunetik gernu maskurira doa.'],
        },
        view: '3d',
      },
    ],
    structures: ['giltzurruna', 'ureterra', 'gernu-maskuria', 'arteria-iliako-primitiboak', 'giltzurrun-arteriak', 'mesonefrosa', 'gonadak', 'hodi-mesonefrikoa'],
    keyPoints: [
      'Giltzurruna: piramideak (hodi biltzaileak + nefronak), kalizak eta pelbisa (enbutuak), ureterra.',
      'Gernua 12. astetik (1.3 atalean, 14. astea); nefrogenesia 35. astean amaitzen da.',
      'Giltzurrunak sakroan eratu eta lunbarrera igotzen dira abdomena luzatzean; mesonefrosa endekatzen da.',
      'Gonadak mesonefrosaren parean eratu eta behera doaz; ureterrak luzatu, hodi mesonefrikoa txikiagotu.',
    ],
  },
];

/**
 * The play order: one story down the body, each stage reached from the one before by one camera move
 * (components/scenes/week15/sites.ts). The QA sheets (scripts/quality) read this list.
 */
const ORDER = ['sarrera', 'pronefrosa', 'nefrotomak', 'glomeruluak', 'mesonefrosa', 'mesonefros-hodixkak', 'metanefrosa', 'sistema-biltzailea', 'nefrona', 'giltzurrun-igoera', 'giltzurrun-gaineko-guruinak', 'sinu-urogenitala', 'gernu-maskuria', 'uretra', 'zakil-uretra'];
const inOrder = (list: StageDef[]) => [...list].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

export const week15: WeekDef = {
  week: 15,
  slug: 'sistema-urogenitala',
  title: 'Sistema urogenitala',
  subtitle: 'Gernu sistema: pronefrosa, mesonefrosa eta metanefrosa; giltzurrunak, giltzurrun gaineko guruinak, sinu urogenitala, gernu maskuria eta uretra',
  dayRange: [22, 266],
  stages: inOrder([...stagesA, ...stagesC, ...stages15b]),
  structures: structures15,
  quiz: quiz15,
  source: { file: FILE, section: '15. gaia' },
};

void AdrenalWall15;
