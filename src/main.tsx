import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  CalendarDays,
  ExternalLink,
  FilePlus2,
  Flower2,
  Link2,
  MessageCircle,
  Sparkles,
  UploadCloud,
  ArrowRight,
} from "lucide-react";
import { seedCatalogs } from "./data/seedCatalogs";
import type { Catalog } from "./types";
import "./styles.css";

const STORAGE_KEY = "miss-bee-catalogs";

function loadCatalogs(): Catalog[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return seedCatalogs;
  try {
    return JSON.parse(stored) as Catalog[];
  } catch {
    return seedCatalogs;
  }
}

function saveCatalogs(catalogs: Catalog[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(catalogs));
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function sortCatalogs(catalogs: Catalog[]) {
  return [...catalogs].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

function buildPublicUrl(path: string) {
  return `${window.location.origin}${window.location.pathname}${path}`;
}

function shareOnWhatsapp(text: string, url: string) {
  return `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`;
}

function Header({ routeTo }: { routeTo: (path: string) => void }) {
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
          <small>Brochure digital MVP</small>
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

function Home({
  catalogs,
  routeTo,
}: {
  catalogs: Catalog[];
  routeTo: (path: string) => void;
}) {
  const published = sortCatalogs(
    catalogs.filter((catalog) => catalog.status === "published"),
  );
  const latest = published[0];
  const previous = published.slice(1);

  if (!latest) {
    return <EmptyState routeTo={routeTo} />;
  }

  return (
    <main>
      <section className="hero-featured">
        <button
          className="hero-image"
          onClick={() => routeTo(`#/catalogos/${latest.slug}`)}
        >
          <img
            src={latest.coverImageUrl}
            alt={`Portada del catálogo ${latest.title}`}
          />
          <div className="hero-badge">{latest.campaign}</div>
        </button>
        <div className="hero-text">
          <span className="eyebrow">Catálogo destacado</span>
          <h1>{latest.title}</h1>
          <p>{latest.shortDescription}</p>
          <div className="hero-info">
            <span>
              <CalendarDays size={14} />{" "}
              {new Date(latest.publishedAt).toLocaleDateString("es-CO", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span>
              <Flower2 size={14} /> {latest.season}
            </span>
          </div>
          <div className="hero-buttons">
            <button
              className="btn-primary"
              onClick={() => routeTo(`#/catalogos/${latest.slug}`)}
            >
              Explorar catálogo <ArrowRight size={16} />
            </button>
            <a
              className="btn-secondary"
              href={shareOnWhatsapp(
                `Mira el catálogo ${latest.title} de Miss Bee`,
                buildPublicUrl(`#/catalogos/${latest.slug}`),
              )}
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
          <button className="btn-add" onClick={() => routeTo("#/admin")}>
            <FilePlus2 size={18} /> Nuevo
          </button>
        </div>

        <div className="catalogs-grid">
          {previous.map((catalog, index) => (
            <CatalogCard
              key={catalog.id}
              catalog={catalog}
              routeTo={routeTo}
              index={index}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

function CatalogCard({
  catalog,
  routeTo,
  index,
}: {
  catalog: Catalog;
  routeTo: (path: string) => void;
  index?: number;
}) {
  return (
    <article className={`catalog-card ${index === 0 ? "featured" : ""}`}>
      <button
        className="card-image"
        onClick={() => routeTo(`#/catalogos/${catalog.slug}`)}
      >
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
          <button
            className="card-btn-primary"
            onClick={() => routeTo(`#/catalogos/${catalog.slug}`)}
          >
            <ExternalLink size={14} /> Explorar
          </button>
          <a
            className="card-btn-share"
            href={shareOnWhatsapp(
              `Mira el catálogo ${catalog.title} de Miss Bee`,
              buildPublicUrl(`#/catalogos/${catalog.slug}`),
            )}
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

function CatalogDetail({
  catalog,
  routeTo,
}: {
  catalog?: Catalog;
  routeTo: (path: string) => void;
}) {
  if (!catalog) {
    return (
      <main className="not-found">
        <h1>Catálogo no encontrado</h1>
        <p>El enlace puede haber cambiado o el catálogo está en borrador.</p>
        <button className="primary" onClick={() => routeTo("#/")}>
          Volver a catálogos
        </button>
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
              <CalendarDays size={14} />{" "}
              {new Date(catalog.publishedAt).toLocaleDateString("es-CO", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span>{catalog.season}</span>
          </div>
          <div className="detail-actions">
            <a
              className="primary large"
              href={catalog.pdfUrl}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={18} /> Descargar PDF
            </a>
            <a
              className="secondary"
              href={shareOnWhatsapp(
                `Mira este catálogo de Miss Bee: ${catalog.title}`,
                url,
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} /> Compartir
            </a>
            <button
              className="ghost"
              onClick={() => navigator.clipboard.writeText(url)}
            >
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
        <button className="back-button" onClick={() => routeTo("#/")}>
          <ArrowRight size={18} /> Volver a catálogos
        </button>
      </section>
    </main>
  );
}

const SAMPLE_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=500&h=700&fit=crop",
    label: "Elegancia Dorada",
  },
  {
    url: "https://images.unsplash.com/photo-1576995578706-ad770edd4d0b?w=500&h=700&fit=crop",
    label: "Moda Floral",
  },
  {
    url: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500&h=700&fit=crop",
    label: "Tendencias Modernas",
  },
];

const SAMPLE_PDFS = [
  {
    url: "https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/bookmarks.pdf",
    label: "Documento de ejemplo 1",
  },
  {
    url: "https://www.adobe.io/content/dam/udp/assets/open/pdf/principle_12_says.pdf",
    label: "Documento de ejemplo 2",
  },
  {
    url: "https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/bookmarks.pdf",
    label: "Documento de ejemplo 3",
  },
];

function AdminPanel({
  catalogs,
  setCatalogs,
}: {
  catalogs: Catalog[];
  setCatalogs: React.Dispatch<React.SetStateAction<Catalog[]>>;
}) {
  const [form, setForm] = useState({
    title: "",
    season: "",
    campaign: "",
    publishedAt: new Date().toISOString().slice(0, 10),
    coverImageUrl: SAMPLE_IMAGES[0].url,
    pdfUrl: SAMPLE_PDFS[0].url,
    shortDescription: "",
    status: "published" as const,
  });

  function updateField(name: string, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const slug = slugify(form.title || `catalogo-${Date.now()}`);
    const catalog: Catalog = {
      id: crypto.randomUUID(),
      title: form.title,
      slug,
      season: form.season || "Temporada",
      campaign: form.campaign || form.title,
      publishedAt: form.publishedAt,
      status: form.status,
      coverImageUrl: form.coverImageUrl || seedCatalogs[0].coverImageUrl,
      pdfUrl: form.pdfUrl || "https://missbee.com.co/",
      shortDescription:
        form.shortDescription || "Nuevo catálogo agregado desde el panel.",
      items: seedCatalogs[0].items.slice(0, 3),
    };
    setCatalogs((current) => {
      const next = sortCatalogs([catalog, ...current]);
      saveCatalogs(next);
      return next;
    });
    setForm({
      title: "",
      season: "",
      campaign: "",
      publishedAt: new Date().toISOString().slice(0, 10),
      coverImageUrl: "",
      pdfUrl: "",
      shortDescription: "",
      status: "published",
    });
  }

  function resetDemo() {
    saveCatalogs(seedCatalogs);
    setCatalogs(seedCatalogs);
  }

  return (
    <main>
      <section className="admin-hero">
        <div className="admin-hero-content">
          <span className="eyebrow">
            <UploadCloud size={16} /> Panel de gestión
          </span>
          <h1>Crea nuevos catálogos</h1>
          <p>
            Agrega catálogos directamente sin tocar el código. Los cambios se
            guardan automáticamente.
          </p>
        </div>
        <button className="btn-reset" onClick={resetDemo}>
          <Sparkles size={16} /> Restaurar demo
        </button>
      </section>

      <div className="admin-container">
        <div className="admin-left">
          <form className="admin-form-card" onSubmit={submit}>
            <h2>Nuevo catálogo</h2>
            <div className="form-grid">
              <div className="form-group">
                <label>Título *</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  placeholder="Ej: Navidad 2026"
                />
              </div>
              <div className="form-group">
                <label>Temporada</label>
                <input
                  value={form.season}
                  onChange={(e) => updateField("season", e.target.value)}
                  placeholder="Ej: Navidad"
                />
              </div>
              <div className="form-group">
                <label>Campaña</label>
                <input
                  value={form.campaign}
                  onChange={(e) => updateField("campaign", e.target.value)}
                  placeholder="Ej: It's Christmas Time"
                />
              </div>
              <div className="form-group">
                <label>Fecha de publicación</label>
                <input
                  type="date"
                  value={form.publishedAt}
                  onChange={(e) => updateField("publishedAt", e.target.value)}
                />
              </div>

              <div className="form-group full">
                <label>Portada del catálogo</label>
                <div className="image-selector">
                  {SAMPLE_IMAGES.map((img) => (
                    <button
                      key={img.url}
                      type="button"
                      className={`image-option ${form.coverImageUrl === img.url ? "active" : ""}`}
                      onClick={() => updateField("coverImageUrl", img.url)}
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
                      className={`pdf-option ${form.pdfUrl === pdf.url ? "active" : ""}`}
                      onClick={() => updateField("pdfUrl", pdf.url)}
                    >
                      {pdf.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group full">
                <label>Descripción</label>
                <textarea
                  value={form.shortDescription}
                  onChange={(e) =>
                    updateField("shortDescription", e.target.value)
                  }
                  placeholder="Descripción breve del catálogo que aparecerá en el inicio"
                />
              </div>
            </div>
            <button className="btn-submit" type="submit">
              <FilePlus2 size={16} /> Publicar catálogo
            </button>
          </form>
        </div>

        <div className="admin-preview">
          <h3>Vista previa</h3>
          <div className="preview-card">
            <div className="preview-image">
              <img src={form.coverImageUrl} alt="Vista previa" />
              <div className="preview-badge">
                {form.campaign || "Nuevo catálogo"}
              </div>
            </div>
            <div className="preview-content">
              <span className="preview-season">
                {form.season || "Temporada"}
              </span>
              <h2>{form.title || "Título del catálogo"}</h2>
              <p>
                {form.shortDescription ||
                  "Aquí aparecerá la descripción del catálogo"}
              </p>
              <div className="preview-meta">
                <span>
                  {new Date(form.publishedAt).toLocaleDateString("es-CO")}
                </span>
              </div>
              <button className="preview-btn">Ver catálogo</button>
            </div>
          </div>
        </div>
      </div>

      <section className="admin-list-section">
        <div className="admin-list-header">
          <h2>Catálogos activos</h2>
          <span className="catalog-count">{sortCatalogs(catalogs).length}</span>
        </div>
        <div className="admin-list-grid">
          {sortCatalogs(catalogs).map((catalog) => (
            <article key={catalog.id} className="admin-list-item">
              <div className="item-image">
                <img src={catalog.coverImageUrl} alt={catalog.title} />
                <div className="item-badge">{catalog.status}</div>
              </div>
              <div className="item-content">
                <h3>{catalog.title}</h3>
                <p className="item-season">{catalog.season}</p>
                <p className="item-date">
                  {new Date(catalog.publishedAt).toLocaleDateString("es-CO")}
                </p>
                <a href={`#/catalogos/${catalog.slug}`} className="item-link">
                  Ver catálogo <ExternalLink size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function EmptyState({ routeTo }: { routeTo: (path: string) => void }) {
  return (
    <main className="not-found">
      <h1>No hay catálogos publicados</h1>
      <p>Agrega el primer catálogo desde el panel.</p>
      <button className="primary" onClick={() => routeTo("#/admin")}>
        Ir al panel
      </button>
    </main>
  );
}

function useScrollAnimations() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );

    const elements = document.querySelectorAll(
      ".catalog-card, .product-card, .section-header, .catalogs-section",
    );
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

function App() {
  const [hash, setHash] = useState(window.location.hash || "#/");
  const [catalogs, setCatalogs] = useState<Catalog[]>(() =>
    sortCatalogs(loadCatalogs()),
  );

  useScrollAnimations();

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash || "#/");
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const routeTo = (path: string) => {
    window.location.hash = path.replace(/^#/, "");
  };

  const activeCatalog = useMemo(() => {
    const match = hash.match(/^#\/catalogos\/([^/]+)$/);
    if (!match) return undefined;
    return catalogs.find((catalog) => catalog.slug === match[1]);
  }, [hash, catalogs]);

  let page: React.ReactNode;
  if (hash.startsWith("#/admin"))
    page = <AdminPanel catalogs={catalogs} setCatalogs={setCatalogs} />;
  else if (hash.startsWith("#/catalogos/"))
    page = <CatalogDetail catalog={activeCatalog} routeTo={routeTo} />;
  else page = <Home catalogs={catalogs} routeTo={routeTo} />;

  return (
    <div>
      <Header routeTo={routeTo} />
      {page}
      <footer>
        <strong>Miss Bee Brochure MVP</strong>
        <span>
          Demo comercial: catálogo reciente, historial, panel simple y enlaces
          compartibles.
        </span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
