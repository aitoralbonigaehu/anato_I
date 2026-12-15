import type { Part } from './passage-focus';

export const headPaths: Record<string, readonly Part[]> = {
  'w17/1.1/p3/s3': [
    ['Aurreko fontanela', 'josturak-fontanelak', 5],
    ['atzeko fontanela', 'josturak-fontanelak', 4],
  ],
  'w17/2.2.1/p3/s1': [
    ['Meckel kartilagoa', 'lehen-arkua-kartilagoak', 1],
    ['garapenean endekatu egingo dena', 'lehen-arkua-kartilagoak', 3],
  ],
  'w17/2.2.1/p3/s2': [
    ['kartilagoaren goiko muturretik mailua eta ingudea', 'lehen-arkua-kartilagoak', 6],
    ['kartilagoaren gainerako zatia desagertzen den', 'lehen-arkua-kartilagoak', 3],
    ['inguruko mesenkima hezurtzen baita', 'lehen-arkua-kartilagoak', 2, 0.213],
  ],
  'w17/2.2.2/p3/s2': [
    ['Lehenengo arku faringeoan barail nerbioak inerbatzen du', 'trigeminoa', 1],
    ['nerbio trigeminoaren (V) hirugarren adarra → V3', 'trigeminoa', 5],
  ],
  'w17/2.2.2/p7/s2': [
    ['nerbio mistoa', 'trigeminoa', 4],
    ['V1 eta V2-k motorra ez', 'trigeminoa', 5],
  ],
  'w17/2.2.3/p5/s1': [
    ['aurreko sabela (lepotik barailaren behekalderaino) 1. arkuaren eratorria da', 'lehen-arkua-muskuluak', 4],
    ['atzeko sabelak beste jatorri bat du', 'lehen-arkua-muskuluak', 5],
    ['bigarren arkuko nerbioak inerbatuko du', 'bigarren-arkua', 6],
  ],
  'w17/2.3.1/p3/s1': [
    ['Hasieran, kartilago bat dauka', 'bigarren-arkua', 1],
    ['hau endekatuko da', 'bigarren-arkua', 2, 0.23],
    ['muturretan bakarrik eratuko dira hezurrak', 'bigarren-arkua', 2],
  ],
  'w17/2.3.2/p3/s6': [
    ['Muskulu digastrikoaren atzeko sabela', 'lehen-arkua-muskuluak', 5],
    ['2. arkuko nerbioak', 'bigarren-arkua', 6],
  ],
  'w17/2.3.3/p3/s3': [
    ['Platisma muskulua ere eratuko da 2. arkutik', 'bigarren-arkua-muskuluak', 5],
    ['muskulo mimikoen barnean sar genezake', 'bigarren-arkua-muskuluak', 1],
  ],
  'w17/2.4.1/p3/s2': [
    ['hezur hioidearen gorputzaren beheko erdia', 'hirugarren-arkua', 1],
    ['lehenengo erdia 2.arkutik', 'bigarren-arkua', 4],
    ['hioidearen adar nagusiak', 'hirugarren-arkua', 1, 0.111],
  ],
  'w17/2.5/p3/s1': [
    ['hasieran agertu', 'bosgarren-arkua', 1],
    ['desagertu edo endekatu', 'bosgarren-arkua', 2],
  ],
  'w17/2.6.1/p5/s2': [
    ['laringe nerbio atzekaria', 'bagoa', 4],
    ['laringe barneko muskuluak inerbatzeko', 'laugarren-seigarren-muskuluak', 3],
  ],
  'w17/2.6.1/p6/s1': [
    ['nerbio parasinpatiko nagusiena', 'bagoa', 5],
    ['burmuinetik ateratzen da', 'bagoa', 2],
  ],
  'w17/2.6.1/p6/s6': [
    ['Goiko nerbio laringeoa', 'bagoa', 3],
    ['laringe nerbio atzerakaria', 'bagoa', 4],
    ['biak nerbio bagoaren adarrak', 'laugarren-seigarren-muskuluak', 4],
  ],
  'w17/2.6.2/p3/s3': [
    ['aritenoide kartilagoa', 'laringeko-kartilagoak', 3],
    ['kornikulatuak eta kuneiformeak', 'laringeko-kartilagoak', 4],
  ],
  'w17/2.6.2/p3/s4': [
    ['goiko aldea 4. arkuko eratorria', 'laringeko-kartilagoak', 5],
    ['beheko atala eta beste kartilagoak', 'laringeko-kartilagoak', 6],
  ],
  'w17/2.6.3/p4/s2': [
    ['faringearen tarteko eta beheko muskulu ertzatzaileak', 'laugarren-seigarren-muskuluak', 2],
    ['goikoak III.arkuik', 'hirugarren-arkua', 4],
  ],
  'w17/2.6.3/p6/s1': [
    ['Nerbio bagoz inerbatuta egongo dira', 'laugarren-seigarren-muskuluak', 4],
    ['goiko nerbio laringeotik', 'bagoa', 3],
    ['laringe nerbio atzekaritik', 'bagoa', 4],
  ],
  'w17/2/p4/s3': [
    ['5.a garatu', 'bosgarren-arkua', 1],
    ['jarraian endekatzen delako', 'bosgarren-arkua', 2],
  ],
  'w18/1.1.1/p3/s1': [
    ['Lehenengo poltsa sakondu egingo da', 'lehen-poltsa', 2],
    ['hasierako atala hodi forma hartuz', 'lehen-poltsa', 3],
  ],
  'w18/1.1.1/p6/s1': [
    ['hodiaren muturrean lehengo poltsa zabalduko da', 'lehen-poltsa', 4, 0.678],
    ['barrunbetik tinpano kutxa sortuko da', 'lehen-poltsa', 4],
    ['han tarteko belarriaren hiru hezurtxoak kokatuko dira', 'lehen-poltsa', 5],
  ],
  'w18/1.1.2/p3/s2': [
    ['5.astean', 'bigarren-poltsa', 2],
    ['3.-5. hilabetera', 'bigarren-poltsa', 3],
  ],
  'w18/1.1.3/p3/s1': [
    ['bi alde bereiz ditzakegu (bi kimu)', 'hirugarren-poltsa', 1],
    ['biak mugituko dira garapenean', 'hirugarren-poltsa', 4],
  ],
  'w18/1.1.3/p5/s3': [
    ['hirugarren poltsan eratzen den', 'hirugarren-poltsa', 3],
    ['bere behin betiko kokapena lortzeko jaitsi egin behar da', 'hirugarren-poltsa', 4, 0.829],
    ['beheruntz eta alde medialerantz bideratuz', 'hirugarren-poltsa', 4],
  ],
  'w18/1.1.4/p6/s2': [
    ['Guruin hauen nomenklatura ez da sorreraren arabera', 'guruinen-jaisketa', 1],
    ['haien behin betiko kokapen anatomikoaren arabera', 'guruinen-jaisketa', 3],
  ],
  'w18/1.1.4/p8/s2': [
    ['hirugarren poltsatik BEHEKO paratiroide guruinak', 'hirugarren-poltsa', 2],
    ['laugarren poltsatik GOIKO paratiroide guruinak', 'laugarren-poltsa', 1],
  ],
  'w18/1.2/p6/s2': [
    ['bi aldeetan eratzen da', 'guruinen-jaisketa', 1],
    ['alde medialera jaitsiz', 'guruinen-jaisketa', 2],
  ],
  'w18/1.2/p6/s3': [
    ['3.poltsan eratzen dena', 'guruinen-jaisketa', 1],
    ['harekin desplazatzen da', 'guruinen-jaisketa', 2, 0.455],
    ['goiko paratiroide guruina gutxi desplazatzen da', 'guruinen-jaisketa', 3],
  ],
  'w18/1/p3/s1': [
    ['Faringe hestearen alboetan arku faringeoak/arku brankialak', 'sarrera', 1],
    ['kanpotik ektodermoz estalita daude eta barrutik endodermoz', 'sarrera', 2],
  ],
  'w18/2.2/p18/s2': [
    ['mihia mugitzeaz arduratzen da', 'mihiaren-muskuluak', 5],
    ['gainerako nerbioak zuntz sentsitiboak dituzte', 'mihiaren-inerbazioa', 6],
  ],
  'w18/2.2/p18/s3': [
    ['sentsibilitate somatikoa (ukimena, tenperatura, mina, etab.)', 'mihiaren-inerbazioa', 2],
    ['dastamena', 'mihiaren-inerbazioa', 3],
  ],
  'w18/4.1/p17/s1': [
    ['maxilarretatik aterako dira', 'aho-sabai-gandorrak', 1],
    ['erdirantz/medialerantz bideratuko dira', 'aho-sabai-gandorrak', 2],
    ['bertan fusionatu behar direlako', 'aho-sabai-gandorrak', 3],
  ],
  'w18/4.1/p17/s5': [
    ['gandorrak horizontalizatu egiten dira', 'aho-sabai-gandorrak', 2],
    ['mihia behera egiten du', 'aho-sabai-gandorrak', 2, 0.29],
    ['erdikaldean jostura eman arte', 'aho-sabai-gandorrak', 3],
  ],
  'w18/4.1/p17/s6': [
    ['azkenean sudur trenkada izango dena', 'aho-sabai-gandorrak', 2],
    ['aho sabaiko gandorrekin lotzeko', 'sudur-trenkada-korneteak', 1],
  ],
  'w18/4.1/p17/s7': [
    ['aho sabai primarioa edo hasierako aho sabaia', 'aho-sabai-gandorrak', 4],
    ['gandorrak erdikaldean fusionatu', 'aho-sabai-gandorrak', 3],
  ],
  'w18/4.1/p23/s1': [
    ['Alde bateko erbi ezpaina', 'aho-sabai-akatsak', 2],
    ['aldebiko erbi-ezpaina', 'aho-sabai-akatsak', 3],
  ],
  'w18/4.2/p3/s2': [
    ['Hortzen eraketa 8. astean hasten da', 'hortz-lamina', 1],
    ['epitelioan (jatorri ektodermikoa, barnean mesenkimarekin) loditasun agertzen dira', 'hortz-lamina', 2],
  ],
  'w18/4.2/p4/s1': [
    ['epitelioko loditasunetik', 'hortz-lamina', 2],
    ['mesenkima barnera inbaginazio batzuk hezurrerantz sartzen dira', 'hortz-lamina', 3],
  ],
  'w18/4.2/p7/s1': [
    ['txanoa laminatik (kanpoko epiteliotik) askatu', 'txano-kanpai', 4],
    ['kanpai forma hartzen du', 'txano-kanpai', 3],
  ],
  'w18/4.2/p10/s2': [
    ['Hortzak hazi ahala murriztuta geldituko da', 'hortzaren-geruzak', 3],
    ['haginak luzatzen diren heinean estutuz doa', 'hortzaren-geruzak', 4],
  ],
  'w18/4.2/p12/s1': [
    ['ameloblastoak daude', 'hortzaren-geruzak', 1],
    ['hauek ESMALTEA (hortzaren kanpoan/koroan bakarrik) emango dute', 'hortzaren-geruzak', 2],
  ],
  'w18/4.2/p16/s1': [
    ['Hortz papilatik odontoblastoak eratuko dira', 'hortzaren-geruzak', 1],
    ['hemendik DENTINA eratuko (marradun geruza) da', 'hortzaren-geruzak', 2],
  ],
  'w18/4.2/p18/s2': [
    ['Hasieran hortz-pulpa zabala izango da', 'hortzaren-geruzak', 3, 0.29],
    ['estutuz eta luzatuz joango da', 'hortzaren-geruzak', 4],
  ],
  'w18/4.2/p22/s2': [
    ['Lehenengo ilaran behin-behineko hortzak daude', 'esne-behin-betiko', 1],
    ['bigarren ilaran behin betiko hortzak', 'esne-behin-betiko', 2],
    ['6. urtean ateratzen hasten dira', 'esne-behin-betiko', 3],
  ],
  'w18/4.2/p24/s3': [
    ['Behin betikoren bat ez bada eratu (agenesia)', 'esne-behin-betiko', 4, 0.703],
    ['behin-behinekoa ez da jauziko', 'esne-behin-betiko', 4],
  ],
  'w18/4/p3/s1': [
    ['Aurpegia 4.astearen bukaeran eratzen hasten da', 'aurpegia-hasiera', 1],
    ['garapena 12.astearen inguruan bukatzen du', 'aurpegi-fusioa', 5],
  ],
  'w18/4/p3/s2': [
    ['Hasieran egiturak nahiko lateralak dira', 'aurpegia-hasiera', 3],
    ['alde medialerantz eta aurrerantz mugituko dira', 'aurpegia-hasiera', 4],
  ],
};
