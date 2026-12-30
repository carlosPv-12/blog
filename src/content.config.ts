import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  type: z.enum(['articulo', 'writeup']).default('articulo'),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
});

const posts = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/posts' }), schema });
const borradores = defineCollection({ loader: glob({ pattern: '**/*.md', base: './borradores' }), schema });

export const collections = { posts, borradores };
