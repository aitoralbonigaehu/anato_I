import type { SchemeGroup, SchemeNode, SchemeRecap } from '@/content/sim-scheme';

/**
 * Topic 10 (circulatory system) lineage scheme: what each part of the heart tube becomes. Colours follow
 * the topic's 3D models (week10-structures SEG): one colour per heart-tube segment, kept by what it
 * becomes; arteries red (oxygenated), veins blue; the cardiogenic mesoderm and heart wall pink.
 * Every `at` is the stage + beat whose narration first names the structure.
 */
const at = (stage: string, beat: number) => ({ stage, beat });

export const GROUPS_10: SchemeGroup[] = [
  { id: 'kardio', title: 'Mesodermo kardiogenikoa', short: 'Kardiogenikoa', color: '#e05592', originNote: 'Alboko mesodermoaren errai orritik', at: at('eskualde-kardiogenikoa', 2) },
  { id: 'art', title: 'Arteriak', short: 'Arteriak', color: '#e5484d', originNote: 'Bihotzetik irteten dira', at: at('eskualde-kardiogenikoa', 6) },
  { id: 'zain', title: 'Zainak', short: 'Zainak', color: '#3b82f6', originNote: 'Hiru bikote zain sinura', at: at('zirkulazio-goiztiarra', 1) },
  { id: 'bulb', title: 'Atal bulbarra', short: 'Bulbarra', color: '#3fbf73', originNote: 'Arteria bulboa · goiko (arteria) muturra', at: at('zirkulazio-goiztiarra', 2) },
  { id: 'bent', title: 'Atal bentrikularra', short: 'Bentrikularra', color: '#22b8cf', originNote: 'Bulbarraren eta aurikularraren artean', at: at('zirkulazio-goiztiarra', 2) },
  { id: 'auri', title: 'Atal aurikularra', short: 'Aurikularra', color: '#ef7d2d', originNote: 'Bikoitza hasieran → aurikula komuna', at: at('zirkulazio-goiztiarra', 2) },
  { id: 'sinu', title: 'Zain sinua', short: 'Zain sinua', color: '#9b7bf0', originNote: 'Beheko (zain) muturra · zainak bertan', at: at('zirkulazio-goiztiarra', 2) },
];

