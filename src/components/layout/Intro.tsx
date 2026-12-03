'use client';

import { useLayoutEffect, useState } from 'react';
import { SITE } from '@/features/site/config';
import { useSiteSettings } from '@/features/site/components/SiteSettingsProvider';

/** Handwritten "hello" on a black screen, once per visit. Click to skip. */
export default function Intro() {
  const { intro } = useSiteSettings().settings.features;
  const [on, setOn] = useState(false);

  useLayoutEffect(() => {
    const editing = /[?&]edit\b/.test(window.location.search) || window.location.hash === '#edit';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!intro || editing || reduced) return undefined;
    try {
      if (sessionStorage.getItem('intro-seen')) return undefined;
      sessionStorage.setItem('intro-seen', '1');
    } catch {
      /* ignore */
    }
    setOn(true);
    const timer = setTimeout(() => {
      setOn(false);
    }, 5300);
    return () => clearTimeout(timer);
  }, [intro]);

  const skip = () => {
    setOn(false);
  };

  return (
    <div
      className={on ? 'fixed inset-0 z-[900] grid cursor-pointer place-items-center bg-black animate-[introOut_0.9s_cubic-bezier(0.7,0,0.2,1)_3.3s_forwards]' : 'hidden'}
      aria-hidden="true"
      onClick={on ? skip : undefined}>
      {on ? (
        <>
          <span className="px-[0.3em] font-[family-name:var(--font-yellowtail)] text-[clamp(5.5rem,22vw,11rem)] leading-[1.3] text-white [clip-path:inset(-20%_100%_-20%_0)] animate-[write_1.9s_cubic-bezier(0.65,0,0.35,1)_0.5s_forwards]">{SITE.introWord || 'hello'}</span>
          <span className="absolute right-0 bottom-[calc(28px+env(safe-area-inset-bottom,0px))] left-0 text-center text-sm text-neutral-500">Tap anywhere to skip</span>
        </>
      ) : null}
    </div>
  );
}
