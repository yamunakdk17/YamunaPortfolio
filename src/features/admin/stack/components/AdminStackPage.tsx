import AdminPageHeader from '@/features/admin/components/AdminPageHeader';
import AdminStackForm from './AdminStackForm';
import { readCollection } from '@/features/portfolio/server/repository';
export default async function AdminStackPage() { return <><AdminPageHeader title="Technology stack" description="Manage the technologies displayed on your portfolio." /><AdminStackForm initial={await readCollection('stack')} /></>; }
