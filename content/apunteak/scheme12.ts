import type { LiveSchemeDef } from '@/content/sim-scheme';
import { GROUPS_12, NODES_12, RECAPS_12 } from './scheme12-nodes';
import { PLATES_12 } from './scheme12-plates';

/** Topic 12's scheme: the study slides draw it, and the simulator's Eskema mode shows it beside the 3D. */
export const SCHEME_12: LiveSchemeDef = {
  week: 12,
  title: 'Zirkulazio-sistema (III)',
  groups: GROUPS_12,
  nodes: NODES_12,
  plates: PLATES_12,
  recaps: RECAPS_12,
};
