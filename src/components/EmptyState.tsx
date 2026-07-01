import React from 'react';

export function EmptyState({ routeTo }: { routeTo: (path: string) => void }) {
  return (
    <main className="not-found">
      <h1>No hay catálogos publicados</h1>
      <p>Agrega el primer catálogo desde el panel demo.</p>
      <button className="primary" onClick={() => routeTo("#/admin")}>Ir al panel</button>
    </main>
  );
}
