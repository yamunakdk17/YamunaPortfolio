import { z } from 'zod';

export const aboutSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(1, 'Title and description are required.'),
  description: z.string().trim().min(1, 'Title and description are required.'),
  additionalDescription: z.string().trim().default(''),
  highlights: z
    .array(z.string())
    .default([])
    .transform((items) => items.map((item) => item.trim()).filter(Boolean)),
});

const id = z.string().optional();
const published = z.boolean().default(true);

export const collectionSchemas = {
  stack: z.array(
    z.object({
      id,
      name: z.string().trim().min(1),
      side: z.enum(['front', 'back']),
      items: z.array(z.string().trim().min(1)),
    }),
  ),

  experience: z.array(
    z.object({
      id,
      when: z.string().trim().default(''),
      title: z.string().trim().min(1),
      org: z.string().trim().default(''),
      note: z.string().trim().default(''),
      published,
    }),
  ),

  education: z.array(
    z.object({
      id,
      when: z.string().trim().default(''),
      title: z.string().trim().min(1),
      org: z.string().trim().default(''),
      note: z.string().trim().default(''),
      published,
    }),
  ),

  achievements: z.array(
    z.object({
      id,
      title: z.string().trim().min(1),
      issuer: z.string().trim().default(''),
      when: z.string().trim().default(''),
      description: z.string().trim().default(''),
      image: z.string().trim().max(500).default(''),
      url: z
        .string()
        .trim()
        .max(500)
        .default('')
        .refine(
          (value) => !value || /^\/uploads\/[a-zA-Z0-9._-]+\.pdf$/i.test(value) || /^https?:\/\//i.test(value),
          'Certificate must be an uploaded PDF or a valid HTTP(S) URL.',
        ),
      published,
    }),
  ),
} as const;

export const stackSchema = collectionSchemas.stack.superRefine((groups, ctx) => {
  const seen = new Set<string>();

  for (const group of groups) {
    for (const item of group.items) {
      const key = item.toLowerCase();

      if (seen.has(key)) {
        ctx.addIssue({
          code: 'custom',
          message: 'Each stack group needs a name, valid side, and unique tool items.',
        });
        return;
      }

      seen.add(key);
    }
  }
});

export const heroProfileSchema = z.object({
  name: z.string().trim().min(1, 'Name is required.'),
  role: z.string().trim().min(1, 'Role is required.'),
  specialization: z.string().trim().min(1, 'Specialization is required.'),
  location: z.string().trim().min(1, 'Location is required.'),
  nameColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Choose a valid text color.'),
  roleColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Choose a valid text color.'),
  github: z.string().trim().url('Enter a valid GitHub URL.').or(z.literal('')),
  linkedin: z.string().trim().url('Enter a valid LinkedIn URL.').or(z.literal('')),
  instagram: z.string().trim().url('Enter a valid Instagram URL.').or(z.literal('')),
  email: z.string().trim().email('Enter a valid email.').or(z.literal('')),
  imageUrl: z.string().trim(),
});

export type HeroProfileFormValues = z.infer<typeof heroProfileSchema>;
