import { getCollection } from 'astro:content';
import kanjiData from '../data/kanji.json';
import wordData from '../data/vocabulary.json';
import type { Kanji, Word } from './schema.ts';

const kanjiOrder = kanjiData.map((entry) => entry.kanji);
const wordOrder = wordData.map((entry) => entry.word);

export async function getKanji(): Promise<Kanji[]> {
  return (await getCollection('kanji')).map((e) => e.data).sort((a, b) => kanjiOrder.indexOf(a.kanji) - kanjiOrder.indexOf(b.kanji));
}

export async function getWords(): Promise<Word[]> {
  return (await getCollection('vocabulary')).map((e) => e.data).sort((a, b) => wordOrder.indexOf(a.word) - wordOrder.indexOf(b.word));
}
