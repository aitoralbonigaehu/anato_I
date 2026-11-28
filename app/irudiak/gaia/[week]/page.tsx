import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TopicFigureMap } from '@/components/shell/TopicFigureMap';
import map from '@/content/topic-figure-map.json';
import type { MapTopic } from '@/lib/topic-figure-map-build';

/** Irudi-eskema of one topic (15 on): content/topic-figure-map.json, built by tests/topic-figure-map.test.ts. */
const MAP = map as unknown as Record<string, MapTopic>;
const TOPICS = Object.values(MAP).map((t) => ({ week: t.week, topic: t.topic, title: t.title }));

export function generateStaticParams() {
  return Object.keys(MAP).map((week) => ({ week }));
}

export async function generateMetadata({ params }: { params: Promise<{ week: string }> }): Promise<Metadata> {
  const { week } = await params;
  const t = MAP[week];
  return { title: t ? `${t.topic}. gaia · Irudi-eskema — EnbrioAtlas` : 'EnbrioAtlas' };
}

export default async function TopicFigureMapPage({ params }: { params: Promise<{ week: string }> }) {
  const { week } = await params;
  const t = MAP[week];
  if (!t) notFound();
  return <TopicFigureMap data={t} topics={TOPICS} />;
}
