import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { LabelScaleContext, SceneContext, type SceneContextValue } from '@/components/kit/context';
import { partsOf, structures, weeks } from '@/content/registry';
import { SceneView } from '@/components/kit/columns';
import { CONCEPT, mentionedIn } from '@/lib/sim/mentions';
import type { SceneComponent, StageDef } from '@/lib/sim/types';

/**
 * What a step talks about must be on screen when the step shows it: drawn, named, and inside the
 * frame. Checked on the server-rendered SVG of every stage, in the view the player shows each step
 * in, at the frame the guided tour holds on and at the step's finished frame. A second check covers
 * every view (also the ones a viewer picks by hand): no name ever points outside the picture.
 */

const ctx: SceneContextValue = {
  selected: null,
  hovered: null,
  focus: [],
  showLabels: true,
  quiz: false,
  quizFlash: null,
  nameOf: (id) => structures.get(id)?.name ?? id,
  partsOf,
  onSelect: () => {},
  onHover: () => {},
};

/**
 * Structures a step names while they change into something else (or are only named in the next
 * step), so by the tour and finished frames they are gone or not yet named. `week/stage/step/id` → why.
 */
const GONE: Record<string, string> = {
  '14/albeoloak/7/albeoloetako-likidoa': 'likidoa zirkulaziora igarotzen da urrats honetan, eta surfaktantea geratzen da',
  '23/tinpano-kutxa/3/meato-tapoia': 'zelulak apoptosi bidez hiltzen dira urrats honetan (hasieran izendatuta): hodia irekitzen da',
  '23/hodi-erdizirkularrak/3/itsatsitako-hormak': 'urrats honetan desagertzen dira (hasieran izendatuta): zulo bat geratzen da',
  '24/arteria-hialoidea/2/arteria-hialoidea': 'urrats honetan desagertzen da (hasieran izendatuta): kanala geratzen da',
  '24/ikusmen-kopa/6/ildo-koroidea': '7. astean ixten da urrats honetan (hasieran izendatuta)',
  '24/kristalinoa/1/kristalinoaren-plaka': 'barnerantz sartu eta hobitxo bihurtzen da urrats honetan (hasieran izendatuta)',
  '24/erretina/3/erretinaren-barrunbea': 'geruzak fusionatzean desagertzen da urrats honetan (hasieran izendatuta)',
  '24/ikusmen-nerbioa/4/arteria-hialoidea': 'desagertzen da urrats honetan; bere tokian erretinaren erdiko arteria',
  '19/metentzefaloa/6/ezpain-erronboideak': 'erdian fusionatu eta garuntxo bihurtzen dira urrats honetan (hasieran izendatuta)',
  '20/zubia-garuntxoa/6/ezpain-erronboideak': 'erdian fusionatu eta garuntxo bihurtzen dira urrats honetan (hasieran izendatuta)',
  '22/garuntxoa/2/ezpain-erronboideak': 'erdian fusionatu eta garuntxo bihurtzen dira urrats honetan (hasieran izendatuta)',
  '17/josturak-fontanelak/4/atzeko-fontanela': 'urrats honetan ixten da (hasieran izendatuta)',
  '17/josturak-fontanelak/5/aurreko-fontanela': 'urrats honetan ixten da (hasieran izendatuta)',
  '17/faringe-arkuak/3/bosgarren-arkua': 'agertu eta endekatzen da urrats honetan (bira-irudian izendatuta)',
  '17/lehen-arkua-kartilagoak/3/meckel-kartilagoa': 'endekatu eta desagertzen da urrats honetan (hasieran izendatuta)',
  '17/bigarren-arkua/2/reichert-kartilagoa': 'endekatu eta desagertzen da urrats honetan (hasieran izendatuta)',
  '18/tiroidea-jaisketa/3/hodi-tiroglosoa': 'itxi eta endekatzen da urrats honetan (hasieran izendatuta)',
  '18/txano-kanpai/4/hortz-lamina': 'txanoa askatzean lamina endekatzen da urrats honetan (hasieran izendatuta)',
  '18/esne-behin-betiko/5/esne-hortzak': 'urrats honetan ateratzen da (hasieran izendatuta)',
  '1/ibilbidea/2/folikulu-heldua': 'folikulua apurtzen da (obulazioa); gero gorputz luteoa',
  '1/ibilbidea/4/zigotoa': 'zigotoa 2 blastomero bihurtzen da urrats berean',
  '1/blastozistoa/2/mintz-peluzidoa': 'mintz peluzidoa galtzen du urrats honetan',
  '1/blastozistoa/3/blastozelea': 'barrunbe txikiak; blastozelea izena hurrengo urratsean',
  '1/habiratzea/2/endometrioa': 'hurbilketan haren osagaiak izendatzen dira (epitelioa, estroma, guruinak)',
  '2/eguna-9/5/garai-lakunarra': 'garaia da: bere txartelak izena darama',
  '2/eguna-11-12/6/enbrioi-kanpoko-mesodermoa': 'barrunbeak irekitzean bi orri bihurtzen da (hurrengo urratsa)',
  '4/neurulazioa/4/tolesdura-neuralak': 'fusionatu eta hodi neurala bihurtzen dira',
  '4/neurulazioa/8/neuroporo-kraneala': 'urrats honetan ixten da',
  '4/neurulazioa/8/neuroporo-kaudala': 'urrats honetan ixten da',
  '6/korion-hostotsua/6/dezidua-kapsularra': 'endekatzen da urrats honetan',
  '6/korion-hostotsua/6/umetoki-barrunbea': 'ixten da urrats honetan',
  '6/korion-hostotsua/7/korion-barrunbea': 'amniosak betetzen du urrats honetan',
  '10/bihotz-hodia/4/orri-epimiokardikoa': 'urrats honetan miokardio eta epikardio bihurtzen da',
  '10/bihotz-hodia/6/mesokardio-dortsala': 'urrats honetan desagertzen da: zeharkako sinua geratzen da',
  '10/zain-sinua/3/eskuineko-zilbor-zaina': 'urrats honetan desagertzen da (4. asterako): izena hasieran, gero ixten',
  '10/zain-sinua/3/ezkerreko-zain-bitelinoa': 'urrats honetan desagertzen da (4. asterako): izena hasieran, gero ixten',
  '12/eguna-27/5/bostgarren-aorta-arkua': 'agertu eta desagertu egiten da urrats honetan (bira-irudian agertuta)',
  '12/laugarren-arkua/6/bostgarren-aorta-arkua': 'agertu eta guztiz desagertzen da urrats honetan: ez du ezer sortzen',
  '12/beste-aldaketak/2/hodi-karotideoa': 'urrats honetan desagertzen da (bira-irudian izendatuta)',
  '15/giltzurrun-gaineko-guruinak/5/fetu-kortexa': 'behin-behineko kortexa lehen urtean desagertzen da urrats honetan (hasieran izendatuta)',
  '16/barrabila/6/hodi-paramesonefrikoa': 'testosteronak eta AMHk endekatzen dute urrats honetan (hasieran izendatuta)',
  '16/obarioa/2/hasierako-sexu-kordoiak': 'muinean endekatzen dira urrats honetan: obarioaren muina geratzen da',
  '16/obarioa/3/kortex-kordoiak': '4. hilabetean askatu eta sakabanatzen dira urrats honetan (zelulak geratzen dira)',
  '16/kanpo-genitalak-arrak/2/ildo-urogenitala': 'atzetik aurrera ixten da urrats honetan: barruan zakil uretra',
  '14/mesenterioa/6/mesenterio-dortsala': 'toraxeko zatia desagertzen da urrats honetan (bira-irudian izendatuta, desagertzen ari dela)',
  '10/eskuineko-aurikula/4/eskuineko-zain-balbula': 'goiko aldea desagertzen da urrats honetan; behekoa kaben eta sinu koronarioaren balbulak (izendatuta)',
};

