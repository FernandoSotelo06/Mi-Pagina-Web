# Fernando Sotelo — Portafolio Profesional (fsot.me)

Portafolio web profesional desarrollado con **Next.js 16 (App Router, Static Export)**, **React 19**, **TypeScript** y **Tailwind CSS v4**.

## Características

- **Hero a pantalla completa** con Lámpara de Lava adaptada a modo claro/oscuro (SVG `<filter>` + CSS) y animaciones vinculadas al scroll (`animation-timeline: scroll()`).
- **Light & Dark Mode** basado en `<meta name="color-scheme">` + `light-dark()` con transición circular (`View Transitions API`).
- **Bilingüe ES / EN** con cambio instantáneo en cliente.
- **Proyectos reales** optimizados para despliegue estático y enlaces a sitios en producción y GitHub.
- **Optimizado para Hostinger (`public_html`)**: exportación estática en `out/`, `.htaccess` con HTTPS, CSP, HSTS, COOP, XFO y caché de assets.

## Desarrollo local

```bash
pnpm install
pnpm dev
```

## Generar compilación estática para Hostinger

```bash
pnpm typecheck
pnpm lint
pnpm build
```

Al ejecutar `pnpm build`, Next.js genera la carpeta lista para producción **`out/`** (incluyendo `index.html`, `404.html`, `.htaccess`, `sitemap.xml`, `robots.txt`, `favicon.ico`, `projects/` y `_next/`).

### Subir a Hostinger (`fsot.me`)

1. Ingresa al **hPanel de Hostinger** -> **Administrador de archivos** (`public_html` de `fsot.me`).
2. Borra el archivo `default.php` de bienvenida si existe.
3. Sube **todo el contenido dentro de `out/`** (asegurándote de incluir el archivo oculto `.htaccess`) directamente dentro de `public_html/`.
4. Verifica que **SSL/HTTPS** esté activo para `fsot.me` en el panel de Hostinger.
