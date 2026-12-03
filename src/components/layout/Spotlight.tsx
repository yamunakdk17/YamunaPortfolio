'use client';

import { useEffect } from 'react';

/** Soft glow that follows the pointer over any ".glass" card. */
export default function Spotlight() {
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const glass = (event.target as Element | null)?.closest?.<HTMLElement>('.glass');
      if (!glass) return;
      const rect = glass.getBoundingClientRect();
      glass.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      glass.style.setProperty('--my', `${event.clientY - rect.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);
  return null;
}
