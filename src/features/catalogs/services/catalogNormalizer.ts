import type { Catalog, CatalogStatus } from '../types';
import type { CatalogInput } from './catalogRepository';

export function normalizeTag(tag: string): string {
  return tag.trim().toLowerCase();
}

export function normalizeTags(tags: unknown): string[] {
  if (!tags) return [];

  if (typeof tags === 'string') {
    return tags
      .split(',')
      .map(normalizeTag)
      .filter((t) => t.length > 0);
  }

  if (Array.isArray(tags)) {
    return tags
      .map((t) => (typeof t === 'string' ? t : ''))
      .map(normalizeTag)
      .filter((t) => t.length > 0);
  }

  return [];
}

export function normalizeBoolean(value: unknown): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    return ['true', '1', 'yes', 'si', 'sí'].includes(value.toLowerCase());
  }
  if (typeof value === 'number') {
    return value === 1;
  }
  return false;
}

export function normalizeUrl(url: string): string {
  return url.trim();
}

export function normalizeDate(dateInput: unknown): string {
  if (typeof dateInput === 'string') {
    const date = new Date(dateInput);
    if (!isNaN(date.getTime())) {
      return date.toISOString();
    }
  }

  if (dateInput instanceof Date && !isNaN(dateInput.getTime())) {
    return dateInput.toISOString();
  }

  return new Date().toISOString();
}

export function normalizeCatalogInput(input: unknown): CatalogInput | null {
  if (!input || typeof input !== 'object') {
    return null;
  }

  const data = input as Partial<CatalogInput>;

  try {
    const normalized: Partial<CatalogInput> = {
      title: typeof data.title === 'string' ? data.title.trim() : '',
      slug: typeof data.slug === 'string' ? data.slug.trim() : '',
      season: typeof data.season === 'string' ? data.season.trim() : '',
      campaign: typeof data.campaign === 'string' ? data.campaign.trim() : '',
      publishedAt: normalizeDate(data.publishedAt),
      status: (data.status as CatalogStatus) || 'draft',
      coverImageUrl: normalizeUrl(
        typeof data.coverImageUrl === 'string' ? data.coverImageUrl : '',
      ),
      pdfUrl: normalizeUrl(typeof data.pdfUrl === 'string' ? data.pdfUrl : ''),
      shortDescription: typeof data.shortDescription === 'string' ? data.shortDescription.trim() : '',
      longDescription: typeof data.longDescription === 'string' ? data.longDescription.trim() : undefined,
      tags: normalizeTags(data.tags),
      featured: normalizeBoolean(data.featured),
      items: Array.isArray(data.items) ? data.items : [],
    };

    return normalized as CatalogInput;
  } catch {
    return null;
  }
}

export function normalizeCatalog(input: unknown): Catalog | null {
  const inputNormalized = normalizeCatalogInput(input);
  if (!inputNormalized) return null;

  const now = new Date().toISOString();
  const data = input as Partial<Catalog>;

  try {
    const catalog: Catalog = {
      ...inputNormalized,
      id: typeof data.id === 'string' ? data.id : crypto.randomUUID(),
      createdAt:
        typeof data.createdAt === 'string'
          ? normalizeDate(data.createdAt)
          : now,
      updatedAt:
        typeof data.updatedAt === 'string'
          ? normalizeDate(data.updatedAt)
          : now,
    };

    return catalog;
  } catch {
    return null;
  }
}