/** Names a step's text says without showing them, on purpose: `week/stage/step/id` → why. */
const MENTION_ONLY: Record<string, string> = {
  '23/hezurtxoak/1/gandor-neuraleko-zelulak': 'metaketak bera dira gandor neuraleko zelulak: "Hezurtxoen metaketak" izenaren azpitituluan esanda',
  '23/tinpano-kutxa/3/tinpano-mintza': '"barnetik, tinpano mintzean amaitzen da": mintza hurrengo urratsean eratzen eta izendatzen da',
  '23/kanpoko-belarria/1/belarriaren-pabiloia': 'jatorria aipatzen da: pabiloia 3. urratsean eratzen eta izendatzen da',
  '23/gongoil-estatoakustikoa/1/nerbio-estatoakustikoa': '"VIII. bikote kranealaren gongoila": nerbioa 4. urratsean eratzen eta izendatzen da',
  '24/arteria-hialoidea/3/arteria-hialoidea': 'jada desagertuta: bere zati hurbila erretinaren erdiko arteria bihurtzen da',
  '19/garuneko-meningeak/2/ornomuina': 'garuna eta ornomuina alderatzen dira: ornomuineko meningeak 6. etapan ikusi dira',
  '19/garuneko-meningeak/4/ornomuina': '"bai garunean bai ornomuinean": ornomuina 6. etapan ikusi da',
  '21/garuneko-meningeak/2/ornomuina': 'garuna eta ornomuina alderatzen dira: ornomuineko meningeak aurreko etapan ikusi dira',
  '21/garuneko-meningeak/4/ornomuina': '"bai garunean bai ornomuinean": ornomuina aurreko etapan ikusi da',
  '20/garun-ornomuin/2/gai-grisa': 'garunaren kanpoko geruza "Burmuinean: gai grisa kanpoan" izenez (garun hemisferioetan); gai grisaren zatia ornomuinekoa da',
  '22/garun-ornomuin/2/gai-grisa': 'garunaren kanpoko geruza "Burmuinean: gai grisa kanpoan" izenez (garun hemisferioetan); gai grisaren zatia ornomuinekoa da',
  '20/erraboila/1/ornomuina': 'lotura azaltzeko: ornomuina hurrengo urratsean izendatuta',
  '22/erraboila/1/ornomuina': 'lotura azaltzeko: ornomuina hurrengo urratsean izendatuta',
  '20/dientzefaloa/1/prosentzefaloa': 'jatorria aipatzen da: xixkua 19. gaian (burmuina); hemen bere eratorriak',
  '22/dientzefaloa/1/prosentzefaloa': 'jatorria aipatzen da: xixkua 19. gaian (burmuina); hemen bere eratorriak',
  '20/hipofisia/4/estomodeoa': 'jatorria aipatzen da: estomodeoa 2. urratsean izendatuta',
  '22/hipofisia/4/estomodeoa': 'jatorria aipatzen da: estomodeoa 2. urratsean izendatuta',
  '22/zubia/1/erraboila': '"erraboiletik gorantz": erraboila aurreko etapan, zeharkako mozketa honen azpian',
  '22/zubia/4/garuntxoa': '"sabaian zerebeloa eratuko da": hurrengo etapan eratzen da',
  '19/borondatezko-mugimenduak/5/kortex-motorra': 'kortex motorra aurreko urratsean izendatu da; hemen bere axoiaren bidea jarraitzen da ornomuinean behera, kortexa irudiaz kanpo dagoela',
  '19/aktu-erreflexua/4/motoneurona': 'interneuronek neurona motorrak aktibatzen dituztela esaten da: neurona motorra eta haren axoia hurrengo urratsean pizten dira',
  '19/bentrikuluak/6/erronbentzefaloa': 'xixkuaren izena (erronbentzefaloa) bentrikuluaren jatorria esateko: helduaren garunean bere eratorriak daude (zubia, garuntxoa, erraboila), ez xixkua',
  '19/bikote-kranealak/2/erraboila': '"usaimen erraboila" esaten da, ez mielentzefaloaren erraboila: usaimen nerbioaren puntan izendatuta dago',
  '19/bikote-kranealak/3/erraboila': '"usaimen erraboila" (aurreko urratsekoa) aipatzen da, ez mielentzefaloaren erraboila',
  '17/lehen-arkua-kartilagoak/1/baraila': '"barail luzapena" aipatzen da: baraila 2. urratsean eratzen da',
  '17/lehen-arkua-kartilagoak/7/baraila': '"barail prozesutik": luzapena da (beste liburuen bertsioa), ez hezurra; hemen hezurtxoak dira gaia',
  '17/lehen-arkua-kartilagoak/6/meckel-kartilagoa': 'jada endekatuta (3. urratsa): haren goiko muturra dira mailua eta ingudea, marraztuta',
  '17/bigarren-arkua-muskuluak/1/muskulu-mimikoak': 'taldearen izena: lehenik haien nerbioa (VII); muskuluak hurrengo urratsean eratzen dira',
  '17/hirugarren-arkua/2/muskulu-estilofaringeoa': 'nerbioak inerbatuko duena: hurrengo urratsean eratzen da',
  '17/laugarren-seigarren-muskuluak/3/faringea': '"faringea kendu": ikuspegi honetan kenduta dago',
  '18/aho-sabai-gandorrak/3/hasierako-aho-sabaia': 'ebaki koronalaren aurrean geratzen da: hurrengo urratsean behetik izendatuta',
  '18/beste-arraildurak/4/sinu-zerbikala': 'urrats honetan desagertzen da (aurreko urratsean izendatuta)',
  '18/guruinen-jaisketa/2/hirugarren-poltsa': 'jatorria aipatzen da: guruina jada jaisten ari da',
  '18/guruinen-jaisketa/3/laugarren-poltsa': 'jatorria aipatzen da: guruina jada bere tokian',
  '18/tiroidea-sorrera/1/tiroide-guruina': '"eratzen hasten da": hurrengo urratsetan marraztuta',
  '18/tiroidea-sorrera/3/tiroide-guruina': '"tiro-": izenaren azalpena; guruina hurrengo eszenan marraztuta',
  '18/hortz-lamina/3/baraila': 'ebaki bakarra: baraila eta maxilarra 1. urratsean izendatuta',
  '11/enbor-arteriosoa/1/trenkada-aortikopulmonarra': 'sarrera: trenkada hurrengo urratsean hazten da',
  '11/septum-primum/1/aurikula-arteko-trenkada': 'sarrera: "sortuko da"; 2. urratsetik septum primumarekin izendatuta',
  '11/enbor-arteriosoa/1/birika-arteria': 'sarrera: enborra banatzean sortuko da (3. urratsetik)',
  '11/arteria-konoa/1/infundibuluak': 'sarrera: konoaren izenaren azpian "hemendik: bi infundibuluak"; 4. urratsetik izendatuta',
  '10/bihotz-hodia/7/errai-orria': 'jatorria aipatzen da: errai orria zeharkako mozketan (4. urratsa); 3D ereduan hodiak, aortak eta notokorda',
  '10/bihotz-hodia/7/endokardioa': 'endokardio hodiak 3D ereduan "bihotz hodiak" izenez marraztuta eta izendatuta',
  '10/eskualde-kardiogenikoa/2/errai-orria': 'diskoa goitik: errai orria zeharkako mozketan ikusten da',
  '10/eskualde-kardiogenikoa/3/errai-orria': 'diskoa goitik: errai orria zeharkako mozketan ikusten da',
  '10/eskualde-kardiogenikoa/3/ferra-formako-plexua': '"ferra formako egitura": irlatxoak; plexua 5. urratsean',
  '12/gorputz-adarrak/1/arteria-femorala': 'sarrera: hankako ardatz arteria 6.–7. urratsetan; femorala han ikusten da',
  '1/blastozistoa/2/blastozistoa': 'eraketa hasten da: oraindik morula da',
  '1/ernalkuntza/1/obulua': '"ez da obulua": ezeztapena',
  '1/ernalkuntza/6/obozito-sekundarioa': 'urrats honetan obulu bihurtzen da',
  '1/habiratzea/5/blastozistoa': 'ezohiko kokalekuak markatzen dira, ez blastozistoa bera',
  '2/eguna-13/5/hasierako-bitelo-zakua': 'txikitu eta bitelo zaku sekundarioak ordezkatzen du urrats honetan',
  '3/biloxkak/3/biloxka-primarioa': 'urrats honetan biloxka sekundario bihurtzen da',
  '3/gastrulazioa/10/hipoblastoa': '"alboetara baztertu da": diskotik kanpo, bitelo zakuaren paretan',
  '3/notokorda/4/notokorda': '"notokorda osatzean": geroago',
  '3/notokorda/7/hodi-neuroenterikoa': 'urrats honetan ixten da',
  '16/hozi-zelulak/1/hasierako-hozi-zelulak': 'sarrera: hurrengo urratsean bereizten dira',
  '16/hodi-genitalak-arrak/3/epididimoa': 'paradidimoaren kokapena: epididimoa hurrengo urratsean eratzen da',
  '16/baginaren-jatorria/1/bagina': 'sarrera: 3. urratsean eratzen da (plaka baginala)',
  '16/jaisketa-arrak/1/iztai-hodia': 'kokapena: iztai hodia 5. urratsean eratzen da',
  '16/jaisketa-arrak/5/gubernakulua': 'urrats honetan desagertzen da',
  '16/jaisketa-emeak/2/gubernakulua': 'urrats honetan endekatu eta bi lotailu bihurtzen da',
  '16/hodi-genitalak-emeak/5/hodi-mesonefrikoa': 'aurreko urratsean endekatu da: haren aztarnak (epooforoa, paraooforoa) izendatzen dira',
  '16/kanpo-genitalak/4/mintz-urogenitala': 'urrats honetan apurtzen da: ildo urogenitala',
  '15/metanefrosa/1/metanefrosa': 'sarrera: ureter kimua eta blastema hurrengo bi urratsetan eratzen dira (metanefrosa bera)',
  '15/sinu-urogenitala/2/kloaka': 'urrats honetan trenkadatzen da: hasieran marraztuta, bukaeran bi atal',
  '15/sinu-urogenitala/2/gernu-maskuria': 'sinutik sortuko dena: 3. urratsean bereizten da',
  '4/bitarteko-eta-alboko-mesodermoa/1/bitarteko-mesodermoa': 'bitarteko mesodermoa bere zatien izenez marraztuta: nefrotomak',
  '4/bitarteko-eta-alboko-mesodermoa/2/bitarteko-mesodermoa': 'bitarteko mesodermoa bere zatien izenez marraztuta: kordoi nefrogenoa',
  '4/bitarteko-eta-alboko-mesodermoa/4/kordoi-nefrogenoa': 'jatorria aipatzen da; irudian haren eratorriak (giltzurruna, gonadak)',
  '4/burmuin-bexikulak/6/hodi-neurala': 'hodi neuralaren alde kaudala ornomuina bezala marraztuta eta izendatuta',
  '4/gandor-neurala/2/azazkalak': 'etorkizuneko eratorria (eratorrien ikuspegian)',
  '4/gandor-neurala/2/ile-folikuluak': 'etorkizuneko eratorria (eratorrien ikuspegian)',
  '4/gandor-neurala/7/azaleko-ektodermoa': 'epidermisaren jatorria aipatzen da, mapa honetan ez',
  '4/somitaren-bereizketa/3/ornoak': '"hor eratuko dira": geroago',
  '4/somitaren-bereizketa/4/dermatoma': '"oraindik bereizi gabe": ezeztapena',
  '4/somitaren-bereizketa/4/miotoma': '"oraindik bereizi gabe": ezeztapena',
  '4/endodermoa/3/arnas-hastapena': 'maila gisa aipatuta; arnas hastapena 5. urratsean sortzen da',
  '4/tolespenak/7/endodermoa': 'urrats honetan hodi bihurtzen da: erdiko hestea (izenak gurutzatzen dira)',
  '5/enbrioia-28-32/7/kristalinoaren-plaka': 'urrats honetan inbaginatu eta hobitxo bihurtzen da',
  '5/enbrioia-42-56/3/belarriaren-pabiloia': '"garatuko da": geroago',
  '5/gorputz-adarrak/4/behatzak': 'hatzekin alderatzeko aipatuta (geroago)',
  '5/hirugarren-hilabetea/4/izterra': 'izterrezurra (hezurra) aipatzen da hezurtzapen-zentro gisa',
  '6/biloxka-askeak/4/zitotrofoblastoa': '"desagertzen dira": urrats honetan',
  '6/karena-aterminoa/1/karena': 'karena hemen karena aterminoa da (urratsaren fokua, izendatuta)',
  '6/karena-muga/1/zitotrofoblastoa': 'zitotrofoblasto zorroa aipatzen da (kanpoko zorroa, izendatuta)',
  '6/zilbor-hestea/1/hasierako-zilbor-hestea': 'eraztuna aipatzen da: zilbor-hestea geroago',
  '6/zilbor-hestea/7/korion-barrunbea': '"desagertzen da": urrats honetan',
  '6/zilbor-hestea/8/alantoidea': '"ixten dira": urrats honetan',
  '6/zilbor-hestea/8/heste-lakioak': 'abdomenera itzultzen dira: zilbor-hestetik kanpo',
  '6/zilbor-hestea/8/hodi-onfalomesenterikoa': '"desagertzen dira": urrats honetan',
  '7/pleura-perikardioa/2/perikardio-barrunbea': '"hortik sortzen dira": geroago (7. urratsean marraztuta)',
  '7/pleura-perikardioa/2/pleura-barrunbea': '"hortik sortzen dira": geroago (7. urratsean marraztuta)',
  '7/pleura-perikardioa/2/birikak': '"birikentzat": geroago; orain hasierako perikardio barrunbea bakarrik',
  '7/pleura-perikardioa/3/pleura-barrunbea': '"hasten dira": birika hastapenek bultzatutako hasierako perikardio barrunbearen atze-aldeak',
  '7/pleura-perikardioa/7/errai-orria': 'errai orria hemen errai pleura bezala marraztuta eta izendatuta',
  '7/pleura-perikardioa/8/mintz-pleuroperikardikoak': 'urrats honetan perikardio fibroso bihurtzen dira (izena aldatzen da)',
  '7/pleura-perikardioa/8/errai-orria': 'errai orria hemen errai perikardioa bezala marraztuta eta izendatuta',
  '7/pleura-perikardioa/9/errai-orria': 'errai orria hemen errai pleura bezala marraztuta eta izendatuta',
  '7/diafragma-eraketa/6/peritoneo-barrunbea': 'mozketa-planoaren azpian: mintzek komunikazioa ixten dute',
  '8/jatorriak/4/esklerotoma': 'esklerotoma zelulak mesenkima bihurtzen dira: urratsean izena aldatzen da (mesenkima izendatuta)',
  '8/errai-kraneoa/11/gandor-neurala': 'jatorria kolorez: turkesa = gandor neurala (kolore-giltzan izendatuta)',
  '8/bizkarrezurra/5/esklerotoma': '"esklerotoma segmentu": segmentuak izendatuta (esklerotoma-segmentuak)',
  '8/bizkarrezurra/7/esklerotoma': '"esklerotoma segmentu baten" erdiak: segmentuak aurreko urratsetan izendatuta',
  '8/saihetsak/5/paretako-orria': 'esternoiaren jatorria aipatzen da; aurreko ikuspegian esternoi barrak marrazten dira (paretako orria 3. urratsean)',
  '8/saihetsak/2/saihets-hezurra': 'urrats honetan zelulak bidean; hezurra hurrengo urratsean sortzen da (1. eta 3. urratsetan marraztuta)',
  '8/ornoa/9/esklerotoma': 'orno gorputzen jatorria gogorarazten du (esklerotoma "Goitik" ikuspegian eta "Bizkarrezurra" urratsean marraztuta)',
};

