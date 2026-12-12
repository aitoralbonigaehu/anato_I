import { describe, expect, it } from 'vitest';
import { identity } from '@/lib/three-d/math';
import { grid } from '@/lib/three-d/mesh';
import { ownCentre, seenAt } from '@/lib/three-d/occlusion';

describe('repeated cells sharing one mesh', () => {
  it('keeps the plain mesh and each simultaneous transform independent while scrubbing', () => {
    const mesh = grid(18, 19, (u, v) => [u - .5, v - .5, 0], [0, 0, 1]);
    const cell = { id: 'plain', key: 'plain', color: '#ccc', mesh };
    const placed = (x: number) => {
      const matrix = identity();
      matrix[12] = x;
      matrix[14] = 1;
      return { ...cell, matrix, key: String(x), id: String(x) };
    };
    const a = placed(-2), b = placed(2);
    for (const item of [a, b, placed(1), a, b, placed(2), a]) {
      const x = Number(item.key);
      expect(ownCentre([item], item.id)).toEqual([x, 0, 1]);
      expect(ownCentre([cell], cell.id)).toEqual([0, 0, 0]);
      const all = [a, b, cell];
      expect(seenAt(all, [2, 0, 5], [2, 0, 0])).toBe(b);
      expect(seenAt(all, [-2, 0, 5], [-2, 0, 0])).toBe(a);
      expect(seenAt(all, [0, 0, 5], [0, 0, -1])).toBe(cell);
    }
  });
});
