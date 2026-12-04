import { saveAdminCollection, uploadAdminCertificate } from '@/features/portfolio/api';
import type { Achievement } from './types';

export const saveAdminAchievements = (items: Achievement[]) => saveAdminCollection('achievements', items);
export { uploadAdminCertificate };
