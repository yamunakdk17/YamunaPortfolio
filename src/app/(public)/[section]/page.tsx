import { notFound } from 'next/navigation';
import HomePage from '@/features/home/components/HomePage';
import SectionRouteScroll from '@/components/layout/SectionRouteScroll';
import { sectionFromSlug } from '@/features/site/config';

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const sectionConfig = sectionFromSlug(section);

  if (!sectionConfig) notFound();

  return (
    <>
      <SectionRouteScroll sectionId={sectionConfig.id} />
      <HomePage />
    </>
  );
}
