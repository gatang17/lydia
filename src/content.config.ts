import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['illustration', 'branding', 'pattern-design', 'graphic-design']),
    year: z.number().optional(),
    summary: z.string().optional(),
    cover: z.string(),
    gallery: z.array(z.object({ image: z.string(), caption: z.string().optional() })).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

export const collections = { projects };
