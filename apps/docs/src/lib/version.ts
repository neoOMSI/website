import { getCollection } from 'astro:content';

export function normalizeDocId(id: string): string {
  return id === 'index' ? '' : id.replace(/\/index$/, '');
}

export function isArchivedDoc(normalizedId: string): boolean {
  return normalizedId === 'v0-3' || normalizedId.startsWith('v0-3/');
}

export async function resolveStableEquivalent(normalizedId: string): Promise<{
  hasStableEquivalent: boolean;
  stableHref: string;
}> {
  const stableId = normalizedId === 'v0-3' ? '' : normalizedId.slice('v0-3/'.length);
  const docs = await getCollection('docs');
  const hasStableEquivalent = docs.some(
    (doc) => normalizeDocId(doc.id) === stableId,
  );
  return {
    hasStableEquivalent,
    stableHref: hasStableEquivalent && stableId ? `/${stableId}/` : '/',
  };
}
