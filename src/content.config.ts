import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { resourceSchema } from './lib/schema.ts';

export const collections = {
  resources: defineCollection({ loader: file('src/data/resources.json'), schema: resourceSchema }),
};
