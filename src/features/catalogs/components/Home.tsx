import React from 'react';
import { CalendarDays, Flower2, MessageCircle, FilePlus2, ArrowRight } from 'lucide-react';
import type { Catalog } from '../types';
import { CatalogCard } from './CatalogCard';
import { sortCatalogs, buildPublicUrl, shareOnWhatsapp } from '../utils/index';

export function Home({ catalogs, routeTo }: { catalogs: Catalog[]; routeTo: (path: string) => void }) {
  const published = sortCatalogs(catalogs.filter((catalog) => catalog.status === 'published'));
  const latest = published[0];
  const previous = published.slice(1);

  if (!latest) return null;

  return (
    <main>
      <section className="hero-featured">
        <button className="hero-image" onClick={() => routeTo(`#/catalogos/${latest.slug}`)}>
          <img src={latest.coverImageUrl} alt={`Portada del catálogo ${latest.title}`} />
          <div className="hero-badge">{latest.campaign}</div>
        </button>
        <div className="hero-text">
          <span className="eyebrow">Catálogo destacado</span>
          <h1>{latest.title}</h1>
          <p>{latest.shortDescription}</p>
          <div className="hero-info">
            <span>
              <CalendarDays size={14} /> {new Date(latest.publishedAt).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
            <span>
              <Flower2 size={14} /> {latest.season}
            </span>
          </div>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => routeTo(`#/catalogos/${latest.slug}`)}>
              Explorar catálogo <ArrowRight size={16} />
            </button>
            <a
              className="btn-secondary"
              href={shareOnWhatsapp(`Mira el catálogo ${latest.title} de Miss Bee`, buildPublicUrl(`#/catalogos/${latest.slug}`))}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="catalogs-section">
        <div className="section-header">
          <div>
            <span className="eyebrow">Nuestras colecciones</span>
            <h2>Más catálogos</h2>
          </div>
          <button className="btn-add" onClick={() => routeTo('#/admin')}>
            <FilePlus2 size={18} /> Nuevo
          </button>
        </div>
        <div className="catalogs-grid">
          {previous.map((catalog, index) => (
            <CatalogCard key={catalog.id} catalog={catalog} routeTo={routeTo} index={index} />
          ))}
        </div>
      </section>
    </main>
  );
}
