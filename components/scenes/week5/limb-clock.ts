import { seg } from '@/lib/sim/anim';

// W5 §1, paragraphs 15–18. Day 42 and day 48 are the two landmarks
// supplied in class. The in-between days animate the interval in both views.
export const LIMB_STEPS = [0,.18,.34,.5,.66,.84] as const;
export const LIMB_DAYS = [29,38,42,44,46.5,48.45,56] as const;
export const LIMB_RUN = [0,.725] as const;
// The two plates reach the same pose before every reading stop.
const smoothTravel=(u:number)=>u*u*(3-2*u);
export function limbDay(t:number) {
  let i=0;
  while(i<LIMB_STEPS.length-1 && t>=LIMB_STEPS[i+1]) i++;
  const start=LIMB_STEPS[i],end=LIMB_STEPS[i+1]??1;
  return LIMB_DAYS[i]+(LIMB_DAYS[i+1]-LIMB_DAYS[i])*seg(t,start,start+(end-start)*LIMB_RUN[1],smoothTravel);
}
