import type { Metadata } from 'next';
import { ImageProgress } from '@/components/shell/ImageProgress';
import { buildImagePriority } from '@/lib/image-priority';

/** "Nire irudiak": the student's progress with the images from topic 15 on, the weakest at hand. */
export const metadata: Metadata = { title: 'Nire irudiak — EnbrioAtlas' };

const LIST = buildImagePriority();
const TOPICS = [...new Set(LIST.flatMap((x) => x.topics))].filter((t) => t >= 15).sort((a, b) => a - b);

export default function ImageProgressPage() {
  return <ImageProgress list={LIST} topics={TOPICS} />;
}
