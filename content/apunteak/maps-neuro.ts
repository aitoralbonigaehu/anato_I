import type { StudyMap, StudyPart } from './study-map';

// Both classes share the same landmarks. Avoid dates where their notes differ.
const oval = (x: number, y: number, rx: number, ry = rx) =>
  `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
const p = (name: string, d: string, color: number, x: number, y: number, at = 0, sub?: string, stroke?: number, focus?: number[]): StudyPart =>
  ({ name, d, color, pin: [x, y], y, side: x < 160 ? 'left' : 'right', at, sub, stroke, focus });
const bg = (d: string, color = 6, stroke?: number, at = 0) => p('', d, color, 160, 130, at, undefined, stroke);
const map = (view: string, key: string, ...parts: StudyPart[]): StudyMap => ({ view, key, parts });
const front = 'Aurretik ikusita';
const cross = 'Zeharka · dortsala goian';
const head = 'Sagitala · aurrea ezkerrean';

const body = bg('M130 38Q130 12 160 12Q190 12 190 38Q190 56 175 66L175 74Q220 73 233 95L296 167L282 179L211 119L205 177L218 244H176L160 190L144 244H102L115 177L109 119L38 179L24 167L87 95Q100 73 145 74V66Q130 56 130 38Z');
const brain = oval(160, 36, 24, 17);
const spine = 'M160 48V180';
const arms = 'M160 92Q104 77 84 114L36 168M160 92Q216 77 236 114L284 168';
const legs = 'M160 159Q124 160 122 236M160 159Q196 160 198 236';
const nerves = 'M106 100L160 110L214 100M114 122L160 129L206 122M117 144L160 147L203 144';
const central = [p('Entzefaloa', brain, 0, 139, 34, 0, undefined, undefined, [1]), p('Ornomuina', spine, 0, 160, 112, 0, undefined, 12, [1])];
const autonomic = (para: boolean, class31 = false) => map(front, para
  ? 'Bi muturretan sortzen da parasinpatikoa, garezurrean eta sakroan.'
  : 'Somatikoak muskulu eskeletikoak kontrolatzen ditu, autonomoak erraiak.',
  body, bg(brain), bg(spine, 6, 11),
  ...(para ? [
    p('Osagai kraneala', 'M160 54Q125 72 117 42M160 54Q195 72 203 42', 0, 121, 51, 0, 'Bikote kranealak', 6, [1]),
    p('Osagai sakroa', 'M160 177Q126 203 127 158M160 177Q194 203 193 158', 0, 138, 187, 0, 'S2–S4', 6),
  ] : [
    p('Somatikoa', arms + legs, 2, 60, 142, 0, 'Borondatezkoa', 6),
    p('Sinpatikoa', 'M144 91V154M176 91V154M144 100H176M144 134H176', 1, 144, 99, 2, 'Erdiko tartea', 5, [class31 ? 4 : 6]),
    p('Osagai sakroa', 'M160 177Q194 203 193 158', 5, 177, 185, 3, 'S2–S4', 6, [class31 ? 4 : 6]),
    ...(class31 ? [] : [p('Osagai kraneala', 'M160 54Q125 72 117 42M160 54Q195 72 203 42', 5, 121, 51, 4, 'Guruinak eta begi ninia', 6, [5])]),
  ]),
  p('Erraiak', oval(190, 144, 15, 23), 3, 202, 149, 1, para ? 'Sinapsia horman' : 'Kontrol autonomoa', undefined, [3]),
  p(para ? 'Nerbio bagoa' : 'Parasinpatikoa', 'M168 49C194 66 212 99 192 123', 5, 194, 80, para ? 2 : 3, para ? 'X. bikotea' : 'Bi muturretan', 6, para ? [] : [4]),
);
const movement = (automatic: boolean, cortex = false) => map(front, automatic
  ? 'Ikasitako mugimendu automatikoetan ere zerebeloak parte hartzen du.'
  : 'Informazioa kortexera igo eta agindu motorra muskulura jaisten da.',
  body, bg(brain), bg(spine, 6, 15),
  p('Kortex sentsitiboa', oval(147, 32, 10, 8), 2, 138, 31, 0, undefined, undefined, cortex ? [2] : [2, 3]),
  p('Kortex motorra', oval(173, 32, 10, 8), 1, 182, 31, cortex || automatic ? 0 : 3),
  bg('M154 32H166', 4, 4),
  p('Goranzko bidea', 'M36 168Q110 72 155 94V52L147 36', 2, 84, 114, cortex ? 0 : 1, 'Sentsazioa', 6),
  p('Beheranzko bidea', 'M173 36L165 52V94Q210 72 284 168', 1, 236, 114, cortex || automatic ? 1 : 4, 'Agindu motorra', 6),
  ...(automatic ? [p('Zerebeloa', oval(179, 54, 13, 9), 4, 189, 57, 0, 'Automatismoak', undefined, [2, 3, 4])] : []),
  ...(cortex ? [p('Arku erreflexua', 'M155 94Q160 109 165 94', 4, 160, 101, 3, 'Ornomuinean', 8)] : []),
);

const cord = oval(160, 130, 113, 101);
const horn = 'M150 123Q135 117 105 59Q101 94 119 130C64 200 118 209 148 147H172C202 209 256 200 201 130Q219 94 215 59Q185 117 170 123Z';
const rootCircuit = (reflex: boolean) => map(cross, reflex
  ? 'Erreflexuan ornomuinak berak lotzen ditu sarrera sentsitiboa eta irteera motorra.'
  : 'Atzeko sustraian dago gongoila. Bi sustraiak nerbio mistoan elkartzen dira.',
  bg(oval(89, 128, 69, 84)), bg('M65 72L102 115L128 72L115 132Q148 185 116 183L88 144L59 183Q28 185 64 132Z', 6),
  p('Atzeko sustraia', 'M116 95Q166 29 217 68L254 119', 2, 141, 69, reflex ? 1 : 0, 'Sentsitiboa', 7, [2, 3]),
  p('Gongoil espinala', oval(213, 67, 19, 13), 4, 226, 70, 2, 'Neuronen somak'),
  p('Aurreko sustraia', 'M117 167Q181 218 254 119', 1, 140, 180, reflex ? 4 : 0, 'Motorra', 7),
  p('Nerbio mistoa', 'M254 119H279', 0, 270, 119, reflex ? 3 : 1, 'Nerbio espinala', 10),
  ...(reflex ? [
    p('Larruazala', 'M279 119L296 56M285 54L305 57', 2, 294, 55, 0, 'Estimulua', 6),
    p('Interneurona', 'M116 95Q66 130 117 167', 3, 92, 130, 3, undefined, 6, [5]),
    bg('M279 119L292 204', 1, 5, 4), bg(oval(292, 204, 12, 26), 1, undefined, 4),
  ] : []),
);
const layers = (skull: boolean, class31 = false) => map(skull ? 'Garezurraren azpian' : 'Ornomuina zeharka',
  skull ? 'Garezurrean dura materra hezurrari itsatsita dago.' : 'Bizkarrezurrean hezurraren eta dura materraren artean dago eremu epidurala.',
  bg(oval(160, 130, 142, 116)),
  ...(skull ? [] : [p('Eremu epidurala', oval(160, 130, 132, 107), 3, 36, 124, 0, 'Hezurraren barruan', undefined, [4])]),
  p('Dura materra', oval(160, 130, skull ? 134 : 111, skull ? 109 : 88), 4, 116, skull ? 29 : 50, 0, 'Kanpoko mintza', undefined, skull && !class31 ? [1, 3, 4] : [1]),
  p('Araknoidea', oval(160, 130, 102, 79), 1, 215, 65, 1, undefined, undefined, [2]),
  p('Eremu azpiaraknoideoa', oval(160, 130, 96, 73), 2, 244, 137, 2, 'Likido zefalorrakideoa', undefined, skull && !class31 ? [5, 6] : []),
  p('Pia materra', oval(160, 130, 70, 51), 5, 129, 175, 3, 'Barruko mintza'),
  bg(oval(160, 130, 64, 45), 6, undefined, 3),
);
const canal = (spaces: boolean, class31 = false) => map('Luzetara · kaudala behean', spaces
  ? 'Likidoa zakuaren barruan dago. Eremu epidurala, berriz, kanpoan.'
  : 'Bizkarrezurra azkarrago hazten da. Beheko sustraiak luzatu egiten dira.',
  bg('M78 15H242V242H78Z'), bg('M90 16H230V241H90Z', 3),
  p('Dura materraren zakua', 'M110 17V196Q160 245 210 196V17Z', 2, 110, 97, 0, 'Likidoa barruan'),
  p('Ornomuina', 'M136 17Q120 44 139 66Q127 95 160 128Q193 95 181 66Q200 44 184 17Z', 0, 185, 39, 0, 'Konoa amaieran', undefined, spaces || class31 ? [2] : [2, 4]),
  p('Zaldi buztana', 'M139 92L91 172M181 92L229 172M147 109L92 205M173 109L228 205M152 117L127 209M168 117L193 209', 1, 135, 174, 1, 'Beheko sustraiak', 4, class31 ? [2, 3, 4] : [2, 3]),
  ...(spaces ? [p('Eremu epidurala', 'M220 20V139', 3, 220, 100, 3, 'Duraren kanpoaldean', 9)]
    : [p('Filum terminale', 'M160 128V238', 5, 160, 222, 5, 'Pia materraren luzapena', 5)]),
);

const crest = (fates: boolean, class31 = false) => map(cross, fates
  ? 'Gandor neuralaren zelulek hainbat helmuga dituzte, besteak beste gongoilak eta larruazala.'
  : 'Gandor neuraleko zelulak hoditik askatu eta alboetara migratzen dira.',
  bg('M19 38Q160 20 301 38', 2, 10),
  p('Hodi neurala', oval(160, 142, 58, 76), 2, 119, 191, 0, undefined, undefined, class31 ? [6] : []), bg(oval(160, 142, 18, 50)),
  p('Gandor neurala', oval(143, 56, 10) + oval(166, 50, 9) + oval(188, 58, 8), 0, 143, 56, 0, 'Hodiaren gainean', undefined, fates ? class31 ? [2, 3, 5] : [1, 2, 6] : [1, 2]),
  bg(oval(108, 72, 7) + oval(95, 92, 6) + oval(212, 72, 7) + oval(225, 92, 6), 0, undefined, fates ? 0 : 2),
  p('Gongoil espinalak', oval(69, 115, 22, 16) + oval(251, 115, 22, 16), 0, 56, 115, fates ? 0 : 3, 'Alboetan', undefined, [3]),
  ...(fates ? [
    p('Melanozitoak', oval(253, 33, 7) + oval(271, 35, 7), 5, 267, 35, class31 ? 4 : 5, 'Larruazalean'),
    p('Pia eta araknoidea', 'M220 137Q219 215 160 224Q90 216 96 137', 4, 209, 195, class31 ? 2 : 3, 'Dura materra ez', 6),
    p('Schwann zelulak', 'M251 132L271 161M275 167L295 196', 3, 289, 190, class31 ? 1 : 4, 'Nerbio periferikoak', 9),
  ] : []),
);
const sagittal = bg('M38 131C-3 87 44 25 113 20C199 8 293 46 299 117Q300 166 232 164L182 147L116 169Q57 178 38 131Z');
const stem = 'M145 117Q179 144 178 235';
const ventricles = (flow: boolean, class31 = false) => map(head, flow
  ? 'Albokoetatik III.era Monroren zulotik. III.etik IV.era akueduktotik.'
  : 'Hodiaren barrunbea zabaldu egiten da xixkuetan eta estu geratzen da mesentzefaloan.',
  sagittal, bg(stem, 6, 42),
  p('Alboko bentrikuluak', 'M68 104C72 47 241 42 263 125Q225 95 187 97L111 95Z', 2, 79, 83, 0, 'Telentzefaloa', undefined, flow ? [class31 ? 2 : 3] : class31 ? [2, 3] : [2, 6]),
  p('III. bentrikulua', 'M128 94L130 110Q102 137 150 140L159 119L138 110L137 94Z', 0, 119, 125, flow ? (class31 ? 2 : 3) : 1, flow ? 'Monroren zulotik' : 'Dientzefaloa', undefined, flow ? [] : [class31 ? 4 : 3]),
  p('Akueduktoa', 'M151 130L190 163', 2, 173, 149, flow ? (class31 ? 2 : 4) : 1, 'Mesentzefaloa', 6, flow ? [] : [class31 ? 5 : 4]),
  p('IV. bentrikulua', 'M190 163L212 183L185 215L176 182Z', 0, 204, 181, flow ? (class31 ? 2 : 4) : 1, 'Erronbentzefaloa', undefined, flow ? [class31 ? 3 : 5] : [class31 ? 6 : 5]),
  { ...p('Ependimo hodia', 'M185 215L179 240', 2, 181, 230, flow ? (class31 ? 3 : 5) : 1, 'Ornomuina', 5), side: 'left' },
  ...(flow ? [p('Sare koroideak', 'M110 73Q117 66 124 73T138 73T152 73T166 73T180 73', 1, 178, 73, 1, 'Likidoaren ekoizpena', 7, class31 ? [] : [2])] : []),
  ...(flow && class31 ? [p('Eremu azpiaraknoideoa', 'M22 100Q65 -14 217 23Q306 46 307 123', 2, 258, 42, 4, 'Zain-sistemara', 5)] : []),
);
const hemispheres = 'M154 93C160 4 25 15 21 112C16 228 156 238 154 173ZM166 93C160 4 295 15 299 112C304 228 164 238 166 173Z';
const pons = (mode: 'both' | 'bridge' | 'roof') => {
  const roof = mode === 'roof';
  return map(cross, 'Zubia IV. bentrikuluaren zoruan dago eta garuntxoa sabaian.',
    bg('M53 107Q160 189 267 107Q297 222 160 242Q23 222 53 107Z'),
    p('Zubia', 'M65 171Q160 206 255 171Q244 234 160 238Q76 234 65 171Z', 3, 100, 207, 0, 'Bentrala', undefined, [roof ? 1 : 3]),
    p('IV. bentrikulua', 'M82 103L160 62L238 103L160 141Z', 2, 217, 101, roof ? 0 : 1, 'Erdiko barrunbea'),
    ...(roof ? [] : [
      p('Sentsitiboak', oval(75, 135, 14) + oval(245, 135, 14), 0, 66, 135, 2, 'Alboetan'),
      p('Motorrak', oval(138, 159, 12) + oval(182, 159, 12), 1, 189, 159, 2, 'Erdialdera'),
    ]),
    p('Ezpain erronbikoak', 'M57 116Q16 29 122 47L130 67Q66 66 75 119ZM263 116Q304 29 198 47L190 67Q254 66 245 119Z', 4, 62, 65, mode === 'both' ? 4 : 1, 'Erdialdera hazten dira'),
    p('Garuntxoa', 'M49 72Q23 30 88 20Q128 12 160 34Q192 12 232 20Q297 30 271 72Q218 43 160 60Q102 43 49 72Z', 4, 224, 29, mode === 'both' ? 5 : roof ? 2 : 3, 'Zerebelo plaka', undefined, mode === 'both' ? [6] : []),
  );
};

export const neuroMaps: Record<string, StudyMap> = {
  '21-somatikoa-autonomoa': autonomic(false, true),
  '21-garuneko-meningeak': layers(true, true),
  '21-ornomuinaren-igoera': canal(false, true),
  '21-gandor-eratorriak': crest(true, true),
  '21-bentrikuluak': ventricles(false, true),
  '21-likido-zefalorrakideoa': ventricles(true, true),
  sarrera: map(front, 'Entzefaloak eta ornomuinak osatzen dute sistema zentrala. Nerbioak periferian daude.',
    body, ...central, p('Nerbio periferikoak', arms + legs + nerves, 3, 90, 109, 0, 'Gorputz osora', 5, [1, 2])),
  'zentrala-periferikoa': map(front, 'Nerbio espinalen adarrak nahastean sareak eratzen dira.',
    body, ...central, p('Nerbio espinalak', nerves, 3, 112, 123, 2, undefined, 5),
    p('Sare brakiala', arms, 2, 220, 98, 3, 'Besora', 6), p('Sare lunbosakroa', legs, 4, 190, 185, 4, 'Beheko gorputz-adarrera', 6)),
  'mozketak-ardatzak': map(head, 'Dortsala garunean goian dago eta ornomuinean atzean.',
    sagittal, bg(stem, 6, 34), p('Horizontala', 'M24 91H295', 2, 38, 91, 0, 'Zoruarekiko paraleloa', 5, [1]),
    p('Koronala', 'M137 24V156', 1, 137, 34, 2, 'Aurrea eta atzea', 5),
    p('Garunaren ardatza', 'M58 110H151', 0, 62, 110, 3, 'Rostrala ezkerrean', 8, [5, 6]),
    p('Ornomuinaren ardatza', 'M151 110Q178 142 178 239', 4, 178, 206, 4, 'Dortsala eskuinean', 8)),
  'somatikoa-autonomoa': autonomic(false),
  'borondatezko-mugimenduak': movement(false),
  'mugimendu-automatikoak': movement(true),
  kortexa: movement(false, true),
  'gai-grisa-zuria': map(cross, 'Somak barruko H grisean daude eta axoiak kanpoko gai zurian.',
    p('Gai zuria', cord, 6, 64, 130, 0, 'Axoiak', undefined, [2, 3, 4]),
    p('Gai grisa', horn, 4, 119, 134, 0, 'Neuronen somak'),
    p('Atzeko adarrak', 'M108 68L130 115M212 68L190 115', 2, 204, 82, 1, 'Sentsitiboak', 10),
    p('Aurreko adarrak', oval(121, 164, 16) + oval(199, 164, 16), 1, 203, 164, 1, 'Motorrak')),
  'sustraiak-gongoila': rootCircuit(false),
  'aktu-erreflexua': rootCircuit(true),
  meningeak: layers(false),
  'garuneko-meningeak': layers(true),
  'ornomuinaren-igoera': canal(false),
  'puntzioa-epidurala': canal(true),
  'plaka-neurala': map('Zeharka · goitik behera', 'Bi ertzak elkartzean plaka neural irekia hodi itxi bihurtzen da.',
    p('Plaka neurala', 'M32 44H288', 2, 64, 44, 0, 'Hasieran zapala', 13),
    p('Tolesdurak', 'M49 104L102 77C113 159 207 159 218 77L271 104', 2, 219, 80, 1, 'Ertzak hurbildu', 12),
    p('Fusioa', 'M136 169Q160 153 184 169', 1, 140, 166, 2, 'Erdian hasten da', 10),
    p('Hodi neurala', 'M136 169C81 208 167 274 198 215Q212 190 184 169', 2, 198, 208, 2, 'Bi neuroporo muturretan', 12, [3])),
  'gandor-neurala': crest(false),
  'gandor-eratorriak': crest(true),
  'ornomuin-geruzak': map(cross, 'Erdigunetik kanpora, ependimoa, mantua eta geruza marginala.',
    bg(cord), p('Ependimoa', oval(160, 130, 23, 55), 2, 160, 82, 0, 'Erdiko hodia'),
    p('Neuroepitelioa', oval(160, 130, 31, 62), 0, 131, 118, 1, 'Neuroblastoen jatorria', 9, [2]),
    p('Mantua', oval(160, 130, 57, 75), 4, 212, 161, 3, 'Gai grisa', 22),
    p('Geruza marginala', oval(160, 130, 94, 99), 3, 84, 184, 3, 'Gai zuria', 16)),
  'ornomuin-plakak': map(cross, 'Hegal plaka dortsala sentsitiboa da eta oinalde plaka bentrala motorra.',
    bg(cord), ...[
    p('Hegal plakak', 'M78 122Q72 44 145 48V122ZM242 122Q248 44 175 48V122Z', 2, 102, 73, 0, 'Dortsalak'),
    p('Oinalde plakak', 'M78 138Q72 216 145 212V138ZM242 138Q248 216 175 212V138Z', 1, 102, 184, 0, 'Bentralak'),
    p('Ildo mugatzailea', 'M88 130H143M177 130H232', 4, 224, 130, 1, 'Bi plaken artean', 4),
    p('Sabai plaka', 'M139 48H181', 3, 178, 48, 1, undefined, 8),
    p('Zoru plaka', 'M139 212H181', 3, 178, 212, 1, undefined, 8),
    ].map(part => ({ ...part, until: 2 })),
    p('Gai grisa', horn, 4, 118, 130, 2, 'H forman', undefined, [4]),
    p('Ependimoa', oval(160, 134, 6), 0, 163, 134, 2, 'Erdian'),
    p('Eremu sentsitiboa', 'M108 68L130 115M212 68L190 115', 2, 117, 88, 3, 'Hegal plakatik', 10),
    p('Eremu motorra', oval(121, 164, 16) + oval(199, 164, 16), 1, 123, 164, 3, 'Oinalde plakatik'),
    p('Alboko adarrak', 'M125 117L84 133L120 144ZM195 117L236 133L200 144Z', 4, 228, 132, 4, 'Neurona sinpatikoak')),
  'hiru-xixkuak': map('Kranealetik kaudalera', 'Lehen eta hirugarren xixkuak bitan banatzen dira. Erdikoak izena gordetzen du.',
    bg('M160 50V243', 6, 27),
    p('Prosentzefaloa', oval(160, 51, 84, 37), 0, 83, 51, 0, 'Telentzefaloa + dientz.', undefined, [1, 2]),
    p('Mesentzefaloa', oval(160, 114, 48, 29), 3, 207, 114, 0, 'Ez da banatzen', undefined, [2, 3]),
    p('Erronbentzefaloa', oval(160, 181, 62, 40), 4, 105, 181, 0, 'Metentzefaloa + mielentz.', undefined, [3, 4]),
    p('Ornomuina', 'M160 223V242', 2, 160, 232, 0, 'Alde kaudalean', 22, [5])),
  'bost-xixkuak': map(head, 'Istmoak mesentzefaloa eta metentzefaloa bereizten ditu.',
    bg('M58 116Q175 -15 233 89Q257 130 196 179L199 239', 6, 30),
    p('Mesentzefaloa', oval(173, 51, 41, 36), 3, 190, 23, 0, 'Tolespen zefalikoa', undefined, [3, 5]),
    p('Telentzefaloa', oval(66, 132, 47, 51), 0, 31, 132, 1, 'Hemisferioak'),
    p('Dientzefaloa', oval(111, 84, 37, 34), 5, 86, 66, 1, 'Talamoa, hipotalamoa'),
    p('Metentzefaloa', oval(236, 99, 44, 38), 4, 274, 102, 2, 'Zubia eta garuntxoa', undefined, [3, 4]),
    p('Mielentzefaloa', oval(209, 162, 34, 41), 1, 229, 188, 2, 'Erraboila', undefined, [5])),
  bentrikuluak: ventricles(false),
  'likido-zefalorrakideoa': ventricles(true),
  'garun-ornomuin': map('Ornomuina eta garuna', 'Gai grisa ornomuinaren barnean dago eta garunaren azalean kortexa osatzen du.',
    p('Ornomuineko zuria', oval(81, 137, 65, 81), 6, 32, 99, 0, 'Kanpoan'),
    p('Ornomuineko grisa', 'M49 85L81 125L113 85L99 137Q129 187 101 183L81 151L61 183Q33 187 63 137Z', 4, 60, 170, 0, 'H forman', undefined, [2]),
    p('Kortex grisa', 'M167 118Q149 63 207 52Q252 19 286 72Q320 96 294 146Q294 201 231 214Q164 211 167 118Z', 4, 282, 79, 1, 'Kanpoan', undefined, [2]),
    p('Gai zuria', oval(233, 128, 46, 61), 3, 267, 159, 1, 'Barnean')),
  'entzefalo-enborra': map(head, 'Kaudaletik gora, erraboila, zubia eta mesentzefaloa.',
    sagittal, bg(stem, 6, 32), p('Erraboila', 'M157 175L197 175L190 223H166Z', 0, 185, 206, 0, 'Ornomuinera'),
    p('Zubia', oval(163, 159, 33, 24), 1, 138, 156, 1),
    p('Mesentzefaloa', 'M112 108L156 89L187 136L144 144Z', 3, 125, 111, 1),
    p('Bikote kranealak', 'M173 134L231 117M188 155L242 155M191 186L234 207', 4, 229, 155, 2, 'Gehienak enborretik', 5)),
  erraboila: map(cross, 'Piramideetako axoi motorrak alde bentraletik jaisten dira.',
    p('Erraboila', cord, 6, 54, 115, 0, 'Ornomuinaren jarraipena', undefined, [1]),
    p('Erdiko hodia', oval(160, 126, 12), 2, 167, 127, 2, 'Ependimoaren jarraipena'),
    p('Piramideak', oval(132, 190, 22, 31) + oval(188, 190, 22, 31), 1, 116, 190, 3, 'Beheranzko bideak'),
    p('Goranzko bideak', oval(126, 72, 26, 22) + oval(194, 72, 26, 22), 0, 215, 72, 4, 'Sentsitiboak')),
  'zubia-garuntxoa': pons('both'),
  zubia: pons('bridge'),
  garuntxoa: pons('roof'),
  'bikote-kranealak': map('Azpitik · aurrea goian', 'Bikote kranealak aurretik atzera zenbatzen dira. IV.a dortsaletik ateratzen da.',
    bg(hemispheres), bg('M132 100H188L195 161L175 240H145L125 161Z', 3),
    p('I · Usaimena', 'M124 87L106 33M196 87L214 33', 0, 108, 40, 0, undefined, 7, [1]),
    p('II · Ikusmena', 'M119 61L199 106M201 61L121 106', 2, 199, 61, 2, undefined, 7),
    p('III, IV eta VI', 'M141 109L98 85M179 109L222 85M131 120L83 105M189 120L237 105M143 165L104 110M177 165L216 110', 1, 91, 104, 3, 'Begien mugimendua', 4, [10]),
    p('V · Trigeminoa', 'M130 138H73L47 121M73 138H39M73 138L47 155M190 138H247L273 121M247 138H281M247 138L273 155', 4, 260, 138, 4, 'Hiru adar', 5),
    p('VII eta VIII', 'M135 164L75 174M135 170L91 190M185 164L245 174M185 170L229 190', 0, 84, 175, 5, 'Faziala eta entzumenekoa', 5, [6]),
    p('IX, X, XI eta XII', 'M140 183L104 203M140 194L112 240M141 204L127 231M148 217L134 242M180 183L216 203M180 194L208 240M179 204L193 231M172 217L186 242', 2, 206, 219, 7, 'X.a bagoa da', 4, [8, 9])),
  mesentzefaloa: map(cross, 'Akueduktoa estua da. Kolikuluak dortsalean daude eta pedunkuluak bentralean.',
    bg(cord), p('Akueduktoa', oval(160, 103, 13, 17), 2, 149, 103, 0, 'III. eta IV. artean', undefined, [2]),
    p('Garun pedunkuluak', oval(101, 182, 38, 40) + oval(219, 182, 38, 40), 1, 245, 196, 1, 'Bentralak'),
    p('Kolikuluak', oval(120, 55, 33, 28) + oval(200, 55, 33, 28), 4, 217, 46, 3, 'Ikusmena eta entzumena'),
    p('Gai beltza', 'M74 161Q99 134 137 160M183 160Q221 134 246 161', 6, 87, 152, 4, 'Neurona dopaminergikoak', 12, [5, 6])),
  talamoa: map(head, 'Usaimenak talamoa saihestu eta kortexera jotzen du.',
    sagittal, bg(stem, 6, 28), p('Kortexa', 'M41 74Q143 -8 264 75', 4, 63, 61, 0, undefined, 12),
    p('Bide sentsitiboa', 'M175 238Q175 141 140 113L172 35', 2, 173, 194, 1, 'Gorantz', 7),
    p('Talamoa', oval(140, 113, 30, 18), 0, 163, 110, 2, 'Erreleboa'),
    p('Usaimena', 'M35 173Q23 114 59 64', 1, 32, 148, 3, 'Zuzenean kortexera', 6)),
  dientzefaloa: map('Koronala · dortsala goian', 'III. bentrikulua bi talamoen artean dago eta hipotalamoa beherago.',
    bg(hemispheres), p('Dientzefaloa', oval(160, 134, 74, 69), 0, 92, 130),
    p('III. bentrikulua', oval(160, 140, 10, 55), 2, 166, 157, 1),
    p('Talamoak', oval(121, 119, 26, 30) + oval(199, 119, 26, 30), 4, 220, 110, 2, 'Erreleboa', undefined, [3]),
    p('Hipotalamoa', 'M107 158L148 155L160 205L172 155L213 158Q206 204 160 212Q114 204 107 158Z', 1, 124, 184, 4, 'Funtzio hormonala'),
    p('Epitalamoa', oval(160, 71, 22, 11), 3, 177, 69, 5, 'Guruin pineala')),
  hipofisia: map(head, 'Rathke poltsatik adenohipofisia sortzen da eta infundibulutik neurohipofisia.',
    p('Hipotalamoa', 'M47 22H270Q251 72 191 72L166 84Q103 81 47 22Z', 0, 222, 52),
    p('Estomodeoaren sabaia', 'M42 232Q160 198 278 232', 1, 67, 225, 0, undefined, 9),
    p('Infundibulua', 'M175 68L182 142', 0, 179, 105, 1, 'Hipotalamotik', 17),
    { ...p('Rathke poltsa', 'M132 218Q78 116 151 110Q180 140 160 216Z', 1, 114, 139, 1), until: 2 },
    p('Adenohipofisia', 'M173 122Q101 88 93 155Q105 213 177 181Q143 152 173 122Z', 1, 112, 149, 2, 'Aurreko lobulua', undefined, [4]),
    p('Neurohipofisia', oval(191, 154, 30, 33), 0, 210, 165, 3, 'Atzeko lobulua', undefined, [4, 5])),
  telentzefaloa: map('Koronala · dortsala goian', 'Hemisferio bakoitzaren barruan alboko bentrikulu bat dago.',
    p('Bi hemisferioak', hemispheres, 4, 49, 65),
    p('Alboko bentrikuluak', 'M91 96Q120 64 140 92L137 123Q117 87 91 96ZM229 96Q200 64 180 92L183 123Q203 87 229 96Z', 2, 217, 87, 1),
    p('Kortexa', 'M28 148Q4 44 98 32Q142 31 152 78M292 148Q316 44 222 32Q178 31 168 78', 4, 262, 49, 2, 'Kanpoko gai grisa', 9),
    p('Oinaldeko nukleoak', oval(79, 146, 19, 30) + oval(119, 126, 12, 16) + oval(241, 146, 19, 30) + oval(201, 126, 12, 16), 3, 69, 146, 3, 'Kaudatua eta lentikularra', undefined, [5]),
    p('Barneko kapsula', 'M88 107L130 182M232 107L190 182', 0, 201, 164, 4, 'Gorako eta beherako bideak', 7)),
  komisurak: map('Goitik · aurrea goian', 'Komisuretako axoi mielinizatuek bi hemisferioak lotzen dituzte.',
    bg(hemispheres), p('Aurreko komisura', 'M110 80Q160 53 210 80', 0, 116, 76, 0, undefined, 7, [2]),
    p('Atzeko komisura', 'M120 172Q160 186 200 172', 4, 193, 175, 0, 'Epitalamoaren mailan', 7, [2]),
    p('Gorputz kailukara', 'M65 131Q160 95 255 131', 3, 77, 128, 1, 'Komisura nagusia', 23)),
  sinpatikoa: map(cross, 'Sinapsia kate sinpatikoan edo aorta inguruko gongoiletan gerta daiteke.',
    p('Ornomuina', oval(160, 68, 61, 49), 6, 112, 49, 0, 'Alboko adarra'),
    p('Kate sinpatikoa', oval(64, 127, 18) + oval(256, 127, 18), 4, 53, 127, 0, 'Parabertebrala', undefined, [2]),
    p('Aurreko sustraia', 'M198 82Q230 97 283 78L256 127', 1, 262, 83, 1, 'Katerantz', 6),
    p('Aorta', oval(160, 159, 21), 1, 142, 155, 3),
    p('Nerbio esplaknikoa', 'M256 127Q252 196 160 203', 0, 226, 182, 3, 'Katean sinapsirik gabe', 7),
    p('Gongoil prebertebrala', oval(160, 205, 24, 16), 4, 139, 205, 4, 'Aortaren aurrean', undefined, [5])),
  parasinpatikoa: autonomic(true),
};
