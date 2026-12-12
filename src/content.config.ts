import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { kanjiSchema, resourceSchema, wordSchema } from './lib/schema.ts';

export const collections = {
  resources: defineCollection({ loader: file('src/data/resources.json'), schema: resourceSchema }),
  kanji: defineCollection({ loader: file('src/data/kanji.json', { parser: (text) => JSON.parse(text).map((entry: { kanji: string }) => ({ id: entry.kanji, ...entry })) }), schema: kanjiSchema }),
  vocabulary: defineCollection({ loader: file('src/data/vocabulary.json', { parser: (text) => JSON.parse(text).map((entry: { word: string }) => ({ id: entry.word, ...entry })) }), schema: wordSchema }),
};
