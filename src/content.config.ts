import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['illustration', 'apparel-design', 'pattern-design', 'graphic-design']),
    year: z.number().optional(),
    summary: z.string().optional(),
    cover: z.string(),
    gallery: z.array(z.object({ image: z.string(), caption: z.string().optional() })).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

const fineArt = defineCollection({
  loader: glob({ pattern: '**/[^._]*.md', base: './src/content/fine-art' }),
  schema: z.object({
    image: z.string().trim().min(1),
    alt: z.string().trim().min(1),
    title: z.string().trim().nullish(),
    year: z.union([z.number(), z.string().trim()]).nullish(),
    description: z.string().trim().nullish(),
    category: z.string().trim().nullish(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, fineArt };
