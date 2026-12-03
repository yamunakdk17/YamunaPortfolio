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
      element.dataset.hover = String(Boolean(target?.closest?.('a, button, [data-cursor-hover], input, textarea, select, summary')));
    };
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    const loop = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      element.style.left = `${x}px`;
      element.style.top = `${y}px`;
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

  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[950] hidden size-[30px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[1.5px] border-white mix-blend-difference transition-[width,height] duration-200 after:size-1.5 after:rounded-full after:bg-white after:content-[''] data-[hover=true]:size-[52px] [html.has-cursor_&]:grid" />;
}
