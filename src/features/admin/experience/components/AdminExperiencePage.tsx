import AdminPageHeader from '@/features/admin/components/AdminPageHeader';
import AdminCollectionEditor from '@/features/admin/components/AdminCollectionEditor';
import { readCollection } from '@/features/portfolio/server/repository';
export default async function AdminExperiencePage() { const items = await readCollection('experience'); return <><AdminPageHeader title="Experience" description="Manage your professional experience." /><AdminCollectionEditor type="experience" title="Experience" description="Manage your professional experience." items={items} /></>; }
