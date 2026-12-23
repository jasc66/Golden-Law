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
| `brand` | Nombre, las dos palabras grandes del hero (`wordmark`), la letra del monograma, razón social, eslogan y descripción para buscadores |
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

## 3. Colores

Los colores viven en `src/app/globals.css`, en dos bloques de variables: `[data-theme="dark"]` y `[data-theme="light"]`. Para cambiar la marca basta con `--accent` y `--accent-fg` en cada tema.

Mantén el contraste mínimo AA: 4,5:1 para texto normal y 3:1 para texto grande y bordes de controles. Los comentarios junto a cada color indican el contraste actual. Comprueba los nuevos valores con una herramienta como el verificador de contraste de WebAIM.

## 4. Fuentes

Se cargan con `next/font/google` en `src/app/layout.tsx` (Archivo, Instrument Serif, Inter y Geist Mono). Cambia la importación y conserva el mismo nombre de variable CSS (`--font-archivo`, etc.) para no tocar los estilos.

## 5. Fotos y logotipo

- **Fotos de áreas:** las de la demo vienen de Unsplash y solo sirven para mostrar la plantilla. Para un sitio real, guarda fotos propias en `public/` (por ejemplo `public/areas/notarial.jpg`) y usa `image: "/areas/notarial.jpg"`. Cuando ya no uses fotos externas, puedes quitar `images.unsplash.com` de `remotePatterns` en `next.config.ts`.
- **Retratos:** `photo: "/equipo/ana.jpg"` en cada persona. Con `photo: null` se muestra un monograma elegante.
- **Logotipo:** la marca se arma con texto (`wordmark` y `monogram`). Reemplaza `src/app/favicon.ico` por el ícono del bufete.

## 6. Formulario de contacto

El formulario envía un JSON a `CONTACT_WEBHOOK_URL` con nombre, medio de contacto, área, mensaje, consentimiento y fecha. Funciona con:

- **Zapier o Make:** crea un webhook de entrada y envía cada consulta a correo, Google Sheets o un CRM.
- **n8n:** usa un nodo Webhook.
- **Formspree:** usa la URL del formulario como webhook.

Sin esa variable, en producción el formulario muestra un error a propósito, para que ninguna consulta se pierda sin aviso. `CONTACT_DEMO_MODE=true` es solo para una demo pública.

## 7. Textos legales e idioma

- Los textos de privacidad, términos, aviso legal y cookies están en `src/app/legal/[slug]/content.ts`. Son una base: el bufete debe revisarlos y adaptarlos a su país.
- Los textos de interfaz (botones, menús, errores) están en `src/i18n/es.ts` y `src/i18n/en.ts`. Con `NEXT_PUBLIC_LOCALE=en` se usa el inglés; el contenido del perfil también debe estar traducido.

## 8. Analítica

`track()` en `src/lib/analytics.ts` envía eventos de conversión a `window.dataLayer` solo si el visitante aceptó la analítica en el banner de cookies. Conecta Google Tag Manager u otra herramienta que lea el `dataLayer`.

## 9. Antes de publicar

- [ ] Perfil propio con datos reales confirmados y `NEXT_PUBLIC_SHOW_PLACEHOLDERS=false`.
- [ ] `NEXT_PUBLIC_SITE_URL` con el dominio definitivo.
- [ ] `CONTACT_WEBHOOK_URL` probado con un envío real, y `CONTACT_DEMO_MODE` apagado.
- [ ] Fotos propias en lugar de las de la demo.
- [ ] Textos legales revisados por el bufete.
- [ ] Prueba con teclado y con un lector de pantalla después de tus cambios.
