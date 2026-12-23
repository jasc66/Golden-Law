import { purgeExpired } from "@/lib/inquiry-delivery";

/**
 * Borra las consultas vencidas según el plazo de la política de privacidad.
 * Vercel Cron la llama a diario (vercel.json) con el encabezado Authorization: Bearer CRON_SECRET.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false }, { status: 401 });
  }
  const result = await purgeExpired();
  return Response.json({ ok: true, ...(result ?? { sinBaseDeDatos: true }) });
}
