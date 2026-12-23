import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 320, height: 640 } });

test("menú móvil: cubre la pantalla, muestra todos los enlaces y se cierra con Escape", async ({ page }) => {
  await page.goto("/areas");
  await page.getByRole("button", { name: "Abrir menú" }).click();
  const panel = page.locator("#menu-movil");
  await expect(panel).toBeVisible();

  // El panel ocupa desde el header hasta el final de la pantalla
  const box = await panel.boundingBox();
  expect(box?.height ?? 0).toBeGreaterThan(640 - 56 - 2);

  // Cada enlace se puede alcanzar (con scroll dentro del panel si hace falta)
  const links = panel.getByRole("navigation", { name: "Menú móvil" }).getByRole("link");
  const count = await links.count();
  expect(count).toBeGreaterThanOrEqual(5);
  for (let i = 0; i < count; i++) {
    await links.nth(i).scrollIntoViewIfNeeded();
    await expect(links.nth(i)).toBeInViewport();
  }

  // Nada de la página queda visible encima del panel: el punto central pertenece al panel
  const owner = await page.evaluate(() => document.elementFromPoint(160, 400)?.closest("#menu-movil") !== null);
  expect(owner).toBe(true);

  const { violations } = await new AxeBuilder({ page }).include("#menu-movil").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(page.getByRole("button", { name: "Abrir menú" })).toBeFocused();
});
