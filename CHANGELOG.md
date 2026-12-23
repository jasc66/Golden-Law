# Cambios

## 2.0.0 · en desarrollo

### Fase 0 · Base de plantilla
- Paquetes (`plan`) y funciones por cliente (`features`). Cifras, resultados y testimonios apagados por defecto.
- Colores de marca en el perfil, con validación de contraste WCAG 2.2 AA que detiene la compilación.
- Logo opcional, textos de las secciones del inicio en el perfil y tipografías en un solo archivo.
- Política de privacidad ampliada según la Ley 8968: responsable, consentimiento, proveedores, plazo de conservación y PRODHAB.
- El formulario pide no enviar documentos ni detalles confidenciales; el campo trampa ya no delata a los bots.
- Pruebas unitarias (Vitest), pruebas de accesibilidad con axe (Playwright) y flujo de GitHub Actions.

## 1.0.0 · 2026-12

- Primera versión como plantilla en venta.
- Perfil `demo` (Arce Molina, ficticio) completo y por defecto: 6 áreas, 3 personas, 5 resultados, testimonios y artículos de ejemplo.
- URL pública automática en Vercel cuando `NEXT_PUBLIC_SITE_URL` queda vacía.
- Modo demo del formulario (`CONTACT_DEMO_MODE`) para mostrar la plantilla sin recibir consultas.
- Guía de personalización (`docs/PERSONALIZAR.md`) y licencia de uso.
