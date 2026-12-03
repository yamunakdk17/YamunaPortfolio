import { z } from 'zod';

const webUrl = z
  .string()
  .trim()
  .max(255)
  .refine((value) => {
    if (!value) return true;
    try {
      const { protocol } = new URL(value);
      return protocol === 'https:' || protocol === 'http:';
    } catch {
      return false;
    }
  }, 'Project and GitHub URLs must use HTTP or HTTPS.');

export const projectSchema = z.object({
  title: z.string().trim().min(2, 'Project title must be between 2 and 200 characters.').max(200, 'Project title must be between 2 and 200 characters.'),
  description: z.string().trim().min(5, 'Project description must be between 5 and 10,000 characters.').max(10000, 'Project description must be between 5 and 10,000 characters.'),
  technologies: z
    .array(z.string().trim().max(80))
    .max(30)
    .default([])
    .transform((items) => items.filter(Boolean)),
  image: z
    .string()
    .trim()
    .max(255)
    .default('')
    .refine(
      (value) =>
        !value ||
        (!/^blob:|^data:/i.test(value) &&
          (/^\/uploads\/[a-zA-Z0-9._-]+$/.test(value) || /^https?:\/\//i.test(value))),
      'Project image must be an uploaded image path or a valid HTTP(S) URL.',
    ),
  project_url: webUrl.default(''),
  github_url: webUrl.default(''),
  published: z.boolean().default(false),
});

export const publishSchema = z.object({
  published: z.boolean({ message: 'Published status must be true or false.' }),
});
