import type { LiveSchemeDef } from './types';
import { SCHEME_7 } from '@/content/apunteak/scheme7';
import { SCHEME_10 } from '@/content/apunteak/scheme10';
import { SCHEME_11 } from '@/content/apunteak/scheme11';
import { SCHEME_12 } from '@/content/apunteak/scheme12';
import { SCHEME_13 } from './week13';
import { SCHEME_15 } from '@/content/apunteak/scheme15';
import { SCHEME_16 } from '@/content/apunteak/scheme16';
import { SCHEME_23 } from '@/content/apunteak/scheme23';
import { SCHEME_24 } from '@/content/apunteak/scheme24';

export type {
  LiveSchemeDef,
  PlatePart,
  PlateView,
  StagePlate,
  SchemeGroup,
  SchemeJoin,
  SchemeNode,
  SchemeNodeKind,
  SchemePoint,
  SchemeRecap,
  SchemeSide,
} from './types';
export * from './state';

const SCHEMES: Record<number, LiveSchemeDef> = {
  7: SCHEME_7,
  10: SCHEME_10,
  11: SCHEME_11,
  12: SCHEME_12,
  13: SCHEME_13,
  15: SCHEME_15,
  16: SCHEME_16,
  23: SCHEME_23,
  24: SCHEME_24,
};

/** The live-building scheme of a topic, if it has one (topic 13 is the pilot). */
export const liveSchemeOf = (week: number): LiveSchemeDef | null => SCHEMES[week] ?? null;

/** Every topic with a scheme (tests walk them all). */
export const allLiveSchemes = (): LiveSchemeDef[] => Object.values(SCHEMES);
