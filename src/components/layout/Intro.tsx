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
    const root = document.documentElement;
    root.classList.add('intro-on');
    setOn(true);
    const timer = setTimeout(() => {
      setOn(false);
      root.classList.remove('intro-on', 'intro-skip-now');
    }, 5300);
    return () => clearTimeout(timer);
  }, [intro]);

  const skip = () => {
    const root = document.documentElement;
    root.classList.add('intro-skip-now');
    setOn(false);
    setTimeout(() => root.classList.remove('intro-on', 'intro-skip-now'), 1300);
  };

  return (
    <div id="intro" className={on ? 'on' : ''} aria-hidden="true" onClick={on ? skip : undefined}>
      {on ? (
        <>
          <span className="intro-word">{SITE.introWord || 'hello'}</span>
          <span className="intro-skip">Tap anywhere to skip</span>
        </>
      ) : null}
    </div>
  );
}
