# Guía de personalización

Esta guía lleva la plantilla de la demo (Arce Molina, ficticia) a un bufete real. No hace falta tocar componentes: casi todo se cambia en un archivo de contenido y en las variables de entorno.

## 1. Crear el perfil del bufete

1. Duplica `src/content/profiles/demo.ts` con el nombre del bufete, por ejemplo `mi-bufete.ts`, y cambia `export const demo` por `export const miBufete`.
2. Regístralo en `src/content/index.ts`:
   ```ts
   import { miBufete } from "./profiles/mi-bufete";
   const profiles = { demo, "mi-bufete": miBufete } satisfies Record<string, SiteProfile>;
   ```
3. En `.env.local` (y en tu hosting): `NEXT_PUBLIC_SITE_PROFILE=mi-bufete`.

TypeScript avisa si falta un campo. Los tipos y su explicación están en `src/content/types.ts`.

## 2. Qué cambiar en el perfil

| Campo | Qué es |
|---|---|
| `plan` | Paquete contratado: `base`, `profesional` o `extra-ia` |
| `features` | Funciones encendidas. Todo lo que no aparece queda apagado (ver «Paquetes y funciones») |
| `theme` | Colores de marca por tema (`dark` y `light`). Se valida el contraste al compilar |
| `home` | Textos de las secciones del inicio (antetítulo, título, frase destacada e introducción) |
| `privacy` | Meses de conservación de consultas y proveedores que reciben datos, para la política de privacidad |
| `brand` | Nombre, logo opcional, las dos palabras grandes del hero (`wordmark`), la letra del monograma, razón social, eslogan y descripción para buscadores |
| `hero` | Texto superior, título, frase destacada, subtítulo y las tres garantías cortas |
| `contact` | Teléfono (formato internacional sin espacios y versión para mostrar), WhatsApp (solo dígitos), correo, horario, tiempo de respuesta, videollamada y enlace de agenda (`bookingUrl`, por ejemplo Calendly) |
| `offices` | Dirección de cada oficina. `mapQuery` es lo que se busca en Google Maps; `geo` agrega coordenadas al JSON-LD |
| `stats` | Cifras del bufete. Usa solo cifras que el bufete pueda respaldar |
| `areas` | Áreas de práctica: nombre, ícono, foto, qué cubre, situaciones típicas, proceso, honorarios, FAQ y responsables (`leads`, con los `slug` del equipo) |
| `team` | Personas: nombre, cargo, foto (o `null` para un monograma), áreas, idiomas, colegiatura, biografía, formación y logros |
| `cases` | Resultados por área. Nunca publiques datos que identifiquen a un cliente |
| `testimonials` | Solo con permiso escrito. Si la lista queda vacía, la sección se oculta sola |
| `affiliations` | Colegio profesional, registro notarial u otras membresías |
| `faqs`, `process`, `posts`, `about` | Preguntas frecuentes, pasos de trabajo, artículos e historia |

Los artículos de ejemplo hablan de legislación de Costa Rica. Reemplázalos por artículos del país del bufete.

### Marcas de contenido pendiente

Cualquier elemento con `placeholder: true` y el texto entre [corchetes] se muestran con la marca «◇ contenido pendiente». Cuando todo esté confirmado, pon `NEXT_PUBLIC_SHOW_PLACEHOLDERS=false` y quita los `placeholder: true` que queden.

## 3. Paquetes y funciones

| Función | Qué muestra | Paquete |
|---|---|---|
| `stats` | Cifras en el inicio y en la órbita del hero | Base |
| `results` | Sección y página de resultados | Base |
| `testimonials` | Testimonios | Base |
| `booking` | Citas en línea (próximamente) | Profesional |
| `smartForm` | Formulario por pasos (próximamente) | Profesional |
| `admin` | Panel administrativo (próximamente) | Profesional |
| `aiAssistant` | Asistente informativo con IA (próximamente) | Extra IA |

Una función se muestra solo si el paquete la incluye **y** el perfil la enciende, por ejemplo `features: { results: true }`. Cifras, resultados y testimonios empiezan apagados: el art. 30 del Código de Deberes Jurídicos, Morales y Éticos del Profesional en Derecho pide evitar el autoelogio y la información que induzca a error. Enciéndelos solo con datos reales y verificables. Con `results` apagado, `/resultados` responde 404 y desaparece del menú y del sitemap.

## 4. Colores y tipografía

Los colores de marca van en el perfil:

```ts
theme: {
  dark: { accent: "#c9a86a", accentFg: "#121316" },
  light: { accent: "#7f5d20", accentFg: "#ffffff" },
},
```

Puedes cambiar cualquier color del tema (`bg`, `surface`, `surface2`, `fg`, `fg2`, `fg3`, `accent`, `accentFg`, `invertBg`, `invertFg`, `danger`, `success`) en formato hexadecimal. Lo que no indiques usa los valores de la plantilla (`src/lib/theme.ts`).

**Validación de contraste:** al compilar, la plantilla revisa que cada texto tenga al menos 4,5:1 contra su fondo en ambos temas. Si un color no cumple, `npm run build` se detiene y dice qué par falla y con qué razón.

Las tipografías están en `src/lib/fonts.ts`. next/font exige importaciones fijas, así que se cambian ahí y no en el perfil. Conserva los nombres de las variables CSS para no tocar los estilos.

