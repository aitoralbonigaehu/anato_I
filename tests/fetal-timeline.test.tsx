import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { PregnancyTimeline } from '@/components/scenes/week5/Timeline';
import { HeadProportions } from '@/components/scenes/week5/Proportions';

const timeline = (t: number) => renderToStaticMarkup(<svg><PregnancyTimeline t={t} reduced={false} /></svg>);

function interval(svg: string, id: string) {
  // Match the bar's width, not the later stroke-width of its outline.
  const bar = svg.split(`data-part="${id}"`)[1]?.match(/<rect x="([\d.]+)"[^>]*?\swidth="([\d.]+)"/);
  if (!bar) throw new Error(`Missing interval for ${id}`);
  const start = Number(bar[1]);
  const width = Number(bar[2]);
  return { start, width, end: start + width };
}

describe('Week 5 · time and length references', () => {
  it('offsets the two origins by two weeks but keeps the same due date', () => {
    const svg = timeline(0.6);
    const period = interval(svg, 'azken-hilekoa');
    const conception = interval(svg, 'ernalkuntza');
    expect(conception.end).toBeCloseTo(period.end);
    expect(conception.start - period.start).toBeCloseTo(2 * period.width / 40);
    expect(svg).not.toContain('data-part="fetu-aroa"');
  });

  it('places weeks 3 and 9 after two and eight completed weeks from fertilization', () => {
    const svg = timeline(0.7649);
    const conception = interval(svg, 'ernalkuntza');
    const week = conception.width / 38;
    const embryo = interval(svg, 'enbrioi-aroa');
    const fetus = interval(svg, 'fetu-aroa');
    expect(svg).toContain('Lehenengo bi asteak');
    expect(embryo.start).toBeCloseTo(conception.start + 2 * week);
    expect(embryo.end).toBeCloseTo(fetus.start);
    expect(fetus.start).toBeCloseTo(conception.start + 8 * week);
    expect(fetus.end).toBeCloseTo(conception.end);
  });

  it('starts both measures at the vertex and extends only the full height to the heel', () => {
    const svg = renderToStaticMarkup(<svg><HeadProportions t={1} reduced={false} /></svg>);
    const ruler = (id: string) => {
      const path = svg.split(`data-part="${id}"`).at(-1)?.match(/<path d="M[\d.]+ ([\d.]+) V([\d.]+)"/);
      if (!path) throw new Error(`Missing ruler for ${id}`);
      return { top: Number(path[1]), end: Number(path[2]) };
    };
    const short = ruler('luzera-zefalokaudala');
    const full = ruler('vertex-orpo-luzera');
    expect(short.top).toBe(full.top);
    expect(short.end).toBeGreaterThan(short.top);
    expect(short.end).toBeLessThan(full.end);
  });
});
