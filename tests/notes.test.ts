import { describe, expect, it } from 'vitest';
import { weeks } from '@/content/registry';
import { NOTES, sectionLabel, sectionOf } from '@/content/notes';
import { EXAM_DATES } from '@/content/examDates';
import { createHash } from 'node:crypto';
import { blockText, expandNotes, firstAnchorInSection, NOTES_EXCEPTIONS, notesOf, sectionMatches, sentence, sentenceAnchors } from '@/content/notes-text';

describe('original notes and reviewed alignment', () => {
  const lengths = [17921, 10991, 17577, 23697, 13010, 18297, 16479, 23379, 27720, 20337, 25845, 21028, 25568, 37344, 28335, 26907, 17870, 29947, 34370, 22690, 36923, 15742, 16230, 18577];
  const hashes = [
    'f8abeb46de6a656b112e6b89b9c99802bab9a7af8affd6c63ed4ac2a6e0524db',
    'fd368f4eb7b398bec5c5275cd244233a86f4f5e099f796bbf42328b3ac32994c',
    'a30f3bef515434dc3696800623caffe24375e9782bb688f35ada7160c677d4ee',
    '87cdeecd4f3886bf3372b8acc920b229a29850a39b48b205fe59d7f2ceb21b28',
    '4854deb7f05ef579b31896d81de6007cfda719875d8a2843d8dbd2b9174c05dd',
    '22cbeeff3550f3b502b61bbeec542930188777fde34fe7f28312142656565e59',
    '3ff817a459121d8815f306779180034e2635d43d7d3750fff30669e3afed94bb',
    '283f68c3b4838d9ac8dd8be2e6617080f7cb0dfcc95113be7aaabee3f8415ec1',
    'b9b2006e6ced9c2db74e985ecde931868e94099e01eee7097c400b396866b7fb',
    '12d093ae63a37f01e7997b93515016971eac2848edc3151a6d3f949ad7e5aa2c',
    'b6dc48e720d4e15cb11fc0eab3e5ea8a0266c6ab00d7a7f2e3c01acf669260bc',
    '69a95d546d5a4b1098039876ec8a68b5549afe5f26afb802937ebb34c035540f',
    '816d77d255a1465d856f16a63b9e03939b3513406234c9602125776a6e2c25eb',
    // Topic 14: both PDFs (part 1, then part 2), joined.
    '295fb1d6d0829f412378c727df6813ab8ed6f1023b639fe0f3e9247b7189d376',
    // Topics 15–18: the owner's final notes of 2026-11-18 (18 came as DOCX, exported to PDF with Word), without the remarks.
    'b2d1a16ab54d56b0c193bb93eb4b6c7a9f9fee8b201f72f1d2b30877b35546a8',
    '3546d6762b6b3019974891c6a3668c2b4af83840d94ed6369284473f009e1477',
    '36e2ef89f2d21fed34f221f8bbe9435f28953f01091754e46c9bafed7a800779',
    'd57ac15a5422c83050368e3b75e13fdb2f6e07a46a0d58c4303b39fe2fb753dd',
    // Topic 19: the new notes of 2026-11-23 (PDF, 11 sections).
    '71684057bd756f6edafc1258f4aaf06fae6f7adeba0620f8dfe24559bf9eb055',
    // Topic 20 (class 32): "Copy of 20. GAIA_ ENTZEFALOAREN GARAPENA (ZUZENDUTA)", 2026-11-27 (DOCX exported to PDF).
    'd7d5b9e06535f5e6f2ef15d8af29ad4ff29b4dfbce1afdcd5b70fda0504b9ce0',
    // Topics 19 and 20 of class 31 (ids 21, 22): "19. GAIA. NERBIO SISTEMA (zuzenduta)" (without the note-takers' FALTAFOTO and "hau azalpenean gehitu"), "20. GAIA_ … (ZUZENDU GABE)".
    '1515dad6a039967c3f3731c9f07f6581301f321a6f0446980ca91eac674defc7',
    '22bf83ad68e17d8e6ff5e20fcdc4caafcd3b74c2fb1a762432c6fbb77fe63cfe',
    // Topics 21 (ear) and 22 (eye), ids 23 and 24: "21. GAIA_ BELARRIA (zuzenduta)", "22. GAIA BEGIA (zuzenduta)" (DOCX).
    '30b9ccfe6deb33b3c9e5ccaaf42d413f20a39c45217b4420701a79e86f975c31',
    '6ddc512ec0255b654d1d3635b62cb014cb856f52652246e8e9ce6d7a3fe36ca2',
  ];

  it('pins the complete original text of each of the PDFs', () => {
    for (const w of weeks) {
      const text = notesOf(w.week).map(blockText).join(' ');
      expect(text.length, `w${w.week}`).toBe(lengths[w.week - 1]);
      expect(createHash('sha256').update(text).digest('hex'), `w${w.week}`).toBe(hashes[w.week - 1]);
    }
  });

  it('has unique block and sentence ids across all topics', () => {
    const ids = weeks.flatMap(w => notesOf(w.week).flatMap(b => [b.id, ...b.sentences.map(s => s.id)]));
    expect(new Set(ids).size).toBe(ids.length);
    for (const w of weeks) for (const b of notesOf(w.week)) for (const s of b.sentences) {
      expect(s.id).toMatch(new RegExp(`^w${w.week}/[^/]+/p\\d+/s\\d+$`));
      expect(sentence(s.id)).toBe(s);
    }
  });

  it('gives every beat real anchors or a justified source exception', () => {
    let count = 0, unmapped = 0;
    for (const w of weeks) for (const stage of w.stages) stage.beats.forEach((beat, i) => {
      count++;
      const key = `${w.week}/${stage.id}/${i}`;
      const refs = expandNotes(beat.notes);
      if (!refs.length) {
        unmapped++;
        expect(NOTES_EXCEPTIONS[key]?.reason, key).toBeTruthy();
        expect(NOTES_EXCEPTIONS[key]?.sections, key).toBeUndefined();
      }
      for (const id of refs) expect(sentence(id), `${key}: ${id}`).toBeDefined();
    });
    expect(count).toBe(1901);
    // The second: topic 10 stage 6's summary step (the flat map of the derivatives).
    expect(unmapped).toBe(2);
  });

  it('keeps anchors in the stage sections or an explicitly reviewed exception', () => {
    for (const w of weeks) for (const stage of w.stages) stage.beats.forEach((beat, i) => {
      const key = `${w.week}/${stage.id}/${i}`;
      const config = sectionOf(w.week, stage.id)!.section;
      const exception = NOTES_EXCEPTIONS[key] ?? NOTES_EXCEPTIONS[`${w.week}/${stage.id}`];
      for (const id of expandNotes(beat.notes)) {
        expect(id.startsWith(`w${w.week}/`), key).toBe(true);
        const section = id.split('/')[1];
        expect(sectionMatches(section, config) || !!exception?.sections?.includes(section), `${key}: ${id}`).toBe(true);
      }
    });
  });

  it('round trips every phrase to the exact stage and beat', () => {
    for (const w of weeks) for (const stage of w.stages) stage.beats.forEach((beat, i) => {
      for (const id of expandNotes(beat.notes)) expect(sentenceAnchors.get(id)).toContainEqual({ week: w.week, stageId: stage.id, beat: i });
    });
    for (const [id, refs] of sentenceAnchors) for (const ref of refs) {
      const stage = weeks.find(w => w.week === ref.week)!.stages.find(s => s.id === ref.stageId)!;
      expect(expandNotes(stage.beats[ref.beat].notes)).toContain(id);
    }
  });

  it('expands explicit paragraph ranges without masking invalid ids', () => {
    expect(expandNotes(['w1/4.2/p3/s1-s3', 'w1/4.2/p3/s2'])).toEqual(['w1/4.2/p3/s1', 'w1/4.2/p3/s2', 'w1/4.2/p3/s3']);
    expect(sentence(expandNotes(['w1/4.2/p3/s3-s1'])[0])).toBeUndefined();
    expect(sentence('unknown')).toBeUndefined();
  });

  it('routes original TOC subsections, merged sections and non-simulated text', () => {
    expect(firstAnchorInSection(1, '4')).toEqual({ week: 1, stageId: 'ibilbidea', beat: 0 });
    expect(firstAnchorInSection(1, '3.1')).toBeUndefined();
    expect(firstAnchorInSection(4, '3.3')?.stageId).toBe('bitarteko-eta-alboko-mesodermoa');
    expect(firstAnchorInSection(6, '1.4')?.stageId).toBe('biloxka-askeak');
    expect(firstAnchorInSection(6, '3.2')?.stageId).toBe('karena-aterminoa');
  });
});

