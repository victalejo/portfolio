import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
// `z` from 'astro:content' is deprecated as of Astro 6 — import it from 'astro/zod'.
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '**/*.mdx' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    role: z.string(),
    years: z.string(),
    status: z.enum(['shipped', 'running', 'building', 'archived']),
    stack: z.array(z.string()),
    order: z.number().default(99),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  }),
});

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.mdx' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work, writing };
