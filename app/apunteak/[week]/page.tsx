import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ApunteakDeck, type DeckStage } from '@/components/apunteak/ApunteakDeck';
import { blueShare, DECK_WEEKS, deckOf, slideRefs } from '@/content/apunteak';
import { notesOf, sentenceText } from '@/content/notes-text';
import { getWeek } from '@/content/registry';
import { topicNo } from '@/content/topic-no';

export function generateStaticParams() {
  return DECK_WEEKS.map((week) => ({ week: String(week) }));
}

export async function generateMetadata({ params }: { params: Promise<{ week: string }> }): Promise<Metadata> {
  const { week } = await params;
  const deck = deckOf(Number(week));
  return { title: deck ? `${topicNo(deck.week)}. gaia · Apunte bisualak — EnbrioAtlas` : 'EnbrioAtlas' };
}

/** «Apunte bisualak»: the topic's notes as study slides beside the stage drawings (topic 13 for now). */
export default async function ApunteakPage({ params }: { params: Promise<{ week: string }> }) {
  const { week } = await params;
  const deck = deckOf(Number(week));
  const w = getWeek(Number(week));
  if (!deck || !w) notFound();

  // Everything heavy stays on the server: the client gets the stage times and the cited sentences.
  const text = new Map(notesOf(deck.week).flatMap((b) => b.sentences.map((s) => [s.id, sentenceText(s)] as const)));
  const original: Record<string, { text: string; blue: boolean }[]> = {};
  for (const item of deck.items)
    if (item.kind === 'slide') original[item.id] = slideRefs(item).map((id) => ({ text: text.get(id) ?? id, blue: blueShare(deck.week, id) >= 0.5 }));
  const stages: DeckStage[] = w.stages.map((s) => ({ id: s.id, title: s.title, beatAt: s.beats.map((b) => b.at) }));

  return <ApunteakDeck deck={deck} topic={topicNo(deck.week)} stages={stages} original={original} />;
}
