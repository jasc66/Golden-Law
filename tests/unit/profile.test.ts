import { describe, expect, it } from "vitest";
import { site } from "@/content";

describe("perfil de contenido", () => {
  const slugs = new Set(site.team.map((l) => l.slug));

  it("cada área apunta a personas que existen", () => {
    for (const a of site.areas) for (const l of a.leads) expect(slugs.has(l), `${a.slug} → ${l}`).toBe(true);
  });

  it("cada artículo tiene un autor del equipo", () => {
    for (const p of site.posts) expect(slugs.has(p.author), p.slug).toBe(true);
  });

  it("cada resultado pertenece a un área", () => {
    const areas = new Set(site.areas.map((a) => a.slug));
    for (const c of site.cases) expect(areas.has(c.area), c.id).toBe(true);
  });

  it("los slugs no se repiten", () => {
    for (const list of [site.areas, site.team, site.posts]) {
      const s = list.map((x) => x.slug);
      expect(new Set(s).size).toBe(s.length);
    }
  });

  it("la demo no trae datos de contacto reales", () => {
    expect(site.contact.email).toMatch(/@ejemplo\.com$/);
    expect(site.brand.legalName).toMatch(/ficticio/);
  });
});
