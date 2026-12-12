import { describe, expect, it } from 'vitest';
import { Chambers24, Hyaloid24, Lids24, Sclera24 } from '@/components/scenes/week24/Eye24a';
import { Retina24 } from '@/components/scenes/week24/Eye24b';
import { chamberSection } from '@/components/scenes/begia/ChamberLesson';
import { CorneaLesson, HyaloidLesson, ScleraLesson } from '@/components/scenes/begia/WallLessons';
import { RetinaLesson } from '@/components/scenes/begia/RetinaLessons';
import { week24 } from '@/content/weeks/week24';
import { w24 } from '@/content/notes-text/w24';
import { visionQuestions } from '@/lib/sim/motion/vision';

const stage = (id: string) => week24.stages.find(s => s.id === id)!;
const structure = (id: string) => week24.structures.find(s => s.id === id)!;
const quiz = (id: string) => week24.quiz.find(q => q.id === id)!;
const sentences = new Map(w24.flatMap(p => p.sentences.map(s => [s.id, s.parts.map(part => part.text).join('')] as const)));
const source = (id: string) => sentences.get('w24/' + id);

describe('22. Begia · the course text drives both views and assessment', () => {
  it('uses the same 3.3 and 3.3.2 cornea statement in both views, the study prompt and both tests', () => {
    expect(source('3.3/p3/s5')).toMatch(/ez dago odoleztatuta.*errefusik gertatzen ez/);
    expect(source('3.3.2/p3/s4')).toMatch(/ez dago odoleztatuta.*ez du errefusik/);
    const lesson = stage('esklerotika'), beat = lesson.beats[2], ask = beat.ask!;
    const test = quiz('w24-q-kornea');
    expect(beat.notes).toContain('w24/3.3/p3/s5');
    expect(stage('kornea').beats[1].notes).toContain('w24/3.3.2/p3/s3-s4');
    const [prompt, answer] = visionQuestions['24/esklerotika/3'];
    for (const q of [ask.q, prompt, test.question]) expect(q).toMatch(/Apunteen arabera.*errefusik/);
    for (const text of [ask.options[ask.answer], test.options[test.answer], answer]) expect(text).toMatch(/ez dagoelako odoleztatuta/i);
    for (const text of [test.explanation, beat.text, beat.key, lesson.intro, lesson.keyPoints.at(-1), Sclera24.spec.steps[2].note,
      ScleraLesson.spec.steps[2].note, structure('kornea').definition, stage('kornea').beats[1].text]) {
      expect(text).toMatch(/Apunteen arabera.*ez dago odoleztatuta.*errefusik/);
    }
    expect(ask.why[ask.answer]).toContain('errefusik eza');
    expect(CorneaLesson.spec.steps[1].note).toMatch(/aurreko ganbara/);
    expect(JSON.stringify([lesson, test, visionQuestions])).not.toMatch(/errefus arriskua|errefusa gerta/);
  });

  it('follows the vitreous, retina and choroid relationship from 3.3.1', () => {
    expect(source('3.3.1/p4/s2')).toContain('erretina koroidearen kontra');
    expect(source('3.3.1/p4/s3')).toContain('erretina koroidetik askatzen');
    const hyaloid = stage('arteria-hialoidea');
    const beat = hyaloid.beats[4], ask = beat.ask!;
    expect(beat.notes).toContain('w24/3.3.1/p4/s3');
    for (const text of [beat.idea, beat.text, Hyaloid24.spec.steps[4].note, HyaloidLesson.spec.steps[4].note,
      structure('erretinaren-desprendimendua').definition, hyaloid.keyPoints.at(-1)]) {
      expect(text).toMatch(/koroidetik/i);
    }
    expect(ask.options[ask.answer]).toMatch(/Koroideak.*odoleztatu/i);
    expect(ask.why[ask.answer]).toMatch(/koroideak odoleztatzen/);
  });

  it('keeps the ninth-week terminology in both modes and respects the taught-only omission', () => {
    expect(source('3.1/p4/s2')).toMatch(/9. astean.*fusionatu.*barrunbea desagertu/);
    const beat = stage('erretina').beats[2], step = Retina24.spec.steps[2];
    for (const text of [beat.text, beat.plain?.text, step.note, step.plainNote, RetinaLesson.spec.steps[2].note]) {
      expect(text).toMatch(/9\. aste.*fusiona/);
    }
    expect(beat.text).toContain('barrunbea');
    expect(beat.plain?.text).not.toContain('barrunbea');
    expect(step.plainNote).not.toContain('barrunbea');
  });

  it('shows the retinal cell loss in section 4 independently of recovered drainage', () => {
    expect(source('4/p9/s2')).toMatch(/presio.*zelula ganglionarrak hiltzen/);
    expect(source('4/p10/s1')).toContain('xurgapena konponduz');
    const step = stage('ganbarak').beats[3];
    for (const text of [step.text, step.key, Chambers24.spec.steps[3].note, quiz('w24-q-glaukoma').explanation]) {
      expect(text).toMatch(/presio.*zelula ganglionarrak/i);
    }
    const cells = (damaged: number, drain: number) => chamberSection({ flow: 1, drain, pressure: 1 - drain, damaged }).items
      .filter(it => it.id === 'zelula-ganglionarrak');
    const initial = cells(0, 1), blocked = cells(1, 0), restored = cells(1, 1);
    expect(initial.length).toBe(4);
    expect(initial[0].color).toBe(blocked[0].color);
    expect(initial[2].color).not.toBe(blocked[2].color);
    expect(restored).toEqual(blocked);
    expect(cells(0, 1)).toEqual(initial);
  });

  it('keeps the excess light and dark glasses example from section 5', () => {
    expect(source('5/p4/s2')).toContain('betaurreko ilunak');
    const lids = stage('betazalak');
    for (const text of [lids.beats[3].text, Lids24.spec.steps[3].note, structure('pigmentu-geruza').caution, lids.keyPoints.at(-1)]) {
      expect(text).toMatch(/betaurreko ilun/i);
    }
  });
});
