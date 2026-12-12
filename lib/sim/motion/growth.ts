// The diagram of the diaphragm is played at t / FATE.at (0.86). The
// intervals below are in the outer clock, just like headings and notes.
export const growthActions = {
  '5/iraupena/2': [0.215, 0.37, 'Zein egunetan hasten da goiko kontaketa?', 'Azken hilekoaren lehen egunean. Hortik erditzeko aurreikusitako egunera 40 aste zenbatzen dira.'],
  '5/iraupena/3': [0.42, 0.601, 'Zergatik heltzen dira bi barrak egun berera, batek bi aste gutxiago baditu?', 'Bigarren kontaketa ernalkuntzan hasten da, eskema honetan bi aste geroago. 38 aste edo 266 egun dira.'],
  '5/iraupena/4': [0.62, 0.765, 'Non hasten da fetu aroa beheko eskalan?', 'Ernalkuntzatik kontatuta 9. astean hasten da, enbrioi aroaren ondoren.'],
  '5/buruaren-proportzioa/1': [0.015, 0.205, 'Bi neurketak vertexean hasten dira. Non amaitzen da bakoitza?', 'Urdina koxixean eta laranja orpoan. Bigarrenak hanken luzera ere hartzen du kontuan.'],
  '5/buruaren-proportzioa/2': [0.24, 0.35, 'Zenbat buru sartzen dira vertexetik orpora 3. hilabetean?', 'Bi inguru. Buruak luzera osoaren ia erdia hartzen du.'],
  '5/buruaren-proportzioa/3': [0.52, 0.63, 'Zer aldatu da 3. hilabetetik 5.era?', 'Gorputzaren gainerako atalak azkarrago hazi dira. Orain buruak luzera osoaren herena hartzen du.'],
  '5/buruaren-proportzioa/4': [0.80, 0.96, 'Buruaren altuera orporaino errepikatuz, zenbat zati ateratzen dira jaioberrian?', 'Lau. Buruaren proportzioa txikitu da, buruak hazten jarraitu arren.'],
  '5/hirugarren-hilabetea/5': [0.6, 0.697, 'Zer betetzen ari da zilborrestearen hasierako zatia?', 'Heste lakioak. Barrunbe abdominalean leku gutxi dutenez, zilborrestera irteten dira.'],
  '5/hirugarren-hilabetea/6': [0.74, 0.83, 'Zergatik txikitzen da zilborresteko goragunea?', 'Abdomenak leku gehiago du orain. Heste lakioak barrura itzuli dira 12. asterako.'],
  '7/diafragma-eraketa/2': [0.1204, 0.21, 'Zein mailatan agertzen dira lehen muskulu zelulak?', 'Lepo mailan, septum transversumaren mesenkiman. Begiratu ondoko ornoei.'],
  '7/diafragma-eraketa/3': [0.258, 0.35, 'Zein hiru mailatatik datoz nerbio frenikoaren zuntzak?', 'C3, C4 eta C5 mailetatik. Zuntzak elkartu eta septumera iristen dira.'],
  '7/diafragma-eraketa/4': [0.4042, 0.516, 'Nerbio frenikoaren zein mutur mantentzen da leku berean?', 'Lepoko sustraiak bere mailan geratzen dira. Septuma jaistean beste muturra harekin batera jaisten da eta nerbioa luzatu egiten da.'],
  '7/diafragma-heldua/7': [0.842, 0.925, 'Nola banatzen da hasierako barrunbe bakarra?', 'Diafragmak abdomena eta toraxa bereizten ditu. Toraxean perikardio barrunbe bat eta bi pleura barrunbe geratzen dira.'],
} as const;

