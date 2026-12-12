import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { IntermediateLongitudinal, IntermediateSection } from '@/components/scenes/week4-meso/Stage4Intermediate';
import { placer, trunkGeom } from '@/components/scenes/week4-meso/trunk';

const section = (t: number) => renderToStaticMarkup(<svg><IntermediateSection t={t} reduced /></svg>);
const dorsal = (t: number) => renderToStaticMarkup(<svg><IntermediateLongitudinal t={t} reduced /></svg>);

describe('4/bitarteko-eta-alboko-mesodermoa', () => {
  it('thickens the medial ridge and opens the lateral lumina in both projections', () => {
    for (const draw of [section, dorsal]) {
      expect(draw(0.42)).not.toContain('data-part="gonadak"');
      const frames = [0.44, 0.465, 0.51].map(draw);
      const lumina = frames.map((svg) => [...svg.matchAll(/<(?:circle|ellipse) cx="[^"]+" cy="[^"]+" rx?="([^"]+)"[^>]* fill="#3a1408"/g)].map((m) => Number(m[1])));
      expect(lumina[0]).toHaveLength(draw === section ? 6 : 16);
      for (const [i, radius] of lumina[0].entries()) {
        expect(radius).toBe(0);
        expect(lumina[1][i]).toBeGreaterThan(0);
        expect(lumina[2][i]).toBeGreaterThan(lumina[1][i]);
      }

      const widths = frames.map((svg) => {
        const gonad = svg.split('data-part="gonadak"')[1];
        if (draw === dorsal) return Number(gonad.match(/<rect [^>]*width="([^"]+)"/)?.[1]);
        // The epithelial band starts at its outer edge and returns along its inner edge.
        const points = gonad.match(/<path d="M([^"]+)Z"/)![1].split('L').map((p) => p.split(',').map(Number));
        const [x, y] = points[0];
        const [u, v] = points[points.length - 1];
        return Math.hypot(x - u, y - v);
      });
      expect(widths[1]).toBeGreaterThan(widths[0]);
      expect(widths[2]).toBeGreaterThan(widths[1]);
    }
  });

  it('traces both existing attachments from the dorsal wall to the gut and keeps them marked', () => {
    const g = trunkGeom(1);
    const project = placer({ ox: 432, oy: 168, k: 0.92 });
    const frames = [0.9, 0.93, 0.96, 0.999].map((t) => section(t).split('data-part="mesenterio-dortsala"')[1].split('data-part=')[0]);
    const outlines = frames.map((svg) => svg.match(/<path d="([^"]+)"/)![1]);
    expect(new Set(outlines).size).toBe(1);
    expect(frames[0]).not.toContain('pathLength="1"');
    for (const [i, svg] of frames.entries()) {
      if (i === 0) continue;
      const marks = [...svg.matchAll(/<path d="([^"]+)" pathLength="1" stroke-dasharray="([^ ]+) 1"/g)];
      expect(marks).toHaveLength(2);
      for (const [j, [, path, progress]] of marks.entries()) {
        const point = (p: typeof g.Pr) => project(p, j === 0 ? 1 : -1).map((v) => v.toFixed(1)).join(',');
        expect(path.startsWith('M' + point(g.Pr))).toBe(true);
        expect(path.endsWith(point(g.Pg))).toBe(true);
        expect(Number(progress)).toBe(i === 1 ? 0.5 : 1);
      }
    }
  });
});
