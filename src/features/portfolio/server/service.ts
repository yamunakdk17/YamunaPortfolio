import { cache } from 'react';
import { readAbout, readCollection, readCvUrl, readHeroProfile } from './repository';
import type { PortfolioContent } from '../types';

/** Public content, published items only. Deduplicated within a single request. */
export const getPortfolioContent = cache(async (): Promise<PortfolioContent> => {
  const [cvUrl, profile, about, stack, experience, education, achievements] = await Promise.all([
    readCvUrl(),
    readHeroProfile(),
    readAbout(),
    readCollection('stack'),
    readCollection('experience', { publishedOnly: true }),
    readCollection('education', { publishedOnly: true }),
    readCollection('achievements', { publishedOnly: true }),
  ]);
  return {
    cvUrl,
    profile,
    about,
    stack: stack.filter((group) => group.name.trim() && Array.isArray(group.items)),
    experience,
    education,
    achievements,
  };
});
