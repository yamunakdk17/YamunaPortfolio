import { saveAdminCollection } from '@/features/portfolio/api';
import type { StackGroup } from './types';

export const saveAdminStack = (groups: StackGroup[]) => saveAdminCollection('stack', groups);
