import AdminPageHeader from '@/features/admin/components/AdminPageHeader';
import AdminAboutForm from './AdminAboutForm';
import { readAbout } from '@/features/portfolio/server/repository';
export default async function AdminAboutPage() { return <><AdminPageHeader title="About section" description="Update the public About content." /><AdminAboutForm initial={await readAbout()} /></>; }
