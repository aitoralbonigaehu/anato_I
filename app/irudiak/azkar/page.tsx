import type { Metadata } from 'next';
import { QuickSession } from '@/components/shell/QuickSession';

/** "Saio azkarra": the course PDF figures and the Belortzioak figures in one short session, name by name. */
export const metadata: Metadata = { title: 'Saio azkarra — EnbrioAtlas' };

export default function QuickSessionPage() {
  return <QuickSession />;
}
