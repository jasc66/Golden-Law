import type { FeatureKey, Plan, SiteProfile } from "./types";

/** Funciones que incluye cada paquete. El perfil decide cuáles de ellas se encienden. */
export const PLAN_FEATURES: Record<Plan, readonly FeatureKey[]> = {
  base: ["stats", "results", "testimonials"],
  profesional: ["stats", "results", "testimonials", "booking", "smartForm", "admin"],
  "extra-ia": ["stats", "results", "testimonials", "booking", "smartForm", "admin", "aiAssistant"],
};

/**
 * Una función está activa solo si el paquete la incluye y el perfil la enciende.
 * Cifras, resultados y testimonios empiezan apagados: el art. 30 del Código de Deberes
 * pide evitar el autoelogio y la información que induzca a error.
 */
export function featureEnabled(profile: Pick<SiteProfile, "plan" | "features">, key: FeatureKey) {
  return PLAN_FEATURES[profile.plan].includes(key) && profile.features[key] === true;
}
