import { AdminProjectDetails } from '@/features/admin/projects/components/AdminProjectsPage';
export default async function Page({ params }: { params: Promise<{ id: string }> }) { return <AdminProjectDetails id={(await params).id} />; }
