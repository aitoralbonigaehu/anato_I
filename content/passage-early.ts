import type { Part } from './passage-focus';

export const earlyPaths: Record<string, readonly Part[]> = {
  'w1/4.2/p3/s6': [
    ['folikulu heldua apurtzen da', 'ibilbidea', 2],
    ['obozitu sekundarioa eta hau inguratzen duen mintz peluzidoa', 'ernalkuntza', 1],
  ],
  'w1/4.2/p8/s2': [
    ['Espermatozoide bakar batek zeharkatuko du mintz peluzidoa', 'ernalkuntza', 3],
    ['gainerako espermatozoideak ezin dira sartu', 'ernalkuntza', 4],
  ],
  'w1/4.2/p11/s7': [
    ['bi zelula desberdin fusionatzen diren', 'ernalkuntza', 5],
    ['zigotoa sortzeko', 'ernalkuntza', 8],
  ],
  'w1/4.3/p3/s2': [
    ['tronpatik umetokiaren barrunberantz mugitzen hasten da', 'ibilbidea', 4],
    ['bi zelula horiek (blastomero deitutakoak)', 'segmentazioa', 2],
    ['geroz eta zelula gehiago sortuz', 'segmentazioa', 3],
  ],
  'w1/4.3/p3/s4': [
    ['tronparen itsmotik mugitzen ari den egiturak', 'ibilbidea', 5],
    ['16 zelula inguru izango ditu', 'segmentazioa', 4],
  ],
  'w1/4.3/p3/s8': [
    ['tronparen itsmoan kokatu egiten da', 'ibilbidea', 6],
    ['32 zelula inguru ditu', 'segmentazioa', 5],
  ],
  'w1/4.4/p3/s1': [
    ['Laugarren eta bosgarren egunen artean', 'ibilbidea', 6],
    ['morula hori umetoki gorputzaren barrunbean sartzen da', 'blastozistoa', 1],
  ],
  'w1/4.4/p3/s2': [
    ['mintz peluzidoa galtzen du', 'blastozistoa', 2],
    ['blastozistoaren eraketa hasten da', 'blastozistoa', 3, 0.479],
  ],
  'w1/4.4/p3/s4': [
    ['tamaina handiagoko barrunbe bat agertzen da', 'blastozistoa', 3],
    ['blastozelea deitzen dena', 'blastozistoa', 4],
    ['egiturari blastozistoa deitzen zaio', 'ibilbidea', 7],
  ],
  'w1/4.4/p3/s5': [
    ['Blastozelearen agerpenarekin', 'blastozistoa', 4],
    ['blastozistoaren kanpoaldean kokatuko dira (trofoblastoa osatuz)', 'blastozistoa', 5],
    ['barruko masa zelularra', 'blastozistoa', 6],
  ],
  'w1/4.5/p3/s1': [
    ['Lehengo astearen bukaeran (6. egunean)', 'ibilbidea', 8],
    ['endometrioan', 'habiratzea', 4],
  ],
  'w1/4.5/p4/s5': [
    ['enbrioblastoaren ondoko zelula trofoblastikoen bidez', 'habiratzea', 3],
    ['amaren endometrioaren zelulen artean inplantatuz', 'habiratzea', 4],
  ],
  'w2/1/p9/s2': [
    ['Zelula hauek ugaldu', 'eguna-8', 2, 0.151],
    ['zelula berriak migratzen dute sinzitiora', 'eguna-8', 2],
  ],
  'w2/1/p9/s3': [
    ['migratutako zelulek mintz zelularra galtzen dute', 'eguna-8', 2, 0.178],
    ['nukleo ugariko magma (sinzitioa) agertzeko', 'eguna-8', 2],
  ],
  'w2/1/p13/s1': [
    ['Bi zelula geruzak (hipoblastoa eta epiblastoa)', 'eguna-8', 3],
    ['bi orriko ernetze diskoaren eraketa', 'eguna-8', 4],
  ],
  'w2/1/p14/s1': [
    ['Zelula epiblastikoen artean', 'eguna-8', 5, 0.5],
    ['amnios barrunbea edo barrunbe amniotikoa', 'eguna-8', 5],
  ],
  'w2/1/p14/s2': [
    ['Barrunbe honen agerpenarekin', 'eguna-8', 5],
    ['zitotrofoblastoaren aldameneko zelula epiblastikoak', 'eguna-8', 6],
  ],
  'w2/2/p5/s2': [
    ['Hauek handitzean', 'eguna-9', 3],
    ['sinzitiotrofoblastoan agertzen diren lakuak bilakatzen dira', 'eguna-9', 4],
  ],
  'w2/2/p6/s1': [
    ['zelula hipoblastikoak ugaldu', 'eguna-9', 6, 0.613],
    ['zitotrofoblastoaren barruko azalera estaltzen dute', 'eguna-9', 6],
  ],
  'w2/2/p6/s3': [
    ['Mintz honen agerpenarekin', 'eguna-9', 6],
    ['blastozeleak hasierako bitelo zakua', 'eguna-9', 7],
  ],
  'w2/3/p5/s1': [
    ['amaren endometrioan gero eta barrurago sartzen dira', 'eguna-11-12', 3, 0.2],
    ['odol-hodietako paretak urratzen eta apurtzen ditu', 'eguna-11-12', 3],
  ],
  'w2/3/p5/s3': [
    ['Sinusoideetan egindako urraketaren ondorioz', 'eguna-11-12', 3],
    ['odola sinzitioen laku sarean zirkulatzen hasten da', 'eguna-11-12', 4],
  ],
  'w2/3/p7/s1': [
    ['Hasieran ehun betea da', 'eguna-11-12', 5],
    ['ehun honetan barrunbeak agertzen dira', 'eguna-11-12', 6, 0.567],
  ],
  'w2/3/p7/s2': [
    ['Hauek fusionatzen direnean', 'eguna-11-12', 6, 0.581],
    ['enbrioi kanpoko zeloma (barrunbea) edo korion barrunbea', 'eguna-11-12', 6],
  ],
  'w2/4/p4/s2': [
    ['Zitotrofoblastoaren zelulak ugaltzen dira', 'eguna-13', 2, 0.122],
    ['sinzitiotrofoblastoaren erdigunean sartzen dira', 'eguna-13', 2],
  ],
  'w2/4/p4/s6': [
    ['Korion barrunbe honen agerpenarekin', 'eguna-13', 4],
    ['Korion plaka deitzen zaio', 'eguna-13', 8],
  ],
  'w2/4/p5/s2': [
    ['Heuserren mintzaren barruko aurpegia estaltzen dute', 'eguna-13', 5, 0.54],
    ['hasierako bitelo zakua behin-betiko bitelo zaku', 'eguna-13', 5],
    ['kiste exozelomikoak sortzeko', 'eguna-13', 6],
  ],
  'w2/4/p5/s4': [
    ['Finkapen pedikuluaren bitartez', 'eguna-13', 7],
    ['bitelo zaku sekundarioa', 'eguna-13', 5],
  ],
  'w3/0/p3/s8': [
    ['Epiblastoa Amnios barrunbearen zoruan', '2-astearen-amaiera', 5],
    ['hipoblastoa bitelo zakuaren sabaian', '2-astearen-amaiera', 7],
  ],
  'w3/0/p3/s9': [
    ['Barrunbe hauen inguruan enbrioi kanpoko mesodermoa dago', '2-astearen-amaiera', 8],
    ['finkapen pedikuluaren bitartez', '2-astearen-amaiera', 4],
    ['zitotrofoblastoari lotzen zaio', '2-astearen-amaiera', 3],
  ],
  'w3/1/p5/s2': [
    ['erdigunean loditasun/marra bat agertzen da', 'gastrulazioa', 2],
    ['lerro/ildo primitiboa', 'gastrulazioa', 3],
  ],
  'w3/1/p6/s1': [
    ['Zelula epiblastikoak bertan sartzen dira', 'gastrulazioa', 6, 0.447],
    ['ildo primitiboan', 'gastrulazioa', 3],
    ['epiblastoko zelulak geruzatik askatzen dira', 'gastrulazioa', 6],
  ],
  'w3/1/p8/s1': [
    ['Zelula epiblastiko batzuk (migratorioak)', 'gastrulazioa', 6],
    ['hipoblastoko zelulak ordezkatzen dituzte', 'gastrulazioa', 7, 0.555],
    ['endodermoa (ernetzen zelula geruza berria behean)', 'gastrulazioa', 7],
  ],
  'w3/1/p9/s1': [
    ['sortutako endodermo zelulen', 'gastrulazioa', 7],
    ['artean kokatzen dira (zelula gorriak)', 'gastrulazioa', 8, 0.694],
    ['enbrioi barruko mesodermo', 'gastrulazioa', 8],
  ],
  'w3/1/p10/s1': [
    ['Epiblastoan (denak ez baitira migratzen) gelditzen diren zelulak', 'gastrulazioa', 8],
    ['ektodermo zelula geruza osatuz (goiko aldean)', 'gastrulazioa', 9],
  ],
  'w3/1/p14/s1': [
    ['endodermoaren eta ektodermoaren artean daudenak', 'gastrulazioa', 8],
    ['diskoaren alde kraneal/zefaliko eta lateraletara desplazatzen dira', 'mesodermoa-hedatzen', 2],
    ['enbrioi kanpoko mesodermoarekin kontaktatuz', 'mesodermoa-hedatzen', 3],
  ],
  'w3/1/p16/s1': [
    ['diskoaren alde zefalikoan mintz bukofaringeoa/oro-faringeoa', 'mesodermoa-hedatzen', 4],
    ['diskoaren alde kaudalean kloaka mintza', 'mesodermoa-hedatzen', 5],
  ],
  'w3/2/p3/s1': [
    ['ildo primitibotik inbaginatzen dira', 'gastrulazioa', 6],
    ['hobitxo/nodo primitibotik', 'notokorda', 1],
  ],
  'w3/2/p3/s2': [
    ['Hobitxo primitibotik inbaginatzen diren', 'notokorda', 1],
    ['alde kranealera abiatzen dira erdiko marra jarraituz', 'mesodermoa-hedatzen', 7],
  ],
  'w3/2/p5/s3': [
    ['diskoaren alde kranealera abiatzen dira', 'notokorda', 2],
    ['lamina prekordaleraino', 'notokorda', 3],
  ],
  'w3/2/p8/s2': [
    ['endodermoko zelula geruzatik askatuko dira', 'notokorda', 6, 0.665],
    ['endodermoko zelulen artean tartekatuta daude', 'notokorda', 5],
    ['notokorda egitura osatuz', 'notokorda', 7],
  ],
  'w3/2/p10/s2': [
    ['Hodi hau hobitxprimitiboan hasten da', 'notokorda', 4],
    ['notokorda guztiz osatuta dagoenean itxi egiten delako', 'notokorda', 7],
  ],
  'w3/4/p5/s2': [
    ['korion plakaren enbrioi kanpoko mesodermoa', 'biloxkak', 3],
    ['horren inguruan zitotrofoblastoa', 'biloxkak', 4],
  ],
  'w3/4/p6/s3': [
    ['enbrioi kanpoko mesodermotik sortu diren odol-hodiak', 'biloxkak', 5],
    ['horien inguruan zitotrofoblastoa', 'biloxkak', 6],
  ],
  'w3/4/p8/s4': [
    ['finkapen pedikuluan garatzen diren zilbor hodiekin', 'zirkulazioa', 2],
    ['enbrioi barruan garatzen diren odol hodiekin', 'zirkulazioa', 4],
  ],
  'w3/4/p9/s5': [
    ['gasak, elikagaiak', 'zirkulazioa', 6],
    ['metabolito', 'zirkulazioa', 7],
  ],
  'w3/4/p10/s1': [
    ['sinzitiotrofoblastoa zeharkatzen dute', 'zorro-zitotrofoblastikoa', 2],
    ['kanpokaldetik zorro bat osatuz', 'zorro-zitotrofoblastikoa', 3],
  ],
  'w4/2/p3/s3': [
    ['Plaka neural hau tolestu egiten da', 'neurulazioa', 2],
    ['bere alboko aldeak (tolesdura neuralak) haien artean hurbiltzen dira', 'neurulazioa', 3],
    ['gero fusionatuko dira', 'neurulazioa', 4],
    ['askatu egiten dira gainerako zelula ektodermikoetatik', 'neurulazioa', 6],
  ],
  'w4/2/p3/s4': [
    ['Tolestura neural hauek fusionatzean', 'neurulazioa', 4],
    ['tubo/hodi neural izenarekin', 'neurulazioa', 6],
  ],
  'w4/2/p4/s1': [
    ['alde zefalikoan zabalkuntz desberdinak agertzen dira', 'burmuin-bexikulak', 1],
    ['prosentzefaloa edo aurreko entzefaloa', 'burmuin-bexikulak', 2],
    ['mesentzefaloa edo erdiko entzefaloa', 'burmuin-bexikulak', 3],
    ['erronbentzefaloa edo atzeko entzefaloa', 'burmuin-bexikulak', 4],
    ['atal hauek jarraiak dira ornomuinarekiko', 'burmuin-bexikulak', 5],
  ],
  'w4/2/p5/s3': [
    ['Komunikazio hauek behin behinekoak dira', 'neurulazioa', 8, 0.92],
    ['aurrekoa garapenaren 25. egunerako ixten da', 'neurulazioa', 8, 0.95],
    ['atzekoa 28. egunerako', 'neurulazioa', 8],
  ],
  'w4/2/p7/s1': [
    ['Hodi neurala sortzen eta garatzen den bitartean', 'neurulazioa', 4],
    ['plaka neuralaren alboko ertzeetan dauden zelula ektodermikoek', 'neurulazioa', 5],
  ],
  'w4/2/p7/s2': [
    ['Gandor neuraleko zelula hauek', 'neurulazioa', 5],
    ['hodi neuraletik askatzen dira', 'gandor-neurala', 1],
    ['migrazio desberdinak egiten dituzte', 'neurulazioa', 7],
  ],
  'w4/2/p8/s2': [
    ['zelula batzuk atzekaldera abiatzen dira', 'gandor-neurala', 2],
    ['zelula ektodermikoetan sartzen dira', 'gandor-neurala', 7],
  ],
  'w4/3/p6/s1': [
    ['barrunbe txiki batzuk agertzen hasten dira', 'mesodermoa-banatzen', 4],
    ['tamaina handiagoko barrunbe bat eratzen da', 'mesodermoa-banatzen', 5],
  ],
  'w4/3/p6/s2': [
    ['enbrioi barruko alboko mesodermoan', 'mesodermoa-banatzen', 3],
    ['2 orri bereizten dira', 'mesodermoa-banatzen', 5],
    ['somatopleurarekin jarraia dena', 'mesodermoa-banatzen', 6],
    ['bitelo zakuan kokatzen den enbrioi kanpoko mesodermoan kokatzen den errai orriarekin', 'mesodermoa-banatzen', 7],
  ],
  'w4/3.1/p4/s2': [
    ['Lehenengo somita bikotea (okzipitala)', 'somitak', 2],
    ['egunero 3 somita bikote berri sortzen dira', 'somitak', 3],
  ],
  'w4/3.1/p16/s4': [
    ['Egitura hauen inguruan', 'somitaren-bereizketa', 3],
    ['bizkarreko ornoak eta sahiets hezurrak eratuko dituzte', 'somitaren-bereizketa', 7],
  ],
  'w4/3.3/p10/s3': [
    ['Diskoa guztiz tolestu arte', 'tolespenak', 4],
    ['enbrioi barruko zeloma jarraia izango da enbrioi kanpoko zelomarekin', 'bitarteko-eta-alboko-mesodermoa', 6],
  ],
  'w4/3.3/p10/s4': [
    ['alboko ertzek bat egitean', 'tolespenak', 7],
    ['enbrioi barneko zeloma isolatuta gelditzen da', 'bitarteko-eta-alboko-mesodermoa', 6],
  ],
  'w4/4/p3/s1': [
    ['zeharkakoa —somiten hazkuntzagatik—', 'tolespenak', 4],
    ['zefalokaudala —erdiko nerbio sistemak egiten duen luzetarako hazkuntzagatik—', 'tolespenak', 2],
    ['endodermoa eta bitelo zakua poliki-poliki barneratzen hasten dira', 'endodermoa', 1],
    ['alde zefalikoa eta kaudala elkarriko hurbiltzen hasten direlako', 'tolespenak', 3],
  ],
  'w4/4/p4/s2': [
    ['mintz orofaringeotik hasi', 'tolespenak', 2],
    ['kloaka mintzean bukatzen da', 'tolespenak', 3],
  ],
  'w4/4/p4/s3': [
    ['aurreko hestea (alde zefalikoan eta mintz orofaringeoan hasitakoa)', 'endodermoa', 3],
    ['bitarteko/erdiko hestea', 'endodermoa', 7],
    ['atzeko hestea (kloaka mintzean bukatutakoa)', 'endodermoa', 8],
  ],
  'w4/4/p5/s1': [
    ['Bi tolespenak gauzatu ondoren', 'tolespenak', 5],
    ['bitelo zakuaren atal batekin kontaktuan mantentzen da', 'endodermoa', 7],
  ],
  'w4/4/p6/s2': [
    ['diskoaren tolespenekin batera', 'tolespenak', 6],
    ['alantoidearen atal proximala inbaginazioz enbrioi gorputzera ere sartzen da', 'endodermoa', 8],
  ],
};
