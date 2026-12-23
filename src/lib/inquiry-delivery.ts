import { site } from "@/content";
import { getSql } from "./db";
import { emailConfigured, sendMail } from "./email";
import { isEmail } from "./inquiry-schema";

/**
 * Entrega de consultas: guarda en la base de datos, avisa al bufete por correo y/o reenvía a un webhook.
 * La consulta se da por recibida solo si al menos un canal funcionó; si ninguno está configurado en
 * producción, se responde con error para no perder consultas en silencio.
 * Los registros (logs) nunca incluyen datos personales.
 */

export type Consulta = {
  kind: "simple" | "pasos";
  area: string;
  areaName: string;
  urgency?: string;
  /** Respuestas con la pregunta como clave legible. */
  answers?: { question: string; answer: string }[];
  name: string;
  contact: string;
  channel?: string;
  message: string;
};

export type DeliveryResult =
  | { ok: true; demo?: true; id?: string; delivered: string[] }
  | { ok: false; error: "not_configured" | "delivery" };

const daysToMs = (d: number) => d * 24 * 60 * 60 * 1000;

function firmText(c: Consulta, id?: string) {
  const lines = [
    `Nueva consulta desde el sitio web${id ? ` (n.º ${id})` : ""}.`,
    "",
    `Área: ${c.areaName}`,
    ...(c.urgency ? [`Urgencia: ${c.urgency}`] : []),
    ...(c.answers ?? []).map((a) => `${a.question}: ${a.answer}`),
    "",
    `Nombre: ${c.name}`,
    `Contacto: ${c.contact}`,
    ...(c.channel ? [`Prefiere: ${c.channel}`] : []),
    "",
    "Mensaje:",
    c.message,
    "",
    `Conserve o elimine esta consulta según la política de privacidad (${site.privacy.retentionMonths} meses).`,
  ];
  return lines.join("\n");
}

function personText(c: Consulta) {
  return [
    `Hola, ${c.name}:`,
    "",
    `Recibimos su consulta sobre ${c.areaName.toLowerCase()}. ${site.contact.responseTime}.`,
    "",
    "Por su seguridad, no responda a este correo con documentos ni detalles confidenciales de su caso. Los revisaremos con usted en la consulta.",
    "",
    site.brand.legalName,
    site.contact.phoneDisplay,
  ].join("\n");
}

export async function deliverConsulta(c: Consulta): Promise<DeliveryResult> {
  const sql = getSql();
  const firmEmail = process.env.CONTACT_TO_EMAIL;
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  const canEmailFirm = emailConfigured() && Boolean(firmEmail);

  if (!sql && !canEmailFirm && !webhook) {
    if (process.env.CONTACT_DEMO_MODE === "true") return { ok: true, demo: true, delivered: [] };
    if (process.env.NODE_ENV !== "production") {
      console.info("[consulta] sin canales configurados (desarrollo): no se entregó", { kind: c.kind, area: c.area });
      return { ok: true, delivered: [] };
    }
    console.error("[consulta] sin canales configurados: defina DATABASE_URL, RESEND_API_KEY + MAIL_FROM + CONTACT_TO_EMAIL o CONTACT_WEBHOOK_URL");
    return { ok: false, error: "not_configured" };
  }

  const delivered: string[] = [];
  let id: string | undefined;

  if (sql) {
    try {
      const purgeAfter = new Date(Date.now() + daysToMs(site.privacy.retentionMonths * 30)).toISOString();
      const rows = (await sql`
        insert into consultas (tipo, area, urgencia, respuestas, nombre, contacto, canal, mensaje, borrar_despues)
        values (${c.kind}, ${c.area}, ${c.urgency ?? null}, ${JSON.stringify(c.answers ?? [])}, ${c.name}, ${c.contact}, ${c.channel ?? null}, ${c.message}, ${purgeAfter})
        returning id`) as { id: number | string }[];
      id = String(rows[0]?.id ?? "");
      delivered.push("base_de_datos");
    } catch (e) {
      console.error("[consulta] error al guardar", (e as Error).name);
    }
  }

  if (canEmailFirm) {
    try {
      const ok = await sendMail({
        to: firmEmail!,
        subject: `Nueva consulta: ${c.areaName}${c.urgency ? ` · ${c.urgency}` : ""}`,
        text: firmText(c, id),
        ...(isEmail(c.contact) && { replyTo: c.contact }),
      });
      if (ok) delivered.push("correo");
      else console.error("[consulta] el proveedor de correo rechazó el aviso al bufete");
    } catch (e) {
      console.error("[consulta] error al enviar el aviso al bufete", (e as Error).name);
    }
  }

  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...c, id, receivedAt: new Date().toISOString() }),
      });
      if (res.ok) delivered.push("webhook");
      else console.error("[consulta] el webhook respondió", res.status);
    } catch (e) {
      console.error("[consulta] error al llamar al webhook", (e as Error).name);
    }
  }

  if (!delivered.length) return { ok: false, error: "delivery" };

  // Confirmación a la persona: solo si dejó un correo. Si falla, la consulta ya está entregada.
  if (emailConfigured() && isEmail(c.contact)) {
    try {
      await sendMail({ to: c.contact, subject: `Recibimos su consulta · ${site.brand.name}`, text: personText(c) });
    } catch {
      console.error("[consulta] no se pudo enviar la confirmación");
    }
  }

  return { ok: true, id, delivered };
}

/** Borra las consultas cuyo plazo de conservación venció y los conteos viejos del límite de envíos. */
export async function purgeExpired(): Promise<{ consultas: number; limites: number } | null> {
  const sql = getSql();
  if (!sql) return null;
  const c = (await sql`delete from consultas where borrar_despues < now() returning id`) as unknown[];
  const l = (await sql`delete from rate_limits where window_start < now() - interval '1 day' returning key`) as unknown[];
  return { consultas: c.length, limites: l.length };
}
