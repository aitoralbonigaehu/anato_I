import type { StudyMap } from './study-map';

// x is the attachment point inside the figure. The nearest margin carries the name.
type Part = StudyMap['parts'][number];
function p(label: string, color: number, x: number, y: number, d: string, at = 0, stroke?: number, focus?: number[], until?: number): Part {
  const [name, sub] = label.split('|');
  return { name, sub, d, color, at, side: x < 160 ? 'left' : 'right', pin: [x,y], y, stroke, focus, until };
}
function oval(x:number,y:number,a:number,b:number) {
  return `M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 -${2*a} 0Z`;
}
const pair = (x:number,y:number,a:number,b:number) => oval(x,y,a,b)+oval(320-x,y,a,b);
const map = (view:string, key:string, ...parts:Part[]):StudyMap => ({view,key,parts});
const side = (key:string,...parts:Part[]) => map('Albotik · aurpegia ezkerrean',key,
  p('',6,76,45,'M64 98C49 25 139 4 211 26Q301 62 256 137L216 161L210 229L144 227L141 190L74 187L68 139L42 134Z'),
  p('',6,88,102,oval(89,101,17,14)+oval(204,126,12,17)),...parts);
const vault = p('Neurokraneoa|Entzefaloa babesten du',2,199,42,'M63 84Q66 6 191 20C276 27 301 121 223 142L166 96Z',0,undefined,[1]);
const jaw = (at=0) => p('Baraila|I. arkua',1,92,190,'M73 174L90 196L174 181L187 132',at,13);
const face = p('Errai-kraneoa',1,71,137,'M68 86L136 99L152 145L75 166L46 134L69 126Z',0,undefined,[3]);
const skull = side('Neurokraneoak entzefaloa inguratzen du. Errai-kraneoak aurpegiaren hezurdura eratzen du.',{...vault,focus:[1,2]},face,jaw(1));
const palate = (key:string,...parts:Part[]) => map('Ahotik · aurrea goian',key,
  p('',6,55,142,'M53 210C13 -40 307 -40 267 210L230 220Q160 192 90 220Z'),...parts);
const arches = ['I. arkua|V3 · Meckel','II. arkua|VII · Reichert','III. arkua|IX · glosofaringeoa','IV. arkua|X · goiko laringe-nerbioa','VI. arkua|X · laringe atzerakaria'];
function archMap(mode:'all'|'fifth'|'recap') {
  const recap = mode==='recap';
  return map('Faringea · kraneala goian',recap ? 'Muskuluaren nerbioak haren arkua identifikatzen laguntzen du.' : 'Arkuak binaka agertzen dira. Bosgarrenak ez du eratorririk uzten.',
    p(recap ? '' : 'Faringe-hestea',6,151,23,'M112 17Q160 46 208 17L179 242H141Z'),
    ...arches.map((name,i)=>{
      const y=49+i*42, x=42+i*11;
      return p(recap ? name : name.split('|')[0],[1,2,3,4,0][i],i%2 ? 320-x : x,y,
        `M${x} ${y}q40 -22 ${122-x} 1 M${320-x} ${y}q-40 -22 ${x-122} 1`,
        recap ? i : mode==='fifth' ? 1 : i===4 ? 3 : 0,21, recap?[5]:mode==='all'?[1,4]:[]);
    }),
    ...(!recap ? [p('V. arkua|Endekatu egiten da',6,224,193,pair(100,193,20,6),mode==='fifth'?0:2,undefined,[],mode==='fifth'?1:3)] : []));
}
const nerve = (name:string,at:number,d:string) => p(name,3,208,122,d,at,6);
const pharynx = p('Faringea',6,209,46,'M73 24Q160 42 247 24L200 232H120Z');
const larynx = p('Laringea',0,136,157,'M119 126L160 139L201 126L191 190L160 205L129 190Z');
const vagus = p('Bagoa · X',3,245,65,'M245 24Q219 114 242 234',0,7,[1,4]);
const upper = (at:number) => p('IV. arkua|Goiko laringe-nerbioa',4,126,98,'M231 74Q196 118 110 91',at,7);
const lower = (at:number) => p('VI. arkua|Laringe atzerakaria',0,215,213,'M241 218Q203 255 198 203L177 163',at,7);

