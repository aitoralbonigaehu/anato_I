import type { DetailKind, DetailRoute } from '@/lib/sim/reading-detail';

export type DetailPhase = { at: number; name: string; caption: string };
export type LessonDetail = {
  title: string;
  phases: readonly DetailPhase[];
  question: string;
  answer: string;
};

export const detailLessons: Record<DetailKind, LessonDetail> = {
  meiosis: {
    title: 'Meiosia gametoen sorreran',
    phases: [
      { at: 0, name: 'Zelula primarioak', caption: 'DNA bikoiztuta dago. Zelula bakoitzak 46 kromosoma ditu oraindik, bakoitza bi kromatidaz osatua. Bi ibilbideak alderatu, bakoitza bere garaian gertatzen dela kontuan hartuta.' },
      { at: .25, name: 'I. zatiketa meiotikoa', caption: 'Begiratu bi koloreei. Kromosoma homologoak aldendu egiten dira, baina kromosoma bakoitzaren bi kromatida ahizpek elkarrekin jarraitzen dute.' },
      { at: .46, name: 'Bi banaketa desberdin', caption: 'Bi aldeetan, zelula bakoitzak 23 kromosoma bikoitz ditu. Ezkerrean, obozito sekundarioak ia zitoplasma guztia gorde du. Eskuinean, bi espermatozito sekundarioak antzekoak dira.' },
      { at: .63, name: 'II. zatiketaren hasiera', caption: 'Obulazioan askatutako obozito sekundarioak 23 kromosoma ditu jada. II. metafasean gelditzen da. Eskuineko zelulek, berriz, ez dute ernalkuntzaren zain egon behar.' },
      { at: .82, name: 'Kromatida ahizpak bereizi', caption: 'Orain banandu egiten dira lehen elkarri lotuta zeuden bi erdiak. Obozitoak ernalkuntza gertatuz gero bakarrik amaitzen du bigarren zatiketa.' },
      { at: 1, name: 'Meiosiaren emaitza', caption: 'Ezkerrean amaren ekarpen genetikoa duen zelula handi bakarra dago. Lehen gorputz polarra ere zati daiteke. Eskuinean lau espermatida daude, bakoitza 23 kromosoma bakunekin.' },
    ],
    question: 'Noiz erdira jaisten da kromosoma kopurua?',
    answer: 'I. zatiketan, homologoak bereiztean. II.ean kromatida ahizpak banatzen dira eta zelula bakoitzean 23 kromosoma geratzen dira.',
  },
  sperm: {
    title: 'Espermatidatik espermatozoidera',
    phases: [
      { at: 0, name: 'Espermatida biribila', caption: 'Meiosia bukatuta dago. Zelula haploide honen forma aldatuko da orain. Jarraitu nukleoari aldaketa guztietan.' },
      { at: .26, name: 'Akrosomaren sorrera', caption: 'Golgi aparatuko besikulak elkartu eta txano bat osatzen hasten dira nukleoaren aurreko aldean. Txano hori akrosoma da.' },
      { at: .51, name: 'Nukleoa trinkotu', caption: 'Nukleoa luzatu eta trinkotzen da. Akrosomak haren aurreko aldea estaltzen du eta kontrako muturrean flageloa luzatzen ari da.' },
      { at: .78, name: 'Zitoplasmaren murrizketa', caption: 'Zitoplasmaren soberakina atzera biltzen da. Mitokondrioak flageloaren hasierako zatiaren inguruan antolatzen dira, tarteko atalean.' },
      { at: 1, name: 'Forma berria', caption: 'Jarraitu ardatzari. Buruan akrosoma eta nukleoa daude. Ondoren lepoa, mitokondrioz inguratutako tarteko atala eta buztanaren gainerako zatia datoz.' },
    ],
    question: 'Zenbat kromosoma ditu zelulak forma aldatu ondoren?',
    answer: '23, espermatidak adina. Espermiogenesian zelula berrantolatzen da, beste zatiketarik gabe.',
  },
  follicle: {
    title: 'Folikuluaren heltzea',
    phases: [
      { at: 0, name: 'Hasierako folikulua', caption: 'Obozito primarioa erdian dago. Zelula folikular lauen geruza bakarrak inguratzen du. Folikuluak obozitoa eta inguruko zelulak hartzen ditu.' },
      { at: .22, name: 'Zelula lauetatik kubikoetara', caption: 'Begiratu geruza meheari. Zelula folikularrak altuago bihurtzen dira. Ziklo batean hazten hasten diren folikuluetatik, normalean bakarrak lortzen du nagusitzea.' },
      { at: .42, name: 'Mintz peluzidoa', caption: 'Obozitoaren eta zelula pikordunen artean mintz peluzidoa bereizten da. Kanpoan zelula pikordunek hainbat geruza eratzen dituzte.' },
      { at: .6, name: 'Likidoz betetako tarteak', caption: 'Zelula pikordunen artean barrunbe txikiak agertzen dira. Begiratu non dauden mintz peluzidoarekiko.' },
      { at: .8, name: 'Antroa zabaltzen', caption: 'Tarteek bat egin eta likidoz betetako barrunbe handi bat osatzen dute. Antroa handitzen den heinean obozitoa ertzerantz doa.' },
      { at: 1, name: 'Kumulu ooforoa', caption: 'Zelula pikordunen multzo batek obozitoa folikuluaren paretari lotuta mantentzen du. Hori da kumulu ooforoa. Mintz peluzidoaren ondoko zelulek koroa erradiatua osatzen dute.' },
    ],
    question: 'Nola bereiziko zenituzke antroa eta mintz peluzidoa?',
    answer: 'Antroa likidoz betetako barrunbea da. Mintz peluzidoa obozitoari itsatsita doan geruza da, baita obozitoa ertzera mugitzen denean ere.',
  },
  exchange: {
    title: 'Trukea biloxka askeetan',
    phases: [
      { at: 0, name: 'Bi zirkulazio', caption: 'Fetuaren odola biloxkaren barruko kapilarrean dago, amarena kanpoan. Begiratu zer igarotzen den paretan zehar eta non geratzen diren globulu gorriak.' },
      { at: .3, name: 'Kapilar baten estutzea', caption: 'Alderatu bi biloxkak. Adibide honetan kapilar baten barruko tartea estutu eta mintz basala loditzen ari da.' },
      { at: .55, name: 'Fibrina metatzea', caption: 'Bilatu fibrina biloxkaren erdialdean eta azalean. Ondoko biloxkak trukea mantentzen duenez, bi eremuak aldera ditzakezu.' },
      { at: .72, name: 'Trukea murriztea', caption: 'Eremu honetan kapilar gutxiago daude irekita eta trukerako azalera erabilgarria txikiagoa da. Gas gutxiago igarotzen da.' },
      { at: 1, name: 'Beste adibide bat · infartua', caption: 'Kasu batzuetan, amaren odolaren hornidura eteten da eremu batean. Infartua duen zatiak trukea egiteari uzten dio. Ez da aurreko aldaketen nahitaezko ondorioa.' },
    ],
    question: 'Eremu bateko trukea eteten bada, zer gertatzen da ondokoan?',
    answer: 'Odol hornidura mantentzen badu, ondoko eremuak trukean jarrai dezake. Aldaketa tokikoa izan daiteke.',
  },
};

