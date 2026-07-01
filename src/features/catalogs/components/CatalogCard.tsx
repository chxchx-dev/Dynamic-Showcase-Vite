import React from 'react';
import { ExternalLink, MessageCircle } from 'lucide-react';
import type { Catalog } from '../types';
import { shareOnWhatsapp, buildPublicUrl } from '../utils/index';

export function CatalogCard({
  catalog,
  routeTo,
  index,
}: {
  catalog: Catalog;
  routeTo: (path: string) => void;
  index?: number;
}) {
  return (
    <article className={`catalog-card ${index === 0 ? 'featured' : ''}`}>
      <button className="card-image" onClick={() => routeTo(`#/catalogos/${catalog.slug}`)}>
        <img src={catalog.coverImageUrl} alt={`Portada ${catalog.title}`} />
        <div className="card-image-overlay">
          <span className="view-btn">Ver catálogo</span>
        </div>
      </button>
      <div className="card-body">
        <div className="card-badge">{catalog.season}</div>
        <h3>{catalog.title}</h3>
        <p>{catalog.shortDescription}</p>
        <div className="card-footer">
          <button className="card-btn-primary" onClick={() => routeTo(`#/catalogos/${catalog.slug}`)}>
            <ExternalLink size={14} /> Explorar
          </button>
          <a
            className="card-btn-share"
            href={shareOnWhatsapp(`Mira el catálogo ${catalog.title} de Miss Bee`, buildPublicUrl(`#/catalogos/${catalog.slug}`))}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}
