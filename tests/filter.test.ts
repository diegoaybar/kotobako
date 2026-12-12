import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matches, normalize, type CatalogFilter } from '../src/lib/filter.ts';

const entry = { id: 'taekim', category: 'grammar', levels: ['N5', 'N4'], text: 'Tae Kim Gramática ＪＬＰＴ がくしゅう' };
const any: CatalogFilter = { query: '', level: 'all', category: 'all', savedOnly: false };
const none = new Set<string>();

test('matches everything with empty filters', () => {
  assert.ok(matches(entry, any, none));
});

test('filters by level and category', () => {
  assert.ok(matches(entry, { ...any, level: 'N4' }, none));
  assert.ok(!matches(entry, { ...any, level: 'N1' }, none));
  assert.ok(matches(entry, { ...any, category: 'grammar' }, none));
  assert.ok(!matches(entry, { ...any, category: 'audio' }, none));
});

test('search ignores case, accents and full-width forms', () => {
  assert.ok(matches(entry, { ...any, query: '  GRAMATICA ' }, none));
  assert.ok(matches(entry, { ...any, query: 'jlpt' }, none));
  assert.ok(!matches(entry, { ...any, query: 'kanji' }, none));
});

test('search keeps dakuten distinct', () => {
  assert.equal(normalize('が'), 'が');
  assert.ok(!matches(entry, { ...any, query: 'かく' }, none));
});

test('saved filter requires the id to be saved', () => {
  assert.ok(!matches(entry, { ...any, savedOnly: true }, none));
  assert.ok(matches(entry, { ...any, savedOnly: true }, new Set(['taekim'])));
});