export const NODES_10: SchemeNode[] = [
  // ── MESODERMO KARDIOGENIKOA ──
  { id: 'k-irlatxoak', group: 'kardio', label: 'Odol irlatxoak', sub: 'eremu kardiogeniko primarioa · ferra forman', kind: 'origin', structureId: 'odol-irlatxoak', at: at('eskualde-kardiogenikoa', 2) },
  { id: 'k-tutua', group: 'kardio', parentId: 'k-irlatxoak', label: 'Ferra formako tutua', sub: 'hodien sarea fusionatuta', kind: 'step', structureId: 'ferra-formako-plexua', at: at('eskualde-kardiogenikoa', 4) },
  { id: 'k-plaka', group: 'kardio', parentId: 'k-tutua', label: 'Plaka kardiogenikoa', sub: 'erdian · mintz bukofaringeoaren bentralean', kind: 'step', structureId: 'plaka-kardiogenikoa', at: at('eskualde-kardiogenikoa', 5) },
  { id: 'k-endohodiak', group: 'kardio', parentId: 'k-tutua', label: 'Endokardio hodiak', sub: 'alboetan, bi', kind: 'step', structureId: 'bihotz-hodiak', at: at('eskualde-kardiogenikoa', 5) },
  { id: 'k-hodia', group: 'kardio', parentId: 'k-endohodiak', label: 'Bihotz hodia', sub: 'bi hodiak fusionatuta (zeharkako tolespena)', kind: 'step', structureId: 'bihotz-hodia', at: at('bihotz-hodia', 2) },
  { id: 'k-endokardioa', group: 'kardio', parentId: 'k-hodia', label: 'Endokardioa', sub: 'barneko geruza', kind: 'fate', structureId: 'endokardioa', at: at('bihotz-hodia', 4) },
  { id: 'k-arteriamut', group: 'kardio', parentId: 'k-hodia', label: 'Arteria muturra', sub: 'goian: odola irteten da', kind: 'step', structureId: 'arteria-muturra', at: at('zirkulazio-goiztiarra', 0) },
  { id: 'k-zainmut', group: 'kardio', parentId: 'k-hodia', label: 'Zain muturra', sub: 'behean: zainak iristen dira', kind: 'step', structureId: 'zain-muturra', at: at('zirkulazio-goiztiarra', 0) },
  { id: 'k-lakioa', group: 'kardio', parentId: 'k-hodia', label: 'Bihotz lakioa', sub: '23.–28. egunak', kind: 'fate', structureId: 'bihotz-lakioa', at: at('bihotz-lakioa', 0) },
  { id: 'k-epimio', group: 'kardio', label: 'Orri epimiokardikoa', sub: 'errai orria hodiaren inguruan', kind: 'origin', structureId: 'orri-epimiokardikoa', at: at('bihotz-hodia', 3) },
  { id: 'k-miokardioa', group: 'kardio', parentId: 'k-epimio', label: 'Miokardioa', sub: 'tarteko geruza, muskularra', kind: 'fate', structureId: 'miokardioa', at: at('bihotz-hodia', 3) },
  { id: 'k-epikardioa', group: 'kardio', parentId: 'k-epimio', label: 'Epikardioa', sub: 'errai perikardioa', kind: 'fate', structureId: 'epikardioa', at: at('bihotz-hodia', 3) },
  { id: 'k-gelatina', group: 'kardio', parentId: 'k-miokardioa', label: 'Bihotz gelatina', sub: 'miokardioak jariatua · azido hialuronikoa', kind: 'step', structureId: 'bihotz-gelatina', at: at('bihotz-hodia', 4) },
  { id: 'k-mesokardioa', group: 'kardio', label: 'Mesokardio dortsala', sub: 'behin-behinekoa: desagertzen', kind: 'gone', structureId: 'mesokardio-dortsala', at: at('bihotz-hodia', 5) },
  { id: 'k-zeharsinua', group: 'kardio', parentId: 'k-mesokardioa', label: 'Perikardioaren zeharkako sinua', kind: 'fate', structureId: 'perikardioaren-zeharkako-sinua', at: at('bihotz-hodia', 5) },

  // ── ARTERIAK ──
  { id: 'a-aortak', group: 'art', label: 'Aorta dortsalak', sub: 'notokordaren bi aldeetan · gorputz osora', kind: 'origin', structureId: 'aorta-dortsalak', at: at('eskualde-kardiogenikoa', 6) },
  { id: 'a-arkuak', group: 'art', parentId: 'a-aortak', label: 'Arku aortikoak', sub: '1.ak: aorta bakoitzeko bat · burura', kind: 'step', structureId: 'aorta-arkuak', at: at('bihotz-hodia', 7) },
  { id: 'a-bitelo', group: 'art', parentId: 'a-aortak', label: 'Bitelo arteriak', sub: 'O₂ gabeko odola kanpora', kind: 'fate', structureId: 'bitelo-arteriak', at: at('zirkulazio-goiztiarra', 9) },
  { id: 'a-zilbor', group: 'art', parentId: 'a-aortak', label: 'Zilborreko arteriak', sub: 'karenara: oxigenoa eta makromolekulak', kind: 'fate', structureId: 'zilbor-arteriak', at: at('zirkulazio-goiztiarra', 9) },

  // ── ZAINAK ──
  {
    id: 'z-kardinal', group: 'zain', label: 'Kardinal komunak', sub: 'aurreko + atzeko kardinalak · O₂ gutxi', kind: 'origin', structureId: 'bena-kardinal-komuna',
    match: ['aurreko-zain-kardinalak', 'atzeko-zain-kardinalak'], at: at('zirkulazio-goiztiarra', 1),
  },
  { id: 'z-bitelino', group: 'zain', label: 'Zain bitelinoak', sub: 'bitelo zakutik · O₂ gutxi', kind: 'origin', structureId: 'bitelo-zainak', at: at('zirkulazio-goiztiarra', 1) },
  { id: 'z-zilbor', group: 'zain', label: 'Zilborreko zainak', sub: 'karenatik · oxigenatua', kind: 'origin', structureId: 'zilbor-zainak', at: at('zirkulazio-goiztiarra', 1) },
  { id: 'z-eskzilbor', group: 'zain', parentId: 'z-zilbor', label: 'Eskuineko zilborreko zaina', sub: 'ixten: 4. asterako', kind: 'gone', side: 'esk', structureId: 'eskuineko-zilbor-zaina', at: at('zain-sinua', 2) },
  { id: 'z-ezkbitel', group: 'zain', parentId: 'z-bitelino', label: 'Ezkerreko zain bitelinoa', sub: 'ixten: 4. asterako', kind: 'gone', side: 'ezk', structureId: 'ezkerreko-zain-bitelinoa', at: at('zain-sinua', 2) },
  { id: 'z-ezkkard', group: 'zain', parentId: 'z-kardinal', label: 'Ezkerreko kardinal komuna', sub: 'ixten: ≈10. astean', kind: 'gone', side: 'ezk', structureId: 'ezkerreko-kardinal-komuna', at: at('zain-sinua', 2) },
  { id: 'z-anast', group: 'zain', label: 'Anastomosiak', sub: 'ezkerreko odola eskuinera', kind: 'anastomosis', structureId: 'anastomosiak', at: at('zain-sinua', 2) },

  // ── ATAL BULBARRA ──
  { id: 'b-bulboa', group: 'bulb', label: 'Arteria bulboa', sub: 'atal bulbarra · perikardio barrunbean', kind: 'origin', structureId: 'atal-bulbarra', at: at('zirkulazio-goiztiarra', 2) },
  { id: 'b-zakua', group: 'bulb', parentId: 'b-bulboa', label: 'Aorta zakua', sub: 'urrutiko zatia · aorta arkuetara', kind: 'step', structureId: 'aorta-zakua', at: at('zirkulazio-goiztiarra', 2) },
  { id: 'b-hurbil', group: 'bulb', parentId: 'b-bulboa', label: 'Hurbileko atala', sub: 'zabalena', kind: 'step', structureId: 'bulboaren-hurbileko-atala', at: at('atal-bulbarra', 1) },
  { id: 'b-hesk', group: 'bulb', parentId: 'b-hurbil', label: 'Hasierako eskuineko bentrikulua', sub: 'esk. bentrikuluaren atal trabekulatua', kind: 'fate', structureId: 'hasierako-eskuineko-bentrikulua', at: at('atal-bulbarra', 2) },
  { id: 'b-konoa', group: 'bulb', parentId: 'b-bulboa', label: 'Arteria konoa', sub: 'erdikoa', kind: 'step', structureId: 'arteria-konoa', at: at('atal-bulbarra', 1) },
  { id: 'b-infund', group: 'bulb', parentId: 'b-konoa', label: 'Infundibuluak', sub: 'bi bentrikuluen atal lisoak', kind: 'fate', structureId: 'infundibuluak', at: at('atal-bulbarra', 3) },
  { id: 'b-enbor', group: 'bulb', parentId: 'b-bulboa', label: 'Enbor arteriosoa', sub: 'urrunekoa · trenkadatzen da', kind: 'step', structureId: 'enbor-arteriosoa', at: at('atal-bulbarra', 1) },
  { id: 'b-birika', group: 'bulb', parentId: 'b-enbor', label: 'Birika enborraren sustraiak', sub: 'eskuineko infundibulutik', kind: 'fate', structureId: 'birika-enborraren-sustraiak', at: at('atal-bulbarra', 4) },
  { id: 'b-aorta', group: 'bulb', parentId: 'b-enbor', label: 'Aortaren sustraiak', sub: 'ezkerreko infundibulutik', kind: 'fate', structureId: 'aortaren-sustraiak', at: at('atal-bulbarra', 4) },

  // ── ATAL BENTRIKULARRA ──
  { id: 'v-atal', group: 'bent', label: 'Atal bentrikularra', sub: 'perikardio barrunbean', kind: 'origin', structureId: 'atal-bentrikularra', at: at('zirkulazio-goiztiarra', 2) },
  { id: 'v-erreten', group: 'bent', parentId: 'v-atal', label: 'Erreten aurikulubentrikularra', sub: 'atal aurikularrarekin (goi-atzean)', kind: 'step', structureId: 'erreten-aurikulubentrikularra', at: at('bihotz-lakioa', 6) },
  {
    id: 'v-hezk', group: 'bent', parentId: 'v-atal', label: 'Hasierako ezkerreko bentrikulua', sub: 'atal trabekulatua · muskulu trenkadak', kind: 'fate', structureId: 'hasierako-ezkerreko-bentrikulua',
    match: ['muskulu-trenkadak'], at: at('atal-bentrikularra', 0),
  },
  { id: 'v-zuloa', group: 'bent', parentId: 'v-atal', label: 'Bentrikulu arteko zulo primarioa', sub: 'bi hasierako bentrikuluen artean', kind: 'step', structureId: 'bentrikulu-arteko-zulo-primarioa', at: at('atal-bentrikularra', 1) },

  // ── ATAL AURIKULARRA ──
  { id: 'au-atal', group: 'auri', label: 'Atal aurikularra', sub: 'bikoitza → aurikula komuna · septum transversumean', kind: 'origin', structureId: 'atal-aurikularra', at: at('zirkulazio-goiztiarra', 2) },
  {
    id: 'au-esk', group: 'auri', parentId: 'au-atal', label: 'Hasierako eskuineko aurikula', sub: 'alboko zabalkuntza', kind: 'step', structureId: 'hasierako-eskuineko-aurikula', at: at('atal-aurikularra', 1),
    late: { at: at('eskuineko-aurikula', 4), label: 'Behin-betiko eskuineko aurikula', sub: 'zain sinua atzeko paretan' },
  },
  { id: 'au-ezk', group: 'auri', parentId: 'au-atal', label: 'Hasierako ezkerreko aurikula', sub: 'alboko zabalkuntza', kind: 'fate', structureId: 'hasierako-ezkerreko-aurikula', at: at('atal-aurikularra', 1) },
  {
    id: 'au-trab', group: 'auri', parentId: 'au-esk', label: 'Atal trabekulatua', sub: 'aurreko pareta · belarritxoa · muskulu pektinioak', kind: 'fate', structureId: 'atal-trabekulatua',
    match: ['belarritxoa', 'muskulu-pektinioak'], at: at('eskuineko-aurikula', 6),
  },
  {
    id: 'au-gandor', group: 'auri', parentId: 'au-esk', label: 'Gandor terminala', sub: 'goian nodulu sinusala (markapasoa)', kind: 'fate', structureId: 'gandor-terminala',
    match: ['nodulu-sinusala'], at: at('eskuineko-aurikula', 7),
  },

  // ── ZAIN SINUA ──
  { id: 's-sinua', group: 'sinu', label: 'Zain sinua', sub: 'zeharkako atala + bi luzapen · septum transversumean', kind: 'origin', structureId: 'zain-sinua', match: ['zain-sinuaren-zeharkako-atala'], at: at('zirkulazio-goiztiarra', 2) },
  { id: 's-ezk', group: 'sinu', parentId: 's-sinua', label: 'Ezkerreko luzapena', sub: 'txikitzen da', kind: 'step', side: 'ezk', structureId: 'ezkerreko-sinu-luzapena', at: at('zain-sinua', 0) },
  { id: 's-koron', group: 'sinu', parentId: 's-ezk', label: 'Sinu koronarioa', sub: 'bihotzaren atze-ezkerrean', kind: 'fate', structureId: 'sinu-koronarioa', at: at('zain-sinua', 3) },
  { id: 's-laprana', group: 'sinu', parentId: 's-ezk', label: 'Ezkerreko aurikularen zain laprana', sub: 'sinu koronarioan bukatzen da', kind: 'fate', structureId: 'ezkerreko-aurikularen-zain-laprana', at: at('zain-sinua', 3) },
  { id: 's-esk', group: 'sinu', parentId: 's-sinua', label: 'Eskuineko luzapena', sub: 'handitzen da', kind: 'step', side: 'esk', structureId: 'eskuineko-sinu-luzapena', at: at('zain-sinua', 0) },
  {
    id: 's-lisoa', group: 'sinu', parentId: 's-esk', label: 'Esk. aurikularen atal lisoa', sub: 'atzeko pareta · goiko eta beheko kabak, sinu koronarioa', kind: 'fate', structureId: 'atal-lisoa',
    match: ['goiko-kaba-zaina', 'beheko-kaba-zaina'], at: at('eskuineko-aurikula', 5),
  },
  { id: 's-zuloa', group: 'sinu', parentId: 's-sinua', label: 'Zulo sinoaurikularra', sub: 'hasieran oso zabala · gero eskuinera', kind: 'step', structureId: 'zulo-sinoaurikularra', at: at('zain-sinua', 1) },
  { id: 's-spurium', group: 'sinu', parentId: 's-zuloa', label: 'Septum spurium', sub: 'bi balbulak goian fusionatuta', kind: 'step', structureId: 'septum-spurium', at: at('eskuineko-aurikula', 1) },
  { id: 's-bezk', group: 'sinu', parentId: 's-zuloa', label: 'Ezkerreko zain balbula', kind: 'step', structureId: 'ezkerreko-zain-balbula', at: at('eskuineko-aurikula', 1) },
  { id: 's-secundum', group: 'sinu', parentId: 's-bezk', label: 'Septum secundumarekin fusionatzen', sub: 'aurikularteko trenkadaren osagai', kind: 'fate', structureId: 'septum-secundum', match: ['septum-primum'], at: at('eskuineko-aurikula', 2) },
  { id: 's-besk', group: 'sinu', parentId: 's-zuloa', label: 'Eskuineko zain balbula', sub: 'goian desagertzen', kind: 'step', structureId: 'eskuineko-zain-balbula', at: at('eskuineko-aurikula', 1) },
  { id: 's-kababalb', group: 'sinu', parentId: 's-besk', label: 'Beheko kabaren balbula', kind: 'fate', structureId: 'beheko-kabaren-balbula', at: at('eskuineko-aurikula', 3) },
  { id: 's-koronbalb', group: 'sinu', parentId: 's-besk', label: 'Sinu koronarioaren balbula', kind: 'fate', structureId: 'sinu-koronarioaren-balbula', at: at('eskuineko-aurikula', 3) },
];

