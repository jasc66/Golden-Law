import { areaName } from "@/content";
import { t } from "@/i18n";
import { contactSchema } from "@/lib/contact-schema";
import { deliverConsulta } from "@/lib/inquiry-delivery";
import { allowRequest, clientIp, visitorKey } from "@/lib/rate-limit";

/**
 * Recibe el formulario simple de contacto y lo entrega por los canales configurados
 * (base de datos, correo al bufete o webhook). Con CONTACT_DEMO_MODE=true y sin canales,
 * responde éxito sin guardar ni reenviar nada.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, error: "validation", fields: parsed.error.issues.map((i) => i.path[0]) }, { status: 422 });
  }
  const { company, ...data } = parsed.data;
  if (company) return Response.json({ ok: true }); // bot: se ignora sin avisar

  if (!(await allowRequest(visitorKey(clientIp(request), "contacto")))) {
    return Response.json({ ok: false, error: "rate_limited" }, { status: 429, headers: { "Retry-After": "600" } });
  }

  const result = await deliverConsulta({
    kind: "simple",
    area: data.area || "otro",
    areaName: data.area ? areaName(data.area) : t.form.areaNone,
    name: data.name,
    contact: data.contact,
    message: data.message,
  });

  if (!result.ok) return Response.json(result, { status: result.error === "not_configured" ? 503 : 502 });
  return Response.json({ ok: true, ...(result.demo && { demo: true }) });
}
