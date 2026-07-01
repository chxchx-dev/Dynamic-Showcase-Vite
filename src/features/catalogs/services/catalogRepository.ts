import type { Catalog, CatalogStatus } from '../types';

export type CatalogInput = Omit<Catalog, 'id' | 'createdAt' | 'updatedAt'>;

export interface CatalogRepository {
  list(): Promise<Catalog[]>;
  getById(id: string): Promise<Catalog | null>;
  create(input: CatalogInput): Promise<Catalog>;
  update(id: string, input: CatalogInput): Promise<Catalog>;
  delete(id: string): Promise<void>;
}
