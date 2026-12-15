import { ExamFigures } from '@/components/shell/ExamFigures';

export const metadata = { title: 'Azterketarako lehentasunak · EnbrioAtlas' };

export default async function ExamImagePage({ searchParams }: { searchParams: Promise<{ irudia?: string }> }) {
  const { irudia } = await searchParams;
  return <ExamFigures key={irudia} code={irudia} />;
}
