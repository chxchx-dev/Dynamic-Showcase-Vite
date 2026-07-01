import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { Catalog } from '../../catalogs/types';

export function CatalogList({ catalogs }: { catalogs: Catalog[] }) {
  return (
    <section className="admin-list-section">
      <div className="admin-list-header">
        <h2>Catálogos activos</h2>
        <span className="catalog-count">{catalogs.length}</span>
      </div>
      <div className="admin-list-grid">
        {catalogs.map((catalog) => (
          <article key={catalog.id} className="admin-list-item">
            <div className="item-image">
              <img src={catalog.coverImageUrl} alt={catalog.title} />
              <div className="item-badge">{catalog.status}</div>
            </div>
            <div className="item-content">
              <h3>{catalog.title}</h3>
              <p className="item-season">{catalog.season}</p>
              <p className="item-date">{new Date(catalog.publishedAt).toLocaleDateString('es-CO')}</p>
              <a href={`#/catalogos/${catalog.slug}`} className="item-link">Ver catálogo <ExternalLink size={14} /></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
