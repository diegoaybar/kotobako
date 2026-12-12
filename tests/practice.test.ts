import { test } from 'node:test';
import assert from 'node:assert/strict';
import kanjiData from '../src/data/kanji.json' with { type: 'json' };
import wordData from '../src/data/vocabulary.json' with { type: 'json' };
import { kanjiSchema, wordSchema } from '../src/lib/schema.ts';
import { choicesFor, type QuizItem } from '../src/lib/quiz.ts';
import { kanaItems, kanjiItems, kanjiWritingItems, wordItems } from '../src/lib/practice.ts';

const kanji = kanjiData.map((entry) => kanjiSchema.parse(entry));
const words = wordData.map((entry) => wordSchema.parse(entry));

test('kanji and vocabulary match their schemas and have no duplicates', () => {
  assert.equal(new Set(kanji.map((k) => k.kanji)).size, kanji.length);
  assert.equal(new Set(words.map((w) => w.word)).size, words.length);
  assert.ok(kanji.length >= 100 && words.length >= 100);
});

test('schemas reject malformed entries', () => {
  const [first] = kanjiData;
  assert.equal(kanjiSchema.safeParse({ ...first, kanji: 'あ' }).success, false);
  assert.equal(kanjiSchema.safeParse({ ...first, on: ['いち'] }).success, false);
  assert.equal(wordSchema.safeParse({ ...wordData[0], reading: 'ohayou' }).success, false);
});

test('practice items are localized', () => {
  assert.deepEqual(kanjiItems(kanji, 'es')[0], { ja: '一', reading: 'イチ・イツ・ひと(つ)', meaning: 'uno', group: 'N5' });
  assert.equal(wordItems(words, 'en').find((i) => i.ja === '水')?.meaning, 'water');
  assert.equal(kanaItems('kata')[1]?.meaning, 'i');
  assert.equal(kanjiWritingItems(kanji, 'en')[0]?.strokes, 1);
});

test('choices include the answer and never repeat an answer text', () => {
  const items: QuizItem[] = [
    { ja: 'a', reading: 'a', meaning: 'same', group: 'x' },
    { ja: 'b', reading: 'b', meaning: 'same', group: 'x' },
    { ja: 'c', reading: 'c', meaning: 'other', group: 'x' },
    { ja: 'd', reading: 'd', meaning: 'third', group: 'x' },
    { ja: 'e', reading: 'e', meaning: 'fourth', group: 'x' },
  ];
  const pool = items.map((_, i) => i);
  for (let n = 0; n < 100; n++) {
    const choices = choicesFor(items, pool, 0, 'meaning');
    const texts = choices.map((i) => items[i]?.meaning);
    assert.ok(choices.includes(0));
    assert.equal(new Set(texts).size, texts.length);
    assert.equal(choices.length, 4);
  }
});

test('choices shrink gracefully for small pools', () => {
  const items: QuizItem[] = [
    { ja: 'a', reading: 'a', meaning: '1', group: 'x' },
    { ja: 'b', reading: 'b', meaning: '2', group: 'x' },
  ];
  assert.deepEqual([...choicesFor(items, [0, 1], 1, 'meaning')].sort(), [0, 1]);
});
