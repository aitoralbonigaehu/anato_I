/**
 * "Ulertu" (understand) — topics 12 and 13 on the Eratorriak page: the few rules that generate every fact
 * of the topic, predict-then-see steps, the venous "bridges", the fetal blood journey and why-questions.
 * Every text follows the notes' prose; `refs` are notes block ids (content/notes-text/w12.ts, w13.ts),
 * which tests/understand.test.ts checks. Piece keys are those of arteries.ts (topic 12).
 */

/** One rule: a short headline, one or two sentences, where the notes say it. */
export interface Rule {
  title: string;
  body: string;
  refs: string[];
  /** Topic 12: the predict step that shows it. */
  step?: number;
  /** A memory aid rather than a notes fact (shown apart). */
  aid?: boolean;
}

export interface Why {
  q: string;
  a: string;
  refs: string[];
}

// ————————————————————————————————————————— topic 12 —————————————————————————————————————————

export const RULES12: Rule[] = [
  {
    title: 'Hasieran dena bikoitza da',
    body: 'Aorta zakutik 6 aorta arku bikote ateratzen dira, bi aorta dortsaletara. Aorta dortsalak T4tik behera fusionatzen dira (aorta dortsal bakarra); goian banatuta jarraitzen dute.',
    refs: ['w12/2/p4', 'w12/2/p5'],
    step: 0,
  },
  {
    title: '1., 2. eta 5. arkuak: ia ezer ez',
    body: '1.etik arteria maxilarra geratzen da, eta 2.etik hioide azpiko eta ointokiko arteriak: atal txikiak. 5.ak ez du ezer sortzen.',
    refs: ['w12/2.3.1/p4', 'w12/2.3.1/p5', 'w12/2.3.3/p3'],
    step: 1,
  },
  {
    title: 'Zakua bitan: aorta ezkerrean',
    body: 'Zakuaren ezkerreko luzapena (lodiagoa) aortaren makoaren hasiera da; eskuinekoa (estuagoa) enbor brakiozefalikoa, BAKARRA.',
    refs: ['w12/2.2.2/p7', 'w12/2.2.2/p8'],
    step: 2,
  },
  {
    title: '3. arkua simetrikoa: karotidak',
    body: 'Bi aldeetan berdin: karotida komuna eta barneko karotidaren hurbileko zatia. Urrutiko zatia aorta dortsaletik dator; kanpoko karotida karotida komunaren kimua da.',
    refs: ['w12/2.3.2/p4', 'w12/2.3.2/p5', 'w12/2.3.2/p6'],
    step: 3,
  },
  {
    title: '4. eta 6. arkuak asimetrikoak',
    body: 'Ezkerrean aortarako dira: 4.a makoaren urrutiko atala, 6.aren urrutikoa hodi arteriosoa. Eskuinean: 4.a eskuineko subklabioaren hasiera, 6.aren urrutikoa desagertu. Bi aldeetan 6.aren hurbilekoa birika arteria da.',
    refs: ['w12/2.3.2/p15', 'w12/2.3.2/p17', 'w12/2.3.4/p9', 'w12/2.3.4/p10'],
    step: 4,
  },
  {
    title: 'Subklabioak: 7. segmentu artekoa',
    body: 'Ezkerrekoa osoa ezkerreko 7. segmentu arteko arteriatik (gero gorago kokatzen da, makotik irtetzeko). Eskuinekoa hiru zatitan: 4. arkua + eskuineko aorta dortsala + eskuineko 7. segmentu artekoa.',
    refs: ['w12/2.3.2/p15', 'w12/2.3.2/p17', 'w12/2.4/p7'],
    step: 5,
  },
  {
    title: 'Eskuineko aorta dortsala galtzen da',
    body: 'Hodi karotideoak (aorta dortsala 3. eta 4. arkuen artean) desagertzen dira. Eskuineko aorta dortsalaren behealdea ere bai: beheranzko aorta ezkerreko aorta dortsaletik eratzen da.',
    refs: ['w12/2.4/p4', 'w12/2.4/p5'],
    step: 7,
  },
  {
    title: 'Nerbioak geratzen den arteriaren azpitik',
    body: 'Nerbio laringeo atzerakariak hasieran 6. arkuaren azpitik igotzen dira. Ezkerrean hodi arteriosoa geratzen da (gero lotailu arteriosoa): nerbioa haren azpian. Eskuinean 6.aren urrutikoa desagertu eta 5.a ez da garatzen: nerbioa 4. arkuraino (subklabioa) igotzen da.',
    refs: ['w12/2.4/p10', 'w12/2.4/p11', 'w12/2.4/p13', 'w12/2.4/p14'],
    step: 8,
  },
  {
    title: 'Beheranzko aortaren adarrak: hiru norabide',
    body: 'Aurrera (errai adarrak, bitelinoetatik): enbor zeliakoa, goiko eta beheko mesenterikoak. Albora: adrenalak, giltzurrunekoak, gonadalak. Atze-albora (segmentu artekoak): saihets artekoak, lunbarrak, sakroak; 7.etik subklabioak, gerriko 5.etik iliako primitiboak.',
    refs: ['w12/2.5/p4', 'w12/2.5/p5', 'w12/2.5/p6', 'w12/2.5.1/p5', 'w12/2.5.2/p3', 'w12/2.5.3/p4', 'w12/2.6/p3'],
  },
  {
    title: 'Gogoratzeko: arteriak ezkerrera, zainak eskuinera',
    body: 'Arterietan ezkerreko piezak geratzen dira (aortaren makoa, beheranzko aorta, hodi arteriosoa). Zainetan (13. gaia) alderantziz: ezkerreko odola eskuinera pasatzen da eta eskuineko zainek osatzen dituzte kabak.',
    refs: ['w12/2.4/p5', 'w13/3/p4'],
    aid: true,
  },
];

/** Which nerve picture a step shows over the arch diagram. */
export type NerveState = 'embryo' | 'adult' | null;

/**
 * Predict-then-see over the arch diagram: the pieces in question glow, their names hidden ("?") until the
 * answer; then the reason and where the notes say it. `ask` and `show` are diagram moments (arteries.ts
 * STAGES) and never go backwards from one step to the next.
 */
export interface PredictStep {
  title: string;
  ask: number;
  show: number;
  lit: string[];
  q?: string;
  options?: string[];
  answer?: number;
  why: string;
  refs: string[];
  nerve?: { ask: NerveState; show: NerveState };
}

