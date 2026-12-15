import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { PeritoneumSection } from '@/components/scenes/week7/Peritoneum';
import { retime } from '@/components/scenes/week7/retime';
import { TYPES } from '@/components/scenes/week7/timing';
import { ColumnCoronal } from '@/components/scenes/week8/Column';

const Section = retime(PeritoneumSection, TYPES.at);
const abdomen = (t: number) => renderToStaticMarkup(<svg><Section t={t} reduced /></svg>);
const column = (t: number) => renderToStaticMarkup(<svg><ColumnCoronal t={t} reduced /></svg>);

describe('7/peritoneo-barrunbea/zeharkakoa', () => {
  it('keeps both colons suspended until contact, naming the new group only after fusion', () => {
    for (const t of [0.6688, 0.7304, 0.75, 0.7568, 0.7656, 0.7744, 0.792, 1]) {
      const svg = abdomen(t);
      const fused = t >= 0.7744;
      const group = fused ? 'peritoneo-atzeko-egiturak' : 'peritoneo-barruko-egiturak';
      for (const id of ['goranzko-kolona', 'beheranzko-kolona']) {
        expect(svg).toContain(`data-part="${id}" data-groups="${group}"`);
      }
      expect(svg.includes('data-label="peritoneo-atzeko-egiturak"')).toBe(fused);
      const bands = [...svg.matchAll(/<path d="M[^"]+" fill="#c98a8a"/g)];
      expect(bands).toHaveLength(t < 0.7568 ? 2 : 0);
      const centers = [...svg.matchAll(/data-part="(?:goranzko|beheranzko)-kolona"[^>]*><g[^>]*><ellipse cx="[^"]+" cy="([^"]+)" rx="25" ry="23"/g)];
      expect(centers).toHaveLength(2);
      for (const [, y] of centers) expect(Number(y) - 23 === 288).toBe(t >= 0.7568);
    }
  });
});

describe('8/bizkarrezurra/koronala', () => {
  it('retains the lower mark of one segment and the upper mark of the next inside one body', () => {
    const marks = (svg: string) =>
      [...svg.matchAll(/data-segment="(\d)" transform="translate\(536 ([\d.]+)\)"[^>]*><path d="([^"]+)"/g)]
        .map(([, segment, y, d]) => ({ segment, y: Number(y), d }));
    const split = marks(column(0.42));
    expect(split.map((m) => m.segment)).toEqual(['1', '1', '2', '2']);
    expect(split[1].d).not.toEqual(split[2].d);
    expect(split[1].y).toBeGreaterThan(248);
    expect(split[2].y).toBeLessThan(376);
    for (const t of [0.51, 0.52, 0.53]) {
      const svg = column(t);
      expect(svg).toContain('data-part="orno-gorputza"');
      expect(marks(svg)).toEqual(split.slice(1, 3));
    }
    expect(marks(column(0.555))).toHaveLength(2);
    const disc = column(0.6);
    expect(disc).toContain('data-part="ornoarteko-diskoa"');
    expect(marks(disc)).toHaveLength(0);
  });
});