/** Ids drawn only inside a figure part (no part of their own), named by a label on the spot. */
const LABEL_ONLY = new Set(['agenesia', 'blastozistoa', 'bi-orriko-diskoa', 'gantz-metaketa', 'eskumuturra', 'karena']);

interface Seen {
  parts: Map<string, number>;
  labels: Map<string, number>;
  dots: { id: string; x: number; y: number; o: number }[];
}

/** HTML elements that never get a closing tag (inside foreignObject). */
const VOID = new Set(['br', 'hr', 'img', 'input', 'meta', 'link', 'wbr', 'source', 'col', 'area', 'embed', 'track']);

function render(Scene: unknown, t: number, mentioned: readonly string[] = []): Seen {
  const html = renderToStaticMarkup(
    createElement(
      SceneContext.Provider,
      { value: { ...ctx, mentioned } },
      createElement(LabelScaleContext.Provider, { value: { k: 1, left: false, right: false } }, createElement(SceneView, { Scene: Scene as SceneComponent, t, reduced: true })),
    ),
  );
  const parts = new Map<string, number>();
  const labels = new Map<string, number>();
  const dots: Seen['dots'] = [];
  // Walk the markup keeping the opacity every element really gets (its own × all its ancestors'), so a
  // structure faded by a wrapping group counts as faded too.
  const stack: { tag: string; o: number; label?: string }[] = [];
  for (const m of html.matchAll(/<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>/g)) {
    const [, close, tag, attrs, self] = m;
    if (close) {
      while (stack.length && stack.pop()!.tag !== tag);
      continue;
    }
    const parent = stack[stack.length - 1];
    const own = /\sopacity="([^"]+)"/.exec(attrs);
    const o = (parent?.o ?? 1) * (own ? Number(own[1]) : 1);
    const part = /data-part="([^"]+)"/.exec(attrs)?.[1];
    const label = /data-label="([^"]+)"/.exec(attrs)?.[1] ?? parent?.label;
    if (part) parts.set(part, Math.max(parts.get(part) ?? 0, o));
    // A drawing also stands for the groups it belongs to in the scene (e.g. intraperitoneal organs).
    for (const g of /data-groups="([^"]+)"/.exec(attrs)?.[1]?.split(' ') ?? []) parts.set(g, Math.max(parts.get(g) ?? 0, o));
    if (/data-label="/.test(attrs)) labels.set(label!, Math.max(labels.get(label!) ?? 0, o));
    const dot = /class="label-dot" cx="([^"]+)" cy="([^"]+)"/.exec(attrs);
    if (dot && label) dots.push({ id: label, x: Number(dot[1]), y: Number(dot[2]), o });
    if (!self && !VOID.has(tag)) stack.push({ tag, o, label });
  }
  return { parts, labels, dots };
}