export const PREDICT12: PredictStep[] = [
  {
    title: 'Abiapuntua',
    ask: 0,
    show: 0,
    lit: [],
    why: 'Enbor arteriosoaren urrutiko atala (aorta zakua) bi luzapenetan jarraitzen da; 6 aorta arku bikoteek luzapenak bi aorta dortsalekin lotzen dituzte (kronologikoki, zefalikotik kaudalera). Aorta dortsalak T4tik behera fusionatzen dira. Hemendik aurrera: pieza bakoitzak zer bihurtzen den asmatu, eta gero ikusi.',
    refs: ['w12/2/p4', 'w12/2/p5', 'w12/2.1/p3'],
  },
  {
    title: '1., 2. eta 5. arkuak',
    ask: 0,
    show: 2,
    lit: ['a1vR', 'a1vL', 'a1dR', 'a1dL', 'a2vR', 'a2vL', 'a2dR', 'a2dL', 'a5R', 'a5L', 'cranR', 'cranL'],
    q: 'Hiru arku hauek endekatzen dira. Zeinek EZ du ezer uzten?',
    options: ['1. arkuak', '2. arkuak', '5. arkuak'],
    answer: 2,
    why: '1.a eta 2.a lehenak agertzen eta lehenak endekatzen dira, baina atal txiki bat uzten dute: 1.etik arteria maxilarra, 2.etik hioide azpiko eta ointokiko arteriak. 5.a ez da guztiz garatzen (askotan ez da agertu ere egiten) eta ez du ezer sortzen.',
    refs: ['w12/2.3.1/p3', 'w12/2.3.1/p4', 'w12/2.3.1/p5', 'w12/2.3.3/p3'],
  },
  {
    title: 'Enbor arteriosoa eta zakuaren luzapenak',
    ask: 2,
    show: 2,
    lit: ['hornR', 'hornL', 'asc-aorta', 'pulm-trunk', 'sac'],
    q: 'Zakuaren bi luzapenak ez dira berdinak. Zer bihurtzen dira?',
    options: ['Ezkerra → aortaren makoaren hasiera; eskuina → enbor brakiozefalikoa', 'Bi enbor brakiozefaliko, bat alde bakoitzean', 'Eskuina → aortaren makoa; ezkerra → enbor brakiozefalikoa'],
    answer: 0,
    why: 'Enbor arteriosoa trenkadaz bitan banatzen da: goranzko aorta eta birika enborra. Zakuaren ezkerreko luzapena lodiagoa da eta aortaren makoaren hasierako zatia ematen du; eskuinekoa estuagoa da: enbor brakiozefalikoa. Bakarra dago: ez esan "eskuinekoa" edo "ezkerrekoa".',
    refs: ['w12/2.2.1/p8', 'w12/2.2.2/p7', 'w12/2.2.2/p8', 'w12/2.3.4/p11'],
  },
  {
    title: '3. arkuak',
    ask: 3,
    show: 3,
    lit: ['a3ccR', 'a3ccL', 'a3icaR', 'a3icaL', 'ecaR', 'ecaL', 'daCranR', 'daCranL'],
    q: '3. arkuak bi aldeetan berdin garatzen dira ala desberdin?',
    options: ['Berdin: karotidak bi aldeetan', 'Desberdin: ezkerrean aorta, eskuinean subklabioa'],
    answer: 0,
    why: '3. arkuak momentu berean eta bi aldeetan berdin garatzen dira: karotida komuna eta barneko karotidaren hurbileko zatia. Barneko karotidaren urrutiko zatia aorta dortsaletik dator (3. arkuaren gainetik), eta kanpoko karotida karotida komunaren kimu bat da.',
    refs: ['w12/2.3.2/p3', 'w12/2.3.2/p4', 'w12/2.3.2/p5', 'w12/2.3.2/p6'],
  },
  {
    title: '6. arkuak',
    ask: 3,
    show: 4,
    lit: ['a6pR', 'a6pL', 'a6dR', 'a6dL', 'pulmR', 'pulmL'],
    q: 'Bi seigarren arkuetatik, zeinek uzten du hodi arteriosoa?',
    options: ['Ezkerrekoak', 'Eskuinekoak', 'Biek'],
    answer: 0,
    why: 'Bi aldeetan hurbileko atala (eta bertan garatutako hasierako birika arteria) birika arteria bihurtzen da. Urrutiko atala, berriz: ezkerrean hodi arteriosoa (ezkerreko birika arteria aortarekin lotzen du); eskuinean desagertu egiten da.',
    refs: ['w12/2.3.4/p9', 'w12/2.3.4/p10'],
  },
  {
    title: 'Ezkerreko 4. arkua',
    ask: 4,
    show: 4,
    lit: ['a4L', 'is7L'],
    q: 'Ezkerreko 4. arkua, zer bihurtzen da?',
    options: ['Aortaren makoaren urrutiko atala', 'Ezkerreko arteria subklabioa', 'Desagertu egiten da'],
    answer: 0,
    why: 'Ezkerreko 4. arkua aortaren makoaren urrutiko atala da: ezkerreko karotida komunaren eta ezkerreko subklabioaren artekoa. KONTUZ: ezkerreko subklabioa ez dator 4. arkutik; osoa ezkerreko 7. segmentu arteko arteriatik eratzen da.',
    refs: ['w12/2.3.2/p9', 'w12/2.3.2/p10', 'w12/2.3.2/p15'],
  },
  {
    title: 'Eskuineko 4. arkua',
    ask: 4,
    show: 4,
    lit: ['a4R', 'daMidR', 'is7R'],
    q: 'Eskuineko 4. arkua, zer bihurtzen da?',
    options: ['Eskuineko subklabioaren hasierako (hurbileko) atala', 'Aortaren makoa', 'Enbor brakiozefalikoa'],
    answer: 0,
    why: 'Eskuineko subklabioak hiru jatorri ditu: hasierako atala eskuineko 4. arkutik, bitartekoa eskuineko aorta dortsaletik eta urrutikoa eskuineko 7. segmentu arteko arteriatik. Ezkerrean ez: 4.a makoa denez, 7. segmentu artekoa bakarrik geratzen da subklabiorako.',
    refs: ['w12/2.3.2/p11', 'w12/2.3.2/p12', 'w12/2.3.2/p13', 'w12/2.3.2/p17'],
  },
  {
    title: 'Aorta dortsalen atal batzuk',
    ask: 4,
    show: 5,
    lit: ['daDuctR', 'daDuctL', 'daLowR', 'daLowL', 'daMidL', 'fused'],
    q: 'Aorta dortsalaren zein atal desagertzen dira?',
    options: ['Hodi karotideoak (3.–4. arkuen artean) eta eskuineko aorta dortsalaren behealdea', 'Ezkerreko aorta dortsal osoa', 'Fusionatutako aorta dortsal bakarra'],
    answer: 0,
    why: 'III. eta IV. arkuen arteko aorta dortsalaren atalak (hodi karotideoak) desagertzen dira. Eskuinean, 7. segmentu arteko arteriaren eta aorta dortsal komunaren arteko atala ere bai: ezkerreko aorta bakarrik geratzen da, eta beheranzko aorta ezkerreko aorta dortsaletik eratzen da.',
    refs: ['w12/2.4/p4', 'w12/2.4/p5'],
  },
  {
    title: 'Eskuineko nerbio atzerakaria',
    ask: 5,
    show: 5,
    lit: ['a4R', 'a6dR'],
    q: 'Hasieran 6. arkuaren azpitik igotzen da laringera. Helduan, zeren azpitik?',
    options: ['Eskuineko subklabioaren azpitik (4. arkua)', 'Hodi arteriosoaren azpitik', 'Karotida komunaren azpitik'],
    answer: 0,
    why: 'Eskuinean 6. arkuaren urrutiko atala desagertzen da eta 5.a ez da inoiz garatzen: nerbioa gero eta gorago kokatzen da, 4. arkutik sortutako eskuineko subklabioaren hasierako atala inguratu arte.',
    refs: ['w12/2.4/p11', 'w12/2.4/p13'],
    nerve: { ask: 'embryo', show: 'adult' },
  },
  {
    title: 'Ezkerreko nerbio atzerakaria',
    ask: 5,
    show: 5,
    lit: ['a6dL'],
    q: 'Eta ezkerrekoa, helduan, zeren azpitik?',
    options: ['Lotailu arteriosoaren azpitik (6. arkuaren urrutikoa)', 'Ezkerreko subklabioaren azpitik', 'Aortaren makoaren hasieraren azpitik'],
    answer: 0,
    why: 'Ezkerrean 6.aren urrutiko atala ez da desagertzen: hodi arteriosoa da, eta jaio ondoren lotailu arteriosoa. Nerbioa haren azpian geratzen da eta handik igotzen da laringera.',
    refs: ['w12/2.4/p10', 'w12/2.4/p14'],
    nerve: { ask: 'adult', show: 'adult' },
  },
  {
    title: 'Ezkerreko subklabioaren igoera',
    ask: 5,
    show: 5,
    lit: ['is7L', 'a3ccR', 'a3ccL', 'hornR'],
    q: 'Ezkerreko subklabioa 7. segmentu arteko arteriatik dator. Helduan, nondik irteten da?',
    options: ['Aortaren makotik, ezkerreko karotidatik gertu', 'Enbor brakiozefalikotik', 'Beheranzko aortatik, toraxaren behealdean'],
    answer: 0,
    why: 'Bihotza lepotik toraxera jaisten da eta lepoa eratzen da: karotida komunak eta enbor brakiozefalikoa asko luzatzen dira. Ezkerreko subklabioak bere jatorri baxua galtzen du eta askoz gorago kokatzen da: aortaren makotik irteten da, ezkerreko karotidatik gertu.',
    refs: ['w12/2.4/p6', 'w12/2.4/p7', 'w12/2.3.2/p15'],
    nerve: { ask: 'adult', show: 'adult' },
  },
  {
    title: 'Patroi heldua',
    ask: 5,
    show: 5,
    lit: [],
    why: 'Makotik hiru adar: enbor brakiozefalikoa (eskuineko karotida komuna + eskuineko subklabioa), ezkerreko karotida komuna eta ezkerreko subklabioa. Ondoren: margotu pieza bakoitza bere jatorriaren kolorez, beheko ariketan.',
    refs: ['w12/2.3.4/p11', 'w12/2.4/p16'],
    nerve: { ask: 'adult', show: 'adult' },
  },
];

