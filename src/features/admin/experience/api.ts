import { saveAdminCollection } from '@/features/portfolio/api';
import type { TimelineEntry } from './types';

export const saveAdminExperience = (items: TimelineEntry[]) => saveAdminCollection('experience', items);
