import type { Deck } from './types';

/**
 * Topic 15 (urogenital system: urinary system and adrenal glands) as study slides.
 * Source: content/notes-text/w15.ts. Every citable sentence cited; zero invented numbers.
 * All 20 figures from public/apunteak/15/ are used beside their matching slides.
 */
export const DECK_15: Deck = {
  week: 15,
  title: 'Sistema urogenitala: gernu sistema',
  sections: [
    { number: '1', title: 'Gernu sistema' },
    { number: '1.1', title: 'Pronefrosa' },
    { number: '1.2', title: 'Mesonefrosa' },
    { number: '1.3', title: 'Metanefrosa (behin betiko giltzurruna)' },
    { number: '2', title: 'Giltzurrunak' },
    { number: '2.1', title: 'Giltzurrun gaineko guruinak' },
    { number: '2.2', title: 'Sinu urogenitala' },
    { number: '2.3', title: 'Gernu maskuria' },
    { number: '2.4', title: 'Uretra' },
  ],
  items: [
    // ——————————————————————————————— 1 · sarrera ———————————————————————————————
    {
      kind: 'slide',
      id: 'sarrera',
      section: '1',
      title: 'Gernu sistema: hiru azpisistema',
      stage: 'sarrera',
      lead: 'Gernu sistema [[k:bitarteko mesodermotik]] sortzen da [[n:4. astean]]. Atzeko paretan hiru azpisistema garatzen dira kronologikoki: [[pro:pronefrosa]], [[meso:mesonefrosa]] (ez funtzionalak) eta [[blast:metanefrosa]] (funtzionala den bakarra).',
      steps: [
        {
          head: 'Bitarteko mesodermotik (4. astea)',
          text: 'Gernu sistemak gernua ekoitzi, gorde eta kanporatzen du. [[k:Bitarteko mesodermoaren]] eratorria da (egitura mesodermikoa), eta [[n:4. astean]] sortzen da gutxi gorabehera.',
          beat: 0,
          notes: ['w15/1/p3/s1-s3'],
        },
        {
          head: 'Hiru azpisistema atzeko paretan',
          text: 'Atzeko paretan [[n:hiru]] azpisistema (hirurak bitarteko mesodermotik): [[pro:pronefrosa]] (alde zefalikoan, lepo mailan, ez funtzionala), [[meso:mesonefrosa]] (torazikotik lunbarrera) eta [[blast:metanefrosa]] (behin betiko giltzurruna, [[n:5. astean]], [[n:bi]] jatorri ditu).',
          beat: 1,
          notes: ['w15/1/p3/s4-s5', 'w15/1/p4/s1', 'w15/1/p5/s1', 'w15/1/p6/s1-s2'],
        },
        {
          head: 'Prozesu jarraia kranealetik kaudalera',
          text: 'Egitura hauek alde [[k:kranealetik kaudalera]] modu kronologikoan garatu eta endekatzen dira: bata garatzen den heinean, aurretik sortutakoa endekatzen doa.',
          beat: 2,
          notes: ['w15/1/p7/s1-s2'],
        },
        {
          head: 'Metanefrosa: funtzionala den bakarra',
          text: 'Lehenengo biak ([[pro:pronefrosa]] eta [[meso:mesonefrosa]]) [[k:ez dira funtzionalak]] eta [[n:4. astean]] hazi eta endekatzen dira. Prozesua [[blast:metanefrosan]] bukatzen da (behin betiko giltzurruna), funtzionala den egitura bakarra.',
          beat: 3,
          notes: ['w15/1/p7/s3-s6'],
        },
      ],
      exam: [
        'Gernu sistema bitarteko mesodermotik dator (4. astea), atzeko paretan 3 azpisistema kronologikoki (kranealetik kaudalera).',
        'Pronefrosa (lepo mailan) eta mesonefrosa (torazikotik lunbarrera) ez dira funtzionalak; metanefrosa (5. astea, 2 jatorri) → behin betiko giltzurruna, funtzionala den bakarra.',
      ],
      ask: [
        ['Zein enbrioi geruzatik sortzen dira gernu sistemaren hiru azpisistemak?', 'Bitarteko mesodermotik hirurak.'],
        ['Zein da hiru azpisistemetatik funtzionala den bakarra?', 'Metanefrosa (behin betiko giltzurruna).'],
      ],
      figures: [
        { file: 'irudia-1.jpg', caption: 'Gernu sistemaren hiru azpisistemak: pronefrosa, mesonefrosa (hodi mesonefrikoarekin) eta metanefrosa (ureter hasikina); eskuinean pronefrosa eta mesonefrosa endekatzen.' },
      ],
    },

    // ——————————————————————————————— 1.1 · pronefrosa ———————————————————————————————
    {
      kind: 'slide',
      id: 'pronefrosa',
      section: '1.1',
      title: 'Pronefrosa eta nefrotomak',
      stage: 'pronefrosa',
      lead: '[[pro:Pronefrosa]] hiru sistematik primitiboena da: lepo mailan [[n:4. astean]] sortu eta endekatzen da, [[n:7–10]] [[pro:nefrotoma]] bikotez osatuta (goikoak endekatzen dira behekoak garatu ahala).',
      steps: [
        {
          head: 'Primitiboena, lepo mailan',
          text: '[[pro:Pronefrosa]] primitiboena da: lepo mailan (alde zerbikalean, lepo somiten mailan) [[n:4. astean]] sortu eta endekatzen da. Oso primitiboa denez, [[k:ez da funtzionala]].',
          beat: 0,
          notes: ['w15/1.1/p3/s1-s3'],
        },
        {
          head: '7–10 nefrotoma bikote',
          text: '[[pro:Nefrotoma]] izeneko unitatez eratuta dago (bitarteko mesodermotik): somitetatik askatu eta mesodermoan zelula metaketak sortzen dituzte. Egitura bikoitzak dira, [[n:7–10]] bikote.',
          beat: 1,
          notes: ['w15/1.1/p4/s1-s2', 'w15/1.1/p4/s4'],
        },
        {
          head: 'Goikoak endekatzen, behekoak garatzen',
          text: 'Beheko nefrotomak garatu ahala, [[x:goikoak endekatzen]] joaten dira, prozesu jarraian.',
          beat: 2,
          notes: ['w15/1.1/p4/s3'],
        },
      ],
      exam: [
        'Pronefrosa: primitiboena, lepo mailan (lepo somiten parean), 4. astean sortu eta endekatu, ez funtzionala.',
        '7–10 nefrotoma bikote (bitarteko mesodermoko zelula metaketak): behekoak garatu ahala goikoak endekatzen.',
      ],
      ask: [
        ['Zenbat nefrotoma bikote sortzen dira pronefrosean, eta non?', '7–10 bikote, lepo mailan (lepo somiten mailan).'],
      ],
      figures: [
        { file: 'irudia-2.jpg', caption: 'Pronefrosa lepo-somiten mailan (hodi pronefrikoa endekatzen), mesonefrosa (hodi eta hodixka mesonefrikoak) eta metanefrosa (ureter kimua, kloaka).' },
      ],
    },

    // ——————————————————————————————— 1.1 · nefrotomak ———————————————————————————————
    {
      kind: 'slide',
      id: 'nefrotomak',
      section: '1.1',
      title: 'Nefrotomatik hodi pronefrikora',
      stage: 'nefrotomak',
      lead: '[[pro:Nefrotomako]] zelula metaketa hustu eta xixku bihurtzen da; luzatzean [[pro:hodixka pronefrikoa]] eratzen du, eta hodixken alboko zabalguneak batzean luzetarako [[pro:hodi pronefrikoa]].',
      steps: [
        {
          head: 'Zelula metaketa → xixkua',
          text: 'Tarteko mesodermoko zelula metaketa batean zelulak bereizi/aldendu egiten dira (hustitu eta bakuolizatu), eta metaketa [[k:xixku]] (barrunbe hutsa) bihurtzen da.',
          beat: 0,
          notes: ['w15/1.1/p4/s5'],
        },
        {
          head: 'Xixkua luzatuz → hodixka pronefrikoa',
          text: 'Xixkua luzatuz hodi bat ematen du: [[pro:hodixka pronefrikoa]] (lepo mailan goitik behera).',
          beat: 1,
          notes: ['w15/1.1/p4/s6', 'w15/1.1/p5/s1'],
        },
        {
          head: 'Bi mutur: laterala eta mediala',
          text: 'Hodixkak [[n:2]] mutur ditu: [[k:alde lateralekoa]] zabaldu eta biribildu egiten da; [[k:alde medialekoa]] barrunbe zelomikorantz (enbrioi barneko zeloman) irekitzen da.',
          beat: 2,
          notes: ['w15/1.1/p5/s2-s3'],
        },
        {
          head: 'Alboko zabalguneak → hodi pronefrikoa',
          text: 'Hodixka pronefrikoen alde lateraleko zabalguneak elkarren artean batzen dira beste luzetarako hodi bat eratuz: [[pro:hodi pronefrikoa]] ([[u:maila desberdinetako nefrotomak alde lateraletik lotzen dituena]]).',
          beat: 3,
          notes: ['w15/1.1/p6/s1'],
        },
      ],
      exam: [
        'Nefrotoma (zelula metaketa) → bakuolizatu (xixkua) → luzatu (hodixka pronefrikoa): alboko muturra zabaldu eta biribildu, erdikoa zelomara ireki.',
        'Hodixken alboko zabalguneak batuta → luzetarako hodi pronefrikoa.',
      ],
      ask: [
        ['Nola eratzen da hodi pronefrikoa?', 'Hodixka pronefrikoen alde lateraleko zabalguneak elkarren artean batzean, maila desberdinetako nefrotomak lotuz.'],
      ],
      figures: [
        { file: 'irudia-3.jpg', caption: 'Tarteko mesodermoan hodixka pronefrikoa eta hodi pronefrikoa eratzen; aorta dortsala, glomerulua, zeloma eta hestea.' },
      ],
    },

    // ——————————————————————————————— 1.1 · glomeruluak ———————————————————————————————
    {
      kind: 'slide',
      id: 'glomeruluak',
      section: '1.1',
      title: 'Glomeruluak eta korpuskulua',
      stage: 'glomeruluak',
      lead: 'Aorta dortsalen adarren muturretan kapilarrezko [[k:glomeruluak]] sortzen dira: [[k:kanpokoak]] (zelomara) eta [[k:barnekoak]] (hodixkarantz). Hodixkak txanoa osatzen du glomeruluaren gainean (fusiorik gabe) = [[pro:korpuskulua]].',
      steps: [
        {
          head: 'Aorta dortsalaren adarrak → glomeruluak',
          text: 'Aorta dortsaletatik adarrak ateratzen dira nefrotometarantz; haien muturretan arteriolaz (kapilarrez) osatutako hari («ovillo») formako egiturak: [[k:glomeruluak]].',
          beat: 0,
          notes: ['w15/1.1/p7/s1-s2'],
        },
        {
          head: 'Bi glomerulu mota',
          text: 'Berez [[n:bi]] glomerulu mota garatzen dira aortatik: [[k:kanpoko glomeruluak]] (enbrioi barruko zelomara zuzenean zabalduak) eta [[k:barneko glomeruluak]] (nefrotometarantz edo hodixka pronefrikoetarantz luzatuak).',
          beat: 1,
          notes: ['w15/1.1/p7/s3', 'w15/1.1/p8/s1', 'w15/1.1/p9/s1'],
        },
        {
          head: 'Txano formako egitura (fusiorik gabe)',
          text: '[[u:Hodixka eta barneko glomerulua elkarrengana joaten dira (kontuz: ez dira fusionatzen ez lotzen), eta hodixkak txano formako egitura osatzen du glomeruluaren gainean.]]',
          beat: 2,
          notes: ['w15/1.1/p9/s2-s3'],
        },
        {
          head: 'Korpuskulua',
          text: '[[u:Egitura horri korpuskulua deritzo: hasierako iraitz unitateak, ia funtzionalak ez direnak.]]',
          beat: 3,
          notes: ['w15/1.1/p9/s4-s5'],
        },
      ],
      exam: [
        'Aorta dortsalaren adarren muturretan glomeruluak (kapilarrezko «ovilloak»): kanpokoak (zelomara) eta barnekoak (hodixkarantz).',
        '[[u:Hodixkak txanoa osatzen du barneko glomeruluaren gainean (fusiorik gabe) → korpuskulua (ia ez funtzionala).]]',
      ],
      ask: [
        ['Fusionatzen al dira hodixka pronefrikoa eta barneko glomerulua?', 'Ez: kontaktuan jartzen dira bakarrik, hodixkak txano formako egitura osatuz glomeruluaren gainean.'],
      ],
      figures: [
        { file: 'irudia-4.jpg', caption: 'Zeharkako ebaketa: aorta dortsaletik kanpoko glomerulua (enbrioi barneko zelomara) eta barneko glomerulua (hodixka pronefrikoetarantz), nefrotoma eta somita.' },
      ],
    },

    // ——————————————————————————————— 1.2 · mesonefrosa ———————————————————————————————
    {
      kind: 'slide',
      id: 'mesonefrosa',
      section: '1.2',
      title: 'Mesonefrosa eta gandor urogenitala',
      stage: 'mesonefrosa',
      lead: '[[meso:Mesonefrosa]] pronefrosa baino kaudalerago dago (toraxetik sakrora): bi [[meso:kordoi nefrogeno]] (bakoitza [[wolff:hodi mesonefrikoarekin]]). Barruan gernu eta genital osagaiak agertzean [[meso:gandor urogenitala]] deitzen da, eta bitan banatzen da.',
      steps: [
        {
          head: 'Kaudalerago eta garatuago (4. astea)',
          text: '[[meso:Mesonefrosa]] pronefrosa baino kaudalerago eta garatuago dago; pronefrosa endekatzen den bitartean hasten da ([[n:4. astean]] sortu eta [[n:4. astearen]] amaierarako ia endekatzen da, ez guztiz, ez funtzionala).',
          beat: 0,
          notes: ['w15/1.2/p3/s1-s3'],
        },
        {
          head: 'Bi kordoi nefrogeno eta Wolff hodia',
          text: 'Alde torazikotik sakrora, atzeko pareta abdominalean [[n:bi]] gandor trinko daude ([[meso:kordoi nefrogenoak]], eskuinean eta ezkerrean); bakoitzaren barruan luzetarako hodi biltzaile bat: [[wolff:hodi mesonefrikoa]] (Wolff hodia).',
          beat: 1,
          notes: ['w15/1.2/p4/s1-s2'],
        },
        {
          head: 'Bi osagai → gandor urogenitala',
          text: 'Kordoi nefrogenoaren barruan [[n:2]] egitura mota agertzen dira: [[k:gernu osagaia]] eta [[k:osagai genitala]]. [[u:Egitura horiek garatzean kordoi nefrogenoak gandor urogenitalak deitzera pasatzen dira.]]',
          beat: 2,
          notes: ['w15/1.2/p5/s1-s2', 'w15/1.2/p6/s3'],
        },
        {
          head: 'Gernu gandorra eta gonada gandorrak',
          text: 'Hasieran gandor bakarra zena bitan banatzen da: [[k:alboko aldean]] [[meso:gernu gandorra]] (gernu sistemaren osagaiak) eta [[k:erdialdeko atalean]] [[meso:gonada gandorrak]] (sistema genitalaren osagaiak).',
          beat: 3,
          notes: ['w15/1.2/p6/s1-s2', 'w15/1.2/p6/s4', 'w15/1.2/p7/s1', 'w15/1.2/p8/s1'],
        },
        {
          head: 'Bi hodi goitik behera',
          text: 'Gandor urogenitalean hasieratik goitik behera [[n:2]] hodi daude: [[wolff:hodi mesonefrikoa / Wolff]] eta [[k:hodi paramesonefrikoa / Müller]].',
          beat: 4,
          notes: ['w15/1.2/p13/s1', 'w15/1.2/p14/s1', 'w15/1.2/p15/s1'],
        },
      ],
      exam: [
        'Mesonefrosa: toraxetik sakrora, 2 kordoi nefrogeno, barruan hodi mesonefrikoa (Wolff). 4. astean sortu eta amaierarako ia endekatu.',
        'Kordoi nefrogenoa → gandor urogenitala (gernu + genital osagaiak) → bitan: alboan gernu gandorra, erdialdean gonada gandorra.',
        'Gandor urogenitalean 2 hodi goitik behera: hodi mesonefrikoa (Wolff) eta hodi paramesonefrikoa (Müller).',
      ],
      ask: [
        ['Nola banatzen da gandor urogenitala?', 'Alboan gernu gandorra (gernu sistema) eta erdialdean gonada gandorra (sistema genitala).'],
        ['Zein bi hodi daude gandor urogenitalean goitik behera?', 'Hodi mesonefrikoa (Wolff) eta hodi paramesonefrikoa (Müller).'],
      ],
      figures: [
        { file: 'irudia-6.jpg', caption: '24–28 egunen bilakaera: nefrotoma zerbikalak, hodi mesonefrikoa, mesonefrosa eta blastema metanefrikoa.' },
      ],
    },

    // ——————————————————————————————— 1.2 · mesonefros-hodixkak ———————————————————————————————
    {
      kind: 'slide',
      id: 'mesonefros-hodixkak',
      section: '1.2',
      title: 'Hodixka mesonefrikoak eta Bowman kapsula',
      stage: 'mesonefros-hodixkak',
      lead: 'Gernu gandorrean zelula metaketak [[meso:xixku]] eta gero «S» formako [[meso:hodixka mesonefriko bihurrituak]] eratzen ditu: alboko muturra [[wolff:hodi mesonefrikoan]] irekitzen da, eta erdikoak glomerulua inguratuz [[k:Bowman kapsula]] osatzen du.',
      steps: [
        {
          head: 'Zelula metaketa → xixku mesonefrikoa',
          text: 'Gandor urogenitalen gernu osagaian zelula metaketa berezi bat gertatzen da; zelulak bereizi, hustu (bakuolizatu) eta [[meso:xixku mesonefrikoa]] eratzen da.',
          beat: 0,
          notes: ['w15/1.2/p9/s1', 'w15/1.2/p10/s1', 'w15/1.2/p11/s1'],
        },
        {
          head: '«S» formako hodixka mesonefrikoa',
          text: 'Xixkua alborantz eta alde medialerantz luzatzen da («S» forma hartuz) eta [[meso:hodixka mesonefrikoa]] (more iluna) eratzen du.',
          beat: 1,
          notes: ['w15/1.2/p12/s1'],
        },
        {
          head: 'Bi muturrak: Wolff hodia eta Bowman kapsula',
          text: 'Hodixka mesonefrikoek bi mutur dituzte: [[k:alde lateralean]] [[wolff:hodi mesonefrikoan]] (Wolff) irekitzen da; [[k:alde medialean]] glomerulurantz (aorta dortsaleko adartxoak) luzatu eta inguratuz txano formako [[k:glomerulu kapsula (Bowman kapsula)]] eratzen du ([[u:fusiorik gabe]]). Tokia mugatua denez, hodixka [[k:bihurritu]] egiten da (pronefrikoa zuzena zen).',
          beat: 2,
          notes: ['w15/1.2/p17/s1-s5'],
        },
        {
          head: 'Korpuskulua eta funtzionaltasuna',
          text: 'Glomerulu + kapsula = [[k:korpuskulu]]. Mesonefrosa ez da funtzionala eta primitiboa da (ez pronefrosean ez mesonefrosean ez da gernurik eratzen: gernua behin betiko sisteman eratuko da).',
          beat: 4,
          notes: ['w15/1.2/p18/s1-s3', 'w15/1.2/p20/s5', 'w15/1.2/p21/s1'],
        },
        {
          head: 'Beste azalpena: aferenteak, eferenteak eta funtzioa',
          text: '[[u:Pronefrosean hodi pronefrikoa hodixken atzetik eratzen da; mesonefrosean hodia gandorrean dago jada. Aorta dortsaleko adarretatik glomeruluak sortzen dira, eta hodixkak medialerantz luzatuz kapsula eratzen dute (tolesturak hartuz). Korpuskuluetan odola arteriola aferenteetatik sartu, filtratu eta arteriola eferenteetatik bueltatuko litzateke (atal honen arabera, mesonefrosa funtzionala izango litzateke).]]',
          beat: 4,
          notes: ['w15/1.2/p19/s1-s3', 'w15/1.2/p20/s1-s4', 'w15/1.2/p20/s6-s7', 'w15/1.2/p22/s1-s4'],
        },
      ],
      exam: [
        'Gernu gandorrean zelula metaketa → xixku mesonefrikoa → «S» formako hodixka mesonefriko bihurritua (pronefrikoa zuzena zen).',
        'Alboko muturra hodi mesonefrikoan (Wolff) irekita; erdikoak glomerulua inguratuz Bowman kapsula (fusiorik gabe) → korpuskulua.',
        'Mesonefrosa ez da funtzionala (gernua metanefrosan). [[u:Arteriola aferentea → glomerulua → arteriola eferentea.]]',
      ],
      warn: [
        { text: 'Apunteetan bi bertsio daude: testu beltzak dio mesonefrosa EZ dela funtzionala eta ez duela gernurik eratzen; aurten aipatu gabeko paragrafo urdinak, berriz, korpuskuluetan gernua sortzen dela dio. Azterketarako, jarraitu testu beltzari (metanefrosa da funtzionala).', notes: ['w15/1.2/p18/s2', 'w15/1.2/p22/s4'] },
      ],
      ask: [
        ['Zein da hodixka pronefrikoen eta mesonefrikoen formaren aldea?', 'Hodixka pronefrikoak zuzenak ziren; mesonefrikoak, tokia mugatua denez, bihurritu («S» forma) egiten dira.'],
        ['Nora irekitzen da hodixka mesonefrikoaren mutur bakoitza?', 'Alboko muturra hodi mesonefrikoan (Wolff) irekitzen da; erdikoak glomerulua inguratzen du (Bowman kapsula).'],
      ],
      figures: [
        { file: 'irudia-5.jpg', caption: 'Mesonefrosa zeharkako ebaketan: hodi mesonefrikoa, hodixka mesonefrikoa, glomerulua, Bowman kapsula, aorta dortsala, atzeko z. kardinala eta gandor genitala.' },
        { file: 'irudia-7.jpg', caption: 'Hodixka mesonefrikoaren bilakaera: kordoi nefrogenoa → xixku mesonefrikoa → hodixka bihurritua, glomeruluaren kapsula eta hodi aferente/eferenteak.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-1', recap: 'r-1' },

    // ——————————————————————————————— 1.3 · metanefrosa ———————————————————————————————
    {
      kind: 'slide',
      id: 'metanefrosa',
      section: '1.3',
      title: 'Metanefrosa: ureter kimua eta blastema',
      stage: 'metanefrosa',
      lead: '[[blast:Metanefrosa]] alde sakroan hasten da ([[n:28–29. egunean]]) eta behin betiko giltzurrun funtzionala ematen du. Bi jatorri ditu (biak bitarteko mesodermotik): [[kimu:ureter kimua]] (sistema biltzailea) eta [[blast:blastema metanefrikoa]] (sistema iraizlea).',
      steps: [
        {
          head: 'Alde sakroan (28–29. eguna)',
          text: '[[blast:Metanefrosa]] garatuena eta konplexuena da: atzeko paretan, alde oso kaudalean ([[k:alde sakroan]]), [[n:4.]] aste amaieran / [[n:5.]] aste hasieran ([[n:28–29. egunean]]) hasten da mesonefrosa endekatzen den bitartean. Behin betiko giltzurruna sortzen du, [[k:guztiz funtzionala]] ([[u:hiru azpisistemetatik funtzionalena]]).',
          beat: 0,
          notes: ['w15/1.3/p3/s1-s6'],
        },
        {
          head: 'Ureter kimua (Wolff hodiaren mutur kaudala)',
          text: '[[kimu:Sistema biltzailea]] [[kimu:ureter kimutik]] sortzen da: [[u:hodi mesonefrikoaren alde kaudalean (kloakatik edo gernu maskuritik hurbil) kimu txiki bat eratzen da eta inguruko mesenkimara luzatzen da atzeko horman sartuz]] (kloaka ondoren gernu-sistema bilakatuko da).',
          beat: 1,
          notes: ['w15/1.3/p7/s1-s3', 'w15/1.3/p8/s1'],
        },
        {
          head: 'Blastema metanefrikoa',
          text: '[[u:Aldi berean, atzeko paretako mesenkiman (ureter kimuaren maila berean) zelulak desberdindu eta multzokatzen dira metaketa trinko bat eratuz: blastema metanefrikoa.]]',
          beat: 2,
          notes: ['w15/1.3/p7/s4'],
        },
        {
          head: 'Bi sistema, bi jatorri mesodermiko',
          text: 'Behin-betiko giltzurrunak [[n:2]] sistema ditu (biak bitarteko mesodermotik, baina jatorri desberdinekoak): [[kimu:sistema biltzailea]] (ureter kimutik: hodiak, gernua maskurira eramateko) eta [[blast:sistema iraizlea]] (blastema metanefrikotik: unitate funtzionalak, odola filtratzeko).',
          beat: 3,
          notes: ['w15/1.3/p3/s7', 'w15/1.3/p4/s1-s3', 'w15/1.3/p5/s1', 'w15/1.3/p6/s1'],
        },
      ],
      exam: [
        'Metanefrosa: alde sakroan, 28–29. egunean (4. aste amaiera / 5. aste hasiera) → behin betiko giltzurruna, guztiz funtzionala.',
        'Bi sistema (biak bitarteko mesodermotik): sistema biltzailea ← ureter kimua (hodi mesonefrikoaren mutur kaudala); sistema iraizlea ← blastema metanefrikoa.',
      ],
      ask: [
        ['Zeintzuk dira metanefrosaren bi osagaiak eta zer sistema ematen du bakoitzak?', 'Ureter kimuak sistema biltzailea (hodiak); blastema metanefrikoak sistema iraizlea (nefronak).'],
      ],
      figures: [
        { file: 'irudia-8.jpg', caption: '28. eguna: hodi mesonefrikoaren mutur kaudalean ureter-kimua, eta atzeko paretan blastema metanefrikoa.' },
      ],
    },

    // ——————————————————————————————— 1.3 · sistema-biltzailea ———————————————————————————————
    {
      kind: 'slide',
      id: 'sistema-biltzailea',
      section: '1.3',
      title: 'Sistema biltzailea: ureter kimuaren adarkadura',
      stage: 'sistema-biltzailea',
      lead: '[[kimu:Ureter kimua]] blasteman sartu eta adarkatzen da: [[kimu:giltzurrun pelbisa]] → [[kimu:kaliza nagusiak]] ([[n:2–3]]) → [[kimu:kaliza txikiak]] ([[n:7. astea]]) → [[kimu:hodi biltzaileak]] ([[n:9.–10. astea]]). Gernua kontrako norabidean doa.',
      steps: [
        {
          head: 'Metanefros hasikina → giltzurrun pelbisa',
          text: 'Kimuaren muturra zabaldu ([[kimu:metanefros hasikina]]) eta inbutu forma hartzen du: [[kimu:giltzurrun-pelbia]] (pelbisa). Hortik aurrera adarkatuz joango da.',
          beat: 1,
          notes: ['w15/1.3/p8/s2-s4'],
        },
        {
          head: 'Kaliza nagusiak (2–3)',
          text: 'Pelbisak lehen adar nagusiak ematen ditu: [[kimu:kaliza nagusiak]] ([[n:bi edo hiru]], kopa formakoak).',
          beat: 2,
          notes: ['w15/1.3/p8/s5'],
        },
        {
          head: 'Kaliza txikiak (7. astea) → hodi biltzaileak (9–10. astea)',
          text: 'Kaliza nagusi bakoitza adarkatu eta [[kimu:kaliza txikiak]] ematen ditu ([[n:7. asterako]], enbutu/kopa formakoak). Hauek adarkatuz [[kimu:hodi biltzaileak]] (luzeak eta finak, gernua biltzeko; [[u:9–10. asterako garatuta]]).',
          beat: 3,
          notes: ['w15/1.3/p8/s6-s9'],
        },
        {
          head: 'Gernuaren bidea (kontrako norabidean)',
          text: 'Gernuaren bilketa adarkaduraren kontrako norabidean gertatzen da: [[n:1.]] nefronetan odola filtratu → [[n:2.]] [[kimu:hodi biltzaileak]] → [[n:3.]] [[kimu:kaliza txikiak]] → [[n:4.]] [[kimu:kaliza nagusiak]] → [[kimu:pelbisa]] → [[kimu:ureterra]] → gernu maskuria. ([[n:3.]] hilabetean enbrioi gernua, [[n:5.]] hilabetean ia helduta, jaiotzean guztiz helduta; [[u:pelbisa izan ezik denak blastemaren barruan]]).',
          beat: 4,
          notes: ['w15/1.3/p8/s10', 'w15/1.3/p9/s1', 'w15/1.3/p10/s1', 'w15/1.3/p11/s1', 'w15/1.3/p12/s1', 'w15/1.3/p13/s1-s2'],
        },
      ],
      exam: [
        'Ureter kimuaren adarkadura: metanefros hasikina → giltzurrun pelbisa (blastematik kanpo bakarra) → kaliza nagusiak (2–3) → kaliza txikiak (7. astea) → hodi biltzaileak (9–10. astea).',
        'Gernuaren bidea: nefronak → hodi biltzaileak → kaliza txikiak → kaliza nagusiak → pelbisa → ureterra → gernu maskuria.',
      ],
      ask: [
        ['Zein ordenatan adarkatzen da ureter kimua?', 'Metanefros hasikina → giltzurrun pelbisa → kaliza nagusiak (2–3) → kaliza txikiak (7. astea) → hodi biltzaileak (9–10. astea).'],
        ['Zein egitura geratzen da blastemaren kanpoan?', 'Giltzurrun pelbisa (eta ureterra).'],
      ],
      figures: [
        { file: 'irudia-9.jpg', caption: 'Ureter kimuaren adarkadura blastema metanefrikoan: metanefros-hasikina, giltzurrun-pelbia, kaliza nagusia, kaliza txikia, hodi biltzailea eta ureterra.' },
      ],
    },

    // ——————————————————————————————— 1.3 · nefrona ———————————————————————————————
    {
      kind: 'slide',
      id: 'nefrona',
      section: '1.3',
      title: 'Sistema iraizlea: nefronaren eraketa',
      stage: 'nefrona',
      lead: 'Hodi biltzaileen muturretan [[blast:blastemako]] zelulek [[blast:kapsula]] eta [[blast:xixku metanefrikoa]] eratzen dute; luzatuz [[blast:nefrona]] bihurtzen da (Bowman kapsula, proximala, [[k:Henle lakioa]], distala), eta [[n:14. astetik]] gernua sortzen du.',
      steps: [
        {
          head: 'Ehun metanefrikozko kapsula',
          text: '[[blast:Sistema iraizlea]] (filtrazioa) [[blast:blastema metanefrikotik]] dator (biak mesodermikoak, baina jatorri desberdinekoak). Blasteman sartutako hodi biltzaileen adarren muturrean txano itxurako zelula metaketak sortzen dira: [[blast:ehun metanefrikozko kapsula]] (kapsula metanefrikoa).',
          beat: 0,
          notes: ['w15/1.3/p14/s1-s8'],
        },
        {
          head: 'Xixku metanefrikoa',
          text: 'Hasieran trinkoa den metaketa bakuolizatu (barrunbea zulatu) eta [[blast:xixku metanefrikoa]] bihurtzen da.',
          beat: 1,
          notes: ['w15/1.3/p14/s9'],
        },
        {
          head: 'Hodia eta hodi biltzailearekiko fusioa',
          text: 'Xixkua luzatuz [[n:bi]] muturreko hodia eratzen du: mutur mediala [[kimu:hodi biltzailearen]] adar baten muturrarekin [[k:fusionatzen]] da, hodi bakarra eta komunikazioa irekiz.',
          beat: 2,
          notes: ['w15/1.3/p14/s10-s11', 'w15/1.3/p15/s1'],
        },
        {
          head: 'Korpuskulua eta giltzurrun arteriak',
          text: 'Beste muturra glomerulurantz luzatu eta txano formako kapsula eratzen du: glomerulua + kapsula = [[k:korpuskulua]] (giltzurrunetara doazen arterietatik, non odola filtratzen den). [[u:Glomeruluak giltzurrun arterietatik datoz (ez aortatik zuzenean), arteriola aferente eta eferenteekin.]]',
          beat: 3,
          notes: ['w15/1.3/p15/s2-s5', 'w15/1.3/p15/s12-s13'],
        },
        {
          head: 'Hiru atalak: proximala, Henle lakioa, distala',
          text: 'Hodia «S» forman bihurritzen da bi muturretan eta tartea zuzen («U» forma) geratzen da. [[n:Hiru]] atal: [[blast:hurbileko hodi bihurgunetsua]] (proximala, Bowman kapsulatik hurbilena), [[blast:Henle lakioa]] (atal zuzen/leuna) eta [[blast:urruneko hodi bihurgunetsua]] (distala, hodi biltzailearekin kontaktuan).',
          beat: 4,
          notes: ['w15/1.3/p15/s6-s11'],
        },
        {
          head: 'Nefrona: 14. astetik funtzionala',
          text: '[[blast:Nefrona]] metanefrosaren unitate iraizle funtzionala da (blastematik; irudietan arrosaz). [[n:14. astean]] gutxi gorabehera gernua eratzen hasten da. [[u:Hodi biltzaile batek hainbat adar ditu]], eta bakoitzak hainbat nefronaren gernua bildu eta kanporatzen du.',
          beat: 5,
          notes: ['w15/1.3/p16/s1-s7'],
        },
      ],
      exam: [
        'Blastema metanefrikoa → kapsula metanefrikoa (hodi biltzailearen muturrean) → xixku metanefrikoa → hodia (mutur bat hodi biltzailearekin fusionatu, bestea glomerulurantz → Bowman kapsula).',
        'Nefronaren 3 atalak: hurbileko hodi bihurgunetsua (proximala) · Henle lakioa (zuzena, «U») · urruneko hodi bihurgunetsua (distala).',
        'Nefrona 14. astetik gutxi gorabehera funtzionala; hodi biltzaile bakoitzak hainbat nefronaren gernua biltzen du.',
      ],
      warn: [
        { text: 'Apunteetako urruneko hodi bihurgunetsuaren deskribapenak «Bowmanen kapsulan bukatuko dena» dio, baina Bowman kapsulan hasten dena hurbileko (proximala) hodia da; urrunekoa (distala) hodi biltzailean bukatzen da.', notes: ['w15/1.3/p15/s11'] },
      ],
      ask: [
        ['Zeintzuk dira nefronaren hodixkaren hiru atalak?', 'Hurbileko hodi bihurgunetsua (proximala), Henle lakioa (atal zuzena) eta urruneko hodi bihurgunetsua (distala).'],
        ['Nondik datoz metanefrosako glomeruluak?', 'Giltzurrun arterietatik eta haien adarretatik (ez zuzenean aorta dortsaletik).'],
      ],
      figures: [
        { file: 'irudia-10.jpg', caption: 'Nefronaren garapena hodi biltzailearen muturrean: ehun metanefrikozko kapsula → xixku metanefrikoa → Bowman kapsula, glomerulua, hurbileko/urruneko hodi bihurgunetsuak eta Henle lakioa.' },
        { file: 'irudia-12.jpg', caption: 'Nefrona heldua: giltzurrun-korpuskulua, hurbileko eta urruneko hodi bihurgunetsuak, Henle lakioa eta hodi biltzailea.' },
      ],
    },

    // ——————————————————————————————— 2 · giltzurrun-igoera ———————————————————————————————
    {
      kind: 'slide',
      id: 'giltzurrun-igoera',
      section: '2',
      title: 'Giltzurrunen atalak eta igoera',
      stage: 'giltzurrun-igoera',
      lead: 'Giltzurrunaren piramideetan hodi biltzaileak eta nefronak daude; gernua [[n:12. astean]] hasten da (nefrogenesia [[n:35. astean]] amaitu). Abdomenaren luzapenagatik giltzurrunak [[k:sakrotik lunbarrera]] igotzen dira.',
      steps: [
        {
          head: 'Giltzurrunaren atalak',
          text: 'Giltzurrunaren piramideetan (egitura ildaskatuetan) [[kimu:hodi biltzaileak]] eta [[blast:nefronak]] daude; kalizak enbutuak dira, [[kimu:pelbisa]] enbuturik nagusia, eta ureterretik gernu-maskurira bideratzen da gernua. Giltzurrunak gorantz mugitu eta kloaka trenkadatzen da.',
          beat: 0,
          notes: ['w15/2/p3/s1-s5'],
        },
        {
          head: '12. astea (gernua) eta 35. astea (nefrogenesia)',
          text: 'Gernuaren ekoizpena [[n:12. astean]] hasten da. [[u:Nefrogenesia 35. astean amaitzen da, hemen hasten da metanefrosa funtzionala izaten.]]',
          beat: 1,
          notes: ['w15/2/p3/s6-s7'],
        },
        {
          head: 'Sakrotik lunbarrera igotzen',
          text: '[[u:Giltzurrunak alde sakroan eratzen dira (kloakatik gertu), baina helduetan alde lunbarrean daude: abdomenaren luzapenaren ondorioz gorantz mugitzen dira, mesonefrosa endekatu eta txikiagotzen den heinean. Mesonefrosaren parean gonadak eratzen dira.]]',
          beat: 2,
          notes: ['w15/2/p4/s1-s4', 'w15/2/p5/s1'],
        },
        {
          head: 'Ureterrak luzatu, gonadak behera',
          text: '[[u:Barrunbe abdominala luzatzean: gonadak beherantz egiten dute, giltzurrunak igotzean ureterrak luzatu egiten dira eta hodi mesonefrikoa txikiagotzen doa (endekatuz), gernu maskurian egitura berezi bat sortuz.]]',
          beat: 3,
          notes: ['w15/2/p4/s5-s8'],
        },
      ],
      exam: [
        'Giltzurrunaren piramideetan hodi biltzaileak eta nefronak; kalizak eta pelbisa enbutuak; ureterra gernu maskurira.',
        'Gernuaren ekoizpena 12. astean hasten da (aurreko atalean ~14. astea); nefrogenesia 35. astean amaitzen da.',
        '[[u:Giltzurrunak alde sakrotik lunbarrera igotzen dira abdomena luzatzean; gonadak behera eta ureterrak luzatu.]]',
      ],
      warn: [
        { text: 'Apunteetan bi data agertzen dira gernuaren hasierarako: aurreko atalean «14. astean gutxi gorabehera» eta atal honetan «12. astean».', notes: ['w15/2/p3/s6', 'w15/1.3/p16/s2'] },
      ],
      ask: [
        ['Non eratzen dira giltzurrunak eta nora mugitzen dira?', 'Alde sakroan (kloakatik gertu) eratzen dira, eta abdomenaren luzapenagatik alde lunbarrera igotzen dira.'],
      ],
      figures: [
        { file: 'irudia-11.jpg', caption: 'Giltzurrunen igoera alde sakrotik lunbarrera: giltzurrungaineko guruinak tokian, mesonefrosa endekatzen, gonadak behera eta ureterrak luzatzen.' },
        { file: 'irudia-13.jpg', caption: 'Giltzurrunaren ebaketa: nefronak, hodi biltzaileak, kaliza txikiak, kaliza nagusiak, pelbisa eta ureterra.' },
      ],
    },

    // ——————————————————————————————— 2.1 · giltzurrun-gaineko-guruinak ———————————————————————————————
    {
      kind: 'slide',
      id: 'giltzurrun-gaineko-guruinak',
      section: '2.1',
      title: 'Giltzurrun gaineko guruinak',
      stage: 'giltzurrun-gaineko-guruinak',
      lead: '[[u:Giltzurrun gaineko guruinak 6. astean hasten dira garatzen eta eratzen diren tokian geratzen dira. Bi jatorri dituzte: kortexa mesodermikoa (gandor urogenitaletik) eta muina ektodermikoa (gandor neuraletik).]]',
      steps: [
        {
          head: 'Tokian geratzen dira; hormonak',
          text: '[[u:Giltzurrun gaineko guruinak garatzen diren tokian geratzen dira (ez dira mugitzen). Hormonen ekoizpenean parte hartzen dute: hormona esteroideak, epinefrina eta norepinefrina (azken biek bihotzaren taupaden frekuentzia kontrolatzen dute).]]',
          beat: 0,
          notes: ['w15/2.1/p3/s1-s2', 'w15/2.1/p4/s1'],
        },
        {
          head: '6. astea: bi jatorri eta fetu-kortexa',
          text: '[[u:6. astean hasten dira garatzen, bi jatorrirekin: ektodermikoa-gandor neurala (muina) eta mesodermikoa (gainerakoa). Hasieran fetu-kortexa (enbrio-kortexa) sortzen da mesodermotik, gandor urogenitaletako zelulak bereizi eta multzokatuz.]]',
          beat: 1,
          notes: ['w15/2.1/p5/s1-s3', 'w15/2.1/p6/s1-s3'],
        },
        {
          head: 'Gandor neuraletik muina',
          text: '[[u:Geroago, maila bereko gongoiletako gandor neuraleko zelulak kortexaren alde medialerantz joan eta itsasten dira: horietatik guruinen muina sortzen da.]]',
          beat: 2,
          notes: ['w15/2.1/p7/s1-s3'],
        },
        {
          head: 'Behin-betiko kortexaren hasikina',
          text: '[[u:Muineko zelulak fetu-kortexaren barnean barneratzen dira, eta beste geruza bat bereizten hasten da: behin-betiko kortexaren hasikina (gero beste geruza batzuk agertuko dira).]]',
          beat: 3,
          notes: ['w15/2.1/p7/s4-s5'],
        },
        {
          head: 'Lehenengo urtean ere garatzen',
          text: '[[u:Muina hasieran txikitu eta gero handitzen da. Lehenengo urtean zehar behin-behineko (fetu-) kortexa desagertzen da: jaioberrietan ere garatzen jarraitzen dute.]]',
          beat: 4,
          notes: ['w15/2.1/p8/s1-s3'],
        },
      ],
      exam: [
        '[[u:Giltzurrun gaineko guruinak (6. astea): ez dira mugitzen. Hormonak: esteroideak, epinefrina, norepinefrina.]]',
        '[[u:Bi jatorri: kortexa mesodermotik (gandor urogenitala → fetu-kortexa, 1. urtean desagertu + behin-betiko kortexa); muina ektodermotik (gandor neurala).]]',
      ],
      ask: [
        ['Zeintzuk dira giltzurrun gaineko guruinaren bi jatorriak?', 'Kortexa mesodermotik (gandor urogenitala) eta muina ektodermotik (gandor neurala).'],
      ],
      figures: [
        { file: 'irudia-11.jpg', caption: 'Giltzurrungaineko guruinak goian bere tokian mantenduta giltzurrunak igotzen diren bitartean.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-2', recap: 'r-2' },

    // ——————————————————————————————— 2.2 · sinu-urogenitala ———————————————————————————————
    {
      kind: 'slide',
      id: 'sinu-urogenitala',
      section: '2.2',
      title: 'Kloakaren trenkadatzea eta sinu urogenitala',
      stage: 'sinu-urogenitala',
      lead: '[[n:4.–7. asteetan]] kloaka (endodermikoa) trenkadatzen da: atzean [[endo:ondestea eta uzki hodia]], aurrean [[endo:sinu urogenitala]] (gernu maskuria, atal pelbianoa, falo atala / behin-betiko sinua). [[endo:Alantoidea]] → [[endo:urakoa]] → erdiko zilbor-lotailua.',
      steps: [
        {
          head: 'Kloaka eta kloaka mintza',
          text: 'Hasieran digestio hodia barrunbe bakar batean amaitzen da ([[endo:kloaka]]) eta mintz bakarra du: [[endo:kloaka mintza]] (jatorri endodermikoa).',
          beat: 0,
          notes: ['w15/2.2/p3/s1-s2'],
        },
        {
          head: '4.–7. asteak: kloaka trenkadatzen',
          text: '[[n:4.]] astetik [[n:7.]] astera kloaka / behin-behineko sinu urogenitala trenkadatzen da: atzekaldean [[endo:ondestea eta uzki hodia]] (uzki mintzarekin), eta aurrekaldean sinu urogenitala.',
          beat: 1,
          notes: ['w15/2.2/p4/s1', 'w15/2.2/p5/s1'],
        },
        {
          head: 'Hiru atal aurrekaldean: gernu maskuria',
          text: 'Aurrekaldean [[n:hiru]] barrunbe sortzen dira (alantoidean amaituz). Hurbileko eta zabalena [[endo:gernu maskuria]] izango da ([[u:behin-betiko sinu urogenitaletik: emeetan baginaren bestibulua, arretan uretraren zakil atala]]).',
          beat: 2,
          notes: ['w15/2.2/p6/s1-s3'],
        },
        {
          head: 'Atal pelbianoa (uretra) eta falo atala',
          text: 'Hurrengo atala estutu egiten da (gernu maskuriaren jarraia): [[endo:uretra atala]] / atal pelbianoa, [[endo:uretra]] bihurtuko dena ([[u:emeetan mintzezko uretra, arretan mintzezko uretra + zati prostatikoa]]). Behean [[endo:falo atala]].',
          beat: 3,
          notes: ['w15/2.2/p6/s4-s8'],
        },
        {
          head: 'Perineoa eta guruinak (3. hilabete bukaera)',
          text: 'Behin-betiko sinu urogenitalaren (emakumeetan baginaren bestibulua) eta uzkiaren artean [[k:perineoa]] (eremu muskularra) eratzen da. Sinu urogenitala [[endo:endodermikoa]] da (atzeko hestetik). Uretra gizonetan zakilean luzatzen da eta emakumeetan laburra da; [[n:3.]] hilabetearen bukaeran ebaginazioetatik [[k:prostata]] (gizonak) eta [[k:guruin parauretralak]] (emakumeak).',
          beat: 4,
          notes: ['w15/2.2/p8/s1-s3', 'w15/2.2/p10/s1-s3', 'w15/2.2/p11/s1'],
        },
        {
          head: 'Goitik behera: sinuaren atalak',
          text: '[[u:Goitik behera: alantoidea (hodia → urakoa) → hasierako gernu maskuria (zabalgunea) → atal pelbianoa (estua → uretra) → behin-betiko sinu urogenitala (zapala, emakumeetan baginaren bestibulua).]]',
          beat: 5,
          notes: ['w15/2.2/p9/s1-s6'],
        },
        {
          head: 'Alantoidea → urakoa → erdiko zilbor-lotailua',
          text: 'Kloakan [[endo:alantoidea]] dago (hasieran hodi formakoa barrunbearekin). Garapenean barrunbea itxi eta [[endo:urakoa]] (kordoi fibrotikoa) eratzen da, gernu-maskuriaren erpina zilborrarekin lotuz; helduetan [[k:erdiko zilbor-lotailua]] da.',
          beat: 6,
          notes: ['w15/2.2/p7/s1-s5'],
        },
        {
          head: 'Urakoaren fistulak',
          text: '[[u:Urakoa guztiz ixten ez bada (soka forma hartzen ez badu), barnean barrunbeak gelditzen dira eta fistulak eratzen dira (jaioberrietan arazoak).]]',
          beat: 7,
          notes: ['w15/2.2/p12/s1-s2'],
        },
      ],
      exam: [
        '4.–7. asteetan kloaka (endodermikoa) → atzean ondestea/uzki hodia, aurrean sinu urogenitala (perineoa bien artean).',
        'Sinu urogenitalaren 3 atalak: gernu maskuria (zabalena), atal pelbianoa (estua → uretra), behin-betiko sinua / falo atala (eme: baginaren bestibulua; ar: zakil uretra).',
        'Alantoidea itxi → urakoa → erdiko zilbor-lotailua (ez bada guztiz ixten: fistulak).',
      ],
      warn: [
        { text: 'Ez nahastu: erdiko zilbor-lotailua (bakarra, erdian) urakotik/alantoideatik dator; erdialdeko zilbor lotailuak (bi, alboetan) zilborreko arterietatik.', notes: ['w15/2.2/p7/s5'] },
      ],
      ask: [
        ['Zer bihurtzen da alantoidea garapenean, eta zer gertatzen da guztiz ixten ez bada?', 'Urakoa (kordoi fibrotikoa) eta helduetan erdiko zilbor-lotailua; guztiz ixten ez bada, fistulak eratzen dira.'],
      ],
      figures: [
        { file: 'irudia-14.jpg', caption: 'Sinu urogenitala ebaketa sagitalean: alantoidea (urakoa), gernu-maskuria, atal pelbianoa (uretra), behin-betiko sinu urogenitala, perinea eta uzki-hodia.' },
        { file: 'irudia-15.jpg', caption: 'Desberdindu gabeko hodi genitalak: gernu-maskuria, sinu urogenitala, trenkada urorrektala, ondestea, perinea, ureterra eta hodi mesonefrikoa.' },
      ],
    },

    // ——————————————————————————————— 2.3 · gernu-maskuria ———————————————————————————————
    {
      kind: 'slide',
      id: 'gernu-maskuria',
      section: '2.3',
      title: 'Gernu maskuria eta trigonoa',
      stage: 'gernu-maskuria',
      lead: 'Giltzurrunen igoera pasiboarekin [[kimu:ureterrak]] gora eta [[wolff:hodi mesonefrikoak]] behera askatzen dira. Atzeko horman [[wolff:trigonoa]] (mesodermikoa) sortzen da; gero epitelio [[endo:endodermikoak]] estaltzen du, hirukiaren aztarna utziz.',
      steps: [
        {
          head: 'Mugimendu pasiboa: giltzurrunak gora, gonadak behera',
          text: 'Giltzurrunen igoera [[k:mugimendu pasiboa]] da: enbrioia zuzendu eta atal lunbarra haztean ([[n:2]] kausa: horma-hazkuntza eta formaren aldaketa), giltzurrunak gorantz eta gonadak beherantz mugitzen dira (gizonetan barrabiletara).',
          beat: 0,
          notes: ['w15/2.3/p3/s1-s2', 'w15/2.3/p4/s1-s2', 'w15/2.3/p5/s1', 'w15/2.3/p6/s1'],
        },
        {
          head: 'Ureterra eta hodi mesonefrikoa askatzen',
          text: 'Gernu maskuriaren epitelioa jatorriz [[endo:endodermikoa]] da (trigonoa izan ezik). Hasieran bi hodi bikote heltzen dira: ureterrak (kimutik, luzatzen) eta hodi mesonefrikoak ([[u:hasieran ureter kimua hodi mesonefrikoaren bidez kloakan irekitzen da]]). Garapenean [[k:askatu]] egiten dira: [[kimu:ureterra gorantz]], [[wolff:hodi mesonefrikoa beherantz]].',
          beat: 1,
          notes: ['w15/2.3/p7/s1-s7', 'w15/2.3/p8/s1-s3'],
        },
        {
          head: 'Ureterra atzeko horman gorago',
          text: 'Mesonefrosa beherago mugitzean gernu-maskuriaren horma gorantz mugitzen da. Askatzean, [[kimu:ureterra]] zuzenean fusionatzen da gernu maskuriaren atzeko hormarekin (gorago), eta [[wolff:hodi mesonefrikoa]] beherago geratzen da.',
          beat: 2,
          notes: ['w15/2.3/p8/s4-s6'],
        },
        {
          head: 'Trigonoa atzeko horman (mesodermikoa)',
          text: 'Hodien askapen eta mugimenduagatik atzeko horman hiruki formako egitura sortzen da: [[wolff:trigonoa]] (morez, jatorri [[k:mesodermikoa]], hodi mesonefrikotik). [[u:Inerbazio autonomo berezia du esfinterrak irekitzeko.]] Helduetan trigonoaren goiko bi muturretan sartzen dira ureterrak.',
          beat: 3,
          notes: ['w15/2.3/p8/s7-s9', 'w15/2.3/p9/s1-s2', 'w15/2.3/p10/s1'],
        },
        {
          head: 'Epitelio endodermikoak estaltzen du',
          text: '[[u:Zelula mesodermikoak endekatu eta inguruko zelula endodermikoek ordezkatzen dituzte: helduetan epitelio osoa endodermikoa da (kanpotik ez da ikusten, barnetik bai).]] Hala ere, hirukiaren aztarna beti geratzen da, eta garrantzi kliniko handia du (ureter zuloak goiko mugan, [[u:kirurgian eta sondak jartzean]]).',
          beat: 4,
          notes: ['w15/2.3/p11/s1-s6'],
        },
        {
          head: 'Urakoa → erdiko zilbor-lotailua',
          text: '[[endo:Urakoa]] (alantoidea zena) gernu maskuriaren erpinetik aurreko hormatik zilborreraino igotzen da: [[k:erdiko zilbor-lotailua]], gernu maskuria eusten duena.',
          beat: 5,
          notes: ['w15/2.3/p12/s1-s5'],
        },
      ],
      exam: [
        'Giltzurrunen igoera pasiboa (enbrioia zuzendu + atal lunbarra hazi): ureterrak gorantz eta atzeko horman fusionatu, hodi mesonefrikoak beherantz.',
        'Atzeko horman hiruki formako trigonoa (jatorri mesodermikoa, hodi mesonefrikoetatik; goiko muturretan ureter zuloak). Helduetan epitelio endodermikoak ordezkatzen du, baina aztarna geratzen da.',
        'Erdiko zilbor-lotailua (urakotik / alantoideatik): gernu maskuriaren erpinetik zilborrera, maskuria eusten.',
      ],
      ask: [
        ['Nondik dator trigonoa eta zer gertatzen zaio haren epitelioari helduan?', 'Hodi mesonefrikoetatik (mesodermoa); garapenean zelula mesodermikoak endekatu eta endodermikoek ordezkatzen dituzte, baina hirukiaren aztarna geratzen da.'],
      ],
      figures: [
        { file: 'irudia-17.jpg', caption: 'Trigonoaren eraketa maskuriaren atzeko horman: hodi mesonefrikoa (morea) behera eta ureterrak gora askatuz.' },
        { file: 'irudia-18.jpg', caption: 'Gernu maskuriaren atzeko ikuspegia: giltzurruna gora, gonada behera, ureterra luzatzen, sinu urogenitala eta ondestea.' },
        { file: 'irudia-16.jpg', caption: 'Aurreko abdomen horma barrutik: erdiko zilbor-tolespena (urakoa) eta zilbor-tolespen mediala.' },
      ],
    },

    // ——————————————————————————————— 2.4 · uretra ———————————————————————————————
    {
      kind: 'slide',
      id: 'uretra',
      section: '2.4',
      title: 'Uretra: emakumea eta gizona',
      stage: 'uretra',
      lead: '[[endo:Uretra]] atal pelbianotik sortzen da. Emakumeetan laburra da ([[n:4]] cm) eta baginaren bestibuluan amaitzen da; gizonetan zakilean luzatzen da ([[endo:zakil uretra]]), baina [[k:ildo koronarioraino]] bakarrik.',
      steps: [
        {
          head: 'Atal pelbianotik uretra',
          text: 'Trenkadatzea amaituta, sinu urogenitalean hiru atal daude: gernu maskuria, [[endo:atal pelbianoa]] (uretra atala, estuagoa) eta falo atala. Atal pelbianotik sortzen da [[endo:uretra]] (emakumeetan askoz laburragoa).',
          beat: 0,
          notes: ['w15/2.4/p3/s1-s4', 'w15/2.4/p4/s1-s8'],
        },
        {
          head: 'Emakumea: laburra (~4 cm) eta guruinak',
          text: 'Emakumeetan aurrean gernu maskuria eta uretra, eta dortsalean bagina. Uretra laburra da ([[n:4]] cm gutxi gorabehera) eta [[endo:bagina bestibulura]] drainatzen du. [[n:3.]] hilabetearen bukaeran ebaginazioetatik [[k:guruin uretralak eta parauretralak]].',
          beat: 1,
          notes: ['w15/2.4/p5/s1-s4'],
        },
        {
          head: 'Kanpoko zuloa baginaren bestibuluan',
          text: 'Emakumeetan uretraren [[k:kanpoko zuloa]] [[endo:baginaren bestibuluan]] amaitzen da (geruza endodermikoko sinu urogenitalean), nondik gernua kanporatzen den.',
          beat: 2,
          notes: ['w15/2.4/p7/s1-s2'],
        },
        {
          head: 'Gizona: zakil uretra eta prostata',
          text: 'Gizonetan uretra zakilaren barnean sartu eta luzatzen da ([[u:hiru atal: uretra prostatikoa, mintzezko uretra]] eta [[endo:zakil-uretra]], zatirik luzeena). [[n:3.]] hilabetearen bukaeran ebaginaziotik [[k:prostata]] (sistema genitaleko guruinik handiena).',
          beat: 3,
          notes: ['w15/2.4/p6/s1-s6'],
        },
        {
          head: 'Zakil uretra ildo koronarioraino',
          text: 'Gizonetan zakil-uretra ez da muturrera heltzen: [[k:ildo koronariora]] heltzen da (haren aurrean [[ekto:glandea]]). Beraz, kanpoko zulo berri bat eratu behar da.',
          beat: 4,
          notes: ['w15/2.4/p8/s1-s5'],
        },
      ],
      exam: [
        'Uretra atal pelbianotik sortzen da. Emakumean: laburra (~4 cm), baginaren bestibuluan amaitzen da; 3. hilabete bukaeran guruin uretralak eta parauretralak.',
        'Gizonean: zakilean luzatzen da (prostatikoa, mintzezkoa, zakil-uretra — luzeena), 3. hilabete bukaeran prostata; zakil-uretra ildo koronarioraino bakarrik heltzen da.',
      ],
      ask: [
        ['Non amaitzen da zakil-uretra eta zergatik behar da kanpoko zulo berri bat?', 'Ildo koronarioraino bakarrik heltzen da (glandearen aurretik); ez du muturrean kanporatzeko zulorik.'],
      ],
      figures: [
        { file: 'irudia-19.jpg', caption: 'Goian: sinu urogenitalaren hiru atalak (gernu-maskuria, uretra-atala, falo-atala); behean: emakumearen (♀, uretra laburra eta bagina-bestibulua) eta gizonaren (♂, zakil-uretra) arteko aldea.' },
      ],
    },

    // ——————————————————————————————— 2.4 · zakil-uretra ———————————————————————————————
    {
      kind: 'slide',
      id: 'zakil-uretra',
      section: '2.4',
      title: 'Kanpoko uretra-zuloa, hobi nabikularra eta prepuzioa',
      stage: 'zakil-uretra',
      lead: 'Glandearen muturretik [[ekto:kordoi ektodermiko]] bat barneratzen da uretrarekin kontaktatu arte; hustutzean [[ekto:kanpoko uretra-zuloa]] eta [[ekto:hobi nabikularra]] sortzen ditu. Alboko trenkadetatik [[ekto:prepuzioa]].',
      steps: [
        {
          head: 'Ildo koronarioa eta glandeko muga',
          text: 'Zakilaren gorputzaren eta [[ekto:glandearen]] artean [[k:ildo koronarioa]] dago; [[endo:uretra]] hortaraino iristen da eta ez du kanporatzeko zulorik.',
          beat: 0,
          notes: ['w15/2.4/p9/s1-s3'],
        },
        {
          head: 'Kordoi ektodermikoa barnerantz',
          text: 'Glandearen muturreko geruza ektodermikotik [[ekto:kordoi ektodermiko]] (trenkada) bat barnerantz sartzen da, uretrarekin kontaktatu arte.',
          beat: 1,
          notes: ['w15/2.4/p9/s4-s5'],
        },
        {
          head: 'Kordoia hustu → kanpoko uretra-zuloa',
          text: 'Kordoia hustu eta hodi bihurtzen da: muturrean [[ekto:kanpoko uretra-zuloa]] eratzen da, eta [[endo:uretra]] kordoiaren barneko muturrarekin fusionatzen da.',
          beat: 2,
          notes: ['w15/2.4/p9/s6-s8'],
        },
        {
          head: 'Hobi nabikularra (epitelio ektodermikoa)',
          text: 'Ektodermotik datorren hodia zabaldu eta [[ekto:hobi nabikularra]] eratzen da (bertan kanpoko uretra-zuloa). Hodi endodermikoen kanpoko atala [[ekto:ektodermikoa]] da (ahoan bezala), errazago erregeneratzen delako (irudietan endodermoa horiz, ektodermoa urdinez).',
          beat: 3,
          notes: ['w15/2.4/p9/s9-s11', 'w15/2.4/p10/s1', 'w15/2.4/p11/s1-s3', 'w15/2.4/p13/s1'],
        },
        {
          head: 'Prepuzioa',
          text: 'Glandearen inguruko larruazal ektodermikoan alboko trenkadak barneratu, xixkuak eratu eta irekitzen dira: glandeari babesa ematen dion [[ekto:prepuzioa]].',
          beat: 4,
          notes: ['w15/2.4/p12/s1-s3'],
        },
      ],
      exam: [
        'Glandearen muturreko ektodermotik kordoi ektodermikoa barneratu → uretrarekin kontaktatu eta hustu → kanpoko uretra-zuloa eta hobi nabikularra.',
        'Kanpoko atala ektodermikoa da (errazago erregeneratzen delako). Glandearen inguruko alboko trenkadak irekitzean → prepuzioa.',
      ],
      ask: [
        ['Nondik sortzen dira hobi nabikularra eta gizonezkoen kanpoko uretra-zuloa?', 'Glandearen muturretik barneratu eta hustutzen den kordoi ektodermikotik (jatorri ektodermikoa).'],
        ['Nola eratzen da prepuzioa?', 'Glandearen inguruko larruazal ektodermikoan alboko trenkadak sartu, xixkuak eratu eta irekitzean.'],
      ],
      figures: [
        { file: 'irudia-20.jpg', caption: 'Glandean kanpoko uretra-zuloaren eta prepuzioaren eraketa: zakil-uretra (horia, endodermoa), kordoi ektodermikoa (urdina), kanpoko uretra-zuloa, hobi nabikularra eta prepuzioa.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-3', recap: 'r-3' },
  ],
};
