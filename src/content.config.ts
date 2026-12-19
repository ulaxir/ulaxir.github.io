import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    nombre: z.string(),
    version: z.string(),
    descripcion: z.string(),
    stack: z.array(z.string()),
  }),
});
export const collections = { proyectos };