import { ExamPlan } from '@/components/shell/ExamPlan';

export const metadata = { title: 'Beste batzuk · EnbrioAtlas' };

export default async function ExamPage({ searchParams }: {
  searchParams: Promise<{ atala?: string; multzoa?: string }>;
}) {
  const { atala, multzoa } = await searchParams;
  return <ExamPlan key={JSON.stringify([atala,multzoa])} section={atala} group={multzoa} />;
}
