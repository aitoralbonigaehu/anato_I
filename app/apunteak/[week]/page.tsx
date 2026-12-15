import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ApunteakDeck, type DeckStage } from '@/components/apunteak/ApunteakDeck';
import { blueShare, deckOf, deckSchemeOf, slideRefs } from '@/content/apunteak';
import { courseDeckOf } from '@/content/apunteak/course-deck';
import { planStudy } from '@/content/apunteak/study-guide';
import { notesOf, sentenceText } from '@/content/notes-text';
import { getWeek, structures, weeks } from '@/content/registry';
import { topicLabel } from '@/content/topic-no';

const studyDeck = (week: number) => deckOf(week) ?? courseDeckOf(week);

export function generateStaticParams() {
  return weeks.map(({ week }) => ({ week: String(week) }));
}

export async function generateMetadata({ params }: { params: Promise<{ week: string }> }): Promise<Metadata> {
  const { week } = await params;
  const w = getWeek(Number(week));
  return { title: w ? `${topicLabel(w.week)} · Apunte bisualak — EnbrioAtlas` : 'EnbrioAtlas' };
}

export default async function ApunteakPage({ params }: { params: Promise<{ week: string }> }) {
  const { week } = await params;
  const w = getWeek(Number(week));
  if (!w) notFound();
  const source = studyDeck(w.week);
  if (!source) notFound();
  const { deck, guide } = planStudy(source);

  // Everything heavy stays on the server: the client gets the stage times and the cited sentences.
  const text = new Map(notesOf(deck.week).flatMap((b) => b.sentences.map((s) => [s.id, sentenceText(s)] as const)));
  const original: Record<string, { text: string; blue: boolean }[]> = {};
  for (const item of deck.items)
    if (item.kind === 'slide') original[item.id] = slideRefs(item).map((id) => ({ text: text.get(id) ?? id, blue: blueShare(deck.week, id) >= 0.5 }));
  const stages: DeckStage[] = w.stages.map((s) => ({ id: s.id, title: s.title, beatAt: s.beats.map((b) => b.at), has3D: s.views.some(v => v.id === '3d') }));
  const scheme = deckSchemeOf(w.week);
  const ids = new Set([
    ...scheme?.nodes.map(n => n.structureId) ?? [],
    ...scheme?.plates.flatMap(p => p.parts.map(part => part.structureId)) ?? [],
  ]);
  const definitions = Object.fromEntries([...ids].flatMap(id => {
    const s = id && structures.get(id);
    return s ? [[id, { name: s.name, definition: s.definition, fate: s.fate }]] : [];
  }));

  return <ApunteakDeck key={deck.week} deck={deck} guide={guide} stages={stages} original={original} definitions={definitions} />;
}
