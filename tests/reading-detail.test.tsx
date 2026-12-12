import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SpermDetail, spermSection } from '@/components/scenes/week1/SpermDetail';
import { ExchangeDetail } from '@/components/scenes/week6/ExchangeDetail';
import { allBlue, notesOf, sentenceAnchors, sentenceText } from '@/content/notes-text';
import { detailLessons, detailReference } from '@/content/detail-lessons';
import plates from '@/content/quick-figures.json';
import { readingDetail } from '@/lib/sim/reading-detail';

describe('close-ups reached from individual sentences', () => {
  it('pins real, taught sentences to a phase and a class image without replacing a direct link', () => {
    const images = new Set(plates.map(p => p.id));
    const sources = new Set<string>();
    for (const w of [1, 6]) for (const block of notesOf(w)) for (const s of block.sentences) {
      const route = readingDetail(s.id);
      if (!route) continue;
      expect(allBlue(s), s.id).toBe(false);
      expect(sentenceText(s).trim()).not.toBe('');
      expect(sentenceAnchors.get(s.id) ?? [], s.id).toHaveLength(0);
      const lesson = detailLessons[route.kind];
      expect(lesson.phases[route.phase], s.id).toBeDefined();
      lesson.phases.forEach((phase, i) => {
        const [plate, label] = detailReference(route, i);
        expect(images.has(plate), plate).toBe(true);
        expect(label).toBeTruthy();
        expect(phase.at * 200).toBeCloseTo(Math.round(phase.at * 200));
        if (i) expect(phase.at - lesson.phases[i - 1].at).toBeGreaterThan(.1);
      });
      sources.add(s.id);
    }
    expect(sources.size).toBe(77);
    expect([...sources].filter(s => s.startsWith('w6/'))).toHaveLength(4);
  });

  it('keeps the original nucleus, cuts back the cytoplasm and gathers the mitochondria around the proximal tail', () => {
    const draw = (t: number) => renderToStaticMarkup(<SpermDetail t={t}/>);
    const initial = draw(0);
    expect(initial).toContain('Golgi aparatua');
    expect(initial).not.toContain('Buztana<');
    expect(draw(.26)).toContain('Akrosoma<');
    expect(draw(.78)).toContain('Galdutako zitoplasma<');
    const end = draw(1);
    expect(end).toContain('Tarteko atala<');
    expect(end).not.toContain('Galdutako zitoplasma<');
    let prior = spermSection(0);
    for (let n = 1; n <= 200; n++) {
      const next = spermSection(n / 200);
      expect(next.rx * next.ry).toBeLessThanOrEqual(prior.rx * prior.ry);
      expect(next.cy + next.ry).toBeLessThan(next.bottom);
      expect(next.top).toBeLessThan(next.neck);
      expect(next.neck).toBeLessThan(next.cy - next.ry);
      expect(next.radius).toBeGreaterThan(next.rx);
      expect(next.cap).toBeGreaterThanOrEqual(prior.cap);
      expect(next.coil).toBeGreaterThanOrEqual(prior.coil);
      prior = next;
    }
    expect(draw(0)).toBe(initial);
  });

  it('separates the local infarct example from the functioning neighbouring villus', () => {
    const draw = (t: number) => renderToStaticMarkup(<ExchangeDetail t={t}/>);
    const relaxed = draw(0), last = draw(1);
    expect(last).toContain('Infartu lokala');
    expect(last).toContain('Trukerik ez');
    expect(last).toContain('Trukeak dirau');
    expect(detailLessons.exchange.phases.at(-1)?.caption).toMatch(/kasu batzuetan.*atal batzuk.*afuntzional/);
    expect(last).toContain('Karenaren atal afuntzionala');
    expect(last).not.toContain('Amaren odol-fluxurik gabe');
    expect(last).not.toBe(relaxed);
    for (const t of [0, .12, .3, .45, .55, .7, .82, .9, 1]) {
      expect(draw(t)).not.toMatch(/NaN|undefined|Infinity/);
    }
    expect(draw(0)).toBe(relaxed);
  });
});
