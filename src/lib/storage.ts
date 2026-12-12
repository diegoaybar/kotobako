const prefix = 'kotobako:';

export function read<T>(key: string, fallback: T): T {
  try {
    return (JSON.parse(localStorage.getItem(prefix + key) ?? 'null') as T | null) ?? fallback;
  } catch {
    return fallback;
  }
}

export function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value));
  } catch {}
}

export const SAVED_EVENT = 'kotobako:saved';

export function readSaved(): Set<string> {
  const value = read<unknown>('saved', []);
  return new Set(Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : []);
}

export function toggleSaved(id: string): boolean {
  const saved = readSaved();
  const isSaved = !saved.delete(id);
  if (isSaved) saved.add(id);
  write('saved', [...saved]);
  document.dispatchEvent(new CustomEvent(SAVED_EVENT));
  return isSaved;
}
