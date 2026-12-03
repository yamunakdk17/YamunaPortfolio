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
      {progress ? <div id="progress" ref={bar} aria-hidden="true" /> : null}
      {toTop ? (
        <button
          id="totop"
          className={show ? 'show' : ''}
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