export const RECAPS_10: SchemeRecap[] = [
  {
    id: 'r-1',
    number: '1',
    title: 'Eskualde kardiogenikoa eta lehen zirkulazioa',
    stages: ['eskualde-kardiogenikoa', 'bihotz-hodia', 'zirkulazio-goiztiarra'],
    groups: ['kardio', 'art', 'zain'],
    pick: { kardio: ['k-plaka', 'k-hodia', 'k-endokardioa', 'k-miokardioa', 'k-epikardioa', 'k-zeharsinua'] },
    keys: [
      'Odol irlatxoak (errai orria, 3. astea) → ferra formako tutua: erdian plaka kardiogenikoa, alboetan endokardio hodiak → fusionatuz bihotz hodia',
      'Geruzak: endokardioa · miokardioa eta epikardioa (orri epimiokardikoa) · bihotz gelatina; mesokardio dortsala → perikardioaren zeharkako sinua',
      'Zainak: kardinal komunak eta bitelinoak (O₂ gutxi), zilborrekoak (oxigenatua) · arteriak: arku aortikoak, aorta dortsalak, bitelo eta zilborreko arteriak',
    ],
  },
  {
    id: 'r-2',
    number: '2',
    title: 'Bihotz hodiaren atalak eta lakioa',
    stages: ['bihotz-atalak', 'bihotz-lakioa'],
    groups: ['bulb', 'bent', 'auri', 'sinu'],
    keys: [
      'Goitik behera: atal bulbarra (aorta zakua) · bentrikularra · aurikularra · zain sinua; odola behetik gora, zainetatik bulbarrera',
      'Lakioa (23.–28. egunak): zefalikoa aurrera, behera eta eskuinera; kaudala atzera, ezkerrera eta gora',
      '28. egunean: bulbarra aurre-eskuinean, bentrikularra ezkerrean, aurikularra goi-atzean (erreten AB), zain sinua atzean',
    ],
  },
  {
    id: 'r-3',
    number: '3',
    title: 'Atal bakoitzetik sortzen dena',
    stages: ['atal-bulbarra', 'atal-bentrikularra', 'atal-aurikularra', 'zain-sinua', 'eskuineko-aurikula'],
    groups: ['bulb', 'bent', 'auri', 'sinu'],
    pick: { sinu: ['s-koron', 's-laprana', 's-lisoa', 's-spurium', 's-secundum', 's-kababalb', 's-koronbalb'] },
    keys: [
      'Bulbarra: hurbilekoa → esk. bentrikulu trabekulatua · konoa → infundibuluak · enbor arteriosoa → birika enborraren eta aortaren sustraiak',
      'Bentrikularra → ezk. bentrikulu trabekulatua (zulo primarioa bien artean) · aurikula komuna → hasierako esk. eta ezk. aurikulak',
      'Zain sinua: ezk. luzapena → sinu koronarioa + zain laprana · esk. luzapena → atal lisoa (kabak); gandor terminala, nodulu sinusala',
    ],
  },
];
