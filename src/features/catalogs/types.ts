export type CatalogStatus = 'published' | 'draft' | 'archived';

export type CatalogItem = {
  id: string;
  sku?: string;
  name: string;
  category: string;
  imageUrl: string;
  description: string;
  price?: number;
  order: number;
  whatsappText?: string;
};

export type Catalog = {
  id: string;
  title: string;
  slug: string;
  season: string;
  campaign: string;
  publishedAt: string;
  status: CatalogStatus;
  coverImageUrl: string;
  pdfUrl: string;
  shortDescription: string;
  longDescription?: string;
  tags: string[];
  featured: boolean;
  items: CatalogItem[];
  createdAt: string;
  updatedAt: string;
};
