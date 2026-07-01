import React, { useEffect, useState } from 'react';
import { Header } from '../components/Header';
import { Home } from '../features/catalogs/components/Home';
import { CatalogDetail } from '../features/catalogs/components/CatalogDetail';
import { AdminPanel } from '../features/admin/components/AdminPanel';
import { EmptyState } from '../components/EmptyState';
import { useCatalogs } from '../features/catalogs/hooks/useCatalogs';

export function App() {
  const [hash, setHash] = useState(window.location.hash || '#/');
  const { catalogs, addCatalog, resetDemo } = useCatalogs();

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash || '#/');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useScrollAnimations();

  const routeTo = (path: string) => {
    window.location.hash = path.replace(/^#/, '');
  };

  const activeCatalog = React.useMemo(() => {
    const match = hash.match(/^#\/catalogos\/([^/]+)$/);
    if (!match) return undefined;
    return catalogs.find((catalog) => catalog.slug === match[1]);
  }, [hash, catalogs]);

  let page: React.ReactNode;
  if (hash.startsWith('#/admin'))
    page = <AdminPanel catalogs={catalogs} onAddCatalog={addCatalog} onReset={resetDemo} />;
  else if (hash.startsWith('#/catalogos/'))
    page = <CatalogDetail catalog={activeCatalog} routeTo={routeTo} />;
  else
    page = catalogs.length > 0 ? <Home catalogs={catalogs} routeTo={routeTo} /> : <EmptyState routeTo={routeTo} />;

  return (
    <>
      <Header routeTo={routeTo} />
      {page}
      <footer>
        <strong>Miss Bee Catálogo Digital</strong>
        <span>MVP: catálogo reciente, historial, panel simple y enlaces compartibles.</span>
      </footer>
    </>
  );
}

function useScrollAnimations() {
  React.useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    const elements = document.querySelectorAll('.catalog-card, .product-card, .section-header, .catalogs-section');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
