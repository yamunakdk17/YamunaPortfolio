import AdminPageHeader from '@/features/admin/components/AdminPageHeader';
import AdminCollectionEditor from '@/features/admin/components/AdminCollectionEditor';
import { readCollection } from '@/features/portfolio/server/repository';
export default async function AdminAchievementsPage() { const items = await readCollection('achievements'); return <><AdminPageHeader title="Achievements and certifications" description="Manage your public credentials." /><AdminCollectionEditor type="achievements" title="Achievements" description="Manage your public credentials." items={items} /></>; }
