export interface About {
  id?: string;
  title: string;
  description: string;
  additionalDescription: string;
  highlights: string[];
}

export interface StackGroup {
  id: string;
  name: string;
  side: 'front' | 'back';
  items: string[];
}

export interface TimelineEntry {
  id: string;
  when: string;
  title: string;
  org: string;
  note: string;
  published: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  when: string;
  description: string;
  image: string;
  url: string;
  published: boolean;
}

export interface Tool {
  id: string;
  name: string;
  category: string;
  side: 'front' | 'back';
  order: number;
}

export type CollectionName =
  | 'stack'
  | 'experience'
  | 'education'
  | 'achievements';

export interface CollectionMap {
  stack: StackGroup;
  experience: TimelineEntry;
  education: TimelineEntry;
  achievements: Achievement;
}

export interface PortfolioContent {
  cvUrl: string;
  profile: HeroProfile;
  about: About;
  stack: StackGroup[];
  experience: TimelineEntry[];
  education: TimelineEntry[];
  achievements: Achievement[];
}
export type HeroProfile = {
  name: string;
  role: string;
  specialization: string;
  location: string;
  nameColor: string;
  roleColor: string;
  github: string;
  linkedin: string;
  instagram: string;
  email: string;
  imageUrl: string;
};
