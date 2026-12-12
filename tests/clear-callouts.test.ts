import { expect, it } from 'vitest';
import { arrangeLabels, type Shape } from '@/components/kit/columns';
import type { LabelEntry } from '@/components/kit/context';

it('keeps already clear callouts in place without measuring every other slot', () => {
  const anchors: LabelEntry[] = Array.from({ length: 10 }, (_, i) =>
    ({ id: String(i), x: 90, y: 120 + 44 * i, align: 'start', ax: 430, ay: 120 + 44 * i }));
  let measured = 0;
  const shape: Shape = (e, p) => {
    measured++;
    return [{ box: [p.x, p.x + 82, p.y - 7, p.y + 7], leader: [[p.x + 82, p.y], [e.ax!, e.ay!]] }];
  };
  expect(arrangeLabels(anchors, shape).size).toBe(0);
  expect(measured).toBe(anchors.length);
});

it('can uncover a word even when two leader lines never intersect one another', () => {
  const a: LabelEntry = { id: 'nerve', x: 900, y: 230, align: 'end', ax: 460, ay: 320 };
  const b: LabelEntry = { id: 'layer', x: 900, y: 300, align: 'end', ax: 480, ay: 290 };
  const shape: Shape = (e, p) => [{
    box: [e === a ? 800 : 700, 900, p.y - 7, p.y + 7],
    leader: e === a && p.y === 230 ? [[800, 230], [740, 300]] : [],
  }];
  const seats = arrangeLabels([a, b], shape);
  expect(seats.get(a)?.y).toBe(300);
  expect(seats.get(b)?.y).toBe(230);
  expect(arrangeLabels([{ ...a, noArrange: true }, b], shape).size).toBe(0);
});
