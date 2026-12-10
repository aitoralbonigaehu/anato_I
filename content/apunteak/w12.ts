import type { Deck } from './types';

/**
 * Topic 12 (circulatory system III: arterial system) as study slides.
 * Source: content/notes-text/w12.ts. Every citable sentence cited; zero invented numbers or dates.
 * All 12 figures from public/apunteak/12/ are used beside their matching slides.
 */
export const DECK_12: Deck = {
  week: 12,
  title: 'Zirkulazio-sistema (III): arteria-sistema',
  sections: [
    { number: '1', title: 'Sarrera' },
    { number: '2', title: 'Arku-sistemaren eraketa eta garapena' },
    { number: '2.1', title: 'Garapenaren 27. eguna' },
    { number: '2.2', title: 'Garapenaren 29. eguna' },
    { number: '2.3', title: 'Arkuen garapena' },
    { number: '2.4', title: 'Beste aldaketak arteria arku-sisteman' },
    { number: '2.5', title: 'Beheranzko aortaren garapena' },
    { number: '2.6', title: 'Aortatik ateratzen diren adarrak' },
    { number: '2.7', title: 'Goiko eta beheko gorputz adarren arteriak' },
  ],
  items: [
    // ——————————————————————————————— 1 · sarrera ———————————————————————————————
    {
      kind: 'slide',
      id: 'sarrera',
      section: '1',
      title: 'Enbrioiaren zirkulazio sistema (4.–5. asteak)',
      stage: 'sarrera',
      lead: 'Arteriak bihotzetik gorputzera odola daramaten hodiak dira. Enbrioian bihotz lakioan odolak nahasten dira, eta garapenaren [[n:4.–5. astean]] lepo mailan [[n:6]] faringe arku bikote agertzen dira, bakoitza bere [[zaku:arku aortikoarekin]].',
      steps: [
        {
          head: 'Arteriak eta bihotz lakioa',
          text: 'Arteriak bihotzetik gorputzeko beste ataletarantz odola eramaten dituzten odol-hodiak dira. Enbrioi aroan, hasierako bihotz-hoditik [[k:bihotz lakioa]] garatzen da (irudia: enbrioiaren zirkulazio sistema [[n:4.–5. astean]]).',
          beat: 0,
          notes: ['w12/1/p3/s1', 'w12/1/p4/s1-s2'],
        },
        {
          head: 'Arteria enborra eta bulboa',
          text: 'Bihotz-lakioaren alde bulbarraren urrutiko atalari [[zaku:arteria enbor eta arteria bulboa]] deritzo: hortik garatuko dira gorputzeko arteria garrantzitsuenak (birika-arteria/birika enborra eta aorta-arteria).',
          beat: 1,
          notes: ['w12/1/p4/s3'],
        },
        {
          head: 'Zain muturra: hiru zain bikote',
          text: 'Bihotz-hodiaren beste muturrean (zain muturra) zain-sinua dago; hara heltzen dira ezkerreko eta eskuineko [[k:bitelo-zainak]], [[k:zilborreko zainak]] eta [[k:kardinal komunak]].',
          beat: 2,
          notes: ['w12/1/p4/s4'],
        },
        {
          head: 'Odol nahasketa bihotz lakioan',
          text: '[[k:Zilborreko zainetatik]] karenatik datorren odola oxigenatua da (oxigeno kontzentrazio altukoa), eta [[k:bitelino]] eta [[k:kardinal]] zainetatik datorrenak oxigeno gutxi dauka: [[k:bihotz-lakioan]] biak nahasten dira.',
          beat: 3,
          notes: ['w12/1/p4/s5-s6'],
        },
        {
          head: 'Sei faringe arku bikote',
          text: 'Garapenaren [[n:4–5. astean]], lepo mailan mesodermoz eratutako [[k:faringe arkuak]] agertzen dira: guztira [[n:6]] faringe arku bikote.',
          beat: 4,
          notes: ['w12/1/p5/s1'],
        },
        {
          head: 'Arku bakoitzean nerbioa eta arteria',
          text: 'Arku faringeo bakoitzak bere [[k:gara nerbio]] bat eta arteria bat izango du: [[zaku:arku aortikoak]].',
          beat: 5,
          notes: ['w12/1/p5/s2'],
        },
      ],
      exam: [
        'Bihotz lakioaren alde bulbarraren urrutitik (arteria enborra eta bulboa) birika enborra eta aorta; zain muturrean zilborreko (oxigenatua), bitelo eta kardinal komunak (O₂ gutxi) → odola lakioan nahasten.',
        'Lepo mailan 6 faringe arku bikote (mesodermoa): bakoitzak bere gara nerbioa eta bere arteria (arku aortikoa).',
      ],
      ask: [
        ['Zein egitura du faringe arku bakoitzak?', 'Gara nerbio bat eta arteria bat (arku aortikoa); guztira 6 arku bikote daude.'],
      ],
      figures: [
        { file: 'irudia-1.jpg', caption: 'Enbrioiaren zirkulazio sistema (4.–5. asteak): bihotza, eskuineko arku aortikoak, eskuin eta ezkerreko aorta dortsalak, bitelo eta zilborreko arteriak eta benak, eta bena kardinalak.' },
      ],
    },

    // ——————————————————————————————— 2 · arku-sistema ———————————————————————————————
    {
      kind: 'slide',
      id: 'arku-sistema',
      section: '2',
      title: 'Arku sistemaren eraketa',
      stage: 'arku-sistema',
      lead: '[[zaku:Aorta zakuaren]] bi luzapenak eta bi [[dort:aorta dortsalak]] [[n:6]] aorta-arku bikotek komunikatzen dituzte kronologikoki. Bi aorta dortsalak [[n:4.]] maila torazikotik ([[n:T4]]) behera fusionatzen dira.',
      steps: [
        {
          head: 'Aorta zakua eta bi aorta dortsalak',
          text: 'Enbor arteriosoaren urrutiko ataletik ([[zaku:aorta zakua]]), bi alboko luzapeneko odol-hodi eratzen dira: [[dort:aorta dortsalak]] (eskuinekoa eta ezkerrekoa).',
          beat: 0,
          notes: ['w12/2/p4/s1'],
        },
        {
          head: 'Zeharkako tolespena eta lotura',
          text: 'Enbrioiaren zeharkako tolespenaren ondorioz, bi [[dort:aorta dortsalak]] enbor arteriosoaren urrutiko ataletik ([[zaku:aorta zakua]]) ateratzen diren ezkerreko eta eskuineko [[zaku:luzapenekin]] komunikatzen dira.',
          beat: 1,
          notes: ['w12/2/p4/s2'],
        },
        {
          head: 'Sei aorta-arku bikote',
          text: 'Hasierako garapeneko arku sisteman, komunikazio hauei [[k:aorta-arkuak]] deritze, eta [[n:6]] bikote garatuko dira kronologikoki.',
          beat: 2,
          notes: ['w12/2/p3/s1', 'w12/2/p4/s3'],
        },
        {
          head: 'T4tik behera fusionatuta',
          text: 'Hasieran bi [[dort:aorta dortsal]] banatuta daude, baina garapenean [[n:4.]] maila torazikotik ([[n:T4]]) behera fusionatzen dira, [[dort:aorta dortsal bakarra]] eratuz.',
          beat: 3,
          notes: ['w12/2/p5/s1'],
        },
        {
          head: 'Alde zefalikoan banatuta',
          text: 'Beraz, ezkerreko eta eskuineko [[dort:aorta dortsalak]] soilik [[k:alde zefalikoan]] mantenduko dira banatuta.',
          beat: 4,
          notes: ['w12/2/p5/s2'],
        },
      ],
      exam: [
        'Aorta zakuaren (enbor arteriosoaren urrutia) bi luzapenak eta bi aorta dortsalak 6 aorta-arku bikotek komunikatzen dituzte kronologikoki.',
        'Bi aorta dortsalak T4tik (4. maila torazikoa) behera fusionatzen dira aorta dortsal bakarra eratuz; alde zefalikoan banatuta geratzen dira.',
      ],
      ask: [
        ['Zein mailatik behera fusionatzen dira bi aorta dortsalak?', '4. maila torazikotik (T4) behera; alde zefalikoan banatuta jarraitzen dute.'],
      ],
      figures: [
        { file: 'irudia-2.jpg', caption: 'Arku sistema hasierako garapenean: I–VI aorta arku bikoteak, aorta zakuaren luzapenak eta bi aorta dortsalak behean fusionatzen.' },
      ],
    },

    // ——————————————————————————————— 2.1 · eguna-27 ———————————————————————————————
    {
      kind: 'slide',
      id: 'eguna-27',
      section: '2.1',
      title: 'Garapenaren 27. eguna',
      stage: 'eguna-27',
      lead: '[[n:27. egunean]] aorta arkuak alde zefalikotik kaudalera agertzen dira: [[lehen:I.]] eta [[lehen:II.]] endekatzen hasten dira (hondarrak utziz), [[karot:III.]] handitzen da, [[mako:IV.]] eta [[birik:VI.]] agertzen hasten dira, eta [[lehen:V.]] laster desagertzen da.',
      steps: [
        {
          head: 'Zefalikotik kaudalera (27. eguna)',
          text: 'Garapenaren [[n:27. egunean]], aorta arkuak arku faringeo (brankialen) agerpenarekin batera sortzen dira, [[k:alde zefalikotik kaudalera]].',
          beat: 0,
          notes: ['w12/2.1/p3/s1', 'w12/2.1/p4/s1'],
        },
        {
          head: 'I. arkua → arteria maxilarrak',
          text: '[[lehen:Lehenengo]] aorta-arku bikotea enbor arteriosoaren eta aorta dortsalaren artean agertzen da, baina poliki-poliki endekatu eta ia [[x:arku osoa desagertzen]] da. Geratzen diren ataletatik [[lehen:arteria maxilarrak]] garatzen dira.',
          beat: 1,
          notes: ['w12/2.1/p5/s1-s2'],
        },
        {
          head: 'II. arkua → hioide azpikoa eta ointokikoa',
          text: '[[lehen:Bigarren]] aorta-arkuetan gauza bera: atal garrantzitsuenak [[x:desagertzen]] dira, eta atal txikitik bi arteria garatzen dira: [[lehen:hioide azpiko arteria]] (arteria infrahioideoak) eta [[lehen:ointoki hezurraren arteria]].',
          beat: 2,
          notes: ['w12/2.1/p6/s1-s2'],
        },
        {
          head: 'III. eta IV. arkuak',
          text: '[[karot:Hirugarren aorta-arkuak]] agertu eta tamaina handia hartzen dute; [[mako:laugarren arku-bikotea]] agertzen hasten da.',
          beat: 3,
          notes: ['w12/2.1/p7/s1', 'w12/2.1/p8/s1'],
        },
        {
          head: 'V. arkua desagertzen',
          text: '[[lehen:Bostgarrena]] ez da guztiz garatzen eta denbora gutxitan [[x:desagertzen]] da (askotan ez da agertzen).',
          beat: 4,
          notes: ['w12/2.1/p9/s1-s2'],
        },
        {
          head: 'VI. arkua: hasierako birika arteriak',
          text: '[[birik:Seigarrena]] garatzen hasten da: adartxo batzuk izango ditu, [[birik:hasierako birika arteriak]]. Hauek enbor arteriosotik sortutako [[k:birika enborrarekin]] (eskuineko bentrikulutik irteten dena) kontaktatuko dute.',
          beat: 5,
          notes: ['w12/2.1/p10/s1-s3'],
        },
      ],
      exam: [
        '27. egunean: I. arkua endekatzen → arteria maxilarrak; II. arkua endekatzen → hioide azpiko arteria + ointoki hezurraren arteria.',
        'III. arkuak handitu; IV. bikotea agertzen; V.a ez da guztiz garatzen (askotan ez da agertzen); VI.ean hasierako birika arteriak.',
      ],
      ask: [
        ['Zer geratzen da I. eta II. aorta arkuetatik endekatu ondoren?', 'I. arkutik arteria maxilarrak; II. arkutik hioide azpiko arteria (infrahioideoak) eta ointokiko arteria.'],
      ],
      figures: [
        { file: 'irudia-3.jpg', caption: '27. eguna: 1. aorta arkua itxita (arteria maxilarra geratuz), II–IV arkuak, aorta zakua, hasierako birika arteria eta eskuineko/ezkerreko aorta dortsalak.' },
      ],
    },

    // ——————————————————————————————— 2.2 · eguna-29 ———————————————————————————————
    {
      kind: 'slide',
      id: 'eguna-29',
      section: '2.2',
      title: 'Garapenaren 29. eguna: aorta zakuaren asimetria',
      stage: 'eguna-29',
      lead: '[[n:29. egunean]] I. eta II. arkuak desagertu dira, enbor arteriosoa goranzko aortan eta birika enborrean banatzen da, eta [[zaku:aorta zakuaren]] bi luzapenek bilakaera [[k:ez simetrikoa]] dute.',
      steps: [
        {
          head: 'I. eta II. arkuak guztiz desagertuta',
          text: 'Garapenaren [[n:29. egunean]], [[x:lehenengo eta bigarren arku-aortikoak]] guztiz desagertu dira, aurretik aipatutako arteriak geldituz.',
          beat: 0,
          notes: ['w12/2.2.1/p3/s1', 'w12/2.2.1/p4/s1', 'w12/2.2.1/p5/s1'],
        },
        {
          head: 'III. eta IV. handitzen; V.a desagertzen',
          text: '[[karot:Hirugarren]] eta [[mako:laugarren]] aorta-arkuak tamainaz handitzen dira. [[u:Bostgarren aorta-arkuak agertu baina ia guztiz desagertzen dira oso azkar]] (ez dira garatzen).',
          beat: 1,
          notes: ['w12/2.2.1/p6/s1', 'w12/2.2.1/p7/s1-s2'],
        },
        {
          head: 'Enbor arteriosoa trenkadatuta eta VI. arkua',
          text: 'Enbor arteriosoa trenkadatu ondoren [[n:2]] arteria bereizten dira: [[zaku:goranzko aorta]] (aortaren hasierako zatia) eta [[birik:birika-enborra]]. [[birik:Seigarren arkuak]] birika enborrarekin kontaktatzen du.',
          beat: 2,
          notes: ['w12/2.2.1/p8/s1-s2'],
        },
        {
          head: 'Aorta zakua: garapen ez simetrikoa',
          text: '[[zaku:Aorta-zakua]] goranzko aorta bihurtzen da, eta haren ezkerreko eta eskuineko luzapenetatik arteria berriak eratzen dira [[k:era ez simetrikoan]].',
          beat: 3,
          notes: ['w12/2.2.2/p3/s1', 'w12/2.2.2/p4/s1'],
        },
        {
          head: 'Ezkerreko luzapena (lodiagoa)',
          text: '[[zaku:Ezkerreko luzapenetik]] (lodiagoa) [[k:aorta makoaren hasierako]] zatia eratzen da: goranzko aortaren jarraipena, beheranzko aortarekin jarraia.',
          beat: 4,
          notes: ['w12/2.2.2/p5/s1', 'w12/2.2.2/p7/s1-s2'],
        },
        {
          head: 'Eskuineko luzapena (estuagoa)',
          text: '[[zaku:Eskuineko luzapenetik]] (estuagoa) [[k:arteria brakiozefalikoa]] (besondo buruetako enborra) eratzen da; bertatik eskuineko karotida komuna eta eskuineko arteria subklabioa.',
          beat: 5,
          notes: ['w12/2.2.2/p6/s1', 'w12/2.2.2/p8/s1-s2'],
        },
      ],
      exam: [
        '29. egunean: I. eta II. arkuak desagertuta; III. eta IV. handitu; enbor arteriosotik goranzko aorta eta birika enborra (VI. arkuarekin).',
        'Aorta zakuaren ezkerreko luzapena (lodiagoa) → aorta makoaren hasierako zatia.',
        'Aorta zakuaren eskuineko luzapena (estuagoa) → arteria brakiozefalikoa (esk. karotida komuna + esk. subklabioa).',
      ],
      ask: [
        ['Zer sortzen da aorta zakuaren ezkerreko eta eskuineko luzapenetatik?', 'Ezkerrekotik (lodiagoa) aorta makoaren hasierako zatia; eskuinekotik (estuagoa) arteria brakiozefalikoa.'],
      ],
      figures: [
        { file: 'irudia-4.jpg', caption: '29. eguna (B): goranzko aorta, birika enborra, aorta eta birika arterien arteko trenkada, III, IV eta VI arkuak, hasierako birika arteria eta ezkerreko 7. segmentu arteko arteria.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-1', recap: 'r-1' },

    // ——————————————————————————————— 2.3.1–2.3.2 · hirugarren-arkua ———————————————————————————————
    {
      kind: 'slide',
      id: 'hirugarren-arkua',
      section: '2.3',
      title: 'Lehen hiru arkuen garapena: karotidak',
      stage: 'hirugarren-arkua',
      lead: 'I. eta II. arkuak desagertzean haien hondarrak geratzen dira. [[karot:III. arkuak]] berdin garatzen dira bi aldeetan: [[karot:karotida komunak]] eta [[karot:barneko karotiden]] hurbileko zatia ematen dituzte.',
      steps: [
        {
          head: 'I. arkua (28. eguna) → maxilarrak',
          text: '[[lehen:Lehenengo]] eta bigarren arkuak gutxi gorabehera [[n:28. egunean]] agertu eta gutxira desagertzen dira. Lehenengo arkuetatik ataltxo txiki bat geratzen da: [[lehen:arteria maxilarrak]].',
          beat: 0,
          notes: ['w12/2.3.1/p3/s1', 'w12/2.3.1/p4/s1'],
        },
        {
          head: 'II. arkua → hioideazpikoak eta ointokikoak',
          text: 'Bigarren arkuetatik [[lehen:hioideazpiko arteriak]] eta [[lehen:ointokiko arteriak]] geratzen dira.',
          beat: 1,
          notes: ['w12/2.3.1/p5/s1'],
        },
        {
          head: 'III. arkuak: simetrikoak',
          text: '[[karot:Hirugarren arkuak]] une berean garatzen dira, eta eskuineko eta ezkerreko aldeetan [[k:garapen berdina]] dute.',
          beat: 2,
          notes: ['w12/2.3.2/p3/s1-s2'],
        },
        {
          head: 'Karotida komunak eta barnekoaren hurbila',
          text: 'Ezkerreko eta eskuineko [[karot:III.]] arkuetatik [[karot:arteria karotida komunak]] sortzen dira, eta haietatik irteten diren [[karot:barneko karotiden]] hurbileko zatiak.',
          beat: 3,
          notes: ['w12/2.3.2/p4/s1'],
        },
        {
          head: 'Barneko karotiden urrutiko atala',
          text: 'Atzean dauden [[dort:aorta dortsalen]] urrutiko ataletatik (eskuineko eta ezkerreko alde kranealetik) [[karot:barneko karotiden urrutiko atala]] garatzen da.',
          beat: 4,
          notes: ['w12/2.3.2/p5/s1'],
        },
        {
          head: 'Kanpoko arteria karotidak',
          text: '[[karot:Kanpoko arteria karotidak]] karotida komunaren [[k:ebaginazio edo kimu]] bezala garatzen dira.',
          beat: 5,
          notes: ['w12/2.3.2/p6/s1'],
        },
      ],
      exam: [
        'III. arkuak (bi aldeetan berdin) → arteria karotida komunak + barneko karotiden hurbileko zatiak.',
        'Barneko karotiden urrutiko atala: aorta dortsalen alde kranealetik. Kanpoko karotidak: karotida komunaren kimuak (ebaginazioak).',
      ],
      ask: [
        ['Zein bi jatorri ditu barneko arteria karotidak?', 'Hurbileko zatia III. aorta arkutik; urrutiko atala aorta dortsalen alde kranealetik.'],
        ['Nondik sortzen dira kanpoko arteria karotidak?', 'Karotida komunaren ebaginazio edo kimu bezala.'],
      ],
      warn: [
        {
          text: 'Egunak ez datoz bat apunteetan: 2.1 atalak (27. eguna) dio lehenengo aorta-arku bikotea agertuta dagoela eta endekatzen hasten dela; arkuen garapenaren atalak, berriz, lehenengo eta bigarren arkuak gutxi gorabehera 28. egunean agertzen direla. Bi zenbakiak apunteetakoak dira; biek diote I. eta II. arkuak agertu eta laster desagertzen direla.',
          notes: ['w12/2.1/p4/s1', 'w12/2.1/p5/s1', 'w12/2.3.1/p3/s1'],
        },
      ],
      figures: [
        { file: 'irudia-7.jpg', caption: 'Arkuetatik eratutako arteriak: karotida komunak, barneko eta kanpoko karotidak, hodi karotideoa, aortaren makoa, arteria brakiozefalikoa, subklabioa eta hodi arteriosoa.' },
      ],
    },

    // ——————————————————————————————— 2.3.2–2.3.3 · laugarren-arkua ———————————————————————————————
    {
      kind: 'slide',
      id: 'laugarren-arkua',
      section: '2.3',
      title: 'Laugarren eta bostgarren arkuak',
      stage: 'laugarren-arkua',
      lead: '[[mako:IV. arkuak]] asimetrikoak dira: ezkerrekoak [[mako:aorta makoaren urrutiko atala]] ematen du, eskuinekoak [[mako:eskuineko subklabioaren]] hasiera bakarrik. [[lehen:V. arkuak]] guztiz desagertzen dira.',
      steps: [
        {
          head: 'IV. arkuen garapen asimetrikoa',
          text: 'Ezkerreko eta eskuineko [[mako:laugarren]] aorta-arkuek [[k:garapen desberdina]] dute.',
          beat: 0,
          notes: ['w12/2.3.2/p8/s1', 'w12/2.3.2/p14/s1'],
        },
        {
          head: 'Ezkerreko IV. arkua → makoaren urrutia',
          text: 'Ezkerreko aldetik [[mako:aorta makoaren urrutiko atala]] eratzen da: ezkerreko karotida komunaren eta ezkerreko arteria subklabioaren arteko atala.',
          beat: 1,
          notes: ['w12/2.3.2/p9/s1', 'w12/2.3.2/p15/s1'],
        },
        {
          head: 'Ezkerreko subklabioa (ezk. 7. segmentu artekoa)',
          text: '[[seg:Ezkerreko arteria subklabioa]] ezkerreko [[n:zazpigarren]] lepoko segmentu arteko arteriatik eratzen da; garapenean bere jatorria aldatu eta [[k:askoz gorago]] kokatzen da (ezkerreko karotidatik oso gertu).',
          beat: 2,
          notes: ['w12/2.3.2/p10/s1', 'w12/2.3.2/p15/s2-s4'],
        },
        {
          head: 'Eskuineko IV. arkua → esk. subklabioaren hasiera',
          text: 'Eskuineko IV. arkutik [[mako:eskuineko arteria subklabioaren]] (eskuineko lepauztaipeko arteria) hasierako (proximala) atala eratzen da.',
          beat: 3,
          notes: ['w12/2.3.2/p11/s1', 'w12/2.3.2/p17/s1'],
        },
        {
          head: 'Eskuineko subklabioaren hiru zatiak',
          text: 'Arkuetatik eratutako arteria honek hiru jatorri ditu: hasiera = [[mako:esk. IV. arkua]]; bitarteko atala = [[dort:eskuineko aorta dortsala]]; urrutiko atala = [[seg:eskuineko 7. lepoko segmentu arteko arteria]] (eskuineko aorta dortsaletik irteten dena).',
          beat: 4,
          notes: ['w12/2.3.2/p12/s1', 'w12/2.3.2/p13/s1', 'w12/2.3.2/p16/s1', 'w12/2.3.2/p17/s2'],
        },
        {
          head: 'V. arkuak guztiz desagertzen',
          text: '[[x:Bostgarren arkuak]] guztiz desagertzen dira eta [[k:ez dute ezer sortzen]] (gauza bera gertatzen da [[n:5.]] arku faringeoetan).',
          beat: 5,
          notes: ['w12/2.3.3/p3/s1-s2'],
        },
      ],
      exam: [
        'Ezkerreko IV. arkua → aorta makoaren urrutiko atala (ezk. karotida komunaren eta ezk. subklabioaren artean).',
        'Ezkerreko subklabioa = ezkerreko 7. lepoko segmentu arteko arteria (garapenean gorago kokatzen da, ezk. karotidatik gertu).',
        'Eskuineko subklabioa = esk. IV. arkua (hasiera) + esk. aorta dortsala (bitartekoa) + esk. 7. lepoko segmentu arteko arteria (urrutikoa).',
        'V. arkuak guztiz desagertzen dira eta ez dute ezer sortzen.',
      ],
      ask: [
        ['Zein hiru ataletatik sortzen da eskuineko arteria subklabioa?', 'Hasiera: eskuineko IV. arkutik; bitartekoa: eskuineko aorta dortsaletik; urrutikoa: eskuineko 7. lepoko segmentu arteko arteriatik.'],
        ['Nondik sortzen da ezkerreko arteria subklabioa?', 'Ezkerreko 7. lepoko segmentu arteko arteriatik osorik (ez IV. arkutik).'],
      ],
      warn: [
        {
          text: 'Apunteen testuak, aorta makoaren urrutiko atala aipatu ondoren, «Honako hau, ezkerreko zazpigarren lepoko segmentuarteko arteriatik eratzen da» dio, makoaz ari balitz bezala. Ez: taulak argi uzten du ezkerreko zazpigarren segmentu arteko arteriatik ezkerreko ARTERIA SUBKLABIOA eratzen dela (gero askoz gorago kokatzen dena); makoaren urrutiko atala ezkerreko IV. arkutik dator.',
          notes: ['w12/2.3.2/p15/s2-s4', 'w12/2.3.2/p10/s1', 'w12/2.3.2/p9/s1'],
        },
      ],
      figures: [
        { file: 'irudia-7.jpg', caption: 'IV. arkuen garapen asimetrikoa: ezkerrekoa aortaren makoan, eskuinekoa arteria subklabioaren hasieran (7. segmentu arteko arteria eta aorta dortsalarekin).' },
      ],
    },

    // ——————————————————————————————— 2.3.4 · seigarren-arkua ———————————————————————————————
    {
      kind: 'slide',
      id: 'seigarren-arkua',
      section: '2.3',
      title: 'Seigarren arkuak: birika arteriak eta hodi arteriosoa',
      stage: 'seigarren-arkua',
      lead: '[[birik:VI. arkuetatik]] hasieratik [[birik:hasierako birika arteriak]] sortzen dira. Bi aldeetan hurbileko atalak birika arteriak ematen ditu; urrutiko atala ezkerrean [[birik:hodi arteriosoa]] bihurtzen da eta eskuinean [[x:desagertzen]] da.',
      steps: [
        {
          head: 'Hasierako birika arteriak',
          text: 'Eskuineko eta ezkerreko [[birik:seigarren]] arkuek garapen desberdina dute. Lehen momentutik, seigarren arkuetatik ebaginazio edo adartxoak garatzen dira: [[birik:hasierako birika arteria]].',
          beat: 0,
          notes: ['w12/2.3.4/p3/s1-s2', 'w12/2.3.4/p4/s1'],
        },
        {
          head: 'Ezkerreko hurbila → ezkerreko birika arteria',
          text: 'Ezkerreko aldean, [[n:6.]] arkuaren hurbileko ataletik eta arku honetan garatutako hasierako ezkerreko birika-arteriatik [[birik:ezkerreko birika-arteria]] garatzen da.',
          beat: 1,
          notes: ['w12/2.3.4/p5/s1', 'w12/2.3.4/p9/s1'],
        },
        {
          head: 'Ezkerreko urrutia → hodi arteriosoa',
          text: 'Ezkerreko VI. arkuaren urrutiko ataletik [[birik:hodi arteriosoa]] garatzen da, ezkerreko birika-arteria aorta-arteriarekin komunikatzen duena.',
          beat: 2,
          notes: ['w12/2.3.4/p6/s1', 'w12/2.3.4/p9/s2'],
        },
        {
          head: 'Eskuinean: urrutia desagertu, hurbila birika arteria',
          text: 'Eskuineko aldean, [[x:seigarren arkuaren urrutiko atala]] desagertzen da, eta hurbileko ataletik (eta hasierako eskuineko birika-arteriatik) [[birik:eskuineko birika-arteria]] garatzen da.',
          beat: 3,
          notes: ['w12/2.3.4/p7/s1', 'w12/2.3.4/p8/s1', 'w12/2.3.4/p10/s1'],
        },
      ],
      exam: [
        'Ezkerreko VI. arkua: hurbileko atala (+ hasierako birika arteria) → ezkerreko birika arteria; urrutiko atala → hodi arteriosoa (birika arteria ↔ aorta).',
        'Eskuineko VI. arkua: hurbileko atala (+ hasierako birika arteria) → eskuineko birika arteria; urrutiko atala desagertzen da.',
      ],
      ask: [
        ['Zer gertatzen zaio seigarren arkuaren urrutiko atalari alde bakoitzean?', 'Ezkerrean hodi arteriosoa bihurtzen da (gero lotailu arteriosoa); eskuinean desagertu egiten da.'],
      ],
      figures: [
        { file: 'irudia-5.jpg', caption: 'VI. arkuen emaitza (B): birika enborra, birika arteriak eta ezkerrean hodi arteriosoa aortaren makoarekin komunikatzen.' },
      ],
    },

    // ——————————————————————————————— 2.4 · beste-aldaketak ———————————————————————————————
    {
      kind: 'slide',
      id: 'beste-aldaketak',
      section: '2.4',
      title: 'Arku sistemaren beste lau aldaketak',
      stage: 'beste-aldaketak',
      lead: 'Arkuen bilakaeraz gain, lau aldaketa erabakigarri: [[dort:hodi karotideoak]] eta [[dort:esk. aorta dortsalaren]] beheko zatia [[x:desagertzen]] dira, bihotza toraxera jaisten da eta [[seg:ezk. subklabioa]] makora igotzen da.',
      steps: [
        {
          head: 'Lau aldaketa gehigarri',
          text: 'Garapenean zehar gertatutako aldaketez gain, arteria arku sisteman beste aldaketa mota batzuk ere agertzen dira.',
          beat: 0,
          notes: ['w12/2.4/p3/s1'],
        },
        {
          head: '1. Hodi karotideoak desagertzen',
          text: '[[n:1.]] III. eta IV. arku aortikoen arteko aorta dortsalen atal txikiak [[x:desagertzen]] dira: [[dort:hodi karotideoak]].',
          beat: 1,
          notes: ['w12/2.4/p4/s1'],
        },
        {
          head: '2. Eskuineko aorta dortsala ixten',
          text: '[[n:2.]] Eskuineko VII. lepoko segmentu arteko arteriaren eta aorta dortsal komunaren arteko [[x:eskuineko aortaren]] ataltxoa desagertzen da: [[dort:ezkerreko aorta]] bakarrik geratzen da, eta hortik eratuko da [[dort:beheranzko aorta]].',
          beat: 2,
          notes: ['w12/2.4/p5/s1-s3'],
        },
        {
          head: '3. Bihotza toraxera: karotidak eta brakiozefalikoa luzatu',
          text: '[[n:3.]] Enbrioiaren tolespenengatik bihotz-hodia lepo-eskualdera eta gero torax barrunbera jaisten da: horregatik [[karot:arteria karotida komunak]] eta [[zaku:arteria brakiozefalikoa]] [[k:asko luzatzen]] dira.',
          beat: 3,
          notes: ['w12/2.4/p6/s1-s2'],
        },
        {
          head: '4. Ezkerreko subklabioa makora igotzen',
          text: '[[n:4.]] Lepoaren eraketarekin arteria brakiozefalikoa eta karotidak luzatzen dira, eta ezkerreko lepauztaipeko arteriak ([[seg:ezkerreko subklabioak]]) bere hasierako jatorria galdu eta [[k:askoz gorago]] kokatzen da, aortaren makotik irtenez.',
          beat: 4,
          notes: ['w12/2.4/p7/s1'],
        },
        {
          head: 'Bihotza perikardio barrunbera',
          text: 'Lepoaren eraketarekin, lepo mailan sortutako [[k:bihotza]] toraxeko perikardio barrunbera jaisten da.',
          beat: 5,
          notes: ['w12/2.4/p7/s2'],
        },
      ],
      exam: [
        '1. III. eta IV. arkuen arteko hodi karotideoak desagertzen dira.',
        '2. Eskuineko VII. segmentu arteko arteriaren eta aorta dortsal komunaren arteko atala desagertzen da → beheranzko aorta ezkerreko aorta dortsaletik.',
        '3. Bihotza lepotik toraxeko perikardio barrunbera jaistean karotida komunak eta brakiozefalikoa luzatzen dira.',
        '4. Ezkerreko subklabioa gorago igotzen da eta aortaren makotik irteten da.',
      ],
      ask: [
        ['Zer dira hodi karotideoak eta zer gertatzen zaie?', 'III. eta IV. aorta arkuen arteko aorta dortsalen atal txikiak; desagertu egiten dira.'],
        ['Zergatik eratzen da beheranzko aorta ezkerreko aorta dortsaletik bakarrik?', 'Eskuineko VII. segmentu arteko arteriaren eta aorta dortsal komunaren arteko eskuineko aortaren ataltxoa desagertzen delako.'],
      ],
      figures: [
        { file: 'irudia-7.jpg', caption: 'Hodi karotideoak eta eskuineko aorta dortsala itxita (marra etenez), eta ezkerreko aorta dortsala beheranzko aorta osatzen.' },
      ],
    },

    // ——————————————————————————————— 2.4 · nerbio-atzerakariak ———————————————————————————————
    {
      kind: 'slide',
      id: 'nerbio-atzerakariak',
      section: '2.4',
      title: 'Nerbio laringeo atzerakariak',
      stage: 'nerbio-atzerakariak',
      lead: '[[nerb:Nerbio bagoaren]] ([[n:10.]] bikote kraneala) adarrek IV. eta VI. arkuetako muskulu laringeoak inerbatzen dituzte. Arterien asimetriagatik, [[nerb:ezkerreko atzerakariak]] [[birik:lotailu arteriosoa]] inguratzen du eta [[nerb:eskuinekoak]] [[mako:eskuineko subklabioa]].',
      steps: [
        {
          head: 'Nerbio bagoa (10. bikote kraneala)',
          text: 'IV. eta VI. arku brankialekin erlazionatutako bikote kraneala [[n:10.]] bikotea da: [[nerb:nerbio bagoa]]. Burezurretik irten, lepotik eta toraxetik jaitsi eta diafragma zeharkatuz abdomenera heltzen da, ibilbide luze horretan adarrak emanez.',
          beat: 0,
          notes: ['w12/2.4/p8/s1-s3'],
        },
        {
          head: 'Goiko nerbio laringeoa eta atzerakaria',
          text: 'IV. eta VI. faringe arkuetako muskulu ildaskatuak ([[k:muskulu laringeoak]]) inerbatzen dituzte [[nerb:goiko nerbio laringeoak]] eta [[nerb:nerbio laringeo atzerakariak]] (zintzur nerbio atzerakariak: irten eta gorantz abiatzen delako, laringerantz).',
          beat: 1,
          notes: ['w12/2.4/p8/s4-s5'],
        },
        {
          head: 'Asimetria arterien aldaketengatik',
          text: 'Arterietan gertatutako aldaketen ondorioz, eskuineko eta ezkerreko [[nerb:nerbio atzerakariek]] [[k:kokapen ezberdinak]] izango dituzte.',
          beat: 2,
          notes: ['w12/2.4/p9/s1'],
        },
        {
          head: 'Ezkerrean: VI. arkuaren urrutiko atala',
          text: 'Ezkerreko aldean, [[nerb:ezkerreko nerbio atzerakariak]] ezkerreko [[birik:seigarren arkuaren urrutiko atala]] ([[birik:hodi arteriosoa]]) inguratu eta gorantz abiatzen da.',
          beat: 3,
          notes: ['w12/2.4/p10/s1-s2'],
        },
        {
          head: 'Eskuinean: IV. arkuko subklabioa',
          text: 'Eskuineko nerbio bagotik irtendako [[nerb:eskuineko nerbio laringeo atzerakaria]] gero eta [[k:gorago]] kokatzen da (seigarren arkuak jasandako aldaketengatik eta bostgarrena ez delako inoiz garatzen), IV. arkutik sortutako [[mako:eskuineko arteria subklabioaren]] hasierako atala inguratu arte.',
          beat: 4,
          notes: ['w12/2.4/p11/s1-s2', 'w12/2.4/p12/s1', 'w12/2.4/p13/s1'],
        },
        {
          head: 'Hodi arteriosoa fetuan',
          text: 'Ezkerrean, VI. arkuaren urrutiko atala [[birik:hodi arteriosoa]] bihurtzen da, ezkerreko birika arteria aortarekin komunikatzeko: haren bidez birika arteriatik doan odola aortara pasatzen da.',
          beat: 5,
          notes: ['w12/2.4/p14/s1-s2'],
        },
        {
          head: 'Jaio ostean: lotailu arteriosoa',
          text: 'Jaio ostean, hodi arteriosoa [[birik:lotailu arteriosoa]] bihurtzen da; ondorioz, [[nerb:ezkerreko nerbio laringeo atzerakariak]] lotailu arteriosoa inguratzen du.',
          beat: 6,
          notes: ['w12/2.4/p14/s3-s4'],
        },
      ],
      exam: [
        'Nerbio bagoa (10. bikotea): IV. eta VI. arkuetako muskulu laringeoak → goiko nerbio laringeoa eta nerbio laringeo atzerakaria.',
        'Ezkerreko nerbio laringeo atzerakariak ezkerreko VI. arkuaren urrutiko atala (hodi arteriosoa → jaio ostean lotailu arteriosoa) inguratzen du.',
        'Eskuineko nerbio laringeo atzerakaria gorago igotzen da (esk. VI. urrutia desagertu eta V.a ez da garatzen) → eskuineko subklabioaren hasiera (IV. arkua) inguratzen du.',
      ],
      ask: [
        ['Zein egitura inguratzen du nerbio laringeo atzerakari bakoitzak helduan?', 'Ezkerrekoak lotailu arteriosoa (lehen hodi arteriosoa, ezkerreko VI. arkua); eskuinekoak eskuineko arteria subklabioa (IV. arkua).'],
        ['Zergatik geratzen da eskuineko nerbio atzerakaria ezkerrekoa baino gorago?', 'Eskuineko VI. arkuaren urrutiko atala desagertzen delako eta V. arkua ez delako inoiz garatzen; beraz, IV. arkura (eskuineko subklabioa) igotzen da.'],
      ],
      figures: [
        { file: 'irudia-5.jpg', caption: 'Nerbio bagoak eta atzerakariak garapenean (B): eskuinekoa eskuineko subklabioa inguratzen, ezkerrekoa hodi arteriosoa inguratzen.' },
        { file: 'irudia-6.jpg', caption: 'Heldutako kokapena (C): ezkerreko nerbio atzerakaria lotailu arteriosoa inguratzen, eskuinekoa eskuineko subklabioa.' },
      ],
    },

    // ——————————————————————————————— 2.4 · aorta-heldua ———————————————————————————————
    {
      kind: 'slide',
      id: 'aorta-heldua',
      section: '2.4',
      title: 'Aorta eta haren adarrak helduan',
      stage: 'aorta-heldua',
      lead: 'Ezkerreko bentrikulutik [[zaku:goranzko aorta]], [[zaku:aortaren makoa]] eta [[dort:beheranzko aorta]]. Makotik hiru adar: [[zaku:arteria brakiozefalikoa]] (BAKARRA), [[karot:ezkerreko karotida komuna]] eta [[seg:ezkerreko subklabioa]].',
      steps: [
        {
          head: 'Aorta ezkerreko bentrikulutik',
          text: 'Ezkerreko bentrikulutik sortzen den [[dort:aortak]] hainbat atal ditu, eta eskuineko eta ezkerreko aldeetan adar desberdinak ematen ditu.',
          beat: 0,
          notes: ['w12/2.3.4/p11/s1', 'w12/2.4/p15/s1', 'w12/2.4/p16/s1'],
        },
        {
          head: 'Goranzko aorta',
          text: '[[zaku:Goranzko aorta]] aortaren hurbileko atala da, enbor arteriosotik sortzen dena.',
          beat: 1,
          notes: ['w12/2.4/p16/s2'],
        },
        {
          head: 'Aortaren makoa',
          text: 'Goranzko aorta [[zaku:aortaren makoarekin]] jarraitzen da eta tolestu egiten da (hasierako zatia enbor arteriosoaren / aorta zakuaren ezkerreko adarretik; eskuineko aldean brakiozefalikoa irteten da).',
          beat: 2,
          notes: ['w12/2.3.4/p11/s2', 'w12/2.4/p16/s3'],
        },
        {
          head: 'Beheranzko aorta',
          text: 'Makoaren ondoren jaisten hasten da [[dort:beheranzko aorta]] bezala: toraxetik jaitsi, diafragma zeharkatu eta abdomenera sartzen da.',
          beat: 3,
          notes: ['w12/2.3.4/p11/s3', 'w12/2.3.4/p11/s6', 'w12/2.4/p16/s7-s9'],
        },
        {
          head: '1. adarra: arteria brakiozefalikoa (BAKARRA)',
          text: 'Makotik ateratzen den lehenengo adarra [[zaku:arteria edo enbor brakiozefalikoa]] da ([[k:BAKARRA DAGO]], ez esan eskuinekoa edo ezkerrekoa). Hortik [[karot:eskuineko karotida komuna]] (barneko eta kanpoko karotidak) eta [[mako:eskuineko arteria subklabioa]].',
          beat: 4,
          notes: ['w12/2.3.4/p11/s4', 'w12/2.3.4/p11/s7', 'w12/2.4/p16/s4'],
        },
        {
          head: 'Ezkerrean: bi adar zuzenean makotik',
          text: 'Ezkerreko aldean ez dago enbor komunik: [[karot:ezkerreko karotida komuna]] eta [[seg:ezkerreko arteria subklabioa]] (hasiera batean beheranzko aortatik eta ezkerreko lepoko [[n:7.]] segmentu arteko arterietatik sortzen da, beherago, eta gero makora mugitzen da) [[k:makotik zuzenean]] irteten dira.',
          beat: 5,
          notes: ['w12/2.3.4/p11/s5', 'w12/2.3.4/p11/s8-s9', 'w12/2.4/p16/s5-s6'],
        },
        {
          head: 'Birika arteria (enborra)',
          text: 'Eskuineko bentrikuluaren infundibulutik irteten den [[birik:birika arteriak]] [[n:bi]] adar ditu: eskuineko eta ezkerreko birika arteriak.',
          beat: 6,
          notes: ['w12/2.4/p17/s1'],
        },
      ],
      exam: [
        'Aortaren atalak: goranzko aorta → aortaren makoa → beheranzko aorta (toraxetik, diafragma zeharkatuz, abdomenera).',
        'Aortaren makotik hiru adar ordenan: arteria brakiozefalikoa (BAKARRA → esk. karotida komuna + esk. subklabioa), ezkerreko karotida komuna eta ezkerreko subklabioa.',
        'Eskuineko bentrikuluaren infundibulutik birika arteria → eskuineko eta ezkerreko birika arteriak.',
      ],
      warn: [
        { text: 'Arteria brakiozefalikoa BAKARRA da (eskuinean): ez idatzi inoiz «eskuineko» edo «ezkerreko» brakiozefalikoa.', notes: ['w12/2.3.4/p11/s7'] },
        {
          text: 'Kontuz 2.4 ataleko laburpenarekin. (1) Eskuineko subklabioari buruz «bertatik ezkerreko zazpigarren segmentuarteko arteria sortuko da» dio; ESKUINEKOA izan behar du: eskuineko subklabioaren urrutiko atala eskuineko zazpigarren lepoko segmentu arteko arteriatik dator (laugarren arkuen atala). (2) Beheranzko aortaren ondoan «urrutiko atala, ezkerreko 4. arkutik» dio: hori aortaren makoaren urrutiko atala da; beheranzko aorta ezkerreko aorta dortsaletik dator.',
          notes: ['w12/2.4/p16/s4', 'w12/2.4/p16/s8', 'w12/2.3.2/p17/s2', 'w12/2.4/p5/s3'],
        },
      ],
      ask: [
        ['Zein adar irteten dira aortaren makotik?', 'Lehenengo arteria brakiozefalikoa (bakarra), ondoren ezkerreko karotida komuna eta azkenik ezkerreko arteria subklabioa.'],
      ],
      figures: [
        { file: 'irudia-6.jpg', caption: 'Aorta heldua eta haren adarrak (C): goranzko aorta, aortaren makoa (arteria brakiozefalikoa, ezkerreko karotida komuna, ezkerreko subklabioa), beheranzko aorta, birika arteria eta lotailu arteriosoa.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-2', recap: 'r-2' },

    // ——————————————————————————————— 2.5–2.5.1 · adar-bentralak ———————————————————————————————
    {
      kind: 'slide',
      id: 'adar-bentralak',
      section: '2.5',
      title: 'Beheranzko aorta eta aurreko errai adarrak',
      stage: 'adar-bentralak',
      lead: '[[dort:Beheranzko aortak]] [[n:3]] adar talde ditu: [[dort:aurreko errai adarrak]], [[dort:alboko errai adarrak]] eta [[seg:atze albokoak]] (segmentu artekoak). Aurrekoak bitelo arterietatik datoz: toraxean [[n:5]] bikote hestegorrira eta abdomenean [[n:3]] enbor hestera.',
      steps: [
        {
          head: 'Aorta dortsalaren fusioa eta zilborrekoak',
          text: 'Burualdeko bi [[dort:aorta dortsalak]] fusionatu egin dira. Abdomen mailan aortaren aurreko paretatik «[[dort:zilborreko aorta pare]] bat» sortzen da (apunteen hitzak: hau da, [[dort:zilborreko arteriak]]), oxigeno gutxiko odola karenara eramateko.',
          beat: 0,
          notes: ['w12/2.5/p3/s1-s2', 'w12/2.5/p7/s1'],
        },
        {
          head: 'Bitelo arteriak hasieran',
          text: 'Aurreko errai adarrak hasieran [[k:adar bitelinoak]] dira, bitelo plexuetatik sortutako bitelo arteriak.',
          beat: 1,
          notes: ['w12/2.5.1/p3/s1'],
        },
        {
          head: 'Bitelo zakua endekatzean',
          text: 'Bitelo zakua endekatzen hastean bitelo arteriek ere gauza bera egiten dute, eta haietatik beste mota bateko [[dort:aurreko errai adarrak]] sortzen dira.',
          beat: 2,
          notes: ['w12/2.5.1/p3/s2', 'w12/2.5.1/p9/s1'],
        },
        {
          head: 'Beheranzko aortaren hiru adar taldeak',
          text: 'Torax mailatik behera fusionatutako [[dort:beheranzko aortatik]] [[n:3]] adar talde: [[k:aurreko errai adarrak]] (adar bentralak, hestera), [[k:alboko errai adarrak]] (abdomenean) eta atze alboko adarrak ([[seg:segmentu arteko adarrak]], bilateralak, maila guztietan).',
          beat: 3,
          notes: ['w12/2.5/p3/s3-s4', 'w12/2.5/p4/s1', 'w12/2.5/p5/s1-s2', 'w12/2.5/p6/s1-s2'],
        },
        {
          head: 'Torax mailan: 5 arteria bikote hestegorrira',
          text: 'Torax mailan, toraxeko aortaren aurreko paretatik [[n:5]] arteria bikote sortzen dira [[k:hestegorria]] irrigatzeko.',
          beat: 4,
          notes: ['w12/2.5.1/p4/s1'],
        },
        {
          head: 'Abdomenean: 3 arteria hestera',
          text: 'Abdomen mailan [[n:3]] arteria/enbor: [[dort:enbor zeliakoa]] (aurreko hestea; [[u:barea, area eta gibela irrigatzen ditu]]), [[dort:goiko arteria mesenterikoa]] (bitarteko hestea: duodeno distala eta hesteen bi heren) eta [[dort:beheko arteria mesenterikoa]] (atzeko hestea: azken herena).',
          beat: 5,
          notes: ['w12/2.5.1/p5/s1-s2', 'w12/2.5.1/p6/s1-s2', 'w12/2.5.1/p7/s1-s2', 'w12/2.5.1/p8/s1'],
        },
      ],
      exam: [
        'Beheranzko aortaren 3 adar taldeak: aurreko errai adarrak (hestera), alboko errai adarrak (abdomenean) eta atze albokoak (segmentu arteko arteriak, maila guztietan).',
        'Aurreko errai adarrak (bitelo arterietatik): toraxean 5 bikote hestegorrira; abdomenean enbor zeliakoa (aurreko hestea), goiko a. mesenterikoa (bitartekoa: duodeno distala + 2/3) eta beheko a. mesenterikoa (atzekoa: azken herena).',
      ],
      ask: [
        ['Zein hiru enbor sortzen dira abdomenean aurreko errai adarretatik, eta zer irrigatzen du bakoitzak?', 'Enbor zeliakoa (aurreko hestea: barea, area, gibela), goiko arteria mesenterikoa (bitarteko hestea) eta beheko arteria mesenterikoa (atzeko hestea).'],
      ],
      figures: [
        { file: 'irudia-8.jpg', caption: 'Aorta dortsala, bitelo arteria sarea, bitelo arteriak eta zilborreko arteriak enbrioiaren ebaketa sagitalean.' },
        { file: 'irudia-10.jpg', caption: 'Aurreko errai adarrak: hestegorrirako adarrak, enbor zeliakoa, goiko eta beheko arteria mesenterikoak eta zilborreko arteria.' },
      ],
    },

    // ——————————————————————————————— 2.5.2–2.5.3 · alboko-adarrak ———————————————————————————————
    {
      kind: 'slide',
      id: 'alboko-adarrak',
      section: '2.5',
      title: 'Alboko errai adarrak eta segmentu arteko arteriak',
      stage: 'alboko-adarrak',
      lead: 'Abdomenean [[dort:alboko errai arteriak]] (adrenalak, giltzurrunekoak, gonadalak eta beheko diafragmakoak). Maila guztietan [[seg:segmentu arteko arteriak]] (somiten artean), lepoan anastomosiekin eta [[n:7.]] mailan subklabioekin.',
      steps: [
        {
          head: 'Abdomeneko alboko errai arteriak',
          text: 'Abdomenean [[dort:alboko errai arteriak]] abdomeneko erraiak irrigatzen dituzte (gehiago dira, baina [[n:3]] bakarrik ikasi behar dira).',
          beat: 0,
          notes: ['w12/2.5.2/p3/s1'],
        },
        {
          head: 'Adrenalak, giltzurrunekoak, gonadalak, beheko diafragmakoak',
          text: '[[dort:Erdiko giltzurrun gaineko arteriak]] = arteria adrenalak ([[u:giltzurrun gaineko guruinen irrigazioan parte hartu]]); [[dort:giltzurrun arteriak]] ([[u:giltzurrunak irrigatu]]); [[dort:arteria gonadalak]] ([[u:obulutegiak edo barrabilak irrigatu]]): emakumeetan [[k:obulutegi-arteriak]], gizonetan [[k:arteria espermatikoak]] edo barrabiletako arteriak ([[u:luzeagoak dira beherago daudelako]]); eta [[dort:beheko diafragma arteriak]] (diafragmaren beheko aurpegia irrigatu).',
          beat: 1,
          notes: ['w12/2.5.2/p4/s1', 'w12/2.5.2/p5/s1', 'w12/2.5.2/p6/s1-s2', 'w12/2.5.2/p7/s1'],
        },
        {
          head: 'Segmentu arteko arteriak (somiten artean)',
          text: '[[seg:Segmentu arteko arteriak]] (atze alboko arteriak, somiten artean kokatuak) maila guztietan daude; denetatik [[seg:atzeko adar bat dortsora]] irteten da, bizkarreko muskulu ildaskatuak, orno muina eta larruazala irrigatzeko. Mailaka izen desberdinak dituzte.',
          beat: 3,
          notes: ['w12/2.5.3/p3/s1-s3', 'w12/2.5.3/p8/s1'],
        },
        {
          head: 'Lepoan: luzetarako anastomosiak → orno arteriak',
          text: 'Lepo eskualdean segmentu arteko arterien artean luzetarako [[k:anastomosiak]] (egitura tubularren arteko konexioak) agertzen dira, eta batzuek aortarekin zuten lotura galtzen dute: hortik [[seg:orno arteriak, lepoko arteria sakonak]], lepoko goranzko arteria, epigastrikoak, titiko arteriak…',
          beat: 4,
          notes: ['w12/2.5.3/p4/s2-s3', 'w12/2.5.3/p9/s1'],
        },
        {
          head: 'Torax, gerri eta sakroan',
          text: 'Torax mailan [[seg:saihets arteko arteriak]]; gerri eskualdean [[seg:arteria lunbarrak]] (gerriko arteriak); sakroan [[seg:alboko arteria sakroak]] (alboko errain hezur arteriak).',
          beat: 5,
          notes: ['w12/2.5.3/p5/s1', 'w12/2.5.3/p6/s1', 'w12/2.5.3/p7/s1-s2'],
        },
        {
          head: '7. maila: arteria subklabioak',
          text: 'Lepo eskualdean arteria subklabioen eraketan parte hartzen dute: ez ahaztu [[n:7.]] mailan garatzen diren [[seg:arteria subklabioak]].',
          beat: 6,
          notes: ['w12/2.5.3/p4/s1', 'w12/2.5.3/p10/s1'],
        },
      ],
      exam: [
        'Alboko errai arteriak (abdomenean): erdiko giltzurrun gainekoak (adrenalak), giltzurrun arteriak, gonadalak (obulutegi-arteriak / arteria espermatikoak, [[u:azkenak luzeagoak]]) eta beheko diafragma arteriak.',
        'Segmentu arteko arteriak (atze albokoak, somiten artean): lepoan anastomosiak (orno arteriak…) eta 7. mailan subklabioak; toraxean saihets artekoak; gerrian lunbarrak; sakroan alboko sakroak.',
      ],
      ask: [
        ['[[u:Zergatik dira gizonen arteria espermatikoak emakumeen obulutegi-arteriak baino luzeagoak?]]', '[[u:Barrabilak beherago daudelako.]]'],
        ['Nola sortzen dira orno arteriak lepoan?', 'Lepoko segmentu arteko arterien artean luzetarako anastomosiak eratuz eta aortarekiko lotura galduz.'],
      ],
      warn: [
        {
          text: 'Apunteek «gehiago dira baina 3 bakarrik ikasi behar ditugu» diote, baina jarraian lau zerrendatzen dituzte: adrenalak, giltzurrun arteriak, gonadalak eta beheko diafragma arteriak. Hemen laurak ematen dira, apunteetan bezala.',
          notes: ['w12/2.5.2/p3/s1'],
        },
      ],
      figures: [
        { file: 'irudia-9.jpg', caption: 'Zeharkako ebaketa: errai adar mediala, alboko errai adarra eta segmentu arteko arteria (epimero eta hipomeroaren muskuluetara).' },
        { file: 'irudia-11.jpg', caption: 'Abdomeneko alboko errai arteriak: giltzurrungaineko arteria, behin-betiko giltzurrun arteria eta arteria gonadala.' },
      ],
    },

    // ——————————————————————————————— 2.6 · zilbor-iliakoak ———————————————————————————————
    {
      kind: 'slide',
      id: 'zilbor-iliakoak',
      section: '2.6',
      title: 'Zilborreko eta iliako arteriak',
      stage: 'zilbor-iliakoak',
      lead: 'Gerriko [[k:V.]] segmentu arteko arteriatik [[seg:arteria iliako primitiboak]] (kanpokoa → femorala; barnekoa → pelbisa). [[dort:Zilborreko arteriek]] barneko iliakoarekin konektatu eta jaioan ixten dira (lotailuak + goiko gernu maskuri a.).',
      steps: [
        {
          head: 'Zilborreko arteriak karenara',
          text: 'Aorta dortsalaren urrutiko ataletik (aurreko ataletik, sakro mailan) [[dort:zilborreko arteriak]] irteten dira, karenara oxigeno gutxiko odola garraiatuz oxigenatzeko.',
          beat: 0,
          notes: ['w12/2.6/p3/s1-s2'],
        },
        {
          head: 'Arteria iliako primitiboak (gerriko V.)',
          text: 'Gerriko V. segmentu arteko arteriatik sortzen dira [[seg:arteria iliako primitiboak]] (ezker eta eskuinaldean), aorta dortsalarekin lotuta; haietatik [[n:bi]] adar sortzen dira.',
          beat: 1,
          notes: ['w12/2.6/p3/s5-s7'],
        },
        {
          head: 'Kanpoko iliakoa → arteria femorala',
          text: '[[seg:Kanpoko arteria iliakoa]] luzatu eta iztai lotailuaren azpitik pasatzean [[seg:arteria femorala]] deitzen da: beheko gorputz adarreko arteria gehienak hortik datoz (ia atal guztiak irrigatu, ipurmasaila izan ezik).',
          beat: 2,
          notes: ['w12/2.6/p4/s1-s3'],
        },
        {
          head: 'Zilborrekoak barneko iliakora; barneko iliakoaren adarrak',
          text: '[[dort:Zilborreko arteriek]] aortarekin duten kontaktua galtzen dute, beste arteria batekin kontaktatzeko: [[seg:barneko arteria iliakotik]] irtendako [[seg:goiko gernu maskuriaren arteriarekin]]. Barneko iliakoaren adarrek pelbiseko organoak (gernu maskuria, umetokia, bagina…) eta ipurmasailak irrigatzen dituzte.',
          beat: 3,
          notes: ['w12/2.6/p3/s3', 'w12/2.6/p5/s3'],
        },
        {
          head: 'Bigarren konexioa',
          text: '[[u:Garapenean zilborreko arteriek bigarren konexio bat egiten dute gainerako arteriekin]]: [[u:bigarren konexioaren ondorioz]] [[seg:barneko arteria iliakoa]] [[dort:zilborreko arteriarekin]] konektatzen da; [[u:zilborreko arteriek aorta dortsalarekin zuten konexioa galdu eta bertara konektatzen dira]].',
          beat: 3,
          notes: ['w12/2.6/p3/s4', 'w12/2.6/p5/s1-s2'],
        },
        {
          head: 'Jaio ondoren: lotailuak eta maskuriko arteria',
          text: 'Jaio ondoren, [[dort:zilborreko arteriak]] (fetuaren odol desoxigenatua karenara zeramatenak) ixten dira: urrutiko ataletik [[dort:erdialdeko zilbor lotailuak]]; hurbileko ataletik [[dort:goiko gernu maskuriaren arteria]].',
          beat: 4,
          notes: ['w12/2.6/p6/s1-s2', 'w12/2.6/p7/s1', 'w12/2.6/p8/s1'],
        },
      ],
      exam: [
        'Gerriko V. segmentu arteko arteria → arteria iliako primitiboak → kanpoko iliakoa (iztai lotailu azpitik arteria femorala: hanka gehiena, ipurmasaila ez) + barneko iliakoa (pelbiseko organoak eta ipurmasailak).',
        'Zilborreko arteriek aortarekiko lotura galdu eta barneko iliakoarekin konektatzen dira; jaio ondoren urrutiko atala → erdialdeko zilbor lotailuak, hurbileko atala → goiko gernu maskuriaren arteria.',
      ],
      ask: [
        ['Zer bihurtzen dira zilborreko arteriak jaio ondoren?', 'Urrutiko atala erdialdeko zilbor lotailuak; hurbileko atala goiko gernu maskuriaren arteria.'],
        ['Nondik sortzen dira arteria iliako primitiboak?', 'Gerriko V. segmentu arteko arteriatik.'],
      ],
      figures: [
        { file: 'irudia-10.jpg', caption: 'Zilborreko arteria aorta dortsalaren urrutiko ataletik irteten (gero barneko iliakoarekin konektatuko dena).' },
      ],
    },

    // ——————————————————————————————— 2.7 · gorputz-adarrak ———————————————————————————————
    {
      kind: 'slide',
      id: 'gorputz-adarrak',
      section: '2.7',
      title: 'Goiko eta beheko gorputz adarren arteriak',
      stage: 'gorputz-adarrak',
      lead: 'Apunteen arabera atal hau [[k:ez da jakin beharra]], amaierako laburpena izan ezik: gorputz adarretako [[ard:ardatzeko arteriek]] [[seg:arteria subklabioekin]] edo [[seg:kanpoko arteria iliakoarekin]] kontaktatzen dute; eta ez ahaztu aortaren atalak eta adarren jatorria.',
      notes: ['w12/2.7.2/p4/s1-s2'],
      steps: [
        {
          head: 'Hasierako ardatz arterialak',
          text: 'Goiko eta beheko gorputz adarren hastapen guztietan mesodermotik [[ard:hasierako ardatz arterialak]] garatzen dira; goikoan arteria subklabioekin eta behekoan arteria femoralarekin lotzen dira.',
          beat: 0,
          notes: ['w12/2.7/p3/s1-s2', 'w12/2.7.1/p3/s1'],
        },
        {
          head: 'Goiko adarra: brakiala, hezur artekoa, arku sakona',
          text: 'Urrutiko ataletik, [[ard:arteria brakiala]] [[ard:hezur arteko arteria]] batekin jarraia da, eta hau eskuaurrean [[ard:sakoneko arku]] batekin kontaktatzen du. Arteria guztiak (brakiala, hezur artekoa, arku sakona, [[ard:kubitala, erradiala]]…) [[ard:hasierako ardatz arteriatik]] sortzen dira.',
          beat: 3,
          notes: ['w12/2.7.1/p4/s1-s2'],
        },
        {
          head: 'Subklabioa konektatu bakarrik',
          text: 'Goiko gorputz adarreko arteria sistemara [[seg:arteria subklabioak]] konektatzen dira; horrek ez du esan nahi besoko arteriak subklabioetatik eratortzen direnik: goiko gorputz adarreko sistematik sortzen dira eta subklabioekin [[k:konektatu bakarrik]] egiten dira.',
          beat: 4,
          notes: ['w12/2.7.1/p4/s3-s4'],
        },
        {
          head: 'Beheko adarra: kanpoko iliakoa → femorala',
          text: 'Beheko gorputz adarretan [[seg:kanpoko arteria iliakoa]] jaitsi eta iztai eskualdetik pasatzean [[seg:arteria femorala]] bihurtzen da.',
          beat: 5,
          notes: ['w12/2.7.2/p3/s1'],
        },
        {
          head: 'Hankako ardatz arteria: barneko iliakoarekin',
          text: 'Beheko gorputz adarretako [[ard:hasierako ardatz arteria]] ez da femoralarekin kontaktatzen, [[seg:barneko arteria iliakoarekin]] baizik; hortik oso arteria gutxi garatzen dira: [[ard:arteria ziatikoa]], [[ard:popliteoa]] eta [[ard:arteria peroneoaren]] ataltxoren bat. Gehienak [[seg:arteria femoraletik]] sortzen dira.',
          beat: 6,
          notes: ['w12/2.7.2/p3/s2-s4'],
        },
        {
          head: 'Jakin beharrekoa (laburpena)',
          text: 'ATAL HONETAN JAKIN BEHARREKOA: hasieran goiko eta beheko gorputz adarretan sortzen diren [[ard:ardatzeko arteriek]] bertaraino iritsitako [[seg:kanpoko arteria iliakoarekin]] edo [[seg:arteria subklabioekin]] kontaktatzen dute. Ez ahaztu aortak dauzkan atal desberdinak eta aortatik irteten diren adarrak eta haien jatorria.',
          beat: 6,
          notes: ['w12/2.7.2/p4/s1-s2'],
        },
      ],
      exam: [
        'Gorputz adarretako ardatzeko arteriek (goikoan eta behekoan) arteria subklabioekin edo bertaraino iritsitako kanpoko arteria iliakoarekin kontaktatzen dute.',
        'Ez ahaztu aortaren atal desberdinak eta aortatik irteten diren adarrak eta haien jatorria.',
      ],
      warn: [
        {
          text: 'Gorputz adarren atala apunteetan «EZ DA JAKIN BEHARRA» da, amaierako laburpena izan ezik. Gainera apunteek ez datoz bat hankari buruz: sarrerak eta laburpenak diote ardatz arteriak femoralarekin / kanpoko iliakoarekin konektatzen direla, baina beheko gorputz adarren atalak dio hankako ardatz arteria ez dela femoralarekin kontaktatzen, barneko iliakoarekin baizik (ziatikoa, popliteoa, peroneoaren ataltxo bat), eta gehienak femoraletik sortzen direla. Ikasi laburpena.',
          notes: ['w12/2.7/p3/s2', 'w12/2.7.2/p3/s2-s3', 'w12/2.7.2/p4/s1'],
        },
      ],
      ask: [
        ['Zer da 2.7 ataletik jakin beharrekoa?', 'Gorputz adarretako ardatzeko arteriek arteria subklabioekin edo kanpoko arteria iliakoarekin kontaktatzen dutela; eta aortaren atalak eta adarren jatorria.'],
        ['Besoko arteriak arteria subklabiotik eratortzen dira?', 'Ez: hasierako ardatz arteriatik sortzen dira; subklabioa konektatu bakarrik egiten da.'],
      ],
      figures: [
        { file: 'irudia-12.jpg', caption: 'Goiko gorputz adarren arterien garapena (30, 41 eta 46 egun): hasierako ardatz arteria, arteria brakiala, hezur artekoa, erradiala, kubitala, eskuahurreko arku sakona eta arteria subklabioa.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-3', recap: 'r-3' },
  ],
};
