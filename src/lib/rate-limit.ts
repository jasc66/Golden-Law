import { createHash } from "node:crypto";
import { getSql } from "./db";

/**
 * Límite de envíos por visitante. La IP nunca se guarda: se usa un hash con sal.
 * Con DATABASE_URL el conteo es compartido entre instancias; sin base de datos se lleva en memoria
 * (vale por instancia del servidor, suficiente para frenar ráfagas).
 */
export const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 };

const memory = new Map<string, { start: number; count: number }>();

export function visitorKey(ip: string, scope: string) {
  const salt = process.env.RATE_LIMIT_SALT ?? "plantilla-bufete";
  return createHash("sha256").update(`${salt}:${scope}:${ip}`).digest("hex").slice(0, 32);
}

export function clientIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "desconocida";
}

/** Devuelve true si el envío está permitido y lo cuenta. */
export async function allowRequest(key: string, now = Date.now()): Promise<boolean> {
  const sql = getSql();
  if (sql) {
    const windowStart = new Date(Math.floor(now / RATE_LIMIT.windowMs) * RATE_LIMIT.windowMs);
    const rows = (await sql`
      insert into rate_limits (key, window_start, count) values (${key}, ${windowStart.toISOString()}, 1)
      on conflict (key, window_start) do update set count = rate_limits.count + 1
      returning count`) as { count: number }[];
    return (rows[0]?.count ?? 1) <= RATE_LIMIT.max;
  }
  const entry = memory.get(key);
  if (!entry || now - entry.start > RATE_LIMIT.windowMs) {
    memory.set(key, { start: now, count: 1 });
    return true;
  }
  entry.count += 1;
  return entry.count <= RATE_LIMIT.max;
}

/** Solo para pruebas. */
export function resetMemoryRateLimit() {
  memory.clear();
}