export const WHY12: Why[] = [
  {
    q: 'Zergatik dago enbor brakiozefaliko bakarra, eskuinean?',
    a: 'Zakuaren eskuineko luzapenak (estuagoak) ematen du; ezkerrekoak (lodiagoak) aortaren makoaren hasiera. Ezkerrean karotida komuna eta subklabioa ez dira enbor komun batetik irteten: makotik zuzenean, independenteki.',
    refs: ['w12/2.2.2/p7', 'w12/2.2.2/p8', 'w12/2.4/p16'],
  },
  {
    q: 'Zergatik ditu eskuineko subklabioak hiru jatorri, eta ezkerrekoak bakarra?',
    a: 'Eskuinean 4. arkua, aorta dortsalaren atal bat eta 7. segmentu arteko arteria elkartzen dira. Ezkerrean 4. arkua aortaren makoa da eta aorta dortsala beheranzko aorta: subklabiorako ezkerreko 7. segmentu artekoa bakarrik geratzen da.',
    refs: ['w12/2.3.2/p15', 'w12/2.3.2/p17'],
  },
  {
    q: 'Zergatik dago beheranzko aorta ezkerrean?',
    a: 'Eskuineko aorta dortsalaren atal bat desagertzen da (eskuineko 7. segmentu arteko arteriaren eta aorta dortsal komunaren artekoa): ezkerreko aorta dortsala bakarrik geratzen da.',
    refs: ['w12/2.4/p5'],
  },
  {
    q: 'Zergatik inguratzen du ezkerreko nerbio atzerakariak lotailu arteriosoa?',
    a: 'Hasieran bi nerbioak 6. arkuaren azpitik igotzen dira. Ezkerreko 6.aren urrutikoa hodi arteriosoa da eta jaio ondoren lotailu arteriosoa: ez denez desagertzen, nerbioa haren azpian geratzen da.',
    refs: ['w12/2.4/p10', 'w12/2.4/p14'],
  },
  {
    q: 'Zergatik dago eskuineko nerbio atzerakaria gorago?',
    a: 'Eskuinean 6.aren urrutikoa desagertzen da eta 5.a ez da inoiz garatzen: ez dago ezer bere azpian eusteko, eta nerbioa 4. arkutik sortutako subklabioaren azpiraino igotzen da.',
    refs: ['w12/2.4/p11', 'w12/2.4/p13'],
  },
  {
    q: 'Zergatik ditu barneko karotidak bi jatorri?',
    a: 'Hurbileko zatia 3. arkutik dator; urrutikoa aorta dortsaletik, 3. arkuaren gainetik. Tartean, 3. eta 4. arkuen arteko aorta dortsala (hodi karotideoa) desagertzen da.',
    refs: ['w12/2.3.2/p4', 'w12/2.3.2/p5', 'w12/2.4/p4'],
  },
  {
    q: 'Zergatik luzatzen dira karotida komunak eta enbor brakiozefalikoa?',
    a: 'Tolespenaren eta lepoaren eraketaren ondorioz, bihotza lepo eskualdetik toraxera jaisten da. Arteria horiek asko luzatzen dira, eta ezkerreko subklabioa gorago kokatzen da.',
    refs: ['w12/2.4/p6', 'w12/2.4/p7'],
  },
  {
    q: 'Zertarako da hodi arteriosoa jaio aurretik?',
    a: 'Ezkerreko birika arteria aortarekin lotzen du: birika arteriako odola aortara pasatzen da. Jaio aurretik biriketan erresistentzia handia dagoenez, odol gehiena handik igarotzen da (13. gaia).',
    refs: ['w12/2.4/p14', 'w13/4.1.2/p3'],
  },
  {
    q: 'Nondik ateratzen dira zilborreko arteriak azkenean?',
    a: 'Hasieran aorta dortsaletik; gero barneko arteria iliakoarekin konektatzen dira (bigarren konexioa) eta aortarekiko lotura galtzen dute. Jaio ondoren urrutiko atala erdialdeko zilborreko lotailuak da, eta hurbilekoa goiko gernu maskuriaren arteria.',
    refs: ['w12/2.6/p3', 'w12/2.6/p5', 'w12/2.6/p7', 'w12/2.6/p8'],
  },
];