/** The picture the viewer sees: the 1000×640 frame, less the tool column at the top right. */
const outside = (x: number, y: number) => x < 6 || x > 994 || y < 6 || y > 634 || (x > 932 && y < 222);

/** How visibly a structure is drawn: as itself or, for a whole (sutures, lateral mesoderm), as its members. */
const shown = (seen: Seen, id: string) => Math.max(seen.parts.get(id) ?? 0, ...partsOf(id).map((m) => seen.parts.get(m) ?? 0));

const viewOf = (stage: StageDef, k: number) => {
  const want = [...stage.beats.slice(0, k + 1)].reverse().find((b) => b.view && stage.views.some((v) => v.id === b.view))?.view;
  return stage.views.find((v) => v.id === want) ?? stage.views[0];
};

it('14. gaia · likidoa irten aurretik ikusten eta izendatzen da, gero surfaktantea geratzen da', () => {
  const stage = weeks.find(w => w.week === 14)!.stages.find(s => s.id === 'albeoloak')!;
  const view = viewOf(stage, 6);
  const full = render(view.scene, 0.92);
  const drained = render(view.scene, 0.97);
  expect(shown(full, 'albeoloetako-likidoa')).toBeGreaterThan(0.3);
  expect(full.labels.get('albeoloetako-likidoa') ?? 0).toBeGreaterThan(0.3);
  expect(shown(drained, 'albeoloetako-likidoa')).toBe(0);
  expect(drained.labels.has('albeoloetako-likidoa')).toBe(false);
  expect(drained.labels.get('surfaktantea') ?? 0).toBeGreaterThan(0.3);
});

