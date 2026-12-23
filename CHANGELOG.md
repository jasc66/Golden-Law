# Cambios

## 2.0.0 · en desarrollo

### Fase 2 · Formulario por pasos
- Formulario por pasos (función `smartForm`): tema y urgencia, preguntas por área, datos de contacto y resumen con «Corregir» por paso; opción de agendar directamente.
- Validación en servidor de las respuestas contra las preguntas del área, campo trampa, descarte de envíos instantáneos y límite de 5 envíos cada 10 minutos por visitante (hash de IP con sal).
- Entrega a Postgres (Neon), correo con Resend (aviso al bufete y confirmación a la persona) y/o webhook. Registros sin datos personales.
- Borrado diario de consultas vencidas (`/api/cron/purge`) según el plazo de la política de privacidad.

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