const skullMaps: Record<string, StudyMap> = {
  sarrera: side('Baraila I. arkutik dator. Hioideak bi jatorri ditu.',vault,{...face,focus:[]},jaw(1),
    p('Hioidearen goia|II. arkua',2,174,207,'M141 205Q171 217 201 200',1,7),
    p('Hioidearen behea|III. arkua',3,148,220,'M136 212Q171 232 206 205',1,8)),
  'kraneoaren-bi-atalak': skull,
  'hezurtze-motak': map('Bi bideak · goitik behera','Mintzezko hezurtzean ez dago tarteko kartilago-eredurik.',
    p('Mesenkima',6,89,39,pair(88,39,55,23)),
    p('Osteoblastoak',1,86,111,'M52 136L80 96L111 124L126 89M48 98L82 122L124 137',1,9),
    p('Kartilago-eredua',0,226,113,oval(230,112,37,42),1,undefined,[2]),
    p('Hezur laua|Mintzezkoa',3,80,209,'M36 197Q88 173 140 197L140 221Q88 203 36 221Z',2,undefined,[4]),
    p('Hezur endokondrala',3,228,209,'M190 193Q231 170 270 193L270 221Q230 207 190 221Z',3,undefined,[4])),
  'buru-ganga': side('Buru-gangako hezur lauak mintzezko hezurtzearen bidez sortzen dira.',
    p('Mintza',6,141,25,'M63 85C69 0 266 -8 269 107',0,9),
    p('Frontala',1,86,69,'M63 85Q73 35 129 25L141 89Z',1),
    p('Parietala',2,192,42,'M129 25Q209 3 247 55L203 109L141 89Z',2),
    p('Okzipitalaren ezkata',3,251,109,'M247 55Q292 118 222 147L203 109Z',2)),
  kondrokraneoa: map('Kraneoaren oinaldea · aurrea goian','Erdiko ardatza eta alboko hegoak bereizi. Oinaldearen zatirik handiena endokondrala da.',
    p('Kartilagozko lamina',6,141,94,oval(160,129,111,113)),
    p('Alboko kartilagoak',0,246,128,pair(86,129,33,69),1,undefined,[],3),
    p('Etmoidesa',2,152,52,oval(160,50,24,26),2),
    p('Esfenoidesa|Gorputza',1,145,111,'M133 79H187V151H133Z',2),
    p('Okzipitala|Oinaldea',3,160,197,oval(160,194,44,37),2,undefined,[4]),
    p('Hego txikiak',1,242,80,'M72 69L144 88M248 69L176 88',3,10),
    p('Hego handiak',1,233,121,'M66 103L139 104V133L75 148ZM254 103L181 104V133L245 148Z',3),
    p('Harkaitza',4,91,176,'M83 183L130 149M237 183L190 149',3,21)),
  'josturak-fontanelak': map('Goitik · aurrea goian','Atzeko fontanela aurrekoa baino lehen ixten da.',
    p('',6,160,130,oval(160,130,105,114)),
    p('Metopikoa',2,159,47,'M160 17V86',0,5),
    p('Koronala',1,243,92,'M61 95Q160 76 259 95',0,5),
    p('Sagitala',2,160,142,'M160 85V198',0,5),
    p('Lanbdoidea',1,105,216,'M89 213L160 198L231 213',0,5),
    p('Aurreko fontanela|18. hilabetean itxia',3,145,87,'M160 64L183 86L160 112L137 86Z',1,undefined,[2,4]),
    p('Atzeko fontanela',0,166,200,'M160 182L177 204H143Z',1,undefined,[3])),
  'errai-kraneoa': side('Gandor neuralak errai-kraneoko hezurrak eta aragnoidea eta pia materra ematen ditu.',jaw(),
    p('Zigomatikoa',1,133,117,oval(132,117,22,14)),
    p('Maxilarra',1,90,150,'M75 132L132 129L126 157H77Z'),
    p('Dura materra|Mesodermo paraxiala',2,222,48,'M79 74C109 0 251 25 245 92',1,7),
    p('Aragnoidea eta pia|Gandor neurala',1,126,56,'M88 79C115 20 237 39 234 95',2,7),
    p('Gongoilak|V, VII, IX eta X',4,210,111,oval(192,97,8,7)+oval(212,110,8,7),3)),
  'faringe-arkuak': archMap('all'), 'bosgarren-arkua': archMap('fifth'), 'arkuen-mapa': archMap('recap'),
  'arkuaren-osagaiak': map('Arkua ebakita · kanpoa ezkerrean','Mesenkimaren barruan odol-hodiak, nerbioa eta kartilagoa daude.',
    p('Mesenkima',6,136,64,oval(160,131,117,99),0,undefined,[1,3]),
    p('Ektodermoa',2,44,132,'M106 42Q-19 132 106 220',0,10,[4]),
    p('Endodermoa',3,276,132,'M214 42Q339 132 214 220',0,10,[4]),
    p('Arteria eta zaina',1,103,116,oval(102,116,16,16)+oval(147,114,19,15),2),
    p('Nerbioa',3,202,98,oval(202,98,14,14),2),
    p('Kartilagoa',0,188,171,'M105 168Q165 186 215 160',2,22)),
  'bikote-kranealak': map('Garunaren oinaldea · aurrea goian','12 bikote daude. Arkuetako nerbioak V, VII, IX eta X dira.',
    p('Entzefaloa',6,108,52,pair(112,86,64,66)+'M123 101H197L177 238H143Z'),
    p('I eta II|Usaimena eta ikusmena',0,207,54,'M119 36V65L191 84M201 36V65L129 84',1,6),
    p('III, IV eta VI|Begiaren mugimendua',4,97,102,'M136 110L96 85M131 118L90 104M137 142L84 128',1,5,[4]),
    p('V · trigeminoa',1,238,115,'M177 133L259 110',1,8,[3]),
    p('VII eta VIII',2,97,165,'M142 157L74 160M143 166L82 180',2,6,[3]),
    p('IX eta X',3,232,185,'M177 183L246 171M176 192L241 202',2,6,[3]),
    p('XI eta XII',5,128,222,'M146 201L108 212M146 213L121 236',2,5,[5])),
  'lehen-arkua-luzapenak': side('Estomodeoaren goian luzapen maxilarra dago eta behean barail-luzapena.',
    p('Luzapen maxilarra',1,106,139,oval(106,136,47,17),0,undefined,[2]),
    p('Estomodeoa',6,84,161,oval(101,160,39,8)),
    p('Barail-luzapena',1,105,181,oval(112,183,48,15)),
    nerve('V3',1,'M208 122L168 170L120 184')),
  'lehen-arkua-kartilagoak': side('Meckel gida da. Baraila inguruko mesenkimatik eratzen da.',
    p('Meckel',0,136,164,'M87 169L161 162L186 122',0,9,[1,2],3),{...jaw(1),focus:[3]},
    p('Maxilarra',1,100,148,oval(101,143,32,14),4),
    p('Mailua eta ingudea',1,208,116,'M185 133L188 110L208 116L211 130',5,8,[6])),
  trigeminoa: side('Trigeminoaren hiru adarretatik V3 da I. arkuari dagokiona.',
    p('Gasser gongoila',3,193,112,oval(193,112,17,12)),
    p('V1 · oftalmikoa',2,94,91,'M190 112Q133 64 84 89',1,7,[4]),
    p('V2 · maxilarra',0,91,138,'M190 112L82 140',2,7,[4]),
    p('V3 · barail-nerbioa|I. arkua',1,115,180,'M190 112Q185 181 87 180',0,7,[3,4])),
  'lehen-arkua-muskuluak': side('Digastrikoaren aurreko sabela V3k inerbatzen du eta atzekoa VII.ak.',
    nerve('Barail-nerbioa · V3',0,'M208 122L153 148L112 178'),
    p('Tenporala',1,158,54,'M98 65Q162 14 205 70L155 132Z',1),
    p('Maseteroa',1,126,142,'M115 113H162L166 178H121Z',1),
    p('Milohioideoa',1,111,182,'M79 174L166 182L148 200Z',2),
    p('Aurreko sabela|I. arkua',1,112,209,'M83 191L159 226',3,10,[4]),
    p('Atzeko sabela|II. arkua',2,197,180,'M159 226L219 144',4,10)),
  'bigarren-arkua': side('Reicherten muturretatik ointokia eta hioidearen goiko zatia eratzen dira.',
    p('Reichert',2,168,173,'M202 125Q182 190 128 217',0,12,[1],2),
    p('Ointokia',2,200,125,'M192 130L201 114L210 130Z',2,5),
    p('Estiloide apofisia',2,204,154,'M211 132L195 164',3,9,[4]),
    p('Estilohioideoa|Lotailua',2,177,188,'M195 164L149 213',3,5),
    p('Hioidearen goia|Eta adar txikiak',2,125,218,'M111 214Q136 232 160 204',3,10),
    nerve('Aurpegi-nerbioa · VII',5,'M208 122Q147 121 88 158')),
  'bigarren-arkua-muskuluak': side('Aurpegi-nerbioak II. arkuko muskulu mimikoak mugitzen ditu.',
    nerve('Aurpegi-nerbioa · VII',0,'M208 122L135 130L89 101M135 130L85 166'),
    p('Orbikularrak',2,79,101,oval(89,101,24,20)+oval(86,165,25,11),1,7),
    p('Okzipitala',2,245,101,'M235 62Q261 88 239 122',2,15),
    p('Atzeko sabela',2,190,183,'M211 146L164 215',3,10),
    p('Platisma',2,132,203,'M99 171L155 190L185 235H141Z',4)),
  'hirugarren-arkua': side('III. arkua IX. nerbioarekin eta hioidearen beheko erdiarekin lotzen da.',
    p('Hioidea|Behea eta adar nagusiak',3,126,210,'M113 193Q133 236 193 197',0,12),
    nerve('Glosofaringeoa · IX',1,'M208 122Q220 161 185 190'),
    p('Estilofaringeoa',3,193,160,'M209 127L169 189',2,10,[4]),
    p('Goiko ertzatzailea',3,157,184,'M126 164Q161 195 203 178',3,12,[4])),
  bagoa: map('Lepoa · adarren ibilbidea','X. nerbioak bi adar ematen ditu IV. eta VI. arkuetarako.',pharynx,larynx,vagus,upper(2),lower(3)),
  'laringeko-kartilagoak': map('Laringea · kraneala goian','Tiroide-kartilagoaren goia IV. arkutik dator eta behea VI.etik.',
    p('Epiglotisa',0,147,50,'M160 120Q79 17 158 17Q235 17 160 120Z',0,undefined,[1]),
    p('Tiroidearen goia|IV. arkua',4,91,120,'M65 90L160 116L255 90L237 141H83Z',0,undefined,[4]),
    p('Tiroidearen behea|VI. arkua',0,103,160,'M83 141H237L211 184H109Z',0,undefined,[4,5]),
    p('Krikoidea',0,215,211,oval(160,210,64,19)),
    p('Aritenoideak',2,188,180,pair(132,178,15,20),2),
    p('Kornikulatuak',2,189,147,pair(132,149,8,8),3)),
  'laugarren-seigarren-muskuluak': map('Lepoa · muskuluak','IV. arkua faringeko tarteko eta beheko ertzatzaileekin lotzen da. VI.a laringe barruko muskuluekin.',pharynx,
    p('Ertzatzaileak|Tartekoa eta behekoa',4,100,96,'M100 78Q160 110 220 78M115 113Q160 136 205 113',1,16),
    {...larynx,at:2,name:'Barneko muskuluak'},upper(3),lower(3),{...vagus,at:3}),
};