// ————————————————————————————————————————— topic 13 —————————————————————————————————————————

export const RULES13: Rule[] = [
  {
    title: 'Hiru bikote zain sinura',
    body: 'Bitelinoak (bitelo zakutik, oxigeno gutxi), zilborrekoak (karenatik, oxigenatua) eta kardinal komunak (gorputzetik, oxigeno gutxi). Denak bikoitzak: ezkerrekoak ezkerreko luzapenera, eskuinekoak eskuinekora.',
    refs: ['w13/1/p3', 'w13/1/p4', 'w13/1/p5', 'w13/1/p6'],
  },
  {
    title: 'Arau nagusia: ezkerreko odola eskuinera',
    body: 'Ezkerreko eta eskuineko zainen artean anastomosiak agertzen dira, eta ezkerreko odola eskuinera abiatzen da. Zain sinuaren ezkerreko luzapenak garrantzia galtzen du.',
    refs: ['w13/2/p3', 'w13/3/p4', 'w13/3.1/p15'],
  },
  {
    title: 'Zubi bakoitza ezkerreko zain ezagun bat da',
    body: 'Anastomosiak helduaren zainak dira: ezkerreko brakiozefalikoa (aurreko kardinalak), zeharkako komunikazioak azigosera (kardinal gainekoak), zain esplenikoa (bitelinoak), ezkerreko giltzurrun zaina (kardinal azpikoak), ezkerreko iliako primitiboa (sakrokardinalak).',
    refs: ['w13/3.2/p5', 'w13/2.3.1/p9', 'w13/2.1.2/p5', 'w13/3.1/p6', 'w13/3.1/p9'],
  },
  {
    title: 'Eskuineko zutabea: kabak eta azigos',
    body: 'Beheko kaba hiru segmentutan: gibelekoa (eskuineko hodi hepatokardiakoa), giltzurrunekoa (eskuineko kardinal azpikoa) eta sakrokardinala. Goiko kaba bitan: eskuineko aurreko kardinalaren hurbilekoa + eskuineko kardinal komuna. Azigos: eskuineko kardinal gainekoa + eskuineko atzeko kardinalaren hurbilekoa.',
    refs: ['w13/3.1/p4', 'w13/3.1/p5', 'w13/3.1/p8', 'w13/3.1/p11', 'w13/3.2/p3', 'w13/2.3.1/p5'],
  },
  {
    title: 'Salbuespena: zilborreko zaina ezkerrekoa da',
    body: 'Eskuineko zilborreko zain osoa desagertzen da; ezkerrekoaren urrutikoa geratzen da. Baina hodi benosoaren bidez eskuineko hodi hepatokardiakora (beheko kabara) doa: odola eskuinera iristen da hala ere.',
    refs: ['w13/2.2/p5', 'w13/2.2/p6', 'w13/2.2/p7'],
  },
  {
    title: 'Ezkerreko luzapenetik: sinu koronarioa',
    body: 'Zain sinuaren ezkerreko luzapena ez da guztiz desagertzen: sinu koronarioa eta ezkerreko aurikularen zain laprana sortzen dira.',
    refs: ['w13/3.1/p15'],
  },
  {
    title: 'Fetuan hiru bide labur',
    body: 'Hodi benosoak gibel barneko plexua saihesten du, zulo obalak eskuineko aurikulatik ezkerrekora pasatzen du odola, eta hodi arteriosoak birikak saihesten ditu. Jaiotzean ixten dira eta lotailu bihurtzen.',
    refs: ['w13/4.1.1/p3', 'w13/4.1.2/p3', 'w13/4.2/p3'],
  },
  {
    title: 'Linfa: sei zaku, hodi bakarra',
    body: 'Bi zaku jugular, peritoneo atzekoa, kiloren zisterna eta bi atzeko zaku. Zisternatik bi hodi toraxiko igotzen dira eta bat geratzen da: ezkerreko lotura jugulosubklabioan irekitzen da.',
    refs: ['w13/5/p4', 'w13/5/p5', 'w13/5/p9', 'w13/5/p10'],
  },
];

/** Origins of topic 13 (the colours of veins.ts). */
export type VeinOrigin = 'vit' | 'umb' | 'ant' | 'common' | 'post' | 'sub' | 'sacro' | 'supra' | 'sinus';

/**
 * The bridges: each embryonic pair drawn the same way — right vessel, left vessel and the anastomosis
 * between them — so the same move shows six times. `R`, `L` and `B` list what each part becomes; a part
 * with no fate the notes name is left unnamed (drawn faint in the adult view).
 */
export interface BridgePart {
  /** Which piece of the little drawing: the upper or lower half of a side (a side with only "1" is whole), or the bridge. */
  at: 'R1' | 'R2' | 'L1' | 'L2' | 'B';
  origin: VeinOrigin;
  emb: string;
  /** The adult name; null = disappears; undefined = the notes give none (drawn faint, unnamed). */
  fate?: string | null;
  /** The part that survives in the adult (lit). */
  keep?: boolean;
}

export interface Bridge {
  id: string;
  level: string;
  title: string;
  /** Upper and lower names for the context drawn between the sides. */
  organ: string;
  parts: BridgePart[];
  /** Which side wins (left = the exception). */
  wins: 'R' | 'L' | 'none';
  note?: string;
  refs: string[];
}

