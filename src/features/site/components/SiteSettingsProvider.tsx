'use client';

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_SETTINGS } from '../config';
import type { FeatureFlags, Look, SiteSettings, ThemeName } from '../types';
import { lum } from '@/lib/utils';

const STORE = 'portfolio-config';

interface SiteSettingsValue {
  settings: SiteSettings;
  theme: ThemeName;
  toggleTheme: () => void;
  setLook: (patch: Partial<Look>) => void;
  setFeature: (key: keyof FeatureFlags, value: boolean) => void;
  resetAll: () => void;
  clearStoredTheme: () => void;
  customizer: { ready: boolean; open: boolean; setOpen: (open: boolean) => void; show: () => void };
  toast: string;
  showToast: (message: string) => void;
}

const Context = createContext<SiteSettingsValue | null>(null);

export function useSiteSettings(): SiteSettingsValue {
  const value = useContext(Context);
  if (!value) throw new Error('useSiteSettings must be used inside SiteSettingsProvider.');
  return value;
}

const isThemeName = (value: unknown): value is ThemeName => value === 'light' || value === 'dark';

export function SiteSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [storedTheme, setStoredTheme] = useState<ThemeName | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState('');
  const [customizerReady, setCustomizerReady] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);

  useLayoutEffect(() => {
    try {
      const saved = localStorage.getItem(STORE);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<SiteSettings>;
        setSettings({
          look: { ...DEFAULT_SETTINGS.look, ...parsed.look },
          features: { ...DEFAULT_SETTINGS.features, ...parsed.features },
        });
      }
      const theme = localStorage.getItem('theme');
      if (isThemeName(theme)) setStoredTheme(theme);
    } catch {
      /* storage unavailable */
    }
    const wantsEditor = /[?&]edit\b/.test(window.location.search) || window.location.hash === '#edit';
    if (wantsEditor) {
      setCustomizerReady(true);
      setCustomizerOpen(true);
    }
    setHydrated(true);
  }, []);

  const commit = useCallback((next: SiteSettings) => {
    setSettings(next);
    try {
      localStorage.setItem(STORE, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

  const theme: ThemeName = storedTheme ?? (settings.look.theme === 'light' ? 'light' : 'dark');

  useLayoutEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    const { g1, g2 } = settings.look;
    const defaults = DEFAULT_SETTINGS.look;
    ['--g1', '--g2', '--on-grad'].forEach((property) => root.style.removeProperty(property));
    const changed1 = g1.toLowerCase() !== defaults.g1;
    const changed2 = g2.toLowerCase() !== defaults.g2;
    if (changed1) root.style.setProperty('--g1', g1);
    if (changed2) root.style.setProperty('--g2', g2);
    if (changed1 || changed2) {
      root.style.setProperty('--on-grad', (lum(g1) + lum(g2)) / 2 > 0.55 ? '#17131c' : '#ffffff');
    }
    root.setAttribute('data-theme', theme);
  }, [hydrated, settings.look, theme]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  const show = useCallback(() => {
    setCustomizerReady(true);
    setCustomizerOpen(true);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 'e') {
        event.preventDefault();
        show();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [show]);

  const value = useMemo<SiteSettingsValue>(
    () => ({
      settings,
      theme,
      toggleTheme: () => {
        const next: ThemeName = theme === 'light' ? 'dark' : 'light';
        setStoredTheme(next);
        try {
          localStorage.setItem('theme', next);
        } catch {
          /* ignore */
        }
      },
      setLook: (patch) => commit({ ...settings, look: { ...settings.look, ...patch } }),
      setFeature: (key, enabled) => commit({ ...settings, features: { ...settings.features, [key]: enabled } }),
      resetAll: () => {
        try {
          localStorage.removeItem(STORE);
          localStorage.removeItem('theme');
        } catch {
          /* ignore */
        }
        setStoredTheme(null);
        setSettings(DEFAULT_SETTINGS);
      },
      clearStoredTheme: () => {
        try {
          localStorage.removeItem('theme');
        } catch {
          /* ignore */
        }
        setStoredTheme(null);
      },
      customizer: { ready: customizerReady, open: customizerOpen, setOpen: setCustomizerOpen, show },
      toast,
      showToast: setToast,
    }),
    [settings, theme, commit, customizerReady, customizerOpen, show, toast],
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
}
