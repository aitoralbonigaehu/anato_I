import type { StudyMap } from './study-map';

type Part = StudyMap['parts'][number];
const map = (view: string, key: string, ...parts: Part[]): StudyMap => ({view, key, parts});
const oval = (x: number, y: number, r: number, h = r) =>
  `M${x-r} ${y}a${r} ${h} 0 1 0 ${2*r} 0a${r} ${h} 0 1 0 ${-2*r} 0Z`;
function p(label: string, color: number, at: number, d: string, x = 160, y = 130, stroke = 0, focus: number[] = [], until?: number, gutter = y): Part {
  const [name, sub] = label.split('|');
  return {name, sub, color, at, d, pin:[x,y], y:gutter, side:x < 160 ? 'left' : 'right', stroke:stroke || undefined, focus, until};
}
const ring = (count: number, r: number, size: number, x=160, y=130) =>
  Array.from({length:count}, (_, k) => {
    const a = k * 2 * Math.PI / count;
    return oval(Math.round(x+r*Math.cos(a)), Math.round(y+r*Math.sin(a)), size);
  }).join('');
const disc = oval(160,130,99);
const morula = ring(10,64,23) + ring(4,28,21);
const amnion = 'M107 123C107 63 213 63 213 123Z';
const yolk = 'M107 134C107 213 213 213 213 134Z';
const twoLayers = (at:number) => [
  p('Epiblastoa',2,at,'M107 123H213',117,123,9,[at+1]),
  p('Hipoblastoa',3,at,'M107 134H213',204,134,7,[at+1]),
];
const rim = p('Trofoblastoa',0,0,oval(160,130,124,104),64,65,13);
const bridge = (at:number) => p('Finkapen pedikulua',1,at,'M209 120L280 99L280 142L209 137Z',251,116);
const layers = (at:number) => [
  p('Zitotrofoblastoa',5,at,oval(160,130,108,90),239,69,8,[at+1]),
  p('Sinzitiotrofoblastoa',0,at,oval(160,130,127,108),51,75,22,[at+1]),
];
const villus = 'M95 220V96C95 10 225 10 225 96V220Z';
const capillary = 'M146 220V97C146 73 174 73 174 97V220';
const tree = 'M160 35V220M160 80Q102 90 83 152M160 109Q229 110 247 175M113 105L63 90M219 128L239 91';
const plate = p('Korion plaka',0,0,'M34 33H286',70,33,19);
const base = p('Dezidua basala',1,0,'M32 224H288',244,224,22);
const embryo = 'M212 96C194 138 142 122 149 155Q158 186 205 178C255 173 229 229 169 230C74 229 49 116 84 54C110 5 237 6 212 96Z';
const spine = 'M118 83Q83 169 170 205';
const neural = p('Hodi neurala',2,0,oval(160,98,27,34),137,87,9);
const chord = p('Notokorda',4,0,oval(160,157,12),170,161);
const meso = p('Mesodermo paraxiala',1,0,oval(97,115,26,38)+oval(223,115,26,38),84,106);
const gut = 'M93 70Q83 190 185 193Q237 194 255 155';
const cut = 'Zeharkako ebakidura';
const side = 'Albotik';
const cord = 'M160 47V215';

