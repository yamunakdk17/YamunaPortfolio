import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import ProjectDetailsPage from '@/features/projects/components/ProjectDetail';
import { getPublishedProjectBySlug } from '@/features/projects/server/repository';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);

  return {
    title: project ? `${project.title} | Yamuna Khadka` : 'Project not found',
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailsPage project={project} />;
}
