import AdminPageHeader from '@/features/admin/components/AdminPageHeader';
import AdminCollectionEditor from '@/features/admin/components/AdminCollectionEditor';
import { readCollection } from '@/features/portfolio/server/repository';
export default async function AdminEducationPage() { const items = await readCollection('education'); return <><AdminPageHeader title="Education" description="Manage your education history." /><AdminCollectionEditor type="education" title="Education" description="Manage your education history." items={items} /></>; }
