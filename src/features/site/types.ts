export type ThemeName = 'dark' | 'light';

export interface Look {
  g1: string;
  g2: string;
  theme: ThemeName;
}

export interface FeatureFlags {
  intro: boolean;
  particles: boolean;
  aurora: boolean;
  cursor: boolean;
  progress: boolean;
  themeToggle: boolean;
  toTop: boolean;
}

export interface SiteSettings {
  look: Look;
  features: FeatureFlags;
}

export interface SectionConfig {
  id: 'work' | 'about' | 'services' | 'stack' | 'resume' | 'achievements' | 'contact';
  nav: boolean;
  label: string;
  kicker: string;
  title: string;
  lead: string;
}
