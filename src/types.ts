export type CatalogStatus = 'published' | 'draft';

export type CatalogItem = {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  description: string;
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
  items: CatalogItem[];
};
