export const week3Questions = {
  '3/gastrulazioa/2': ['Non loditzen da epiblastoa?', 'Diskoaren alde kaudalean. Zelulak erdiko lerroan metatu eta lerro primitiboa eratzen dute.'],
  '3/gastrulazioa/3': ['Zein zati hondoratzen da?', 'Lerro primitiboaren erdialdea. Bi ertzen artean geratzen den sakonunea ildo primitiboa da.'],
  '3/gastrulazioa/4': ['Non agertzen da hobitxo primitiboa?', 'Nodo primitiboaren erdian. Nodoa lerro primitiboaren mutur kranealean dago.'],
  '3/gastrulazioa/6': ['Nondik sartzen dira zelulak epiblastoaren azpira?', 'Ildo primitiboaren hondotik. Epiblastotik askatu eta beherantz sartzen dira. Horixe da inbaginazioa.'],
  '3/gastrulazioa/9': ['Zein zelula geratzen dira mesodermoaren gainean?', 'Inbaginatu ez diren epiblastoko zelulak. Horiek osatzen dute ektodermoa.'],
} as const;

export const week3Actions = {
  '3/2-astearen-amaiera/1': [0.02, 0.11, 'Zein geruzatan sartzen dira zitotrofoblastoko zelulak?', 'Sinzitiotrofoblastoan. Biloxka primarioaren erdigunean zitotrofoblastoa geratzen da.'],
  '3/2-astearen-amaiera/4': [0.32, 0.4, 'Zer lotzen du finkapen pedikuluak?', 'Ernetze diskoa eta korion plaka. Enbrioi kanpoko mesodermoak zubi bat osatzen du korion barrunbean.'],

  '3/mesodermoa-hedatzen/2': [0.16, 0.4, 'Norantz zabaltzen dira ildotik irtendako zelulak?', 'Diskoaren alboetarantz eta mutur kranealerantz. Zeharkako ebakian ektodermoaren eta endodermoaren artean doaz.'],
  '3/mesodermoa-hedatzen/3': [0.42, 0.52, 'Zein bi ehun elkartzen dira diskoaren ertzean?', 'Enbrioi barruko mesodermoa eta enbrioi kanpokoa. Ertzean geruza jarraitu bakarra osatzen dute.'],
  '3/mesodermoa-hedatzen/7': [0.86, 0.948, 'Non pilatzen dira hobitxotik irtendako lehen zelulak?', 'Mintz bukofaringeoaren alde kaudalean. Erdiko lerroan elkartu eta plaka prekordala eratzen dute.'],

  // The leading cell crosses section B before it reaches the prechordal plate.
  '3/notokorda/2': [0.1, 0.299, 'Non agertzen dira zelulak B ebakian?', 'Erdian, ektodermoaren eta endodermoaren artean. Nodo primitibotik alde kranealerantz datoz.'],
  '3/notokorda/3': [0.3, 0.36, 'Noraino iristen da zutabearen aurrealdea?', 'Plaka prekordaleraino. Plaka horrek markatzen du notokordaren muga kraneala.'],
  '3/notokorda/4': [0.4, 0.45, 'Zein bi barrunbe lotzen ditu hobitxoan irekitzen den hodiak?', 'Amnios barrunbea eta bitelo zakua. Hodi neuroenterikoak aldi baterako lotzen ditu.'],
  '3/notokorda/5': [0.48, 0.57, 'Zein geruzatan txertatzen dira zelula prenotokordalak?', 'Endodermoan. B ebakian, notokorda-plaka eta endodermoa maila berean geratzen dira.'],
  '3/notokorda/6': [0.6, 0.719, 'Zer forma hartzen du plakak endodermotik askatzean?', 'Tolestu eta kordoi solido bihurtzen da. B ebakian notokorda biribila ikusten da endodermoaren gainean.'],
  '3/notokorda/7': [0.72, 0.79, 'Zer gertatzen da notokordaren azpiko hutsunearekin?', 'Endodermoaren bi ertzak elkartzean itxi egiten da. Notokorda geruza jarraitu horren gainean geratzen da.'],
  '3/notokorda/9': [0.88, 0.92, 'Non loditzen da ektodermoa B ebakian?', 'Notokordaren gainean, erdiko lerroan. Notokordaren seinaleek plaka neuralaren eraketa eragiten dute.'],

  '3/alantoidea-eta-hazkundea/4': [0.5, 0.58, 'Zein muturrerantz egiten du atzera nodoak?', 'Mutur kaudalerantz. Nodoa mutur horretara hurbildu ahala ildo primitiboa laburtzen da.'],
  '3/alantoidea-eta-hazkundea/5': [0.62, 0.68, 'Zein mutur zabaltzen da gehien?', 'Mutur kraneala. Alde hori gehiago hazten denez, disko biribilak udare itxura hartzen du.'],
  '3/alantoidea-eta-hazkundea/6': [0.72, 0.8, 'Nondik abiatzen da alantoidea eta nora hedatzen da?', 'Bitelo zakuaren atzeko paretatik sortu eta finkapen pedikuluaren mesodermoan sartzen da.'],
  '3/alantoidea-eta-hazkundea/7': [0.86, 0.94, 'Nola aldatzen da pedikulua korion barrunbea handitzean?', 'Mehetu egiten da, baina diskoa korion plakari lotuta mantentzen du.'],

  '3/biloxkak/2': [0.075, 0.25, 'Norantz luzatzen da biloxka primarioa?', 'Korion plakatik biloxka arteko espaziorantz, erdiguneko zitotrofoblastoko zelulak ugaldu ahala.'],
  '3/biloxkak/3': [0.305, 0.43, 'Zer sartzen da biloxkaren erdigunean?', 'Korion plakako enbrioi kanpoko mesodermoa. Haren inguruan zitotrofoblastoa geratzen da.'],
  '3/biloxkak/5': [0.565, 0.63, 'Non agertzen dira odol-uharteak?', 'Biloxkaren erdiguneko mesodermoan. Han sortzen diren angioblasto multzoak dira.'],
  '3/biloxkak/6': [0.675, 0.8, 'Zerk bereizten du orain biloxka tertziarioa sekundariotik?', 'Erdiguneko mesodermoan odol-hodiak eratu dira. Jarraitu haien ibilbideari korion plakaraino.'],

  '3/zorro-zitotrofoblastikoa/2': [0.095, 0.24, 'Nora iristen dira biloxken puntetako zelulak?', 'Dezidua basaleraino. Hara iristeko, zitotrofoblastoko zelulek sinzitiotrofoblastoa zeharkatzen dute.'],
  '3/zorro-zitotrofoblastikoa/3': [0.275, 0.42, 'Zer eratzen da biloxken puntetako zelulak elkartzean?', 'Zitotrofoblastoko zelulek kanpoko zorro jarraitua osatzen dute dezidua basalaren kontra.'],
  '3/zorro-zitotrofoblastikoa/5': [0.535, 0.6, 'Nora isurtzen da amaren odola zorroa zeharkatu ondoren?', 'Biloxka arteko espaziora. Arteria espirala biloxken kanpoaldean irekitzen da.'],
  '3/zorro-zitotrofoblastikoa/7': [0.745, 0.83, 'Zein biloxka geratzen dira zorroari lotuta?', 'Aingurazko biloxkak. Haien alboetatik sortzen diren adar askeak ez dira zorroraino iristen.'],
  '3/zorro-zitotrofoblastikoa/8': [0.875, 0.96, 'Zerk betetzen du enborren arteko espazioa?', 'Biloxka askeen adar gero eta txikiagoek. Amaren odolak inguratzen ditu eta trukerako azalera handitzen da.'],

  '3/zirkulazioa/1': [0, 0.11, 'Zein hodirekin elkartzen dira enbrioi barruko odol-hodiak?', 'Finkapen pedikuluko zilbor-hodiekin. Pedikuluak enbrioitik korion plakarako bidea ematen die.'],
  '3/zirkulazioa/2': [0.15, 0.28, 'Nora iristen dira zilbor-hodiak pedikulutik irtetean?', 'Korion plakara. Han enbrioi kanpoko odol-hodiekin elkartzen dira.'],
  '3/zirkulazioa/3': [0.32, 0.46, 'Zein kapilar lotzen zaizkie korion plakako hodiei?', 'Biloxka tertziarioen barruko kapilarrak. Horrela, enbrioiaren odol-hodien sarea biloxketaraino hedatzen da.'],
  '3/zirkulazioa/5': [0.65, 0.7, 'Zein hoditatik itzultzen da odola enbrioira?', 'Zilbor-zainetatik. Jarraitu hodi gorrietako geziei biloxketatik enbrioiraino.'],
  '3/zirkulazioa/6': [0.815, 0.86, 'Nora igarotzen dira oxigenoa eta elikagaiak?', 'Amaren odoletik fetuaren kapilarrera. Molekulek karena muga zeharkatzen dute, bi odolak nahastu gabe.'],
  '3/zirkulazioa/7': [0.9, 0.96, 'Zein noranzkotan zeharkatzen du CO₂-ak karena muga?', 'Fetuaren kapilarretik biloxka arteko espazioko amaren odolera, oxigenoaren kontrako noranzkoan.'],
} as const;
