import React from 'react';
import { CalendarDays, Flower2, ExternalLink, MessageCircle, Link2, ArrowRight } from 'lucide-react';
import type { Catalog } from '../types';
import { shareOnWhatsapp, buildPublicUrl } from '../utils/index';

export function CatalogDetail({ catalog, routeTo }: { catalog?: Catalog; routeTo: (path: string) => void }) {
  if (!catalog) {
    return (
      <main className="not-found">
        <h1>Catálogo no encontrado</h1>
        <p>El enlace puede haber cambiado o el catálogo está en borrador.</p>
        <button className="primary" onClick={() => routeTo('#/')}>Volver a catálogos</button>
      </main>
    );
  }

  const url = buildPublicUrl(`#/catalogos/${catalog.slug}`);

  return (
    <main>
      <section className="catalog-detail-hero">
        <div className="detail-cover">
          <img src={catalog.coverImageUrl} alt={`Portada ${catalog.title}`} />
        </div>
        <div className="detail-info">
          <span className="eyebrow">
            <Flower2 size={14} /> {catalog.campaign}
          </span>
          <h1>{catalog.title}</h1>
          <p className="detail-description">{catalog.shortDescription}</p>
          <div className="detail-meta">
            <span>
              <CalendarDays size={14} /> {new Date(catalog.publishedAt).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
            <span>{catalog.season}</span>
          </div>
          <div className="detail-actions">
            <a className="primary large" href={catalog.pdfUrl} target="_blank" rel="noreferrer">
              <ExternalLink size={18} /> Descargar PDF
            </a>
            <a className="btn-secondary" href={shareOnWhatsapp(`Mira este catálogo de Miss Bee: ${catalog.title}`, url)} target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> Compartir
            </a>
            <button className="ghost" onClick={() => navigator.clipboard.writeText(url)}>
              <Link2 size={18} /> Copiar
            </button>
          </div>
        </div>
      </section>

      <section className="section-head">
        <div>
          <span className="eyebrow">Colección completa</span>
          <h2>Productos destacados</h2>
        </div>
      </section>

      <section className="product-grid">
        {catalog.items.map((item) => (
          <article className="product-card" key={item.id}>
            <img src={item.imageUrl} alt={item.name} />
            <div>
              <span>{item.category}</span>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="back-section">
        <button className="back-button" onClick={() => routeTo('#/')}><ArrowRight size={18} /> Volver a catálogos</button>
      </section>
    </main>
  );
}
