import type { StageDef, WeekDef } from '@/lib/sim/types';
import { stages23a, FILE23 } from './week23a';
import { stages23b } from './week23b';
import { structures23 } from './week23-structures';
import { quiz23 } from './week23-quiz';

/** The stages come from two files; the topic keeps the notes' order. */
const ORDER = ['sarrera', 'entzumen-plakoda', 'xixkuaren-atalak', 'labirintoak', 'koklea-hodia', 'koklea-ebakia', 'entzumena', 'hodi-erdizirkularrak', 'anpulua-makula', 'gongoil-estatoakustikoa', 'hezurtxoak', 'tinpano-kutxa', 'kanpoko-belarria'];

const inOrder = (list: StageDef[]) => [...list].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

/** Topic 21 (class topic number 21; id 23 because 21 and 22 are the class-31 copies of 19 and 20): the ear. */
export const week23: WeekDef = {
  week: 23,
  slug: 'belarria',
  title: 'Belarria',
  subtitle: 'Barneko belarria (labirintoak, koklea, hodi erdizirkularrak), tarteko belarria eta kanpoko belarria',
  dayRange: [22, 266],
  stages: inOrder([...stages23a, ...stages23b]),
  structures: structures23,
  quiz: quiz23,
  source: { file: FILE23, section: '21. gaia' },
};
