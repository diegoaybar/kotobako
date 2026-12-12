import { test } from 'node:test';
import assert from 'node:assert/strict';
import { languageLabel, useTranslations } from '../src/i18n/ui.ts';
import { libraryLevelPath, pagePath, resourcePath } from '../src/i18n/routes.ts';

test('translations interpolate values', () => {
  assert.equal(useTranslations('es')('catalog.countOther', { n: 3 }), '3 recursos');
  assert.equal(useTranslations('en')('kana.wrong', { reading: 'shi' }), 'The correct reading is shi.');
});

test('language labels fall back to the code', () => {
  assert.equal(languageLabel('es', 'mul'), 'Varios');
  assert.equal(languageLabel('en', 'ko'), 'KO');
});

test('routes are localized', () => {
  assert.equal(pagePath('saved', 'es'), '/guardados/');
  assert.equal(pagePath('saved', 'en'), '/en/saved/');
  assert.equal(resourcePath('jisho', 'en'), '/en/resources/jisho/');
  assert.equal(libraryLevelPath('N5', 'es'), '/recursos/?level=N5');
});
