import { z } from 'zod';
export const settingsSchema = z.object({ cvUrl: z.string().trim() });
