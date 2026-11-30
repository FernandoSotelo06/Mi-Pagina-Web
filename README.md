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

