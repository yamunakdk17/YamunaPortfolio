'use client';

import { SITE } from '@/features/site/config';
import { useSiteSettings } from '@/features/site/components/SiteSettingsProvider';
import { portfolioYear } from '@/lib/utils';

/** Double-click the copyright line to open the Customize panel. */
export default function FooterCopyright({ name }: { name: string }) {
  const { customizer } = useSiteSettings();
  return (
    <span onDoubleClick={customizer.show}>
      &copy; {portfolioYear()} {name || SITE.name}
    </span>
  );
}
