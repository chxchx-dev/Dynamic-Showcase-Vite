# Miss Bee — MVP Brochure Digital Dinámico

Este proyecto es una muestra funcional de la **Propuesta 3: Catálogo tipo brochure digital dinámico**.

## Qué demuestra

- Micrositio visual para mostrar catálogos digitales.
- Catálogo más reciente destacado automáticamente por fecha.
- Historial de catálogos anteriores.
- Página individual por catálogo para compartir enlaces específicos.
- Botón de compartir por WhatsApp.
- Panel demo para agregar catálogos.
- Ordenamiento automático por fecha de publicación.
- Diseño responsive con estética infantil, floral y comercial.

## Stack

- React
- TypeScript
- Vite
- CSS puro
- LocalStorage como almacenamiento demo

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrir:

```txt
http://localhost:5173
```

## Rutas principales

```txt
#/                     Página principal con catálogo más reciente
#/catalogos/:slug      Página pública individual de catálogo
#/admin                Panel demo para agregar catálogos
```

## Importante para venderlo al cliente

Este MVP usa `localStorage` para simular el panel. Eso permite mostrar el flujo sin construir todavía backend, base de datos ni autenticación.

En producción se debe cambiar a:

- Backend: NestJS / Laravel / WordPress headless / Supabase, según presupuesto.
- Base de datos: PostgreSQL o MySQL.
- Subida de archivos: S3, Cloudinary, Firebase Storage o servidor propio.
- Autenticación para administradores.
- Panel real con edición, eliminación, borradores y estado publicado/no publicado.
- SEO y metadatos Open Graph para que al compartir por WhatsApp salga portada, título y descripción.

## Flujo comercial sugerido

1. El administrador entra al panel.
2. Crea un catálogo con título, fecha, portada y PDF/enlace.
3. El sistema ordena automáticamente por fecha.
4. El catálogo más reciente aparece primero.
5. Cada catálogo tiene una URL compartible.
6. Miss Bee comparte el enlace por WhatsApp, redes o campañas.

## Siguiente versión recomendable

- Login de administrador.
- CRUD completo de catálogos.
- Carga real de PDF e imágenes.
- Vista tipo flipbook.
- Estadísticas básicas: clics, catálogos más vistos, origen del tráfico.
- Integración con WhatsApp Business.
- Módulo de productos destacados por catálogo.
