// 40-minute pre-exam pass over the 22 topics.
// One hand-picked visual per idea (tree, table, chain or side-by-side contrast).
// Every fact comes from the reviewed study data (essentials.json, exam-analysis.json,
// finals.json) or from the explanations of the numbered question bank (165 questions).
//
// Marks on a line:
//   refs  final-exam items that asked it (A–F = the six calls, E/F = 2025–26; '#' = pointed at in a picture)
//   n     appearances of the question family in the numbered bank («agerraldi»)
//   p     asked in a 2026–27 partial

export type Mark = { refs?: string[]; n?: number; p?: boolean };
export type Leaf = Mark & { t: string; s?: string; k?: Leaf[] };
export type Block =
  | { kind: 'tree'; title: string; root: Leaf }
  | { kind: 'table'; title: string; cols: string[]; rows: (Mark & { c: string[] })[] }
  | { kind: 'chain'; title: string; steps: Leaf[]; note?: string }
  | { kind: 'versus'; title: string; sides: (Mark & { name: string; sub?: string; items: Leaf[] })[] };
export type SprintTopic = { topic: number; minutes: number; blocks: Block[] };

// The question families that come back most often in the bank, read before the topics.
export const hitsMinutes = 2.5;
export const sprintHits: { q: string; a: string; n: number; topic: number; refs?: string[]; p?: boolean }[] = [
  { topic: 14, n: 17, q: 'Zein da peritoneo kanpokoa?', a: 'Duodenoaren 3. eta 4. zatiak, area (buztana izan ezik), goranzko eta beheranzko kolonak, ondestea.', refs: ['B10', 'C5'], p: true },
  { topic: 19, n: 11, q: 'Zer dator gandor neuraletik?', a: 'Gongoil espinalak eta autonomoak, Schwannen zelulak, melanozitoak eta giltzurrun gaineko muina. Kortexa EZ.', refs: ['B1', 'C8', 'E1'], p: true },
  { topic: 18, n: 10, q: 'Goiko ezpainaren erdialdea?', a: 'Bi sudur-luzakin medialetatik (maxilar arteko segmentua). Alboak luzakin maxilarretatik.', refs: ['E16', 'F16'] },
  { topic: 2, n: 9, q: 'Zer EZ dago 2. astean?', a: 'Notokorda, lerro primitiboa eta biloxka sekundarioak. Hirurak 3. astekoak dira.', refs: ['A2', 'D10'], p: true },
  { topic: 14, n: 8, q: 'Mesogastrio dortsaletik?', a: 'Epiploi handia, lotailu gastroesplenikoa eta esplenoerrenala.', refs: ['D4'], p: true },
  { topic: 6, n: 8, q: 'Zer EZ dago hasierako zilbor-eraztunean?', a: 'Heste-lakioa. Geroago herniatzen da.', refs: ['B3'], p: true },
  { topic: 6, n: 7, q: 'Haurdunaldiaren iraupena?', a: '280 egun (40 aste) azken hilekoaren lehen egunetik. Ernalkuntzatik 266 egun (38 aste).', refs: ['B2', 'F2'], p: true },
  { topic: 13, n: 7, q: 'Hodi benosoa nondik nora?', a: 'Ezkerreko zilbor-zainetik eskuineko hodi hepatokardiakora (beheko kabara). Gibela saihesten du.', refs: ['C10'], p: true },
  { topic: 17, n: 7, q: 'III. faringe-arkuaren nerbioa?', a: 'IX, glosofaringeoa. II. arkuarena VII da (iaz bi deialdietan).', refs: ['E15', 'F10'], p: true },
  { topic: 10, n: 6, q: 'Arteria-konotik?', a: 'Bi bentrikuluetako irteera leunak. Enbor arteriosotik, aortaren eta birika-enborraren hasierak.', refs: ['B7', 'D19', 'E7', 'F17'] },
  { topic: 4, n: 6, q: 'Zerk eragiten du zeharkako tolespena?', a: 'Somiten hazkundeak. Zefalokaudala, nerbio-sistema zentralaren luzetarako hazkundeak.', refs: ['C11', 'D6', 'A4'] },
  { topic: 13, n: 6, q: 'Zer EZ da gertatzen lehen arnasaldian?', a: 'Eskuineko aurikularen presioa ez da igotzen. Ezkerrekoa igotzen da eta zulo obala ixten da.', refs: ['B6', 'F8'] },
  { topic: 14, n: 6, q: 'Aurreko mesogastriotik?', a: 'Epiploi txikia eta lotailu faltziformea.', refs: ['A12', 'C6'] },
  { topic: 19, n: 6, q: 'Non daude neurona motorrak?', a: 'Oinalde-plakan, bentralean. Hegal-plaka dortsala sentsitiboa da.', refs: ['D13', 'F13'] },
];

