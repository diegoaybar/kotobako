import { shuffle, type Random } from './kana.ts';

export type Field = 'ja' | 'reading' | 'meaning';
export type QuizItem = { ja: string; reading: string; meaning: string; group: string };
export type QuizMode = { id: string; label: string; prompt: Field | 'audio'; answer: Field };

export function choicesFor(items: readonly QuizItem[], pool: readonly number[], answer: number, field: Field, random: Random = Math.random, size = 4): number[] {
  const seen = new Set([items[answer]?.[field]]);
  const others: number[] = [];
  for (const index of shuffle(pool.filter((i) => i !== answer), random)) {
    const text = items[index]?.[field];
    if (others.length === size - 1) break;
    if (text === undefined || seen.has(text)) continue;
    seen.add(text);
    others.push(index);
  }
  return shuffle([answer, ...others], random);
}