export const BRIDGES: Bridge[] = [
  {
    id: 'aurreko',
    level: 'Burua eta lepoa',
    title: 'Aurreko kardinalak',
    organ: 'burua',
    wins: 'R',
    parts: [
      { at: 'R1', origin: 'ant', emb: 'Eskuineko aurreko kardinala, urrutikoa', fate: 'Eskuineko barneko jugularra', keep: true },
      { at: 'R2', origin: 'ant', emb: 'Eskuineko aurreko kardinala, hurbilekoa', fate: 'Goiko kaba (1. zatia)', keep: true },
      { at: 'L1', origin: 'ant', emb: 'Ezkerreko aurreko kardinala, urrutikoa', fate: 'Ezkerreko barneko jugularra', keep: true },
      { at: 'L2', origin: 'ant', emb: 'Ezkerreko aurreko kardinala, hurbilekoa' },
      { at: 'B', origin: 'ant', emb: 'Aurreko kardinalen anastomosia', fate: 'Ezkerreko zain brakiozefalikoa', keep: true },
    ],
    note: 'Goiko kabaren 2. zatia eskuineko kardinal komuna da.',
    refs: ['w13/3.2/p3', 'w13/3.2/p4', 'w13/3.2/p5', 'w13/3.2/p6', 'w13/3.2/p9'],
  },
  {
    id: 'gaineko',
    level: 'Toraxa',
    title: 'Kardinal gainekoak',
    organ: 'saihetsak',
    wins: 'R',
    parts: [
      { at: 'R1', origin: 'post', emb: 'Eskuineko atzeko kardinala, hurbilekoa', fate: 'Azigos (goiko zatia, makoa)', keep: true },
      { at: 'R2', origin: 'supra', emb: 'Eskuineko kardinal gainekoa', fate: 'Azigos zaina', keep: true },
      { at: 'L1', origin: 'supra', emb: 'Ezkerreko kardinal gainekoa, goikoa', fate: 'Hemiazigos laguntzailea (4.–8.)', keep: true },
      { at: 'L2', origin: 'supra', emb: 'Ezkerreko kardinal gainekoa, behekoa', fate: 'Hemiazigos zaina (9.–11.)', keep: true },
      { at: 'B', origin: 'supra', emb: 'Kardinal gaineko zainen anastomosia', fate: 'Zeharkako komunikazioak → azigosera', keep: true },
    ],
    note: '1.–3. saihets arteko espazioetakoak: goi ezkerreko saihets arteko zaina, ezkerreko brakiozefalikora.',
    refs: ['w13/2.3.1/p3', 'w13/2.3.1/p5', 'w13/2.3.1/p7', 'w13/2.3.1/p8', 'w13/2.3.1/p9'],
  },
  {
    id: 'bitelino',
    level: 'Gibela eta duodenoa',
    title: 'Zain bitelinoak',
    organ: 'duodenoa',
    wins: 'R',
    parts: [
      { at: 'R1', origin: 'vit', emb: 'Eskuineko hodi hepatokardiakoa', fate: 'Beheko kaba, gibel segmentua', keep: true },
      { at: 'R2', origin: 'vit', emb: 'Eskuineko bitelinoa, duodeno ingurukoa', fate: 'Porta zaina + goiko mesenterikoa', keep: true },
      { at: 'L1', origin: 'vit', emb: 'Ezkerreko hodi hepatokardiakoa', fate: null },
      { at: 'L2', origin: 'vit', emb: 'Ezkerreko bitelinoa, urrutikoa', fate: 'Beheko mesenterikoa (hondarra)', keep: true },
      { at: 'B', origin: 'vit', emb: 'Bitelinoen arteko anastomosia', fate: 'Zain esplenikoa', keep: true },
    ],
    note: 'Ezkerreko bitelinoaren gainerakoa eta eskuinekoaren urrutikoa desagertzen dira.',
    refs: ['w13/2.1.1/p5', 'w13/2.1.1/p7', 'w13/2.1.2/p3', 'w13/2.1.2/p4', 'w13/2.1.2/p5', 'w13/2.1.3/p4', 'w13/2.1.3/p5'],
  },
  {
    id: 'zilbor',
    level: 'Gibela',
    title: 'Zilborreko zainak',
    organ: 'gibela',
    wins: 'L',
    parts: [
      { at: 'R1', origin: 'umb', emb: 'Eskuineko zilbor-zaina, hurbilekoa', fate: null },
      { at: 'R2', origin: 'umb', emb: 'Eskuineko zilbor-zaina, urrutikoa', fate: null },
      { at: 'L1', origin: 'umb', emb: 'Ezkerreko zilbor-zaina, hurbilekoa', fate: null },
      { at: 'L2', origin: 'umb', emb: 'Ezkerreko zilbor-zaina, urrutikoa', fate: 'Ezk. zilbor-zaina → lotailu borobila', keep: true },
      { at: 'B', origin: 'umb', emb: 'Ezkerreko zilbor-zaina → eskuineko hepatokardiakoa', fate: 'Hodi benosoa → lotailu benosoa', keep: true },
    ],
    note: 'Salbuespena: ezkerrak irauten du. Baina zubia (hodi benosoa, gibelaren AZALEAN) eskuinera doa.',
    refs: ['w13/2.2/p3', 'w13/2.2/p5', 'w13/2.2/p6', 'w13/2.2/p7', 'w13/2.2/p9', 'w13/4.2/p8', 'w13/4.2/p9'],
  },
  {
    id: 'azpiko',
    level: 'Giltzurrunak',
    title: 'Kardinal azpikoak',
    organ: 'giltzurrunak',
    wins: 'R',
    parts: [
      { at: 'R1', origin: 'sub', emb: 'Eskuineko kardinal azpikoa', fate: 'Beheko kaba, giltzurrun segmentua', keep: true },
      { at: 'L1', origin: 'sub', emb: 'Ezkerreko kardinal azpikoa, hurbilekoa', fate: null },
      { at: 'L2', origin: 'sub', emb: 'Ezkerreko kardinal azpikoa, urrutikoa', fate: 'Ezkerreko zain gonadala', keep: true },
      { at: 'B', origin: 'sub', emb: 'Kardinal azpikoen anastomosia', fate: 'Ezkerreko giltzurrun zaina', keep: true },
    ],
    refs: ['w13/3.1/p6', 'w13/3.1/p7', 'w13/3.1/p8'],
  },
  {
    id: 'sakro',
    level: 'Pelbisa',
    title: 'Sakrokardinalak',
    organ: 'pelbisa',
    wins: 'R',
    parts: [
      { at: 'R1', origin: 'sacro', emb: 'Eskuineko sakrokardinala, hurbilekoa', fate: 'Beheko kaba, segmentu sakrokardinala', keep: true },
      { at: 'R2', origin: 'sacro', emb: 'Eskuineko sakrokardinala, urrutikoa', fate: 'Eskuineko iliako primitiboa', keep: true },
      { at: 'L1', origin: 'sacro', emb: 'Ezkerreko sakrokardinala' },
      { at: 'B', origin: 'sacro', emb: 'Sakrokardinalen anastomosia', fate: 'Ezkerreko iliako primitiboa', keep: true },
    ],
    refs: ['w13/3.1/p9', 'w13/3.1/p10', 'w13/3.1/p11', 'w13/3.1/p12'],
  },
];

/**
 * The adult veins for the colouring puzzle: one schematic, seen from the front (the body's right on the
 * viewer's left). Each piece's answer is the origin the notes give it; `neutral` pieces are context.
 */
export interface VeinPiece {
  key: string;
  name: string;
  d: string;
  w: number;
  answer?: VeinOrigin;
  /** Where its name sits and how it is anchored. */
  label: [number, number, 'start' | 'middle' | 'end'];
  ref?: string;
}

