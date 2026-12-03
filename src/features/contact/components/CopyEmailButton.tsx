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
    <button className="copy" type="button" onClick={copy}>
      Copy
    </button>
  );
}