for (const w of weeks)
  describe(`${w.week}. gaia`, () => {
    for (const stage of w.stages)
      it(`${stage.id}: urrats bakoitzak aipatzen duena ikusten da`, { timeout: 20000 }, () => {
        const problems: string[] = [];
        stage.beats.forEach((b, k) => {
          const end = k + 1 < stage.beats.length ? stage.beats[k + 1].at : 1;
          const view = viewOf(stage, k);
          const ids = [...new Set([...(b.focus ?? []), ...(b.tour ?? [])])];
          const frames = [
            { name: 'bira', t: b.tourAt ?? b.at + (end - b.at) * 0.75 },
            { name: 'amaiera', t: Math.max(b.at, end - 0.035) },
          ];
          for (const f of frames) {
            const seen = render(view.scene, f.t, mentionedIn(b.text, stage.structures, (id) => structures.get(id)));
            for (const id of ids) {
              const where = `${k + 1}. urratsa [${view.id}] ${f.name} t=${f.t.toFixed(3)}: ${id}`;
              for (const d of seen.dots) if (d.id === id && d.o > 0.3 && outside(d.x, d.y)) problems.push(`${where} — izenaren lerroa irudiz kanpo (${d.x.toFixed(0)}, ${d.y.toFixed(0)})`);
              if (CONCEPT.has(structures.get(id)?.category ?? '')) continue;
              if (GONE[`${w.week}/${stage.id}/${k + 1}/${id}`]) continue;
              const drawn = shown(seen, id) > 0.3 || (LABEL_ONLY.has(id) && (seen.labels.get(id) ?? 0) > 0.3);
              const named = (seen.labels.get(id) ?? 0) > 0.3;
              if (!drawn) problems.push(`${where} — ez dago marraztuta`);
              else if (!named) problems.push(`${where} — marraztuta baina izenik gabe`);
            }
          }
        });
        expect(problems).toEqual([]);
      });

    for (const stage of w.stages)
      it(`${stage.id}: urratsaren testuak aipatzen duena ere ikusten da`, () => {
        const problems: string[] = [];
        stage.beats.forEach((b, k) => {
          const end = k + 1 < stage.beats.length ? stage.beats[k + 1].at : 1;
          const view = viewOf(stage, k);
          const said = mentionedIn(b.text, stage.structures, (id) => structures.get(id));
          const ids = said.filter((id) => !(b.focus ?? []).includes(id) && !(b.tour ?? []).includes(id));
          if (!ids.length) return;
          const seen = render(view.scene, Math.max(b.at, end - 0.035), said);
          for (const id of ids) {
            if (MENTION_ONLY[`${w.week}/${stage.id}/${k + 1}/${id}`]) continue;
            const drawn = shown(seen, id) > 0.3 || (seen.labels.get(id) ?? 0) > 0.3;
            if (!drawn) problems.push(`${k + 1}. urratsa [${view.id}]: ${id} — testuan aipatuta, irudian ez`);
            // From topic 7 on, a structure the text says is also named on screen: present in the model (or
            // standing in through a group, behind a wall) is not "seen" (owner, 2026-10-29, topic 11's sinus).
            else if (w.week >= 7 && !((seen.labels.get(id) ?? 0) > 0.3)) problems.push(`${k + 1}. urratsa [${view.id}]: ${id} — testuan aipatuta, izenik gabe`);
          }
        });
        expect(problems).toEqual([]);
      });

    for (const stage of w.stages)
      it(`${stage.id}: ikuspegi guztietan izenek irudi barrura seinalatzen dute`, { timeout: 60000 }, () => {
        const problems: string[] = [];
        for (const view of stage.views)
          for (let t = 0; t <= 1.0001; t += 0.05) {
            const seen = render(view.scene, Math.min(1, t));
            for (const d of seen.dots) if (d.o > 0.3 && outside(d.x, d.y)) problems.push(`[${view.id}] t=${t.toFixed(2)}: ${d.id} (${d.x.toFixed(0)}, ${d.y.toFixed(0)})`);
          }
        expect([...new Set(problems)]).toEqual([]);
      });
  });
