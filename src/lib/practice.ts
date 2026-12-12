import { glyphs, readings, type Script } from './kana.ts';
import type { QuizItem } from './quiz.ts';
import type { Kanji, Word } from './schema.ts';

type Locale = 'es' | 'en';

export type WritingItem = { ja: string; prompt: string; detail: string; strokes?: number; group: string };

export function kanjiReading(kanji: Kanji): string {
  return [...kanji.on, ...kanji.kun].join('・');
}

export function kanjiItems(kanji: readonly Kanji[], locale: Locale): QuizItem[] {
  return kanji.map((k) => ({ ja: k.kanji, reading: kanjiReading(k), meaning: k.meaning[locale], group: k.level }));
}

export function wordItems(words: readonly Word[], locale: Locale): QuizItem[] {
  return words.map((w) => ({ ja: w.word, reading: w.reading, meaning: w.meaning[locale], group: w.theme }));
}

export function kanaItems(script: Script): QuizItem[] {
  return glyphs[script].map((glyph, i) => ({ ja: glyph, reading: glyph, meaning: readings[i] ?? '', group: script }));
}

export function kanaWritingItems(script: Script): WritingItem[] {
  return glyphs[script].map((glyph, i) => ({ ja: glyph, prompt: readings[i] ?? '', detail: '', group: script }));
}

export function kanjiWritingItems(kanji: readonly Kanji[], locale: Locale): WritingItem[] {
  return kanji.map((k) => ({ ja: k.kanji, prompt: k.meaning[locale], detail: kanjiReading(k), strokes: k.strokes, group: 'kanji' }));
}
