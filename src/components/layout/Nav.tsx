'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChatIcon, MoonIcon, SunIcon } from '@/components/ui/Icons';
import { useSiteSettings } from '@/features/site/components/SiteSettingsProvider';
import type { SectionConfig } from '@/features/site/types';

type Indicator = { left: number; width: number; top: number; height: number; opacity: number };

/** Floating pill menu with a sliding highlight that follows the section in view. */
export default function Nav({ sections }: { sections: SectionConfig[] }) {
  const pathname = usePathname();
  const basePath = pathname === '/' ? '' : '/#';
  const { settings, toggleTheme } = useSiteSettings();
  const links = [{ id: 'home', label: 'Home' }, ...sections.filter((item) => item.nav)];
  const idKey = links.map((link) => link.id).join('|');
  const boxRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState('home');
  const [indicator, setIndicator] = useState<Indicator>({ left: 0, width: 0, top: 0, height: 0, opacity: 0 });
  const hasContact = sections.some((item) => item.id === 'contact');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [idKey, pathname]);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const place = (scroll: boolean) => {
      const link = box?.querySelector<HTMLElement>(`[data-nav-id="${active}"]`);
      if (!box || !link) return;
      setIndicator({
        left: link.offsetLeft,
        width: link.offsetWidth,
        top: link.offsetTop,
        height: link.offsetHeight,
        opacity: 1,
      });
      if (scroll && box.scrollTo) box.scrollTo({ left: Math.max(0, link.offsetLeft - 24), behavior: 'smooth' });
    };
    place(true);
    const onResize = () => place(false);
    window.addEventListener('resize', onResize);
    document.fonts?.ready.then(onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [active, idKey]);

  return (
    <div className="pillnav-wrap">
      <nav className="pillnav glass" id="pillnav" aria-label="Main">
        <div className="plinks" id="plinks" ref={boxRef}>
          <span className="pind" id="pind" style={indicator} />
          {links.map((link) => (
            <Link
              key={link.id}
              href={basePath ? `${basePath}${link.id}` : `#${link.id}`}
              data-nav-id={link.id}
              aria-current={active === link.id ? 'true' : 'false'}>
              {link.label}
            </Link>
          ))}
        </div>
        {settings.features.themeToggle ? (
          <button
            className="icon-btn"
            id="theme"
            type="button"
            aria-label="Switch between dark and light theme"
            onClick={toggleTheme}>
            <MoonIcon />
            <SunIcon />
          </button>
        ) : null}
        {hasContact ? (
          <Link className="btn btn-grad" href={basePath ? `${basePath}contact` : '#contact'}>
            Let&apos;s Talk <ChatIcon />
          </Link>
        ) : null}
      </nav>
    </div>
  );
}
