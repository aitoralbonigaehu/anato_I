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
      { at: 0, name: 'Zelula primarioak', caption: 'Gelako irudian, DNA bikoiztu ondoren obozito primarioak eta espermatozito primarioak 46 kromosoma bikoitz dituzte. Jarraitu ezkerreko eta eskuineko adarrei.' },
      { at: .25, name: 'I. zatiketa meiotikoa', caption: 'Erreparatu lehenengo zatiketari. 46 kromosoma bikoitz dituen zelula primariotik 23 kromosoma bikoitzeko zelulak sortzen dira. Begiratu zer gertatzen den bi adarretako zelulen tamainarekin.' },
      { at: .46, name: 'Bi banaketa desberdin', caption: 'Bi aldeetan, zelula bakoitzak 23 kromosoma bikoitz ditu. Ezkerrean, obozito sekundarioa eta lehen gorpuskulu polarra bereizten dira. Eskuinean, bi espermatozito sekundario daude.' },
      { at: .63, name: 'II. zatiketaren hasiera', caption: 'Obulazioan askatutako obozito sekundarioak 23 kromosoma bikoitz ditu. Bigarren zatiketa metafasean eteten da. Eskuinean espermatozito sekundarioek bigarren zatiketa egiten dute.' },
      { at: .82, name: 'Bikoitzetik bakunera', caption: 'Eskuinean 23 kromosoma bakuneko espermatidak ageri dira. Ezkerrean, obozitoak ernalkuntza gertatuz gero bakarrik amaitzen du bigarren zatiketa.' },
      { at: 1, name: 'Meiosiaren emaitza', caption: 'Gelako irudian, ezkerrean obozito heldua eta gorpuskulu polarrak ageri dira. Eskuinean lau espermatida daude. Batzuek 22 + X dituzte eta besteek 22 + Y.' },
    ],
    question: 'Noiz erdira jaisten da kromosoma kopurua?',
    answer: 'I. zatiketan 46 kromosoma bikoitzetik 23 bikoitzera igarotzen da. II. zatiketaren ondoren 23 dira oraindik, oraingoan bakunak.',
  },
  sperm: {
    title: 'Espermatidatik espermatozoidera',
    phases: [
      { at: 0, name: 'Espermatida biribila', caption: 'Meiosia bukatuta dago. Zelula haploide honen forma aldatuko da orain. Jarraitu nukleoari aldaketa guztietan.' },
      { at: .26, name: 'Akrosomaren sorrera', caption: 'Bilatu gelako irudiko akrosomaren pikorra. Akrosomak nukleoaren gainazalaren ia erdia estaltzen du eta entzima litikoak ditu, besteak beste tripsina eta akrosina.' },
      { at: .51, name: 'Nukleoa trinkotu', caption: 'Nukleoa luzatu eta trinkotzen da. Akrosomak haren aurreko aldea estaltzen du eta kontrako muturrean flageloa luzatzen ari da.' },
      { at: .78, name: 'Zitoplasmaren murrizketa', caption: 'Begiratu nola txikitzen den nukleoaren inguruko eremua. Espermatidak zitoplasmaren zatirik handiena galtzen du.' },
      { at: 1, name: 'Forma berria', caption: 'Jarraitu ardatzari. Buruan akrosoma eta nukleoa daude. Ondoren lepoa, tarteko atala eta buztana datoz. Alderatu forma hori hasierako espermatidarekin.' },
    ],
    question: 'Zenbat kromosoma ditu zelulak forma aldatu ondoren?',
    answer: '23, espermatidak adina. Espermiogenesian zelula berrantolatzen da, beste zatiketarik gabe.',
  },
  follicle: {
    title: 'Folikuluaren heltzea',
    phases: [
      { at: 0, name: 'Hasierako folikulua', caption: 'Obozito primarioa erdian dago. Zelula folikular lauen geruza bakarrak inguratzen du. Folikuluak obozitoa eta inguruko zelulak hartzen ditu.' },
      { at: .22, name: 'Zelula lauetatik kubikoetara', caption: 'Ziklo bakoitzean 15–20 folikulu inguru heltzen hasten dira eta bakarra heltzen da guztiz. Begiratu haren zelula epitelialei. Zatitu eta kubiko bihurtzen dira.' },
      { at: .42, name: 'Alde peluzidoa', caption: 'Obozitoak eta zelula pikordunek glukoproteinak jariatzen dituzte. Bien artean alde peluzidoa eratzen da. Geruza pikorduna eta alde peluzidoa agertzean folikulu primarioa dugu.' },
      { at: .6, name: 'Likidoz betetako tarteak', caption: 'Zelula pikordunen artean barrunbe txikiak agertzen dira. Begiratu non dauden mintz peluzidoarekiko.' },
      { at: .8, name: 'Antroa zabaltzen', caption: 'Tarteek bat egin eta likidoz betetako barrunbe handi bat osatzen dute. Antroa handitzen den heinean obozitoa ertzerantz doa.' },
      { at: 1, name: 'Kumulu ooforoa', caption: 'Obozitoa, mintz peluzidoa eta inguruko pikor zelulak mutur batean geratzen dira. Apunteek «kumulu ooforoa» eta «koroa erradiatua» izenak erabiltzen dituzte. Folikulu sekundarioa edo heldua eratu da.' },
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
      { at: 1, name: 'Beste adibide bat · infartua', caption: 'Apunteen 4. atalean, kasu batzuetan karenaren atal batzuk infartatu eta afuntzional bihurtzen dira. Alderatu ezkerreko eremua eta eskuinekoa. Non ikusten da oraindik trukea?' },
    ],
    question: 'Non metatzen da fibrina eta zer gertatzen zaio trukeari?',
    answer: 'Fibrina biloxken erdigunean eta azalean metatzen da. Kapilarrak itxi eta mintz basala loditzen da. Bi zirkulazioen arteko trukea txikiagoa da.',
  },
};

/** Separate the cited words from what the illustration is able to show. */
export function detailContext(id: string) {
  if (id.startsWith('w1/3.1/p3/s') && /s[123]$/.test(id)) return 'Pubertarotik aurrera espermatogonietatik espermatozito primarioak sortzen dira. Bilatu eskuineko zelula gelako irudian.';
  if (/^w1\/3\.2\/p[3-6]\//.test(id) || id === 'w1/3.2/p9/s2') return 'Jaio aurretik obogonioetatik obozito primarioak sortzen dira. I. profasean gelditzen dira. Ikusi aurreko urratsak gelako irudian.';
  if (id === 'w1/3/p3/s3') return 'Obogenesia jaio aurretik hasten da. Espermatogenesia, berriz, pubertaroan.';
  if (id === 'w1/3.2/p17/s1') return 'Apunteetako irudian, obozito primarioak 46 kromosoma bikoitz ditu eta sekundarioak 23 bikoitz. Erreparatu lehen gorpuskulu polarrari ere.';
}

export function detailReference(route: DetailRoute, phase: number): [string, string] {
  if (route.kind === 'exchange') return ['karena-1#1', 'Biloxkaren kokapena eta odol hodiak'];
  const page = route.plate ?? (phase < 3 ? 8 : 9);
  return [`astea-1-${page}#0`, ['Gametogenesia', 'Espermatogenesia', 'Espermiogenesia', 'Obogenesiaren hasiera', 'Obozitoaren zatiketa', 'Folikuluaren hazkuntza', 'Antroaren sorrera'][page - 3]];
}
