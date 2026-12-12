import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { FollicleDetail } from '@/components/scenes/week1/FollicleDetail';

function frame(t: number) {
  return renderToStaticMarkup(<FollicleDetail t={t} />);
}

describe('Follicle maturation before ovulation (w1/3.2)', () => {
  it.each([
    [0, 'Zelula folikular lauak', 'Alde peluzidoa'],
    [0.22, 'Epitelio-zelula kubikoak', 'Geruza pikorduna'],
    [0.42, 'Geruza pikorduna', 'barrunbe txikiak'],
    [0.6, 'Likidoz betetako barrunbe txikiak', 'Folikuluaren antroa'],
    [0.8, 'Folikuluaren antroa', 'barrunbe txikiak'],
    [1, 'Kumulu ooforoa', 'Obozito sekundarioa'],
  ] as const)('shows the corresponding structures at t=%s', (t, shown, absent) => {
    const svg = frame(t);
    const labels = svg.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    expect(svg).not.toMatch(/NaN|Infinity/);
    expect(labels).toContain(shown);
    expect(labels).not.toContain(absent);
    expect(labels).toContain('Obozito primarioa');
    if (t >= 0.42) expect(labels).toContain('Alde peluzidoa');
    if (t >= 0.8) expect(labels).toContain('Koroa erradiatua');
  });

  it('reproduces the same intermediate section after scrubbing to the end', () => {
    const pockets = frame(0.6);
    expect(frame(1)).not.toBe(pockets);
    expect(frame(0.6)).toBe(pockets);
  });
});
