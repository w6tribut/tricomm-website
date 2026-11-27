import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    titel: z.string(),
    datum: z.coerce.date(),
    saeule: z.enum(['coaching', 'consulting', 'culture']),
    beschreibung: z.string(),
    alteAdresse: z.string().optional(),
  }),
});

export const collections = { journal };
