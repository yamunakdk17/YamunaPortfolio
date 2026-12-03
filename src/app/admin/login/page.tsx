import type { Metadata } from 'next';
import LoginForm from '@/features/auth/components/LoginForm';

export const metadata: Metadata = { title: 'Admin sign in', robots: { index: false } };

export default function AdminLoginPage() {
  return (
    <main className="admin-page">
      <a className="btn btn-text" href="/">
        {'<- Back to portfolio'}
      </a>
      <h1 className="grad">Portfolio admin</h1>
      <LoginForm />
    </main>
  );
}
