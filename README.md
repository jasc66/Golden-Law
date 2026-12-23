# Plantilla web para bufetes y notarías · Next.js + WCAG 2.2 AA

Sitio completo para un bufete de abogados o una notaría, hecho con Next.js 16 (App Router), React 19, TypeScript y Tailwind CSS v4.
Incluye hero con órbita de tarjetas, modo claro y oscuro, 29 páginas estáticas, SEO con JSON-LD y accesibilidad WCAG 2.2 AA verificada con axe y Lighthouse.

La marca de la demo, **Arce Molina**, y todas sus personas, casos y datos son ficticios.

## Qué incluye

- **Páginas:** inicio, áreas de práctica (índice y detalle), equipo (índice y perfil), resultados con filtros, publicaciones (índice y artículo), sobre nosotros, contacto, textos legales (privacidad, términos, aviso legal, cookies) y 404.
- **Contenido en un solo archivo:** marca, contacto, oficinas, áreas, equipo, casos, testimonios, FAQ y artículos viven en `src/content/profiles/demo.ts`. Ningún componente tiene textos del bufete.
- **Contacto:** formulario simple o por pasos (preguntas por área, urgencia y resumen antes de enviar), validado en cliente y servidor, con protección anti-bots y límite de envíos. Entrega a base de datos, correo o webhook. WhatsApp, llamada, mapa y barra de llamada en móvil.
- **Accesibilidad:** enlace para saltar al contenido, foco visible, contraste AA en ambos temas, movimiento reducido respetado en todas las animaciones.
- **SEO:** metadatos, Open Graph, sitemap, robots y datos estructurados (organización, servicios, personas, artículos, preguntas frecuentes y migas de pan).
- **Privacidad:** banner de cookies y analítica que solo se carga con consentimiento.
- **Idioma:** textos de interfaz en español e inglés (`NEXT_PUBLIC_LOCALE`).

## Arranque rápido

Requiere Node.js 20 o superior.

```bash
npm install
cp .env.example .env.local
npm run dev                  # http://localhost:3000
npm run build && npm start   # producción local
```

Para publicar en Vercel: importa el repositorio, agrega las variables de `.env.example` y despliega.

## Personalizar

La guía paso a paso está en [docs/PERSONALIZAR.md](docs/PERSONALIZAR.md): cambiar la marca, los colores, las fuentes, las fotos, el contenido y conectar el formulario.

## Variables de entorno

| Variable | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_PROFILE` | Perfil de contenido. Incluido: `demo` |
| `NEXT_PUBLIC_SITE_URL` | URL pública para canonical, sitemap, Open Graph y JSON-LD. En Vercel, si queda vacía, se usa el dominio de producción |
| `NEXT_PUBLIC_SHOW_PLACEHOLDERS` | `false` oculta las marcas «contenido pendiente» |
| `NEXT_PUBLIC_LOCALE` | `es` (por defecto) o `en` |
| `DATABASE_URL` | Postgres (Neon) para guardar consultas y el límite de envíos. Aplicar el esquema con `npm run db:migrate` |
| `RESEND_API_KEY`, `MAIL_FROM`, `CONTACT_TO_EMAIL` | Correo con Resend: aviso al bufete y confirmación a la persona |
| `CONTACT_WEBHOOK_URL` | Webhook opcional (Zapier, Make, n8n, Formspree…) |
| `RATE_LIMIT_SALT` | Sal del hash de la IP en el límite de envíos |
| `CRON_SECRET` | Protege la tarea diaria que borra consultas vencidas |
| `CONTACT_DEMO_MODE` | Solo para una demo pública: el formulario responde éxito sin guardar ni enviar nada. No activar en un sitio real |

En producción hace falta al menos un canal de entrega (base de datos, correo o webhook). Sin ninguno, el formulario muestra un error a propósito para no perder consultas en silencio.

## Estructura

```
src/
  app/          rutas, API del formulario, sitemap y robots
  components/   componentes de interfaz
  content/      tipos y perfiles de contenido
  i18n/         textos de interfaz es/en
  lib/          JSON-LD, analítica con consentimiento, esquema del formulario
docs/           guía de personalización e informe de calidad
```

## Efectos de movimiento

| Gesto | Dónde | Cómo se desactiva |
|---|---|---|
| Shared Element | Tarjeta de área → página del área, retrato del equipo → perfil (`<ViewTransition>`) | `prefers-reduced-motion`; sin soporte del navegador, navegación normal |
| Crossfade | Filtros de resultados y equipo; cambio de tema | Movimiento reducido: corte instantáneo |
| Magnification | Dock de canales de contacto | Movimiento reducido o pantalla táctil: tamaño fijo |
| Blur | Rejillas de áreas, equipo y publicaciones; header con vidrio | Movimiento reducido: sin desenfoque |

## Calidad

Resultados de Lighthouse y axe en [docs/INFORME.md](docs/INFORME.md).

## Licencia y soporte

Ver [LICENCIA.md](LICENCIA.md). Los cambios por versión están en [CHANGELOG.md](CHANGELOG.md).
