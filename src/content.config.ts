import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({
    pattern: '{pt,en}/*.md',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      label: z.string().default('Projeto'),
      slug: z.string(),
      order: z.number(),
      featured: z.boolean().default(false),
      category: z.enum(['sistemas', 'sites', 'produtos']),
      meta: z.string(),
      year: z.union([z.string(), z.number()]).transform(String),
      client: z.string(),
      role: z.string(),
      status: z.string(),
      stack: z.array(z.string()),
      summary: z.string(),
      url: z.url().optional(),
      cover: image().optional(),
      video: z.string().trim().optional(),
    }),
});

export const collections = { projects };
