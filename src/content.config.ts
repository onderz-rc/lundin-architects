import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per project in src/content/projects/.
// The body of the file is the project description.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['Residential', 'Commercial', 'Collaboration']).optional(),
    status: z.enum(['Completed', 'In progress']).default('Completed'),
    location: z.string().optional(),
    year: z.union([z.string(), z.number()]).optional(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    cover: z.string().optional(),
    gallery: z.array(z.string()).default([]),
    details: z
      .array(z.object({ label: z.string(), value: z.string() }))
      .default([]),
    credits: z
      .array(z.object({ role: z.string(), name: z.string() }))
      .default([]),
  }),
});

export const collections = { projects };
