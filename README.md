# Fernando Sotelo — Portafolio Profesional

Portafolio web profesional desarrollado con **Next.js 16 (App Router)**, **React 19**, **TypeScript** y **Tailwind CSS v4**.

## Características

- **Hero a pantalla completa** con Lámpara de Lava interactiva (SVG `<filter>` + CSS) y animaciones vinculadas al scroll (`animation-timeline: scroll()`).
- **Light & Dark Mode** basado en `<meta name="color-scheme">` + `light-dark()` con transición circular (`View Transitions API`).
- **Bilingüe ES / EN** con cambio instantáneo en cliente.
- **Proyectos reales** con imágenes optimizadas (`next/image` en AVIF/WebP) y enlaces a sitios desplegados y repositorios en GitHub.
- **Formulario de contacto** conectado a Server Action de Next.js con validación en cliente y servidor.
- **Seguridad y SEO**: cabeceras CSP, XFO, COOP, HSTS, `sitemap.xml`, `robots.txt` y JSON-LD (`Person`).

## Desarrollo local

```bash
pnpm install
pnpm dev
```

## Compilación de producción

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm start
```
