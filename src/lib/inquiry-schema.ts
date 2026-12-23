import { z } from "zod";
import type { PracticeArea } from "@/content/types";

/**
 * Esquema de la consulta por pasos. Se valida en el cliente (para mostrar errores) y otra vez en el servidor.
 * Nunca viaja en la URL: se envía por POST.
 */

const phone = /^\+?[\d\s()-]{8,20}$/;
export const isEmail = (v: string) => z.email().safeParse(v).success;
export const isPhone = (v: string) => phone.test(v);

export const URGENCY = ["urgente", "pronto", "informacion"] as const;
export const CHANNELS = ["telefono", "whatsapp", "correo"] as const;

export type Urgency = (typeof URGENCY)[number];
export type Channel = (typeof CHANNELS)[number];

export const inquirySchema = z
  .object({
    area: z.string().trim().min(1, "area").max(80),
    urgency: z.enum(URGENCY, { error: "urgency" }),
    answers: z.record(z.string().max(40), z.string().trim().max(200)).default({}),
    name: z.string().trim().min(2, "name").max(120),
    contact: z.string().trim().max(160).refine((v) => isEmail(v) || isPhone(v), "contact"),
    channel: z.enum(CHANNELS, { error: "channel" }),
    message: z.string().trim().min(10, "message").max(2000),
    consent: z.literal(true, { error: "consent" }),
    /** Campo trampa para bots: debe llegar vacío. */
    company: z.string().max(200).optional().default(""),
    /** Milisegundos desde que se abrió el formulario. Un envío casi instantáneo es de un bot. */
    elapsedMs: z.number().int().nonnegative().max(86_400_000).default(0),
  })
  .refine((d) => (d.channel === "correo" ? isEmail(d.contact) : isPhone(d.contact)), { path: ["channel"], message: "channel" });

export type Inquiry = z.infer<typeof inquirySchema>;

/** Área "no estoy seguro". */
export const AREA_UNSURE = "otro";

/**
 * Revisa las respuestas contra las preguntas del área: sin claves desconocidas, opciones válidas y obligatorias presentes.
 * Devuelve los id de las preguntas con error.
 */
export function checkAnswers(areas: PracticeArea[], areaSlug: string, answers: Record<string, string>): string[] {
  if (areaSlug === AREA_UNSURE) return Object.keys(answers).length ? Object.keys(answers) : [];
  const area = areas.find((a) => a.slug === areaSlug);
  if (!area) return ["area"];
  const questions = area.intake ?? [];
  const known = new Set(questions.map((q) => q.id));
  const errors = Object.keys(answers).filter((k) => !known.has(k));
  for (const q of questions) {
    const v = answers[q.id]?.trim() ?? "";
    if (q.required && !v) errors.push(q.id);
    else if (v && q.type === "choice" && !q.options?.includes(v)) errors.push(q.id);
  }
  return errors;
}

/** Envíos más rápidos que esto se tratan como bots. */
export const MIN_ELAPSED_MS = 3000;
