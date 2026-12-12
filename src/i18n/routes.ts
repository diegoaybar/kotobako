import type { Locale } from './ui.ts';

const base = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '');

export function withBase(path: string): string {
  return base + path;
}

export type Page = 'home' | 'library' | 'saved' | Tool;
export type Tool = 'kana' | 'kanji' | 'vocabulary' | 'listening' | 'writing';

export const tools: Tool[] = ['kana', 'kanji', 'vocabulary', 'listening', 'writing'];

const pages: Record<Page, Record<Locale, string>> = {
  home: { es: '/', en: '/en/' },
  library: { es: '/recursos/', en: '/en/resources/' },
  saved: { es: '/guardados/', en: '/en/saved/' },
  kana: { es: '/kana/', en: '/en/kana/' },
  kanji: { es: '/kanji/', en: '/en/kanji/' },
  vocabulary: { es: '/vocabulario/', en: '/en/vocabulary/' },
  listening: { es: '/escucha/', en: '/en/listening/' },
  writing: { es: '/escritura/', en: '/en/writing/' },
};

export function pagePath(page: Page, locale: Locale): string {
  return withBase(pages[page][locale]);
}

export function resourcePath(id: string, locale: Locale): string {
  return withBase(`${pages.library[locale]}${id}/`);
}

export function libraryLevelPath(level: string, locale: Locale): string {
  return withBase(`${pages.library[locale]}?level=${encodeURIComponent(level)}`);
}
