import React from 'react';
import { UploadCloud, Sparkles } from 'lucide-react';
import type { Catalog } from '../../catalogs/types';
import { CatalogForm } from './CatalogForm';
import { CatalogPreview } from './CatalogPreview';
import { CatalogList } from './CatalogList';
import { sortCatalogs } from '../../catalogs/utils/index';

export function AdminPanel({
  catalogs,
  onAddCatalog,
  onReset,
}: {
  catalogs: Catalog[];
  onAddCatalog: (catalog: Catalog) => void;
  onReset: () => void;
}) {
  const [formData, setFormData] = React.useState({
    title: '',
    season: '',
    campaign: '',
    publishedAt: new Date().toISOString().slice(0, 10),
    coverImageUrl: '',
    pdfUrl: '',
    shortDescription: '',
    longDescription: '',
    tags: '',
    featured: false,
  });

  return (
    <main>
      <section className="admin-hero">
        <div className="admin-hero-content">
          <span className="eyebrow"><UploadCloud size={16} /> Panel de gestión</span>
          <h1>Crea nuevos catálogos</h1>
          <p>Agrega catálogos directamente sin tocar el código. Los cambios se guardan automáticamente.</p>
        </div>
        <button className="btn-reset" onClick={onReset}><Sparkles size={16} /> Restaurar demo</button>
      </section>

      <div className="admin-container">
        <CatalogForm formData={formData} setFormData={setFormData} onSubmit={onAddCatalog} />
        <CatalogPreview formData={formData} />
      </div>

      <CatalogList catalogs={sortCatalogs(catalogs)} />
    </main>
  );
}
