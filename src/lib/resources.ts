import { getCollection } from 'astro:content';
import data from '../data/resources.json';
import type { Level, Resource } from './schema.ts';

const order = data.map((entry) => entry.id);

export async function getResources(): Promise<Resource[]> {
  return (await getCollection('resources')).map((entry) => entry.data).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}

export function countByLevel(resources: Resource[], level: Level): number {
  return resources.filter((r) => r.levels.includes(level)).length;
}

export function levelRange(levels: readonly Level[]): string {
  return levels.length === 1 ? (levels[0] ?? '') : `${levels[0]}–${levels.at(-1)}`;
}

export function relatedTo(resource: Resource, resources: Resource[], limit = 3): Resource[] {
  const score = (other: Resource) =>
    (other.category === resource.category ? 10 : 0) + other.levels.filter((l) => resource.levels.includes(l)).length;
  return resources
    .filter((other) => other.id !== resource.id)
    .map((other) => ({ other, score: score(other) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ other }) => other);
}
