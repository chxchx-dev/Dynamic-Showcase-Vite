import { useState, useEffect, useMemo } from 'react';
import type { Catalog } from '../types';
import type { CatalogInput } from '../services/catalogRepository';
import { LocalStorageCatalogRepository } from '../services/LocalStorageCatalogRepository';
import { sortCatalogs } from '../utils/sortCatalogs';
import { seedCatalogs } from '../data/seedCatalogs';
import { importCatalogs } from '../services/catalogImport';
import type { ImportResult } from '../services/catalogImport';

const repository = new LocalStorageCatalogRepository();

export function useCatalogs() {
  const [catalogs, setCatalogs] = useState<Catalog[]>(() =>
    sortCatalogs(seedCatalogs),
  );

  useEffect(() => {
    repository.list().then((loaded) => {
      setCatalogs(sortCatalogs(loaded));
    });
  }, []);

  const publishedCatalogs = useMemo(
    () => catalogs.filter((c) => c.status === 'published'),
    [catalogs],
  );

  const latestCatalog = useMemo(() => {
    return publishedCatalogs.length > 0 ? publishedCatalogs[0] : null;
  }, [publishedCatalogs]);

  const addCatalog = async (input: CatalogInput): Promise<Catalog> => {
    const catalog = await repository.create(input);
    setCatalogs((current) => sortCatalogs([catalog, ...current]));
    return catalog;
  };

  const updateCatalog = async (id: string, input: CatalogInput): Promise<Catalog> => {
    const updated = await repository.update(id, input);
    setCatalogs((current) =>
      sortCatalogs(current.map((c) => (c.id === id ? updated : c))),
    );
    return updated;
  };

  const deleteCatalog = async (id: string): Promise<void> => {
    await repository.delete(id);
    setCatalogs((current) => current.filter((c) => c.id !== id));
  };

  const importCatalogsData = async (items: CatalogInput[]): Promise<ImportResult> => {
    const result = importCatalogs(items);

    if (result.successful.length > 0) {
      const newCatalogs = await Promise.all(
        result.successful.map((catalog) =>
          repository.create({
            title: catalog.title,
            slug: catalog.slug,
            season: catalog.season,
            campaign: catalog.campaign,
            publishedAt: catalog.publishedAt,
            status: catalog.status,
            coverImageUrl: catalog.coverImageUrl,
            pdfUrl: catalog.pdfUrl,
            shortDescription: catalog.shortDescription,
            longDescription: catalog.longDescription,
            tags: catalog.tags,
            featured: catalog.featured,
            items: catalog.items,
          } as CatalogInput),
        ),
      );

      setCatalogs((current) => sortCatalogs([...newCatalogs, ...current]));
    }

    return result;
  };

  const resetDemo = async (): Promise<void> => {
    const all = await repository.list();
    all.forEach((catalog) => {
      repository.delete(catalog.id);
    });

    const reset = await Promise.all(
      seedCatalogs.map((catalog) =>
        repository.create({
          title: catalog.title,
          slug: catalog.slug,
          season: catalog.season,
          campaign: catalog.campaign,
          publishedAt: catalog.publishedAt,
          status: catalog.status,
          coverImageUrl: catalog.coverImageUrl,
          pdfUrl: catalog.pdfUrl,
          shortDescription: catalog.shortDescription,
          longDescription: catalog.longDescription,
          tags: catalog.tags,
          featured: catalog.featured,
          items: catalog.items,
        } as CatalogInput),
      ),
    );

    setCatalogs(sortCatalogs(reset));
  };

  return {
    catalogs,
    publishedCatalogs,
    latestCatalog,
    addCatalog,
    updateCatalog,
    deleteCatalog,
    importCatalogs: importCatalogsData,
    resetDemo,
  };
}
