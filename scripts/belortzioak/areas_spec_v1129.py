"""
Whole extents for the items that still lit nothing (2026-11-29): every named structure now has an outline.
Same region language as areas_spec.py, in each figure's own pixels. Merged into SPEC item by item (a plate
already in SPEC keeps its other items).

p16 · airway of the 3rd embryo (sagittal): ochre pencil = the respiratory tube, green = the oesophagus and
  stomach. 3 larynx: the ochre tube's top, down to where it passes behind the aortic arch (y≈755);
  4 trachea: from there to its division (y≈885); 5 right main bronchus: the ochre stalk from the division
  into the lung bud. 1 the nasal cavity at the choana: the dark limb right of the palate; 2 the palate: the
  pale shelf between the nasal and oral cavities. 16 thyroglossal duct: the dark strand from the thyroid down
  towards the tongue.
p06 · sagittal section (corrected 2026-11-25 audit, which had switched these four off): 12 ectoderm: the thin
  double-lined layer along the back (the pair of lines the arrow ends on, measured row by row); 9 septum
  transversum: the mesoderm plate caudal to the heart and its pericardial cavity, down to the white line
  where the yolk-sac wall begins (the arrow ends inside it); 10 chorionic cavity
  and 13 amniotic cavity: the white space each arrow ends in, rounded off where the drawing leaves it open.

p09 · the heart in frontal section: 8, 10, 11 keep areas_spec.py's outlines (the venous-valve fold beside the
  sinoatrial slit, the right AV orifice below-left of the cushion, the septum primum coming down left of it);
  12 ostium primum: the dark gap between the septum primum's free edge and the top of the cushion.

p12 · arteries and the opened right atrium of the 3rd embryo: 1 pulmonary arteries: the cut trunk (the oval
  stump on the outflow, beside the aorta) and the grey vessel the second arrow ends on, running back to the lung;
  3 left common carotid: the trunk rising from the top of the arch; 4 left subclavian: the prong beside it the 4
  points to; 10 celiac trunk: the upper of the two parallel ventral branches (the lower is the superior
  mesenteric, 11), to its split towards the stomach and spleen — areas_spec.py's line, checked not to run into 11.
  The opened right atrium (red hand-written numbers): r8 foramen ovale: the dark oval opening; r7 septum
  secundum: the thick crescent rim round its lower and left edge; r10a the superior vena cava's orifice: the
  scalloped mouth at the top; r10b the inferior vena cava's orifice: the dark slots below the oval; r9 sinus
  venosus (sinus venarum): the smooth wall between the two caval orifices.

p15 · airway of the 2nd embryo: purple = the laryngotracheal tube, green beside it the oesophagus. 1 larynx:
  the tube's cranial end, down to y≈595; 2 trachea: from there to where it divides into the lung buds (y≈668).
  5 notochord: the dark rod just ventral to the neural tube, followed column by column along the back.

p17 · the right lung: the bronchial tree is drawn inside the lobes, the stems at the hilum in brown pencil.
  6 lobar bronchi: those brown stems (to the upper and middle lobes), out to where the 6 points at the hilum;
  7 segmental bronchi: the branch each of its three arrows ends on, followed along the drawn tube (direction
  read from the pencil ridge under the tip).

p20 · gut of the 2nd embryo: 3 pharynx: the tube behind the pharyngeal pouches (4, its lateral outpockets, lit
  inside it), from its floor line up to its roof, from where the oesophagus begins to the oral cavity;
  23 thyroglossal duct: the small tube hanging from the pharyngeal floor between the arch arteries;
  15 omphalomesenteric duct: the thin tube running out along the umbilical cord; 20 urachus: the thin duct
  from the cord's root into the body; 17 cloacal membrane: the thin wall at the green cloaca's edge where its
  arrow lands; 18 urorectal septum: the darker ridge inside the cloaca, running towards that membrane.

p23 · 3 dorsal part of the pancreas: the pale, pencil-outlined lobe inside the duodenal loop beside the yellow
  ventral part (2), where the 3 points, under the vein that crosses behind it.

p24 · urogenital system of the 2nd embryo: 1 mesonephros: the whole purple ridge of tubules along the back
  wall (the 2025-11-25 audit dropped an outline of one lobule; its corpuscle, tubule and duct stay lit inside
  it); 4 ureteric bud: the inner curl budding from the mesonephric duct's end, capped by the blastema (5);
  8 urorectal septum: the hatched mesenchyme wedge between the allantois and the hindgut, down to where the 8
  points.

p25 · urogenital system and spine of the 3rd embryo. The vertebral primordia are the brown blocks along the back;
  each region's two arrows mark its first and last block, and a block between two regions goes to the nearer
  arrow (15 cervical 6 blocks, 16 thoracic 10, 17 lumbar 5, 18 sacral 5, 19 coccygeal 5, as drawn). 13
  intervertebral disc: the pale gap between the 2nd and 3rd cervical blocks where the 13 points. 8 bladder:
  the wide upper part of the purple urogenital sinus, down to where it narrows at the bladder neck (y≈1270);
  10 urethra: the narrow part from there to the surface; 11 external urethral orifice: its opening on the
  surface; 12 genital tubercle: the rounded projection in front of it. 1 mesonephric and 3 paramesonephric
  duct: each thin duct at the stretch its arrow ends on. 9 urachus: the duct in the base of the cord, under
  the umbilical artery. 14 diaphragm: the dark curved septum under the lung.

p26 · myotomes of the 2nd embryo (tan) round the grey head and viscera. 2 epaxial part: the dorsal band of
  every myotome, from the back's outline 170 px inwards (the depth of the dorsal column where the 2 sits, the
  epimere), followed along the whole back (P26_EPAXIAL, the outline offset by build-time measurement);
  3 hypaxial part: the rest of the myotome tissue, ventral to it, with the blades that run out to the limb
  and the diaphragm lit inside it; 1 myotome: the one segment the 1 sits on, between its two dark division
  lines, from the back to its ventral end; 4 upper-limb muscles: the converging fan of blades that ends in the
  limb's rounded outline; 5 diaphragm: the cervical blade reaching up towards the septum transversum.

p28 · cartilage skeleton of the 3rd embryo (lateral view, ventral to the right). The vertebral column is the
  scalloped band on the left; each scallop a vertebral body, the notches between them the discs. Regions by
  count (about 58 px per body): 3 cervical, the top seven bodies, down to the disc the 9 marks (C7/T1, y≈490);
  4 thoracic, those carrying ribs, down to below the last rib (y≈1210); 5 lumbar, the next five, to where the
  column passes under the pelvis; 6 sacral, under the pelvis; 7 coccyx, the tail end. 8 vertebral body: the
  one the 8 sits on, between the notches above and below it; 9 intervertebral disc: the notch line below it.
  2 ribs: the bars from the column to the ventral wall, below the scapula and right of it. Limb bones by their
  pencil outlines: 19+ the hip bone's lower lobe, where its second arrow ends; 14 the hand plate beyond the forearm; 15 femur from its round head to the knee; 16 tibia
  and 17 fibula, the upper and lower bone of the leg, split on the line between them; 18 the foot plate.
"""