const wall = p('Arkuak',6,141,55,'M100 20Q16 66 124 86Q12 126 124 151Q20 192 108 237H223Q310 192 190 151Q310 126 190 86Q302 66 217 20Z');
const cleft = p('Arraildura|Ektodermoa',2,119,86,'M100 20Q16 66 124 86Q12 126 124 151Q20 192 108 237',0,8,[2]);
const pouch = p('Poltsa|Endodermoa',3,191,86,'M217 20Q302 66 190 86Q310 126 190 151Q310 192 223 237',1,8,[2]);
const section = 'Ebakia · kanpoa ezkerrean';
const ear = (outer:boolean) => map(section,outer ? 'Arrailduraren eta poltsaren artean tinpano-mintza geratzen da.' : 'I. poltsatik tinpano-kutxa eta Eustakioren tronpa eratzen dira.',
  p('I. poltsa',3,192,87,oval(192,96,55,50)),
  p('Eustakioren tronpa',3,251,178,'M216 136L281 224',2,16),
  p('Tinpano-kutxa',0,215,120,oval(199,99,42,38),outer?2:3),
  ...(outer ? [p('I. arraildura|Kanpoko entzumen-hodia',2,61,103,'M24 102H136',0,35,[2]),
    p('Tinpano-mintza',4,139,122,'M141 66L134 142',1,7,[3])] :
    [p('Sakonune tubotinpanikoa',3,153,117,'M153 117L211 132',1,12),
      p('Hezurtxoak',1,178,85,'M169 110L179 76L201 84L219 96',4,8)]));
