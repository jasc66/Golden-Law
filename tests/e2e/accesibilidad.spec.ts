import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = ["/", "/areas", "/areas/servicios-notariales", "/equipo", "/equipo/ana-arce", "/publicaciones", "/sobre-nosotros", "/contacto", "/legal/privacidad"];

for (const theme of ["dark", "light"] as const) {
  for (const route of routes) {
    test(`${route} sin infracciones WCAG 2.2 AA (tema ${theme})`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
      await page.goto(route);
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    });
  }
}

test("sin desbordamiento horizontal", async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, route).toBeLessThanOrEqual(0);
  }
});
