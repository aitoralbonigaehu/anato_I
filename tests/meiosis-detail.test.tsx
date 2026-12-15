import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { MeiosisDetail } from '@/components/scenes/week1/MeiosisDetail';

const frame = (t: number) => renderToStaticMarkup(<MeiosisDetail t={t} />);

describe('Week 1 · meiosis comparison', () => {
  it('follows plate astea-1-3 and the vocabulary in sections 3.1 and 3.2 for both lineages', () => {
    expect(frame(0).match(/46 kromosoma bikoitz/g)).toHaveLength(2);
    expect(frame(.25)).toContain('I. zatiketa meiotikoa');
    expect(frame(.46).match(/23 kromosoma bikoitz/g)).toHaveLength(2);
    expect(frame(1).match(/23 kromosoma bakun/g)).toHaveLength(2);
    expect(frame(1)).toContain('22 + X edo 22 + Y');
  });

  it('holds the secondary oocyte in metaphase while the spermatocytes divide', () => {
    const [egg, sperm] = frame(.63).split('Espermatogenesia');
    const [laterEgg, laterSperm] = frame(.73).split('Espermatogenesia');
    expect(egg).toContain('II. metafasean etenda');
    expect(laterEgg).toBe(egg);
    expect(laterSperm).not.toBe(sperm);
    expect(frame(.82)).toContain('Ernalkuntzarekin');
    expect(frame(1)).toContain('4 espermatida');
    expect(frame(1)).toContain('Obozito heldua');
    expect(frame(.63).split('Espermatogenesia')[0]).toBe(egg);
  });
});