export const VEIN_PUZZLE: VeinPiece[] = [
  { key: 'jugR', name: 'Esk. barneko jugularra', d: 'M380,30 L380,112', w: 9, answer: 'ant', label: [368, 62, 'end'], ref: 'w13/3.2/p9' },
  { key: 'jugL', name: 'Ezk. barneko jugularra', d: 'M600,30 L600,112', w: 9, answer: 'ant', label: [612, 62, 'start'], ref: 'w13/3.2/p6' },
  { key: 'bcR', name: 'Esk. brakiozefalikoa', d: 'M380,112 Q380,138 432,142', w: 10, label: [368, 140, 'end'] },
  { key: 'bcL', name: 'Ezk. zain brakiozefalikoa', d: 'M600,112 Q600,142 448,144', w: 10, answer: 'ant', label: [500, 100, 'middle'], ref: 'w13/3.2/p5' },
  { key: 'svc1', name: 'Goiko kaba · goikoa', d: 'M440,146 L440,198', w: 14, answer: 'ant', label: [458, 176, 'start'], ref: 'w13/3.2/p11' },
  { key: 'svc2', name: 'Goiko kaba · behekoa', d: 'M440,198 L440,252', w: 14, answer: 'common', label: [458, 232, 'start'], ref: 'w13/3.2/p12' },
  { key: 'azyArch', name: 'Azigos · makoa', d: 'M340,270 L340,226 Q340,186 428,186', w: 8, answer: 'post', label: [328, 226, 'end'], ref: 'w13/2.3.1/p5' },
  { key: 'azy', name: 'Azigos zaina', d: 'M340,270 L340,486', w: 8, answer: 'supra', label: [328, 410, 'end'], ref: 'w13/2.3.1/p5' },
  { key: 'hemiAcc', name: 'Hemiazigos laguntzailea', d: 'M600,286 L600,392', w: 7, answer: 'supra', label: [612, 312, 'start'], ref: 'w13/2.3.1/p8' },
  { key: 'hemi', name: 'Hemiazigos zaina', d: 'M600,424 L600,520', w: 7, answer: 'supra', label: [612, 504, 'start'], ref: 'w13/2.3.1/p7' },
  { key: 'xAcc', name: 'Zeharkako komunikazioa', d: 'M600,360 C540,362 430,352 344,348', w: 5, answer: 'supra', label: [612, 362, 'start'], ref: 'w13/2.3.1/p9' },
  { key: 'xHemi', name: 'Zeharkako komunikazioa', d: 'M600,462 C540,464 430,454 344,450', w: 5, answer: 'supra', label: [612, 464, 'start'], ref: 'w13/2.3.1/p9' },
  { key: 'cs', name: 'Sinu koronarioa', d: 'M478,326 Q512,340 548,326', w: 9, answer: 'sinus', label: [516, 308, 'middle'], ref: 'w13/3.1/p15' },
  { key: 'ivcH', name: 'Beheko kaba · gibelekoa', d: 'M440,340 L440,480', w: 15, answer: 'vit', label: [458, 410, 'start'], ref: 'w13/3.1/p5' },
  { key: 'ivcR', name: 'Beheko kaba · giltzurrunekoa', d: 'M440,480 L440,640', w: 15, answer: 'sub', label: [428, 662, 'end'], ref: 'w13/3.1/p8' },
  { key: 'ivcS', name: 'Beheko kaba · sakrokardinala', d: 'M440,640 L440,730', w: 15, answer: 'sacro', label: [428, 712, 'end'], ref: 'w13/3.1/p11' },
  { key: 'renL', name: 'Ezk. giltzurrun zaina', d: 'M446,560 L642,566', w: 9, answer: 'sub', label: [540, 546, 'middle'], ref: 'w13/3.1/p6' },
  { key: 'renR', name: 'Esk. giltzurrun zaina', d: 'M434,560 L334,566', w: 8, label: [300, 508, 'middle'] },
  { key: 'gonL', name: 'Ezk. zain gonadala', d: 'M630,568 L630,700', w: 6, answer: 'sub', label: [642, 662, 'start'], ref: 'w13/3.1/p7' },
  { key: 'ilR', name: 'Esk. iliako primitiboa', d: 'M440,730 L360,830', w: 11, answer: 'sacro', label: [372, 794, 'end'], ref: 'w13/3.1/p10' },
  { key: 'ilL', name: 'Ezk. iliako primitiboa', d: 'M440,730 L520,830', w: 11, answer: 'sacro', label: [508, 794, 'start'], ref: 'w13/3.1/p9' },
  { key: 'portal', name: 'Porta zaina', d: 'M886,424 L870,326', w: 11, answer: 'vit', label: [866, 388, 'end'], ref: 'w13/2.1.1/p7' },
  { key: 'smv', name: 'Goiko mesenterikoa', d: 'M894,530 L886,424', w: 8, answer: 'vit', label: [880, 552, 'middle'], ref: 'w13/2.1.2/p4' },
  { key: 'spl', name: 'Zain esplenikoa', d: 'M1020,424 L886,424', w: 8, answer: 'vit', label: [958, 408, 'middle'], ref: 'w13/2.1.2/p5' },
  { key: 'imv', name: 'Beheko mesenterikoa', d: 'M1000,530 L976,425', w: 6, answer: 'vit', label: [1006, 576, 'middle'], ref: 'w13/2.1.2/p5' },
];

/** Context drawn under the puzzle (the portal system is an inset on the right). */
export const VEIN_CONTEXT = {
  heart: { cx: 470, cy: 296, rx: 72, ry: 44, name: 'bihotza' },
  kidneys: [
    { cx: 300, cy: 574, rx: 30, ry: 46 },
    { cx: 672, cy: 574, rx: 30, ry: 46 },
  ],
  liver: { cx: 880, cy: 300, rx: 84, ry: 34, name: 'gibela' },
  spleen: { cx: 1040, cy: 424, rx: 20, ry: 34, name: 'barea' },
} as const;

// —— the fetal blood journey (notes §4) ——

export type Sat = 'high' | 'mix' | 'low' | 'poor';

/** One stretch of the route: a path on the circulation drawing, its blood and its name. */
export interface Route {
  key: string;
  d: string;
  sat: Sat;
  name?: string;
  label?: [number, number, 'start' | 'middle' | 'end'];
  w?: number;
  /** After birth: closed (and what it becomes) or newly used. */
  closes?: string;
  /** Only after birth (the lungs' own return). */
  post?: boolean;
  /** Its blood after birth when it differs. */
  postSat?: Sat;
}

