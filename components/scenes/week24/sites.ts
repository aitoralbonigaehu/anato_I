import { mulM, rotateAbout, type M4, type V3 } from '@/lib/three-d/math';
import { link, type Frame3, type Site } from '@/lib/three-d/place';
import { FORE_LEN } from './common';
import { CUP } from './cup-model';
import { FORE } from './fore-model';
import { GLOBE } from './globe-model';
import { RETINA_MID } from './retina-model';
import { STALK_MID } from './stalk-model';

/**
 * Topic 22's models in one eye (lib/three-d/place.ts), so a stage change is one camera flight from where the student
 * was looking to the next model, which appears where it belongs in the one just left.
 *
 * THE ROOT is the grown right eye cut along its axis (globe-model.ts): x the body's left (medial for this eye),
 * y cranial, z forward. The embryo's section and the 3D cup are tied at the cup's centre (the eye's), the retina's
 * block at the back wall, the stalk's cut at the optic nerve.
 */

type Turn = readonly [number, number, number];

function tie24(o: { at: V3; atRoot: V3; scale?: number; frame?: Frame3; turn?: Turn }): M4 {
  let m = link(o.frame ?? 'trunk', o.scale ?? 1, o.at, o.atRoot);
  const t = o.turn;
  if (t) {
    const axes: V3[] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    for (let k = 0; k < 3; k++) if (t[k]) m = mulM(rotateAbout(o.at, axes[k], (t[k] * Math.PI) / 180), m);
  }
  return m;
}

const face = (z: number, a: number, b: number, y = 0.1) => ({ center: [0, y, z] as V3, a: [a, 0, 0] as V3, b: [0, b, 0] as V3 });
/** The globe's back wall (the retina), a little above the optic disc. */
const BACK: V3 = [0, 0.3, -0.98];

export const SITE24 = {
  /** The root: the grown eye cut along its axis (globe-model). */
  globe: { key: 'globe', place: link('trunk', 1, [0, 0, 0], [0, 0, 0]) } as Site,
  /** The 5-week embryo's head cut across the forebrain (fore-model), dorsal up: the cup where the eye is. */
  fore: { key: 'fore', place: tie24({ at: FORE.cup, atRoot: GLOBE.centre, scale: 0.6, frame: 'block' }), cut: [face(FORE_LEN, 2.6, 2.2), face(-FORE_LEN, 2.6, 2.2)] } as Site,
  /** The optic cup whole (cup-model): its mouth looks lateral, as the embryo's eyes do (the eyes turn forward later). */
  cup: { key: 'cup', place: tie24({ at: CUP.centre, atRoot: GLOBE.centre, scale: 0.6 }) } as Site,
  /** A block of the back wall (retina-model), at the retina. */
  retina: { key: 'retina', place: tie24({ at: RETINA_MID, atRoot: BACK, scale: 11 }) } as Site,
  /** The optic stalk / nerve cut across (stalk-model), at the nerve. */
  stalk: { key: 'stalk', place: tie24({ at: STALK_MID, atRoot: GLOBE.stalk, scale: 5 }) } as Site,
};
