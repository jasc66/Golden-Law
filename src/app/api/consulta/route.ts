import { areaName, enabled, site } from "@/content";
import { t } from "@/i18n";
import { deliverConsulta } from "@/lib/inquiry-delivery";
import { AREA_UNSURE, checkAnswers, inquirySchema, MIN_ELAPSED_MS } from "@/lib/inquiry-schema";
import { allowRequest, clientIp, visitorKey } from "@/lib/rate-limit";

/**
 * Recibe el formulario por pasos (función smartForm). Valida todo otra vez en el servidor,
 * frena bots (campo trampa y envíos instantáneos) y limita los envíos por visitante.
 */
export async function POST(request: Request) {
  if (!enabled("smartForm")) return Response.json({ ok: false, error: "not_found" }, { status: 404 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, error: "validation", fields: [...new Set(parsed.error.issues.map((i) => String(i.path[0])))] }, { status: 422 });
  }
  const data = parsed.data;

  const badAnswers = checkAnswers(site.areas, data.area, data.answers);
  if (badAnswers.length) return Response.json({ ok: false, error: "validation", fields: ["answers"], answers: badAnswers }, { status: 422 });

  // Bots: se les responde éxito sin entregar nada, para no darles pistas.
  if (data.company || data.elapsedMs < MIN_ELAPSED_MS) return Response.json({ ok: true });

  if (!(await allowRequest(visitorKey(clientIp(request), "consulta")))) {
    return Response.json({ ok: false, error: "rate_limited" }, { status: 429, headers: { "Retry-After": "600" } });
  }

  const area = site.areas.find((a) => a.slug === data.area);
  const result = await deliverConsulta({
    kind: "pasos",
    area: data.area,
    areaName: data.area === AREA_UNSURE ? t.smart.areaUnsure : areaName(data.area),
    urgency: t.smart.urgency[data.urgency],
    answers: (area?.intake ?? [])
      .filter((q) => data.answers[q.id]?.trim())
      .map((q) => ({ question: q.label, answer: data.answers[q.id].trim() })),
    name: data.name,
    contact: data.contact,
    channel: t.smart.channel[data.channel],
    message: data.message,
  });

  if (!result.ok) return Response.json(result, { status: result.error === "not_configured" ? 503 : 502 });
  return Response.json({ ok: true, ...(result.demo && { demo: true }) });
}
