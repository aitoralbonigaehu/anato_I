import type { LiveSchemeDef } from '@/content/sim-scheme';
import { GROUPS_10, NODES_10, RECAPS_10 } from './scheme10-nodes';
import { PLATES_10 } from './scheme10-plates';

/** Topic 10's scheme: the study slides draw it, and the simulator's Eskema mode shows it beside the 3D. */
export const SCHEME_10: LiveSchemeDef = {
  week: 10,
  title: 'Zirkulazio aparatua',
  groups: GROUPS_10,
  nodes: NODES_10,
  plates: PLATES_10,
  recaps: RECAPS_10,
};
