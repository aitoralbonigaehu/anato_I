import { describe, expect, it } from 'vitest';
import { blueShare, deckOf, deckSchemeOf, DECK_WEEKS, expandRef, slideRefs, stepNotTaught, type DeckSlide } from '@/content/apunteak';
import { w7 } from '@/content/notes-text/w7';
import { w8 } from '@/content/notes-text/w8';
import { w9 } from '@/content/notes-text/w9';
import { w10 } from '@/content/notes-text/w10';
import { w11 } from '@/content/notes-text/w11';
import { w12 } from '@/content/notes-text/w12';
import { w13 } from '@/content/notes-text/w13';
import { w14 } from '@/content/notes-text/w14';
import { w15 } from '@/content/notes-text/w15';
import { w16 } from '@/content/notes-text/w16';
import { w17 } from '@/content/notes-text/w17';
import { w18 } from '@/content/notes-text/w18';
import { w19 } from '@/content/notes-text/w19';
import { w20 } from '@/content/notes-text/w20';
import { w21 } from '@/content/notes-text/w21';
import { w22 } from '@/content/notes-text/w22';
import { w23 } from '@/content/notes-text/w23';
import { w24 } from '@/content/notes-text/w24';
import { partStateAt } from '@/content/sim-scheme';
import { getWeek } from '@/content/registry';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const NOTES = { 7: w7, 8: w8, 9: w9, 10: w10, 11: w11, 12: w12, 13: w13, 14: w14, 15: w15, 16: w16, 17: w17, 18: w18, 19: w19, 20: w20, 21: w21, 22: w22, 23: w23, 24: w24 } as const;
const sentenceText = (p: { text: string }[]) => p.map((x) => x.text).join('');

