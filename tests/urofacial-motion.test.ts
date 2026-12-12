import { expect, test } from 'vitest';
import { UP0, germTrail, gonadAt, kidneyAt, uroModel } from '@/components/scenes/week15/uro-model';
import { SKULL0, fontanelleComparison } from '@/components/scenes/week17/skull-model';
import { PAL0, fusionFront, palateModel, shelfTip } from '@/components/scenes/week18/palate-model';

test('kidneys ascend while the gonads follow the opposite direction on both sides', () => {
  for (const side of [-1, 1]) {
    expect(kidneyAt(side, 1)[1]).toBeGreaterThan(kidneyAt(side, 0)[1]);
    expect(gonadAt(side, 1)[1]).toBeLessThan(gonadAt(side, 0)[1]);
  }
});

test('the germ-cell marker stays with its label even after seeking backwards', () => {
  for (const germ of [0.2, 0.8, 0.5, 0.501, 1]) {
    const tip = germTrail(1, germ).at(-1)!;
    const { pts } = uroModel({ ...UP0, germ, gonadal: 1 }, { yolk: 1, gut: 1 });
    expect(pts['hasierako-hozi-zelulak']).toEqual([tip[0] + 0.1, tip[1] + 0.1, tip[2] + 0.12]);
  }
  expect(germTrail(1, 0.5)).not.toEqual(germTrail(1, 0.501));
});

test.each(['pf', 'af'] as const)('the %s fontanelle shrinks against its original rim and disappears', which => {
  const at = (amount: number) => fontanelleComparison(which, { ...SKULL0, [which + 'Close']: amount });
  const mid = at(0.5);
  expect(mid.initial).toEqual(at(0).current);
  expect(Math.max(...mid.current.map(p => p[0]))).toBeLessThan(Math.max(...mid.initial.map(p => p[0])));
  expect(at(1).current).toHaveLength(0);
});

test('the shelves rise above the descending tongue before the fusion front crosses the cut', () => {
  const tongue = (drop: number) => palateModel({ ...PAL0, drop, swing: drop }).pts.mihia[1];
  expect(shelfTip(0)[1]).toBeLessThan(tongue(0));
  expect(shelfTip(1)[1]).toBeGreaterThan(tongue(1));
  expect(shelfTip(1)[0]).toBeCloseTo(0.2);
  expect(fusionFront(0)).toBeGreaterThan(shelfTip(1)[2]);
  expect(fusionFront(1)).toBeLessThan(shelfTip(1)[2]);
});
