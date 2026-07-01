import type { Catalog } from '../types';
import { seedCatalogs } from '../data/seedCatalogs';

const STORAGE_KEY = 'miss-bee-catalogs';

export function loadCatalogs(): Catalog[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return seedCatalogs;
  try {
    return JSON.parse(stored) as Catalog[];
  } catch {
    return seedCatalogs;
  }
}

export function saveCatalogs(catalogs: Catalog[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(catalogs));
}
