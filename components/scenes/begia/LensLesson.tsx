'use client';

import { orbit, poseStage } from '@/components/scenes/week14/common';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { lensSection, type LensPose } from './lens';

const camera = orbit(-85, 10, 5.2, [0, 0, 0.1], [0, 0]);

export const LensLesson = poseStage({
  S: [0, 0.17, 0.34, 0.5, 0.67, 0.84],
  pose: { pit: 0.15, release: 0, fibres: 0, mantle: 0, opacity: 0 } satisfies LensPose,
  opts: {} as { dim?: { ids: readonly string[]; k: number } | null },
  look: { ...LOOK_V2, refineStill: true },
  fit: false,
  axes: null,
  caption: 'Kristalinoaren garapena · ardatzean zehar egindako ebakia',
  steps: [
    { cam: camera, to: { pit: 0.77 }, names: [{ id: 'kristalinoaren-hobitxoa', from: 0.32 }, 'azaleko-ektodermoa'],
      note: 'Plakodaren erdia hondoratzen da; ertzak azalean daude oraindik.' },
    { cam: camera, to: { pit: 1, release: 1 }, names: [{ id: 'kristalino-xixkua', from: 0.6 }],
      note: 'Ertzak elkartu eta xixkua azaleko ektodermotik askatzen da.' },
    { cam: camera, to: { fibres: 0.48 }, names: [{ id: 'kristalino-zuntzak', from: 0.35 }],
      note: 'Atzeko zelulak barrunbean zehar luzatzen dira.' },
    { cam: camera, to: { fibres: 1 }, names: ['kristalino-zuntzak', 'kristalinoa'],
      note: 'Zuntz primarioak aurreko hormara heltzen dira.' },
    { cam: camera, to: { mantle: 1 }, names: [{ id: 'zuntz-sekundarioak', from: 0.2 }, 'kristalinoa'],
      note: 'Zuntz sekundarioak zuntz zaharrenen inguruan pilatzen dira.' },
    { cam: camera, to: { opacity: 1 }, names: [{ id: 'katarata', from: 0.45 }, 'zuntz-sekundarioak'],
      note: 'Gardentasuna galtzen denean, argia gehiago sakabanatzen da.' },
  ],
}, lensSection);
