import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pesos = z.number().int().positive();
const color = z.string().regex(/^#[0-9A-F]{6}$/i);

/** Un café por fichero. El nombre del fichero es su identificador y su dirección en la web. */
const coffees = defineCollection({
  loader: glob({ base: './src/content/coffees', pattern: '*.yaml' }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    description: z.string(),
    badge: z.string().optional(),
    prices: z.object({ 250: pesos, 500: pesos }),
    soldOut: z.boolean().default(false),
    limited: z.boolean().default(false),
    decaf: z.boolean().default(false),
    // La ficha solo enseña lo que se sabe de cada café: lo que falte no aparece
    roast: z.enum(['claro', 'medio', 'oscuro']).optional(),
    notes: z.array(z.string()).optional(),
    process: z.string().optional(),
    variety: z.string().optional(),
    farm: z.string().optional(),
    altitude: z.number().int().optional(),
    bag: z.object({
      lines: z.array(z.string()).min(1).max(3),
      motif: z.enum(['cup', 'leaf', 'flame', 'star', 'moon', 'partners']),
      paper: color,
      ink: color,
      accent: color,
    }),
  }),
});

const plans = defineCollection({
  loader: file('src/content/plans.yaml'),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    benefits: z.array(z.string()),
    popular: z.boolean().default(false),
    discount: z.number().min(0).max(100).default(0),
    limitedEditions: z.boolean().default(false),
  }),
});

const faq = defineCollection({
  loader: file('src/content/faq.yaml'),
  schema: z.object({ question: z.string(), answer: z.string() }),
});

export const collections = { coffees, plans, faq };
