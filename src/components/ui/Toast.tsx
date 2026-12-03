'use client';

import { useSiteSettings } from '@/features/site/components/SiteSettingsProvider';

export default function Toast() {
  const { toast } = useSiteSettings();
  return (
    <div className={`pointer-events-none fixed bottom-[calc(26px+env(safe-area-inset-bottom,0px))] left-1/2 z-[960] -translate-x-1/2 rounded-full border border-[color:var(--line-strong)] bg-[color:var(--card)] px-[22px] py-3 font-[family-name:var(--display)] text-[0.92rem] font-medium text-[color:var(--text)] opacity-0 transition-[opacity,transform] duration-300 ${toast ? 'translate-y-0 opacity-100' : 'translate-y-6'}`} role="status" aria-live="polite">
      {toast}
    </div>
  );
}
