import type { LiveSchemeDef } from './types';
import { SCHEME_13 } from './week13';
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
  13: SCHEME_13,
  23: SCHEME_23,
  24: SCHEME_24,
};

/** The live-building scheme of a topic, if it has one (topic 13 is the pilot). */
export const liveSchemeOf = (week: number): LiveSchemeDef | null => SCHEMES[week] ?? null;

/** Every topic with a scheme (tests walk them all). */
export const allLiveSchemes = (): LiveSchemeDef[] => Object.values(SCHEMES);