export const sprint: SprintTopic[] = [
  {
    topic: 1, minutes: 1,
    blocks: [
      { kind: 'chain', title: 'Lehen astea, egunez egun', steps: [
        { t: 'Obulazioa', s: 'Obozito sekundarioa, II. metafasean geldituta' },
        { t: 'Ernalkuntza', s: 'Tronparen anpuluan. II. meiosia orduan amaitzen da' },
        { t: '3. eguna · morula', s: '16 zelula inguru, mintz peluzidoaren barruan' },
        { t: '4.–5. eguna · blastozistoa', s: 'Blastozelea agertzen da' },
        { t: '6. eguna · habiratzea', s: 'Mintz peluzidorik gabe. Enbrioi-poloko trofoblastoa endometrioan', refs: ['A1', 'C1'] },
      ], note: 'Hipoblastoa eta bi orriko diskoa 2. astekoak dira, ez lehenengokoak.' },
      { kind: 'tree', title: 'Blastozistoaren hiru atalak', root: { t: 'Blastozistoa', k: [
        { t: 'Trofoblastoa', s: 'kanpoko geruza' },
        { t: 'Enbrioblastoa', s: 'polo batean pilatuta' },
        { t: 'Blastozelea', s: 'barrunbea' },
      ] } },
    ],
  },
  {
    topic: 2, minutes: 1,
    blocks: [
      { kind: 'versus', title: '2. astea ala 3. astea?', sides: [
        { name: '2. astean badago', items: [
          { t: 'Epiblastoa eta hipoblastoa', s: 'bi orriko diskoa' },
          { t: 'Amnios-barrunbea', s: 'epiblastoaren aldean' },
          { t: 'Hasierako bitelo-zakua', s: 'hipoblastoa + Heuserren mintza', refs: ['#E6', '#F5'] },
          { t: 'Korion-barrunbea', s: 'enbrioiz kanpoko mesodermoan' },
          { t: 'Biloxka primarioak eta lakuak' },
        ] },
        { name: '3. astekoa da', sub: 'aukera hauek kendu', n: 9, p: true, items: [
          { t: 'Notokorda', refs: ['A2', 'D10'] },
          { t: 'Lerro primitiboa' },
          { t: 'Biloxka sekundarioak' },
        ] },
      ] },
    ],
  },
  {
    topic: 3, minutes: 1.5,
    blocks: [
      { kind: 'tree', title: 'Hiru geruzak epiblastotik', root: { t: 'Epiblastoa', s: 'lerro primitiboa, 15.–16. eguna', k: [
        { t: 'Endodermoa', s: 'lehen zelulek hipoblastoa ordezkatzen dute', refs: ['F1'] },
        { t: 'Mesodermoa', s: 'bi geruzen artean', refs: ['D17'], k: [
          { t: 'Paraxiala', s: 'somitak' },
          { t: 'Bitartekoa', s: 'giltzurruna', refs: ['D18'] },
          { t: 'Albokoa', s: 'paretako eta erraietako orriak, tartean zeloma', refs: ['E2', '#D16'] },
        ] },
        { t: 'Ektodermoa', s: 'azalean geratzen direnak', refs: ['B5'], n: 2, k: [
          { t: 'Plaka neurala', s: 'notokordak induzituta. Notokordarik gabe, hodi neuralik ez' },
        ] },
      ] } },
      { kind: 'chain', title: 'Biloxkak', steps: [
        { t: 'Primarioa', s: 'zitotrofoblastoa erdian' },
        { t: 'Sekundarioa', s: '+ enbrioiz kanpoko mesodermoa' },
        { t: 'Tertziarioa', s: '+ fetuaren odol-hodiak' },
      ], note: 'Fetuaren odola biloxkaren barruan. Amarena biloxken arteko gunean.' },
    ],
  },
  {
    topic: 4, minutes: 1.5,
    blocks: [
      { kind: 'versus', title: 'Bi tolespen, bi kausa', sides: [
        { name: 'Zeharkakoa', sub: 'alboko ertzak hurbildu', refs: ['C11', 'D6'], n: 6, items: [{ t: 'Somiten hazkundea' }] },
        { name: 'Zefalokaudala', sub: 'burua eta isatsa', refs: ['A4'], n: 3, items: [{ t: 'Nerbio-sistema zentralaren luzetarako hazkundea' }] },
      ] },
      { kind: 'chain', title: 'Somita bikoteak · 42–44 guztira', steps: [
        { t: '4', s: 'okzipital' }, { t: '8', s: 'zerbikal' }, { t: '12', s: 'toraziko' },
        { t: '5', s: 'lunbar' }, { t: '5', s: 'sakro' }, { t: '8–10', s: 'kokzigeo', refs: ['A5', 'D11'] },
      ], note: 'Lehen okzipitala eta azken 5–7 kokzigeoak desagertzen dira.' },
      { kind: 'tree', title: 'Somita bakoitzetik', root: { t: 'Somita', k: [
        { t: 'Esklerotoma', s: 'ornoak eta saihetsak' },
        { t: 'Miotoma', s: 'muskuluak' },
        { t: 'Dermatoma', s: 'bizkarreko dermisa' },
      ] } },
    ],
  },
  {
    topic: 5, minutes: 1,
    blocks: [
      { kind: 'chain', title: 'Mugarriak', steps: [
        { t: '3.–8. astea', s: 'enbrioi-aroa, organogenesia' },
        { t: '28. eguna', s: '28 somita bikote inguru' },
        { t: '4. astearen amaiera', s: 'goiko adarren hasikinak', refs: ['E4'] },
        { t: '+2–3 egun', s: 'beheko adarren hasikinak', refs: ['E4'] },
        { t: '42. eguna', s: 'lehen ertzadura, esku- eta oin-plakak' },
        { t: '48. eguna', s: 'bigarren ertzadura, hiru segmentu' },
        { t: '9. astea', s: 'fetu-aroa hasten da', refs: ['F7'] },
      ] },
    ],
  },
  {
    topic: 6, minutes: 2,
    blocks: [
      { kind: 'versus', title: 'Bi korion', sides: [
        { name: 'Korion leuna', sub: 'biloxkak endekatuta', refs: ['B4', 'C13', 'E3'], n: 5, items: [
          { t: '+ amniosa = mintz amniokorionikoa' },
        ] },
        { name: 'Korion hostotsua', sub: 'enbrioi-poloan, biloxkak hazita', refs: ['#D6', '#F6'], items: [
          { t: '+ dezidua basala = karena' },
        ] },
      ] },
      { kind: 'table', title: 'Zenbakiak eta zerrendak', cols: ['Galdera', 'Erantzuna'], rows: [
        { c: ['Karena-muga hasieran', 'Endotelioa, ehun konektiboa, zitotrofoblastoa eta sinzitiotrofoblastoa'] },
        { c: ['Karena-muga 4.–5. hilabetetik', 'Fetuaren kapilar-endotelioa eta sinzitiotrofoblastoa'], refs: ['A6'], n: 4, p: true },
        { c: ['Haurdunaldia', '280 egun azken hilekotik. 266 ernalkuntzatik'], refs: ['B2', 'F2'], n: 7, p: true },
        { c: ['Hasierako zilbor-eraztuna', 'Finkapen-pedikulua (alantoidea eta zilbor-hodiak) eta hodi bitelinoa. Heste-lakiorik EZ'], refs: ['B3'], n: 8, p: true },
        { c: ['Zilbor-hodiak', 'Bi arteria eta zain bat'] },
        { c: ['Trukea', 'Amaren odola biloxken artean, fetuarena kapilarretan. Ez dira nahasten'], refs: ['D12'], n: 2 },
      ] },
    ],
  },
  {
    topic: 7, minutes: 1,
    blocks: [
      { kind: 'tree', title: 'Zeloma eta hiru barrunbeak', root: { t: 'Enbrioi barruko zeloma', s: 'alboko mesodermoaren paretako eta erraietako orrien artean', refs: ['E2'], k: [
        { t: 'Perikardio-barrunbea' }, { t: 'Pleura-barrunbeak' }, { t: 'Peritoneo-barrunbea' },
      ] } },
      { kind: 'table', title: 'Zerk bereizten du zer?', cols: ['Egitura', 'Zer egiten du?'], rows: [
        { c: ['Septum transversuma', 'Perikardioa eta peritoneoa partzialki banatzen ditu'], n: 2, p: true },
        { c: ['Bi erreten perikardioperitoneal', 'Trenkadaren atze-alboetan irekita geratzen dira. Perikardioa eta peritoneoa komunikatzen dituzte'], n: 5 },
        { c: ['Mintz pleuroperikardikoak', 'Pleura eta perikardioa bereizten dituzte'] },
        { c: ['Mintz pleuroperitonealak', 'Pleura eta peritoneoa bereizten dituzte. Erretenak ixten dituzte'] },
      ] },
    ],
  },
  {
    topic: 8, minutes: 1.5,
    blocks: [
      { kind: 'table', title: 'Kartilagotik hezurrera · oinaldea, hezurtze endokondrala', cols: ['Aitzindaria', 'Hezurra edo atala'], rows: [
        { c: ['Kartilago parakordalak', 'Okzipitalaren atal basilarra'] },
        { c: ['Hipofisi-kartilagoak', 'Esfenoidearen gorputza'], refs: ['#E15'], n: 5 },
        { c: ['Begizulo-hegoa', 'Esfenoidearen hego txikia'], refs: ['C14', '#F10'], n: 3, p: true },
        { c: ['Hego tenporala', 'Esfenoidearen hego handia'], refs: ['B9', 'F15'] },
        { c: ['Kapsula periotikoa', 'Tenporalaren harkaitza eta apofisi mastoidea'], refs: ['A7', 'D7'] },
        { c: ['Trenkadatxoak', 'Etmoidearen gorputza'] },
      ] },
      { kind: 'versus', title: 'Mesenkimaren jatorria', sides: [
        { name: 'Gandor neurala', items: [{ t: 'Hipofisi-hodiaren aurreko mesenkima' }] },
        { name: 'Mesodermo paraxiala', items: [
          { t: 'Hipofisi-hodiaren atzekoa' },
          { t: 'Okzipitalaren ezkata', s: 'mintzezko hezurtzea', refs: ['E5'] },
        ] },
      ] },
    ],
  },
  {
    topic: 9, minutes: 1,
    blocks: [
      { kind: 'tree', title: 'Miotomaren bi atalak', root: { t: 'Miotoma', k: [
        { t: 'Epaxiala', s: 'bizkarreko muskulu sakonak · nerbio espinalen atzeko adarrak' },
        { t: 'Hipaxiala', s: 'gorputz-pareta eta gorputz-adarrak · aurreko adarrak' },
      ] } },
      { kind: 'table', title: 'Salbuespenak', cols: ['Muskulua', 'Jatorria', 'Nerbioa edo oharra'], rows: [
        { c: ['Mihiaren barnekoak', 'Somita okzipitalak', 'XII'] },
        { c: ['Begiaren goiko laprana', '3. somitomeroa', 'IV'] },
        { c: ['Begiaren alboko zuzena', '5. somitomeroa', 'VI'] },
        { c: ['Hesteko leuna eta miokardioa', 'Alboko mesodermoaren errai-orria', '—'] },
        { c: ['Iriseko esfinterra eta dilatatzailea', 'Neuroektodermoa (ikusmen-kopa)', 'Ez dira mesodermikoak'] },
      ] },
    ],
  },
  {
    topic: 10, minutes: 2,
    blocks: [
      { kind: 'chain', title: 'Hoditik lakiora', steps: [
        { t: 'Bi endokardio-hodi', refs: ['#D15', '#E11'] },
        { t: 'Zeharkako tolespena', s: 'erdiko lerroan elkartu' },
        { t: 'Bihotz-hodi bakarra' },
        { t: 'Okertzea', s: 'mutur kraniala eskuinera, aurikula ezkerrera' },
      ] },
      { kind: 'table', title: 'Atala → eratorria · arteria-muturretik zain-muturrera', cols: ['Hasierako atala', 'Zer eratzen du?'], rows: [
        { c: ['Enbor arteriosoa', 'Aortaren eta birika-enborraren hasierako zatiak'], refs: ['E7', 'F17'] },
        { c: ['Arteria-konoa (bulboaren erdialdea)', 'Bi bentrikuluetako irteera leunak'], refs: ['B7', 'D19'], n: 6 },
        { c: ['Bulboaren hurbileko zatia', 'Eskuineko bentrikuluaren atal trabekulatua'] },
        { c: ['Hasierako bentrikulua', 'Ezkerreko bentrikuluaren atal trabekulatua'] },
        { c: ['Zain-sinuaren eskuineko adarra', 'Eskuineko aurikularen pareta leuna'], refs: ['C15', '#F13'] },
        { c: ['Zain-sinuaren ezkerreko adarra', 'Sinu koronarioa'] },
        { c: ['Birika-zainen paretak', 'Ezkerreko aurikularen pareta leuna'] },
      ] },
    ],
  },
  {
    topic: 11, minutes: 1.5,
    blocks: [
      { kind: 'tree', title: 'Lau maila, lau trenkada', root: { t: 'Bihotzaren trenkadak', k: [
        { t: 'Aurikulen artean', k: [
          { t: 'Septum primuma', s: 'ezkerrean · goian ostium secunduma · zulo obalaren balbula' },
          { t: 'Septum secunduma', s: 'eskuinean · behean zulo obala · ezkerreko zain-balbularekin bat egiten du', n: 3 },
          { t: 'Jaiotzean', s: 'primuma secundumaren kontra estutzen da', refs: ['F12'] },
        ] },
        { t: 'Erreten aurikulobentrikularra', k: [{ t: 'Endokardio-kuxinak', s: 'eskuineko eta ezkerreko erretenak' }] },
        { t: 'Bentrikuluen artean', k: [
          { t: 'Muskulu-trenkada', s: 'behetik gora', refs: ['#E7'] },
          { t: 'Mintzezko trenkada', s: 'goiko irekidura ixten du' },
        ] },
        { t: 'Irteeretan', k: [{ t: 'Trenkada aortikopulmonarra', s: 'kiribila · aorta eta birika-enborra', refs: ['#F14'] }] },
      ] } },
    ],
  },
  {
    topic: 12, minutes: 2,
    blocks: [
      { kind: 'table', title: 'Arkuak · aldeak axola du', cols: ['Arkua', 'Eskuinean', 'Ezkerrean'], rows: [
        { c: ['Zaku aortikoa', 'Enbor brakiozefalikoa', '—'], refs: ['#F8', 'D15'] },
        { c: ['III', 'Karotida komuna', 'Karotida komuna'], refs: ['#D9'] },
        { c: ['IV', 'Subklabioaren hasiera', 'Aortaren makoaren zati bat'] },
        { c: ['VI', 'Birika-arteriaren hasiera', 'Birika-arteriaren hasiera + hodi arteriosoa'], refs: ['#D10'] },
        { c: ['Nerbio laringeo atzekaria', 'Subklabioa inguratzen du', 'Aortaren makoa, lotailu arteriosoaren ondoan'], refs: ['D1', 'C2'], n: 4, p: true },
      ] },
      { kind: 'chain', title: 'Sabeleko aortaren aurreko adarrak, goitik behera', steps: [
        { t: 'Enbor zeliakoa', s: 'aurreko hestea', refs: ['#E3'] },
        { t: 'Goiko mesenterikoa', s: 'bitarteko hestea' },
        { t: 'Beheko mesenterikoa', s: 'atzeko hestea', refs: ['#D4'] },
      ], note: 'Zilbor-arteria barneko iliakoari lotuta dago. Urrutiko zatia zilbor-lotailu mediala bihurtzen da.' },
    ],
  },
  {
    topic: 13, minutes: 2.5,
    blocks: [
      { kind: 'chain', title: 'Odol oxigenatuaren bidea fetuan', steps: [
        { t: 'Karena' }, { t: 'Ezkerreko zilbor-zaina' },
        { t: 'Hodi benosoa', s: 'gibela saihesten du', refs: ['C10', 'E9'], n: 7, p: true },
        { t: 'Beheko kaba' }, { t: 'Eskuineko aurikula' },
        { t: 'Zulo obala' }, { t: 'Ezkerreko aurikula' },
      ], note: 'Zilbor-arteriek kontrako bidea egiten dute, fetutik karenara.' },
      { kind: 'table', title: 'Jaiotzean', cols: ['Fetuan', 'Jaio ondoren'], rows: [
        { c: ['Ezkerreko zilbor-zaina', 'Gibelaren lotailu biribila'] },
        { c: ['Hodi benosoa', 'Zain-lotailua'] },
        { c: ['Hodi arteriosoa', 'Lotailu arteriosoa'] },
        { c: ['Zilbor-arterien urrutiko zatia', 'Zilbor-lotailu medialak'], refs: ['F6'] },
        { c: ['Zulo obala', 'Ixten da. Ezkerreko aurikularen presioa igotzen da, eskuinekoa EZ'], refs: ['B6', 'F8'], n: 6 },
      ] },
      { kind: 'table', title: 'Zainen jatorria', cols: ['Hasierako zaina', 'Eratorria'], rows: [
        { c: ['Eskuineko kardinal azpikoa', 'Beheko kabaren giltzurrun-segmentua'], refs: ['C3', 'E8'] },
        { c: ['Eskuineko hodi hepatokardiakoa', 'Beheko kabaren gibel-segmentua'] },
        { c: ['Aurreko kardinalen anastomosia', 'Ezkerreko zain brakiozefalikoa'], refs: ['F14'] },
        { c: ['Zain bitelinoak', 'Porta zaina'], refs: ['#E2'] },
        { c: ['Azigosa', 'Goiko kaban irekitzen da'], refs: ['B8'], n: 3 },
      ] },
    ],
  },
  {
    topic: 14, minutes: 3.5,
    blocks: [
      { kind: 'versus', title: 'Peritoneo barruan ala kanpoan?', sides: [
        { name: 'Barruan', sub: 'mesoa mantentzen dute', refs: ['A11', 'D3', 'E12'], n: 5, items: [
          { t: 'Urdaila' }, { t: 'Barea' }, { t: 'Jejunoa eta ileona' },
          { t: 'Zeharkako kolona' }, { t: 'Sigmoidea', refs: ['E12'] },
        ] },
        { name: 'Kanpoan · atzean', sub: 'atzeko paretari finkatuta', refs: ['B10', 'C5'], n: 17, p: true, items: [
          { t: 'Duodenoaren 2.–4. zatiak' }, { t: 'Area', s: 'buztana izan ezik' },
          { t: 'Goranzko kolona' }, { t: 'Beheranzko kolona' }, { t: 'Ondestea' },
        ] },
      ] },
      { kind: 'versus', title: 'Bi mesogastrio', sides: [
        { name: 'Aurrekoa · bentrala', refs: ['A12', 'C6'], n: 6, items: [
          { t: 'Epiploi txikia' }, { t: 'Lotailu faltziformea' },
        ] },
        { name: 'Atzekoa · dortsala', refs: ['D4'], n: 8, p: true, items: [
          { t: 'Epiploi handia', s: 'atzeko orria zeharkako kolonaren mesoarekin fusionatzen da', refs: ['E11'] },
          { t: 'Lotailu gastroesplenikoa', s: 'poltsa omentalaren ezkerreko horman', refs: ['F4'] },
          { t: 'Lotailu esplenoerrenala', refs: ['#E13'] },
        ] },
      ] },
      { kind: 'chain', title: 'Heste-lakioa', steps: [
        { t: 'Ardatza', s: 'goiko arteria mesenterikoa', refs: ['B11'] },
        { t: '270°', s: 'erlojuaren kontra · irteeran 90°, itzuleran 180°' },
        { t: 'Itzulera', s: 'jejunoa lehenik' },
        { t: 'Itsua azkena', s: 'hasieran gibelaren azpian', refs: ['F3'] },
      ], note: 'Adar kaudala: ileon distala, itsua, apendizea, goranzko kolona eta zeharkakoaren hurbileko bi herenak.' },
    ],
  },
  {
    topic: 15, minutes: 1.5,
    blocks: [
      { kind: 'versus', title: 'Metanefrosaren bi jatorriak', sides: [
        { name: 'Blastema metanefrikoa', sub: 'atal iraizlea · nefrona', refs: ['C9', 'E13', 'F11'], n: 2, p: true, items: [
          { t: 'Bowmannen kapsula' }, { t: 'Hodixka proximala' }, { t: 'Henleren lakioa' }, { t: 'Hodixka distala' },
        ] },
        { name: 'Ureter-kimua', sub: 'sistema biltzailea · hodi mesonefrikoaren mutur kaudaletik', refs: ['#D3'], items: [
          { t: 'Ureterra', refs: ['#F3'] }, { t: 'Giltzurrun-pelbisa' }, { t: 'Kalizak' }, { t: 'Hodi biltzaileak' },
        ] },
      ] },
      { kind: 'chain', title: 'Maskuria', steps: [
        { t: 'Sinu urogenitalaren goiko zatia', s: 'gernu-maskuria', refs: ['A17'] },
        { t: 'Alantoidea', s: 'urakoa' },
        { t: 'Erdiko zilbor-lotailua' },
      ], note: 'Glomerulua eta Bowmannen kapsula batera: giltzurrun-korpuskulua.' },
    ],
  },
  {
    topic: 16, minutes: 1.5,
    blocks: [
      { kind: 'versus', title: 'Wolff ala Müller?', sides: [
        { name: 'Wolff · mesonefrikoa', sub: 'gizonezkoan mantentzen da', refs: ['B16', 'C4', 'D2'], items: [
          { t: 'Epididimoaren hodia' }, { t: 'Hodi deferentea', refs: ['#E14'] },
          { t: 'Semen-xixkua' }, { t: 'Eiakulazio-hodia' },
        ] },
        { name: 'Müller · paramesonefrikoa', sub: 'emakumezkoan', refs: ['F18'], items: [
          { t: 'Umetoki-tronpak', s: 'goiko zatiak, bereizita', refs: ['#F12'] },
          { t: 'Umetokiaren gorputza eta lepoa', s: 'beheko zatiak, fusionatuta' },
        ] },
      ] },
      { kind: 'table', title: 'Aukeretan nahasten dituztenak', cols: ['Aitzindaria', 'Eratorria'], rows: [
        { c: ['Barrabil-kordoiak', 'Hodixka seminiferoak. Pubertaroan kanalizatzen dira'], refs: ['E14'], n: 3 },
        { c: ['Mesonefrosaren hodixkak', 'Hodixka eferenteak (ez dira Wolffen hodia)'], n: 5, p: true },
        { c: ['Tolespen urogenitalak', 'Ezpain txikiak'] },
        { c: ['Goragune ezpain-eskrotalak', 'Ezpain handiak edo eskrotoa'], refs: ['A16'] },
        { c: ['Obulutegiko hasierako sexu-kordoiak', 'Endekatzen dira'], refs: ['B17'] },
      ] },
    ],
  },
  {
    topic: 17, minutes: 2.5,
    blocks: [
      { kind: 'table', title: 'Arkua · nerbioa · eratorriak · zenbaki bereko poltsa', cols: ['Arkua', 'Nerbioa', 'Arkutik', 'Poltsatik'], rows: [
        { c: ['I', 'V3', 'Mastekatzeko muskuluak, mailua eta ingudea', 'Tinpano-kutxa eta Eustakioren tronpa'], refs: ['A13', 'B13', 'C18', 'D8'] },
        { c: ['II', 'VII', 'Mimikako muskuluak eta estribua', 'Ahosabaiko amigdalaren epitelioa'], refs: ['E15', 'F10', 'F9'], n: 4 },
        { c: ['III', 'IX', 'Muskulu estilofaringeoa', 'Timoa eta beheko paratiroideak'], n: 7, p: true },
        { c: ['IV', 'X · goiko laringeoa', 'Faringeko ertzatzaileak', 'Goiko paratiroideak'] },
        { c: ['VI', 'X · atzekaria', 'Laringe barneko muskuluak, krikotiroideoa izan ezik', '—'], refs: ['B15'] },
      ] },
      { kind: 'versus', title: 'Poltsa ala arraildura?', sides: [
        { name: 'Poltsa', sub: 'barruan · endodermoa', items: [{ t: 'Mailua eta ingudea EZ dira poltsakoak, I. arkukoak baizik', refs: ['C18', 'D8'] }, { t: 'Tiroidea ez dator poltsa batetik' }] },
        { name: 'Arraildura', sub: 'kanpoan · ektodermoa', items: [{ t: 'I. arraildura: kanpoko entzumen-hodia' }] },
      ] },
    ],
  },
  {
    topic: 18, minutes: 2,
    blocks: [
      { kind: 'tree', title: 'Ezpaina eta ahosabaia', root: { t: 'Aurpegiko luzakinak', s: 'mesenkima buruko gandor neuraletik', refs: ['B12'], k: [
        { t: 'Bi sudur-luzakin medialak', s: 'maxilar arteko segmentua', refs: ['E16', 'F16'], n: 10, k: [
          { t: 'Goiko ezpainaren erdialdea', s: 'filtruma' },
          { t: 'Lau ebakortzen hezur-atala' },
          { t: 'Ahosabai primarioa', refs: ['#F11'], p: true },
        ] },
        { t: 'Luzakin maxilarrak', k: [
          { t: 'Ezpainaren alboak' },
          { t: 'Ahosabai sekundarioa', s: 'ahosabai-plakak erdiko lerroan fusionatuta', refs: ['#E9'] },
        ] },
      ] } },
      { kind: 'table', title: 'Mihiaren inerbazioa', cols: ['Eremua', 'Sentsibilitate orokorra', 'Dastamena'], rows: [
        { c: ['Aurreko bi herenak', 'V3 · mihi-nerbioa', 'VII · tinpano-korda'], refs: ['A14', 'B14'] },
        { c: ['Atzeko herena', 'IX', 'IX'] },
        { c: ['Epiglotisaren ingurua', 'X · goiko laringeoa', 'X'] },
        { c: ['Muskuluak', 'XII · somita okzipitaletatik', '—'] },
      ] },
    ],
  },
  {
    topic: 19, minutes: 2.5,
    blocks: [
      { kind: 'versus', title: 'Gandorra ala hodia?', sides: [
        { name: 'Gandor neurala', sub: 'migratzen du', refs: ['B1', 'C8', 'E1'], n: 11, p: true, items: [
          { t: 'Gongoil espinalak' }, { t: 'Gongoil autonomoak', s: 'aorta aurrekoak barne', refs: ['B20'] },
          { t: 'Schwannen zelulak' }, { t: 'Melanozitoak' },
          { t: 'Giltzurrun gaineko muina', s: 'kortexa EZ, mesodermoa da', refs: ['E1'] },
        ] },
        { name: 'Hodi neurala', sub: 'nerbio-sistema zentrala', items: [
          { t: 'Mantua → gai grisa', s: 'neuroblastoak', refs: ['E17'], n: 3 },
          { t: 'Geruza marginala → gai zuria', s: 'axoiak', p: true },
          { t: 'Oinalde-plaka · bentrala → motorra', s: 'aurreko adarra', refs: ['D13', 'F13'], n: 6 },
          { t: 'Hegal-plaka · dortsala → sentsitiboa', s: 'atzeko adarra', n: 5 },
          { t: 'Alboko adarra T1–L2', s: 'sinpatiko gongoilaurrekoak' },
        ] },
      ] },
      { kind: 'table', title: 'Zutabe eferenteak', cols: ['Zutabea', 'Zer inerbatzen du?'], rows: [
        { c: ['Eferente somatikoa', 'Eskeleto-muskulu somatikoak: enborra, adarrak, mihia, begia'], refs: ['B18'] },
        { c: ['Errai-eferente berezia', 'Faringe-arkuetako muskulu ildaskatuak: mimika, murtxikapena'] },
        { c: ['Errai-eferente orokorra', 'Muskulu leuna, bihotza eta guruinak. Bagoaren parasinpatikoa'], refs: ['D5', 'C17'], n: 2 },
      ] },
    ],
  },
  {
    topic: 20, minutes: 1.5,
    blocks: [
      { kind: 'tree', title: 'Hiru xixkutatik bostera', root: { t: 'Hodi neuralaren mutur kraniala', k: [
        { t: 'Prosentzefaloa', k: [
          { t: 'Telentzefaloa', s: 'hemisferioak, kortexa · alboko bentrikuluak', refs: ['#F1'] },
          { t: 'Dientzefaloa', s: 'talamoa, hipotalamoa · III. bentrikulua', refs: ['D9', '#E1'] },
        ] },
        { t: 'Mesentzefaloa', k: [
          { t: 'Mesentzefaloa', s: 'kolikuluak · Silvioren akueduktua', refs: ['#D12'] },
        ] },
        { t: 'Erronbentzefaloa', s: 'IV. bentrikulua', k: [
          { t: 'Metentzefaloa', s: 'zubia eta garuntxoa', refs: ['C7', '#E8'] },
          { t: 'Mielentzefaloa', s: 'erraboila', refs: ['E18'] },
        ] },
      ] } },
      { kind: 'versus', title: 'Hipofisiaren bi jatorriak', sides: [
        { name: 'Rathkeren poltsa', sub: 'estomodeoaren sabaiko ektodermoa', refs: ['F5'], n: 5, items: [{ t: 'Adenohipofisia' }] },
        { name: 'Infundibulua', sub: 'dientzefaloaren zorua', p: true, items: [{ t: 'Neurohipofisia' }] },
      ] },
    ],
  },
  {
    topic: 21, minutes: 1.5,
    blocks: [
      { kind: 'tree', title: 'Belarriaren hiru atalak', root: { t: 'Belarria', k: [
        { t: 'Kanpokoa', k: [{ t: 'I. arraildura', s: 'kanpoko entzumen-hodia · ektodermoa' }] },
        { t: 'Tinpano-mintza', s: 'hiru geruza: ektodermoa, mesodermoa, endodermoa', refs: ['A15'] },
        { t: 'Erdikoa', k: [
          { t: 'I. poltsa', s: 'urrutikoa tinpano-kutxa · hurbilekoa Eustakioren tronpa' },
          { t: 'Hezurtxoak', s: 'I. arkutik mailua eta ingudea · II.etik estribua' },
        ] },
        { t: 'Barnekoa · otozistoa', s: 'entzumen-plakoda, azaleko ektodermoa', k: [
          { t: 'Atal bentrala · sakulua', s: 'koklea-hodia, barruan Cortiren organoa', refs: ['C16', 'D14', 'E20'], n: 4 },
          { t: 'Atal dortsala · utrikulua', s: 'hodi erdizirkularrak' },
        ] },
      ] } },
    ],
  },
  {
    topic: 22, minutes: 1.5,
    blocks: [
      { kind: 'tree', title: 'Bi ektodermo, begi bat', root: { t: 'Begia', k: [
        { t: 'Azaleko ektodermoa', refs: ['E19'], n: 2, k: [
          { t: 'Kristalino-plakoda → kristalino-xixkua → kristalinoa', refs: ['#F4'] },
        ] },
        { t: 'Neuroektodermoa · dientzefaloa', s: 'ikusmen-xixkua → ikusmen-kopa', k: [
          { t: 'Kanpoko geruza', s: 'pigmentu-epitelioa' },
          { t: 'Barneko geruza', s: 'erretina neurala · gongoil-zelulen axoiak: II. nerbioa' },
          { t: 'Iriseko esfinterra eta dilatatzailea' },
          { t: 'Ildo koroidea', s: 'arteria hialoidea bertatik', refs: ['#E5'] },
        ] },
      ] } },
      { kind: 'table', title: 'Begi-globoa mugitzen duten nerbioak', cols: ['Nerbioa', 'Muskulua'], rows: [
        { c: ['IV', 'Goiko laprana'] },
        { c: ['VI', 'Alboko zuzena'] },
        { c: ['III', 'Gainerako guztiak'] },
        { c: ['V1 · oftalmikoa eta II · ikusmen-nerbioa', 'Sentsitiboak. EZ dute muskulurik mugitzen'], refs: ['E6'], p: true },
      ] },
    ],
  },
];
