import { saveAdminCollection } from '@/features/portfolio/api';
import type { TimelineEntry } from './types';

export const saveAdminEducation = (items: TimelineEntry[]) => saveAdminCollection('education', items);
