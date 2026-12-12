import { test } from 'node:test';
import assert from 'node:assert/strict';
import { choicesFor, glyphs, nextIndex, readings } from '../src/lib/kana.ts';

const sequence = (...values: number[]) => () => values.shift() ?? Math.random();

test('both scripts cover the 46 basic kana', () => {
  assert.equal(readings.length, 46);
  assert.equal(glyphs.hira.length, 46);
  assert.equal(glyphs.kata.length, 46);
  assert.equal(glyphs.hira[readings.indexOf('shi')], 'し');
  assert.equal(glyphs.kata[readings.indexOf('wo')], 'ヲ');
});

test('nextIndex never repeats the previous question', () => {
  assert.equal(nextIndex(0, sequence(0, 0, 0.5)), 23);
  for (let i = 0; i < 200; i++) assert.notEqual(nextIndex(5), 5);
});

test('choices are four unique readings including the answer', () => {
  for (let answer = 0; answer < readings.length; answer++) {
    const choices = choicesFor(answer);
    assert.equal(choices.length, 4);
    assert.equal(new Set(choices).size, 4);
    assert.ok(choices.includes(answer));
  }
});

test('nextIndex handles a custom length and single-item pools', () => {
  assert.equal(nextIndex(0, () => 0.99, 3), 2);
  assert.equal(nextIndex(0, Math.random, 1), 0);
});
