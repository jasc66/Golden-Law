import { describe, expect, it } from "vitest";
import { site } from "@/content";
import { assertContrast, checkContrast, contrastRatio, parseHex, themeCss } from "@/lib/theme";

describe("contraste", () => {
  it("calcula la razón WCAG", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 1);
    expect(contrastRatio("#777777", "#ffffff")).toBeCloseTo(4.48, 1);
  });

  it("los colores por defecto cumplen AA", () => {
    expect(checkContrast({})).toEqual([]);
  });

  it("los colores del perfil activo cumplen AA", () => {
    expect(() => assertContrast(site.theme)).not.toThrow();
  });

  it("rechaza un acento sin contraste", () => {
    const issues = checkContrast({ light: { accent: "#d8c9a0" } });
    expect(issues.some((i) => i.mode === "light" && i.text === "accent")).toBe(true);
    expect(() => assertContrast({ light: { accent: "#d8c9a0" } })).toThrow(/WCAG 2.2 AA/);
  });

  it("rechaza colores que no son hexadecimales", () => {
    expect(() => parseHex("red")).toThrow(/hexadecimal/);
  });

  it("genera CSS solo con lo que cambia", () => {
    expect(themeCss({})).toBe("");
    expect(themeCss({ dark: { accent: "#c9a86a" } })).toBe('html:not([data-theme="light"]){--accent:#c9a86a}');
  });
});
