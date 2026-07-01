import React from 'react';

type FormData = {
  title: string;
  season: string;
  campaign: string;
  publishedAt: string;
  coverImageUrl: string;
  shortDescription: string;
  longDescription?: string;
  tags?: string;
  featured?: boolean;
};

export function CatalogPreview({ formData }: { formData: FormData }) {
  return (
    <div className="admin-preview">
      <h3>Vista previa</h3>
      <div className="preview-card">
        <div className="preview-image">
          <img src={formData.coverImageUrl || 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="400"%3E%3Crect fill="%23f0f0f0" width="300" height="400"/%3E%3C/svg%3E'} alt="Vista previa" />
          <div className="preview-badge">{formData.campaign || 'Nuevo catálogo'}</div>
        </div>
        <div className="preview-content">
          <span className="preview-season">{formData.season || 'Temporada'}</span>
          <h2>{formData.title || 'Título del catálogo'}</h2>
          <p>{formData.shortDescription || 'Aquí aparecerá la descripción del catálogo'}</p>
          <div className="preview-meta">
            <span>{new Date(formData.publishedAt).toLocaleDateString('es-CO')}</span>
          </div>
          <button className="preview-btn">Ver catálogo</button>
        </div>
      </div>
    </div>
  );
}
