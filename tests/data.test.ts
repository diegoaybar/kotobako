import { test } from 'node:test';
import assert from 'node:assert/strict';
import data from '../src/data/resources.json' with { type: 'json' };
import { resourceSchema } from '../src/lib/schema.ts';

const resources = data.map((entry) => resourceSchema.parse(entry));

test('every resource matches the schema', () => {
  assert.equal(resources.length, 12);
});

test('resource ids are unique', () => {
  assert.equal(new Set(resources.map((r) => r.id)).size, resources.length);
});

test('only JLPT materials claim official levels', () => {
  for (const r of resources.filter((r) => r.levelBasis === 'official')) assert.equal(r.provider, 'JLPT', r.id);
});

test('schema rejects insecure urls and unknown levels', () => {
  const [first] = data;
  assert.equal(resourceSchema.safeParse({ ...first, url: 'http://example.com' }).success, false);
  assert.equal(resourceSchema.safeParse({ ...first, levels: ['N6'] }).success, false);
  assert.equal(resourceSchema.safeParse({ ...first, license: undefined }).success, false);
});
