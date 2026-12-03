'use client';

import { useSiteSettings } from '@/features/site/components/SiteSettingsProvider';

export default function Toast() {
  const { toast } = useSiteSettings();
  return (
    <div id="toast" className={toast ? 'show' : ''} role="status" aria-live="polite">
      {toast}
    </div>
  );
}
