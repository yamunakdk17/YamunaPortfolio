import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().min(2).max(180),
  message: z.string().trim().min(5).max(5000),
  website: z.string().max(200).optional().default(''),
  submissionId: z.string().uuid().optional(),
});

export const messageReadSchema = z.object({ is_read: z.boolean() });

export type ContactInput = z.input<typeof contactSchema>;
