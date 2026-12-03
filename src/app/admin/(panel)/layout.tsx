import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import AdminSidebar from '@/features/admin/components/AdminSidebar';
import { isAdminSignedIn } from '@/features/auth/server/session';

export const metadata: Metadata = { title: 'Portfolio admin', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function AdminPanelLayout({ children }: { children: ReactNode }) {
  if (!(await isAdminSignedIn())) redirect('/admin/login');
  return (
    <div className="admin-shell">
      <AdminSidebar />
      <main className="admin-main">{children}</main>
    </div>
  );
}
