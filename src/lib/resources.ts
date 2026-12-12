import { getCollection } from 'astro:content';
import type { Resource } from './schema.ts';

export async function getResources(): Promise<Resource[]> {
  return (await getCollection('resources')).map((entry) => entry.data);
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