export const growthQuestions = {
  '5/laugarren-bosgarren/3': ['Zein ile mota bereizten da azalaren gainean?', 'Lanugoa, gorputza estaltzen duen ile fina. Bekainak eta buruko ilea ere bereizten hasten dira.'],
  '5/azken-hilabeteak/3': ['Zer alde dago gorputzaren itxuraren eta organoen heldutasunaren artean?', 'Gorputzaren forma dagoeneko bereizten da, baina arnas aparatuak eta nerbio sistema zentralak heltzen jarraitu behar dute.'],
  '5/azken-hilabeteak/4': ['Zein ezaugarri ikusten duzu oraindik 7. hilabeteko fetuan?', 'Gorputza oraindik argala da. Azal azpiko gantz gehiago pilatzean biribilduko da.'],
  '7/zeloma/6': ['Zerk eraman du bihotza zelomaren goiko aldera?', 'Buruaren tolespenak. Begiratu bihotzak aurreko hestearekiko duen kokapenari.'],
  '7/septum-transversum/4': ['Zeri lotzen zaio trenkada alde bakoitzean?', 'Aurrean eta alboetan gorputzaren paretari. Atzean, hestegorriaren inguruko mesenkimari.'],
  '7/peritoneo-barrunbea/1': ['Zerk lotzen du hestea atzeko paretarekin?', 'Mesenterioak. Jarraitu errai orriari hestea inguratzen duen tokitik atzeko paretaraino.'],
  '7/peritoneo-barrunbea/4': ['Zein tolesek eusten die hestetik sortutako organoei?', 'Mesenterioak. Peritoneoaren bi orriak organotik paretara itzultzen dira.'],
  '7/peritoneo-barrunbea/5': ['Zer dago paretako peritoneoaren atzean?', 'Giltzurrunak, aorta eta beheko kaba zaina. Peritoneoaren atzean egon dira hasieratik.'],
  '7/peritoneo-barrunbea/7': ['Non geratzen da peritoneo barrunbetik kanpoko espazioa?', 'Atzeko paretaren eta paretako peritoneoaren artean. Abdomenaren barruan dago.'],
  '7/peritoneo-barrunbea/8': ['Nola bereiziko dituzu bi organo retroperitoneal motak?', 'Begiratu hasieran mesenterioa zuten. Sekundarioki retroperitonealek bazuten eta galdu dute. Primarioek ez dute izan.'],
  '7/pleura-perikardioa/2': ['Zein hiru barrunbe bereiziko dira toraxean?', 'Bihotzaren inguruko perikardio barrunbea eta birika bakoitzaren inguruko pleura barrunbe bana.'],
  '7/pleura-perikardioa/7': ['Pleura orrietatik zein dago birikari itsatsita?', 'Errai pleura. Paretako pleurak toraxaren barneko pareta estaltzen du.'],
  '7/pleura-perikardioa/8': ['Zein orrik jarraitzen dio bihotzaren gainazalari?', 'Errai perikardioak. Beste orria paretakoa da. Bien artean perikardio barrunbea geratzen da.'],
  '7/pleura-perikardioa/9': ['Zer gertatzen da orrien arteko tartearekin?', 'Bi orriak ia elkarren kontra geratzen dira. Horregatik esaten da tartea espazio birtuala dela.'],
  '7/pleura-perikardioa/10': ['Zerk mugatzen du mediastinoa alboetan?', 'Bi pleura barrunbeek. Bien artean bereizten dira aurreko, bitarteko eta atzeko mediastinoak.'],
  '7/diafragma-heldua/1': ['Nondik dator kupularen erdiko hiru hostoko atala?', 'Septum transversumetik. Diafragmaren zentro tendinosoa da.'],
  '7/diafragma-heldua/5': ['Aurretik ala atzetik lotzen da gorago diafragma?', 'Aurreko lotura gorago dago. Atzeko zutabeak gerri ornoetaraino jaisten dira.'],
  '7/diafragma-heldua/6': ['Nola kokatzen dira barrunbeak kupularekiko?', 'Bi pleura barrunbeak eta perikardio barrunbea goian daude. Peritoneo barrunbea behean geratzen da.'],
} as const;
