import { ExamPlan } from '@/components/shell/ExamPlan';

export const metadata = { title: 'Azterketa · EnbrioAtlas' };

export default async function ExamPage({ searchParams }: {
  searchParams: Promise<{ atala?: string; multzoa?: string }>;
}) {
  const { atala, multzoa } = await searchParams;
  return <ExamPlan section={atala} group={multzoa} />;
}
