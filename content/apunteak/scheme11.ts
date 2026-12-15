import type { LiveSchemeDef } from '@/content/sim-scheme';
import { GROUPS_11, NODES_11, RECAPS_11 } from './scheme11-nodes';
import { PLATES_11 } from './scheme11-plates';

/** Topic 11's scheme: the study slides draw it, and the simulator's Eskema mode shows it beside the 3D. */
export const SCHEME_11: LiveSchemeDef = {
  week: 11,
  title: 'Zirkulazio-sistema (II)',
  groups: GROUPS_11,
  nodes: NODES_11,
  plates: PLATES_11,
  recaps: RECAPS_11,
};
