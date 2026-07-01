import type { Catalog } from '../types';
import type { CatalogInput } from './catalogRepository';
import { validateCatalogInput } from './catalogValidation';
import { normalizeCatalog } from './catalogNormalizer';

export type ImportError = {
  row: number;
  field?: string;
  message: string;
  value?: unknown;
};

export type ImportResult = {
  successful: Catalog[];
  failed: ImportError[];
  summary: {
    total: number;
    imported: number;
    failed: number;
  };
};

export function parseJSON(content: string): CatalogInput[] {
  try {
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    throw new Error('JSON must be an array');
  } catch (error) {
    throw new Error(
      `Invalid JSON: ${error instanceof Error ? error.message : 'Unknown error'}`,
    );
  }
}

export function parseCSV(content: string): Record<string, string>[] {
  const lines = content.trim().split('\n');
  if (lines.length < 2) {
    throw new Error('CSV must have at least a header row and one data row');
  }

  const headers = lines[0].split(',').map((h) => h.trim());
  const rows: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map((v) => v.trim());
    const row: Record<string, string> = {};

    headers.forEach((header, index) => {
      row[header] = values[index] || '';
    });

    rows.push(row);
  }

  return rows;
}

export function importCatalogs(items: CatalogInput[]): ImportResult {
  const successful: Catalog[] = [];
  const failed: ImportError[] = [];

  items.forEach((item, index) => {
    const row = index + 2; // CSV rows start at 2 (header is 1)

    // Validate
    const validation = validateCatalogInput(item);
    if (!validation.valid) {
      validation.errors.forEach((error) => {
        failed.push({
          row,
          field: error.field,
          message: error.message,
          value: error.value,
        });
      });
      return;
    }

    // Normalize
    const normalized = normalizeCatalog(item);
    if (!normalized) {
      failed.push({
        row,
        message: 'Failed to normalize catalog data',
        value: item,
      });
      return;
    }

    successful.push(normalized);
  });

  return {
    successful,
    failed,
    summary: {
      total: items.length,
      imported: successful.length,
      failed: failed.length,
    },
  };
}
