import React from 'react';

export function Header({ routeTo }: { routeTo: (path: string) => void }) {
  return (
    <header className="site-header">
      <button
        className="brand"
        onClick={() => routeTo("#/")}
        aria-label="Ir al inicio"
      >
        <span className="brand-mark">MB</span>
        <span>
          <strong>Miss Bee</strong>
          <small>Catálogo digital MVP</small>
        </span>
      </button>
      <nav>
        <button onClick={() => routeTo("#/")}>Catálogos</button>
        <button onClick={() => routeTo("#/admin")} className="nav-admin">
          Panel
        </button>
      </nav>
    </header>
  );
}
