// One entry per beat, in playback order. A comparison can jump back in time.
export const skeletonTiming = {
  '6/karena-muga': ['2. hilabete hasiera', null, null, null, null, 'Lehen 3 hilabeteak'],
  '6/biloxka-askeak': [
    '2.–3. hilabeteak', null, '4. hilabetetik aurrera', '3. hilabetetik 4.era',
    '4. hilabetetik aurrera', null, null,
  ],
  '6/korion-hostotsua': ['Lehen asteak', null, '3. hilabeterako', null, null, null, null],
  '6/kotiledoiak': ['Lehen 3 hilabeteak', null, '4.–5. hilabeteak', null, null, null],
  '6/karena-aterminoa': ['Erditzean', null, null, null, null, null, null, null, null, null],
  '6/zilbor-hestea': [null, null, null, null, null, null, '3. hilabetetik aurrera', '12. astetik aurrera'],
  '6/likido-amniotikoa': [
    null, null, '10., 30., 37.–38. asteak', null, '5. hilabetetik aurrera', null, null, null,
  ],

  '7/zeloma': ['3. astearen bukaera', null, null, null, null, '3.–4. asteak', null],
  '7/septum-transversum': [null, '4. astea', null, null, null],
  '7/pleura-perikardioa': [null, null, null, '4. asterako', '5. astea', null, null, null, null, null],
  '7/diafragma-eraketa': [
    null, null, null, '5. astearen bukaera', '4. astea', '5.–7. asteak', null, 'Heldua',
  ],

  '8/buru-ganga': [
    null, null, null, null, '1.–2. eta 18. hilabeteak', null, 'Erditzean', 'Jaio ondoren',
  ],
  '8/errai-kraneoa': [null, null, null, null, null, null, null, null, null, 'Jaiotzean', null],
  '8/gorputz-adarrak': [
    '4. astea', null, '6. astearen hasiera', null, null, '6. asterako', '8. asterako', '8. astea', '8. asterako',
  ],
  '8/hezur-luzeak': [
    '12. asterako', null, 'Jaiotzean', 'Jaio ondoren', 'Hazkuntzan', 'Hazkuntza amaitzean', null,
  ],
  '8/bizkarrezurra': [
    '4. astea', '4. astea', null, null, null, null, null, null, null, null, 'Jaio aurretik', 'Jaio ondoren',
  ],

  '9/muskulu-motak': ['4. astea', '4. astea', null, null],
  '9/somitomeroak-burua': [
    '5. astea', '5. astea', null, null, null, null, 'Heldua', 'Heldua', 'Heldua', 'Heldua',
  ],
  '9/ehun-konektiboa': [null, null, null, null, null, null, null, '8. astea'],
  '9/epaxial-hipaxial': [
    'Heldua', 'Heldua', 'Heldua', null, null, 'Heldua', '8. astea', '8. astea', '8. astea', '8. astea',
  ],
  '9/bihotz-muskulua': ['3. astetik aurrera', null, 'Heldua', 'Heldua', 'Heldua', 'Heldua', 'Heldua', null],

  '10/eskualde-kardiogenikoa': ['3. astetik aurrera', null, null, null, null, null, null],
  '10/bihotz-hodia': ['3. astearen bukaera', null, null, null, null, null, null, null],
  '10/bihotz-atalak': [null, '21. eguna', null, null, null, null, null],
  '10/bihotz-lakioa': [
    '23. eguna', '23.–28. egunak', '23.–28. egunak', '23.–28. egunak', '23.–28. egunak',
    null, '28. eguna', '23.–28. egunak',
  ],
  '10/zain-sinua': ['4. astea', null, '4. eta ≈10. asteak', null, null, null],

  '11/trenkadatze-mekanismoak': [null, '27.–37. egunak', null, null, null, null, null],
  '11/septum-primum': ['27.–37. egunak', '4. astearen bukaera', null, null, null, null, null],
  '11/zulo-obala': [null, '5. astea', null, null, null, 'Jaio arte', 'Jaio aurretik'],
  '11/jaiotza': ['Jaiotzean', 'Jaiotzean', 'Jaiotzean', 'Jaiotzean', 'Bizitzako 1. urtea', null, null],
  '11/bentrikulu-arteko-trenkada': [null, null, '4. astearen bukaera', null, null],

  '12/sarrera': ['4.–5. asteak', null, null, null, '5. astea', null],
  // The same scenes preview later derivatives of the arches and the aortic sac.
  '12/eguna-27': ['27. eguna', null, null, '27. eguna', null, '27. eguna'],
  '12/eguna-29': ['29. eguna', '29. eguna', null, null, null, null],
  '12/hirugarren-arkua': ['4. aste bukaera aldean', null, null, null, null, null],
  '12/nerbio-atzerakariak': [null, null, null, null, null, 'Jaio aurretik', 'Jaio ondoren'],
  '12/aorta-heldua': [
    'Heldua', 'Heldua', 'Heldua', 'Heldua', 'Heldua', 'Heldua', 'Heldua', '29. eguna ↔ Heldua',
  ],
  '12/adar-bentralak': ['Enbrioia', 'Enbrioia', 'Enbrioia', 'Heldua', 'Heldua', 'Heldua'],
  '12/zilbor-iliakoak': [null, null, null, null, 'Jaio ondoren'],
  '12/gorputz-adarrak': [null, '30. eguna', '41. eguna', '46. eguna', null, null, null],

  '13/sarrera': ['5. astea', '5. astea', '5. astea', '5. astea', '5. astea'],
  '13/kardinalak': [
    '5. astera arte', null, null, '5.–7. asteak', '5.–7. asteak', '5.–7. asteak', null, null, null,
  ],
  '13/kaba-zainak': ['7. astetik aurrera', 'Heldua', 'Heldua', null],
  '13/beheko-kaba': ['Heldua', '7. astea', null, null, null, null, null, null, null, 'Heldua'],
  '13/laburpena': ['Heldua', 'Heldua', 'Heldua', null],
  '13/jaio-aurretik': [
    'Jaio aurretik', 'Jaio aurretik', 'Jaio aurretik', 'Jaio aurretik', 'Jaio aurretik', 'Jaio aurretik',
    'Jaio aurretik', 'Jaio aurretik', 'Jaio aurretik', 'Jaio aurretik', 'Jaio aurretik', null,
  ],
  '13/jaiotza': [
    'Jaiotzean', 'Jaio eta 2–3 minutura', 'Jaio osteko hilabeteak', 'Jaio ondoren',
    'Jaio osteko minutuak', 'Jaio ondoren', 'Jaio eta 3 hilabeterako', 'Jaio ondoren',
    'Urtebete inguru', null,
  ],
  '13/jaio-ondoren': [
    'Jaio ondoren', 'Jaio ondoren', 'Jaio ondoren', 'Jaio ondoren', 'Jaio ondoren', null, null, null, null,
  ],
} as const;
