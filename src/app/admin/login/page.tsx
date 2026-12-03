import type { Metadata } from 'next';
import Link from 'next/link';
import LoginForm from '@/features/auth/components/LoginForm';

export const metadata: Metadata = { title: 'Admin sign in', robots: { index: false } };

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-svh w-full flex-col items-center justify-center gap-3 px-[18px] py-8">
      <Link className="w-full max-w-[520px] px-1.5 py-3.5 text-sm text-muted-foreground no-underline hover:text-foreground" href="/">
        {'<- Back to portfolio'}
      </Link>
      <h1 className="w-full max-w-[520px] font-[family-name:var(--display)] text-4xl font-bold">Portfolio admin</h1>
      <LoginForm />
    </main>
  );
}
