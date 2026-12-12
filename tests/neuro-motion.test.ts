import { expect, test } from 'vitest';
import { CSF_PATH, pituitaryGrowth } from '@/components/scenes/week19/brain-model';
import { ARC_INTER, ARC_MOTOR, ARC_SENS, motorTravel } from '@/components/scenes/week19/cord-model';
import type { V3 } from '@/lib/three-d/math';

function connected(first: V3[], second: V3[]) {
  const end = first[first.length - 1];
  second[0].forEach((value, i) => expect(end[i]).toBeCloseTo(value, 6));
}

test('the reflex signal changes neuron at each synapse and reaches the muscle before contraction', () => {
  connected(ARC_SENS, ARC_INTER);
  connected(ARC_INTER, ARC_MOTOR);
  expect(motorTravel(0.9)).toBeLessThan(1);
  expect(motorTravel(0.92)).toBe(1);
  expect(motorTravel(1)).toBe(1);
});

test('the CSF guide continues through III and IV into the median opening or central canal', () => {
  connected(CSF_PATH.monro, CSF_PATH.aqueduct);
  connected(CSF_PATH.aqueduct, CSF_PATH.median);
  connected(CSF_PATH.aqueduct, CSF_PATH.canal);
  connected(CSF_PATH.median, CSF_PATH.outside);
});

test('the pituitary primordia approach from opposite sides, then the oral stalk detaches', () => {
  const early = pituitaryGrowth(0.22);
  const meeting = pituitaryGrowth(0.5);
  const late = pituitaryGrowth(0.8);
  expect(meeting.descending[7][1]).toBeLessThan(early.descending[7][1]);
  expect(meeting.ascending[7][1]).toBeGreaterThan(early.ascending[7][1]);
  expect(meeting.detach).toBe(0);
  expect(late.detach).toBe(1);
  expect(late.descending).toEqual(meeting.descending);
});
