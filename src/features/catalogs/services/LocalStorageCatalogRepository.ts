import type { Catalog, CatalogStatus } from '../types';
import type { CatalogRepository, CatalogInput } from './catalogRepository';
import { loadCatalogs, saveCatalogs } from './catalogStorage';

export class LocalStorageCatalogRepository implements CatalogRepository {
  async list(): Promise<Catalog[]> {
    return loadCatalogs();
  }

  async getById(id: string): Promise<Catalog | null> {
    const catalogs = await this.list();
    return catalogs.find((c) => c.id === id) || null;
  }

  async create(input: CatalogInput): Promise<Catalog> {
    const now = new Date().toISOString();
    const catalog: Catalog = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };

    const catalogs = await this.list();
    const updated = [catalog, ...catalogs];
    saveCatalogs(updated);
    return catalog;
  }

  async update(id: string, input: CatalogInput): Promise<Catalog> {
    const catalogs = await this.list();
    const index = catalogs.findIndex((c) => c.id === id);

    if (index === -1) {
      throw new Error(`Catalog with id ${id} not found`);
    }

    const now = new Date().toISOString();
    const updated = catalogs.map((c) =>
      c.id === id
        ? {
            ...input,
            id,
            createdAt: c.createdAt,
            updatedAt: now,
          }
        : c,
    );

    saveCatalogs(updated);
    return updated[index];
  }

  async delete(id: string): Promise<void> {
    const catalogs = await this.list();
    const filtered = catalogs.filter((c) => c.id !== id);
    saveCatalogs(filtered);
  }
}
