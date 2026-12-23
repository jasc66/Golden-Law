import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = ["/", "/areas", "/areas/servicios-notariales", "/equipo", "/equipo/ana-arce", "/publicaciones", "/sobre-nosotros", "/contacto", "/legal/privacidad"];

for (const theme of ["dark", "light"] as const) {
  for (const route of routes) {
    test(`${route} sin infracciones WCAG 2.2 AA (tema ${theme})`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
      await page.goto(route);
      // Espera a que terminen las animaciones de entrada: a mitad del fundido el texto aún no tiene su color final.
      await page.evaluate(() =>
        Promise.all(document.getAnimations().filter((a) => a.effect?.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => null))),
      );
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const detail = violations.flatMap((v) => v.nodes.map((n) => `${v.id} · ${n.target.join(" ")} · ${n.failureSummary?.split("\n").slice(1).join(" ").trim()}`));
      expect(detail).toEqual([]);
    });
  }
}

test("sin desbordamiento horizontal", async ({ page }) => {
  const problems: string[] = [];
  for (const route of routes) {
    await page.goto(route);
    const wide = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      return [...document.querySelectorAll("body *")]
        .filter((el) => el.getBoundingClientRect().right > w + 1)
        .slice(0, 3)
        .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 3).join(".")}`);
    });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) problems.push(`${route} (+${overflow}px): ${wide.join(", ")}`);
  }
  expect(problems).toEqual([]);
});
