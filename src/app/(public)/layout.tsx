import type { ReactNode } from 'react';
import Background from '@/components/layout/Background';
import Cursor from '@/components/layout/Cursor';
import CustomizePanel from '@/components/layout/CustomizePanel';
import Footer from '@/components/layout/Footer';
import Intro from '@/components/layout/Intro';
import Nav from '@/components/layout/Nav';
import ScrollUI from '@/components/layout/ScrollUI';
import Spotlight from '@/components/layout/Spotlight';
import Toast from '@/components/ui/Toast';
import { SiteSettingsProvider } from '@/features/site/components/SiteSettingsProvider';
import { SECTIONS } from '@/features/site/config';
import { readHeroProfile } from '@/features/portfolio/server/repository';

export const dynamic = 'force-dynamic';

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const profile = await readHeroProfile();
  return (
    <SiteSettingsProvider>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Background />
      <Cursor />
      <Intro />
      <ScrollUI />
      <Spotlight />
      <div className="shell">
        <Nav sections={SECTIONS} />
        <main id="main">{children}</main>
        <Footer profile={profile} />
      </div>
      <Toast />
      <CustomizePanel />
    </SiteSettingsProvider>
  );
}
