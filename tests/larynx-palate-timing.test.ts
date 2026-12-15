import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { LarynxMuscle17 } from '@/components/scenes/week17/Larynx17';
import { larynxModel, type LarynxOpts, type LarynxPose } from '@/components/scenes/week17/larynx-model';
import { Shelves18, S_SH } from '@/components/scenes/week18/Palate18';
import { type PalateOpts, type PalatePose } from '@/components/scenes/week18/palate-model';

const larynx = LarynxMuscle17.spec as StageSpec<LarynxPose, LarynxOpts>;
const palate = Shelves18.spec as StageSpec<PalatePose, PalateOpts>;
const inset = (t: number) => renderToStaticMarkup(palate.section!(t, poseAt(palate, t).pose, null)!.node);

describe('Laryngeal innervation along the vagus', () => {
  it('reveals each branch only after the trunk reaches it, including on rewind', () => {
    const { pose, opts } = poseAt(larynx, 1);
    for (const [nerve, keys] of [
      [0.06, ['vagus']],
      [0.25, ['vagus', 'sln']],
      [0.65, ['vagus', 'sln']],
      [0.75, ['vagus', 'sln', 'rln']],
      [1, ['vagus', 'sln', 'rln']],
      [0.06, ['vagus']],
    ] as const) {
      const { items, pts } = larynxModel({ ...pose, nerve }, opts);
      const nerves = items.filter(item => item.tissue === 'nerve');
      expect(nerves.map(item => item.key)).toEqual(keys);
      expect(Boolean(pts['laringe-atzerakaria'])).toBe(keys.length === 3);
      expect(Boolean(pts['goiko-laringe-nerbioa'])).toBe(keys.length >= 2);
      const trunk = nerves[0].mesh.pos;
      const lowest = Math.min(...trunk.filter((_, i) => i % 3 === 1));
      for (const branch of nerves.slice(1)) {
        expect(lowest).toBeLessThan(branch.mesh.pos[1]);
      }
    }
  });
});

describe('Palatal shelves from below', () => {
  it('changes week on the beat even while the preceding pose is held', () => {
    expect(inset(S_SH[1] - 0.001)).toContain('6. astea. Gandorrak beherantz');
    expect(inset(S_SH[1])).toContain('7. astea. Mihia beherantz');
    expect(inset(0.31)).toContain('7. astea. Horizontalizatzen');
    expect(inset(S_SH[2] - 0.001)).toContain('7. astea. Gandorrak horizontal');
    expect(inset(S_SH[2])).toContain('9. astea. Fusioa abian. 3D ebakia irekita');
  });

  it('distinguishes closure at the section from fusion of the whole palate', () => {
    expect(inset(0.53)).toContain('Fusioa abian. 3D ebakia itxita');
    expect(inset(0.59)).toContain('Fusioa amaituta. 3D ebakia itxita');
    expect(inset(0.46)).toContain('Fusioa abian. 3D ebakia irekita');
  });
});