import math


def ell(cx, cy, rx, ry=None):
    ry = ry or rx
    return [(round(cx + rx * math.cos(t / 24 * 2 * math.pi)), round(cy + ry * math.sin(t / 24 * 2 * math.pi))) for t in range(24)]



# p26: the back's outline thickened 170 px inwards (see the module docstring)
P26_EPAXIAL = [(179, 78), (174, 101), (166, 110), (164, 130), (153, 142), (151, 203), (138, 259), (120, 411), (115, 529), (122, 651), (135, 671), (138, 697), (151, 739), (150, 781), (171, 803), (174, 826), (190, 839), (198, 860), (205, 865), (208, 888), (231, 906), (237, 923), (258, 938), (273, 962), (335, 1019), (337, 1028), (345, 1029), (353, 1039), (371, 1048), (382, 1062), (392, 1066), (392, 1072), (403, 1073), (410, 1084), (417, 1084), (425, 1102), (452, 1107), (468, 1118), (472, 1126), (490, 1130), (494, 1138), (506, 1139), (519, 1147), (535, 1166), (551, 1167), (577, 1179), (587, 1195), (636, 1204), (641, 1210), (675, 1220), (699, 1239), (730, 1242), (827, 1268), (897, 1278), (966, 1294), (1071, 1300), (1075, 1304), (1078, 1300), (1163, 1299), (1183, 1289), (1231, 1280), (1241, 1269), (1250, 1269), (1299, 1244), (1327, 1219), (1357, 1204), (1369, 1188), (1386, 1177), (1431, 1119), (1449, 1078), (1466, 1057), (1468, 1032), (1482, 1010), (1493, 944), (1494, 840), (1488, 834), (1487, 810), (1481, 801), (1476, 763), (1443, 688), (1419, 658), (1390, 659), (1379, 678), (1385, 717), (1391, 727), (1392, 771), (1384, 787), (1386, 808), (1373, 827), (1372, 844), (1344, 844), (1336, 853), (1329, 854), (1322, 872), (1323, 917), (1317, 954), (1283, 1030), (1248, 1069), (1195, 1106), (1131, 1128), (1012, 1128), (865, 1101), (764, 1076), (624, 1014), (527, 955), (456, 900), (371, 811), (330, 744), (319, 720), (291, 605), (285, 529), (290, 428), (323, 179), (321, 130), (303, 74), (268, 71), (261, 65), (238, 63), (235, 68), (217, 67), (215, 75), (204, 75), (202, 79)]
# p26: the tan myotome tissue ventral to P26_EPAXIAL (closed over the hatching, measured once)
P26_HYPAXIAL = [[(1321, 922), (1295, 909), (1288, 892), (1274, 892), (1261, 901), (1261, 920), (1257, 927), (1227, 945), (1223, 964), (1216, 972), (1204, 972), (1193, 959), (1184, 955), (1175, 960), (1171, 974), (1185, 1009), (1186, 1026), (1203, 1047), (1201, 1075), (1189, 1084), (1178, 1076), (1171, 1033), (1164, 1024), (1151, 1018), (1127, 1035), (1117, 1034), (1111, 1026), (1104, 1001), (1102, 965), (1083, 950), (1066, 953), (1061, 965), (1065, 972), (1064, 996), (1069, 1009), (1068, 1019), (1058, 1025), (1038, 1013), (1017, 1033), (1016, 1045), (1023, 1058), (1019, 1125), (1061, 1125), (1058, 1068), (1060, 1061), (1070, 1055), (1080, 1061), (1097, 1093), (1100, 1125), (1103, 1127), (1132, 1127), (1200, 1102), (1253, 1062), (1235, 1033), (1236, 1019), (1220, 1007), (1221, 995), (1234, 988), (1243, 991), (1260, 1011), (1266, 1026), (1264, 1040), (1271, 1042), (1282, 1030), (1316, 955)], [(311, 91), (322, 129), (324, 182), (291, 425), (286, 519), (291, 598), (298, 627), (338, 633), (347, 641), (347, 656), (341, 663), (318, 665), (310, 662), (307, 668), (320, 721), (371, 810), (458, 901), (528, 955), (611, 1005), (616, 1004), (627, 990), (637, 986), (643, 988), (648, 994), (648, 1001), (637, 1016), (639, 1020), (763, 1075), (917, 1110), (929, 1103), (944, 1115), (975, 1119), (983, 1094), (982, 1072), (995, 1053), (995, 1039), (987, 1029), (980, 1027), (950, 1047), (940, 1041), (936, 1028), (921, 1026), (910, 1030), (890, 1049), (880, 1049), (874, 1044), (873, 1034), (885, 1018), (884, 988), (871, 978), (850, 983), (842, 974), (842, 961), (853, 943), (858, 915), (846, 897), (828, 894), (820, 888), (815, 854), (806, 850), (789, 850), (781, 844), (779, 833), (786, 794), (783, 781), (768, 768), (765, 748), (740, 730), (726, 730), (715, 737), (673, 818), (655, 846), (635, 858), (634, 868), (613, 905), (598, 919), (585, 942), (560, 957), (552, 957), (546, 952), (545, 944), (557, 932), (566, 904), (579, 895), (589, 878), (625, 846), (623, 832), (629, 816), (647, 806), (654, 797), (665, 767), (683, 749), (695, 722), (715, 708), (728, 684), (751, 672), (759, 650), (778, 638), (794, 611), (817, 584), (859, 578), (877, 568), (883, 554), (870, 539), (861, 539), (826, 552), (812, 544), (811, 535), (816, 529), (847, 519), (844, 498), (837, 491), (823, 492), (797, 508), (775, 511), (763, 520), (757, 533), (715, 551), (710, 565), (696, 580), (678, 584), (679, 611), (668, 621), (659, 644), (647, 651), (636, 643), (633, 620), (646, 597), (660, 582), (678, 579), (677, 548), (673, 543), (660, 541), (645, 557), (624, 562), (616, 570), (608, 594), (602, 599), (590, 600), (568, 589), (566, 561), (546, 543), (538, 539), (506, 540), (501, 534), (503, 517), (490, 489), (491, 479), (478, 468), (478, 461), (490, 446), (492, 435), (468, 409), (461, 396), (446, 383), (446, 372), (455, 352), (456, 331), (465, 314), (451, 290), (442, 283), (441, 275), (466, 258), (474, 247), (476, 234), (466, 211), (485, 189), (484, 170), (458, 139), (439, 126), (399, 114), (366, 79), (336, 77)]]


