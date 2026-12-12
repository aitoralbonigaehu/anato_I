import { describe, expect, test } from 'vitest';
import { travelled } from '@/components/kit/three/MotionPath';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { Comm20, Cranial19 } from '@/components/scenes/week19/Brain19';
import { CALLOSAL_PATH, TROCHLEAR_PATH, type BrainOpts, type BrainPose } from '@/components/scenes/week19/brain-model';
import { neuralModel, NP0 } from '@/components/scenes/week19/neural-model';
import { C19 } from '@/components/scenes/week19/tones';
import { mixHex } from '@/components/scenes/week10/model3d';

describe('brain development and fibre continuity', () => {
  test('the original groups stay selectable while their daughters acquire distinct colours', () => {
    for (const five of [0.1, 0.49, 0.51, 1]) {
      const { items } = neuralModel({ ...NP0, three: 1, fold: 1, zip: 1, tint: 1, flex: 0.6, five });
      const outer = (id: string) => items.find(i => i.key === `nt-${id}:o`);
      expect(outer('mesentzefaloa')?.color).toBe(C19.mes);
      for (const [id, parent, from, to] of [
        ['telentzefaloa', 'prosentzefaloa', C19.pros, C19.tel],
        ['dientzefaloa', 'prosentzefaloa', C19.pros, C19.dien],
        ['metentzefaloa', 'erronbentzefaloa', C19.rhomb, C19.met],
        ['mielentzefaloa', 'erronbentzefaloa', C19.rhomb, C19.miel],
      ]) {
        expect(outer(id)?.groups).toContain(parent);
        expect(outer(id)?.color).toBe(mixHex(from, to, five));
      }
    }
  });

  test('the second hemisphere appears after longitudinal growth and the path crosses the midline once', () => {
    const spec = Comm20.spec as StageSpec<BrainPose, BrainOpts>;
    expect(spec.steps.at(-1)?.study).toEqual([0.74, 0.96]);
    expect(poseAt(spec, 0.62).pose).toMatchObject({ comm: 1, whole: 0 });
    expect(poseAt(spec, 0.74).pose).toMatchObject({ comm: 1, whole: 1, glass: 1 });
    expect(CALLOSAL_PATH[0][0]).toBeLessThan(0);
    expect(travelled(CALLOSAL_PATH, 0.5).at(-1)![0]).toBeCloseTo(0);
    expect(CALLOSAL_PATH.at(-1)![0]).toBeGreaterThan(0);
    expect(CALLOSAL_PATH.filter(([x]) => x === 0)).toHaveLength(1);
  });

  test('the IV label remains at the dorsal exit while the route bends around the stem', () => {
    const spec = Cranial19.spec as StageSpec<BrainPose, BrainOpts>;
    expect(spec.steps.at(-1)?.study).toEqual([0.935, 0.99]);
    expect(spec.steps.at(-1)?.names?.[0]).toMatchObject({ p: TROCHLEAR_PATH[0] });
    expect(poseAt(spec, 0.94).pose).toMatchObject({ whole: 1, stem: 1, nerves: 12 });
    expect(TROCHLEAR_PATH[0][2]).toBeLessThan(-0.7);
    expect(travelled(TROCHLEAR_PATH, 0.5).at(-1)![0]).toBeLessThan(-0.3);
    expect(TROCHLEAR_PATH.at(-1)![2]).toBeGreaterThan(0);
  });
});