export const ROUTES: Route[] = [
  { key: 'uv', d: 'M168,628 C206,604 252,566 292,530', sat: 'high', name: 'Ezk. zilbor-zaina', label: [222, 572, 'end'], w: 9, closes: 'Gibelaren lotailu borobila' },
  { key: 'dv', d: 'M292,530 C330,500 372,484 415,480', sat: 'high', name: 'Hodi benosoa', label: [330, 486, 'end'], w: 8, closes: 'Lotailu benosoa' },
  { key: 'liverPlex', d: 'M292,530 C300,560 340,566 372,556 C394,548 408,526 415,506', sat: 'mix', name: 'gibel barneko plexua', label: [262, 604, 'middle'], w: 4 },
  { key: 'portal', d: 'M352,650 C362,620 368,592 372,558', sat: 'low', name: 'Porta zaina', label: [344, 646, 'end'], w: 6 },
  { key: 'ivcLow', d: 'M415,690 L415,480', sat: 'low', name: 'Beheko kaba', label: [427, 640, 'start'], w: 11 },
  { key: 'ivcUp', d: 'M415,480 L415,360', sat: 'mix', w: 11, postSat: 'low' },
  { key: 'svc', d: 'M415,84 L415,284', sat: 'low', name: 'Goiko kaba', label: [403, 150, 'end'], w: 11 },
  { key: 'fo', d: 'M450,318 C480,304 512,304 540,312', sat: 'mix', name: 'Zulo|obala', label: [487, 266, 'middle'], w: 6, closes: 'Zulo obala itxita' },
  { key: 'laLv', d: 'M590,344 L590,404', sat: 'mix', w: 7, postSat: 'high' },
  { key: 'raRv', d: 'M420,360 L440,404', sat: 'low', w: 7 },
  { key: 'aoAsc', d: 'M600,404 C632,344 632,270 612,220', sat: 'mix', name: 'Goranzko aorta', label: [638, 316, 'start'], w: 11, postSat: 'high' },
  { key: 'aoArch', d: 'M612,220 C596,160 676,150 690,222', sat: 'mix', w: 11, postSat: 'high' },
  { key: 'head', d: 'M632,174 C626,130 598,98 574,72', sat: 'mix', w: 7, postSat: 'high' },
  { key: 'coron', d: 'M608,410 C634,414 646,430 648,450', sat: 'mix', name: 'Koronarioak', label: [656, 462, 'start'], w: 4, postSat: 'high' },
  { key: 'pt', d: 'M474,404 C490,370 520,330 520,290 C520,266 512,254 500,248', sat: 'low', name: 'Birika|enborra', label: [528, 366, 'start'], w: 11 },
  { key: 'da', d: 'M500,248 C566,236 640,228 690,240', sat: 'low', name: 'Hodi arteriosoa', label: [548, 212, 'middle'], w: 8, closes: 'Lotailu arteriosoa' },
  { key: 'lungs', d: 'M500,248 C460,232 384,228 318,238', sat: 'low', name: 'Biriketara', label: [360, 214, 'middle'], w: 4 },
  { key: 'aoDesc', d: 'M690,222 L690,600', sat: 'poor', name: 'Beheranzko aorta', label: [678, 540, 'end'], w: 11, postSat: 'high' },
  { key: 'ua', d: 'M690,600 C682,700 540,738 400,738 C300,738 214,708 172,672', sat: 'poor', name: 'Zilborreko arteriak', label: [470, 762, 'middle'], w: 7, closes: 'Erdialdeko zilborreko lotailuak' },
  { key: 'pv', d: 'M318,256 C390,274 470,282 540,300', sat: 'high', name: 'Birika zainak', label: [330, 284, 'middle'], w: 6, post: true },
];

/** Chambers and organs of the circulation drawing (names with "|" break in two lines). */
export const CIRC_SHAPES = {
  placenta: { cx: 120, cy: 652, rx: 72, ry: 34, name: 'Karena' },
  liver: { cx: 340, cy: 528, rx: 100, ry: 54, name: 'Gibela' },
  lung: { cx: 252, cy: 244, rx: 70, ry: 40, name: 'Birikak' },
  head: { cx: 530, cy: 46, rx: 76, ry: 28, name: 'Burua' },
  lower: { cx: 415, cy: 700, rx: 66, ry: 20, name: 'Beheko gorputza' },
  heart: { cx: 497, cy: 378, rx: 150, ry: 118, name: '' },
  ra: { x: 380, y: 284, w: 70, h: 76, name: ['Esk.', 'aurikula'] },
  la: { x: 540, y: 284, w: 70, h: 60, name: ['Ezk.', 'aurikula'] },
  rv: { x: 410, y: 404, w: 80, h: 64, name: ['Esk.', 'bentrikulua'] },
  lv: { x: 530, y: 404, w: 84, h: 68, name: ['Ezk.', 'bentrikulua'] },
} as const;

export interface JourneyStep {
  part: 'aurretik' | 'jaiotza' | 'ondoren';
  title: string;
  text: string;
  /** Routes the blood runs along at this step (the dot follows the first). */
  run: string[];
  /** Routes closed by this step (birth). */
  close?: string[];
  sat?: string;
  refs: string[];
}

