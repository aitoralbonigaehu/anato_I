import type { LiveSchemeDef } from '@/content/sim-scheme';
import { GROUPS_14, NODES_14, RECAPS_14 } from './scheme14-nodes';
import { PLATES_14 } from './scheme14-plates';

/** Topic 14's scheme, for the study slides only (the simulator's Eskema does not list it). */
export const SCHEME_14: LiveSchemeDef = {
  week: 14,
  title: 'Digestio aparatua',
  groups: GROUPS_14,
  nodes: NODES_14,
  plates: PLATES_14,
  recaps: RECAPS_14,
};
