import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { LimbMuscles } from '@/components/scenes/week9/Connective';
import { HUE } from '@/content/weeks/week9-structures';

// Measure the rendered nuclei relative to each section, including the row's SVG rotation.
function nuclei(t: number, reduced = false) {
  const svg = renderToStaticMarkup(<LimbMuscles t={t} reduced={reduced} />);
  const rows = svg.matchAll(/<g transform="rotate\(([-.\d]+) 500 ([.\d]+)\)"><g>(.*?)<\/g>/g);
  return Array.from(rows).flatMap(([, degrees, cy, row]) => {
    const a = Number(degrees) * Math.PI / 180;
    const color = row.match(/fill="(#[a-f0-9]+)"/)?.[1];
    return Array.from(row.matchAll(/<ellipse cx="([.\d]+)" cy="([.\d]+)" [^>]*fill="#4a0a18"/g), ([, cx, y]) => {
      const dx = Number(cx) - 500;
      const dy = Number(y) - Number(cy);
      return { x: dx * Math.cos(a) - dy * Math.sin(a), y: dx * Math.sin(a) + dy * Math.cos(a), color };
    });
  });
}

describe('9/ehun-konektiboa · gorputz-adarra', () => {
  it('separates the incoming myoblasts around the connective core in both buds', () => {
    const incoming = nuclei(0.54);
    const moving = nuclei(0.55);
    const settled = nuclei(0.56);
    for (const pose of [incoming, moving, settled]) {
      expect(pose).toHaveLength(32);
      for (const { x, y } of pose) {
        expect(Math.hypot(x, y)).toBeGreaterThan(39);
        expect(Math.hypot(x, y)).toBeLessThan(74);
      }
    }
    incoming.forEach(({ x, color }, i) => {
      expect(x).toBeLessThan(-20);
      expect(color).toBe(HUE.striated);
      expect(moving[i].x).toBeGreaterThan(x);
      const dorsal = i % 16 < 8;
      expect(settled[i].y * (dorsal ? -1 : 1)).toBeGreaterThan(40);
      expect(settled[i].color).toBe(dorsal ? HUE.extensor : HUE.flexor);
    });
  });

  it('holds both masses for fusion and reproduces the same intermediate pose on rewind', () => {
    const middle = nuclei(0.55);
    expect(nuclei(0.61)).toEqual(nuclei(0.56));
    expect(nuclei(0.69)).toHaveLength(32);
    expect(nuclei(0.55, true)).toEqual(middle);
  });
});
