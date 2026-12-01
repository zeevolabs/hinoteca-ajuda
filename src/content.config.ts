import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { TOPIC_IDS } from './config/topics';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Assunto: precisa existir em src/config/topics.ts (senão o build falha).
    topic: z.enum(TOPIC_IDS),
    // Palavras que o usuário digita na busca — o vocabulário dele, não o nosso.
    keywords: z.array(z.string()).default([]),
    order: z.number().default(100),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
