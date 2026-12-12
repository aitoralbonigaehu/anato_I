import { ExamAnalysis } from '@/components/shell/ExamAnalysis';

export const metadata = { title: 'Azterketen analisia · EnbrioAtlas' };

export default async function AnalysisPage({ searchParams }: {
  searchParams: Promise<{ gaia?: string; modua?: string }>;
}) {
  const { gaia, modua } = await searchParams;
  const n = Number(gaia);
  return <ExamAnalysis initial={Number.isInteger(n) && n >= 1 && n <= 22 ? n : 14} images={modua === 'irudiak'} />;
}
