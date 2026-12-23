import { neon } from "@neondatabase/serverless";

/**
 * Base de datos Postgres (Neon u otro Postgres con el driver HTTP de Neon).
 * Opcional: sin DATABASE_URL, las consultas no se guardan y solo se envían por correo o webhook.
 * El esquema está en db/migrations y se aplica con `npm run db:migrate`.
 */
export function getSql() {
  const url = process.env.DATABASE_URL;
  return url ? neon(url) : null;
}
