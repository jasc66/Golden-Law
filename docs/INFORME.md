# Informe de calidad · 2026-10-13

Build de producción (`next build` + `next start`), medido el 2026-10-13 con el contenido del sitio original. La demo usa la misma estructura y los mismos componentes; conviene repetir la medición con el perfil `demo` antes de publicar la plantilla.

## Lighthouse 12 (página de inicio)

| Modo | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Escritorio | 100 | 100 | 100 | 100 | 0,7 s | 0 | 0 ms |
| Móvil (throttling devtools) | 97 | 100 | 100 | 100 | 2,4 s | 0,035 | 60 ms |
| Móvil (throttling simulado) | 93 | 100 | 100 | 100 | 3,2 s | 0 | 40 ms |

En la primera visita, el elemento LCP en móvil es el banner de cookies. Ya se renderiza en el servidor y pinta con el primer frame. El modo simulado (Lantern) igual lo estima en 3,2 s porque cuenta las descargas de JS y fuentes que ocurren antes. En visitas posteriores el banner no aparece. Si hace falta bajar de 2,5 s también en el modo simulado, la opción es reducir el banner a una línea.

## axe-core 4 (WCAG 2.0/2.1/2.2 A y AA + buenas prácticas)

**0 infracciones** en 12 rutas × 2 temas (oscuro y claro): inicio, áreas, área, equipo, perfil, resultados, publicaciones, artículo, sobre nosotros, contacto, privacidad y 404.

## Revisión visual

Sin desbordamiento horizontal a 360, 768, 1280 y 1920 px. También se revisó el tema claro y el hero con `prefers-reduced-motion` (las tarjetas quedan estáticas en una cuadrícula).

## Pendiente de verificar a mano

- Lectura con lector de pantalla (VoiceOver/NVDA): axe no reemplaza esta prueba.
- Navegación completa con teclado en un navegador real (menú móvil, filtros, formulario).

## Contenido pendiente al adaptar la plantilla

La lista para llevar la demo a un bufete real está en [PERSONALIZAR.md](PERSONALIZAR.md#9-antes-de-publicar).