describe('notes table of contents', () => {
  it('puts every stage in exactly one section, in the order they are played', () => {
    for (const w of weeks) {
      const listed = (NOTES[w.week] ?? []).flatMap((s) => s.stages);
      expect(listed, `${w.week}. gaia`).toEqual(w.stages.map((s) => s.id));
    }
  });

  it('numbers sections as the notes do and explains the empty ones', () => {
    for (const [week, list] of Object.entries(NOTES)) {
      for (const s of list) {
        expect(s.n, `${week}/${s.title}`).toMatch(/^\d+(\.\d+){0,2}(–\d+(\.\d+)?)?$/);
        expect(s.depth === 1, `${week}/${s.n}`).toBe(s.n.includes('.'));
        // A heading without stages either explains why, or is followed by its sub-headings.
        if (!s.stages.length) {
          const next = list[list.indexOf(s) + 1];
          expect(!!s.note || next?.depth === 1, `${week}/${s.n}`).toBe(true);
        }
      }
    }
  });

  it('finds the parent heading of a sub-heading', () => {
    const r = sectionOf(4, 'somitak');
    expect(r && sectionLabel(r.section)).toBe('3.1 Mesodermo paraxialean gertatutako aldaketak');
    expect(r?.parent && sectionLabel(r.parent)).toBe('3. Mesodermoaren eratorriak');
    expect(sectionOf(4, 'neurulazioa')?.section.title).toBe('Ektodermoaren eratorriak');
  });
});