export const earlyMaps: Record<string, StudyMap> = {
  terminoak: map('Hiru planoak', 'Plano sagitalak ezkerra eta eskuina bereizten ditu.',
    p('',6,0,oval(160,53,28,34)+'M121 96Q160 79 199 96L236 169L219 178L192 131L186 177L192 238H168L160 185L152 238H128L134 177L128 131L101 178L84 169Z'),
    p('Sagitala|ezkerra / eskuina',0,0,'M140 47L180 14V210L140 242Z',140,81,0,[3,5]),
    p('Koronala|aurrea / atzea',1,1,'M66 54H254V212H66Z',254,69,0,[4]),
    p('Zeharkakoa|goia / behea',2,2,'M36 164L95 122H284L225 164Z',62,157,0,[3])),
  ibilbidea: map('Aurretik','Ernalkuntza anpuluan gertatzen da eta habiratzea endometrioan.',
    p('Umetokia',1,0,'M92 82Q160 46 228 82Q178 157 177 228H143Q142 157 92 82Z',184,148),
    p('Umetoki-tronpa',0,0,'M31 115Q12 27 109 88Q160 67 211 88Q308 27 289 115',63,66,12,[3,4]),
    p('Obulutegia',3,0,oval(57,134,28,19)+oval(263,134,28,19),48,144,0,[1]),
    p('Anpulua',4,1,oval(31,83,10),30,83,0,[2],undefined,25),
    p('Morula',4,4,oval(85,77,8),85,77,0,[],6,103),
    p('Endometrioa',1,5,'M117 93Q160 76 203 93L160 163Z',195,98,6,[7]),
    p('Blastozistoa',4,6,oval(160,113,11)+oval(157,111,3),150,112,0,[],7,210),
    p('Habiratzea',4,7,oval(135,104,11)+oval(132,101,3),125,104,0,[],undefined,210)),
  ernalkuntza: map('Obozitoaren ebakidura','Mintzen fusioaren ondoren amaitzen da II. zatiketa meiotikoa.',
    p('Obozito sekundarioa',3,0,oval(160,130,75),210,167,0,[4,5]),
    p('Koroa erradiatua',1,0,ring(26,104,11),83,57,0,[1]),
    p('Mintz peluzidoa',0,0,disc,253,90,7,[2,3,7]),
    p('Espermatozoidea',2,1,'M18 146Q36 105 53 130T86 128',77,131,5,[2,3,4],5),
    p('Bi pronukleoak',4,6,oval(139,130,15)+oval(181,130,15),134,131,0,[7])),
  segmentazioa: map('Tamaina bera','Blastomero kopurua handitu ahala, zelula bakoitza txikiagoa da.',
    p('Mintz peluzidoa',0,0,disc,245,80,6,[2]),
    p('Zigotoa',3,0,oval(160,130,82),78,130,0,[],1),
    p('Blastomeroak',1,1,oval(116,130,41,74)+oval(204,130,41,74),85,149,0,[2],3),
    p('Morula|3. eguna',1,3,morula,89,129,0,[4]),
    p('Barruko masa',4,4,ring(4,28,21),181,139)),
  blastozistoa: map('Barrunbearen sorrera','Trofoblastoa kanpoan dago. Enbrioblastoa mutur batean pilatzen da.',
    p('Morula',1,0,morula,91,130,0,[1],2),{...rim,d:disc,at:1,focus:[4]},
    p('Blastozelea',2,2,oval(181,130,65,77),230,130,0,[3]),
    p('Enbrioblastoa',4,3,ring(6,23,13,105,130)+oval(105,130,11),89,148,0,[4,5])),
  habiratzea: map('Umetokiaren pareta','Blastozistoa endometrioko epitelioan barneratzen da.',
    p('Perimetrioa',6,0,'M25 234H295',241,234,8),
    p('Miometrioa',1,0,'M25 186H295V229H25Z',60,201),
    p('Endometrioa',0,0,'M25 125Q84 110 160 128T295 125V186H25Z',265,153,0,[2,3,4]),
    p('Blastozistoa',4,1,oval(160,66,43),121,51,6,[2],3),
    p('Habiratzea',4,3,oval(160,126,43),121,122,6,[4])),
  'eguna-8': map('8. eguna','Bi orriko diskoan epiblastoa amniosaren aldean dago.',
    ...layers(0),...twoLayers(2),p('Amnios barrunbea',2,4,amnion,165,85,0,[5,7],undefined,28),
    p('Endometrioa',1,6,'M20 207Q160 269 300 207',76,227,11)),
  'eguna-9': map('9. eguna','Lakuak sinzitiotrofoblastoan agertzen dira.',
    ...layers(0),p('Koagulua',1,1,oval(160,22,22,9),143,22),
    p('Lakuak',1,2,oval(49,182,12,8)+oval(69,205,15,9)+oval(250,205,15,9),67,205,0,[3,4,7]),
    p('Hasierako bitelo zakua',3,5,yolk,194,176,0,[6])),
  'eguna-11-12': map('11.–12. egunak','Amaren odola lakuetan sartzen da.',
    rim,p('Laku sarea',1,1,'M18 71Q82 62 82 35T161 29M57 63L41 136',54,72,8,[2,3],undefined,125),
    p('Kanpoko mesodermoa',1,4,oval(160,130,107,91),230,63,7,[6]),
    p('Korion barrunbea',2,5,oval(160,130,96,81),238,167,0,[7]),
    p('Dezidua',5,8,'M25 204Q160 282 295 204',65,222,10,[9])),
  'eguna-13': map('13. eguna','Finkapen pedikuluak diskoa korion plakari lotzen dio.',
    {...rim,focus:[8]},p('Biloxka primarioak',5,1,'M95 42L81 23M130 32L125 12M179 31L183 12M223 44L236 23',216,35,10,[2,7]),
    p('Korion barrunbea',2,3,oval(160,130,109,89),72,169),
    p('Bitelo zaku sekundarioa',3,4,yolk,190,185,0,[5]),bridge(6)),
  '2-astearen-amaiera': map('Dortsala goian','Diskoa amniosaren eta bitelo zakuaren artean dago.',
    rim,p('Korion barrunbea',6,1,oval(160,130,110,90),225,55,0,[2,7]),bridge(3),
    p('Amniosa',2,4,amnion,123,97,0,[5],undefined,123),
    p('Bi orriko diskoa',4,5,'M107 129H213',111,129,9,[8],undefined,181),
    p('Bitelo zaku sekundarioa',3,6,yolk,192,175)),
  gastrulazioa: { views: { 1: 'Dortsaletik · kraneala goian', 2: 'Dortsaletik · kraneala goian', 3: 'Dortsaletik · kraneala goian' },
    ...map(cut,'Hiru geruzen jatorria epiblastoa da.',
    p('Epiblastoa',2,0,'M28 66H292',55,66,17,[],1),p('Hipoblastoa',6,0,'M28 202H292',78,202,12,[],1),
    p('Diskoa',2,1,oval(160,129,93,111),81,86,0,[],4),
    p('Lerro primitiboa',4,1,'M160 114V216',161,197,24,[],4),
    p('Ildo primitiboa',2,2,'M160 120V213',160,154,6,[],4),
    p('Nodo primitiboa|Hobitxoa erdian',1,3,oval(160,108,19)+oval(160,108,6),143,109,0,[],4),
    p('Hipoblastoa',6,4,'M28 202H292',78,202,12,[],6),
    p('Ildo primitiboa',2,4,'M28 66H120Q160 150 200 66H292',157,106,15,[],8),
    p('Epiblastoko zelulak',2,4,oval(122,46,9)+oval(151,75,8)+oval(195,48,9),121,46,0,[],5),
    p('Inbaginazioa',2,5,oval(160,129,9)+oval(153,154,10)+oval(165,180,10),153,154,0,[],6),
    p('Endodermoa|Hipoblastoaren ordez',3,6,'M28 202H292',77,202,17,[9]),
    p('Mesodermoa|Tartean',1,7,'M39 147H281',257,147,17,[9]),
    p('Ektodermoa|Gainazalean',2,8,'M28 66H292',258,66,17,[9])) },
  'mesodermoa-hedatzen': map('Dortsaletik','Bi mintzetan ez dago tarteko mesodermorik.',
    p('Diskoa',2,0,oval(160,130,106,115),62,110),
    p('Mesodermoa',1,1,oval(160,130,105,70),250,135,0,[2]),
    p('Mintz bukofaringeoa',3,3,oval(160,39,26,13),141,36,0,[5]),
    p('Kloaka mintza',3,4,oval(160,220,21,11),175,220,0,[5]),
    p('Plaka prekordala',4,6,'M133 68H187',176,68,8)),
  notokorda: map('Dortsaletik','Notokorda erdiko lerroan luzatzen da plaka prekordaleraino.',
    p('',6,0,oval(160,130,108,115)),p('Nodo primitiboa',1,0,oval(160,172,17),142,174,0,[3]),
    p('Zelula prenotokordalak',4,1,'M160 158V63',160,124,18,[4],5),
    p('Plaka prekordala',3,2,'M132 56H188',139,56,10),
    p('Notokorda',4,5,'M160 158V63',162,96,10,[6,7,8])),
  'alantoidea-eta-hazkundea': map('Kraneala goian','Alde kraneala gehiago hazten da. Alantoidea alde kaudalean agertzen da.',
    p('Diskoa',2,0,'M160 220C118 220 65 121 65 80C65 -6 255 -6 255 80C255 121 202 220 160 220Z',74,83,0,[1,4]),
    p('Ildo primitiboa',1,2,'M160 125V203',164,165,11,[3]),
    p('Alantoidea',3,5,'M154 197Q107 227 131 242',126,226,11,[6])),
  biloxkak: map('Biloxkaren barrualdea','Biloxka sekundarioak mesodermoa du eta tertziarioak odol-hodiak ere bai.',
    p('Sinzitiotrofoblastoa',0,0,villus,96,123,20),p('Zitotrofoblastoa',5,0,'M112 218V98C112 40 208 40 208 98V218',201,79,12,[1]),
    p('Mesodermoa',1,2,'M125 218V102C125 60 195 60 195 102V218Z',132,171,0,[3,4]),
    p('Kapilarrak',2,5,capillary,175,166,8,[6])),
  'zorro-zitotrofoblastikoa': map('Korioia goian','Enborrezko biloxkek eutsi egiten dute eta askeek trukea ahalbidetzen dute.',
    plate,base,p('Enborrezko biloxka',5,0,cord,161,75,21,[1,5]),
    p('Zorroa',5,2,'M37 205H283',81,205,11,[3,4]),p('Biloxka askeak',0,6,tree,229,135,11,[7])),
  zirkulazioa: map('Fetuaren aldea goian','Fetuaren odola biloxken barruan doa eta amarena kanpoan.',
    p('Zilbor-hodiak',2,0,'M144 15V70M176 15V70',144,26,9,[4]),
    p('Korion plaka',0,1,'M39 71H281',246,71,16),
    p('Biloxka kapilarrak',2,2,'M144 70V177Q160 213 176 177V70',144,136,9,[3,5,6]),
    p('Amaren odola',1,5,'M77 234Q81 106 108 173T219 177Q242 122 243 234',225,175,13,[6])),
  tolespenak: map(side,'Tolesturek endodermoa barneratzen dute eta heste-hodia eratzen da.',
    p('Enbrioia',2,0,embryo,82,89,0,[1,2,3]),
    p('Heste-hodia',3,4,'M135 93Q110 183 192 208',138,163,11,[6,8]),
    p('Finkapen pedikulua',1,5,'M186 189L245 145',229,157,17),
    p('Amniosa',0,7,oval(160,130,136,118),263,56,5)),
  neurulazioa: map(cut,'Tolesdurak elkartu eta hodi neurala azaleko ektodermotik bereizten da.',
    chord,p('Plaka neurala',2,0,'M55 75H265',72,75,14,[],1),
    p('Ildo neurala',2,1,'M40 77H93C134 9 99 133 160 133S186 9 227 77H280',116,65,13,[2],3),
    {...neural,at:3,focus:[5,7]},p('Gandor neurala',0,4,oval(112,60,14)+oval(208,60,14),211,54,0,[6]),
    p('Azaleko ektodermoa',2,5,'M38 27H282',65,27,9)),
  'burmuin-bexikulak': map('Kraneala goian','Hiru xixkuak hodi neuralaren alde zefalikoaren zabalkuntzak dira.',
    p('Hodi neurala',6,0,'M160 35V235',159,201,23,[4]),
    p('Prosentzefaloa',2,1,oval(160,48,70,34),99,40),
    p('Mesentzefaloa',4,2,oval(160,101,39,26),193,94),
    p('Erronbentzefaloa',0,3,oval(160,153,53,32),111,151),
    p('Ornomuina',2,5,'M160 185V235',166,218,16)),
  'gandor-neurala': map(cut,'Gandor neuraleko zelulek bide dortsolaterala edo bentrala har dezakete.',
    neural,chord,p('Gandor neurala',0,0,oval(130,53,12)+oval(190,53,12),128,52,0,[3,4]),
    p('Bide dortsolaterala',5,1,'M196 49Q232 20 287 38',256,31,9,[6]),
    p('Bide bentrala',1,2,'M200 65Q228 129 211 192',220,131,9,[5])),
  'mesodermoa-banatzen': map(cut,'Erdialdetik kanpora, paraxiala, bitartekoa eta albokoa.',
    chord,{...meso,focus:[1]},p('Alboko mesodermoa',1,2,oval(47,114,31,49)+oval(273,114,31,49),287,89,0,[3]),
    p('Zeloma',2,4,oval(46,114,25,19)+oval(274,114,25,19),37,114,0,[],undefined,170),
    p('Paretako orria',0,5,'M22 96Q43 73 66 96M254 96Q275 73 298 96',37,85,8,[],undefined,47),
    p('Errai orria',5,6,'M22 132Q43 155 66 132M254 132Q275 155 298 132',287,141,8,[],undefined,212),
    p('Bitartekoa',3,7,oval(72,113,9,20)+oval(248,113,9,20),248,113,0,[],undefined,32)),
  somitak: map('Dortsaletik','Somitak binaka agertzen dira, norabide kraneokaudalean.',
    p('Somitomeroak',4,0,oval(115,38,25,20)+oval(205,38,25,20),96,37),
    p('Hodi neurala',2,0,'M160 17V241',160,49,21),
    p('Lehen bikotea',1,1,oval(116,76,23,12)+oval(204,76,23,12),209,77,0,[5],undefined,106),
    p('Somita bikoteak',1,2,Array.from({length:5},(_,i)=>oval(116,107+i*29,23,12)+oval(204,107+i*29,23,12)).join(''),99,161,0,[3,4,6])),
  'somitaren-bereizketa': map(cut,'Dermatoma dortsalean dago eta miotoma haren azpian.',
    {...neural,y:52},meso,p('Esklerotoma',4,1,'M85 137Q160 242 235 137',211,162,20,[2,6]),
    p('Dermatoma',5,3,'M72 77H121M199 77H248',230,77,11,[4],undefined,29),
    p('Miotoma',3,5,'M72 96H121M199 96H248',233,96,12)),
  'bitarteko-eta-alboko-mesodermoa': map(cut,'Paretako eta errai orrien artean zeloma dago.',
    p('Bitarteko mesodermoa',3,0,oval(117,97,20,37)+oval(203,97,20,37),104,77,0,[1,3]),
    p('Zeloma',2,2,oval(59,134,39,70)+oval(261,134,39,70),271,120,0,[6]),
    p('Paretako orria',1,2,'M93 93Q30 20 20 136M227 93Q290 20 300 136',273,73,11,[4,5]),
    p('Errai orria',0,2,'M94 152Q49 248 22 161M226 152Q271 248 298 161',57,202,11,[7])),
  endodermoa: map(side,'Erdiko hesteak bitelo zakuarekin komunikatzen jarraitzen du.',
    p('Heste endodermikoa',3,0,gut,104,144,26,[1,8]),
    p('Faringe hestea',0,2,'M93 70L93 111M93 82L58 65M93 94L59 96',64,77,12,[3,4,5]),
    p('Bitelo zakua',3,6,oval(197,119,50,35)+'M178 149L162 191',239,117,6),
    p('Atzeko hestea',4,7,'M192 193Q237 194 255 155',240,173,16)),
  'enbrioia-28-32': map(side,'Goiko gorputz-adarren hasikinak behekoak baino lehenago agertzen dira.',
    p('Enbrioia|28. eguna',1,0,embryo,88,81,0,[2]),
    p('Somitak',4,1,spine,114,151,9),
    p('Kristalinoaren plakoda',2,3,oval(184,69,11),195,67,0,[6]),
    p('Goiko hasikina',0,4,oval(146,143,25,12),165,144,0,[7]),
    p('Beheko hasikina',0,5,oval(173,190,20,11),192,189)),
  'enbrioia-42-56': map(side,'Enbrioi aroaren amaieran buruak luzeraren ia erdia hartzen du.',
    p('Burua',1,0,embryo,109,48,0,[6,7]),p('Begia',2,1,oval(184,71,10),194,71),
    p('Belarria',4,2,oval(131,91,9,14),122,89,0,[5]),
    p('Gorputz-adarrak',0,3,'M125 131L173 165L210 133M151 201L209 175L228 214',200,150,17,[4])),
  'gorputz-adarrak': map('Hasikinetik eskura','Bi ertzadurek hiru segmentu bereizten dituzte.',
    p('Hasikina',0,0,'M21 98H111Q152 130 111 162H21Z',65,100,0,[1]),
    p('Besaurrea',1,1,'M114 105L194 109V151L114 155Z',145,154,0,[4]),
    p('Esku plaka',3,2,oval(223,130,33,51),242,97),
    p('Hatzetako izpiak',4,3,'M219 119L259 55M227 117L289 83M231 129L304 127M229 142L292 170M220 148L263 203',278,166,9),
    p('Giltzadurak',2,5,oval(117,130,10)+oval(193,130,10),189,128,0,[],undefined,222)),
  iraupena: map('Denbora ardatza','Ernalkuntzatik zenbatuz gero, bi aste gutxiago dira.',
    p('Erditzea',6,0,'M286 43V219',286,46,5,[4]),
    p('Azken hilekoa|40 aste',0,1,'M26 92H286',26,92,17),
    p('Ernalkuntza|38 aste',4,2,'M39 167H286',39,167,17),
    p('Fetu aroa|9. astetik',2,3,'M91 209H286',278,209,12)),
  'buruaren-proportzioa': map('Luzera bera eskalan','Buruaren proportzioa txikitu egiten da gorputza haztean.',
    ...[55,160,265].flatMap((x,k)=>{
      const h=[48,33,25][k];
      return [p('',6,0,`M${x} ${27+h*2}V175m-28 55l28-55 28 55`,x,166,18),
          p(['3. hilabetea|ia erdia','5. hilabetea|herena','Jaiotzean|laurdena'][k],2,k===0?0:k+1,oval(x,27+h,h*.84,h),x,27+h,0,[k+1],undefined,[70,24,112][k])];
    })),
  'hirugarren-hilabetea': fetus(0),
  'laugarren-bosgarren': fetus(1),
  'azken-hilabeteak': fetus(2),
  'karena-muga': map('Biloxkaren ebakidura','Amaren eta fetuaren odolak geruzek bereizten dituzte.',
    p('Biloxka',0,0,villus,96,127,13,[3]),
    p('Amaren odola',1,1,'M49 204Q32 61 96 32',56,67,17),
    p('Fetuaren kapilarrak',2,2,capillary,175,105,14,[4,5])),
  'biloxka-askeak': map('Korion plakatik','Biloxka askeen pareta mehetu egiten da trukea errazteko.',
    plate,p('Enborra',0,0,cord,161,179,22,[4]),
    p('Biloxka askeak',5,1,tree,85,146,12,[2,3,6]),p('Fetuaren odola',2,5,tree,229,136,4)),
  'korion-hostotsua': map('Mutur enbrionarioa goian','Korion hostotsuak eta dezidua basalak osatzen dute karena.',
    p('Korioia',0,0,oval(160,137,104,92),65,151,10,[5,6]),
    p('Korion hostotsua',5,1,'M74 89L56 61M112 58L100 35M160 44V23M211 58L223 35M246 89L264 61',96,42,12,[4]),
    p('Korion leuna',2,2,'M63 170Q160 288 257 170',233,193,10),
    p('Dezidua basala',1,3,'M40 63Q160 -30 280 63',238,35,13,[4])),
  kotiledoiak: map('Karena ebakita','Trenkadak ez dira korion plakara iristen.',
    plate,base,p('Biloxkak',0,0,tree,78,101,14,[1]),
    p('Trenkadak',1,2,'M108 217V131M211 217V153',108,191,16,[4]),
    p('Kotiledoia',3,3,'M118 207V172H201V207Z',188,184,0,[5],undefined,138)),
  'karena-aterminoa': map('Fetuaren aurpegia','Zilbor-hodiak fetuaren aurpegian adarkatzen dira.',
    p('Karena',1,0,oval(160,133,126,108),63,65,0,[1,3,6,8,9]),
    p('Korioneko hodiak',2,2,'M160 122L85 86L66 104M85 86L88 65M160 122L187 62L222 59M160 122L254 149L226 185M160 122L121 204M142 161L75 161',229,142,8,[4,5,7]),
    p('Zilbor-hestea',0,2,'M160 122Q119 40 170 16',146,78,19,[],undefined,171)),
  'zilbor-hestea': map(cut,'Amaieran bi arteria eta zain bakarra geratzen dira.',
    p('Zilbor eraztuna',0,0,disc,76,80,10,[4,6]),
    p('Bi arteria',2,1,oval(120,98,22)+oval(200,98,22),219,88,0,[5,7]),
    p('Zaina',1,1,oval(160,171,31),134,177,0,[7]),
    p('Hodi bitelinoa',3,2,oval(226,153,13),235,150,0,[3],7)),
  'likido-amniotikoa': map(side,'Amnios barrunbeko likidoak mugimendua errazten du eta kolpeak arintzen ditu.',
    p('Likido amniotikoa',2,0,oval(160,130,134,116),47,89,0,[1,2,3,5,6]),
    p('Fetua',1,0,embryo,207,80,0,[4]),
    p('Amniosa',0,0,oval(160,130,134,116),260,208,6,[7])),
};

