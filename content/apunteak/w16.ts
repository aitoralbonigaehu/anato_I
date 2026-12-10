import type { Deck } from './types';

/**
 * Topic 16 (urogenital system: gonads, genital ducts, descent and external genitalia) as study slides.
 * Source: content/notes-text/w16.ts. Every citable sentence cited; zero invented numbers.
 * All 20 figures from public/apunteak/16/ are used beside their matching slides.
 */
export const DECK_16: Deck = {
  week: 16,
  title: 'Sistema urogenitala: gonadak',
  sections: [
    { number: '1', title: 'Sarrera' },
    { number: '2', title: 'Gonaden garapena mesonefrosetan' },
    { number: '2.1', title: 'Hozi zelulen garapena' },
    { number: '3', title: 'Desberdintzapen aroa' },
    { number: '3.1', title: 'Arren desberdintzapena' },
    { number: '3.2', title: 'Gonaden ezberdintze-prozesua arretan' },
    { number: '3.3', title: 'Gonaden ezberdintze-prozesua emeetan' },
    { number: '3.4', title: 'Hodien bereizketa: emeen kasuan' },
    { number: '4', title: 'Gonaden kokapen aldaketak (jaisketa)' },
    { number: '4.1', title: 'Arretan' },
    { number: '4.2', title: 'Emeetan' },
    { number: '5', title: 'Kanpo genitalen ezberdindu gabeko garaia' },
    { number: '6', title: 'Kanpo genitalen ezberdintzea' },
    { number: '6.1', title: 'Emeetan' },
    { number: '6.2', title: 'Arretan' },
  ],
  items: [
    // ——————————————————————————————— 1 · sarrera ———————————————————————————————
    {
      kind: 'slide',
      id: 'sarrera',
      section: '1',
      title: 'Gonadak, hodiak, jaisketa eta kanpo genitalak',
      stage: 'sarrera',
      lead: '[[gonad:Gonadak]] mesonefrosaren aurreko aldean garatzen dira, gandor urogenitalean ([[gonad:gandor gonadala]]). Ondoren [[wolff:hodi mesonefrikoa]] eta [[muller:hodi paramesonefrikoa]] garatzen dira, gonadak jaisten dira eta [[kanpo:kanpo genitalak]] eratzen dira.',
      steps: [
        {
          head: 'Gandor urogenitaletik gandor gonadalera',
          text: '[[gonad:Gonadak]] mesonefrosaren aurreko aldean garatzen dira. Hasieran desberdindu gabe elkarrekin daude (gandor urogenitala sortuz), eta garapenean bitan bereizten dira: gandor urinarioa eta [[gonad:gandor gonadala]] (gai honetakoa).',
          beat: 0,
          notes: ['w16/1/p3/s1-s4'],
        },
        {
          head: 'Bi hodi urogenitalak',
          text: 'Ondoren bi hodi urogenitalak garatzen dira: [[wolff:hodi mesonefrikoa]] (sakro aldean garatu eta ondoren pelbira jaitsi behar du) eta [[muller:hodi paramesonefrikoa]].',
          beat: 1,
          notes: ['w16/1/p3/s5', 'w16/1/p4/s1'],
        },
        {
          head: 'Jaisketa eta kanpo genitalak',
          text: 'Garapenaren ostean, [[gonad:gonadak]] jaitsi egin behar dira, eta azkenik [[kanpo:kanpoko genitalak]] garatzen dira.',
          beat: 2,
          notes: ['w16/1/p3/s6'],
        },
      ],
      exam: [
        'Gonadak mesonefrosaren aurrean garatzen dira: gandor urogenitala → gandor urinarioa + gandor gonadala.',
        'Ondoren: bi hodi (mesonefrikoa eta paramesonefrikoa) → gonaden jaisketa → kanpo genitalak.',
      ],
      ask: [
        ['Non garatzen dira gonadak eta zer bi gandorretan bereizten da gandor urogenitala?', 'Mesonefrosaren aurreko aldean; gandor urinarioan eta gandor gonadalean.'],
      ],
      figures: [
        { file: 'irudia-15.jpg', caption: 'Gonada desberdindu gabea, mesonefrosaren hodixkak, hodi mesonefrikoa, hodi paramesonefrikoa, gubernakuluma eta sinu urogenitala.' },
      ],
    },

    // ——————————————————————————————— 2.1 · hozi-zelulak ———————————————————————————————
    {
      kind: 'slide',
      id: 'hozi-zelulak',
      section: '2.1',
      title: 'Hasierako hozi zelulen bidaia',
      stage: 'hozi-zelulak',
      lead: '[[n:3.]] astean alantoidetik hurbileko [[hozi:bitelo zakuaren endodermoko]] zelulak bereizten dira ([[hozi:hasierako hozi zelulak]]). Alantoidea gida hartuta, atzeko hestetik eta mesotik [[gonad:gonada gandorretara]] iristen dira [[n:6.]] asterako.',
      steps: [
        {
          head: '3. astetik 6. astera',
          text: '[[hozi:Hasierako hozi zelulak]] [[n:3.]] astetik [[n:6.]] astera garatzen dira: [[n:3.]] astean heltze prozesua hasten da, baina [[n:6.]] astera arte ez dira gandor genitalera heltzen. Alantoidesetik hurbil bereizten direnez, alantoidea jarraituz enbrioi barnera sartzen dira.',
          beat: 0,
          notes: ['w16/2.1/p3/s1', 'w16/2.1/p4/s1-s2', 'w16/2.1/p5/s1'],
        },
        {
          head: 'Bitelo zakuaren endodermotik',
          text: '[[n:3.]] astean, alantoidesetik hurbil dauden [[k:bitelo zakuaren endodermoko]] zelulak bereizten hasten dira: [[hozi:hasierako hozi zelulak]] (gero zelula genitalak bilakatuko dira).',
          beat: 1,
          notes: ['w16/2.1/p6/s1'],
        },
        {
          head: 'Bidea: alantoidea → atzeko hestea → mesenterioa → gonadak',
          text: 'Enbrioirantz sartzen dira: lehenik [[k:alantoidea]] gida bezala, ondoren [[k:atzeko hestea]], eta azkenik atzeko hestearen atzeko [[k:mesenterioa]] (mesoa) zeharkatuz gonadetarantz (gandor urogenitaletan). [[n:6.]] asterako gandor genitalera iristen dira.',
          beat: 2,
          notes: ['w16/2.1/p6/s2', 'w16/2.1/p8/s1'],
        },
      ],
      exam: [
        'Hasierako hozi zelulak (3. astea): alantoidetik hurbileko bitelo zakuaren endodermotik.',
        'Bidaia (3.–6. asteak): alantoidea (gida) → atzeko hestea → atzeko hestearen atzeko mesenterioa → gandor genitala (6. asterako).',
      ],
      ask: [
        ['Nondik sortzen dira hasierako hozi zelulak eta zein bide egiten dute?', 'Bitelo zakuaren endodermotik (alantoidetik hurbil, 3. astean); alantoidea gida → atzeko hestea → atzeko mesenterioa → gandor genitala (6. asterako).'],
      ],
      figures: [
        { file: 'irudia-1.jpg', caption: 'Ezkerrean: bitelo-zakua, alantoidea eta hasierako hozi-zelulak; eskuinean: atzeko hestearen eta mesoaren bidez gandor genitalera (mesonefrosaren ondoan) iristen.' },
      ],
    },

    // ——————————————————————————————— 2.1 · desberdindu-gabea ———————————————————————————————
    {
      kind: 'slide',
      id: 'desberdindu-gabea',
      section: '2.1',
      title: 'Desberdindu gabeko gonada (6.–7. asteak)',
      stage: 'desberdindu-gabea',
      lead: 'Gonadaren epitelioa loditu eta [[gonad:hasierako sexu kordoiak]] muinerantz sartzen dira. [[n:6.–7.]] asteak [[k:desberdindu gabeko aroa]] dira (morfologikoki berdinak, genetikoki XX/XY); [[n:7.]] astetik desberdintzen dira.',
      steps: [
        {
          head: 'Epitelioa loditu → hasierako sexu kordoiak',
          text: 'Hozi zelulak iritsi ondoren gonadaren epitelioa loditu egiten da, eta bertatik beste zelula batzuk gonadaren muinerantz sartzen dira [[gonad:hasierako sexu kordoiak]] eratuz (berdinak sexu bietan).',
          beat: 0,
          notes: ['w16/2.1/p7/s1-s2'],
        },
        {
          head: 'Desberdindu gabeko aroa (6.–7. asteak)',
          text: '[[n:6.]] eta [[n:7.]] astearen tartea [[k:desberdindu gabeko aroa]] da: aldaketak sexu bietan berdin gertatzen dira — [[k:morfologikoki berdinak]], baina [[k:genetikoki]] (XX eta XY) ez.',
          beat: 1,
          notes: ['w16/2.1/p9/s1-s3'],
        },
        {
          head: '7. astetik desberdintzapena; sexua fekundazioan',
          text: '[[n:7.]] astean, zelula germinalak gonadetara iritsi direnean, gonadak desberdintzen hasten dira (arren eta emeen ezaugarri sexualak). Hala ere, [[k:sexua fekundazioan]] determinatzen da.',
          beat: 2,
          notes: ['w16/2.1/p10/s1-s2', 'w16/2.1/p11/s1'],
        },
      ],
      exam: [
        'Gonadaren epitelioa loditu → hasierako sexu kordoiak muinerantz (berdinak sexu bietan).',
        '6.–7. asteak: desberdindu gabeko aroa (morfologikoki berdin, genetikoki XX/XY). 7. astetik desberdintzapena; sexua fekundazioan determinatzen da.',
      ],
      ask: [
        ['Noiz determinatzen da sexua eta noiz hasten dira gonadak morfologikoki desberdintzen?', 'Sexua fekundazioan determinatzen da; gonadak 7. astetik aurrera desberdintzen dira (6.–7. asteak desberdindu gabeko aroa dira).'],
      ],
      figures: [
        { file: 'irudia-2.jpg', caption: 'Goian: hasierako hozi-zelulak, epitelioa, hasierako sexu-kordoiak, hodi mesonefrikoa eta paramesonefrikoa; behean: gonadak, mesonefrosa, bi hodiak eta sinu urogenitala.' },
      ],
    },

    // ——————————————————————————————— 2.1 · muller-hodia ———————————————————————————————
    {
      kind: 'slide',
      id: 'muller-hodia',
      section: '2.1',
      title: 'Hodi paramesonefrikoa (Müller hodia)',
      stage: 'muller-hodia',
      lead: '[[muller:Hodi paramesonefrikoa]] (Müller) bilaterala da eta [[wolff:hodi mesonefrikoaren]] aurre-alboan kokatzen da (sistema genitalekoa, ez gernu sistemakoa): goian zelomara irekita, behean [[endo:tuberkulu paramesonefrikoan]] batera (fusionatu gabe).',
      steps: [
        {
          head: 'Mesonefrikoaren aurre-lateralean (genitala)',
          text: '[[muller:Hodi paramesonefrikoa]] (Müller hodia) mesonefrosaren barnean kokatzen da, [[wolff:hodi mesonefrikoaren]] aurre-lateralean. Ez du gernu sisteman parte hartzen, [[k:sistema genitalean]] bai.',
          beat: 0,
          notes: ['w16/2.1/p12/s1', 'w16/2.1/p13/s1-s2'],
        },
        {
          head: 'Mesonefrikoaren gainetik pasatzen',
          text: 'Apunteetako irudian paramesonefrikoa urdinez eta mesonefrikoa gorriz daude. [[muller:Hodi paramesonefrikoak]] [[wolff:mesonefrikoen]] gainetik pasatzen dira (une honetan mesonefrosa endekatzen hasita dago, metanefrosa eratzeko).',
          beat: 1,
          notes: ['w16/2.1/p13/s3-s4'],
        },
        {
          head: 'Bilaterala; goian zelomara irekita',
          text: 'Egitura bilaterala da (eskuinekoa eta ezkerrekoa). Goikaldean (gonaden gainetik) [[k:barneko zelomara / abdomen barrunbera irekita]] dago — hortik [[muller:Falopioren tronpak]] garatuko dira (eta erraz identifikatzen da).',
          beat: 2,
          notes: ['w16/2.1/p14/s1', 'w16/2.1/p15/s1', 'w16/2.1/p18/s1'],
        },
        {
          head: 'Behean: tuberkulu paramesonefrikoa (fusionatu gabe)',
          text: 'Beherantz eta alde medialerantz abiatuta, bi hodiak [[endo:sinu urogenitalaren atzeko horman]] batzen dira ([[k:fusionatu gabe]], hasieran trenkada batekin bereizita), [[endo:tuberkulu paramesonefrikoa / goragune urogenitala]] eratuz.',
          beat: 3,
          notes: ['w16/2.1/p16/s1-s2', 'w16/2.1/p17/s1-s2'],
        },
      ],
      exam: [
        'Hodi paramesonefrikoa (Müller): bilaterala, hodi mesonefrikoaren aurre-alboan eta gainetik pasatuz; sistema genitalekoa (ez gernu sistemakoa).',
        'Goian barneko zelomara irekita (→ Falopioren tronpak); behean erdialderantz eta sinu urogenitalaren atzeko horman batera, fusionatu gabe (trenkada tartean) → tuberkulu paramesonefrikoa.',
      ],
      ask: [
        ['Non irekitzen da hodi paramesonefrikoa goian eta non amaitzen da behean?', 'Goian barneko zelomara (abdomen barrunbera) irekita dago; behean sinu urogenitalaren atzeko horman batera (tuberkulu paramesonefrikoa), hasieran fusionatu gabe.'],
      ],
      figures: [
        { file: 'irudia-15.jpg', caption: 'Hodi paramesonefrikoa (urdinez) hodi mesonefrikoaren (gorriz) aurre-alboan eta gainetik pasatuz sinu urogenitalera.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-1', recap: 'r-1' },

    // ——————————————————————————————— 3.1 · barrabila ———————————————————————————————
    {
      kind: 'slide',
      id: 'barrabila',
      section: '3.1',
      title: 'Arren desberdintzapena: barrabila',
      stage: 'barrabila',
      lead: '[[n:7.]] astetik kordoiak epiteliotik askatu eta [[gonad:muin kordoiak]] dira, gainean [[gonad:tunika albuginea]]. Hiloan [[gonad:barrabil sarea]] (rete testis), [[n:8.]] astean [[k:Leydig]] (testosterona), [[n:4.]] hilabetean [[k:Sertoli]] (AMH) eta pubertaroan [[gonad:hodixka seminiferoak]].',
      steps: [
        {
          head: '7. astetik: muin kordoiak',
          text: '[[n:7.]] astetik aurrera hasierako kordoiak epiteliotik askatu eta muinera sartzen dira: [[gonad:muin kordoiak]] izena hartzen dute.',
          beat: 0,
          notes: ['w16/3.1/p3/s1', 'w16/3.1/p4/s1', 'w16/3.1/p4/s3'],
        },
        {
          head: 'Tunika albuginea',
          text: 'Epitelioa loditu egiten da eta muin kordoien gainean [[gonad:tunika albuginea]] izena hartzen du.',
          beat: 1,
          notes: ['w16/3.1/p4/s2'],
        },
        {
          head: 'Barrabil sarea (rete testis) eta barrabil kordoiak',
          text: 'Muin kordoiak barrabilaren hiloan findu eta sare bat eratzen dute: [[gonad:barrabil sarea / rete testis]] (pareko hodixka mesonefrikoekin komunikatzen ditu). [[n:4.]] hilabetean muin kordoiek [[k:ferra forma]] hartzen dute ([[gonad:barrabil kordoiak]]).',
          beat: 2,
          notes: ['w16/3.1/p4/s4-s5', 'w16/3.1/p10/s1'],
        },
        {
          head: 'Sertoli zelulak (4. hilabetea)',
          text: 'Kordoien artean zelula desberdinak garatzen dira: [[n:4.]] hilabeterako [[gonad:Sertoli zelulak]], bi funtzio nagusirekin: [[k:euspen zelulak]] eta [[k:espermatozoideen ekoizpenaren erregulatzaileak]].',
          beat: 3,
          notes: ['w16/3.1/p9/s1', 'w16/3.1/p10/s4-s5'],
        },
        {
          head: 'Leydig zelula interstizialak (8. astea)',
          text: '[[n:8.]] astean barrabil kordoien artean [[k:Leydig zelula interstizialak]] agertzen dira: funtzio nagusia [[k:testosterona]] ekoiztea da.',
          beat: 4,
          notes: ['w16/3.1/p11/s1'],
        },
        {
          head: 'Pubertaroan hodixka seminiferoak; AMH → Müller endekatu',
          text: 'Pubertarora arte trinkoak dira; pubertaroan bakuolizatu eta [[gonad:hodixka seminiferoak]] bihurtzen dira (espermatozoideen ekoizpena). Sertoli zelulen [[k:hormona anti-Müllerianoaren]] eraginez [[x:hodi paramesonefrikoa endekatzen]] da, [[n:bi]] aztarna utziz: [[muller:prostataren utrikulua]] (zakuondo txikia) eta [[muller:barrabil apendizea]] (bihurtu/tortzionatu daiteke mina emanez, baina ez da barrabilaren bihurketa eta farmakoekin kentzen da).',
          beat: 5,
          notes: ['w16/3.1/p10/s2-s3', 'w16/3.1/p12/s1', 'w16/3.1/p13/s1-s3'],
        },
      ],
      exam: [
        '7. astetik: muin kordoiak + tunika albuginea + barrabil sarea (rete testis). 4. hilabetean ferra formako barrabil kordoiak → pubertaroan bakuolizatu: hodixka seminiferoak.',
        '8. astean Leydig zelula interstizialak (testosterona). 4. hilabeterako Sertoli zelulak (euspena, espermatozoideak erregulatu, AMH).',
        'AMH → hodi paramesonefrikoa endekatu: 2 aztarna (prostataren utrikulua eta barrabil apendizea).',
      ],
      ask: [
        ['Zer hormona ekoizten dituzte Leydig eta Sertoli zelulek, eta noiz agertzen dira?', 'Leydig zelulek testosterona (8. astean); Sertoli zelulek hormona anti-Müllerianoa (4. hilabeterako), hodi paramesonefrikoa endekatzen duena.'],
        ['Noiz bihurtzen dira barrabil kordoiak hodixka seminifero?', 'Pubertaroan, ferra formako kordoi trinkoak bakuolizatzen direnean.'],
      ],
      figures: [
        { file: 'irudia-3.jpg', caption: 'Barrabilaren garapena: muin-kordoiak, tunika albuginea, barrabil-sarea (rete testis), barrabil-kordoiak, hodixka mesonefrikoak (eferenteak) eta hodi paramesonefrikoa.' },
      ],
    },

    // ——————————————————————————————— 3.1 · hiloa ———————————————————————————————
    {
      kind: 'slide',
      id: 'hiloa',
      section: '3.1',
      title: 'Barrabilaren hiloa eta sistema heldua',
      stage: 'hiloa',
      lead: '[[k:Hiloa]] organo askotan dagoen atal finagoa da, nondik arteriak, zainak, nerbioak eta hodi linfatikoak pasatzen diren; barrabilean ez da hain estua eta hortik espermatozoideak irteten dira.',
      steps: [
        {
          head: 'Hiloa: egitura anatomiko orokorra',
          text: '[[k:Hiloa]] (edo lepoa) errai askok (birikak, giltzurrunak, giltzurrungaineko guruinak…) duten atal finagoa da: hortik pasatzen dira egiturara doazen arteriak, nerbioak eta hodi linfatikoak, eta ateratzen diren zainak eta nerbioak. Barrabilean ez da hain estua eta bertatik espermatozoideak ateratzen dira; egitura gehiago bereizten da behin betikoa eratu arte.',
          beat: 0,
          notes: ['w16/3.1/p5/s1-s2', 'w16/3.1/p6/s1', 'w16/3.1/p7/s1-s2', 'w16/3.1/p8/s1'],
        },
        {
          head: 'Semen xixkua, hodi deferentea eta barrabil trenkada',
          text: '[[wolff:Semen xixkua]] eta [[wolff:hodi deferentea]] elkartu eta prostataren bidez uretrara isurtzen dute likido seminala. Barrabilen artean [[k:barrabil trenkada]] dago, barrabil bakoitza bere atalean mantenduz.',
          beat: 1,
          notes: ['w16/3.1/p14/s1-s2'],
        },
      ],
      exam: [
        'Hiloa: organoetara sartu/irteten diren arteriak, zainak, nerbioak eta hodi linfatikoen pasabidea; barrabilean espermatozoideak irteten dira.',
        'Semen xixkua + hodi deferentea → prostataren bidez uretrara; barrabil trenkadak bi barrabilak bereizten ditu.',
      ],
      ask: [
        ['Zer pasatzen da hilo batetik eta zer berezitasun du barrabilaren hiloak?', 'Arteriak, zainak, nerbioak eta hodi linfatikoak; barrabilean ez da hain estua eta hortik espermatozoideak ateratzen dira.'],
      ],
      figures: [
        { file: 'irudia-4.jpg', caption: 'Gizonezkoaren pelbisaren ebaketa sagitala: gernu-maskuria, prostata, hodi deferentearen anpulua, zakilaren uretra eta eskrotoko trenkada.' },
      ],
    },

    // ——————————————————————————————— 3.2 · hodi-genitalak-arrak ———————————————————————————————
    {
      kind: 'slide',
      id: 'hodi-genitalak-arrak',
      section: '3.2',
      title: 'Hodi genitalak arretan (Wolff eratorriak)',
      stage: 'hodi-genitalak-arrak',
      lead: '[[wolff:Hodixka epigenitalak]] → [[wolff:hodixka eferenteak]]; [[wolff:paragenitalak]] → [[wolff:paradidimoa]] (aztarna). [[wolff:Hodi mesonefrikoa]] → [[wolff:epididimoa]] → [[wolff:hodi deferentea]] (+ [[wolff:semen xixkua]] → [[wolff:hodi isurlea]] → uretra prostatikoa).',
      steps: [
        {
          head: 'Hodixka epigenitalak → hodixka eferenteak',
          text: 'Barrabilaren goikaldeko hodixka mesonefrikoak ([[wolff:hodixka epigenitalak]]) → [[wolff:hodixka eferenteak]], [[gonad:barrabil sarea]] eta [[wolff:hodi deferentearen]] arteko komunikazioa (espermatozoideak seminifero → sarea → eferenteak → deferentea → uretra prostatikoa).',
          beat: 1,
          notes: ['w16/3.2/p3/s1-s5'],
        },
        {
          head: 'Hodixka paragenitalak → paradidimoa',
          text: 'Barrabilaren alde kaudaleko hodixka mesonefrikoak ([[wolff:hodixka paragenitalak]]) [[u:ez dira kontaktuan egongo rete testis-arekin]], garapenean endekatu eta aztarna txiki bat uzten dute: [[wolff:paradidimoa]] (epididimoaren eta barrabilaren artean, funtzio handirik gabe).',
          beat: 2,
          notes: ['w16/3.2/p4/s1-s3'],
        },
        {
          head: 'Epididimoa',
          text: 'Hodixka eferenteen jarraipena [[wolff:epididimoa]] da (barrabilaren alde kaudaletik): hodi oso bihurritua, bertan [[k:espermatozoideen heltze prozesua]] gertatzen da.',
          beat: 3,
          notes: ['w16/3.2/p5/s1'],
        },
        {
          head: 'Hodi deferentea',
          text: 'Epididimoaren jarraian [[wolff:hodi mesonefrikotik]] datorren [[wolff:hodi deferentea]] dago: luzea, leuna eta zuzena; prostata barneko uretra atalean amaitzen da.',
          beat: 4,
          notes: ['w16/3.2/p6/s1-s2'],
        },
        {
          head: 'Semen xixkua eta hodi isurlea',
          text: 'Hodi deferentearen muturrean (prostatatik oso hurbil) kimu txiki bat sortzen da: [[wolff:semen xixkua]] (simetrikoak, eskuinekoa eta ezkerrekoa; likido seminala aberasten duen guruina). Biak [[endo:uretra prostatikora]] eta hortik zakil uretrara pasatzen dira. [[u:Hodi deferentea eta semen xixkua elkartzean hodi isurlea eratzen da.]]',
          beat: 5,
          notes: ['w16/3.2/p7/s1-s6'],
        },
      ],
      exam: [
        'Hodixka epigenitalak (goian) → hodixka eferenteak (rete testis ↔ epididimoa). Hodixka paragenitalak (behean) → paradidimoa (aztarna).',
        'Hodi mesonefrikoa (Wolff) → epididimoa (oso bihurritua, heltzea) → hodi deferentea (luzea, leuna, zuzena) + semen xixkua (simetrikoak) → hodi isurlea → uretra prostatikoa.',
      ],
      ask: [
        ['Zer bihurtzen dira hodixka epigenitalak eta paragenitalak arretan?', 'Epigenitalak hodixka eferenteak bihurtzen dira; paragenitalak endekatu eta paradidimoa (aztarna) uzten dute.'],
      ],
      figures: [
        { file: 'irudia-5.jpg', caption: 'Ezkerrean: hodixka epigenitalak, paragenitalak, barrabil-sarea eta hodi mesonefrikoa; eskuinean: hodixka eferenteak, epididimoa, paradidimoa, hodi deferentea, semen-xixkua, barrabil-apendizea eta prostataren utrikulua.' },
      ],
    },

    // ——————————————————————————————— 3.2 · semen-bidea ———————————————————————————————
    {
      kind: 'slide',
      id: 'semen-bidea',
      section: '3.2',
      title: 'Semen bidea eta Müller aztarnak (heldua)',
      stage: 'semen-bidea',
      lead: 'Semen bidea: [[gonad:tubulu seminiferoak]] → [[gonad:sarea]] → [[wolff:hodi eferenteak]] → [[wolff:epididimoa]] → [[wolff:hodi deferentea]] (+ semen xixkua → hodi isurlea) → uretra prostatikoa → mintzezkoa → zakil uretra. Müller aztarnak: [[muller:barrabil apendizea]] eta [[muller:prostataren utrikulua]].',
      steps: [
        {
          head: 'Semen bidea ordenan',
          text: 'Espermatozoideak [[gonad:tubulu seminiferoetan]] eratu → [[gonad:barrabil sarea]] → [[wolff:hodi eferenteak]] → [[wolff:epididimoa]] (metatu) → [[wolff:hodi deferentea]] → uretra prostatikoa.',
          beat: 0,
          notes: ['w16/3.2.1/p2/s1-s5'],
        },
        {
          head: 'Hodi paramesonefrikoaren bi aztarnak (laranjaz)',
          text: 'Testosterona eta hormona antimüllerianoagatik [[muller:hodi paramesonefrikoa]] endekatzean [[n:bi]] aztarna geratzen dira (irudietan laranjaz; mesonefrikoarenak urdinez): [[muller:barrabil apendizea]] (barrabilaren goiko aldean, funtzio gabekoa) eta [[muller:prostataren utrikulua]] (prostata barnean, bi semen bideen arteko zaku itsua).',
          beat: 1,
          notes: ['w16/3.2.1/p2/s6-s7', 'w16/3.2.1/p3/s1', 'w16/3.2.1/p4/s1', 'w16/3.2.1/p5/s1-s2'],
        },
        {
          head: 'Helduan: eskrotoa eta iztai hodia',
          text: 'Helduetan [[gonad:barrabilak]] eskrotoan daude, [[wolff:epididimoa]] gainean. [[wolff:Hodi deferentea]] bertatik atera eta [[gub:iztai hoditik]] (kordoi sexuala pasatzeko) barrunbe pelbikora doa.',
          beat: 2,
          notes: ['w16/3.2.1/p6/s1', 'w16/3.2.1/p7/s1-s2'],
        },
        {
          head: 'Prostata, semen xixkuak eta uretratik kanpora',
          text: 'Prostataren gainean gernu maskuria dago, eta atzeko horman [[wolff:semen xixkuak]] (eskuinekoa eta ezkerrekoa). Hodi deferentea + semen xixkua → [[wolff:hodi isurlea]] → uretra prostatikoa → mintzezko uretra → zakil uretra → kanpoko uretra zuloa.',
          beat: 3,
          notes: ['w16/3.2.1/p7/s3-s5'],
        },
      ],
      exam: [
        'Semen bidea: tubulu seminiferoak → barrabil sarea → hodixka eferenteak → epididimoa → hodi deferentea (+ semen xixkua → hodi isurlea) → uretra prostatikoa → mintzezkoa → zakil uretra.',
        'Hodi paramesonefrikoaren 2 aztarnak arretan (laranjaz): barrabil apendizea (goian) eta prostataren utrikulua (prostata barnean, zaku itsua).',
      ],
      ask: [
        ['Zeintzuk dira hodi paramesonefrikoaren bi aztarnak gizonezkoan?', 'Barrabil apendizea (barrabilaren goiko muturrean) eta prostataren utrikulua (prostata barnean, bi semen bideen arteko zaku itsua).'],
      ],
      figures: [
        { file: 'irudia-5.jpg', caption: 'Semen bidea eta aztarnak: laranjaz hodi paramesonefrikoaren aztarnak (barrabil-apendizea eta prostataren utrikulua); urdinez Wolff eratorriak.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-2', recap: 'r-2' },

    // ——————————————————————————————— 3.3 · obarioa ———————————————————————————————
    {
      kind: 'slide',
      id: 'obarioa',
      section: '3.3',
      title: 'Emeen desberdintzapena: obarioa',
      stage: 'obarioa',
      lead: '[[n:7.]] astetik [[x:hasierako sexu kordoiak]] muinean endekatzen dira; epitelioa loditu eta [[gonad:kortex kordoien]] bigarren belaunaldia sortzen du. [[n:4.]] hilabetean zelulak askatu ([[gonad:folikulu zelulak]]) eta [[n:5.]] hilabetean oogoniak inguratzen dituzte ([[gonad:obozito primarioak]]).',
      steps: [
        {
          head: 'Hasieran desberdindu gabe',
          text: 'Hasiera batean gonadak desberdindu gabe daude (mesonefrosaren alde aurre-medialean), [[gonad:hasierako sexu-kordoiekin]] eta epitelio handituarekin.',
          beat: 0,
          notes: ['w16/3.3/p3/s1-s2'],
        },
        {
          head: '7. astetik: muin kordoiak endekatu, azaleko epitelioa loditu',
          text: '[[n:7.]] astetik aurrera zelula batzuk muinean geratzen dira eta azaleko epitelioa loditzen da. [[x:Hasierako sexu-kordoiak]] muinean sartu eta [[k:endekatzen]] dira.',
          beat: 1,
          notes: ['w16/3.3/p4/s1-s3'],
        },
        {
          head: 'Kortex kordoia (2. belaunaldia) → folikulu zelulak (4. hil.)',
          text: 'Ondorioz bigarren kordoi belaunaldia eratzen da: [[gonad:kortex kordoia]]. [[n:4.]] hilabetean kortex kordoiko zelulak epiteliotik eta kordoitik askatu eta muinean sakabanatuta geratzen dira: [[gonad:folikulu zelulak]].',
          beat: 2,
          notes: ['w16/3.3/p4/s4'],
        },
        {
          head: 'Oogoniak + folikulu zelulak → obozito primarioak (5. hil.)',
          text: '[[hozi:Bitelo zakutik]] etorritako zelulak muinean finkatuta [[hozi:oogoniak]] ematen dituzte. [[n:5.]] hilabetean [[gonad:folikulu zelulek]] oogoniak inguratzen dituzte, obario barruan [[gonad:obozito primarioak]] garatuz.',
          beat: 3,
          notes: ['w16/3.3/p4/s5-s6'],
        },
      ],
      exam: [
        'Obarioa (7. astetik): hasierako sexu kordoiak muinean endekatzen dira (barrabilean mantentzen ziren!).',
        'Azaleko epitelio loditutik → kortex kordoien 2. belaunaldia → 4. hilabetean askatu: folikulu zelulak.',
        'Bitelo zakutik oogoniak + folikulu zelulak → 5. hilabetean (3.4 atalean ~4. hilabetean) obozito primarioak.',
      ],
      ask: [
        ['Zein da barrabilaren eta obarioaren arteko alde nagusia sexu kordoietan?', 'Barrabilean hasierako kordoiak muinean mantentzen dira (muin/barrabil kordoiak); obarioan muinean endekatzen dira eta kortex kordoien 2. belaunaldia sortzen da.'],
      ],
      figures: [
        { file: 'irudia-6.jpg', caption: 'Obarioaren garapena: muin-kordoiak endekatzen, azaleko epitelioa, kortex-kordoiak, obozito primarioak eta folikulu-zelulak; hodixka mesonefrikoak endekatzen eta hodi paramesonefrikoa mantentzen.' },
      ],
    },

    // ——————————————————————————————— 3.4 · hodi-genitalak-emeak ———————————————————————————————
    {
      kind: 'slide',
      id: 'hodi-genitalak-emeak',
      section: '3.4',
      title: 'Hodi genitalak emeetan: tronpak, uteroa eta lotailuak',
      stage: 'hodi-genitalak-emeak',
      lead: 'Testosteronarik ez eta karenaren estrogenoekin [[x:hodi mesonefrikoa]] endekatu ([[wolff:epooforoa]], [[wolff:paraooforoa]]) eta [[muller:hodi paramesonefrikoa]] mantentzen da: [[muller:Falopioren tronpak]], [[muller:uteroa]] (endometrioa) eta baginaren goiko zatia.',
      steps: [
        {
          head: 'Laburpena: kortex kordoiak eta obozito primarioak (~4. hil.)',
          text: '[[n:7.]] astean hasierako kordoiak muinean endekatzen dira; kortexaren epitelio loditutik (ez ehun konektibozko geruza) [[gonad:bigarren kortex kordoia]] ateratzen da. Zelulak muinean askatu, [[gonad:zelula folikularrekin]] inguratu eta [[gonad:obozito primarioak]] eratzen dira gutxi gorabehera [[n:4.]] hilabetean.',
          beat: 0,
          notes: ['w16/3.4/p4/s1-s7'],
        },
        {
          head: 'Estrogenoak: Müller mantendu, Wolff endekatu',
          text: 'Emeetan ez da testosteronarik ekoizten (ez dago Leydig zelularik), eta karenak [[k:estrogenoak]] ekoizten ditu: [[x:hodi mesonefrikoa endekatzen]] da eta [[muller:hodi paramesonefrikoak]] mantentzen dira (Falopioren tronpak, umetokia eta baginaren lehenengo zatia).',
          beat: 1,
          notes: ['w16/3.4/p3/s1-s3'],
        },
        {
          head: 'Utero hodia (trenkada galduta)',
          text: '[[muller:Hodi paramesonefrikoak]] beherantz eta erdialderantz luzatu eta sinuaren atzeko hormako [[endo:tuberkulu/erraboil sinubaginalean]] amaitzen dira. Hasieran trenkadatuta daude, baina garapenean trenkada galdu eta hodi bakarra eratzen dute: [[muller:utero hodia]].',
          beat: 2,
          notes: ['w16/3.4/p5/s1-s3'],
        },
        {
          head: 'Tronpak eta uteroaren geruzak',
          text: '[[muller:Hodi paramesonefrikoetatik]] sortzen dira [[muller:Falopioren tronpak]] (goikaldean/urrutiko atalean irekita, obariotik hurbil obozitoa hartzeko) eta [[muller:uteroa]] (gorputza eta lepoa). [[k:Endometrioa]] hodi paramesonefrikoetatik dator; [[k:miometrioa eta perimetrioa]] inguruko mesenkimatik.',
          beat: 3,
          notes: ['w16/3.4/p5/s4', 'w16/3.4/p6/s1-s2'],
        },
        {
          head: 'Wolff aztarnak eta mesoak',
          text: 'Hodi mesonefrikoaren aztarna ez funtzionalak mesoobarioan: [[wolff:epooforoa]] eta [[wolff:paraooforoa]]. Erraien mesoak (odol hodiak eta nerbioak): [[k:mesoobarioa]], [[k:mesosalpinx]] (tronparena) eta [[k:mesometrioa]] (uteroarena).',
          beat: 4,
          notes: ['w16/3.4/p7/s1-s2', 'w16/3.4/p8/s1', 'w16/3.4/p9/s1', 'w16/3.4/p10/s1'],
        },
        {
          head: 'Mesonefrosaren 3 lotailuak eta laburpena',
          text: 'Mesonefrosa endekatzean [[n:3]] lotailu: [[n:1.]] [[gub:obarioaren euspen lotailua]] (paretara), [[n:2.]] [[gub:lotailu utero-obarikoa]] (uteroa–obarioa) eta [[n:3.]] [[gub:obarioaren lotailu biribila]] (uteroa paretara, larruazaleraino). Laburbilduz: tronpa bat alde bakoitzean eta erdian umetokiaren gorputza.',
          beat: 5,
          notes: ['w16/3.4/p11/s1-s2', 'w16/3.4/p12/s1', 'w16/3.4/p13/s1', 'w16/3.4/p14/s1-s2', 'w16/3.4/p19/s1'],
        },
      ],
      exam: [
        'Testosteronarik ez + karenaren estrogenoak → Wolff endekatu (epooforoa, paraooforoa mesoobarioan); Müller mantendu.',
        'Müller hodia: goian Falopioren tronpak (irekita); erdian trenkada galdu → utero hodia → uteroa (endometrioa Müller-etik; miometrioa eta perimetrioa mesenkimatik).',
        'Mesoak: mesoobarioa, mesosalpinx, mesometrioa. 3 lotailuak: euspen lotailua, lotailu utero-obarikoa, lotailu biribila.',
      ],
      warn: [
        { text: 'Bi ohar apunteetan: obozito primarioak 5. hilabetean aipatzen dira aurreko atalean eta 4. hilabetean atal honetan; eta lotailu biribilari hemen «obarioaren lotailu biribila» deitzen zaio eta jaisketan «uteroaren lotailu biribila» (egitura bera da).', notes: ['w16/3.3/p4/s6', 'w16/3.4/p4/s7', 'w16/3.4/p14/s1', 'w16/4.2/p6/s1'] },
      ],
      ask: [
        ['Nondik dator uteroaren geruza bakoitza?', 'Endometrioa hodi paramesonefrikoetatik; miometrioa eta perimetrioa inguruko mesenkimatik.'],
        ['Zeintzuk dira hodi mesonefrikoaren bi aztarnak emakumean?', 'Epooforoa eta paraooforoa (mesoobarioan kokatuak, ez funtzionalak).'],
      ],
      figures: [
        { file: 'irudia-7.jpg', caption: 'Emeen hodi genitalak: tronpa, mesonefrosa, utero-hodia, erraboil sinubaginala; eskuinean: epooforoa, paraooforoa, mesoobarioa, lotailuak, uteroa (gorputza eta lepoa) eta bagina.' },
      ],
    },

    // ——————————————————————————————— 3.4 · bagina ———————————————————————————————
    {
      kind: 'slide',
      id: 'bagina',
      section: '3.4',
      title: 'Bagina eta himena (9.–20. asteak)',
      stage: 'bagina',
      lead: '[[n:9.]] astean [[endo:erraboil sinubaginala]] bakuolizatzen hasten da, eta [[n:20.]] astean hodi genitalarekin fusionatzen da: baginaren [[muller:goiko herena]] mesodermikoa da eta [[endo:beheko bi herenak]] endodermikoak. Kanpo zuloan [[endo:himena]].',
      steps: [
        {
          head: '9. astea: erraboil sinubaginala bakuolizatzen',
          text: 'Bi hodi paramesonefrikoak sinu urogenitalaren atzealdean ([[endo:erraboil/bulbo sinubaginalean]]) elkartzen dira utero hodia (hodi genitala) eratuz. [[n:9.]] astean erraboila bakuolizatzen hasten da (irudian [[n:10.]] astea agertu arren, [[n:9.]] astean da).',
          beat: 0,
          notes: ['w16/3.4/p15/s1-s2', 'w16/3.4/p19/s2'],
        },
        {
          head: '20. astea: fusioa eta komunikazioa',
          text: '[[n:20.]] astean hodi genitala eta erraboila fusionatzen dira uteroaren behealdean [[endo:bagina]] eratuz: bagina eta uteroaren arteko komunikazioa irekita geratzen da.',
          beat: 1,
          notes: ['w16/3.4/p16/s1-s2', 'w16/3.4/p17/s2'],
        },
        {
          head: 'Jatorri bikoitza: goiko herena vs beheko bi herenak',
          text: 'Baginaren barneko epitelioaren jatorria bikoitza da: [[muller:goiko / hurbileko herena]] [[k:mesodermikoa]] (hodi paramesonefrikoetatik), eta [[endo:beheko / urruneko bi herenak]] [[k:endodermikoak]] (erraboil sinubaginaletik).',
          beat: 2,
          notes: ['w16/3.4/p17/s1', 'w16/3.4/p18/s1'],
        },
        {
          head: 'Himena (aro perinatalean zulatzen)',
          text: 'Kanpoko zuloan [[endo:himena]] mintza dago. [[k:Aro perinatalean]] (jaiotza inguruan) zulatu egiten da (bestela anomalia: zulatu gabeko himena; lehenengo hilerokoa izateko zulatuta egon behar du). Kontuz: [[k:zulatzea eta apurtzea ez da berdina]].',
          beat: 3,
          notes: ['w16/3.4/p20/s1-s4'],
        },
      ],
      exam: [
        '9. astean erraboil sinubaginala bakuolizatzen (irudian 10. astea agertu arren); 20. astean hodi genitalarekin fusionatu → bagina.',
        'Baginaren barneko epitelioa: goiko herena mesodermikoa (hodi paramesonefrikoak) + beheko bi herenak endodermikoak (erraboil sinubaginala).',
        'Himena: aro perinatalean zulatzen da (zulatzea ≠ apurtzea; zulatu gabe → anomalia).',
      ],
      warn: [
        { text: 'Irudian «10. astea» agertzen den arren, apunteek zehazten dute erraboila 9. astean bakuolizatzen dela; eta himena zulatzea (aro perinatalean) eta apurtzea ez direla gauza bera.', notes: ['w16/3.4/p19/s2', 'w16/3.4/p20/s3'] },
      ],
      ask: [
        ['Zein da baginaren epitelioaren jatorri bikoitza?', 'Goiko (hurbileko) herena mesodermikoa da (hodi paramesonefrikoetatik); beheko (urruneko) bi herenak endodermikoak (erraboil sinubaginaletik).'],
      ],
      figures: [
        { file: 'irudia-9.jpg', caption: '10. eta 20. asteen alderaketa: utero hodia, erraboil sinubaginala, uteroaren lotailu zabala eta himena.' },
      ],
    },

    // ——————————————————————————————— 3.4 · lotailu-zabala ———————————————————————————————
    {
      kind: 'slide',
      id: 'lotailu-zabala',
      section: '3.4',
      title: 'Lotailu zabala eta pelbiseko zaku-hondoak',
      stage: 'lotailu-zabala',
      lead: '[[muller:Hodi paramesonefrikoek]] erdialderantz batzean mesenterioa arrastatzen dute: [[muller:uteroaren lotailu zabala]] (mesometrioa), pelbisa bitan banatuz: [[k:zaku-hondo uterobesikala]] (aurrean) eta [[k:uteroerrektala]] (atzean).',
      steps: [
        {
          head: '3 zeharkako mozketa goitik behera',
          text: '[[n:3]] zeharkako mozketatan (kranealetik kaudalera): [[n:1.]] abdomen mailan (A), [[n:2.]] beherago (hodi paramesonefrikoak alde medialerantz mugitzen), [[n:3.]] behe-behean pelbisean (B), bi hodiak elkartuta [[muller:utero-hodia]] eratuz.',
          beat: 0,
          notes: ['w16/3.4/p21/s1', 'w16/3.4/p22/s1-s3'],
        },
        {
          head: 'Mesoa arrastatu → pelbisa bitan',
          text: 'Alde zefaliko lateraletik kaudal erdialdera joatean, hodi paramesonefrikoek lotuta daukaten mesenterioa eramaten dute: meso handi bat eratzen dute pelbisaren alboko paretetaraino, zati pelbianoa bitan banatuz.',
          beat: 1,
          notes: ['w16/3.4/p23/s1-s3'],
        },
        {
          head: 'Bi zaku-hondoak eta lotailu zabala',
          text: '[[muller:Uteroaren lotailu zabalak]] (mesometrioak) bi zaku-hondo bereizten ditu: [[k:zaku-hondo uterobesikala]] (obulutegi aurrekoa: gernu maskuria–uteroa) eta [[k:zaku-hondo uteroerrektala]] (obulutegi atzekoa: uteroa–ondestea). Zutik egotean infekzioen likidoak bertan pilatu daitezke.',
          beat: 2,
          notes: ['w16/3.4/p24/s1-s2', 'w16/3.4/p25/s1-s2', 'w16/3.4/p26/s1', 'w16/3.4/p26/s3', 'w16/3.4/p29/s1'],
        },
        {
          head: 'Aurretik atzera (ebaketa sagitala) eta bestibulua',
          text: 'Ebaketa sagitalean aurretik atzera: [[n:1.]] [[k:zokogune uterobesikala]], [[n:2.]] [[muller:uteroa]] (gernu maskuriaren gainean etzanda; hortik bagina), [[n:3.]] [[k:zokogune uteroerrektala]] (hemen gerta daiteke haurdunaldi ektopikoa obulua erortzean). Beherago baginaren bestibulua (ezpain txikien artean: uretra aurrean, bagina atzean).',
          beat: 3,
          notes: ['w16/3.4/p26/s2', 'w16/3.4/p27/s1', 'w16/3.4/p28/s1-s5', 'w16/3.4/p30/s1-s4'],
        },
        {
          head: 'Umetoki heldua atzetik: lotailuak eta klinika',
          text: 'Atzetik (ondestetik) obulutegiak [[muller:lotailu zabalaren]] atzean ikusten dira: [[muller:lotailu zabala]], [[k:mesoobarioa]] (tronpak–obulutegiak), [[gub:obulutegiaren esekitze lotailua]] (gorantz) eta [[gub:berariazko lotailua]] (umetoki gorputzera). Abdomen eta pelbi barrunbeen artean mugarik ez dagoenez, infekzioak zaku-hondoetan pilatzen dira.',
          beat: 4,
          notes: ['w16/3.4/p31/s1-s2', 'w16/3.4/p32/s1', 'w16/3.4/p33/s1', 'w16/3.4/p34/s1', 'w16/3.4/p35/s1', 'w16/3.4/p36/s1'],
        },
      ],
      exam: [
        'Hodi paramesonefrikoek mesoa arrastatu → lotailu zabala (mesometrioa), pelbisa bitan banatuz.',
        'Aurretik atzera: zaku-hondo uterobesikala (maskuria–uteroa) → uteroa (maskuriaren gainean etzanda) → zaku-hondo uteroerrektala (uteroa–ondestea; haurdunaldi ektopikoa eta infekzioak).',
        'Atzeko ikuspegian: obulutegiak lotailu zabalaren atzean; mesoobarioa, esekitze lotailua eta berariazko lotailua.',
      ],
      ask: [
        ['Zein bi zaku-hondo bereizten ditu lotailu zabalak, eta zergatik dute garrantzi klinikoa?', 'Zaku-hondo uterobesikala (aurrean) eta uteroerrektala (atzean); zutik egotean infekzioen likidoak bertan pilatzen dira, eta uteroerrektalean haurdunaldi ektopikoa gerta daiteke.'],
      ],
      figures: [
        { file: 'irudia-10.jpg', caption: 'Hiru zeharkako ebaketa goitik behera: hodi paramesonefrikoak elkartzen, uteroaren lotailu zabala eta zaku-hondo uterobesikala / uteroerrektala.' },
        { file: 'irudia-12.jpg', caption: 'Umetoki heldua atzetik: lotailu zabala, mesobarioa, obulutegiaren esekitze lotailua, berariazko lotailua, ureterra eta ondeste-umetokietako zokogunea.' },
      ],
    },

    // ——————————————————————————————— 3.4 · baginaren-jatorria ———————————————————————————————
    {
      kind: 'slide',
      id: 'baginaren-jatorria',
      section: '3.4',
      title: 'Umetokiaren kanpo komunikazioa: baginaren jatorria',
      stage: 'baginaren-jatorria',
      lead: '[[endo:Bulbo sinubaginalak]] kaudalerantz haziz [[endo:plaka baginala]] eratzen dute (umetokia sinutik urrunduz); [[n:5.]] hilabetean lumena irekita: [[muller:baginaren fornixa]] mesodermikoa da eta gainerakoa [[endo:endodermikoa]].',
      steps: [
        {
          head: 'Jatorri bikoitza',
          text: 'Uteroa kanpoaldearekin baginaren bidez komunikatzen da. Jatorria bikoitza da: [[muller:mesodermikoa]] (hodi paramesonefrikoetatik ← bitarteko mesodermoa) eta [[endo:endodermikoa]] (sinu urogenitalaren kontaktuaren bidez).',
          beat: 0,
          notes: ['w16/3.4.1/p2/s1-s2', 'w16/3.4.1/p3/s1', 'w16/3.4.1/p4/s1'],
        },
        {
          head: 'Bulbo sinubaginalak',
          text: 'Bi hodi paramesonefrikoak elkartuta [[muller:umetoki hodia]] eratzen dute eta sinu urogenitalaren zati pelbianoaren atzeko zatiarekin kontaktuan jartzean bi goragune sortzen dira: [[endo:bulbo sinubaginalak]].',
          beat: 1,
          notes: ['w16/3.4.1/p5/s1-s2'],
        },
        {
          head: 'Plaka baginala eta lumena (5. hilabetea)',
          text: 'Bulbo sinubaginaletan kaudalerantz haziz plaka lodi bat eratzen da: [[endo:plaka baginala]]. Alde zefalikorantz hazten denez, umetokia eta sinu urogenitala elkarrengandik urruntzen dira. [[n:5.]] hilabetean baginaren argia (lumena) guztiz eratuta dago.',
          beat: 2,
          notes: ['w16/3.4.1/p6/s1-s2', 'w16/3.4.1/p7/s1'],
        },
        {
          head: 'Baginaren fornixa, alde kaudala eta himena',
          text: '[[muller:Baginaren fornixa]] (umetoki barrunbearekin kontaktuan) [[k:mesodermikoa]] da; gainontzeko alde kaudala [[endo:endodermikoa]]. Behean [[endo:himena]] bi zelula motaz osatua: sinu urogenitalaren epitelio zelulak eta zelula baginalak (barrutik).',
          beat: 3,
          notes: ['w16/3.4.1/p8/s1', 'w16/3.4.1/p9/s1', 'w16/3.4.1/p10/s1'],
        },
      ],
      exam: [
        'Umetoki hodia + sinu urogenitala → bulbo sinubaginalak → plaka baginala (umetokia urrundu) → 5. hilabetean lumena.',
        'Baginaren fornixa: mesodermikoa (hodi paramesonefrikoak). Gainerako alde kaudala: endodermikoa (sinu urogenitala).',
        'Himena: 2 zelula mota (sinu urogenitalaren epitelio zelulak + barrutik zelula baginalak).',
      ],
      ask: [
        ['Zein bi zelula motaz dago osatuta himena?', 'Sinu urogenitalaren epitelio zelulez eta barrutik zelula baginalez.'],
      ],
      figures: [
        { file: 'irudia-11.jpg', caption: 'Jatorri endodermikoa (horiz) eta mesodermikoa (gorriz): hodi paramesonefrikoen beheko muturrak, bulbo sinubaginalak eta plaka baginala.' },
        { file: 'irudia-13.jpg', caption: 'Jaioberria: umetokia, lepoa, baginaren fornixa (mesodermikoa, gorriz), bagina (endodermikoa, horiz) eta himena.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-3', recap: 'r-3' },

    // ——————————————————————————————— 4 · jaisketa ———————————————————————————————
    {
      kind: 'slide',
      id: 'jaisketa',
      section: '4',
      title: 'Gonaden jaisketa: gubernakulua',
      stage: 'jaisketa',
      lead: '[[gonad:Gonadek]] giltzurrunen aurkako bidea egiten dute (abdomenetik behera). [[gub:Gubernakulua]] («egitura gidaria», larruazalean ainguratua) ez da luzatzen gorputza haztean, eta gonada [[k:pasiboki]] jaisten da.',
      steps: [
        {
          head: 'Giltzurrunen aurkako bidea',
          text: '[[gonad:Gonadak]] abdomenean (peritoneo atzean) eratzen dira eta beherantz jaisten dira: gizonezkoetan gorputzetik kanpora (eskrotora) eta emakumeetan barrunbe pelbianoan geratzen dira.',
          beat: 0,
          notes: ['w16/4/p3/s1-s2'],
        },
        {
          head: 'Gubernakulua («egitura gidaria»)',
          text: '[[gub:Gubernakulua]] (mesonefrosarekin lotutako lotailu modukoa) gonadatik larruazaleraino doa eta bertan ainguratzen da: gonadek gida bezala erabiltzen dute.',
          beat: 1,
          notes: ['w16/4/p4/s1-s3'],
        },
        {
          head: 'Jaisketa pasiboa',
          text: 'Enbrioia haztean gubernakuluak gonada finko mantentzen du (ez du tiratzen): gorputza handitu eta inguruko guztia igotzen denez, gonada [[k:pasiboki]] gero eta beherago kokatzen da.',
          beat: 2,
          notes: ['w16/4/p5/s1', 'w16/4/p6/s1-s2'],
        },
        {
          head: 'Obulutegiak hodi paramesonefrikoek arrastatuta',
          text: '[[u:Hodi paramesonefrikoek bidea egitean obulutegiak ere arrastatzen dituzte: abdomeneko atzeko paretatik pelbisera (giltzurrunen kontrako prozesuan), hodi paramesonefrikoen aurretik/albotik atzeko aldean egotera pasatuz.]]',
          beat: 3,
          notes: ['w16/4/p7/s1-s4'],
        },
      ],
      exam: [
        'Gonadak abdomenean (peritoneo atzean) eratu eta behera (giltzurrunen aurkako bidea): ♂ kanpora (eskrotora), ♀ pelbisean.',
        'Gubernakulua («egitura gidaria», larruazalean ainguratua): ez da luzatzen gorputza haztean → jaisketa pasiboa.',
      ],
      ask: [
        ['Zergatik esaten da gonaden jaisketa pasiboa dela?', 'Gubernakulua larruazalean ainguratuta dago eta ez da luzatzen (ez du tiratzen); enbrioia haztean inguruko guztia igotzen da eta gonada beherago geratzen da.'],
      ],
      figures: [
        { file: 'irudia-16.jpg', caption: 'Gonaden jaisketa (7., 8., 12. asteak eta 9. hilabetea): gubernakulua, luzapen baginala eta iztai-hodiaren eraztun sakona eta azalekoa.' },
      ],
    },

    // ——————————————————————————————— 4.1 · jaisketa-arrak ———————————————————————————————
    {
      kind: 'slide',
      id: 'jaisketa-arrak',
      section: '4.1',
      title: 'Barrabilaren jaisketa: luzapen baginala eta iztai hodia',
      stage: 'jaisketa-arrak',
      lead: '[[n:3.]] hilabetean barrabila pelbi zoruan dago eta [[gub:luzapen baginala]] (ebaginazioa) kanporatzen da, horma-geruzak eskrotora eramanez. Jaiotzean hormak estutuz [[gub:iztai hodia]] (ez guztiz itxia → herniak arretan).',
      steps: [
        {
          head: '3. hilabetea: pelbi barrunbearen zoruan',
          text: '[[n:3.]] hilabetean [[gonad:barrabila]] barrunbe pelbikoaren zoruan dago (ia iztai hodiaren mailan), baina gehiago jaitsi behar du eskroto poltsetan kokatzeko.',
          beat: 0,
          notes: ['w16/4.1/p3/s1-s2'],
        },
        {
          head: 'Luzapen / prozesu baginala',
          text: 'Hilabete honetan pelbi barrunbetik ebaginazio (tolespen) bat kanporatzen da [[gub:gubernakuluaren]] atzealdean: [[gub:luzapen / prozesu baginala]].',
          beat: 1,
          notes: ['w16/4.1/p4/s1-s2'],
        },
        {
          head: 'Abdomen hormaren geruzak eskrotora',
          text: 'Luzapenak barrunbe abdominalaren horma-zatia (geruza muskular guztiak) berekin darama: eskrotoan barrabilaren inguruko geruzak ematen dituzte.',
          beat: 2,
          notes: ['w16/4.1/p4/s3-s6'],
        },
        {
          head: 'Gubernakulua laburtzen',
          text: 'Barrabila gero eta beherago (larruazaletik hurbil) kokatu ahala, [[gub:gubernakulua]] gero eta laburragoa da.',
          beat: 3,
          notes: ['w16/4.1/p5/s1'],
        },
        {
          head: 'Jaiotzean: iztai hodia (herniak) eta gubernakulua desagertu',
          text: 'Jaiotzean barrabilak eskrotoan daude eta luzapen baginalaren hormak estutuz [[gub:iztai hodia]] (hodi inginala) eratzen dute: ez da guztiz ixten (nerbio, arteria, zain eta hodi deferentea pasatzen dira) → [[k:iztai hodiko herniak]] gizonetan. [[x:Gubernakulua desagertu]] egiten da (aztarnatxo bat utziz).',
          beat: 4,
          notes: ['w16/4.1/p6/s1-s3', 'w16/4.1/p7/s1-s2'],
        },
      ],
      exam: [
        '3. hilabetean barrabila pelbi zoruan; gubernakuluaren atzean luzapen/prozesu baginala kanporatu (abdomen hormaren geruzak eskrotora eramanez).',
        'Jaiotzean hormak estutu → iztai hodia (ez guztiz itxia: nerbio, arteria, zain eta hodi deferentea → herniak gizonetan); gubernakulua desagertu.',
      ],
      ask: [
        ['Zergatik izaten dira iztai hodiko herniak gizonetan?', 'Iztai hodia ez delako guztiz ixten: barrabilerako nerbio, arteria, zain eta hodi deferentea pasatzen dira bertatik.'],
      ],
      figures: [
        { file: 'irudia-14.jpg', caption: 'Barrabilaren jaisketa (A–D): barrabila, gubernaculum, prozesu baginala, eskrotoaren goragunea eta geruza baginalaren paretako eta errai orriak.' },
      ],
    },

    // ——————————————————————————————— 4.2 · jaisketa-emeak ———————————————————————————————
    {
      kind: 'slide',
      id: 'jaisketa-emeak',
      section: '4.2',
      title: 'Obulutegien jaisketa eta lotailuak',
      stage: 'jaisketa-emeak',
      lead: 'Obulutegiak pelbisean geratzen dira (bide motzagoa). [[gub:Gubernakulua]] bi lotailutan bihurtzen da: [[gub:lotailu utero-obarikoa]] eta [[gub:uteroaren lotailu biribila]]; [[gub:iztai hodia]] guztiz itxita eta txikiagoa da.',
      steps: [
        {
          head: 'Bide motzagoa; gubernakulua ezpain handietara',
          text: 'Hasieran iztai hodia eratzen hasten da, baina obarioak barnean geratzen direnez ia desagertzen da. Obulutegiek abdomenetik pelbiserako bide motzagoa egiten dute; [[gub:gubernakulua]] pelbis hezurraren aurretik ezpain handien larruazalera lotzen da (ez da horrenbeste txikitzen).',
          beat: 0,
          notes: ['w16/4.2/p3/s1-s3'],
        },
        {
          head: 'Gubernakulua → bi lotailu',
          text: 'Gubernakulua endekatzean [[n:bi]] lotailu bihurtzen da: [[gub:lotailu utero-obarikoa]] (obariotik uteroaren gorputzeraino) eta [[gub:uteroaren lotailu biribila]] (uteroaren gorputzetik ezpain nagusietara, larruazalera).',
          beat: 1,
          notes: ['w16/4.2/p4/s1', 'w16/4.2/p5/s1', 'w16/4.2/p6/s1'],
        },
        {
          head: 'Iztai hodia guztiz itxita',
          text: 'Emeetan [[gub:iztai hodia]] guztiz itxita eta txikiagoa da arretan baino (ez dira muskuluak eta fasziak arrastatzen): soilik [[gub:lotailu biribila]] pasatzeko erabiltzen da.',
          beat: 2,
          notes: ['w16/4.2/p7/s1'],
        },
      ],
      exam: [
        'Emeetan obulutegiak pelbisean geratzen dira; gubernakulua → 2 lotailu: lotailu utero-obarikoa (obarioa–uteroa) eta uteroaren lotailu biribila (uteroa–ezpain nagusiak).',
        'Iztai hodia guztiz itxita eta txikiagoa (lotailu biribila bakarrik pasatzen da).',
      ],
      ask: [
        ['Zer bi lotailu bihurtzen da gubernakulua emakumean?', 'Lotailu utero-obarikoa (obariotik uteroaren gorputzera) eta uteroaren lotailu biribila (uteroaren gorputzetik ezpain nagusien larruazalera).'],
      ],
      figures: [
        { file: 'irudia-8.jpg', caption: 'Iztai-hodiaren eraztunak eta emeen lotailuak: obarioaren euspen-lotailua, lotailu utero-obarikoa eta uteroaren lotailu biribila ezpain nagusietaraino.' },
        { file: 'irudia-17.jpg', caption: 'Ebaketa sagitala eta aurreko eskema: uteroa, gernu-maskuria, bagina, ondestea eta umetokiaren lotailu biribila ezpain handietaraino.' },
      ],
    },

    // ——————————————————————————————— 5 · kanpo-genitalak ———————————————————————————————
    {
      kind: 'slide',
      id: 'kanpo-genitalak',
      section: '5',
      title: 'Kanpo genitalak: desberdindu gabeko garaia',
      stage: 'kanpo-genitalak',
      lead: '[[n:6.–7.]] astera arte berdinak dira. [[n:4.]] astean [[kanpo:tuberkulu genitala]], [[kanpo:kloaka tolespenak]] eta [[kanpo:goragune genitalak]]; [[n:7.]] astean [[kanpo:tolespen urogenitalak]], [[kanpo:ezpaineskrotalak]] eta [[kanpo:ildo urogenitala]].',
      steps: [
        {
          head: '4. astea: kloaka mintza eta tuberkulu genitala',
          text: '[[n:6.]]–[[n:7.]] astera arte kanpo genitalak berdinak dira ar eta emeetan. [[n:4.]] astean kloaka mintza trenkadatu gabe dago, eta haren aurrean [[kanpo:tuberkulu genitala]] garatzen da.',
          beat: 0,
          notes: ['w16/5/p3/s1', 'w16/5/p4/s1'],
        },
        {
          head: 'Kloaka tolespenak eta goragune genitalak',
          text: 'Kloaka mintzaren bi alboetan [[kanpo:kloaka tolespenak]] agertzen dira, eta horien kanporago [[kanpo:goragune genitalak]] (tolespen nagusiagoak).',
          beat: 1,
          notes: ['w16/5/p4/s2-s3'],
        },
        {
          head: '7. astea: mintz urogenitala, uzki mintza eta perineoa',
          text: '[[n:7.]] asterako kloakaren trenkadatzea amaitu da eta [[n:2]] eremu daude: aurretik [[endo:mintz urogenitala]], atzetik [[endo:uzki mintza]], eta bien artean [[k:perineoa]].',
          beat: 2,
          notes: ['w16/5/p5/s1-s3'],
        },
        {
          head: 'Tolespen urogenitalak, ezpaineskrotalak eta ildo urogenitala',
          text: 'Kloaka tolespenak → [[kanpo:tolespen urogenitalak / uretralak]]; goragune genitalak → [[kanpo:tolespen ezpaineskrotalak]]. [[n:7.]] aste bukaeran mintz urogenitala apurtu eta erdian [[kanpo:ildo urogenitala]] agertzen da (hortik aurrera garapen desberdina).',
          beat: 3,
          notes: ['w16/5/p5/s4', 'w16/5/p6/s1'],
        },
      ],
      exam: [
        '4.–7. asteak berdinak: tuberkulu genitala (aurrean), kloaka tolespenak → tolespen urogenitalak (uretralak), goragune genitalak → tolespen ezpaineskrotalak.',
        '7. astean: mintz urogenitala + perineoa + uzki mintza; 7. aste bukaeran mintz urogenitala apurtu → ildo urogenitala.',
      ],
      ask: [
        ['Zer izen hartzen dute kloaka tolespenek eta goragune genitalek 7. astean?', 'Kloaka tolespenak → tolespen urogenitalak (uretralak); goragune genitalak → tolespen ezpaineskrotalak.'],
      ],
      figures: [
        { file: 'irudia-18.jpg', caption: '4. astea, 7. astearen hasiera eta 7. astearen bukaera: tuberkulu genitala, kloaka-tolespena → tolespen urogenitala, goragune genitalak → ezpaineskrotalak, perinea eta ildo urogenitala.' },
      ],
    },

    // ——————————————————————————————— 6.1 · kanpo-genitalak-emeak ———————————————————————————————
    {
      kind: 'slide',
      id: 'kanpo-genitalak-emeak',
      section: '6.1',
      title: 'Kanpo genitalak emeetan',
      stage: 'kanpo-genitalak-emeak',
      lead: 'Emeetan [[kanpo:tuberkulu genitala]] → [[kanpo:klitoriaren glandea]]; [[kanpo:tolespen urogenitalak]] → [[kanpo:ezpain txikiak]]; [[kanpo:ildoa]] → [[kanpo:bagina bestibulua]]; [[kanpo:tolespen ezpaineskrotalak]] → [[kanpo:ezpain nagusiak]].',
      steps: [
        {
          head: 'Tuberkulua → klitoriaren glandea',
          text: 'Emakumeetan tuberkulu genitala gutxi hazten da, apur bat barnerantz tolesten da eta [[kanpo:klitoriaren glandea]] (kanpotik ikusten den atala) ematen du.',
          beat: 0,
          notes: ['w16/6.1/p3/s1'],
        },
        {
          head: 'Ezpain txikiak eta bagina bestibulua',
          text: 'Tolespen urogenitaletatik (medialki) [[kanpo:ezpain txikiak]] ateratzen dira, eta erdiko ildo genitala [[kanpo:bagina bestibulua]] bihurtzen da (bertan [[k:uretraren zuloa]] aurrean eta [[k:baginaren zuloa]] atzean).',
          beat: 1,
          notes: ['w16/6.1/p4/s1-s2'],
        },
        {
          head: 'Ezpain nagusiak',
          text: 'Kanpoaldean, tolespen ezpaineskrotaletatik (lateralago), [[kanpo:ezpain nagusiak]] ateratzen dira.',
          beat: 2,
          notes: ['w16/6.1/p4/s3'],
        },
      ],
      exam: [
        'Emeetan: tuberkulu genitala → klitoriaren glandea; tolespen urogenitalak → ezpain txikiak; ildo urogenitala → bagina bestibulua (uretra aurrean, bagina atzean); tolespen ezpaineskrotalak → ezpain nagusiak.',
      ],
      ask: [
        ['Zein egitura sortzen da tolespen urogenitaletatik eta zein ezpaineskrotaletatik emakumean?', 'Tolespen urogenitaletatik ezpain txikiak; tolespen ezpaineskrotaletatik ezpain nagusiak.'],
      ],
      figures: [
        { file: 'irudia-19.jpg', caption: 'Kanpo genitalak emeetan: klitoria (glandea), ezpain txikia, ezpain nagusia eta bagina-bestibulua.' },
      ],
    },

    // ——————————————————————————————— 6.2 · kanpo-genitalak-arrak ———————————————————————————————
    {
      kind: 'slide',
      id: 'kanpo-genitalak-arrak',
      section: '6.2',
      title: 'Kanpo genitalak arretan',
      stage: 'kanpo-genitalak-arrak',
      lead: 'Arretan [[kanpo:tuberkulu genitala]] luzatuz [[kanpo:faloa]] da; ildoa atzetik aurrera itxiz [[endo:zakil uretra]] ([[n:4.]] hilabetean osatuta, [[kanpo:zakil errafea]]); tolespen ezpaineskrotalak → [[kanpo:eskroto poltsa]] ([[kanpo:eskroto errafea]]).',
      steps: [
        {
          head: 'Tuberkulua luzatu → faloa',
          text: 'Gizonezkoetan tuberkulu genitala luzatu egiten da eta [[kanpo:faloa]] deitzen da.',
          beat: 0,
          notes: ['w16/6.2/p3/s1'],
        },
        {
          head: 'Ildoa atzetik aurrera itxi → zakil uretra (4. hil.)',
          text: 'Ildoa atzekaldetik aurrerantz ixten hasten da; guztiz ixtean barnean [[endo:zakil uretra]] geratzen da. Trenkadatze osoa [[n:4.]] hilabetean lortzen da (trenkada eta zakil uretra komunikatuta).',
          beat: 1,
          notes: ['w16/6.2/p3/s2-s4'],
        },
        {
          head: 'Eskroto poltsa, eskroto errafea eta zakil errafea',
          text: 'Tolespen ezpaineskrotalak loditu eta [[kanpo:eskroto goragunea]] → [[kanpo:eskroto poltsa]] eratzen dute (barnetik trenkadatuta; kanpoko marka: [[k:eskroto errafea]]). Uretra ildoa ixteak zakil behean uzten duen marka [[k:zakil errafea]] da.',
          beat: 2,
          notes: ['w16/6.2/p4/s1-s3'],
        },
        {
          head: 'Glandearen kanpoko hodia (kordoi ektodermikoa)',
          text: 'Uretra azpikaldetik ixten da baina ez du [[kanpo:glandea]] zeharkatzen: ektodermotik sortzen den zelula kordoi bat glandera barneratzen da, uretraren kanpoko hodia eratuz.',
          beat: 3,
          notes: ['w16/6.2/p5/s1-s2'],
        },
      ],
      exam: [
        'Arretan: tuberkulua → faloa; ildo urogenitala atzetik aurrera itxi (4. hilabetean) → zakil uretra (marka: zakil errafea).',
        'Tolespen ezpaineskrotalak → eskroto goragunea → eskroto poltsa (barnetik trenkadatuta; marka: eskroto errafea).',
        'Glandean kordoi ektodermiko batek eratzen du uretraren kanpoko hodia.',
      ],
      ask: [
        ['Nola ixten da ildo urogenitala gizonezkoan eta zer bi errafe geratzen dira?', 'Atzetik aurrera ixten da (4. hilabetean osatuta), zakil uretra barruan utziz; kanpoan zakil errafea eta eskroto errafea geratzen dira.'],
      ],
      figures: [
        { file: 'irudia-20.jpg', caption: 'Kanpo genitalak arretan: faloa, glandea, eskroto-goraguneak, eskroto-trenkada (errafea), zakil-uretra eta epitelioaren inbaginazioa.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-4', recap: 'r-4' },
  ],
};