const gland = (third:boolean) => map('Poltsaren bi kimuak',third?'III. poltsako paratiroidea timoarekin jaitsi eta behean geratzen da.':'IV. poltsako paratiroidea goian geratzen da.',
  p(third?'III. poltsa':'IV. poltsa',third?3:4,74,128,'M35 128H132Q155 128 179 78L199 53M132 128Q155 128 178 180L197 206',0,21),
  p('Kimu dortsala|'+(third?'Beheko paratiroidea':'Goiko paratiroidea'),0,218,49,oval(220,48,42,25),third?1:0,undefined,[1,3]),
  p('Kimu bentrala|'+(third?'Timoa':'Gorputz ultimobrankiala'),1,215,209,oval(220,205,49,36),2,undefined,[3]));
const thyroid = p('Tiroide-lobuluak',1,222,128,pair(103,124,36,68));
const high = p('Goikoak|IV. poltsa',4,100,98,pair(100,98,11,11),2);
const low = p('Behekoak|III. poltsa',3,102,165,pair(102,165,11,11),2);
const thymus = p('Timoa',0,183,219,pair(136,218,25,24));
const tongue = p('Gorputza|I. arkua',1,108,76,'M71 133C55 -21 265 -21 249 133L160 179Z');
const root = p('Sustraia',3,204,182,'M71 133L160 179L249 133Q246 230 160 228Q74 230 71 133Z');
const blind = p('Zulo itsua',4,160,177,oval(160,177,7,7),2);
const duct = (start:boolean) => map('Albotik · aurrea ezkerrean','Zulo itsuak tiroidearen abiapuntua markatzen du.',
  p('Faringearen zorua',6,221,39,'M36 35Q164 64 274 30',0,13),
  p('Zulo itsua',4,130,48,oval(130,48,7,7),start?1:0,undefined,[2,3]),
  p('Hodi tiroglosoa',0,120,113,'M130 48Q103 124 123 206',start?2:0,8,[],start?undefined:2),
  p('Tiroidea',1,121,207,oval(123,209,41,23),start?3:1,undefined,[3]),
  ...(!start?[p('Hioidea',3,187,94,'M145 90L219 98',0,14),
    p('Krikoidea',2,207,189,oval(194,189,33,23),1),
    p('Tiroidearen hasikina',1,113,102,oval(116,102,24,14),0,undefined,[],1)]:[]));
