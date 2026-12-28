import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const letters = defineCollection({
  loader: glob({ base: './src/content/letters', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    place: z.string().default('Milan'),
    doodle: z.enum(['ball', 'route', 'shoe', 'notebook', 'pram']).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { letters };
