import { getCollection } from 'astro:content';

export function normalizeDocId(id: string): string {
  return id === 'index' ? '' : id.replace(/\/index$/, '');
}

export function isNextDoc(normalizedId: string): boolean {
  return normalizedId === 'next' || normalizedId.startsWith('next/');
}

export async function resolveStableEquivalent(normalizedId: string): Promise<{
  hasStableEquivalent: boolean;
  stableHref: string;
}> {
  const stableId = normalizedId === 'next' ? '' : normalizedId.slice('next/'.length);
  const docs = await getCollection('docs');
  const hasStableEquivalent = docs.some(
    (doc) => normalizeDocId(doc.id) === stableId,
  );
  return {
    hasStableEquivalent,
    stableHref: hasStableEquivalent && stableId ? `/${stableId}/` : '/',
  };
}
