'use client';

import { useEffect } from 'react';

export default function SectionRouteScroll({ sectionId }: { sectionId: string }) {
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        block: 'start',
        behavior: 'auto',
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [sectionId]);

  return null;
}
