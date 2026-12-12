import type { Locale } from './ui.ts';

const base = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '');

export function withBase(path: string): string {
  return base + path;
}

export type Page = 'home' | 'library' | 'saved' | 'kana';

const pages: Record<Page, Record<Locale, string>> = {
  home: { es: '/', en: '/en/' },
  library: { es: '/recursos/', en: '/en/resources/' },
  saved: { es: '/guardados/', en: '/en/saved/' },
  kana: { es: '/kana/', en: '/en/kana/' },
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
