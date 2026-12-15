import { T } from '@/components/scenes/week10/common';
import { GC } from './gut3d';

/** Colours shared by the respiratory models of topic 14: the bronchial tree (tree-model.ts) and its end (acinus-model.ts). */
export const LC = {
  endo: T.endo,
  endoDeep: T.endoDeep,
  gut: GC.endo,
  resp: GC.resp,
  respDeep: GC.respDeep,
  cartilage: '#e9f1f7',
  lobeR: '#f3a7b6',
  lobeL: '#f6b9c6',
  pneumo1: '#f6d8e6',
  pneumo2: '#c0567f',
  surf: '#ffe36e',
  capO2: T.o2,
  capCO2: T.deo2,
  fluid: '#9fd3ff',
  meso: T.visceral,
} as const;
