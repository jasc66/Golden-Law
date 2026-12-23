import { describe, expect, it } from "vitest";
import { site } from "@/content";
import { checkAnswers, inquirySchema } from "@/lib/inquiry-schema";

const base = {
  area: "derecho-laboral", urgency: "pronto", answers: { lado: "Empresa" }, name: "Persona de prueba",
  contact: "prueba@ejemplo.com", channel: "correo", message: "Necesito revisar un despido.", consent: true, company: "", elapsedMs: 9000,
};

describe("esquema de la consulta por pasos", () => {
  it("acepta una consulta completa", () => {
    expect(inquirySchema.safeParse(base).success).toBe(true);
  });

  it("exige que el medio coincida con el contacto", () => {
    const r = inquirySchema.safeParse({ ...base, channel: "whatsapp" });
    expect(r.success).toBe(false);
    expect(r.error?.issues.some((i) => i.path[0] === "channel")).toBe(true);
    expect(inquirySchema.safeParse({ ...base, contact: "+506 8888-0000", channel: "whatsapp" }).success).toBe(true);
  });

  it("exige consentimiento y urgencia válida", () => {
    expect(inquirySchema.safeParse({ ...base, consent: false }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...base, urgency: "ayer" }).success).toBe(false);
  });

  it("limita el largo de las respuestas", () => {
    expect(inquirySchema.safeParse({ ...base, answers: { lado: "x".repeat(201) } }).success).toBe(false);
  });
});

describe("respuestas por área", () => {
  it("acepta respuestas válidas", () => {
    expect(checkAnswers(site.areas, "derecho-laboral", { lado: "Empresa", relacion: "Sí" })).toEqual([]);
  });

  it("marca obligatorias vacías, opciones inventadas y claves desconocidas", () => {
    expect(checkAnswers(site.areas, "derecho-laboral", {})).toEqual(["lado"]);
    expect(checkAnswers(site.areas, "derecho-laboral", { lado: "Otra cosa" })).toEqual(["lado"]);
    expect(checkAnswers(site.areas, "derecho-laboral", { lado: "Empresa", cedula: "1-111-111" })).toEqual(["cedula"]);
  });

  it("no acepta respuestas si el área es «no estoy seguro» ni áreas inexistentes", () => {
    expect(checkAnswers(site.areas, "otro", {})).toEqual([]);
    expect(checkAnswers(site.areas, "otro", { lado: "Empresa" })).toEqual(["lado"]);
    expect(checkAnswers(site.areas, "inventada", {})).toEqual(["area"]);
  });

  it("cada pregunta del perfil tiene un id válido y opciones si es de elección", () => {
    for (const a of site.areas) {
      for (const q of a.intake ?? []) {
        expect(q.id, a.slug).toMatch(/^[a-z0-9-]+$/);
        if (q.type === "choice") expect(q.options?.length, `${a.slug}/${q.id}`).toBeGreaterThan(1);
      }
    }
  });
});
