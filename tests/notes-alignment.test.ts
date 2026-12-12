import { describe, expect, it } from 'vitest';
import { week1 } from '@/content/weeks/week1';
import { week16 } from '@/content/weeks/week16';
import { w1 } from '@/content/notes-text/w1';
import { w16 } from '@/content/notes-text/w16';
import { w19 } from '@/content/notes-text/w19';
import { w20 } from '@/content/notes-text/w20';
import { w21 } from '@/content/notes-text/w21';
import { w22 } from '@/content/notes-text/w22';
import { cordQuestions } from '@/lib/sim/motion/cord';
import { uroQuestions } from '@/lib/sim/motion/uro';
import { brainQuestions } from '@/lib/sim/motion/brain';
import { frameHeads } from '@/content/apunteak/course-heads';
import { Fertilization3D } from '@/components/scenes/week1/Conceptus3D';
import { Midbrain19, Midbrain31 } from '@/components/scenes/week19/Stem19';
import { Plate19, Plate31 } from '@/components/scenes/week19/Neural19';

const notes = new Map([w1,w16,w19,w20,w21,w22].flatMap(pages => pages.flatMap(p =>
  p.sentences.map(s => [s.id, s.parts.map(part => part.text).join('').trim()] as const)
)));
describe('The class passages are the assessment reference', () => {
  it('keeps the third phase and the explanation that follows it in the order of §4.2', () => {
    const { beats } = week1.stages.find(s => s.id === 'ernalkuntza')!;
    expect(notes.get('w1/4.2/p8/s2')).toMatch(/Espermatozoide bakar batek/);
    expect(notes.get('w1/4.2/p9/s1')).toContain('Mintz plasmatikoaren fusioa');
    expect(notes.get('w1/4.2/p9/s4')).toContain('GUNE ERREAKZIOA');
    expect(beats[2].notes).toContain('w1/4.2/p8/s1-s2');
    expect(beats[3].notes).toContain('w1/4.2/p9/s1-s2');
    expect(beats[4].notes).toContain('w1/4.2/p9/s3-s4');
    expect(beats[3].text).toMatch(/3\. fasea.*fusioa/);
    const quiz = week1.quiz.find(q => q.id === 'w1-q-kortikala')!;
    for (const text of [quiz.options[quiz.answer], quiz.explanation, beats[4].text,
      Fertilization3D.spec.steps[4].note, frameHeads['1/ernalkuntza'][4]]) {
      expect(text).toMatch(/gune erreakzio/i);
    }
  });

  it('takes the approximate morula count and the wall of implantation from the text', () => {
    expect(notes.get('w1/4.3/p3/s4')).toContain('16 zelula inguru');
    expect(notes.get('w1/4.5/p3/s3')).toContain('atzeko paretan');
    for (const id of ['ibilbidea', 'segmentazioa']) {
      const stage = week1.stages.find(s => s.id === id)!;
      expect(stage.beats.find(b => b.notes?.includes('w1/4.3/p3/s4-s6'))?.text).toContain('16 zelula inguru');
    }
    const test = week1.quiz.find(q => q.id === 'w1-q-habiratzea')!;
    expect(test.options[test.answer]).toContain('atzeko paretako endometrioan');
    expect(JSON.stringify([week1.stages,week1.quiz])).not.toMatch(/12–16 zelula|58–107|atzeko \(edo aurreko\)/);
  });

  it('follows the two walls and named structures of §4.1 in the model and both tests', () => {
    expect(notes.get('w16/4.1/p6/s1')).toContain('luzapen baginalaren bi hormak estutuko dira');
    expect(notes.get('w16/4.1/p6/s3')).toMatch(/nerbio.*arteria.*zain.*deferente/);
    const beat = week16.stages.find(s => s.id === 'jaisketa-arrak')!.beats.at(-1)!;
    expect(beat.text).toMatch(/bi hormak estutu.*iztai hodia/);
    const ask = beat.ask!, test = week16.quiz.find(q => q.stageId === 'jaisketa-arrak')!;
    expect(ask.options[ask.answer]).toContain('guztiz ez ixtearekin');
    expect(test.options[test.answer]).toContain('hormak estututa');
    expect(uroQuestions['16/jaisketa-arrak/5'][1]).toMatch(/nerbio.*arteri.*zain.*deferente/);
  });

  it('uses the selected edition of the neural plate even in the teaching prompt', () => {
    expect(notes.get('w19/4/p3/s4')).toMatch(/Aurreko neuroporoa 25.*atzeko neuroporoa 27\/28/);
    expect(notes.get('w21/9/p3/s3')).toMatch(/Atzeko neuroporoa 25.*aurreko neuroporoa 28/);
    expect(Plate19.spec.steps[3].note).toMatch(/Aurreko neuroporoa 25.*atzekoa 27/);
    expect(Plate31.spec.steps[3].note).toMatch(/Atzekoa 25.*aurrekoa 28/);
    expect(Plate31.spec.steps[3].plainNote).toContain('Atzekoa lehenik');
    expect(cordQuestions['19/plaka-neurala/4'][1]).toContain('Mutur kaudala');
    expect(cordQuestions['21/plaka-neurala/4'][1]).toContain('Atzekoa');
  });

  it('distinguishes the two versions of section 2.4 in the flow as well as the caption', () => {
    expect(notes.get('w20/2.4/p15/s3')).toContain('ez da dopaminarik iritsiko');
    expect(notes.get('w22/2.4/p11/s3')).toContain('ez da behar den kopuruan');
    const a = Midbrain19.spec.steps.at(-1)!, b = Midbrain31.spec.steps.at(-1)!;
    expect(a.note).toContain('ez da dopaminarik');
    expect(b.note).toContain('ez da behar beste');
    expect((a.to as {pd: number}).pd).toBe(1);
    expect((b.to as {pd: number}).pd).toBeGreaterThan(0);
    expect((b.to as {pd: number}).pd).toBeLessThan(1);
    expect(brainQuestions['20/mesentzefaloa/7'][1]).toContain('32. taldeko');
    expect(brainQuestions['22/mesentzefaloa/7'][1]).toContain('31. taldeko');
  });
});
