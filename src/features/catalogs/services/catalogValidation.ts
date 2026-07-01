import type { Catalog, CatalogStatus } from '../types';
import type { CatalogInput } from './catalogRepository';

export type FieldError = {
  field: string;
  message: string;
  value?: unknown;
};

export type ValidationResult = {
  valid: boolean;
  errors: FieldError[];
};

const VALID_STATUSES: CatalogStatus[] = ['published', 'draft', 'archived'];
const URL_REGEX = /^https?:\/\/.+/;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/;

function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

function isValidIsoDate(dateString: string): boolean {
  const date = new Date(dateString);
  return !isNaN(date.getTime());
}

export function validateCatalogInput(input: unknown): ValidationResult {
  const errors: FieldError[] = [];

  if (!input || typeof input !== 'object') {
    return {
      valid: false,
      errors: [{ field: 'root', message: 'Input must be an object' }],
    };
  }

  const data = input as Partial<CatalogInput>;

  // title: required, 3-90 chars
  if (typeof data.title !== 'string' || data.title.trim().length === 0) {
    errors.push({ field: 'title', message: 'Title is required', value: data.title });
  } else if (data.title.length < 3) {
    errors.push({
      field: 'title',
      message: 'Title must be at least 3 characters',
      value: data.title,
    });
  } else if (data.title.length > 90) {
    errors.push({
      field: 'title',
      message: 'Title must be at most 90 characters',
      value: data.title,
    });
  }

  // publishedAt: required, valid ISO date
  if (typeof data.publishedAt !== 'string' || data.publishedAt.trim().length === 0) {
    errors.push({
      field: 'publishedAt',
      message: 'Published date is required',
      value: data.publishedAt,
    });
  } else if (!isValidIsoDate(data.publishedAt)) {
    errors.push({
      field: 'publishedAt',
      message: 'Published date must be a valid ISO date',
      value: data.publishedAt,
    });
  }

  // status: required, valid enum
  if (!data.status || !VALID_STATUSES.includes(data.status)) {
    errors.push({
      field: 'status',
      message: `Status must be one of: ${VALID_STATUSES.join(', ')}`,
      value: data.status,
    });
  }

  // coverImageUrl: required, valid URL
  if (typeof data.coverImageUrl !== 'string' || data.coverImageUrl.trim().length === 0) {
    errors.push({
      field: 'coverImageUrl',
      message: 'Cover image URL is required',
      value: data.coverImageUrl,
    });
  } else if (!isValidUrl(data.coverImageUrl)) {
    errors.push({
      field: 'coverImageUrl',
      message: 'Cover image URL must be a valid URL',
      value: data.coverImageUrl,
    });
  }

  // pdfUrl: optional, but if provided must be valid URL
  if (data.pdfUrl && typeof data.pdfUrl === 'string' && data.pdfUrl.trim().length > 0) {
    if (!isValidUrl(data.pdfUrl)) {
      errors.push({
        field: 'pdfUrl',
        message: 'PDF URL must be a valid URL',
        value: data.pdfUrl,
      });
    }
  }

  // shortDescription: required, 20-220 chars
  if (typeof data.shortDescription !== 'string' || data.shortDescription.trim().length === 0) {
    errors.push({
      field: 'shortDescription',
      message: 'Short description is required',
      value: data.shortDescription,
    });
  } else if (data.shortDescription.length < 20) {
    errors.push({
      field: 'shortDescription',
      message: 'Short description must be at least 20 characters',
      value: data.shortDescription,
    });
  } else if (data.shortDescription.length > 220) {
    errors.push({
      field: 'shortDescription',
      message: 'Short description must be at most 220 characters',
      value: data.shortDescription,
    });
  }

  // longDescription: optional, max 2000 chars
  if (data.longDescription && typeof data.longDescription === 'string') {
    if (data.longDescription.length > 2000) {
      errors.push({
        field: 'longDescription',
        message: 'Long description must be at most 2000 characters',
        value: data.longDescription,
      });
    }
  }

  // tags: optional array of strings, max 10
  if (data.tags) {
    if (!Array.isArray(data.tags)) {
      errors.push({
        field: 'tags',
        message: 'Tags must be an array',
        value: data.tags,
      });
    } else if (data.tags.length > 10) {
      errors.push({
        field: 'tags',
        message: 'Maximum 10 tags allowed',
        value: data.tags,
      });
    } else if (!data.tags.every((t) => typeof t === 'string')) {
      errors.push({
        field: 'tags',
        message: 'All tags must be strings',
        value: data.tags,
      });
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateCatalog(catalog: unknown): ValidationResult {
  const result = validateCatalogInput(catalog);

  if (!result.valid) {
    return result;
  }

  const data = catalog as Catalog;

  // Additional full catalog validation
  if (typeof data.id !== 'string' || data.id.trim().length === 0) {
    result.errors.push({ field: 'id', message: 'ID is required' });
  }

  if (typeof data.createdAt !== 'string' || !isValidIsoDate(data.createdAt)) {
    result.errors.push({
      field: 'createdAt',
      message: 'Created date must be a valid ISO date',
    });
  }

  if (typeof data.updatedAt !== 'string' || !isValidIsoDate(data.updatedAt)) {
    result.errors.push({
      field: 'updatedAt',
      message: 'Updated date must be a valid ISO date',
    });
  }

  return {
    valid: result.errors.length === 0,
    errors: result.errors,
  };
}
