import type { StageDef, WeekDef } from '@/lib/sim/types';
import { stages24a, FILE24 } from './week24a';
import { stages24b } from './week24b';
import { structures24 } from './week24-structures';
import { quiz24 } from './week24-quiz';

/** The stages come from two files; the topic keeps the notes' order (the adult eye first, then its development). */
const ORDER = ['sarrera', 'ikusmen-ildoak', 'ikusmen-kopa', 'kristalinoa', 'erretina', 'konoak-bastoiak', 'koroidea', 'irisa', 'gorputz-ziliarra', 'esklerotika', 'arteria-hialoidea', 'kornea', 'ganbarak', 'betazalak', 'ikusmen-nerbioa'];

const inOrder = (list: StageDef[]) => [...list].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

/** Topic 22 (class topic number 22; id 24 because 21 and 22 are the class-31 copies of 19 and 20): the eye. */
export const week24: WeekDef = {
  week: 24,
  slug: 'begia',
  title: 'Begia',
  subtitle: 'Ikusmen kopa, kristalinoa, erretina, ubea, esklerotika eta kornea, ganbarak, betazalak eta ikusmen nerbioa',
  dayRange: [22, 266],
  stages: inOrder([...stages24a, ...stages24b]),
  structures: structures24,
  quiz: quiz24,
  source: { file: FILE24, section: '22. gaia' },
};
