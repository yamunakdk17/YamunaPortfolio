'use client';

import { useEffect, useRef, useState } from 'react';
import { UpIcon } from '@/components/ui/Icons';
import { useSiteSettings } from '@/features/site/components/SiteSettingsProvider';

/** Top progress bar and the back-to-top button. */
export default function ScrollUI() {
  const { progress, toTop } = useSiteSettings().settings.features;
  const bar = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    let ticking = false;
    const run = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
      setShow(window.scrollY > 700);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(run);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    run();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [progress]);

  return (
    <>
      {progress ? <div ref={bar} aria-hidden="true" className="fixed top-0 left-0 z-[700] h-0.5 w-0 bg-gradient-to-r from-[color:var(--g1)] to-[color:var(--g2)]" /> : null}
      {toTop ? (
        <button
          className={`fixed right-[calc(18px+env(safe-area-inset-right,0px))] bottom-[calc(18px+env(safe-area-inset-bottom,0px))] z-[60] grid size-12 place-items-center rounded-full border border-[color:var(--line-strong)] bg-[color-mix(in_srgb,var(--bg)_80%,transparent)] text-[color:var(--text)] opacity-0 pointer-events-none translate-y-2 backdrop-blur-[10px] transition-[opacity,transform,border-color] duration-200 hover:border-[color:var(--g2)] [&>svg]:size-[18px] ${show ? 'pointer-events-auto translate-y-0 opacity-100' : ''}`}
          type="button"
          aria-label="Back to top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            })
          }>
          <UpIcon />
        </button>
      ) : null}
    </>
  );
}
