import { describe, expect, it } from "vitest";
import { site } from "@/content";
import { featureEnabled } from "@/content/features";

describe("funciones por paquete", () => {
  it("cifras, resultados y testimonios empiezan apagados en la demo", () => {
    for (const f of ["stats", "results", "testimonials"] as const) expect(featureEnabled(site, f)).toBe(false);
  });

  it("la demo enciende el formulario por pasos (paquete Profesional)", () => {
    expect(featureEnabled(site, "smartForm")).toBe(true);
  });

  it("una función se enciende solo si el paquete la incluye", () => {
    expect(featureEnabled({ plan: "base", features: { results: true } }, "results")).toBe(true);
    expect(featureEnabled({ plan: "base", features: { booking: true } }, "booking")).toBe(false);
    expect(featureEnabled({ plan: "profesional", features: { booking: true } }, "booking")).toBe(true);
    expect(featureEnabled({ plan: "profesional", features: { aiAssistant: true } }, "aiAssistant")).toBe(false);
    expect(featureEnabled({ plan: "extra-ia", features: { aiAssistant: true } }, "aiAssistant")).toBe(true);
  });
});
