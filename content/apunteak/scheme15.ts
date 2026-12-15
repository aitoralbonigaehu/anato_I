import type { LiveSchemeDef } from '@/content/sim-scheme';
import { GROUPS_15, NODES_15, RECAPS_15 } from './scheme15-nodes';
import { PLATES_15 } from './scheme15-plates';

/** Topic 15's scheme: the study slides draw it, and the simulator's Eskema mode shows it beside the 3D. */
export const SCHEME_15: LiveSchemeDef = {
  week: 15,
  title: 'Sistema urogenitala',
  groups: GROUPS_15,
  nodes: NODES_15,
  plates: PLATES_15,
  recaps: RECAPS_15,
};