const front = 'Aurretik';
const mx = p('Luzapen maxilarrak',1,76,151,pair(78,154,47,33));
const nasal = p('Ertz medialak',3,145,108,pair(143,107,17,33));
const lateral = p('Ertz lateralak',2,221,102,pair(94,103,16,30));
const eyes = p('Begiak',6,264,75,pair(56,75,18,14));
const groove = p('Ildo nasolagrimala',0,251,108,'M69 86L100 132M251 86L220 132',0,6);
const tooth = 'Hortza ebakita';
const epi = p('Epitelioa',2,96,46,'M39 42Q156 54 280 42',0,15);
const ridge = p('Hortz-lamina',2,161,80,'M160 49V116',0,20);
const shelf = p('Aho-sabai gogorra',3,93,105,'M74 161Q60 28 160 32Q260 28 246 161Z');

const neckMaps: Record<string, StudyMap> = {
  '18-sarrera': map(section,'Arkuen artean arraildurak kanpotik eta poltsak barrutik agertzen dira.',wall,cleft,pouch,
    p('Mesenkima',1,161,127,oval(161,122,46,16),1)),
  'arraildurak-poltsak': map(section,'Poltsak aorta-arkuen artean kokatzen dira.',wall,cleft,pouch,
    p('Aorta-arkuak',1,159,126,'M123 57H191M123 126H191M123 199H191',2,10),
    p('Laringe-zuloa',0,203,220,oval(203,219,16,9),3)),
  'lehen-poltsa': ear(false), 'lehen-arraildura':ear(true),
  'bigarren-poltsa':map(section,'II. poltsatik aho-sabaiko amigdala eratzen da.',wall,
    {...pouch,name:'II. poltsa',at:0},
    p('Aho-sabaiko amigdala',1,180,92,oval(171,93,42,35),1,undefined,[3]),
    p('Ehun linfatikoa',4,151,108,oval(151,108,8,8)+oval(170,78,8,8)+oval(181,104,10,10),2)),
  'hirugarren-poltsa':gland(true), 'laugarren-poltsa':gland(false),
  'beste-arraildurak':map(section,'II. arkua beherantz haztean arraildurak estaltzen ditu. Sinu zerbikala normalean desagertzen da.',wall,
    {...cleft,until:3},p('II. arkua',1,53,128,'M79 105Q24 179 107 234',1,23,[3]),
    p('Sinu zerbikala',0,93,155,oval(94,153,23,14),2,undefined,[],3),
    p('Sinu zerbikala|Batzuetan mantentzen da',0,93,155,oval(94,153,23,14),4)),
  'guruinen-jaisketa':map('Atzetik · azken kokapena','III. poltsakoa IV. poltsakoa baino beherago iristen da timoarekin batera.',
    {...thyroid,focus:[3]},{...thymus,at:1},high,low),
  'tiroidea-heldua':map('Lobuluak eta atzeko guruinak','Istmoak aurretik lotzen ditu lobuluak. Lau paratiroideak atzean daude.',
    thyroid,p('Istmoa|Aurretik',1,158,142,'M130 143H190',1,18),high,low,
    p('Lobulu piramidala|Batzuetan',1,175,71,'M161 145L175 46L188 142Z',3),{...thymus,at:4}),
  'tiroidea-sorrera':duct(true),'tiroidea-jaisketa':duct(false),
  'mihiaren-gorputza':map('Goitik · punta goian','Bi alboko goraguneak eta tuberkulu bakoitia elkartzean mihiaren gorputza eratzen da.',
    p('I. arkua',1,75,79,pair(83,95,30,58),0,undefined,[],3),
    p('Alboko goraguneak',1,199,92,pair(125,93,32,68),1,undefined,[],3),
    p('Tuberkulu bakoitia',3,160,152,oval(160,149,20,20),2,undefined,[],3),root,{...tongue,at:3}),
  'mihiaren-sustraia':map('Goitik · punta goian','V itxurako ildo terminalak gorputza eta sustraia bereizten ditu.',
    {...tongue,focus:[4]},{...root,sub:'Kupulatik',focus:[4]},
    p('Epiglotisa',0,131,222,oval(160,222,44,13),1,undefined,[3]),blind,
    p('Ildo terminala',4,106,151,'M71 133L160 179L249 133',2,5)),
  'mihiaren-inerbazioa':map('Goitik · punta goian','Gorputzean V3k sentsibilitate orokorra ematen du eta VII.ak dastamena. Sustraian IX eta X daude.',
    {...tongue,sub:'V3 eta VII',focus:[1,2,5]},root,
    p('IX · aurrea',3,122,183,'M88 165Q161 219 232 165',3,13,[5]),
    p('X · atzea',0,196,215,'M107 202Q161 234 213 202',4,13,[5])),
  'mihiaren-muskuluak':side('Somita okzipitaletako mioblastoak mihira migratzen dira. XII. nerbioak mihia mugitzen du.',
    p('Somita okzipitalak',2,237,157,oval(237,157,12,10)+oval(232,180,12,10)+oval(227,203,12,10),0,undefined,[2]),
    p('Mihia',1,112,162,oval(127,162,60,21),1),
    p('Barneko muskuluak',2,123,166,'M87 157L161 166M96 170L148 150',3,5),
    p('XII · hipoglosoa',3,181,190,'M230 138Q198 219 134 172',4,6)),
  'aurpegia-hasiera':map(front,'Bost goragunek inguratzen dute estomodeoa.',mx,
    p('Frontonasala',3,168,74,oval(160,76,77,59),0,undefined,[3]),
    p('Barail-luzapenak',1,195,207,pair(106,211,54,30)),
    p('Estomodeoa',6,134,164,oval(160,166,35,17),0,undefined,[1]),{...eyes,at:2}),
  'sudur-plakodak':map(front,'Sudur-hobitxoa ertz medialaren eta lateralaren artean dago.',mx,
    p('Sudur-plakodak',4,202,104,pair(118,105,14,24),0,undefined,[2]),{...nasal,at:1},{...lateral,at:1},{...groove,at:3}),
  'aurpegi-fusioa':map(front,'Ertz medialek goiko ezpainaren erdialdea ematen dute.',nasal,{...mx,at:1},{...lateral,at:2, name:'Sudur-hegalak'},
    p('Ezpainaren erdialdea',3,161,158,'M126 136H194V180H126Z',2,undefined,[3,4])),
  'ildo-nasolagrimala':map(front,'Ildoa ertz lateralaren eta luzapen maxilarraren artean dago.',eyes,lateral,mx,{...groove,until:1},
    p('Hodi nasolagrimala',0,91,119,groove.d,1,9,[3]),
    p('Malko-zakua',2,245,88,pair(75,90,10,13),2,undefined,[3])),
  'maxilar-arteko-segmentua':palate('Maxilar arteko segmentuak hasierako aho-sabaia eta lau ebakortzen eremua ematen ditu.',
    p('Maxilar artekoa',3,148,50,'M96 45Q160 13 224 45L160 111Z',0,undefined,[1]),
    p('Ebakortzak',2,200,43,pair(117,46,10,10)+pair(145,39,10,10),2),
    p('Ebakortz-zuloa',4,158,110,oval(160,110,7,7),2),
    p('Errafea',0,160,174,'M160 118V205',3,6)),
  'aho-sabai-gandorrak':map('Ebaki koronala','Mihia jaistean gandorrak horizontalean jarri eta erdian elkartzen dira.',
    p('Gandorrak',1,65,136,'M65 72V185M255 72V185',0,23,[1],2),
    p('Mihia',4,150,108,oval(160,115,74,68),0,undefined,[],1),
    p('Mihia',4,155,191,oval(160,194,88,45),1),
    p('Sudur-trenkada',0,160,65,'M160 17V115',1,12),
    p('Gandorrak',1,98,120,'M55 120H155M165 120H265',2,22,[4]),
    p('Errafea',3,160,120,'M160 110V130',3,7)),
  'sudur-trenkada-korneteak':map('Ebaki koronala','Goiko eta tarteko korneteak etmoidesarenak dira. Behekoa hezur bereizia da.',
    p('Sudur-barrunbeak',6,83,115,pair(99,123,58,98),0,undefined,[2]),
    p('Trenkada',0,160,87,'M160 25V222',0,10),
    ...['Goiko kornetea','Tarteko kornetea','Beheko kornetea'].map((name,i)=>p(name,i===2?1:3,233,74+53*i,
      `M68 ${61+i*53}q66 8 34 31M252 ${61+i*53}q-66 8 -34 31`,1,11))),
  'aho-sabai-akatsak':palate('Ezpainaren eta aho-sabaiaren fusio-akatsak bereizi.',shelf,
    p('Aho-sabai biguna',0,205,192,'M74 161H246V202L160 217L74 202Z'),
    p('Ubula',0,160,225,oval(160,222,11,18)),
    p('Erbi-ezpaina',1,117,43,'M110 31L126 62',1,8,[2]),
    p('Aho-sabaiko arraila',1,160,126,'M160 85V207',3,9)),
  koanak:map('Albotik · aurrea ezkerrean','Narinak aurrean daude eta koanak atzean.',
    p('Sudur-hobitxoa',2,101,85,'M43 141Q72 20 231 75L258 119H91Z'),
    p('Ahoa',1,90,184,oval(143,184,97,36)),
    p('Mintz bukonasala',3,194,131,'M132 134H235',1,8,[],2),
    p('Koana',0,230,142,'M231 112V170',2,14,[3,4]),
    p('Narina',2,56,132,'M49 138L73 111',3,12)),
  'hortz-lamina':map(tooth,'Epitelioaren lodiunea azpiko mesenkiman sartzen da.',
    p('Mesenkima',6,87,143,'M39 42H280V229H39Z',0,undefined,[1]),epi,ridge,
    p('Hortz-kimua',2,173,136,oval(160,136,36,34),2)),
  'txano-kanpai':map(tooth,'Hortz-papila barneko epitelioaren azpian dago.',epi,{...ridge,until:3},
    p('Txanoa',2,109,130,'M79 163Q160 25 241 163Q160 100 79 163Z',0,undefined,[1],2),
    p('Hortz-papila',1,161,172,oval(160,172,45,38),1),
    p('Kanpaia',2,100,165,'M78 212Q74 91 160 91Q246 91 242 212L211 174Q160 64 109 174Z',2,undefined,[3])),
  'hortzaren-geruzak':map(tooth,'Ameloblastoek esmaltea sortzen dute eta odontoblastoek dentina.',
    p('Ameloblastoak|Esmaltea',2,113,57,'M87 112C53 -9 267 -9 233 112',0,19,[1,6]),
    p('Odontoblastoak|Dentina',3,193,85,'M96 108C68 12 252 12 224 108L178 235H142Z',0,undefined,[1,3]),
    p('Pulpa',1,157,111,'M137 123Q160 55 183 123L160 221Z',2,undefined,[3]),
    p('Zementoa',0,119,174,'M96 112L142 235M224 112L178 235',4,8),
    p('Lotailu periodontalak',4,217,180,'M104 165L79 177M216 165L241 177M124 206L102 223M196 206L218 223',5,7)),
  'esne-behin-betiko':map(tooth,'Behin betiko hortza jaio aurretik hasten da eratzen, hezurraren barruan.',
    p('Hezurra',6,80,170,'M32 98H288V239H32Z'),
    p('Esne-hortza',2,121,68,'M118 74C89 4 231 4 202 74L190 145L160 93L130 145Z',0,undefined,[2,3,4]),
    p('Behin betikoa',3,194,183,'M116 192C86 116 234 116 204 192L196 219H124Z',1,undefined,[2],3)),
};
export const headMaps: Record<string, StudyMap> = { ...skullMaps, ...neckMaps };
