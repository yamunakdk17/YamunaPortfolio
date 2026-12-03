import AdminPageHeader from '@/features/admin/components/AdminPageHeader';
import AdminMessagesTable from './AdminMessagesTable';
import { listMessages } from '@/features/contact/server/repository';
export default async function AdminMessagesPage() { return <><AdminPageHeader title="Messages" description="Contact form messages sent to your portfolio." /><AdminMessagesTable initial={await listMessages()} /></>; }
