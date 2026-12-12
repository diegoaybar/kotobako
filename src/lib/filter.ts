export type CatalogEntry = { id: string; category: string; levels: readonly string[]; text: string };
export type CatalogFilter = { query: string; level: string; category: string; savedOnly: boolean };

export const ALL = 'all';

export function normalize(text: string): string {
  return text.normalize('NFKD').replace(/[̀-ͯ]/g, '').normalize('NFKC').toLocaleLowerCase().trim();
}

export function matches(entry: CatalogEntry, filter: CatalogFilter, saved: ReadonlySet<string>): boolean {
  const query = normalize(filter.query);
  return (
    (!filter.savedOnly || saved.has(entry.id)) &&
    (filter.level === ALL || entry.levels.includes(filter.level)) &&
    (filter.category === ALL || entry.category === filter.category) &&
    (!query || normalize(entry.text).includes(query))
  );
}
