'use client';

import { useEffect, useRef } from 'react';
import { useSiteSettings } from '@/features/site/components/SiteSettingsProvider';

/** Optional ring cursor (desktop only). */
export default function Cursor() {
  const { cursor } = useSiteSettings().settings.features;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const element = ref.current;
    if (!cursor || !element || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      root.classList.remove('has-cursor');
      return undefined;
    }
    root.classList.add('has-cursor');
    let x = window.innerWidth / 2;
    let y = 90;
    let tx = x;
    let ty = y;
    let raf = 0;
    const move = (event: PointerEvent) => {
      tx = event.clientX;
      ty = event.clientY;
    };
    const over = (event: PointerEvent) => {
      const target = event.target as Element | null;
      element.classList.toggle(
        'big',
        Boolean(target?.closest?.('a, button, .kit-item, .pcard, input, textarea, select, summary')),
      );
    };
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    const loop = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      element.style.transform = `translate(${x}px,${y}px)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      root.classList.remove('has-cursor');
    };
  }, [cursor]);

  return <div id="cursor" ref={ref} aria-hidden="true" />;
}
