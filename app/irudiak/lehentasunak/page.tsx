import type { Metadata } from 'next';
import { ImagePriority } from '@/components/shell/ImagePriority';
import { buildImagePriority } from '@/lib/image-priority';

/** Every course image from topic 15 on (PDF figures and Belortzioak), highest priority first. */
export const metadata: Metadata = { title: 'Irudiak lehentasunez — EnbrioAtlas' };

const LIST = buildImagePriority();
const TOPICS = [...new Set(LIST.flatMap((x) => x.topics))].filter((t) => t >= 15).sort((a, b) => a - b);

export default function ImagePriorityPage() {
  return <ImagePriority list={LIST} topics={TOPICS} />;
}
