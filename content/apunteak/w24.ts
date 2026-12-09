import type { Deck } from './types';

/**
 * Topic 22 (the eye, internal id 24) as study slides. Source: content/notes-text/w24.ts,
 * one slide per simulator stage, every citable sentence cited. Blue sentences (not mentioned
 * in class this year) sit in their own steps or are marked [[u:…]] inline.
 */
export const DECK_24: Deck = {
  week: 24,
  title: 'Begia',
  sections: [
    { number: '1', title: 'Sarrera' },
    { number: '2', title: 'Ikusmen kopa' },
    { number: '2.1', title: 'Kristalinoaren garapena' },
    { number: '3', title: 'Begiaren geruzak' },
    { number: '3.1', title: 'Erretina' },
    { number: '3.1.1', title: 'Konoak eta bastoiak' },
    { number: '3.2', title: 'Ubea' },
    { number: '3.2.1', title: 'Koroidea' },
    { number: '3.2.2', title: 'Irisa' },
    { number: '3.2.3', title: 'Gorputz ziliarra eta muskulu ziliarra' },
    { number: '3.3', title: 'Esklerotika' },
    { number: '3.3.1', title: 'Arteria' },
    { number: '3.3.2', title: 'Kornearen eraketa' },
    { number: '4', title: 'Ganbarak' },
    { number: '5', title: 'Betazalak' },
    { number: '6', title: 'Ikusmen nerbioa' },
  ],
  items: [
    // ——————————————————————————————— 1 ———————————————————————————————
    {
      kind: 'slide',
      id: 'sarrera',
      section: '1',
      title: 'Begia: hiru geruza eta jatorriak',
      stage: 'sarrera',
      lead: 'Begiak [[n:hiru]] geruza ditu: [[neuro:erretina]] (barruan), [[crest:koroidea]] (tartekoa) eta [[crest:esklerotika]] (kanpokoa, gogorrena); aurreko atal guztiak [[k:gardenak]] dira argia erretinara heltzeko.',
      steps: [
        {
          head: 'Zentzumen konplexuena',
          text: '[[u:Begiaren jatorria konplexua da (zentzumen guztietatik konplexuena): atal bakoitzak jatorri desberdina du —prosentzefaloko neuroektodermoa, gandor neuraleko zelulak, azaleko ektodermoa eta mesenkima.]]',
          beat: 0,
          notes: ['w24/1/p3/s1-s3'],
        },
        {
          head: 'Hiru geruza',
          text: 'Begiak [[n:3]] geruza ditu: [[neuro:erretina]] (barruan), [[crest:koroidea]] (tartekoa) eta [[crest:esklerotika]] (kanpokoa, gogorrena eta kanpotik ikusten dena).',
          beat: 0,
          notes: ['w24/1/p5/s1'],
        },
        {
          head: 'Aurreko egiturak gardenak',
          text: 'Argi uhinak sartzeko aurreko egitura guztiak [[k:gardenak]] izan behar dira [[u:(edo zulatuta egon)]]; opakoak balira, ez genuke ezer ikusiko. Argiak egitura horiek zeharkatu behar ditu [[neuro:erretinako neuronetara]] heltzeko.',
          beat: 1,
          notes: ['w24/1/p5/s2-s3', 'w24/1/p6/s1'],
        },
        {
          head: 'Esklerotika opakoa · aurrean kornea',
          text: 'Esklerotika alboetatik opakoa da, baina aurrekaldetik atal garden bat du: [[ecto:kornea]].',
          beat: 2,
          notes: ['w24/1/p6/s2'],
        },
        {
          head: 'Jatorriak I: ektodermoa eta neuroektodermoa',
          text: 'Begiaren atalek jatorri ezberdinak dituzte. [[k:Neuroektodermoa]] nerbio sisteman garatzen den ektodermoa da. [[ecto:Kristalinoa]]: azaleko ektodermotik (kristalinoaren plakoda). [[neuro:Ikusmen xixkuak/kopak]] eta [[neuro:erretina]] osoa: dientzefaloko neuroektodermotik.',
          beat: 3,
          notes: ['w24/1/p3/s4-s5', 'w24/1/p7/s1', 'w24/1/p8/s1', 'w24/1/p9/s1', 'w24/1/p13/s1'],
        },
        {
          head: 'Jatorriak II: gandor neurala eta mesodermoa',
          text: '[[crest:Kornea]]: gandor neuraleko zelulak + [[ecto:azaleko ektodermoa]] (esklerotikarekin geruza bakarra). [[crest:Esklerotika]]: gandorra + [[meso:mesodermo paraxiala]] [[u:(zelula mesenkimatikoak); erdialdean kornea dauka]]. [[crest:Koroidea]] [[u:(baskularra)]]: gandorra [[u:eta mesodermoa]]. [[crest:Ubea]]: gandorra (+ mesodermo paraxiala eta neuroektodermoa).',
          beat: 4,
          notes: ['w24/1/p10/s1', 'w24/1/p11/s1-s2', 'w24/1/p12/s1', 'w24/1/p14/s1'],
        },
      ],
      exam: [
        'Hiru geruza: erretina (barruan) · koroidea (tartekoa) · esklerotika (kanpokoa, gogorrena; aurrean kornea gardena).',
        'Kristalinoa ← azaleko ektodermoa · kopa eta erretina ← dientzefaloko neuroektodermoa · kornea ← gandorra + azaleko ekto. · esklerotika/koroidea/ubea ← gandorra + mesodermoa.',
      ],
      ask: [
        ['Nondik dator kristalinoa, eta nondik erretina?', 'Kristalinoa azaleko ektodermotik (kristalinoaren plakoda); erretina guztiz dientzefaloko neuroektodermotik.'],
        ['Zein da esklerotikaren aurreko atal gardena, eta zer jatorri du?', 'Kornea; gandor neuraleko zeluletatik eta azaleko ektodermotik dator.'],
      ],
      figures: [
        { file: 'irudia-1.jpg', caption: 'Begi heldua ebaketa sagitalean: hiru geruzak, kornea, kristalinoa, irisa, gorputz ziliarra, ganbarak, humore beirakara eta ikusmen nerbioa.' },
      ],
    },
    {
      kind: 'slide',
      id: 'ikusmen-ildoak',
      section: '1',
      title: 'Ikusmen ildoak, xixkuak eta kopak',
      stage: 'ikusmen-ildoak',
      lead: '[[n:22. egunean]] [[neuro:prosentzefalotik]] [[neuro:ikusmen ildoak]] → [[neuro:xixkuak]] → [[neuro:kopak]] eratzen dira; parean, [[ecto:azaleko ektodermoan]], [[ecto:kristalinoaren plakodak]].',
      steps: [
        {
          head: '22. eguna: ikusmen ildoak',
          text: 'Begia [[n:22. egunean]] hasten da garatzen: [[neuro:prosentzefalotik]] (neuroektodermoa) bi luzapen alboetarantz luzatzen dira: [[neuro:ikusmen ildoak]].',
          beat: 0,
          notes: ['w24/1/p4/s1-s2'],
        },
        {
          head: 'Ildoak zabaldu → ikusmen xixkuak',
          text: 'Ikusmen ildoak zabaldu eta [[neuro:ikusmen xixkuak]] bihurtzen dira, kanpoko ektodermoraino helduz.',
          beat: 1,
          notes: ['w24/1/p4/s3'],
        },
        {
          head: 'Kristalinoaren plakodak (EZ begi plakodak)',
          text: 'Xixkuen parean, [[ecto:kanpoko ektodermoan]] loditasunak agertzen dira: [[ecto:kristalinoaren plakodak]] (adi: [[k:ez dira begi plakodak]], belarri eta sudur plakodak bezala) [[u:, eta bertako zelulen bereizketaz gero kristalinoa eratzen da]].',
          beat: 2,
          notes: ['w24/1/p4/s4-s5'],
        },
        {
          head: 'Plakoda barnerantz → ikusmen kopa',
          text: 'Plakodak lodiagoak barnerantz sartzen dira eta, barnean, xixkuek kopa itxura hartzen dute: [[neuro:ikusmen kopak]] [[u:(kristalinoa kopan txertatzea aldi berean gertatzen da)]].',
          beat: 3,
          notes: ['w24/1/p4/s6'],
        },
        {
          head: 'Ikusmen pedikulua',
          text: 'Kopak [[neuro:dientzefaloarekin]] duen lotura estuari [[neuro:ikusmen pedikulua]] deitzen zaio: koparen oina izango da.',
          beat: 4,
          notes: ['w24/1/p4/s7'],
        },
      ],
      exam: [
        '22. eguna: prosentzefaloa (neuroektodermoa) → ikusmen ildoak → ikusmen xixkuak → ikusmen kopak + pedikulua.',
        'Azaleko ektodermoan: kristalinoaren plakoda (EZ begi plakoda).',
      ],
      ask: [
        ['Noiz eta nondik hasten da begia garatzen?', '22. egunean, prosentzefalotik (neuroektodermotik) bi ikusmen ildo alboetara luzatuz.'],
        ['Nola deitzen da xixkuen parean kanpoko ektodermoan sortzen den lodigunea?', 'Kristalinoaren plakoda (ez begi plakoda).'],
      ],
      figures: [
        { file: 'irudia-18.jpg', caption: 'Ikusmen-xixkuak (22. eguna): prosentzefaloa, ektodermoa, ikusmen-ildoak → ikusmen-pedikulua eta ikusmen-kopa.' },
      ],
    },

    // ——————————————————————————————— 2 ———————————————————————————————
    {
      kind: 'slide',
      id: 'ikusmen-kopa',
      section: '2',
      title: 'Ikusmen kopa, ildo koroidea eta arteria hialoidea',
      stage: 'ikusmen-kopa',
      lead: '[[neuro:Ikusmen kopak]] [[n:bi]] geruza ditu eta behetik [[k:ildo koroidea]] irekita ([[n:7. astean]] itxi); hortik [[meso:arteria hialoidea]] sartzen da [[ecto:kristalino-xixkua]] ([[n:5. astea]]) odoleztatzeko.',
      steps: [
        {
          head: 'Bi geruza eta erretinaren barneko eremua',
          text: '[[neuro:Ikusmen kopan]] [[n:2]] geruza bereizten dira (kanpokoa eta barnekoa), eta bien artean [[x:erretinaren barneko eremua]] [[u:/barrunbea (koparen muturrean)]], garapenean galduko dena.',
          beat: 0,
          notes: ['w24/2/p3/s1'],
        },
        {
          head: 'Erretinaren geruzak eta kristalinoaren hoditxoa',
          text: '[[u:Kanpoko eta barneko geruza hauetatik geroago erretinaren geruzak aterako dira. Koparen ertzaren erdian kristalinoak eratutako sakongunea dago: kristalinoaren hoditxoa.]]',
          beat: 0,
          notes: ['w24/2/p3/s2-s3'],
        },
        {
          head: '5. astea: kristalino-xixkua kopa barnean',
          text: '[[ecto:Kristalinoaren hobitxoa]] kopan barneratu, kanpoko ektodermotik askatu eta [[n:5. astean]] [[ecto:kristalino-xixkua]] sortzen du ikusmen koparen barnean.',
          beat: 1,
          notes: ['w24/2/p3/s4-s5'],
        },
        {
          head: 'Ildo koroidea (behetik irekita)',
          text: 'Hasieran ikusmen kopa behekaldetik irekita dago: pedikulu eta kopa mailan [[k:ildo koroidea]] du.',
          beat: 2,
          notes: ['w24/2/p3/s6'],
        },
        {
          head: 'Arteria hialoidea ildotik',
          text: 'Ildo koroidetik [[meso:arteria hialoidea]] pasatzen da, eta ildotik luzatzen da kristalinoa [[u:eta erretina]] odoleztatzeko.',
          beat: 3,
          notes: ['w24/2/p3/s7-s8'],
        },
        {
          head: 'Pedikulua zeharka: 3 egitura',
          text: 'Pedikulua zeharka moztean [[n:3]] egitura ikusten dira: [[neuro:pedikuluaren kanpoko geruza]], [[neuro:barneko geruza]] eta, behekaldean, [[meso:arteria hialoidea]] (ildo koroidetik pasatzen).',
          beat: 4,
          notes: ['w24/2/p3/s10'],
        },
        {
          head: '7. astea: ildo koroidea ixten da',
          text: 'Hasieran irekita zegoen ildo koroidea [[n:7. astean]] [[k:ixten]] da.',
          beat: 5,
          notes: ['w24/2/p3/s9'],
        },
      ],
      exam: [
        'Ikusmen kopa: kanpoko + barneko geruzak, tartean erretinaren barneko eremua (galduko da).',
        '5. astea: kristalino-xixkua (azaleko ektodermoa) kopa barnean.',
        'Ildo koroidea (behean, kopa + pedikulua): arteria hialoidea sartzen da; 7. astean ixten da.',
      ],
      ask: [
        ['Zer pasatzen da ildo koroidetik, eta noiz ixten da ildoa?', 'Arteria hialoidea (kristalinoa odoleztatzeko); ildoa 7. astean ixten da.'],
        ['Zer hiru egitura ikusten dira ikusmen pedikulua zeharka moztean?', 'Pedikuluaren kanpoko geruza, barneko geruza eta behean arteria hialoidea.'],
      ],
      figures: [
        { file: 'irudia-8.jpg', caption: 'Ikusmen kopa, kristalino-xixkua, arteria hialoidea, ildo koroidea eta pedikuluaren zeharkako ebaketa.' },
        { file: 'irudia-3.jpg', caption: 'Arteria hialoidea ildo koroidetik kristalino-xixkuraino.' },
        { file: 'irudia-15.jpg', caption: 'Ikusmen-kopa eta ildo koroidea kanpotik (marrazkia eta mikroskopio elektronikoa).' },
        { file: 'irudia-13.jpg', caption: 'Histologia: ikusmen-koparen kanpoko eta barneko geruzak, erretina-barneko eremua eta kristalinoaren hobitxoa.' },
      ],
    },

    // ——————————————————————————————— 2.1 ———————————————————————————————
    {
      kind: 'slide',
      id: 'kristalinoa',
      section: '2.1',
      title: 'Kristalinoaren garapena eta kataratak',
      stage: 'kristalinoa',
      lead: '[[ecto:Kristalinoaren plakoda]] → [[ecto:xixkua]] ([[n:5. astea]]) → atzeko hormako zelulak luzatuz [[k:kristalino trinkoa]] ([[n:7. astea]]); zuntz sekundarioak opako bihurtzean, [[k:kataratak]].',
      steps: [
        {
          head: 'Plakoda koparantz',
          text: 'Hasieran [[ecto:kristalinoaren plakoda]] eratzen da kanpoko ektodermoan eta ikusmen koparantz sartzen da.',
          beat: 0,
          notes: ['w24/2.1/p3/s1'],
        },
        {
          head: '5. astea: kristalinoaren xixkua',
          text: '[[u:Sakontzearen ondorioz bi muturrak fusionatzen dira]], ektodermotik askatu eta [[ecto:kristalinoaren xixkua]] eratzen da koparen barnean ([[n:5. astean]]).',
          beat: 1,
          notes: ['w24/2.1/p3/s2-s3'],
        },
        {
          head: 'Hasierako kristalino zuntzak',
          text: 'Hasieran xixkuaren barnealdea hutsik dago. Atzeko hormako zelulak aurrerantz mugitzen hasten dira, [[ecto:hasierako kristalino zuntzak]] (itxura luzanga) eratuz.',
          beat: 2,
          notes: ['w24/2.1/p3/s4', 'w24/2.1/p4/s1'],
        },
        {
          head: '7. astea: kristalino trinkoa',
          text: 'Zuntzek aurreko hormarekin topo egin eta xixkuaren barrunbea guztiz betetzen dute: ez dago xixkurik, [[ecto:kristalinoa egitura trinkoa]] bihurtzen da. [[n:7. astean]] atzeko hormako zuntz guztiak aurreko hormara heldu dira.',
          beat: 3,
          notes: ['w24/2.1/p4/s2-s3', 'w24/2.1/p4/s5'],
        },
        {
          head: 'Zuntzen ehunari buruzko oharra',
          text: '[[u:Apunteetan zuntz hauek gardenak izateko ehun konektibo bereziz (esaterako mesenkimaz) osatuta daudela aipatzen da.]]',
          beat: 3,
          notes: ['w24/2.1/p4/s4'],
        },
        {
          head: 'Zuntz sekundarioak bizitza osoan',
          text: 'Kristalino zuntz berriak bizitza osoan garatzen dira (jaiotzetik heldutasunera): [[ecto:zuntz kristalino sekundarioak]], batez ere erdikaldean.',
          beat: 4,
          notes: ['w24/2.1/p5/s1'],
        },
        {
          head: 'Zuntzak opako → kataratak',
          text: 'Zuntz sekundarioak ondo garatzen ez badira edo opako bihurtzen badira, kristalinoak gardentasuna galtzen du eta lauso ikusten dugu: [[k:kataratak]] (batez ere nagusietan; kirurgiaz erraz konpontzen dira). Zuntzek zuzenak eta egitura jakinekoak izan behar dute gardenak izateko.',
          beat: 5,
          notes: ['w24/2.1/p5/s2-s4'],
        },
      ],
      exam: [
        '5. astea: kristalinoaren xixkua (hutsik, ektodermotik askatuta).',
        '7. astea: atzeko hormako zelulak aurreko hormaraino → hasierako zuntzak → kristalino trinkoa.',
        'Zuntz sekundarioak bizitza osoan; opako bihurtzean → kataratak.',
      ],
      warn: [
        {
          text: 'Apunteetako esaldi urdinak «ehun konektibo bereziz… esaterako mesenkimaz» dio kristalino-zuntzentzat; enbriologikoki kristalino-zuntzak azaleko ektodermoko zelula epitelial luzatuak dira (ez mesenkima).',
          notes: ['w24/2.1/p4/s4'],
        },
      ],
      ask: [
        ['Nola bihurtzen da kristalinoaren xixkua egitura trinko, eta noiz?', 'Atzeko hormako zelulak aurrerantz luzatuz (hasierako zuntzak) aurreko hormaraino; 7. astean beteta dago.'],
        ['Zerk eragiten ditu kataratak?', 'Zuntz sekundarioak ondo ez garatzeak edo opako bihurtzeak (kristalinoak gardentasuna galtzen du).'],
      ],
      figures: [
        { file: 'irudia-16.jpg', caption: 'Kristalinoaren plakoda → ikusmen-kopa → hobitxoa → kristalinoaren xixkua.' },
        { file: 'irudia-12.jpg', caption: 'Atzeko hormako hasierako kristalino-zuntzak eta zuntz sekundarioak helduan.' },
        { file: 'irudia-2.jpg', caption: 'Begi normala (kristalino gardena) vs kataratadun begia (kristalino opakoa).' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-2', recap: 'r-2' },

    // ——————————————————————————————— 3 · 3.1 ———————————————————————————————
    {
      kind: 'slide',
      id: 'erretina',
      section: '3.1',
      title: 'Erretina: pigmentu geruza eta neuroblastoak',
      stage: 'erretina',
      lead: 'Koparen kanpoko geruzatik [[neuro:pigmentu geruza]], barnekotik [[neuro:erretina]]: [[n:5. astean]] neuroblastoak, [[n:9. astean]] fusioa, [[n:3. hilabetean]] eratuta; barneko geruzatik [[k:zelula ganglionarrak]].',
      steps: [
        {
          head: 'Begiaren geruzak eta ikusmen zelulak',
          text: '[[u:Begi globoak hiru geruza ditu barnetik kanpora: erretina, koroidea eta esklerotika (azken biak mesenkimatik). Erretinan daude ikusteko zelulak: argi informazioa sinapsiz zelula ganglionarretara heltzen da, eta haien axoiek garunera daramate.]]',
          beat: 0,
          notes: ['w24/3/p3/s1-s3', 'w24/3.1/p3/s1-s3'],
        },
        {
          head: 'Koparen kanpoko geruza → pigmentu geruza',
          text: 'Ikusmen kopak bi geruza ditu: barnekoa eta kanpokoa. Kanpoko geruzan pigmentodun zelulak eratzen dira: [[neuro:pigmentu geruza]] [[u:/pigmentodun epitelioa]].',
          beat: 0,
          notes: ['w24/3.1/p3/s4-s5'],
        },
        {
          head: '5. astea: neuroblastoak',
          text: 'Barneko geruzan, [[n:5. astean]], [[neuro:neuroblastoak]] eratzen dira (gero neuronak): [[k:neuro-epitelioa]] osatzen dute, eta hortik erretinako zelula mota guztiak sortzen dira.',
          beat: 1,
          notes: ['w24/3.1/p4/s1', 'w24/3.1/p4/s3'],
        },
        {
          head: '9. astea: bi geruzen fusioa',
          text: '[[n:9. astean]] pigmentu geruza eta barneko geruza (erretina) [[k:fusionatu]] dira [[u:eta barneko barrunbea desagertu da]]. Geruzak eratuta daude, erretina oraindik guztiz heldu ez bada ere.',
          beat: 2,
          notes: ['w24/3.1/p4/s2', 'w24/3.1/p5/s2'],
        },
        {
          head: 'Bi neuroblasto geruza',
          text: 'Erretina [[n:bi]] geruzatan antolatzen da: [[neuro:kanpoko neuroblasto geruza]] eta [[neuro:barneko neuroblasto geruza]].',
          beat: 3,
          notes: ['w24/3.1/p4/s4'],
        },
        {
          head: '3. hilabetea: erretina eratuta',
          text: '[[n:3. hilabetean]] erretina jada eratuta dago (ez dago neuroblastorik, zelulak bereiztuta daude): kanpoan pigmentua, barnean begiko beste zelula guztiak.',
          beat: 4,
          notes: ['w24/3.1/p6/s1-s2'],
        },
        {
          head: 'Zelula ganglionarrak → ikusmen nerbioa (II)',
          text: 'Barneko neuroblasto geruzatik [[neuro:zelula ganglionarrak]] (azken geruzan). Haien axoiek [[k:nerbio zuntzen geruza]] eta [[neuro:ikusmen nerbioa (II. bikote kraneala)]] eratzen dute.',
          beat: 5,
          notes: ['w24/3.1/p4/s7', 'w24/3.1/p4/s9-s10'],
        },
        {
          head: 'Ez dira erregeneratzen',
          text: '[[k:Zelula ganglionarrak]] ezinbestekoak dira: kaltetuz gero [[k:ez dira erregeneratzen]] (glaukoman bezala), eta ikusmen eremu hori galtzen da.',
          beat: 6,
          notes: ['w24/3.1/p5/s1'],
        },
      ],
      exam: [
        'Koparen kanpoko geruza → pigmentu geruza · barnekoa → 5. astean neuroblastoak → 9. astean fusioa → 3. hilabetean eratuta.',
        'Barneko neuroblasto geruza → zelula ganglionarrak (ez dira erregeneratzen) → nerbio zuntzen geruza → II. nerbioa.',
      ],
      ask: [
        ['Noiz fusionatzen dira pigmentu geruza eta barneko geruza?', '9. astean (barneko barrunbea desagertuz).'],
        ['Zein geruzatatik datoz zelula ganglionarrak eta zer eratzen dute haien axoiek?', 'Barneko neuroblasto geruzatik; haien axoiek nerbio zuntzen geruza eta ikusmen nerbioa (II) eratzen dute.'],
      ],
      figures: [
        { file: 'irudia-11.jpg', caption: 'Erretinaren garapena (5. astea eta 9. astea): pigmentu-geruza, kanpoko eta barneko neuroblasto-geruzak eta nerbio-zuntzen geruza.' },
        { file: 'irudia-9.jpg', caption: 'Histologia: erretinako pigmentu-epitelioa, neuroepitelioa, erretina-barneko eremua eta kristalino-zuntzak.' },
      ],
    },

    // ——————————————————————————————— 3.1.1 ———————————————————————————————
    {
      kind: 'slide',
      id: 'konoak-bastoiak',
      section: '3.1.1',
      title: 'Konoak, bastoiak eta daltonismoa',
      stage: 'konoak-bastoiak',
      lead: '[[n:6. hilabetean]] [[neuro:kanpoko neuroblasto geruzatik]] [[k:konoak]] (koloreak, egunez) eta [[k:bastoiak]] (zuri-beltz, gauez) sortzen dira; bidea: [[k:foto-hartzaileak → bipolarrak → ganglionarrak]].',
      steps: [
        {
          head: '6. hilabetea: foto-hartzaileak',
          text: 'Kanpoko neuroblasto geruzatik [[n:6. hilabetean]] [[u:foto-hartzaileak]] (kono eta bastoien nukleoak) sortzen dira: argiaren informazioa hartzen duten zelulak (aurreko atalak gardenak izan behar dira).',
          beat: 0,
          notes: ['w24/3.1/p4/s5', 'w24/3.1.1/p3/s1'],
        },
        {
          head: 'Bastoiak (gauez) vs konoak (egunez)',
          text: '[[neuro:Bastoiak]]: [[k:zuri-beltzez eta gauez]] (argi gutxiagorekin funtzionatzen dute). [[neuro:Konoak]]: [[k:koloreak eta egunez]], [[n:hiru familia]] pigmentuen arabera (urdinak, gorriak, berdeak).',
          beat: 1,
          notes: ['w24/3.1/p4/s6'],
        },
        {
          head: 'Erretina bera ere gardena',
          text: '[[u:Konoak eta bastoiak pigmentu epitelioari lotuta daude.]] Ez bakarrik aurreko egiturak: [[k:erretina bera ere gardena]] izan behar da, argiak erretina zeharkatu behar duelako foto-hartzaileetara heltzeko.',
          beat: 2,
          notes: ['w24/3.1.1/p3/s2-s3'],
        },
        {
          head: 'Zelula bipolarrak: sinapsia',
          text: 'Kono eta bastoiek informazioa barneko nukleo geruzako [[neuro:zelula bipolarrei]] pasatzen diete (luzapen bat kono/bastoietara, bestea [[neuro:zelula ganglionarretara]]).',
          beat: 3,
          notes: ['w24/3.1/p4/s8'],
        },
        {
          head: 'Daltonismoa eta Ishihara laminak',
          text: 'Kono mota ezberdinak daude kolore-uhinak hartzeko. Kono familia bat galtzen bada, [[k:daltonismoa]] agertzen da (ohikoenak [[k:gorri-berde]] diskromatopsiak); probak [[k:Ishihara laminen]] bidez egiten dira.',
          beat: 4,
          notes: ['w24/3.1.1/p4/s1-s2', 'w24/3.1.1/p5/s1'],
        },
      ],
      exam: [
        '6. hilabetea, kanpoko neuroblasto geruza → konoak (koloreak, egunez, 3 familia) eta bastoiak (zuri-beltz, gauez).',
        'Erretina ere gardena (argiak zeharkatzen du); sinapsia: foto-hartzaileak → zelula bipolarrak → zelula ganglionarrak.',
        'Kono familia bat galduta → daltonismoa (gorri-berde ohikoena; Ishihara laminak).',
      ],
      ask: [
        ['Zein da bastoien eta konoen arteko desberdintasun funtzionala?', 'Bastoiek zuri-beltzez eta gauez (argi gutxirekin) ikusteko; konoek koloreak eta egunez (3 familia: urdin, gorri, berde).'],
        ['Zergatik izan behar du erretinak berak gardena?', 'Argiak erretina osoa zeharkatu behar duelako atzealdean (pigmentu epitelioari lotuta) dauden foto-hartzaileetara heltzeko.'],
      ],
      figures: [
        { file: 'irudia-14.jpg', caption: 'Erretinaren geruzak: argi-uhinen eta prozesamenduaren noranzkoak, pigmentu-epitelioa, konoak eta bastoiak, zelula bipolarrak eta ganglionarrak.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-31', recap: 'r-31' },

    // ——————————————————————————————— 3.2 · 3.2.1 ———————————————————————————————
    {
      kind: 'slide',
      id: 'koroidea',
      section: '3.2.1',
      title: 'Ubea: koroidea (geruza baskularra)',
      stage: 'koroidea',
      lead: '[[crest:Ubea]] tarteko geruza baskularra da: atzeko [[n:7/8]]ak [[crest:koroidea]] dira, eta haren funtzio nagusia [[neuro:erretina]] inguratu eta [[k:odoleztatzea]] da.',
      steps: [
        {
          head: 'Ubearen atzeko 7/8ak',
          text: 'Ubeak atal ezberdinak ditu (koroidea, gorputz ziliarra eta irisa): atzeko [[n:zazpi zortzirenak]] [[crest:koroidea]] dira.',
          beat: 0,
          notes: ['w24/3.2.1/p3/s1'],
        },
        {
          head: 'Geruza baskularra: erretina odoleztatu',
          text: 'Batez ere [[k:odol-hodiz]] eratutako geruza baskularra da ([[meso:mesodermoaren eratorria]] / [[crest:gandorra]]). Funtzio nagusia: [[neuro:erretina]] inguratzea, erretina bera [[k:odoleztatzeko]].',
          beat: 1,
          notes: ['w24/3.2.1/p3/s2-s4'],
        },
        {
          head: 'Muskulu ziliarren funtzioa',
          text: 'Ubearen aurreko aldean, [[crest:muskulu ziliarrek]] [[ecto:kristalinoaren makurdura]] aldatzen dute enfokatzeko.',
          beat: 2,
          notes: ['w24/3.2.1/p4/s1'],
        },
      ],
      exam: [
        'Ubea (tarteko geruza) = koroidea (atzeko 7/8, baskularra, erretina odoleztatu) + gorputz ziliarra + irisa.',
      ],
      ask: [
        ['Ubearen zer zati da koroidea eta zer funtzio du?', 'Atzeko 7/8ak; geruza baskularra da eta erretina inguratu eta odoleztatzen du.'],
      ],
      figures: [
        { file: 'irudia-1.jpg', caption: 'Koroidea (tarteko geruza baskularra) erretinaren eta esklerotikaren artean.' },
      ],
    },

    // ——————————————————————————————— 3.2.2 ———————————————————————————————
    {
      kind: 'slide',
      id: 'irisa',
      section: '3.2.2',
      title: 'Irisa eta begi ninia',
      stage: 'irisa',
      lead: '[[crest:Irisa]] ikusmen koparen muturretan eratzen da (begiaren koloredun zatia); erdiko zuloa [[k:begi ninia]] da, eta [[neuro:irisaren muskulu autonomoek]] argiaren arabera zabaldu edo estutzen dute.',
      steps: [
        {
          head: 'Begiaren koloredun zatia',
          text: 'Ubearen, muskulu ziliarren eta erretinaren kanpoko geruzaren aurrealdean [[crest:irisa]] garatzen da [[u:pigmentuekin]]: kanpotik ikusten dugun begiaren koloredun zatia.',
          beat: 0,
          notes: ['w24/3.2.2/p3/s1'],
        },
        {
          head: 'Erdiko zuloa: begi ninia',
          text: 'Irisak erdialdean duen zuloa [[k:begi ninia]] da: argi izpiak sartzeko balio du.',
          beat: 1,
          notes: ['w24/3.2.2/p3/s2'],
        },
        {
          head: 'Koparen muturretan · kristalinoa atzean',
          text: 'Irisa [[neuro:ikusmen koparen muturretan]] eratzen da, kristalinoaren inguruan; [[ecto:kristalinoa]] begi niniaren atzean kokatzen da.',
          beat: 2,
          notes: ['w24/3.2.2/p3/s3-s5'],
        },
        {
          head: 'Irisaren muskulu autonomoak',
          text: 'Irisean [[neuro:muskulu autonomoak]] daude (nerbio-sistema autonomoak kontrolatuak), izpi-kontzentrazioa erregulatzeko. Irisa uzkurtzean ninia zabaldu eta hedatzean estutu: [[k:ninia ez da mugitzen, muskuluak baizik]].',
          beat: 3,
          notes: ['w24/3.2.2/p4/s1-s3'],
        },
        {
          head: 'Argi gutxi → dilatatu · argi asko → uzkurtu',
          text: 'Argi kopuruak eragiten du (enfokatzen laguntzeko): argi gutxirekin begi ninia [[k:dilatatzen]] da (argi gehiago pasatzeko); argi askorekin [[k:uzkurtzen]] da.',
          beat: 4,
          notes: ['w24/3.2.2/p4/s4-s6'],
        },
        {
          head: 'Zergatik ikusten da beltza begi ninia',
          text: '[[u:Begi ninia gune beltz bat bezala ikusten da, zulo bat den arren, argi uhin mota guztiak hartzen dituelako (espazioko zulo beltz bat bezala).]]',
          beat: 4,
          notes: ['w24/3.2.3/p9/s1'],
        },
      ],
      exam: [
        'Irisa: ikusmen koparen muturretan, kristalinoaren inguruan; erdiko zuloa = begi ninia.',
        'Irisaren muskuluak autonomoak (ninia ez da mugitzen, muskuluak baizik): argi gutxi → dilatatu · argi asko → uzkurtu.',
      ],
      ask: [
        ['Non eratzen da irisa eta non dago kristalinoa?', 'Irisa ikusmen koparen muturretan; kristalinoa begi niniaren atzean.'],
        ['Nola erantzuten du begi niniak argi gutxi edo asko dagoenean?', 'Argi gutxirekin dilatatzen da (argi gehiago pasatzeko); argi askorekin uzkurtzen da.'],
      ],
      figures: [
        { file: 'irudia-6.jpg', caption: '9. astea: irisa, begi-ninia, kristalinoaren euspen-lotailua, koroidea, esklerotika eta kornea.' },
      ],
    },

    // ——————————————————————————————— 3.2.3 ———————————————————————————————
    {
      kind: 'slide',
      id: 'gorputz-ziliarra',
      section: '3.2.3',
      title: 'Gorputz ziliarra, muskuluak eta erretina itsua',
      stage: 'gorputz-ziliarra',
      lead: 'Irisaren eta koroidearen mugan [[crest:gorputz ziliarra]] ([[k:humore urtsua]]) eta [[crest:muskulu ziliarra]] ([[k:euspen lotailua]]). Erretinaren aurreko [[n:1/5]]a [[neuro:erretina itsua]] da.',
      steps: [
        {
          head: 'Gorputz ziliarra eta muskulu ziliarra',
          text: 'Irisaren eta koroidearen mugan hatz formako egiturak eratzen dira: [[crest:gorputz ziliarra]] [[u:(humore urtsua ekoiztu)]] eta [[u:bertan kokatzen den]] [[crest:muskulu ziliarra]].',
          beat: 0,
          notes: ['w24/3.2.3/p3/s1'],
        },
        {
          head: 'Kristalinoaren euspen lotailua',
          text: 'Muskulu ziliarretik kristalinora soka ezberdinez eratutako [[k:euspen lotailua]] doa: kristalinoa mugitzeko eta [[k:enfokatzeko]].',
          beat: 1,
          notes: ['w24/3.2.3/p3/s2-s3'],
        },
        {
          head: 'Tiratu → argaldu · gutxiago tiratu → kurbadura ↑',
          text: 'Muskulu ziliarrek lotailuetatik tiratzean kristalinoa [[k:argaldu]] egiten da; gutxiago tiratzean kristalinoaren [[k:kurbadura handitzen]] da.',
          beat: 2,
          notes: ['w24/3.2.3/p3/s4'],
        },
        {
          head: 'Humore urtsua: atzeko → aurreko ganbara',
          text: '[[crest:Gorputz ziliarrak]] [[k:humore urtsua]] ekoizten du: atzeko ganbarara pasatzen da eta, begi niniaren bidez, aurreko ganbarara.',
          beat: 3,
          notes: ['w24/3.2.3/p4/s1-s2'],
        },
        {
          head: 'Berxurgapena eta muskulu ziliar begetatiboa',
          text: 'Ertzetan berxurgatzen da zain sistemara (likido zefalorrakideoa bezala); ondo ez badoa (normalean berxurgapen faltagatik) [[k:glaukoma]]. Muskulu ziliarrak nerbio sistema [[k:begetatiboak]] mugitzen ditu (ez borondatez).',
          beat: 4,
          notes: ['w24/3.2.3/p4/s3-s5'],
        },
        {
          head: 'Kanpoko muskuluak vs barneko muskuluak',
          text: '[[meso:Kanpoko muskuluak]] borondatezkoak dira eta esklerotikan txertatzen dira (garezurreko nerbioek inerbatuta). [[neuro:Barneko muskuluak]] autonomoak (sinpatiko + parasinpatikoa): begi niniaren [[neuro:muskulu zabaltzailea eta esfinterra]], biak [[neuro:neuroektodermotik]].',
          beat: 5,
          notes: ['w24/3.2.3/p5/s1-s3'],
        },
        {
          head: 'Erretina itsua (1/5) vs ikusmen erretina (4/5)',
          text: 'Erretinak [[n:2]] atal ditu: aurreko [[n:1/5]] [[neuro:erretina itsua]] (ez funtzionala, [[k:zelula ganglionarrik ez]]); atzeko [[n:4/5]] [[neuro:ikusmen erretina]] (funtzionala, zelula ganglionarrekin).',
          beat: 6,
          notes: ['w24/3.2.3/p6/s1', 'w24/3.2.3/p7/s1-s2', 'w24/3.2.3/p8/s1'],
        },
      ],
      exam: [
        'Gorputz ziliarra → humore urtsua (atzeko ganbara → ninia → aurrekoa → ertzetan zain sistemara).',
        'Muskulu ziliarra (begetatiboa) + euspen lotailua: tiratu → argaldu; gutxiago → kurbadura handiago.',
        'Begi niniaren zabaltzailea eta esfinterra: autonomoak, neuroektodermotik. Erretina itsua = aurreko 1/5 (ganglionarrik ez).',
      ],
      warn: [
        {
          text: 'Apunteek «bikonkabo izatera bueltatuko da» diote kristalinoaz; kristalinoa lente bikonbexua da (bi aurpegiak ganbilak).',
          notes: ['w24/3.2.3/p3/s4'],
        },
        {
          text: 'Apunteek «III./IV./V. bikote kranealek» diote begiaren kanpoko muskuluentzat; begia mugitzen duten bikoteak III., IV. eta VI.a dira (V.a trigeminoa da).',
          notes: ['w24/3.2.3/p5/s1'],
        },
      ],
      ask: [
        ['Zer jatorri dute begi niniaren muskulu zabaltzaileak eta esfinterrak?', 'Neuroektodermoa (eta nerbio sistema autonomoak kontrolatzen ditu).'],
        ['Zergatik ez da funtzionala erretina itsua eta zer zati hartzen du?', 'Aurreko 1/5 da eta ez du zelula ganglionarrik.'],
      ],
      figures: [
        { file: 'irudia-10.jpg', caption: 'Gorputz ziliarra, muskulu ziliarra, kristalinoaren euspen-lotailua, irisa, aurreko eta atzeko ganbarak eta Schlemm hodia.' },
        { file: 'irudia-17.jpg', caption: 'Histologia: erretina itsua, ikusmen-erretina, irisa, kornea, aurreko ganbara eta kristalinoaren zuntz sekundarioak.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-32', recap: 'r-32' },

    // ——————————————————————————————— 3.3 ———————————————————————————————
    {
      kind: 'slide',
      id: 'esklerotika',
      section: '3.3',
      title: 'Esklerotika eta kornea',
      stage: 'esklerotika',
      lead: '[[crest:Esklerotika]] kanpoko geruza gogorrena da ([[k:exoeskeletoa]], begiaren atal zuria); aurreko atal gardena [[ecto:kornea]] da, [[k:odoleztatu gabea]] (transplanteetan errefusik ez).',
      steps: [
        {
          head: 'Kanpoko geruza gogorrena: babesa',
          text: '[[crest:Esklerotika]] begiaren geruzarik gogorrena da [[u:(fibrosoa)]], [[k:exoeskeleto]] funtzioarekin (babesa). Begiaren [[k:atal zuria]] da [[u:(ez gardena)]], begi osoaren inguruan.',
          beat: 0,
          notes: ['w24/3.3/p3/s1-s2'],
        },
        {
          head: 'Aurreko atal gardena: kornea',
          text: 'Aurrealdean argia pasatzeko gardena da: [[ecto:kornea]] (esklerotikaren atal gardena). [[u:Hasieran geruza opakoa da eta gero finduz doa.]]',
          beat: 1,
          notes: ['w24/3.3/p3/s3-s4'],
        },
        {
          head: 'Odoleztatu gabea → errefusik ez',
          text: 'Kornea [[k:ez dago odoleztatuta]]: oso garrantzitsua da [[k:transplanteetan]], [[k:errefusik]] gertatzen ez delako.',
          beat: 2,
          notes: ['w24/3.3/p3/s5'],
        },
        {
          head: 'Kornearen jatorria',
          text: '[[u:Kornea esklerotikaren atala izanik gandor neuraleko zeluletatik ateratzen da, baina aurrean dagoenez azaleko ektodermotik ere etorriko da (EZ mesodermotik).]]',
          beat: 2,
          notes: ['w24/3.3/p4/s1'],
        },
      ],
      exam: [
        'Esklerotika = kanpoko geruza gogorrena (exoeskeletoa, atal zuria); aurrean gardena = kornea.',
        'Kornea ez dago odoleztatuta → transplanteetan errefusik ez.',
      ],
      ask: [
        ['Zergatik ez du kornearen transplanteak errefusik ematen?', 'Kornea ez dagoelako odoleztatuta.'],
      ],
      figures: [
        { file: 'irudia-1.jpg', caption: 'Esklerotika begi osoaren inguruan eta kornea aurrealdean.' },
      ],
    },

    // ——————————————————————————————— 3.3.1 ———————————————————————————————
    {
      kind: 'slide',
      id: 'arteria-hialoidea',
      section: '3.3.1',
      title: 'Arteria hialoidea eta gorputz beirakara',
      stage: 'arteria-hialoidea',
      lead: '[[x:Arteria hialoidea]] desagertzean [[k:hodi hialoidea]] geratzen da [[k:gorputz beirakarean]]; humore beirakarak erretina koroidearen kontra mantentzen du.',
      steps: [
        {
          head: 'Hasieran: arteria hialoidea',
          text: 'Hasieran kristalinoa odoleztatzeko [[meso:arteria hialoidea]] zegoen, begia erditik zeharkatuz.',
          beat: 0,
          notes: ['w24/3.3.1/p3/s1'],
        },
        {
          head: 'Desagertu → hodi hialoidea',
          text: '[[x:Arteria hialoidea]] desagertzen da, eta gai gelatinakaran haren marka geratzen da: [[k:hodi hialoidea]], kristalinoaren eta erretinaren arteko [[k:gorputz beirakarean]].',
          beat: 1,
          notes: ['w24/3.3.1/p3/s1-s2'],
        },
        {
          head: 'Ordezkoak: erretinaren erdiko hodiak',
          text: 'Arteria hialoideak begia erditik zeharkatzen zuen; [[meso:erretinaren erdiko arteria eta zainak]], berriz, nerbioaren barnetik sartu eta [[k:erretinaren gainetik]] adarkatzen dira.',
          beat: 2,
          notes: ['w24/6/p4/s2'],
        },
        {
          head: 'Humore beirakara: erretina koroidearen kontra',
          text: 'Begi barnean [[k:humore beirakara]] (gai gelatinotsua) sortzen da: [[neuro:erretina]] [[crest:koroidearen kontra]] mantentzen du, ondo odoleztatzeko.',
          beat: 3,
          notes: ['w24/3.3.1/p4/s1-s2'],
        },
        {
          head: 'Erretinaren desprendimendua',
          text: 'Istripu baten ondorioz erretina koroidetik askatzen bada, [[k:erretinaren desprendimendua]] gertatzen da: konpondu ezean, zati hori odoleztatu gabe gelditu eta [[k:hil]] egingo da.',
          beat: 4,
          notes: ['w24/3.3.1/p4/s3'],
        },
      ],
      exam: [
        'Arteria hialoidea desagertu → hodi hialoidea (marka) gorputz beirakarean.',
        'Humore beirakarak erretina koroidearen kontra mantentzen du; askatzean → erretinaren desprendimendua (odoleztapenik gabe hil).',
      ],
      ask: [
        ['Zer da hodi hialoidea eta non dago?', 'Arteria hialoidea desagertzean utzitako marka, kristalinoaren eta erretinaren arteko gorputz beirakarean.'],
        ['Zergatik hiltzen da koroidetik askatutako erretina zatia?', 'Koroideak ezin duelako odoleztatu kontakturik gabe.'],
      ],
      figures: [
        { file: 'irudia-5.jpg', caption: 'A–D: arteria hialoidea desagertuz hodi hialoidea eta erretinaren erdiko arteria eratzen; gorputz beirakara.' },
      ],
    },

    // ——————————————————————————————— 3.3.2 ———————————————————————————————
    {
      kind: 'slide',
      id: 'kornea',
      section: '3.3.2',
      title: 'Kornea eta aurreko ganbararen eraketa',
      stage: 'kornea',
      lead: 'Kristalinoaren aurreko [[meso:mesenkima]] [[k:bakuolizazioz (apoptosia)]] zulatzean [[meso:aurreko ganbara]] sortzen da; [[x:begi-niniaren mintza]] endekatzean, argiaren bidea libre geratzen da.',
      steps: [
        {
          head: 'Bakuolizazioa (apoptosia)',
          text: 'Kornea ez ezik, kristalinoaren aurreko [[meso:mesenkima]] ere gardentzen da. Mesenkima zulatu eta [[k:bakuolizazioa (apoptosia)]] hasten da: hutsune txikia, [[meso:aurreko ganbararen hasikina]].',
          beat: 0,
          notes: ['w24/3.3.2/p3/s1-s2'],
        },
        {
          head: 'Aurreko ganbara osatzen da',
          text: 'Barrunbea handitu eta [[meso:aurreko ganbara]] osatzen da kornearen eta kristalinoaren artean. [[ecto:Kornea]] ez dago odoleztatuta → transplanteetan errefusik ez.',
          beat: 1,
          notes: ['w24/3.3.2/p3/s3-s4'],
        },
        {
          head: 'Begi-niniaren mintza',
          text: 'Garapen fase honetan, kristalinoaren aurrean [[x:begi-niniaren mintza]] dago oraindik, baina denborarekin [[x:endekatu]] egiten da.',
          beat: 2,
          notes: ['w24/3.3.2/p4/s1'],
        },
        {
          head: 'Argiaren bidea libre',
          text: 'Mintza desagertzean zuloa geratzen da, kristalinoa gardena bihurtzen da, eta egitura guztiak ([[k:kornea, aurreko ganbara, kristalinoa]]) gardenak direnez, argiaren bidea libre dago.',
          beat: 3,
          notes: ['w24/3.3.2/p4/s2-s3'],
        },
      ],
      exam: [
        'Kristalinoaren aurreko mesenkima → bakuolizazioa (apoptosia) → aurreko ganbara (kornea eta kristalinoaren artean).',
        'Begi-niniaren mintza endekatu + kristalinoa gardendu → argiaren bidea libre.',
      ],
      ask: [
        ['Nola sortzen da aurreko ganbara?', 'Kristalinoaren aurreko mesenkimaren bakuolizazioz (apoptosiz zelulak hilda).'],
        ['Zer gertatzen zaio kristalinoaren aurreko begi-niniaren mintzari?', 'Denborarekin endekatu eta desagertu egiten da, argiaren bidea libre utziz.'],
      ],
      figures: [
        { file: 'irudia-5.jpg', caption: 'A–B: aurreko ganbararen hasikina, begi-niniaren mintza eta aurreko ganbara kornearen eta kristalinoaren artean.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-33', recap: 'r-33' },

    // ——————————————————————————————— 4 ———————————————————————————————
    {
      kind: 'slide',
      id: 'ganbarak',
      section: '4',
      title: 'Begiaren hiru ganbarak eta glaukoma',
      stage: 'ganbarak',
      lead: 'Begiak [[n:3]] ganbara ditu (aurrekoa, atzekoa eta gorputz beirakararena). [[k:Humore urtsua]] gorputz ziliarretik [[k:Schlemm hodira]] doa; oreka haustean, [[k:glaukoma]].',
      notes: ['w24/4/p11/s1'],
      steps: [
        {
          head: 'Hiru ganbarak',
          text: '[[n:3]] ganbara: [[meso:aurreko ganbara]] (kornea, irisa eta kristalinoaren artean), [[k:atzeko ganbara]] (irisaren azpian, irisa eta kristalinoaren artean) eta [[k:gorputz beirakararen ganbara]] (gelatinakara, atzeko alde osoa).',
          beat: 0,
          notes: ['w24/4/p3/s1', 'w24/4/p4/s1', 'w24/4/p5/s1', 'w24/4/p6/s1'],
        },
        {
          head: 'Humore urtsuaren bidea',
          text: 'Aurreko eta atzeko ganbarak [[k:humore urtsuz]] beteta daude (etengabe ekoiztu eta xurgatu): [[crest:gorputz ziliarretik]] atzeko ganbarara, eta [[k:begi ninia]] zeharkatuz aurreko ganbarara.',
          beat: 1,
          notes: ['w24/4/p7/s1-s2'],
        },
        {
          head: 'Xurgapena: Schlemm hodia',
          text: 'Kornearen oinaldean dagoen [[k:Schlemm hoditik]] zain-sistemara xurgatzen da humore urtsua, oreka mantentzeko.',
          beat: 2,
          notes: ['w24/4/p8/s1'],
        },
        {
          head: 'Glaukoma: presioa ↑ → zelula ganglionarrak hil',
          text: '[[k:Glaukoma]] gaixotasun [[k:hereditarioa]] da: ekoizpen/xurgapen oreka haustean begi barneko presioa igotzen da → gorputz beirakarak erretinaren aurka presioa egin → [[neuro:zelula ganglionarrak]] hil (ez dira erregeneratzen) → itsumen eremua, ikusmen-galera errekuperaezina.',
          beat: 3,
          notes: ['w24/4/p9/s1-s5'],
        },
        {
          head: 'Prebentzioa eta ebakuntza',
          text: 'Kaltetutakoa ezin da errekuperatu, baina [[k:ebakuntzak]] egiten dira (hodiak irekiz). Familian aurrekariak daudenean presioa aldizka neurtzea ezinbestekoa da tratamendu prebentiboa garaiz jartzeko.',
          beat: 4,
          notes: ['w24/4/p10/s1-s3'],
        },
      ],
      exam: [
        '3 ganbara: aurrekoa (kornea–irisa–kristalinoa) · atzekoa (irisaren azpian) · gorputz beirakararena (atze osoa).',
        'Humore urtsua: gorputz ziliarra → atzeko ganbara → begi ninia → aurreko ganbara → Schlemm hodia (zain sistema).',
        'Glaukoma (hereditarioa): presioa ↑ → zelula ganglionarrak hil (ez dira erregeneratzen) → itsumen eremua.',
      ],
      warn: [
        {
          text: 'Apunteek «Begiaren aurrekaldean 3 ganbara daude» diote, baina hirugarrena (gorputz beirakararena) atzeko alde osoa betetzen duen ganbara da.',
          notes: ['w24/4/p3/s1'],
        },
      ],
      ask: [
        ['Non ekoizten eta non xurgatzen da humore urtsua?', 'Gorputz ziliarrean ekoizten da, eta kornearen oinaldeko Schlemm hodian xurgatzen da zain-sistemara.'],
        ['Zein zelula hiltzen dira glaukoman eta zergatik da galera errekuperaezina?', 'Erretinako zelula ganglionarrak; neuronak direnez, ez dira erregeneratzen.'],
      ],
      figures: [
        { file: 'irudia-10.jpg', caption: 'Aurreko ganbara (berdea), atzeko ganbara (horia), gorputz ziliarra eta Schlemm hodia kornearen oinaldean.' },
      ],
    },

    // ——————————————————————————————— 5 ———————————————————————————————
    {
      kind: 'slide',
      id: 'betazalak',
      section: '5',
      title: 'Betazalak eta pigmentu geruza',
      stage: 'betazalak',
      lead: '[[ecto:Betazalak]] kornearen aurreko larruazaleko [[n:bi]] tolespenetatik sortzen dira: [[n:10. astean]] batuta daude eta [[n:26. astean]] berriro irekitzen dira.',
      steps: [
        {
          head: 'Bi tolespen larruazalean',
          text: '[[ecto:Betazalak]] kornearen aurrekaldean eratzen dira, larruazalean [[u:(azaleko ektodermoan)]]: mutur bietatik [[n:bi tolespen]] hazten dira (goian eta behean).',
          beat: 0,
          notes: ['w24/5/p3/s1'],
        },
        {
          head: '10. astea: betazalak batuta',
          text: 'Betazalak luzatuz doaz, eta [[n:10. astean]] [[k:batuta]] daude [[u:(begia itxiz)]].',
          beat: 1,
          notes: ['w24/5/p3/s2'],
        },
        {
          head: '26. astea: berriro irekita',
          text: '[[n:26. astean]] berriro [[k:irekitzen]] dira betazalak, eta hortik aurrera umekiak begiak zabalik izango ditu.',
          beat: 2,
          notes: ['w24/5/p3/s3'],
        },
        {
          head: 'Pigmentodun epitelioa eta albinoak',
          text: '[[neuro:Pigmentodun epitelioak]] gehiegizko argia hartzen du hobeto enfokatzeko. [[k:Albinoek]] pigmenturik ez dutenez, ezin dute gehiegizko argia erregulatu eta betaurreko ilunak behar dituzte.',
          beat: 3,
          notes: ['w24/5/p4/s1-s2'],
        },
      ],
      exam: [
        'Betazalak (larruazala / azaleko ektodermoa): 2 tolespen → 10. astean batuta → 26. astean berriro irekita.',
        'Pigmentu epitelioak gehiegizko argia hartzen du; albinoek ezin dute erregulatu (betaurreko ilunak).',
      ],
      ask: [
        ['Noiz batzen dira eta noiz irekitzen dira berriro betazalak?', '10. astean batuta daude; 26. astean berriro irekitzen dira.'],
        ['Zergatik behar dituzte albinoek betaurreko ilunak?', 'Pigmentodun epitelioan pigmenturik ez dutenez, ezin dutelako gehiegizko argia erregulatu.'],
      ],
      figures: [
        { file: 'irudia-4.jpg', caption: 'Histologia: goiko eta beheko betazalak, kornea, kristalinoa, irisa, esklerotika, koroidea eta nerbio-erretina.' },
        { file: 'irudia-5.jpg', caption: 'C irudian: betazalak fusionatuta (10. astea).' },
      ],
    },

    // ——————————————————————————————— 6 ———————————————————————————————
    {
      kind: 'slide',
      id: 'ikusmen-nerbioa',
      section: '6',
      title: 'Ikusmen nerbioa (II)',
      stage: 'ikusmen-nerbioa',
      lead: '[[neuro:Ikusmen pedikuluan]] [[neuro:zelula ganglionarren axoiak]] batzean [[neuro:ikusmen nerbioa (II)]] eratzen da; [[x:arteria hialoidearen]] tokian [[meso:erretinaren erdiko arteria eta zaina]] geratzen dira.',
      steps: [
        {
          head: 'Hasierako pedikulua: ildo koroidea + a. hialoidea',
          text: '[[neuro:Ikusmen nerbioa]] [[neuro:ikusmen koparen pedikuluan]] eratzen da. Hasieran pedikuluak [[k:ildo koroidea]] eta barnean [[meso:arteria hialoidea]] zituen, axoi gutxi batzuz inguratuta.',
          beat: 0,
          notes: ['w24/6/p3/s3-s4'],
        },
        {
          head: 'Zelula ganglionarren axoiak → II. bikotea',
          text: '[[neuro:Zelula ganglionarren axoiak]] batuta pasatzen dira burmuinerantz ikusmen informazioa eramateko: [[k:ikusmen nerbioa (II. bikote kraneala)]].',
          beat: 1,
          notes: ['w24/6/p3/s1-s2'],
        },
        {
          head: 'Axoiak ugaritu → geruzak fusionatu',
          text: 'Zelula ganglionarrak garatu ahala gero eta axoi gehiago agertzen dira (barneko geruza handituz): kanpoko eta barneko geruzak [[k:fusionatu]] eta axoiez betetzen dira.',
          beat: 2,
          notes: ['w24/6/p4/s1'],
        },
        {
          head: 'Erretinaren erdiko arteria eta zaina',
          text: '[[x:Arteria hialoidea]] desagertzean haren tokitik [[meso:erretinaren erdiko arteria]] (arteria zentrala) eta [[meso:erretinaren erdiko zaina]] pasatzen dira nerbioaren barnetik, eta begia zeharkatu gabe [[k:erretinaren gainetik]] adarkatzen dira.',
          beat: 3,
          notes: ['w24/6/p4/s1-s2'],
        },
      ],
      exam: [
        'Ikusmen nerbioa (II. bikote kraneala) = zelula ganglionarren axoiak, ikusmen pedikuluan.',
        'Axoiak ugaritzean pedikuluaren bi geruzak fusionatu; arteria hialoidearen tokian erretinaren erdiko arteria eta zaina (erretinaren gainetik adarkatzen).',
      ],
      ask: [
        ['Nondik eta zein zelulen axoiekin eratzen da ikusmen nerbioa?', 'Ikusmen koparen pedikuluan, erretinako zelula ganglionarren axoiak batzean (II. bikote kraneala).'],
        ['Zein hodi pasatzen dira ikusmen nerbioaren barnetik arteria hialoidea desagertzean?', 'Erretinaren erdiko arteria eta erretinaren erdiko zaina.'],
      ],
      figures: [
        { file: 'irudia-7.jpg', caption: 'Ikusmen pedikuluaren zeharkako ebaketak: ildo koroidea eta a. hialoidea → nerbio-zuntzak ugaritu → ikusmen nerbioa eta erretinaren erdiko arteria eta zaina.' },
      ],
    },
    { kind: 'recap', id: 'errepasoa-46', recap: 'r-46' },
  ],
};
