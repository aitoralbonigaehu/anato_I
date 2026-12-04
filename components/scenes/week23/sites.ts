import { mulM, rotateAbout, type M4, type V3 } from '@/lib/three-d/math';
import { chain, link, type Frame3, type Site } from '@/lib/three-d/place';
import { ADULT, LAB_K, labToAdult } from './adult-model';
import { OTIC_LEN } from './common';
import { U as LAB_U, spiralAt } from './labyrinth-model';
import { AURICLE_MID } from './auricle-model';
import { HEAR_OVAL } from './cochlea-model';
import { VES } from './otic-model';
import { SENSOR_AMP_AT } from './sensor-model';

/**
 * Topic 21's models in one head (lib/three-d/place.ts), so a stage change is one camera flight from where the
 * student was looking to the next model, which appears where it belongs in the one just left.
 *
 * THE ROOT is the adult right ear cut coronally (adult-model.ts); its space is the shared head: x the body's left
 * (medial for this ear), y cranial, z ventral. Every other model is tied to it by the landmark the student is
 * watching when the story reaches it: the labyrinth at the utricle, the embryo's section at the vesicle (where the
 * vestibule will be), the cochlea's cut and the hearing diagram at the cochlea and the oval window, the sensors at an
 * ampulla, the auricle's model at the auricle.
 */

type Turn = readonly [number, number, number];

export function tie23(o: { at: V3; atRoot: V3; scale?: number; frame?: Frame3; turn?: Turn }): M4 {
  let m = link(o.frame ?? 'trunk', o.scale ?? 1, o.at, o.atRoot);
  const t = o.turn;
  if (t) {
    const axes: V3[] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    for (let k = 0; k < 3; k++) if (t[k]) m = mulM(rotateAbout(o.at, axes[k], (t[k] * Math.PI) / 180), m);
  }
  return m;
}
export function onSite23(parent: Site, o: { at: V3; atParent: V3; scale?: number; frame?: Frame3; turn?: Turn }): M4 {
  return chain(parent.place, tie23({ at: o.at, atRoot: o.atParent, scale: o.scale, frame: o.frame, turn: o.turn }));
}

/** The otic section's vesicle (once closed) and its scale (block units per adult unit). */
export const OTIC_VESICLE: V3 = [VES[0], VES[1], 0];
const OTIC_SCALE = 0.6;
/** The cochlea's cut block: the basal turn's duct at its origin. */
export const COCH_BLOCK_AT: V3 = [-0.55, 0.12, 0];
const COCH_SCALE = 14;
/** The hearing diagram: its oval window (HEAR_OVAL). */
const HEAR_SCALE = 2.2;
/** The sensors' blocks: the crista (ampulla) and the macula at their origins. */
const SENSOR_SCALE = 7;
/** The auricle's model: its middle (AURICLE_MID). */
const AURICLE_SCALE = 0.75;

const face = (z: number, a: number, b: number, y = 0.1) => ({ center: [0, y, z] as V3, a: [a, 0, 0] as V3, b: [0, b, 0] as V3 });

export const SITE23 = {
  /** The root: the adult ear cut coronally (adult-model). */
  adult: { key: 'adult', place: link('trunk', 1, [0, 0, 0], [0, 0, 0]) } as Site,
  /** The labyrinth (labyrinth-model), at its size: tied at the utricle. */
  labyrinth: { key: 'labyrinth', place: tie23({ at: LAB_U, atRoot: ADULT.utricle, scale: 1 / LAB_K }) } as Site,
  /** The embryo's section across the hindbrain (otic-model), dorsal up: the vesicle where the vestibule will be. */
  otic: { key: 'otic', place: tie23({ at: OTIC_VESICLE, atRoot: ADULT.utricle, scale: OTIC_SCALE, frame: 'block' }), cut: [face(OTIC_LEN, 2.4, 2.1), face(-OTIC_LEN, 2.4, 2.1)] } as Site,
  /** One turn of the cochlea cut across (cochlea-model 'turn'), at the basal turn. */
  cochlea: { key: 'cochlea', place: tie23({ at: COCH_BLOCK_AT, atRoot: labToAdult(spiralAt(0.1)), scale: COCH_SCALE }), cut: [face(0.5, 2.2, 1.9, 0)] } as Site,
  /** The cochlea unrolled (cochlea-model 'hear'): the oval window on the adult's. */
  hearing: { key: 'hearing', place: tie23({ at: HEAR_OVAL, atRoot: ADULT.ovalWindow, scale: HEAR_SCALE }) } as Site,
  /** An ampulla opened, and a macula (sensor-model): at the lateral canal's ampulla. */
  sensor: { key: 'sensor', place: tie23({ at: SENSOR_AMP_AT, atRoot: labToAdult([-1.05, 1.05, 0.3]), scale: SENSOR_SCALE }) } as Site,
  /** The auricle forming (auricle-model): at the adult's auricle. */
  auricle: { key: 'auricle', place: tie23({ at: AURICLE_MID, atRoot: ADULT.auricle, scale: AURICLE_SCALE, turn: [0, 15, 0] }) } as Site,
};