function fetus(period: number): StudyMap {
  const keys = ['12. asterako heste lakioak abdomenera itzultzen dira.', 'Fetua batez ere luzetara hazten da.', 'Azken hilabeteetan pisuaren igoera nagusitzen da.'];
  return map(side,keys[period],
    p('Fetua',1,0,'M128 100C65 126 78 223 149 228C181 231 204 199 177 170L145 106Z'+oval(159,72,61,56),91,163,0,[[1,6],[1],[1,2,3,4,5,6]][period]),
    p('Aurpegia',4,period===0?1:0,oval(192,69,5)+'M198 97L210 97',195,70),
    p('Gorputz-adarrak',0,period===0?2:0,'M123 130L167 165L206 120M147 205L223 163L244 216',209,176,15,period===0?[3]:period===1?[3]:[]),
    ...(period===0 ? [p('Heste lakioak',3,4,'M167 177Q203 191 179 196T167 177',187,190,7,[],5,233),
      p('Heste lakioak|Abdomenean',3,5,'M125 168Q153 165 147 179T124 183T125 168',125,180,7,[],undefined,226)] :
      period===1 ? [p('Lanugoa',3,2,'M108 116L91 105M100 129L80 121M94 147L71 140',87,123,3,[],undefined,80)] :
      [p('Gantz metaketa',3,4,'M104 126Q73 215 147 222',124,213,10)]));
}
