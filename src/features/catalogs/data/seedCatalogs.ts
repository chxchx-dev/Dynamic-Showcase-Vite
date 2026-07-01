import type { Catalog } from '../types';

const makeCover = (label: string, colorA: string, colorB: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${colorA}"/><stop offset="1" stop-color="${colorB}"/></linearGradient>
      <filter id="shadow"><feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#7b4b00" flood-opacity=".18"/></filter>
    </defs>
    <rect width="1200" height="900" fill="url(#g)"/>
    <circle cx="160" cy="160" r="90" fill="#fff8df" opacity=".65"/>
    <circle cx="1020" cy="720" r="160" fill="#ffffff" opacity=".35"/>
    <g filter="url(#shadow)">
      <path d="M600 170c170 0 300 118 300 268 0 196-197 275-300 315-103-40-300-119-300-315 0-150 130-268 300-268z" fill="#fffaf0" opacity=".95"/>
      <circle cx="520" cy="400" r="70" fill="#ffd05c"/>
      <circle cx="680" cy="400" r="70" fill="#ffd05c"/>
      <circle cx="600" cy="475" r="92" fill="#ff9fb8"/>
      <circle cx="600" cy="475" r="42" fill="#ffcf4d"/>
    </g>
    <text x="600" y="690" text-anchor="middle" font-family="Arial, sans-serif" font-size="58" font-weight="800" fill="#51330b">${label}</text>
    <text x="600" y="744" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#7c5b25">Catálogo digital · Miss Bee</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const makeProduct = (
  name: string,
  category: string,
  colorA: string,
  colorB: string,
  order: number,
) => ({
  id: crypto.randomUUID(),
  name,
  category,
  description: `Referencia demo para validar experiencia visual, categoría ${category}.`,
  imageUrl: makeCover(name, colorA, colorB),
  sku: `SKU-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
  order,
});

export const seedCatalogs: Catalog[] = [
  {
    id: 'cat-magical-forest-2026',
    title: 'Magical Forest 2026',
    slug: 'magical-forest-2026',
    season: 'Temporada 2026',
    campaign: 'Magical Forest',
    publishedAt: '2026-05-10',
    status: 'published',
    coverImageUrl: makeCover('Magical Forest', '#f8e7a1', '#b6e6c9'),
    pdfUrl: 'https://missbee.com.co/',
    shortDescription: 'Catálogo principal de temporada con accesorios inspirados en jardín, flores y fantasía infantil.',
    longDescription:
      'Una colección mágica que transporta a los niños a un bosque encantado lleno de fantasía. Cada accesorio está diseñado con detalles delicados que combinan flores, hojas y elementos naturales. Los colores suaves y naturales crean una paleta acogedora perfecta para cualquier temporada.',
    tags: ['temporada', 'nuevo', 'fantasía', 'naturaleza'],
    featured: true,
    createdAt: '2026-05-10T00:00:00Z',
    updatedAt: '2026-05-10T00:00:00Z',
    items: [
      makeProduct('Hair Clip Whisper', 'Clips individuales', '#f8d98d', '#f7b7cd', 1),
      makeProduct('Diadema Fable', 'Diademas', '#fff1a8', '#b9e4d0', 2),
      makeProduct('Elástico Terra', 'Elásticos', '#f9c6a7', '#f5e6a0', 3),
      makeProduct('Hair Clip Fay', 'Clips individuales', '#ffdf7e', '#badbd4', 4),
    ],
  },
  {
    id: 'cat-summer-vibes-2025',
    title: 'Summer Vibes',
    slug: 'summer-vibes',
    season: 'Verano',
    campaign: 'Summer Vibes',
    publishedAt: '2025-11-18',
    status: 'published',
    coverImageUrl: makeCover('Summer Vibes', '#ffdd71', '#ffb4c9'),
    pdfUrl: 'https://missbee.com.co/',
    shortDescription: 'Catálogo con accesorios frescos y coloridos para looks de temporada.',
    longDescription:
      'Siente el vibrante espíritu del verano con esta colección de accesorios frescos y energéticos. Combinamos tonos brillantes y alegres con materiales de calidad que duran toda la temporada. Perfectos para días soleados y momentos de diversión.',
    tags: ['verano', 'colorido', 'fresco'],
    featured: false,
    createdAt: '2025-11-18T00:00:00Z',
    updatedAt: '2025-11-18T00:00:00Z',
    items: [
      makeProduct('Hebilla Summer Dream Bow', 'Clips individuales', '#ffd76d', '#ffb1bf', 1),
      makeProduct('Summer Pompón', 'Elásticos', '#f9e071', '#f2a9c0', 2),
      makeProduct('Hair Clip Butterfly', 'Pares', '#fff0a5', '#a7dff0', 3),
    ],
  },
  {
    id: 'cat-classics-2025',
    title: "Miss Bee's Classics",
    slug: 'miss-bees-classics',
    season: 'Línea permanente',
    campaign: "Miss Bee's Classics",
    publishedAt: '2025-08-05',
    status: 'published',
    coverImageUrl: makeCover('Classics', '#fff2b2', '#f5c4d8'),
    pdfUrl: 'https://missbee.com.co/',
    shortDescription: 'Catálogo base para productos de rotación permanente y referencias clásicas.',
    longDescription:
      'La línea clásica de Miss Bee reúne los accesorios más queridos y populares que han acompañado a generaciones de niños. Cada pieza combina calidad premium, diseño atemporal y estilo que nunca pasa de moda. Una colección confiable para todas las ocasiones.',
    tags: ['clásicos', 'permanente', 'confiable'],
    featured: false,
    createdAt: '2025-08-05T00:00:00Z',
    updatedAt: '2025-08-05T00:00:00Z',
    items: [
      makeProduct('Hair Clip Petal', 'Clips individuales', '#ffe08b', '#f5bed0', 1),
      makeProduct('Diadema Cinnamon', 'Diademas', '#f6c08f', '#ffe4a3', 2),
      makeProduct('Elástico Cutie', 'Elásticos', '#ffe07c', '#fed0dc', 3),
    ],
  },
];
