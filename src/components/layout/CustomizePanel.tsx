'use client';

import { useEffect, useState } from 'react';
import { CloseIcon, GearIcon } from '@/components/ui/Icons';
import { DEFAULT_SETTINGS } from '@/features/site/config';
import { useSiteSettings } from '@/features/site/components/SiteSettingsProvider';
import type { FeatureFlags } from '@/features/site/types';

const FEATURES: [keyof FeatureFlags, string][] = [
  ['intro', 'Handwritten hello intro (first visit)'],
  ['particles', 'Constellation background (dots and lines)'],
  ['aurora', 'Soft colour glow at the top'],
  ['cursor', 'Ring cursor (desktop)'],
  ['progress', 'Scroll progress bar'],
  ['themeToggle', 'Dark and light toggle'],
  ['toTop', 'Back to top button'],
];

/** Browser-only appearance panel (Ctrl/Cmd + Shift + E, "?edit", or double-click the footer line). */
export default function CustomizePanel() {
  const { settings, theme, setLook, setFeature, resetAll, clearStoredTheme, customizer } = useSiteSettings();
  const [armed, setArmed] = useState(false);
  const { open, setOpen, ready } = customizer;

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);

  if (!ready) return null;

  const reset = () => {
    if (!armed) {
      setArmed(true);
      setTimeout(() => setArmed(false), 3500);
      return;
    }
    resetAll();
    setArmed(false);
  };

  return (
    <>
      <button className="fixed left-[calc(18px+env(safe-area-inset-left,0px))] bottom-[calc(18px+env(safe-area-inset-bottom,0px))] z-[800] inline-flex h-12 items-center gap-2.5 rounded-full border border-[color:var(--g1)] bg-[color:var(--card)] px-4 pr-[22px] font-[family-name:var(--display)] text-sm font-semibold text-[color:var(--text)]" type="button" onClick={() => setOpen(!open)}>
        <GearIcon className="size-[18px] text-[color:var(--g1)]" />
        Customize
      </button>
      <aside className={`invisible fixed top-0 right-0 bottom-0 z-[850] flex w-[min(430px,100vw)] translate-x-full flex-col border-l border-[color:var(--line-strong)] bg-[color:var(--bg)] pt-[env(safe-area-inset-top,0px)] transition-[transform,visibility] duration-300 ${open ? 'visible translate-x-0' : ''}`} role="dialog" aria-modal="true" aria-label="Customize portfolio">
        <div className="flex items-center justify-between border-b border-[color:var(--line)] px-5 py-4">
          <h2 className="m-0 font-[family-name:var(--display)] text-[1.4rem] font-bold">Customize</h2>
          <button className="grid size-11 place-items-center rounded-full border border-transparent bg-transparent text-[color:var(--muted)] hover:border-[color:var(--line-strong)] hover:text-[color:var(--text)] [&>svg]:size-5" type="button" aria-label="Close panel" onClick={() => setOpen(false)}>
            <CloseIcon />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 pt-1 pb-[calc(48px+env(safe-area-inset-bottom,0px))] [&_label:not(.flex)]:my-3 [&_label:not(.flex)]:grid [&_label:not(.flex)]:gap-1.5 [&_label:not(.flex)]:text-xs [&_label:not(.flex)]:text-[color:var(--muted)] [&_input[type=text]]:w-full [&_input[type=text]]:rounded-xl [&_input[type=text]]:border [&_input[type=text]]:border-[color:var(--line-strong)] [&_input[type=text]]:bg-[color:var(--bg)] [&_input[type=text]]:px-3 [&_input[type=text]]:py-2.5 [&_input[type=text]]:text-[color:var(--text)] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-xl [&_textarea]:border [&_textarea]:border-[color:var(--line-strong)] [&_textarea]:bg-[color:var(--bg)] [&_textarea]:px-3 [&_textarea]:py-2.5 [&_textarea]:text-[color:var(--text)] [&_select]:w-full [&_select]:rounded-xl [&_select]:border [&_select]:border-[color:var(--line-strong)] [&_select]:bg-[color:var(--bg)] [&_select]:px-3 [&_select]:py-2.5 [&_select]:text-[color:var(--text)] [&_input:focus]:border-[color:var(--g2)] [&_textarea:focus]:border-[color:var(--g2)] [&_select:focus]:border-[color:var(--g2)]">
          <p className="my-3.5 text-[0.86rem] leading-[1.55] text-[color:var(--muted)]">
            Changes show instantly and are saved in this browser only. Portfolio content is managed from the admin
            area.
          </p>

          <details className="border-b border-[color:var(--line)]" open>
            <summary className="flex cursor-pointer list-none justify-between py-[15px] font-[family-name:var(--display)] font-semibold marker:hidden after:content-['+'] after:text-[color:var(--g1)] after:text-xl [&::-webkit-details-marker]:hidden [&[open]>summary]:after:content-['−']">Look</summary>
            <div className="pb-[18px]">
              <div className="grid grid-cols-2 gap-3">
                <label>
                  Gradient start
                  <input className="h-10 w-full rounded-xl border border-[color:var(--line-strong)] bg-[color:var(--bg)] p-[3px]" type="color" value={settings.look.g1} onChange={(event) => setLook({ g1: event.target.value })} />
                </label>
                <label>
                  Gradient end
                  <input className="h-10 w-full rounded-xl border border-[color:var(--line-strong)] bg-[color:var(--bg)] p-[3px]" type="color" value={settings.look.g2} onChange={(event) => setLook({ g2: event.target.value })} />
                </label>
              </div>
              <label>
                Default theme
                <select
                  value={theme}
                  onChange={(event) => {
                    setLook({ theme: event.target.value === 'light' ? 'light' : 'dark' });
                    clearStoredTheme();
                  }}>
                  <option value="dark">Dark</option>
                  <option value="light">Light</option>
                </select>
              </label>
              <button
                type="button"
                className="mt-3 rounded-full border border-[color:var(--line-strong)] px-3.5 py-1.5 text-xs text-[color:var(--text)] hover:border-[color:var(--g2)]"
                onClick={() => setLook({ g1: DEFAULT_SETTINGS.look.g1, g2: DEFAULT_SETTINGS.look.g2 })}>
                Reset colours
              </button>
            </div>
          </details>

          <details className="border-b border-[color:var(--line)]">
            <summary className="flex cursor-pointer list-none justify-between py-[15px] font-[family-name:var(--display)] font-semibold marker:hidden after:content-['+'] after:text-[color:var(--g1)] after:text-xl [&::-webkit-details-marker]:hidden [&[open]>summary]:after:content-['−']">Features</summary>
            <div className="pb-[18px]">
              {FEATURES.map(([key, label]) => (
                <label className="mt-2.5 flex items-center gap-2.5 text-sm text-[color:var(--text)]" key={key}>
                  <input className="size-[17px] accent-[color:var(--g1)]" type="checkbox" checked={settings.features[key]} onChange={(event) => setFeature(key, event.target.checked)} />
                  {label}
                </label>
              ))}
            </div>
          </details>

          <details className="border-b border-[color:var(--line)]">
            <summary className="flex cursor-pointer list-none justify-between py-[15px] font-[family-name:var(--display)] font-semibold marker:hidden after:content-['+'] after:text-[color:var(--g1)] after:text-xl [&::-webkit-details-marker]:hidden [&[open]>summary]:after:content-['−']">Reset</summary>
            <div className="pb-[18px]">
              <button type="button" className="mt-3 rounded-full border border-[color:var(--line-strong)] px-3.5 py-1.5 text-xs text-[color:var(--text)] hover:border-[color:var(--g2)]" onClick={reset}>
                {armed ? 'Click again to confirm' : 'Reset everything'}
              </button>
            </div>
          </details>
        </div>
      </aside>
    </>
  );
}