def VERT(centres):
    """Brown vertebral blocks, each grown from its centre inside a box round it."""
    return [{'ink': 'brown', 'seeds': [(x, y)], 'clip': [(x - 30, y - 24), (x + 30, y - 24), (x + 30, y + 24), (x - 30, y + 24)], 'close': 3} for x, y in centres]


SPEC = {
    'p29': {
        # the forebrain in the sagittal section too (the 4's second arrow), added to the audited outline of the tube
        '4+': [{'poly': [(682, 64), (760, 40), (860, 58), (940, 128), (965, 220), (944, 300), (884, 302), (862, 252), (800, 216), (722, 228), (684, 258)],
                'grow': 0, 'and': [{'ink': 'notwhite', 'all': True, 'min': 2000, 'grow': 0}]}],
    },
    'p28': {
        '_nest': [(3, 8), (3, 9), (4, 9)],
        3: [{'ink': 'notwhite', 'clip': [(300, 75), (365, 75), (380, 150), (395, 250), (398, 400), (398, 492), (288, 480), (286, 400), (288, 250), (292, 150)], 'all': True, 'min': 50, 'close': 5}],
        4: [{'ink': 'notwhite', 'clip': [(288, 480), (398, 492), (372, 600), (360, 700), (365, 800), (380, 880), (410, 980), (440, 1080), (475, 1150), (540, 1195), (405, 1225), (370, 1150), (345, 1060), (320, 970), (300, 880), (285, 780), (282, 680), (283, 580)], 'all': True, 'min': 50, 'close': 5}],
        5: [{'ink': 'notwhite', 'clip': [(405, 1225), (540, 1195), (600, 1215), (640, 1300), (700, 1360), (735, 1420), (720, 1455), (640, 1425), (560, 1385), (500, 1345), (450, 1290)], 'all': True, 'min': 50, 'close': 5}],
        6: [{'ink': 'notwhite', 'clip': [(720, 1455), (735, 1420), (760, 1430), (850, 1448), (845, 1482), (760, 1478)], 'all': True, 'min': 50, 'close': 5}],
        7: [{'ink': 'notwhite', 'clip': [(850, 1448), (905, 1452), (915, 1478), (845, 1482)], 'all': True, 'min': 50, 'close': 5}],
        2: [{'ink': 'notwhite', 'clip': [(380, 860), (545, 855), (545, 760), (700, 760), (790, 780), (830, 830), (820, 900), (760, 1000), (700, 1100), (620, 1190), (540, 1200), (470, 1160), (440, 1080), (410, 980), (385, 900)], 'all': True, 'min': 50, 'close': 5}],
        14: [{'ink': 'notwhite', 'clip': [(842, 515), (960, 505), (1010, 520), (1020, 600), (990, 640), (900, 640), (842, 630)], 'all': True, 'min': 50, 'close': 5}],
        15: [{'ink': 'notwhite', 'clip': [(930, 1275), (970, 1262), (1010, 1272), (1050, 1250), (1100, 1250), (1110, 1290), (1105, 1335), (1060, 1345), (1000, 1352), (950, 1345), (925, 1315)], 'all': True, 'min': 50, 'close': 5}],
        16: [{'ink': 'notwhite', 'clip': [(1110, 1250), (1150, 1240), (1190, 1232), (1220, 1225), (1225, 1280), (1200, 1292), (1160, 1310), (1112, 1330), (1110, 1290)], 'all': True, 'min': 50, 'close': 5}],
        17: [{'ink': 'notwhite', 'clip': [(1112, 1336), (1160, 1314), (1200, 1296), (1226, 1286), (1230, 1345), (1190, 1358), (1140, 1365), (1110, 1358)], 'all': True, 'min': 50, 'close': 5}],
        18: [{'ink': 'notwhite', 'clip': [(1225, 1225), (1225, 1160), (1260, 1150), (1300, 1160), (1325, 1200), (1335, 1270), (1320, 1330), (1290, 1360), (1235, 1360), (1228, 1290)], 'all': True, 'min': 50, 'close': 5}],
        8: [{'poly': [(290, 410), (395, 445), (397, 494), (292, 482)], 'grow': 0}],
        # the hip bone's lower lobe (its second arrow), added to the audited outline of the upper one
        '19+': [{'ink': 'notwhite', 'clip': [(755, 1300), (800, 1290), (850, 1300), (900, 1320), (930, 1350), (950, 1400), (960, 1440), (900, 1452), (840, 1448), (780, 1440), (755, 1400), (748, 1340)], 'all': True, 'min': 50, 'close': 5}],
        9: [{'poly': [(292, 482), (397, 494), (397, 505), (292, 492)], 'grow': 0}],
    },
    'p26': {
        '_nest': [(3, 4), (3, 5)],
        2: [{'ink': 'any', 'clip': P26_EPAXIAL, 'all': True, 'min': 300, 'close': 9}],
        3: [{'poly': ring, 'grow': 0} for ring in P26_HYPAXIAL],
        1: [{'poly': [(112, 382), (170, 386), (230, 386), (290, 402), (350, 420), (410, 428), (470, 424), (470, 452), (410, 450), (350, 446), (290, 445), (230, 431), (170, 428), (112, 404)], 'grow': 0}],
        4: [{'poly': [(450, 598), (500, 598), (560, 605), (600, 622), (612, 660), (605, 720), (585, 760), (540, 770), (480, 765), (450, 760)], 'grow': 0}],
        5: [{'poly': [(600, 560), (650, 535), (700, 512), (740, 476), (760, 478), (800, 488), (830, 496), (835, 515), (800, 528), (750, 545), (700, 562), (650, 582), (615, 600)], 'grow': 0}],
    },
    'p25': {
        '_nest': [(8, 10)],
        15: VERT([(346, 508), (304, 553), (286, 605), (277, 656), (267, 716), (262, 771)]),
        16: VERT([(258, 832), (253, 880), (260, 925), (267, 971), (273, 1011), (284, 1045), (291, 1078), (304, 1116), (317, 1148), (335, 1180)]),
        17: VERT([(353, 1205), (373, 1237), (404, 1264), (426, 1285), (457, 1318)]),
        18: VERT([(498, 1348), (526, 1362), (559, 1376), (591, 1383), (621, 1392)]),
        19: VERT([(657, 1395), (684, 1390), (713, 1390), (732, 1381), (750, 1376)]),
        13: [{'poly': [(272, 575), (314, 590), (318, 581), (276, 567)], 'grow': 0}],
        8: [{'ink': 'purple', 'seeds': [(752, 1240)], 'clip': [(735, 1190), (790, 1190), (790, 1262), (745, 1276), (735, 1276)], 'close': 5}],
        10: [{'ink': 'purple', 'seeds': [(780, 1285)], 'clip': [(745, 1276), (790, 1262), (802, 1280), (800, 1296), (775, 1294), (750, 1286)], 'close': 5}],
        11: [{'poly': ell(801, 1293, 7, 6), 'grow': 0}],
        12: [{'poly': [(805, 1222), (820, 1215), (845, 1218), (862, 1228), (865, 1242), (855, 1252), (830, 1256), (808, 1258), (798, 1245)], 'grow': 0,
             'sub': [{'ink': 'white', 'all': True, 'min': 10, 'grow': 1, 'clip': [(790, 1205), (875, 1205), (875, 1265), (790, 1265)]}]}],
        3: [{'line': [(488, 1167), (503, 1180), (515, 1189)], 'w': 8}],
        1: [{'line': [(521, 1195), (533, 1205), (547, 1214)], 'w': 8}],
        9: [{'line': [(950, 1150), (975, 1135), (1000, 1120), (1020, 1110), (1040, 1102)], 'w': 12}],
        14: [{'line': [(465, 1005), (450, 1025), (432, 1050), (419, 1072), (407, 1098)], 'w': 10}],
    },
    'p24': {
        '_nest': [(1, 2), (1, 2.1), (1, 2.2), (1, 3), (1, 6), (5, 4)],
        1: [{'ink': 'purple', 'clip': [(320, 880), (420, 900), (600, 1020), (800, 1120), (900, 1165), (900, 1262), (760, 1252), (560, 1152), (380, 1062), (320, 1000)], 'all': True, 'min': 40, 'close': 7}],
        4: [{'poly': [(905, 1192), (916, 1184), (926, 1186), (932, 1186), (940, 1194), (936, 1204), (924, 1206), (912, 1202)], 'grow': 0},
            {'poly': [(920, 1186), (924, 1189), (934, 1189), (936, 1186), (932, 1180), (924, 1180)], 'grow': 0}],
        8: [{'poly': [(925, 1010), (945, 1020), (952, 1050), (950, 1080), (935, 1095), (915, 1090), (905, 1070), (912, 1040)], 'grow': 0}],
    },
    'p23': {
        3: [{'poly': [(576, 944), (590, 937), (604, 952), (612, 966), (606, 984), (596, 998), (581, 996), (571, 976)], 'grow': 0,
             'sub': [{'ink': 'yellow', 'clip': [(598, 902), (645, 902), (645, 1006), (598, 1006)], 'seeds': [(622, 960), (615, 985)]},
                     {'ink': 'pink', 'clip': [(560, 930), (620, 930), (620, 1005), (560, 1005)], 'all': True, 'min': 10, 'grow': 1}]}],
    },
    'p20': {
        '_nest': [(3, 4)],
        3: [{'poly': [(440, 420), (500, 410), (560, 405), (620, 400), (680, 410), (740, 425), (790, 440), (812, 470), (800, 500), (770, 510), (720, 512), (660, 508), (600, 505), (540, 500), (480, 495), (440, 480)], 'grow': 0}],
        23: [{'line': [(686, 497), (676, 509), (665, 527)], 'w': 8}],
        15: [{'line': [(1060, 750), (1100, 728), (1133, 709), (1165, 694)], 'w': 8}],
        20: [{'line': [(992, 800), (1010, 792), (1024, 786), (1045, 777), (1070, 766)], 'w': 8}],
        17: [{'line': [(922, 1000), (935, 985), (948, 972), (962, 962), (975, 955)], 'w': 8}],
        18: [{'line': [(950, 998), (949, 1022), (947, 1044), (944, 1066)], 'w': 9}],
    },
    'p17': {
        6: [{'ink': 'bronze', 'clip': [(330, 568), (405, 568), (414, 620), (330, 620)], 'all': True, 'min': 15, 'close': 5},
            {'poly': [(390, 603), (414, 603), (414, 615), (390, 615)], 'grow': 0}],
        7: [{'line': [(327, 631), (329, 649), (330, 666)], 'w': 9},
            {'line': [(398, 680), (415, 688), (431, 695)], 'w': 9},
            {'line': [(364, 725), (374, 741), (383, 756)], 'w': 9}],
    },
    'p15': {
        # between the tube's two pencil walls (the purple fades towards the top)
        1: [{'poly': [(436, 546), (446, 544), (452, 565), (455, 596), (434, 596), (434, 566)], 'grow': 0}],
        2: [{'poly': [(434, 596), (455, 596), (448, 625), (440, 660), (432, 672), (410, 672), (416, 640), (426, 615)], 'grow': 0}],
        5: [{'line': [(319, 1300), (349, 1312), (379, 1324), (409, 1326), (439, 1330), (469, 1339), (499, 1354), (529, 1369), (559, 1384), (589, 1394), (619, 1408), (649, 1417), (679, 1423), (709, 1429), (739, 1436), (769, 1440), (799, 1442), (829, 1444), (859, 1445)], 'w': 10}],
    },
    'p12': {
        1: [{'ink': 'notwhite', 'seeds': [(432, 810)], 'clip': ell(432, 810, 9, 16)},
            {'line': [(398, 808), (383, 824), (367, 842), (352, 862)], 'w': 9}],
        3: [{'ink': 'rose', 'seeds': [(405, 725)], 'clip': [(390, 690), (420, 690), (420, 742), (392, 748)]}],
        4: [{'ink': 'rose', 'seeds': [(430, 727)], 'clip': [(420, 688), (450, 688), (446, 760), (421, 760)]}],
        # with its lower-right margin, where the arrow ends
        'r8': [{'poly': ell(427, 899, 22, 30), 'grow': 0}, {'poly': [(438, 922), (447, 928), (454, 936), (452, 944), (444, 942), (436, 932)], 'grow': 0}],
        'r7': [{'poly': ell(425, 902, 34, 42), 'grow': 0,
                'sub': [{'poly': ell(427, 899, 22, 30)}, {'poly': [(448, 840), (480, 840), (480, 980), (448, 980)]}, {'poly': [(360, 840), (480, 840), (480, 878), (360, 878)]}]}],
        'r10a': [{'poly': [(352, 872), (372, 862), (390, 857), (408, 860), (410, 880), (395, 892), (375, 896), (355, 890)], 'grow': 0}],
        'r10b': [{'ink': 'dark', 'seeds': [(425, 955)], 'clip': ell(424, 955, 16, 10)},
                 {'ink': 'dark', 'seeds': [(458, 1023)], 'clip': ell(458, 1024, 10, 16)}],
        'r9': [{'poly': [(356, 902), (380, 904), (390, 926), (400, 952), (413, 968), (432, 978), (440, 1000), (422, 1008), (397, 990), (370, 974), (358, 948)], 'grow': 0}],
    },
    'p09': {
        12: [{'poly': [(446, 449), (462, 451), (478, 448), (489, 451), (486, 461), (466, 460), (448, 460)], 'grow': 0}],
    },
    'p06': {
        12: [{'poly': [(159, 420), (155, 460), (157, 500), (161, 540), (165, 580), (168, 620), (169, 660), (169, 700), (166, 740), (161, 780), (157, 820), (153, 860), (149, 900), (146, 940), (142, 980), (142, 1020), (143, 1060), (144, 1100), (149, 1140), (151, 1180), (158, 1220), (166, 1260), (178, 1300), (197, 1300), (183, 1260), (174, 1220), (170, 1180), (166, 1140), (163, 1100), (161, 1060), (161, 1020), (161, 980), (163, 940), (168, 900), (172, 860), (175, 820), (179, 780), (183, 740), (185, 700), (187, 660), (184, 620), (182, 580), (177, 540), (173, 500), (171, 460), (175, 420)], 'grow': 0}],
        9: [{'poly': [(492, 626), (530, 630), (570, 624), (605, 612), (632, 598), (652, 578), (664, 556), (712, 556), (716, 598), (700, 618), (670, 638), (632, 650), (600, 654), (560, 648), (522, 648), (492, 652)], 'grow': 0,
             'sub': [{'ink': 'pink', 'clip': [(470, 480), (700, 480), (700, 660), (470, 660)], 'all': True, 'min': 20, 'grow': 1},
                     {'ink': 'white', 'clip': [(470, 480), (730, 480), (730, 670), (470, 670)], 'all': True, 'min': 20, 'grow': 1}]}],
        10: [{'ink': 'white', 'seeds': [(730, 345)], 'clip': ell(725, 345, 95, 55)}],
        13: [{'ink': 'white', 'seeds': [(750, 1275)], 'clip': [(660, 1225), (770, 1232), (830, 1270), (880, 1315), (885, 1342), (850, 1345), (800, 1320), (760, 1300), (700, 1298), (670, 1280)]}],
    },
    'p16': {
        3: [{'ink': 'olive', 'clip': [(430, 640), (480, 640), (480, 700), (462, 755), (420, 755), (430, 700)], 'seeds': [(457, 688)], 'close': 5}],
        4: [{'ink': 'olive', 'clip': [(420, 755), (462, 755), (445, 800), (430, 885), (385, 885), (390, 800)], 'seeds': [(411, 826)], 'close': 5}],
        5: [{'ink': 'olive', 'clip': [(385, 878), (432, 878), (416, 904), (394, 914), (380, 962), (352, 962), (352, 905)], 'all': True, 'min': 20, 'close': 5},
            # where it passes behind the oesophagus, from the trachea's end to the lung bud
            {'poly': [(384, 898), (398, 898), (390, 932), (366, 936), (368, 914)], 'grow': 0}],
        1: [{'ink': 'dark', 'clip': [(700, 695), (745, 700), (745, 840), (700, 840)], 'seeds': [(720, 780)]}],
        2: [{'ink': 'light', 'clip': [(686, 726), (703, 726), (703, 826), (686, 826)], 'seeds': [(694, 790)]}],
        16: [{'line': [(548, 622), (533, 636), (520, 648), (510, 662), (505, 680)], 'w': 6}],
    },
}
