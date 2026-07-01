import React from 'react';
import { FilePlus2 } from 'lucide-react';
import type { Catalog } from '../../catalogs/types';
import { slugify } from '../../catalogs/utils/index';
import { seedCatalogs } from '../../catalogs/data/seedCatalogs';

const SAMPLE_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=500&h=700&fit=crop', label: 'Elegancia Dorada' },
  { url: 'https://images.unsplash.com/photo-1576995578706-ad770edd4d0b?w=500&h=700&fit=crop', label: 'Moda Floral' },
  { url: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500&h=700&fit=crop', label: 'Tendencias Modernas' },
];

const SAMPLE_PDFS = [
  { url: 'https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/bookmarks.pdf', label: 'Documento de ejemplo 1' },
  { url: 'https://www.adobe.io/content/dam/udp/assets/open/pdf/principle_12_says.pdf', label: 'Documento de ejemplo 2' },
  { url: 'https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/bookmarks.pdf', label: 'Documento de ejemplo 3' },
];

type FormData = {
  title: string;
  season: string;
  campaign: string;
  publishedAt: string;
  coverImageUrl: string;
  pdfUrl: string;
  shortDescription: string;
  longDescription: string;
  tags: string;
  featured: boolean;
};

export function CatalogForm({
  formData,
  setFormData,
  onSubmit,
}: {
  formData: FormData;
  setFormData: (data: FormData) => void;
  onSubmit: (catalog: Catalog) => void;
}) {
  const updateField = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = slugify(formData.title || `catalogo-${Date.now()}`);
    const now = new Date().toISOString();
    const catalog: Catalog = {
      id: crypto.randomUUID(),
      title: formData.title,
      slug,
      season: formData.season || 'Temporada',
      campaign: formData.campaign || formData.title,
      publishedAt: formData.publishedAt,
      status: 'published',
      coverImageUrl: formData.coverImageUrl || seedCatalogs[0].coverImageUrl,
      pdfUrl: formData.pdfUrl || 'https://missbee.com.co/',
      shortDescription: formData.shortDescription || 'Nuevo catálogo agregado.',
      longDescription: formData.longDescription || undefined,
      tags: formData.tags ? formData.tags.split(',').map((t) => t.trim()).filter((t) => t.length > 0) : [],
      featured: formData.featured,
      items: seedCatalogs[0].items.slice(0, 3),
      createdAt: now,
      updatedAt: now,
    };
    onSubmit(catalog);
    setFormData({
      title: '',
      season: '',
      campaign: '',
      publishedAt: new Date().toISOString().slice(0, 10),
      coverImageUrl: SAMPLE_IMAGES[0].url,
      pdfUrl: SAMPLE_PDFS[0].url,
      shortDescription: '',
      longDescription: '',
      tags: '',
      featured: false,
    });
  };

  return (
    <div className="admin-left">
      <form className="admin-form-card" onSubmit={handleSubmit}>
        <h2>Nuevo catálogo</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Título *</label>
            <input required value={formData.title} onChange={(e) => updateField('title', e.target.value)} placeholder="Ej: Navidad 2026" />
          </div>
          <div className="form-group">
            <label>Temporada</label>
            <input value={formData.season} onChange={(e) => updateField('season', e.target.value)} placeholder="Ej: Navidad" />
          </div>
          <div className="form-group">
            <label>Campaña</label>
            <input value={formData.campaign} onChange={(e) => updateField('campaign', e.target.value)} placeholder="Ej: It's Christmas Time" />
          </div>
          <div className="form-group">
            <label>Fecha de publicación</label>
            <input type="date" value={formData.publishedAt} onChange={(e) => updateField('publishedAt', e.target.value)} />
          </div>

          <div className="form-group full">
            <label>Portada del catálogo</label>
            <div className="image-selector">
              {SAMPLE_IMAGES.map((img) => (
                <button
                  key={img.url}
                  type="button"
                  className={`image-option ${formData.coverImageUrl === img.url ? 'active' : ''}`}
                  onClick={() => updateField('coverImageUrl', img.url)}
                >
                  <img src={img.url} alt={img.label} />
                  <span>{img.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="form-group full">
            <label>PDF o documento</label>
            <div className="pdf-selector">
              {SAMPLE_PDFS.map((pdf) => (
                <button
                  key={pdf.url}
                  type="button"
                  className={`pdf-option ${formData.pdfUrl === pdf.url ? 'active' : ''}`}
                  onClick={() => updateField('pdfUrl', pdf.url)}
                >
                  {pdf.label}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group full">
            <label>Descripción breve *</label>
            <textarea value={formData.shortDescription} onChange={(e) => updateField('shortDescription', e.target.value)} placeholder="Descripción breve del catálogo que aparecerá en el inicio" />
          </div>

          <div className="form-group full">
            <label>Descripción extendida</label>
            <textarea value={formData.longDescription} onChange={(e) => updateField('longDescription', e.target.value)} placeholder="Descripción detallada y narrativa del catálogo (opcional)" />
          </div>

          <div className="form-group full">
            <label>Etiquetas (separadas por comas)</label>
            <input value={formData.tags} onChange={(e) => updateField('tags', e.target.value)} placeholder="Ej: navidad, temporada, regalos" />
          </div>

          <div className="form-group">
            <label>
              <input type="checkbox" checked={formData.featured} onChange={(e) => setFormData({ ...formData, featured: e.target.checked })} />
              {' '}Destacado
            </label>
          </div>
        </div>
        <button className="btn-submit" type="submit"><FilePlus2 size={16} /> Publicar catálogo</button>
      </form>
    </div>
  );
}