describe('exam dates', () => {
  it('pin to real steps and take their numbers from the step itself', () => {
    for (const [key, byAt] of Object.entries(EXAM_DATES)) {
      const [wn, sid] = key.split('/');
      const stage = weeks.find((w) => w.week === Number(wn))?.stages.find((s) => s.id === sid);
      expect(stage, key).toBeDefined();
      for (const [at, list] of Object.entries(byAt)) {
        const beat = stage!.beats.find((b) => b.at === Number(at));
        expect(beat, `${key}@${at}`).toBeDefined();
        const source = [beat!.text, beat!.idea, beat!.exam, stage!.day].join(' ');
        for (const d of list) for (const num of d.when.match(/\d+(,\d+)?/g) ?? []) expect(source, `${key}@${at}: ${d.when}`).toContain(num);
      }
    }
  });
});

// The owner studies from the notes and then looks for the same picture in the simulator: every figure the
// notes print needs a step whose picture looks like it, linked from its caption ("Simulazioan ikusi").
describe('figure parity: notes captions link to a matching step', () => {
  const captions = (week: number) => notesOf(week).filter((b) => b.kind === 'caption');
  const linked = (b: ReturnType<typeof captions>[number]) => b.sentences.some((s) => sentenceAnchors.has(s.id));

  it('links every topic 7 figure caption', () => {
    const open = captions(7).filter((b) => !linked(b)).map((b) => `${b.id}: ${blockText(b)}`);
    expect(open).toEqual([]);
  });

  it('opens 2.1 on the notes figure A → C (the fold of stage 1), not on the finished abdomen', () => {
    const refs = sentenceAnchors.get('w7/2.1/p5/s1') ?? [];
    expect(refs[0]).toEqual({ week: 7, stageId: 'peritoneo-barrunbea', beat: 0 });
    const stage = weeks.find((w) => w.week === 7)!.stages.find((s) => s.id === 'peritoneo-barrunbea')!;
    // In 3D: step 1 is the fold itself, from the flat disc (A) to the closed body (C). The drawing stays one tap away.
    expect(stage.beats[0].view).toBe('3d');
    const { spec } = stage.views.find((v) => v.id === '3d')!.scene as unknown as { spec: { pose: Record<string, number>; steps: { to: Record<string, number> }[] } };
    expect([spec.pose.fold, spec.pose.shut, spec.steps[0].to.shut]).toEqual([0, 0, 1]);
    expect(stage.views.map((v) => v.id)).toEqual(expect.arrayContaining(['irudia', 'zeharkakoa']));
  });

  it('keeps the linked captions of topics 8 and 9 linked', () => {
    for (const week of [8, 9]) for (const b of captions(week)) if (!blockText(b).trim().match(/^([\s○•*-]*|Grisez dagoena .*)$/)) {
      expect(linked(b), `${b.id}: ${blockText(b).slice(0, 60)}`).toBe(true);
    }
  });
});
