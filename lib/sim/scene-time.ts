import type { StageDef, ViewDef } from './types';
import { ageLabel } from './age';
import { viewOfBeat } from './beat-completion';
import { skeletonTiming } from './timing/skeleton';
import { organsTiming } from './timing/organs';
import { sensesTiming } from './timing/senses';

/**
 * Anchors to the actual subject of each explanation. A null is deliberate.
 * Looking at two derivatives in sequence doesn't mean time has passed between them.
 * Keep the order of the class notes, including comparisons and returns to an earlier age.
 */
export const teachingTimes: Readonly<Record<string, readonly (string | null)[]>> = {
  '1/ibilbidea': [null, 'Obulazioa', 'Ernalkuntza', '30 ordu', '3. eguna', '4. eguna', '4,5–5. egunak', '5,5–6. egunak'],
  '1/segmentazioa': ['12–24 ordu', '30 ordu', null, '3. eguna', '4. eguna'],
  '3/alantoidea-eta-hazkundea': [null, null, null, null, null, '16. eguna', '19.–20. egunak'],
  '3/biloxkak': ['13. eguna', null, '3. astea', null, null, '3. astearen amaiera', null],
  '3/zirkulazioa': ['19.–21. egunak', '19.–21. egunak', '19.–21. egunak', null, '4. astea', null, null],
  '5/enbrioia-28-32': ['28. eguna', '28. eguna', null, null, null, null, '32. eguna', null],
  '5/enbrioia-42-56': ['32. egunetik', '42. eguna', null, null, '48. eguna', null, '56. eguna', '8. astea'],
  '5/iraupena': [null, '40 aste', '38 aste', '9. astetik', null],
  '5/buruaren-proportzioa': ['Fetu aroa', '3. hilabetea', '5. hilabetea', 'Jaioberria'],
  '5/hirugarren-hilabetea': ['9. astetik', '11. astea', null, '12. asterako', '6. astetik', '12. asterako', '12. astea'],
  '5/laugarren-bosgarren': ['3.–5. hilabeteak', '5. hilabete bukaera', null, '4.–5. hilabeteak'],
  '5/azken-hilabeteak': ['6.–9. hilabeteak', '5.–6. hilabeteak', '6. hilabetea', '7. hilabetea', 'Azken bi hilabeteak', '8.–9. hilabeteak', 'Jaiotzean'],
  ...skeletonTiming, ...organsTiming, ...sensesTiming,
};

export type SceneTime = {
  /** Short date shown next to the step. Empty when the subject has no age. */
  label: string;
  /** A point on the developmental calendar, never an interpolation over the captions. */
  day: number | null;
};

function dated(value: number | string | null): SceneTime {
  if (typeof value === 'number') {
    // The foetal models encode their week as 7 × week. They have no day precision.
    return { label: ageLabel(value), day: value <= 56 ? Math.floor(value) : null };
  }
  const exact = /^(\d+)\. eguna$/.exec(value ?? '');
  return { label: value ?? '', day: exact ? Number(exact[1]) : null };
}

export function sceneTime(week: number, stage: StageDef, view: ViewDef, k: number, t: number): SceneTime {
  const age = stage.beats[k]?.age;
  if (age !== undefined && view.id === viewOfBeat(stage, k)) return dated(age);
  if (view.age !== undefined && view.id !== viewOfBeat(stage, k)) return dated(view.age);
  if (view.scene.modelAge) return dated(view.scene.modelAge(t));
  if (view.scene.modelDay) return dated(view.scene.modelDay(t));
  const when = teachingTimes[week + '/' + stage.id]?.[k];
  if (when !== undefined) return dated(when);
  if (view.age !== undefined) return dated(view.age);
  // A single day is also a valid date for the whole section. Otherwise the
  // broad stage span is already displayed in the heading, above the model.
  if (/^\d+\. eguna$/.test(stage.day) || (week <= 4 && stage.day.length <= 21)) return dated(stage.day);
  return dated(null);
}
