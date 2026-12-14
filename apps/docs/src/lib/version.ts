import { getCollection } from 'astro:content';

export function normalizeDocId(id: string): string {
  return id === 'index' ? '' : id.replace(/\/index$/, '');
}

export function docVersion(id: string) {
  switch (normalizeDocId(id).split('/')[0]) {
    case 'v0-5':
      return { prefix: '/v0-5', label: '0.5.0 Nightly' };
    case 'v0-3':
      return { prefix: '/v0-3', label: '0.3.0 archive' };
    default:
      return { prefix: '', label: undefined };
  }
}

export async function resolveStableEquivalent(normalizedId: string): Promise<{
  hasStableEquivalent: boolean;
  stableHref: string;
}> {
  const stableId = normalizedId.split('/').slice(1).join('/');
  const docs = await getCollection('docs');
  const hasStableEquivalent = docs.some(
    (doc) => normalizeDocId(doc.id) === stableId,
  );
  return {
    hasStableEquivalent,
    stableHref: hasStableEquivalent && stableId ? `/${stableId}/` : '/',
  };
}
