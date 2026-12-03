import AdminPageHeader from '@/features/admin/components/AdminPageHeader';
import AdminSettingsForm from './AdminSettingsForm';
import { readCvUrl } from '@/features/portfolio/server/repository';
export default async function AdminSettingsPage() { return <><AdminPageHeader title="Settings / CV" description="Manage the global CV link used by portfolio download buttons." /><AdminSettingsForm cvUrl={await readCvUrl()} /></>; }
