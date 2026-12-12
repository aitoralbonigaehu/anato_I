import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { BarrierClose } from '@/components/scenes/week3-villi/Circulation';

const frame = (t: number, reduced = true) =>
  renderToStaticMarkup(<svg><BarrierClose t={t} reduced={reduced} /></svg>);

function position(svg: string, gas: 'o2' | 'co2') {
  const group = svg.split(`data-transfer="${gas}"`)[1];
  const match = group?.match(/^ transform="translate\(([\d.]+) /);
  if (!match) throw new Error(`Missing ${gas} particles`);
  return Number(match[1]);
}

describe('Week 3 · placental barrier', () => {
  it('clips the magnified anatomy before drawing the side labels', () => {
    const svg = frame(0.8149);
    expect(svg).toContain('<clipPath id="w3c-frame"><rect width="1000" height="640"');
    expect(svg).toContain('clip-path="url(#w3c-frame)"><g transform="translate(500 320) scale(1.5)');
    expect(svg).toContain('data-label="karena-muga"');
    expect(svg).toContain('data-label="biloxka-kapilarrak"');
  });

  it('shows the entire route at the reading stop and carries O₂ and nutrients to the capillary', () => {
    expect(frame(0)).not.toContain('data-transfer');
    const reading = frame(0.8149);
    expect(reading).toContain('O₂ eta elikagaiak');
    expect(reading).toContain('class="arrow"');
    expect(reading).not.toContain('data-transfer="co2"');
    expect(position(reading, 'o2')).toBe(position(frame(0.815), 'o2'));
    expect(position(reading, 'o2')).toBeLessThan(320);
    expect(position(frame(0.8375), 'o2')).toBeCloseTo(500);
    expect(position(frame(0.86), 'o2')).toBeGreaterThan(680);
  });

  it('moves CO₂ and metabolites in reverse while keeping the previous destination visible', () => {
    const start = frame(0.9);
    expect(start).toContain('CO₂ eta metabolitoak');
    expect(start.match(/class="arrow"/g)).toHaveLength(2);
    expect(position(start, 'co2')).toBeGreaterThan(680);
    expect(position(frame(0.93, false), 'co2')).toBeCloseTo(500);
    const end = frame(0.96);
    expect(position(end, 'co2')).toBeLessThan(320);
    expect(position(end, 'o2')).toBe(position(start, 'o2'));
    expect(end).toContain('Bi odolak ez dira nahasten');
    expect(end).not.toContain('animateMotion');
  });
});
