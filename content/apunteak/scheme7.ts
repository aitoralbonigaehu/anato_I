import type { LiveSchemeDef } from '@/content/sim-scheme';
import { GROUPS_7, NODES_7, RECAPS_7 } from './scheme7-nodes';
import { PLATES_7 } from './scheme7-plates';

/** Topic 7's scheme: the study slides draw it, and the simulator's Eskema mode shows it beside the 3D. */
export const SCHEME_7: LiveSchemeDef = {
  week: 7,
  title: 'Gorputzaren barrunbeak',
  groups: GROUPS_7,
  nodes: NODES_7,
  plates: PLATES_7,
  recaps: RECAPS_7,
};
