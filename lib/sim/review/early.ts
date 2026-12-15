// One-based question and replay steps within the same stage.
export const earlyReviews: Readonly<Record<string, number | false>> = {
  '2/eguna-9/5': 4,
  '2/eguna-9/7': 6,
  '3/gastrulazioa/10': 9,
  '4/tolespenak/4': 5,
  // The question asks about the dorsolateral route while step 3 follows the ventral one.
  '4/gandor-neurala/3': 2,
  '4/somitaren-bereizketa/7': 3,

  '7/diafragma-heldua/4': 1,
  // The superior view keeps the bones and sutures labelled during birth and closure.
  '8/buru-ganga/3': 8,
  '8/buru-ganga/4': 7,
  '8/buru-ganga/5': 8,
  '8/kondrokraneoa/1': 8,
  '8/errai-kraneoa/9': 8,

  '9/epaxial-hipaxial/3': 1,
  '9/bihotz-muskulua/8': 7,
  '10/atal-bulbarra/2': 3,
  '10/atal-bulbarra/6': 5,
  '10/atal-aurikularra/3': 2,

  '11/zulo-obala/6': 7,
  '11/erreten-ab/7': 5,
  '11/arteria-konoa/4': 3,
  '11/balbula-semilunarrak/3': 4,
  '11/jatorriak/3': 2,

  // The distal internal carotid is explained in static step 5. Step 6 shows
  // the external carotid budding from the common carotid, a distractor here.
  '12/hirugarren-arkua/6': false,
  '12/aorta-heldua/6': 8,
  '12/gorputz-adarrak/5': 4,
  '13/beheko-kaba/9': 5,
  '13/linfa/9': 8,
};
