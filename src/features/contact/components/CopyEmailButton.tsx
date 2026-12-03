'use client';

import { useSiteSettings } from '@/features/site/components/SiteSettingsProvider';

export default function CopyEmailButton({ email }: { email: string }) {
  const { showToast } = useSiteSettings();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email copied to clipboard');
    } catch {
      showToast(email);
    }
  };
  return (
    <button className="rounded-full border border-[color:var(--line-strong)] bg-transparent px-3 py-[3px] font-[family-name:var(--display)] text-xs font-medium text-[color:var(--muted)] transition-colors hover:border-[color:var(--g2)] hover:text-[color:var(--text)]" type="button" onClick={copy}>
      Copy
    </button>
  );
}
