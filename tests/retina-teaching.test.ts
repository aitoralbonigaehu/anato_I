import { describe, expect, it } from 'vitest';
import { Hyaloid24, Lids24 } from '@/components/scenes/week24/Eye24a';
import { Retina24 } from '@/components/scenes/week24/Eye24b';
import { week24 } from '@/content/weeks/week24';

const stage = (id: string) => week24.stages.find(s => s.id === id)!;
const structure = (id: string) => week24.structures.find(s => s.id === id)!;

describe('22. Begia · erretina', () => {
  it('distinguishes the plane of detachment from the source of nutrients', () => {
    const hyaloid = stage('arteria-hialoidea');
    const beat = hyaloid.beats[4];
    const ask = beat.ask!;
    const scene = Hyaloid24.spec.steps[4];
    for (const wording of [beat.idea, beat.text, scene.note, structure('erretinaren-desprendimendua').definition, hyaloid.keyPoints.at(-1)]) {
      expect(wording).toMatch(/neurosentsoriala pigmentu epiteliotik aska/i);
    }
    expect(ask.options[ask.answer]).toMatch(/koroide.*oxigeno.*mantenugai/i);
    expect(ask.why[ask.answer]).toMatch(/pigmentu epiteliotik/);
    expect(JSON.stringify([week24, scene])).not.toMatch(/koroidetik askat|erretina koroidearen kontra|hil egingo da/i);
  });

  it('keeps the class timing and separable layers in both modes, with the cavity only in the full explanation', () => {
    const beat = stage('erretina').beats[2];
    const step = Retina24.spec.steps[2];
    for (const wording of [beat.text, beat.plain?.text, step.note, step.plainNote]) {
      expect(wording).toContain('9. aste');
      expect(wording).toMatch(/kontaktu estuan|elkar ukitzen/);
      expect(wording).toMatch(/bereiz daitezke|banandu egin daitezke/);
    }
    expect(beat.text).toContain('barrunbea');
    expect(beat.plain?.text).not.toContain('barrunbea');
    expect(step.plainNote).not.toContain('barrunbea');
  });

  it('describes variable melanin levels and possible sensitivity to light', () => {
    const lids = stage('betazalak');
    for (const wording of [lids.beats[3].text, Lids24.spec.steps[3].note, structure('pigmentu-geruza').caution, lids.keyPoints.at(-1)]) {
      expect(wording).toMatch(/albinismo.*melanina gutxi.*batere/i);
      expect(wording).toMatch(/dakieke.*fotofobia|fotofobia.*daiteke/);
      expect(wording).not.toMatch(/albinoek|betaurreko ilunak behar/i);
    }
  });
});