/** Separate the cited words from what the illustration is able to show. */
export function detailContext(id: string) {
  if (id.startsWith('w1/3.1/p3/s') && /s[123]$/.test(id)) return 'Pubertarotik aurrera espermatogonietatik espermatozito primarioak sortzen dira. Bilatu eskuineko zelula gelako irudian.';
  if (/^w1\/3\.2\/p[3-6]\//.test(id) || id === 'w1/3.2/p9/s2') return 'Jaio aurretik obogonioetatik obozito primarioak sortzen dira. I. profasean gelditzen dira. Ikusi aurreko urratsak gelako irudian.';
  if (id === 'w1/3/p3/s3') return 'Obogenesia jaio aurretik hasten da. Espermatogenesia, berriz, pubertaroan.';
  if (id === 'w1/3.2/p17/s1') return 'Erreparatu ordenari. Kromosoma kopurua I. zatiketa amaitzean erdira jaisten da, obulazioaren aurretik.';
}

export function detailReference(route: DetailRoute, phase: number): [string, string] {
  if (route.kind === 'exchange') return ['karena-1#1', 'Biloxkaren kokapena eta odol hodiak'];
  const page = route.plate ?? (phase < 3 ? 8 : 9);
  return [`astea-1-${page}#0`, ['Gametogenesia', 'Espermatogenesia', 'Espermiogenesia', 'Obogenesiaren hasiera', 'Obozitoaren zatiketa', 'Folikuluaren hazkuntza', 'Antroaren sorrera'][page - 3]];
}