## 5. Fotos y logotipo

- **Fotos de áreas:** las de la demo vienen de Unsplash y solo sirven para mostrar la plantilla. Para un sitio real, guarda fotos propias en `public/` (por ejemplo `public/areas/notarial.jpg`) y usa `image: "/areas/notarial.jpg"`. Cuando ya no uses fotos externas, puedes quitar `images.unsplash.com` de `remotePatterns` en `next.config.ts`.
- **Retratos:** `photo: "/equipo/ana.jpg"` en cada persona. Con `photo: null` se muestra un monograma elegante.
- **Logotipo:** guarda el archivo en `public/` y agrégalo al perfil con `brand.logo: { src: "/logo.svg", width: 160, height: 40 }`. Sin logo, la marca se arma con texto (`wordmark` y `monogram`). Reemplaza `src/app/favicon.ico` por el ícono del bufete.

## 6. Formularios y entrega de consultas

Hay dos formularios:

- **Simple** (paquete Base): nombre, contacto, área y mensaje.
- **Por pasos** (paquete Profesional, `features: { smartForm: true }`): tema y urgencia, preguntas del área, datos de contacto y un resumen para revisar antes de enviar, con la opción de agendar directamente.

Las preguntas de cada área van en el perfil, dentro de `areas[].intake`:

```ts
intake: [
  { id: "operacion", label: "¿Qué operación es?", type: "choice", required: true, options: ["Compra", "Venta", "Alquiler"] },
  { id: "provincia", label: "¿En qué provincia está la propiedad?", type: "text", hint: "Solo la provincia, sin dirección exacta." },
],
```

Pida solo lo necesario para orientar la consulta: nunca documentos, números de identificación ni detalles del caso.

**Canales de entrega.** Una consulta se da por recibida si al menos uno funciona:

| Canal | Variables | Qué hace |
|---|---|---|
| Base de datos | `DATABASE_URL` | Guarda la consulta en Postgres (Neon). El panel de la Fase 3 la mostrará. Aplica el esquema con `npm run db:migrate` |
| Correo | `RESEND_API_KEY`, `MAIL_FROM`, `CONTACT_TO_EMAIL` | Avisa al bufete con todos los datos y envía a la persona una confirmación sin copia de su mensaje (solo si dejó un correo) |
| Webhook | `CONTACT_WEBHOOK_URL` | Reenvía el JSON a Zapier, Make, n8n o similar |

**Protección.** Todo se valida otra vez en el servidor. Hay un campo trampa para bots, se descartan los envíos hechos en menos de 3 segundos y cada visitante puede enviar 5 consultas cada 10 minutos (la IP no se guarda: se usa un hash con sal, `RATE_LIMIT_SALT`). Los datos personales nunca van en la URL, en los registros del servidor ni en la analítica.

**Plazo de borrado.** Con base de datos, cada consulta se guarda con la fecha en que debe borrarse según `privacy.retentionMonths`. La tarea diaria `/api/cron/purge` (definida en `vercel.json`) la elimina al vencer. En Vercel, define `CRON_SECRET` para que solo Vercel pueda llamarla.

`CONTACT_DEMO_MODE=true` es solo para una demo pública: responde éxito sin guardar ni enviar nada cuando no hay canales.

## 7. Textos legales e idioma

- Los textos de privacidad, términos, aviso legal y cookies están en `src/app/legal/[slug]/content.ts`. Son una base: el bufete debe revisarlos y adaptarlos a su país.
- Los textos de interfaz (botones, menús, errores) están en `src/i18n/es.ts` y `src/i18n/en.ts`. Con `NEXT_PUBLIC_LOCALE=en` se usa el inglés; el contenido del perfil también debe estar traducido.

## 8. Analítica

`track()` en `src/lib/analytics.ts` envía eventos de conversión a `window.dataLayer` solo si el visitante aceptó la analítica en el banner de cookies. Conecta Google Tag Manager u otra herramienta que lea el `dataLayer`.

## 9. Antes de publicar

- [ ] Perfil propio con datos reales confirmados y `NEXT_PUBLIC_SHOW_PLACEHOLDERS=false`.
- [ ] `NEXT_PUBLIC_SITE_URL` con el dominio definitivo.
- [ ] Al menos un canal de entrega probado con un envío real (base de datos, correo o webhook), y `CONTACT_DEMO_MODE` apagado.
- [ ] Si usas base de datos: `npm run db:migrate` aplicado y `CRON_SECRET` definido.
- [ ] `privacy.processors` lista los servicios que de verdad reciben datos (por ejemplo Vercel, Neon y Resend).
- [ ] Fotos propias en lugar de las de la demo.
- [ ] Textos legales revisados por el bufete.
- [ ] `npm run lint`, `npm run typecheck`, `npm test` y `npm run build` sin errores.
- [ ] Prueba con teclado y con un lector de pantalla después de tus cambios.

## 10. Pruebas

- `npm test`: pruebas unitarias (contraste, paquetes, coherencia del perfil y formulario).
- `npm run test:e2e`: recorre las páginas con axe (WCAG 2.2 AA) en ambos temas y a 320 px. Requiere `npm run build` y `npx playwright install chromium` la primera vez.
- GitHub Actions corre todo lo anterior en cada push (`.github/workflows/calidad.yml`).
