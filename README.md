# Josías Tacám · Página de venta

Página de una sola vista para dueños de negocio: aliado estratégico para hacer crecer su negocio con software a la medida, sitios web, apps e integraciones. Hecha con [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com), [Motion](https://motion.dev) y [Three.js](https://threejs.org). Genera HTML estático.

## Requisitos

Node.js 22.23.4 o superior (lo exige Astro 7).

## Uso

```bash
npm install
npm run dev      # servidor local en http://localhost:4321
npm run build    # genera el sitio en dist/
npm run preview  # sirve dist/ para revisarlo
```

## Dónde cambiar cada cosa

| Qué | Dónde |
|---|---|
| Datos de contacto, título, menú, terminal del hero | `src/data/site.ts` |
| Colores, tipografías, animaciones globales | `src/styles/global.css` (bloque `@theme`) |
| Reglas de diseño y tono (leer antes de cambiar algo) | `DESIGN.md` |
| Secciones | `src/components/*.astro` |
| Orden de las secciones | `src/pages/index.astro` |
| Respetar o no "reducir movimiento" del sistema | `src/data/movimiento.ts` |
| Foto (opcional) | `public/josias.jpg` (o .webp/.png); aparece sola |
| Dominio del sitio | `astro.config.mjs` (`site`) |

## Pendiente antes de publicar

- Dominio real en `astro.config.mjs` (hoy `example.com`; sin él, la vista previa al compartir no funciona bien).
- Confirmar los textos marcados con `TODO(Josías)` en `Preguntas.astro` y `Contacto.astro`.
- Confirmar que la lista de integraciones refleja con qué trabaja de verdad.
- Logo (pendiente, se trabajará aparte).

## Publicar

`npm run build` deja el sitio en `dist/`. Esa carpeta se puede subir a cualquier servicio de sitios estáticos (Cloudflare Pages, Netlify, Vercel, GitHub Pages) o servir con Caddy o Nginx.

## Animaciones

- Fondo 3D global (`FondoGlobal.astro`) y globo de integraciones (`Globo3D.astro`): Three.js cargado de forma diferida, con imagen fija de respaldo.
- Servicios: mazo 3D anclado al scroll en escritorio; cuadrícula normal en móvil.
- Entradas y escalonados: Motion (`Base.astro`, atributos `data-escalonar` / `data-item`) y CSS ligado al scroll (`.reveal`, `.linea-scroll` en `global.css`).
