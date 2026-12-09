import type { LiveSchemeDef } from './types';
import { SCHEME_13 } from './week13';

export type {
  LiveSchemeDef,
  RecapBlock,
  RecapBridge,
  RecapItem,
  SchemeAssembly,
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
};

/** The live-building scheme of a topic, if it has one (topic 13 is the pilot). */
export const liveSchemeOf = (week: number): LiveSchemeDef | null => SCHEMES[week] ?? null;

/** Every topic with a scheme (tests walk them all). */
export const allLiveSchemes = (): LiveSchemeDef[] => Object.values(SCHEMES);
