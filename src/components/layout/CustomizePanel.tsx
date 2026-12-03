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
      <button id="gear" type="button" onClick={() => setOpen(!open)}>
        <GearIcon />
        Customize
      </button>
      <aside id="editor" className={open ? 'open' : ''} role="dialog" aria-label="Customize portfolio">
        <div className="ed-head">
          <h2>Customize</h2>
          <button className="icon-btn" type="button" aria-label="Close panel" onClick={() => setOpen(false)}>
            <CloseIcon />
          </button>
        </div>
        <div className="ed-body ed">
          <p className="ed-note">
            Changes show instantly and are saved in this browser only. Portfolio content is managed from the admin
            area.
          </p>

          <details className="ed" open>
            <summary>Look</summary>
            <div className="in">
              <div className="row2">
                <label>
                  Gradient start
                  <input type="color" value={settings.look.g1} onChange={(event) => setLook({ g1: event.target.value })} />
                </label>
                <label>
                  Gradient end
                  <input type="color" value={settings.look.g2} onChange={(event) => setLook({ g2: event.target.value })} />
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
                className="btn btn-out mini"
                onClick={() => setLook({ g1: DEFAULT_SETTINGS.look.g1, g2: DEFAULT_SETTINGS.look.g2 })}>
                Reset colours
              </button>
            </div>
          </details>

          <details className="ed">
            <summary>Features</summary>
            <div className="in">
              {FEATURES.map(([key, label]) => (
                <label className="tgl" key={key}>
                  <input type="checkbox" checked={settings.features[key]} onChange={(event) => setFeature(key, event.target.checked)} />
                  {label}
                </label>
              ))}
            </div>
          </details>

          <details className="ed">
            <summary>Reset</summary>
            <div className="in">
              <button type="button" className="btn btn-out mini" onClick={reset}>
                {armed ? 'Click again to confirm' : 'Reset everything'}
              </button>
            </div>
          </details>
        </div>
      </aside>
    </>
  );
}
