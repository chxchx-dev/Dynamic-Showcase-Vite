import type { Catalog } from '../types';

export function sortCatalogs(catalogs: Catalog[]) {
  return [...catalogs].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}