export const JOURNEY: JourneyStep[] = [
  {
    part: 'aurretik',
    title: 'Karenatik',
    text: 'Karenatik odol oxigenatua itzultzen da ezkerreko zilborreko zainaren bidez.',
    run: ['uv'],
    sat: '%80 inguru',
    refs: ['w13/4.1.1/p3'],
  },
  {
    part: 'aurretik',
    title: 'Hodi benosoa',
    text: 'Odol gehiena gibelaren azaleko hodi benosotik pasatzen da beheko kabara. Kantitate txiki bat gibel barneko plexura sartzen da eta portako odolarekin nahasten.',
    run: ['dv', 'liverPlex', 'portal'],
    refs: ['w13/4.1.1/p3', 'w13/2.2/p7'],
  },
  {
    part: 'aurretik',
    title: 'Beheko kaba',
    text: 'Beheko kabatik gora oxigeno gutxiko odola dator (beheko gorputz adarrak, giltzurrunak): nahasketa. Oxigeno kontzentrazioa jaisten da.',
    run: ['ivcLow', 'ivcUp'],
    refs: ['w13/4.1.1/p3'],
  },
  {
    part: 'aurretik',
    title: 'Zulo obala',
    text: 'Eskuineko aurikulatik, odol-kopururik handiena zulo obala zeharkatuz ezkerreko aurikulara doa (ez osoa). Biriketatik odol txiro kopuru txiki bat heltzen da.',
    run: ['fo'],
    refs: ['w13/4.1.1/p3'],
  },
  {
    part: 'aurretik',
    title: 'Ezkerreko bentrikulua eta aorta',
    text: 'Ezkerreko bentrikulutik aortara. Lehen adarrak koronarioak eta buruarenak dira: miokardioa eta entzefaloa nahiko ondo oxigenatuta.',
    run: ['laLv', 'aoAsc', 'coron', 'aoArch', 'head'],
    refs: ['w13/4.1.1/p3', 'w13/4.3/p4'],
  },
  {
    part: 'aurretik',
    title: 'Goiko kaba eta eskuineko bentrikulua',
    text: 'Goiko kabaren odol txiroa (eta beheko kabaren zati txiki bat) eskuineko aurikulan geratzen da: septum secundum-aren beheko atalak ez du uzten pasatzen. Eskuineko bentrikulura doa.',
    run: ['svc', 'raRv'],
    refs: ['w13/4.1.2/p3'],
  },
  {
    part: 'aurretik',
    title: 'Hodi arteriosoa',
    text: 'Biriketan erresistentzia handia dago: odol gutxi heltzen da biriketara. Gehiena birika enborretik hodi arteriosora eta aortara pasatzen da.',
    run: ['pt', 'da', 'lungs'],
    refs: ['w13/4.1.2/p3'],
  },
  {
    part: 'aurretik',
    title: 'Beheranzko aorta eta karenara',
    text: 'Hodi arteriosoko odolarekin nahastean, beherantz doan odolaren saturazioa asko jaisten da. Zilborreko arterietatik (barneko iliakoetatik) karenara itzultzen da oxigenatzera.',
    run: ['aoDesc', 'ua'],
    sat: '%58 inguru',
    refs: ['w13/4.1.2/p3'],
  },
  {
    part: 'jaiotza',
    title: 'Zilborreko arteriak ixten',
    text: 'Jaio eta 2–3 minutura muskulu lisoa uzkurtzen da (itxiera funtzionala). Urrutikoa: erdialdeko zilborreko lotailuak. Hurbilekoa: goiko gernu maskuriaren arteriak.',
    run: [],
    close: ['ua'],
    refs: ['w13/4.2/p4', 'w13/4.2/p5', 'w13/4.2/p6'],
  },
  {
    part: 'jaiotza',
    title: 'Zilbor-zaina eta hodi benosoa',
    text: 'Arterien ondoren ixten dira, hurrengo minutuetan. Zilbor-zaina: gibelaren lotailu borobila. Hodi benosoa: lotailu benosoa (gibelaren azalean).',
    run: [],
    close: ['uv', 'dv'],
    refs: ['w13/4.2/p7', 'w13/4.2/p8', 'w13/4.2/p9'],
  },
  {
    part: 'jaiotza',
    title: 'Hodi arteriosoa',
    text: 'Ixten da eta lotailu arteriosoa bihurtzen da hirugarren hilabeterako (ezkerreko nerbio laringeo atzerakaria inguruan). Birika arteria eta aorta ez dira gehiago komunikatzen.',
    run: [],
    close: ['da'],
    refs: ['w13/4.2/p10'],
  },
  {
    part: 'jaiotza',
    title: 'Zulo obala',
    text: 'Birika zirkulazioa hastean ezkerreko aurikularen presioa handitzen da: zulo obalaren balbula septum secundum-aren aurka bultzatzen da. Fusioa poliki doa (~urtebete); %20an komunikazio txiki bat geratzen da.',
    run: [],
    close: ['fo'],
    refs: ['w13/4.2/p11'],
  },
  {
    part: 'ondoren',
    title: 'Jaio osteko zirkulazioa',
    text: 'Kabak → eskuineko aurikula → eskuineko bentrikulua → birika arteriak → biriketan oxigenatu → lau birika zainak → ezkerreko aurikula → ezkerreko bentrikulua → aorta → gorputz osoa.',
    run: ['svc', 'ivcLow', 'ivcUp', 'raRv', 'pt', 'lungs', 'pv', 'laLv', 'aoAsc', 'coron', 'aoArch', 'head', 'aoDesc'],
    refs: ['w13/4.3/p3'],
  },
];

export const WHY13: Why[] = [
  {
    q: 'Zergatik dago beheko kaba eskuinean?',
    a: 'Eskuineko piezek osatzen dute: eskuineko hodi hepatokardiakoa, eskuineko kardinal azpikoa eta eskuineko sakrokardinala. Ezkerreko zainen odola anastomosien bidez eskuinera pasatzen da.',
    refs: ['w13/3.1/p4', 'w13/3/p4'],
  },
  {
    q: 'Nondik dator ezkerreko giltzurrun zaina?',
    a: 'Bi kardinal azpikoen arteko anastomositik: ezkerreko odola eskuineko kardinal azpikora (beheko kabaren giltzurrun segmentua) eramaten duen zubia da.',
    refs: ['w13/3.1/p6', 'w13/3.1/p8'],
  },
  {
    q: 'Zergatik ditu goiko kabak bi jatorri?',
    a: 'Eskuineko aurreko kardinalaren hurbileko atala (hasierakoa) eta eskuineko kardinal komuna (bukaerakoa) elkartzen direlako.',
    refs: ['w13/3.2/p3', 'w13/3.2/p11', 'w13/3.2/p12'],
  },
  {
    q: 'Zertarako da hodi benosoa fetuan?',
    a: 'Karenako odol oxigenatua beheko kabara eramaten du gibel barneko plexutik pasa gabe (gibelaren azalean dago). Kantitate txiki bat bakarrik sartzen da gibelera.',
    refs: ['w13/2.2/p7', 'w13/4.1.1/p3'],
  },
  {
    q: 'Zilbor-zaina eta hodi benosoa: gauza bera?',
    a: 'Ez. Ezkerreko zilbor-zaina gibelaren lotailu borobila bihurtzen da (gibeletik zilborrera); hodi benosoa lotailu benosoa (gibelaren azalean).',
    refs: ['w13/4.2/p8', 'w13/4.2/p9'],
  },
  {
    q: 'Zergatik doa odola eskuineko aurikulatik ezkerrekora fetuan?',
    a: 'Birikak ez dira oraindik funtzionatzen ari. Beheko kabako odol-kopururik handiena zulo obala zeharkatuz ezkerreko aurikulara doa, eta handik ezkerreko bentrikulura eta aortara.',
    refs: ['w13/4.1.1/p3'],
  },
  {
    q: 'Zergatik daude bihotza eta burmuina hobeto oxigenatuta?',
    a: 'Aortaren lehen adarrak direlako (koronarioak, buruarenak). Hodi arteriosoko odol txiroa beherago nahasten da, beheranzko aortan; zilborreko arterietan saturazioa %58 ingurukoa da.',
    refs: ['w13/4.1.1/p3', 'w13/4.1.2/p3'],
  },
  {
    q: 'Zergatik ixten da zulo obala jaiotzean?',
    a: 'Birika zirkulazioa hastean ezkerreko aurikularen presioa asko handitzen da: zulo obalaren balbula septum secundum-aren aurka bultzatzen da. Fusioa poliki doa (~urtebete); %20an iragazkor geratzen da.',
    refs: ['w13/4.2/p11'],
  },
  {
    q: 'Nora doa ezkerreko saihets arteko zainen odola?',
    a: '4.–8. espazioetakoa hemiazigos laguntzailera, 9.–11.ekoa hemiazigosera; zeharkako komunikazioen bidez azigosera eta goiko kabara. 1.–3.ekoa goi ezkerreko saihets arteko zainera, ezkerreko brakiozefalikora.',
    refs: ['w13/2.3.1/p7', 'w13/2.3.1/p8', 'w13/2.3.1/p9'],
  },
  {
    q: 'Zer sortzen da zain sinuaren ezkerreko luzapenetik?',
    a: 'Anastomosiengatik garrantzia galtzen du, baina ez da guztiz desagertzen: sinu koronarioa eta ezkerreko aurikularen zain laprana.',
    refs: ['w13/3.1/p15'],
  },
];