describe.each(DECK_WEEKS)('Apunte bisualak, topic %i', (week) => {
  const deck = deckOf(week)!;
  const notes = NOTES[week as keyof typeof NOTES];
  const slides = deck.items.filter((i): i is DeckSlide => i.kind === 'slide');
  const allIds = new Set(notes.flatMap((b) => b.sentences.map((s) => s.id)));

  it('cites every sentence of the notes (no fact skipped)', () => {
    const cited = new Set(slides.flatMap(slideRefs));
    const missing = notes
      .filter((b) => !['title', 'toc', 'h1', 'h2'].includes(b.kind))
      .flatMap((b) => b.sentences)
      .filter((s) => !/^[-\s]*$/.test(sentenceText(s.parts)))
      .filter((s) => !cited.has(s.id))
      .map((s) => `${s.id}: ${sentenceText(s.parts).slice(0, 60)}`);
    expect(missing).toEqual([]);
  });

  it('cites only sentences that exist', () => {
    const refs = slides.flatMap((s) => [...(s.notes ?? []), ...s.steps.flatMap((st) => st.notes), ...(s.warn ?? []).flatMap((w) => w.notes)]);
    expect(refs.flatMap(expandRef).filter((id) => !allIds.has(id))).toEqual([]);
  });

  it('draws real stages and beats, uses real recaps, groups and figures', () => {
    const w = getWeek(week)!;
    const scheme = deckSchemeOf(week)!;
    const groups = new Set(scheme.groups.map((g) => g.id));
    const bad: string[] = [];
    const ids = new Set<string>();
    for (const item of deck.items) {
      if (ids.has(item.id)) bad.push(`duplicate id ${item.id}`);
      ids.add(item.id);
      if (item.kind === 'recap') {
        if (!scheme.recaps?.some((r) => r.id === item.recap)) bad.push(`recap ${item.recap}`);
        continue;
      }
      if (!deck.sections.some((s) => item.section.startsWith(s.number))) bad.push(`${item.id}: section ${item.section}`);
      for (const st of [{ stage: item.stage, beat: 0 }, ...item.steps.map((s) => ({ stage: s.stage ?? item.stage, beat: s.beat }))]) {
        const stage = w.stages.find((x) => x.id === st.stage);
        if (!stage) bad.push(`${item.id}: stage ${st.stage}`);
        else if (st.beat < 0 || st.beat >= stage.beats.length) bad.push(`${item.id}: beat ${st.beat} of ${st.stage}`);
      }
      const texts = [item.lead, ...item.steps.map((s) => s.text), ...item.exam, ...item.ask.flat()];
      for (const t of texts)
        for (const m of t.matchAll(/\[\[([a-z]+):/g)) if (!['k', 'x', 'n', 'u'].includes(m[1]) && !groups.has(m[1])) bad.push(`${item.id}: mark ${m[1]}`);
      for (const t of texts) if ((t.match(/\[\[/g) ?? []).length !== (t.match(/\]\]/g) ?? []).length) bad.push(`${item.id}: unbalanced mark`);
      for (const f of item.figures ?? []) if (!existsSync(join('public', 'apunteak', String(week), f.file))) bad.push(`${item.id}: figure ${f.file}`);
      if (item.exam.length < 1 || item.ask.length < 1) bad.push(`${item.id}: needs exam lines and questions`);
    }
    expect(bad).toEqual([]);
  });

  it('draws a scheme whose plates, nodes and recaps fit the topic', () => {
    const w = getWeek(week)!;
    const scheme = deckSchemeOf(week)!;
    const beats = new Map(w.stages.map((s) => [s.id, s.beats.length]));
    const okAt = (p: { stage: string; beat: number }) => beats.has(p.stage) && p.beat >= 0 && p.beat < beats.get(p.stage)!;
    const groups = new Set(scheme.groups.map((g) => g.id));
    const nodes = new Map(scheme.nodes.map((n) => [n.id, n]));
    const bad: string[] = [];
    for (const g of scheme.groups) {
      if (['k', 'x', 'n', 'u'].includes(g.id)) bad.push(`group id ${g.id} clashes with a mark`);
      if (!okAt(g.at)) bad.push(`group ${g.id} at`);
    }
    for (const n of scheme.nodes) {
      if (!groups.has(n.group)) bad.push(`${n.id}: group ${n.group}`);
      if (!okAt(n.at)) bad.push(`${n.id}: at ${n.at.stage}/${n.at.beat}`);
      if (n.parentId && !nodes.has(n.parentId)) bad.push(`${n.id}: parent ${n.parentId}`);
      if (n.late && !okAt(n.late.at)) bad.push(`${n.id}: late at`);
    }
    const plateStages = new Set<string>();
    for (const pl of scheme.plates) {
      const n = beats.get(pl.stage);
      if (n === undefined) {
        bad.push(`plate ${pl.stage}`);
        continue;
      }
      plateStages.add(pl.stage);
      const ids = new Set<string>();
      for (const p of pl.parts) {
        if (ids.has(p.id)) bad.push(`${pl.stage}: duplicate part ${p.id}`);
        ids.add(p.id);
        for (const b of [p.at, p.goneAt, p.thinAt, p.labelFrom, p.labelUntil, p.renamed?.at, ...(p.alsoAt ?? [])])
          if (b !== undefined && (b < 0 || b >= n)) bad.push(`${pl.stage}/${p.id}: beat ${b}`);
        if (p.node && !nodes.has(p.node)) bad.push(`${pl.stage}/${p.id}: node ${p.node}`);
        if (p.group && !groups.has(p.group)) bad.push(`${pl.stage}/${p.id}: group ${p.group}`);
        if (p.labelAt && p.labelAt[0] > 92 && p.labelAt[0] < 208 && p.labelAt[0] !== 150) bad.push(`${pl.stage}/${p.id}: name outside the gutters`);
        if (p.kind === 'label' && !p.pin) bad.push(`${pl.stage}/${p.id}: label without pin`);
      }
      for (const r of [...(pl.rules ?? []), ...(pl.views ?? [])]) if (r.at < 0 || r.at >= n) bad.push(`${pl.stage}: rule/view beat ${r.at}`);
      for (const t of pl.tree) if (!nodes.has(t)) bad.push(`${pl.stage}: tree ${t}`);
      for (let b = 0; b < n; b++) if (!pl.parts.some((p) => partStateAt(p, b).shown)) bad.push(`${pl.stage}: empty at beat ${b}`);
    }
    // Every stage a slide shows has its plate.
    for (const it of deck.items) if (it.kind === 'slide') for (const st of [it.stage, ...it.steps.map((s) => s.stage ?? it.stage)]) if (!plateStages.has(st)) bad.push(`${it.id}: no plate for ${st}`);
    for (const r of scheme.recaps ?? []) {
      for (const st of r.stages) if (!beats.has(st)) bad.push(`recap ${r.id}: stage ${st}`);
      for (const g of r.groups) if (!groups.has(g)) bad.push(`recap ${r.id}: group ${g}`);
      for (const ids of Object.values(r.pick ?? {})) for (const id of ids) if (!nodes.has(id)) bad.push(`recap ${r.id}: pick ${id}`);
    }
    expect(bad).toEqual([]);
  });

  it('shows what is blue in the notes (not mentioned this year) as such', () => {
    // A wholly blue sentence cited by a step that is not blue itself must be marked [[u:…]] in that step.
    const bad = slides.flatMap((sl) =>
      sl.steps
        .filter((st) => !stepNotTaught(week, st))
        .filter((st) => st.notes.flatMap(expandRef).some((id) => blueShare(week, id) >= 0.9) && !st.text.includes('[[u:'))
        .map((st) => `${sl.id}: ${st.head}`),
    );
    expect(bad).toEqual([]);
  });
});
