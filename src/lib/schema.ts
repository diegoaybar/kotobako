import { z } from 'astro/zod';

export const levels = ['N5', 'N4', 'N3', 'N2', 'N1'] as const;
export const categories = ['books', 'exams', 'reading', 'courses', 'audio', 'dictionaries', 'grammar', 'writing'] as const;

export type Level = (typeof levels)[number];
export type Category = (typeof categories)[number];

const localized = z.object({ es: z.string().min(1), en: z.string().min(1) });
const httpsUrl = z.url({ protocol: /^https$/ });

export const resourceSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  title: z.string().min(1),
  provider: z.string().min(1),
  category: z.enum(categories),
  description: localized,
  levels: z.array(z.enum(levels)).min(1),
  levelBasis: z.enum(['official', 'editorial']),
  languages: z.array(z.string().regex(/^[a-z]{2,3}$/)).min(1),
  url: httpsUrl,
  access: z.object({
    cost: z.enum(['free', 'freemium']),
    account: z.enum(['none', 'optional', 'required']),
  }),
  license: z.object({ name: z.string().min(1), url: httpsUrl.optional() }),
  reviewed: z.iso.date().nullable(),
});

export type Resource = z.infer<typeof resourceSchema>;
